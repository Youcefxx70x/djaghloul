import { supabase } from '~/lib/supabase'
import { challenges, units, lessons } from './schema'

interface Year {
  id: number
  name: string
  courses?: Course[]
}

interface Course {
  id: number
  title: string
}

interface UserProgress {
  user_id: string
  points: number
  active_course_id: number | null
  active_course?: Course
}

interface ChallengeOption {
  id: number
  challenge_id: number
  text: string
  correct: boolean
}

interface Challenge {
  id: number
  lesson_id: number
  type: string
  question: string
  order: number
  challenge_options?: ChallengeOption[]
  challenge_progress?: any[]
  completed?: boolean
}

interface Lesson {
  id: number
  unit_id: number
  title: string
  description: string
  order: number
  challenges?: Challenge[]
  completed?: boolean
}

interface Unit {
  id: number
  course_id: number
  title: string
  description: string
  order: number
  lessons: Lesson[]
}

/**
 * Gets the current authenticated user ID or throws an error
 */
const getUserId = async (): Promise<string> => {
  const { data: { session } } = await supabase.auth.getSession()
  const userId = session?.user.id
  if (!userId) throw new Error("Unauthorized")
  return userId
}

/**
 * Get all available years (grade levels)
 */
export const getYears = async (): Promise<Year[]> => {
  const { data, error } = await supabase.from('years').select('*')
  if (error) throw new Error(error.message)
  return data
}

/**
 * Get courses for the user's selected year
 */
export const getCourses = async (): Promise<Course[]> => {
  const userId = await getUserId()

  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('selected_year')
    .eq('id', userId)
    .single()
  
  if (profileError || !profile) throw new Error("Profile not found")
  
  const { data: year, error: yearError } = await supabase
    .from('years')
    .select('*, courses(*)')
    .eq('id', profile.selected_year)
    .single()
  
  if (yearError || !year) throw new Error("Year not found")
  return year.courses || []
}

/**
 * Get current user's progress
 */
export const getUserProgress = async (): Promise<UserProgress | null> => {
  const userId = await getUserId()
  
  const { data, error } = await supabase
    .from('user_progress')
    .select(`
      *,
      active_course: courses(*)
    `)
    .eq('user_id', userId)
    .single()

  if (error) return null
  return data
}

/**
 * Get units with lessons and challenges for the active course
 */
export const getUnits = async (): Promise<Unit[]> => {
  const userId = await getUserId()
  const userProgress = await getUserProgress()
  
  if (!userProgress?.active_course_id) return []

  const { data, error } = await supabase
    .from('units')
    .select(`
      *,
      lessons(
        *,
        challenges(
          *,
          challenge_progress(*)
        )
      )
    `)
    .eq('course_id', userProgress.active_course_id)
    .order('order', { ascending: true })

  if (error) return []

  data?.forEach(unit => {
    if (unit.lessons) {
      unit.lessons.sort((a:Lesson, b:Lesson) => a.order - b.order)
    }
  })

  const normalizedData = data.map(unit => {
    const lessonsWithCompletedStatus = unit.lessons?.map((lesson:Lesson) => {
      const challengesWithProgress = lesson.challenges?.map(challenge => {
        const userChallengeProgress = challenge.challenge_progress?.filter(
          progress => progress.user_id === userId
        ) || []
        
        return {
          ...challenge,
          completed: userChallengeProgress.some(p => p.completed)
        }
      }) || []

      const lessonCompleted = challengesWithProgress.length > 0 && 
        challengesWithProgress.every(c => c.completed)

      return { 
        ...lesson, 
        challenges: challengesWithProgress, 
        completed: lessonCompleted 
      }
    }) || []

    return { ...unit, lessons: lessonsWithCompletedStatus }
  })


  console.warn("Normalized Units Data:", normalizedData)

  return normalizedData
}

/**
 * Get the user's course progress - identifies the first uncompleted lesson
 */
export const getCourseProgress = async () => {
  const userId = await getUserId()
  const userProgress = await getUserProgress()

  if (!userProgress?.active_course_id) {
    return { activeLesson: null, activeLessonId: null }
  }

  const { data: units, error } = await supabase
    .from('units')
    .select(`
      *,
      lessons(
        *,
        challenges(
          *,
          challenge_progress(*)
        )
      )
    `)
    .eq('course_id', userProgress.active_course_id)
    .order('order', { ascending: true })

  if (error || !units) {
    return { activeLesson: null, activeLessonId: null }
  }

  units.forEach(unit => {
    unit.lessons.sort((a:Lesson, b:Lesson) => a.order - b.order)
  })

  const allLessons = units.flatMap(unit => {
    const sortedLessons = [...(unit.lessons || [])].sort((a, b) => a.order - b.order)
    return sortedLessons
  })

  for (const lesson of allLessons) {
    const hasUncompletedChallenge = lesson.challenges?.some((challenge:Challenge) => {
      const userProgress = challenge.challenge_progress?.filter(
        progress => progress.user_id === userId
      ) || []
      
      return userProgress.length === 0 || !userProgress.some(p => p.completed)
    })

    if (hasUncompletedChallenge) {

      console.log("here",lesson,lesson.id)
      return {
        activeLesson: lesson,
        activeLessonId: lesson.id
      }
    }
  }

  const lastLesson = allLessons[allLessons.length - 1]
  return {
    activeLesson: lastLesson || null,
    activeLessonId: lastLesson?.id || null
  }
}

/**
 * Get a specific lesson with its challenges
 */
export const getLesson = async (lessonId?: number): Promise<Lesson | null> => {
  const userId = await getUserId()

  let targetLessonId = lessonId
  if (!targetLessonId) {
    const progress = await getCourseProgress()
    targetLessonId = progress.activeLessonId
  }

  if (!targetLessonId) return null

  const { data: lesson, error } = await supabase
    .from('lessons')
    .select(`
      *,
      challenges(
        *,
        challenge_options(*),
        challenge_progress(*)
      )
    `)
    .eq('id', targetLessonId)
    .order('order', { ascending: true })
    .single()

  if (error || !lesson) return null

  if (lesson.challenges) {
    lesson.challenges.sort((a:Challenge, b:Challenge) => a.order - b.order)
  }

  const normalizedChallenges = lesson.challenges?.map((challenge:Challenge) => {
    const userChallengeProgress = challenge.challenge_progress?.filter(
      progress => progress.user_id === userId
    ) || []
    
    return {
      ...challenge,
      completed: userChallengeProgress.some(p => p.completed)
    }
  }) || []

  return { ...lesson, challenges: normalizedChallenges }
}

/**
 * Calculate the percentage of completed challenges in the active lesson
 */
export const getLessonPercentage = async (): Promise<number | null> => {
  const courseProgress = await getCourseProgress()
  const lessonId = courseProgress.activeLessonId
  
  if (!lessonId) return null

  const lesson = await getLesson(lessonId)
  if (!lesson) return null

  const challengeTotal = lesson.challenges?.length || 0
  const completedCount = lesson.challenges?.filter(challenge => challenge.completed).length || 0
  
  if (challengeTotal === 0) return 0
  return Math.round((completedCount * 100) / challengeTotal)
}

/**
 * Get the top users by points
 */
export const getTopTenUsers = async () => {
  const userId = await getUserId()

  const { data: topUsers, error: topError } = await supabase
    .from('user_progress')
    .select('user_id, points, user_name, profiles(username, avatar_url)')
    .gt('points',0)
    .order('points', { ascending: false })
    .limit(5)

  if (topError) return []

  let currentUser = topUsers.find((user) => user.user_id === userId)
  let user = null

  if (!currentUser) {
    const { data: userData, error: userError } = await supabase
      .from('user_progress')
      .select('user_id, points, user_name, profiles(username, avatar_url)')
      .eq('user_id', userId)
      .single()

    if (!userError) user = userData
  }

  let userRank = null
  if (user) {
    const { count } = await supabase
      .from('user_progress')
      .select('*', { count: 'exact', head: true })
      .gt('points', user.points)

    if (count) userRank = count + 1
  }

  return { topUsers, user, userRank }
}

export const getProfileStats = async () => {
  const userId = await getUserId()
  const units = await getUnits()

  let totalLessons = 0
  let completedLessons = 0
  let totalChallenges = 0
  let completedChallenges = 0

  for (const unit of units) {
    for (const lesson of unit.lessons) {
      totalLessons++
      if (lesson.completed) completedLessons++

      for (const challenge of lesson.challenges || []) {
        totalChallenges++
        if (challenge.completed) completedChallenges++
      }
    }
  }

  return {
    completedLessons,
    totalLessons,
    completedChallenges,
    totalChallenges,
    lessonCompletionPercentage:
      totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0,
    challengeCompletionPercentage:
      totalChallenges > 0 ? Math.round((completedChallenges / totalChallenges) * 100) : 0
  }
}
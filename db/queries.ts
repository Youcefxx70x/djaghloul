import { supabase } from '~/lib/supabase'
import { ChallengeProgress, Course, Lesson, Unit, UserProgress, Year } from './types'
import { challenges } from './schema'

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

  // Get user's selected year from profile
  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('selected_year')
    .eq('id', userId)
    .single()
  
  if (profileError || !profile) throw new Error("Profile not found")
  
  // Get courses for the selected year
  const { data: year, error: yearError } = await supabase
    .from('years')
    .select('*, courses(*)')
    .eq('id', profile.selected_year)
    .single()
  
  if (yearError || !year) throw new Error("Year not found")
  return year.courses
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

  if (error) {
    console.error('Error fetching user progress:', error)
    return null
  }
  
  return data
}

/**
 * Get units with lessons and challenges for the active course
 */
export const getUnits = async (): Promise<Unit[]> => {
  const userId = await getUserId()
  const userProgress = await getUserProgress()
  
  if (!userProgress?.active_course_id) return []

  // Fetch units with related lessons and challenges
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

  if (error) {
    console.error('Error fetching units:', error)
    return []
  }

  // Process and normalize the data
  const normalizedData = data.map(unit => {
    const lessonsWithCompletedStatus = unit.lessons.map(lesson => {
      // Filter challenge progress for current user
      const challengesWithProgress = lesson.challenges.map(challenge => {
        const userChallengeProgress = challenge.challenge_progress?.filter(
          progress => progress.user_id === userId
        ) || []
        
        return {
          ...challenge,
          completed: userChallengeProgress.some(p => p.completed)
        }
      })

      // A lesson is completed when all its challenges are completed
      const lessonCompleted = challengesWithProgress.length > 0 && 
        challengesWithProgress.every(c => c.completed)

      return { 
        ...lesson, 
        challenges: challengesWithProgress, 
        completed: lessonCompleted 
      }
    })

    return { ...unit, lessons: lessonsWithCompletedStatus }
  })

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

  // Fetch all units with lessons and challenges for active course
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
    console.error('Error fetching units:', error)
    return { activeLesson: null, activeLessonId: null }
  }

  // Process units to find first uncompleted lesson
  const allLessons = units.flatMap(unit => {
    // Sort lessons by order
    const sortedLessons = [...(unit.lessons || [])].sort((a, b) => a.order - b.order)
    return sortedLessons
  })

  for (const lesson of allLessons) {
    // Look for any uncompleted challenge
    const hasUncompletedChallenge = lesson.challenges.some(challenge => {
      // Filter to get only this user's progress records
      const userProgress = challenge.challenge_progress?.filter(
        progress => progress.user_id === userId
      ) || []
      
      // Challenge is uncompleted if user has no progress or progress is not completed
      return userProgress.length === 0 || !userProgress.some(p => p.completed)
    })

    if (hasUncompletedChallenge) {
      return {
        activeLesson: lesson,
        activeLessonId: lesson.id
      }
    }
  }

  // If all lessons are completed, return the last one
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

  // If no lessonId provided, get the active lesson from course progress
  let targetLessonId = lessonId
  if (!targetLessonId) {
    const progress = await getCourseProgress()
    targetLessonId = progress.activeLessonId
  }

  if (!targetLessonId) return null

  // Fetch the lesson with its challenges, options and progress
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

  if (error || !lesson) {
    console.error('Error fetching lesson:', error)
    return null
  }
   lesson?.challenges.sort((a, b) => a.order - b.order);
  // Process challenges to add completion status
  const normalizedChallenges = lesson.challenges.map(challenge => {
    // Filter to get only this user's progress
    const userChallengeProgress = challenge.challenge_progress?.filter(
      progress => progress.user_id === userId
    ) || []
    
    return {
      ...challenge,
      completed: userChallengeProgress.some(p => p.completed)
    }
  })

  return { ...lesson, challenges: normalizedChallenges }
}

/**
 * Calculate the percentage of completed challenges in the active lesson
 */
export const getLessonPercentage = async (): Promise<number | null> => {
  const courseProgress = await getCourseProgress()
  const lessonId = courseProgress.activeLessonId
  
  if (!lessonId) {
    return null
  }

  const lesson = await getLesson(lessonId)
  if (!lesson) {
    return null
  }

  const challengeTotal = lesson.challenges.length
  const completedCount = lesson.challenges.filter((challenge:any) => challenge.completed).length
  
  if (challengeTotal === 0) {
    return 0
  }
  
  return Math.round((completedCount * 100) / challengeTotal)
}

/**
 * Get the top users by points
 */
export const getTopTenUsers = async () => {
  const userId = await getUserId()

  // Fetch top 5 users
  const { data: topUsers, error: topError } = await supabase
    .from('user_progress')
    .select('user_id, points, user_name, profiles(username, avatar_url)')
    .gt('points',0)
    .order('points', { ascending: false })
    .limit(5)
  console.warn(topUsers)
  if (topError) {
    console.error('Error fetching top users:', topError)
    return []
  }

  // Check if current user is in the top 5
  
  let currentUser = topUsers.find((user) => user.user_id === userId)
  let user=null
  // If not, get current user’s full data
  if (!currentUser) {
    const { data: userData, error: userError } = await supabase
      .from('user_progress')
      .select('user_id, points, user_name, profiles(username, avatar_url)')
      .eq('user_id', userId)
      .single()

    if (userError) {
      console.error('Error fetching current user:', userError)
    } else {
      user = userData
    }
  }

  // Now get the current user's rank
  let userRank = null

  if (user) {
    const { count, error: countError } = await supabase
      .from('user_progress')
      .select('*', { count: 'exact', head: true })
      .gt('points', user.points)

    if (countError) {
      console.error('Error getting user rank:', countError)
    } else if(count) {
      userRank = count + 1 // all users with more points + current user = rank
    }
  }

  console.log("Top 5 leaderboard:", topUsers)
  console.log("Current user:", user)
  console.log("User rank:", userRank)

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
      console.log('UNIT:', unit);

    for (const lesson of unit.lessons) {
      totalLessons++
          console.log('LESSON:', lesson);

      if (lesson.completed) completedLessons++

      for (const challenge of lesson.challenges) {
              console.log('CHALLENGE:', challenge);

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
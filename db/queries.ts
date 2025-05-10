
import db from './drizzle'
import { eq } from 'drizzle-orm'
import { userProgress ,courses, units, challengeProgress,lessons,challenges,userSubscription, years} from './schema'
import React from 'react'
import { supabase } from '~/lib/supabase'




const userId=async()=>{
    const { data:{session}} = await supabase.auth.getSession()
    const uId=session?.user.id
    if(!uId) throw new Error("unauthorized")
    return uId
}

export const getYears = async () => {
    const { data, error } = await supabase.from('years').select('*');
    if (error) throw new Error(error.message);
    return data;
  };

export const getCourses=async ()=>{
    const uId=await userId()

    const { data: profile, error: profileError } = await supabase.from('profiles').select('selected_year').eq('id', uId).single();
    if (profileError || !profile) throw new Error("Profile not found");
    const {data:year,error:yearError} = await supabase.from('years').select('* ,courses(*)').eq('id', String(profile.selected_year)).single()
    
    if(!year) throw new Error("not found")
    return year.courses

}


export const getUserProgress=async()=>{
    const uId=await userId()
    if(!userId){return null}
    const { data, error } = await supabase
    .from('user_progress')
    .select(`
      *,
      active_course: courses ( * )
    `)
    .eq('user_id', uId)
    .single();


    if (error) {
       
        return null;
      }
    
    return data;

}




export const getUnits = async () => {

    // 1. Get the current user
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();
    if (authError || !user) {
      console.error('User not found or not authenticated');
      return [];
    }


  const userId = user.id;// Your existing user ID fetch logic

  const userProgress = await getUserProgress();
  if (!userProgress?.active_course_id) return [];

  

  // Corrected query with explicit foreign key relationships
  const { data, error } = await supabase
    .from('units')
    .select(`
      *,
      lessons:lessons!unit_id (
        *,
        challenges:challenges!lesson_id (
          *,
          challenge_progress:challenge_progress!challenge_id (
            *
          )
        )
      )
    `)
    .eq('course_id', userProgress.active_course_id)
    .order('order', { ascending: true })
    .order('order', { ascending: true, foreignTable: 'lessons' })
    .order('order', { ascending: true, foreignTable: 'lessons.challenges' });

  if (error) {
    console.log("here")
    console.error('getUnits error:', error);
    return [];
  }
  

  // 4. Normalize data: calculate a "completed" flag for each lesson
  const normalizedData = data.map((unit) => {
    const lessonsWithCompletedStatus = unit.lessons.map((lesson: any) => {
      const challenges = lesson.challenges.map((challenge: any) => {
        // 1. Use correct relation name "challenge_progress"
        // 2. Use snake_case "user_id"
        const userProgress = challenge.challenge_progress?.filter(
          (progress: any) => progress.user_id === userId
        ) || [];
  
        return {
          ...challenge,
          completed: userProgress.some((p: any) => p.completed) // 3. Use "some" instead of "every"
        };
      });
  
      // Lesson completion requires ALL challenges to be completed
      const lessonCompleted = challenges.length > 0 && 
        challenges.every((c: any) => c.completed);
  
      return { ...lesson, challenges, completed: lessonCompleted };
    });
  
    return { ...unit, lessons: lessonsWithCompletedStatus };
  });

  console.log("________________________________________________________________")
  console.log("cool?",normalizedData)
  return normalizedData;
};



export const getCourseProgress=async()=>{

  const {data: { user },error: authError,} = await supabase.auth.getUser();
  if (authError || !user) {
    console.error('User not found or not authenticated');
    return [];
  }
  const userId = user.id;// Your existing user ID fetch logic

  const userProgress=await getUserProgress()

  if(!userId || !userProgress || !userProgress.active_course_id){
    return null}

    const { data: units, error }=await supabase.from('units').select(`
      *,
      lessons:lessons!unit_id (
        *,
        challenges:challenges!lesson_id (
          *,
          challenge_progress:challenge_progress!challenge_id (
            *
          )
        )
      )
    `).eq('course_id', userProgress.active_course_id)
    .order('order', { ascending: true })
    .order('order', { ascending: true, foreignTable: 'lessons' })
    .order('order', { ascending: true, foreignTable: 'lessons.challenges' });

    if (error || !units) {
      console.error('Error fetching units:', error);
      return { activeLesson: null, activeLessonId: null };
    }

    const allLessons = units.flatMap(unit => unit.lessons || []);

    const firstUncompletedLesson = allLessons.find(lesson => {
      const challenges = lesson.challenges || [];
      return challenges.some((challenge:any) => {
        const progress = challenge.challenge_progress?.[0];
        return !progress?.completed;
      });
    });
  
    return {
      activeLesson: firstUncompletedLesson  || null,
      activeLessonId: firstUncompletedLesson?.id || null
    };
  

}


export const getLesson=async(lessonId?:number)=>{
  const {data: { user },error: authError,} = await supabase.auth.getUser();
  if (authError || !user) {
    console.error('User not found or not authenticated');
    return [];
  }
  const userId = user.id;


  let targetLessonId = lessonId;
  if (!targetLessonId) {
    const progress:any = await getCourseProgress();
    targetLessonId = progress.activeLessonId;
    console.log("target",targetLessonId)
  }

  if (!targetLessonId) return null;


  const {data:lesson,error}=await supabase.from('lessons').select(`*,challenges:challenges!lesson_id (
          *,
          challenge_options:challenge_options!challenge_id (*),
          challenge_progress:challenge_progress!challenge_id (*)
          )
          `).eq('id', targetLessonId).single();
          console.log("lesson",lesson.challenges)

  
  if (error || !lesson) {
            console.error('Error fetching lesson:', error);
            return null;
          }

  const normalizedChallenges = (lesson.challenges || []).map((challenge:any) => ({
            ...challenge,
            completed: challenge.challenge_progress && challenge.challenge_progress.length>0 && challenge.challenge_progress?.every((p:any) => p.completed) || false
          }));
          console.warn(normalizedChallenges)
  return{...lesson,challenges:normalizedChallenges}
        

}



export const getLessonPercentage=async()=>{
  const activeLesson :any=await getCourseProgress()
   const lessonId=activeLesson?.activeLessonId 
    if(!lessonId){
        return null
    }
    const lesson=await getLesson(lessonId)
    if(!lesson){
        return null
    }
    const challengeTotal=lesson.challenges.length
     const completed=lesson.challenges.filter((challenge:any)=>{
        return(challenge.completed)
    }).length
    const percentage=Math.round((completed*100)/challengeTotal)
    return percentage
}
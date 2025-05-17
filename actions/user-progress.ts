import { useRouter } from "expo-router";
import { Alert } from "react-native";

import { getUserProgress } from "~/db/queries";
import { POINT_TO_REFILL } from "~/lib/helpers/common";
import { supabase } from "~/lib/supabase"




export const upsertUserProgress=async (courseId:number)=>{
    
    
  
    const { data: { user }, error: userError }=await supabase.auth.getUser()
    if (userError || !user) {
        Alert.alert('Error', 'Unauthorized');
        return;
      }

      const userId = user.id;

    //get Course Details
    const { data:course, error:courseError}=await supabase.from('courses').select('id,units(id,lessons(id))').eq('id',courseId).single()
    if (courseError || !course) {
        Alert.alert('Error', 'Course not found');
        return;
    }
    const units=course.units|| []

    if (!units.length || !units[0].lessons?.length) {
        Alert.alert('Error', 'Course content is empty');
        return;
      }
    //is there an existing user progress?
    const {data:existing,error:progressError}=await supabase.from('user_progress').select('user_id').eq('user_id',userId).single();
    const userName = user.user_metadata?.username || 'User';
    //if there's we update the progress
      if(existing  && !progressError){
       
        const { data,error: updateError }=await supabase.from('user_progress').update({ active_course_id: courseId,user_name: userName}).eq('user_id', userId)
        
        if (updateError) { Alert.alert('Error', 'Failed to update progress');return}
      }else{
        //if not we create a new one
        const { data,error: createError }=await supabase.from('user_progress').insert({ user_id: userId,active_course_id: courseId,user_name: userName})
      
        if(createError){ Alert.alert('Error', 'Failed to create progress');return}
        
      }

   

}


export const reduceHearts=async(challengeId:number)=>{

  const {data:{user},error}=await supabase.auth.getUser()
  if (error || !user) {
      throw new Error("Unauthorized")
      
  }
  const userId = user.id;
  const currentUserProgress=await getUserProgress()
  const {data:currentChallenge,error:cerror}:any=await supabase.from("challenges").select('*').eq('id',challengeId).single()
  const lessonId=currentChallenge?.lesson_id

  const {data:currentChallengeProgress,error:challengeError}=await supabase.from("challenge_progress").select('*').eq("challenge_id",currentChallenge.id).eq("user_id",userId)
  console.warn("currentChallengeProgress",currentChallengeProgress)
  const isPractice = !!(currentChallengeProgress && currentChallengeProgress.length>0)
  console.warn("practice? ",isPractice ,challengeError)
  if(isPractice){
        return {error:"practice"}
    }

   if(!currentUserProgress){
        throw new Error("no progress was found")
    }

     if(currentUserProgress.hearts===0){
        return {error:"hearts"}
    }

    if(currentUserProgress.hearts>=0){
      let hearts=currentUserProgress.hearts
      hearts=Math.max(hearts-1,0)
      const {data,error}=await supabase.from('user_progress').update({hearts}).eq("user_id",userId)
    }

}

export const refillHearts=async (cost:number)=>{
  console.log("running")
  const currentUserProgress=await getUserProgress()
  if(!currentUserProgress) throw new Error("no progress was found")
  if(currentUserProgress.hearts>=5)throw new Error ("hearts are full")
  if(currentUserProgress.points<cost) throw new Error("not enough points")
  console.log(currentUserProgress.user_id)
  let pts=Number(currentUserProgress.points)
  console.log("cost",cost)
  console.log(pts)

    //update
   

  const {data,error}=await supabase.from('user_progress').update({hearts:5,points:Math.max(pts-cost,0)}).eq("user_id",currentUserProgress.user_id)
  console.log(data,error)
  


}






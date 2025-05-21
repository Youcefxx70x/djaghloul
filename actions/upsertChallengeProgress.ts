import { supabase } from "~/lib/supabase"
import { getUserProgress } from "@/db/queries"
import { challengeProgress, challenges, userProgress } from "@/db/schema";
import { Alert } from "react-native";

type challengeType={
    challenge:typeof challenges.$inferSelect,
    lesson_id:number
}
export const upsertChallengeProgress=async(challengeId:number,refetch:()=>void,isLast:boolean)=>{
        console.warn("running...the upsert",isLast)
       const { data: { user }, error: userError }=await supabase.auth.getUser()
        if (userError || !user) {
            Alert.alert('Error', 'Unauthorized user');
            return;
          }
    
          const userId = user.id;

          const currentUserProgress=await getUserProgress()
          if (!currentUserProgress){
            throw new Error("progress not found")
          }

          const { data:challenge, error:challengeError }:any=await supabase.from("challenges").select("*").eq('id',challengeId).single()

          if(!challenge ||challengeError){
            throw new Error("challenge not found")
            }

        const lessonId=challenge?.lesson_id 
        
        const { data:existingChallengeProgress, error:cpError }=await supabase.from("challenge_progress").select('*').eq("user_id",userId).eq("challenge_id",challenge.id).single()

        const isPractice=!!existingChallengeProgress
        console.log("my practice value",isPractice)

        if(currentUserProgress.hearts===0){
          return {error:"hearts"}

        }
        //update our existing progress
        if(isPractice && isLast){

          const { data:updatedProgress, error:updatedError }=await supabase.from("challenge_progress").update({completed:true}).eq("id",existingChallengeProgress.id)
          const { data:updatedUserProgress, error:updatedUserError }=await supabase.from("user_progress").update({hearts:Math.min(currentUserProgress.hearts+1,5), points:currentUserProgress.points+5 }).eq("user_id",currentUserProgress.user_id)

          return
        }
      

        const {data:inserProgress,error:insertError}=await supabase.from("challenge_progress").insert([{"challenge_id":challengeId,"user_id": userId,completed: true}])

        await supabase.from("user_progress").update([{points:currentUserProgress.points+10}]).eq("user_id",userId)
      
        



        




}

export const upserPoints=async(value:number)=>{
  const { data: { user }, error: userError }=await supabase.auth.getUser()
        if (userError || !user) {
            Alert.alert('Error', 'Unauthorized user');
            return;
          }
    
          const userId = user.id;

          const currentUserProgress=await getUserProgress()
          if (!currentUserProgress){
            throw new Error("progress not found")
          }

        await supabase.from("user_progress").update([{points:currentUserProgress.points+value}]).eq("user_id",userId)


}
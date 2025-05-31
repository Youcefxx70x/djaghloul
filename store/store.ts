import { useRouter } from "expo-router";
import { create } from "zustand";
const router=useRouter()
type ExitModalState={
    isOpen:boolean,
    open:()=>void,
    close:()=>void
}
type CourseModalState={
        isOpen:boolean,
        title:string,
        visible:boolean,
        //onPress:(x:boolean,href:any)=>void|undefined,
        //setOnPress:(press:any)=>void,
        open:()=>void,
        close:()=>void,
        setTitle:(x:string)=>void,
        locked:boolean,
        href:string,
        setParams:(loc:boolean,hr:string)=>void,
        setVis:()=>void,

}
export const useExitModal=create<ExitModalState>((set)=>({
    isOpen:false,
    open:()=>set({isOpen:true}),
    close:()=>set({isOpen:false})
}))

export const useCourseModal=create<CourseModalState>((set)=>({
    visible:false,
    isOpen:false,
    title:"",
    
    setVis:()=>set((state)=>({visible:!state.visible})),
   
    /*onPress:(locked:boolean,href:any)=>{  console.log("hello")
        if(!locked){
            router.push(href)
        }
    },*/
    locked:false,
    href:"",
    
    setParams:(loc:boolean,hr:string)=>set({locked:loc,href:hr}),
    setTitle:(tit:string)=>set({title:tit}),
    //setOnPress:(press:()=>void)=>set({onPress:press}),
    open:()=>set({isOpen:true}),
    close:()=>set({isOpen:false})
}))


export const useHeartsModal=create<ExitModalState>((set)=>({
    isOpen:false,
    open:()=>set({isOpen:true}),
    close:()=>set({isOpen:false})
}))


export const usePractiseModal=create<ExitModalState>((set)=>({
    isOpen:false,
    open:()=>set({isOpen:true}),
    close:()=>set({isOpen:false})
}))

export const useChallengeModal=create<ExitModalState>((set)=>({
    isOpen:false,
    open:()=>set({isOpen:true}),
    close:()=>set({isOpen:false})
}))
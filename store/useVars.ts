import { create } from "zustand";


type backMenuState={
    isBack:boolean,
    change:()=>void,
}

export const useBackButton=create<backMenuState>((set)=>({
    isBack:false,
    change:()=>set((state)=>({isBack:!state.isBack})),

}))


export const useGlobalRetrieveFail=create((set)=>({
    no_result:false,
    report:()=>set({no_result:true})

}))
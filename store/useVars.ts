import { create } from "zustand";


type backMenuState={
    isBack:boolean,
    change:()=>void,
}

export const useBackButton=create<backMenuState>((set)=>({
    isBack:false,
    change:()=>set((state)=>({isBack:!state.isBack})),

}))
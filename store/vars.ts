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

type RefreshState = {
  toRefresh: boolean;
  setToRefresh: (b:boolean) => void;
};

export const useRefresh = create<RefreshState>((set, get) => ({
  toRefresh: false,
  setToRefresh: (b) => set((state) => ({ toRefresh: b })),
}));
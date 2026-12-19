import { monthlyData } from "@/data/staticData";
import { create } from "zustand";

interface MonthStore {
    currentMonth: number;
    setCurrentMonth: (m: number) => void;
}

export const useMonthStore = create<MonthStore>((set) => ({
    currentMonth: monthlyData.length - 1,
    setCurrentMonth: (m) => set({currentMonth: m})
}))
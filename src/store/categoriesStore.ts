import { create } from "zustand";
import axiosApi from "../axiosApi";
import type { CategoriesList, CategoryWithId } from "../types";

interface CategoriesState {
    categories: CategoryWithId[];
    categoriesLoading: boolean;
    fetchCategories: () => Promise<void>;
}

export const useCategoriesStore = create<CategoriesState>((set) => ({
    categories: [],
    categoriesLoading: false,

    fetchCategories: async () => {
        set({ categoriesLoading: true });

        try {
            const { data } = await axiosApi<CategoriesList | null>("/categories.json");

            const categories = data
                ? Object.keys(data).map((id) => ({
                    id,
                    ...data[id],
                }))
                : [];

            set({ categories });
        } finally {
            set({ categoriesLoading: false });
        }
    },
}));
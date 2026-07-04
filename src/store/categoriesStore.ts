import { create } from "zustand";
import axiosApi from "../axiosApi";
import type { CategoriesList, Category, CategoryWithId } from "../types";

interface CategoriesState {
    categories: CategoryWithId[];
    categoriesLoading: boolean;
    categoriesSaving: boolean;
    fetchCategories: () => Promise<void>;
    createCategory: (category: Category) => Promise<void>;
    updateCategory: (id: string, category: Category) => Promise<void>;
    deleteCategory: (id: string) => Promise<void>;
}

export const useCategoriesStore = create<CategoriesState>((set) => ({
    categories: [],
    categoriesLoading: false,
    categoriesSaving: false,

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

    createCategory: async (category) => {
        set({ categoriesSaving: true });

        try {
            await axiosApi.post("/categories.json", category);
        } finally {
            set({ categoriesSaving: false });
        }
    },

    updateCategory: async (id, category) => {
        set({ categoriesSaving: true });

        try {
            await axiosApi.put(`/categories/${id}.json`, category);
        } finally {
            set({ categoriesSaving: false });
        }
    },

    deleteCategory: async (id) => {
        await axiosApi.delete(`/categories/${id}.json`);
    },
}));
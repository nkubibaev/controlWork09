export type CategoryType = "income" | "expense";

export interface Category {
    type: CategoryType;
    name: string;
}

export interface CategoryWithId extends Category {
    id: string;
}

export interface CategoriesList {
    [id: string]: Category;
}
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

export interface Transaction {
    category: string;
    amount: number;
    createdAt: string;
}

export interface TransactionWithId extends Transaction {
    id: string;
}

export interface TransactionsList {
    [id: string]: Transaction;
}
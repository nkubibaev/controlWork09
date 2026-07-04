import { create } from "zustand";
import axiosApi from "../axiosApi";
import type { Transaction, TransactionsList, TransactionWithId } from "../types";

interface TransactionsState {
    transactions: TransactionWithId[];
    transactionsLoading: boolean;
    transactionsSaving: boolean;
    fetchTransactions: () => Promise<void>;
    createTransaction: (transaction: Transaction) => Promise<void>;
    updateTransaction: (id: string, transaction: Transaction) => Promise<void>;
    deleteTransaction: (id: string) => Promise<void>;
}

export const useTransactionsStore = create<TransactionsState>((set) => ({
    transactions: [],
    transactionsLoading: false,
    transactionsSaving: false,

    fetchTransactions: async () => {
        set({ transactionsLoading: true });

        try {
            const { data } = await axiosApi<TransactionsList | null>("/transactions.json");

            const transactions = data
                ? Object.keys(data)
                    .map((id) => ({
                        id,
                        ...data[id],
                    }))
                    .sort(
                        (a, b) =>
                            new Date(b.createdAt).getTime() -
                            new Date(a.createdAt).getTime()
                    )
                : [];

            set({ transactions });
        } finally {
            set({ transactionsLoading: false });
        }
    },

    createTransaction: async (transaction) => {
        set({ transactionsSaving: true });

        try {
            await axiosApi.post("/transactions.json", transaction);
        } finally {
            set({ transactionsSaving: false });
        }
    },

    updateTransaction: async (id, transaction) => {
        set({ transactionsSaving: true });

        try {
            await axiosApi.put(`/transactions/${id}.json`, transaction);
        } finally {
            set({ transactionsSaving: false });
        }
    },

    deleteTransaction: async (id) => {
        await axiosApi.delete(`/transactions/${id}.json`);
    },
}));
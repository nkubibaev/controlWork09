import { Box, Button, Paper, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import Spinner from "../../components/Spinner/Spinner";
import TransactionForm from "../../components/TransactionForm/TransactionForm";
import TransactionItem from "../../components/TransactionItem/TransactionItem";
import { useCategoriesStore } from "../../store/categoriesStore";
import { useTransactionsStore } from "../../store/transactionsStore";
import type { Transaction, TransactionWithId } from "../../types";

const TransactionsPage = () => {
    const {
        transactions,
        transactionsLoading,
        transactionsSaving,
        fetchTransactions,
        createTransaction,
        updateTransaction,
        deleteTransaction,
    } = useTransactionsStore();

    const { categories, fetchCategories } = useCategoriesStore();
    const [open, setOpen] = useState(false);
    const [editingTransaction, setEditingTransaction] = useState<TransactionWithId | null>(null);

    useEffect(() => {
        void fetchCategories();
        void fetchTransactions();
    }, [fetchCategories, fetchTransactions]);

    const total = transactions.reduce((sum, transaction) => {
        const category = categories.find((item) => item.id === transaction.category);

        if (category?.type === "income") {
            return sum + transaction.amount;
        }

        return sum - transaction.amount;
    }, 0);

    const openCreateModal = () => {
        setEditingTransaction(null);
        setOpen(true);
    };

    const openEditModal = (transaction: TransactionWithId) => {
        setEditingTransaction(transaction);
        setOpen(true);
    };

    const submitTransaction = async (transaction: Transaction) => {
        if (editingTransaction) {
            await updateTransaction(editingTransaction.id, transaction);
        } else {
            await createTransaction(transaction);
        }

        await fetchTransactions();
    };

    const removeTransaction = async (id: string) => {
        if (confirm("Удалить транзакцию?")) {
            await deleteTransaction(id);
            await fetchTransactions();
        }
    };

    return (
        <Box>
            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
                <Typography variant="h4" sx={{ fontWeight: 700 }}>
                    Transactions
                </Typography>

                <Button variant="contained" onClick={openCreateModal}>
                    Add
                </Button>
            </Box>

            <Paper sx={{ p: 3, mb: 3, display: "flex", justifyContent: "space-between" }}>
                <Typography variant="h5" sx={{ fontWeight: 700 }}>
                    Total:
                </Typography>

                <Typography
                    variant="h5"
                    sx={{ fontWeight: 700 }}
                    color={total >= 0 ? "success.main" : "error.main"}
                >
                    {total} KGS
                </Typography>
            </Paper>

            {transactionsLoading ? (
                <Spinner />
            ) : (
                <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    {transactions.map((transaction) => (
                        <TransactionItem
                            key={transaction.id}
                            transaction={transaction}
                            categories={categories}
                            onEdit={openEditModal}
                            onDelete={removeTransaction}
                        />
                    ))}
                </Box>
            )}

            <TransactionForm
                open={open}
                onClose={() => setOpen(false)}
                onSubmit={submitTransaction}
                categories={categories}
                existingTransaction={editingTransaction}
                loading={transactionsSaving}
            />
        </Box>
    );
};

export default TransactionsPage;
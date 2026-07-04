import { Box, Paper, Typography } from "@mui/material";
import { useEffect } from "react";
import Spinner from "../../components/Spinner/Spinner";
import { useCategoriesStore } from "../../store/categoriesStore";
import { useTransactionsStore } from "../../store/transactionsStore";

const TransactionsPage = () => {
    const { categories, fetchCategories } = useCategoriesStore();
    const { transactions, transactionsLoading, fetchTransactions } = useTransactionsStore();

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

    return (
        <Box>
            <Typography variant="h4" sx={{ mb: 3,  fontWeight: 700 }}>
                Transactions
            </Typography>

            <Paper sx={{ p: 3, mb: 3, display: "flex", justifyContent: "space-between" }}>
                <Typography variant="h5" sx={{ fontWeight: 700 }}>
                    Total:
                </Typography>

                <Typography
                    variant="h5"
                    color={total >= 0 ? "success.main" : "error.main"}
                    sx={{
                        fontWeight: 700
                    }}
                >
                    {total} KGS
                </Typography>
            </Paper>

            {transactionsLoading ? (
                <Spinner />
            ) : (
                <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    {transactions.map((transaction) => {
                        const category = categories.find(
                            (item) => item.id === transaction.category
                        );

                        const isIncome = category?.type === "income";

                        return (
                            <Paper
                                key={transaction.id}
                                sx={{
                                    p: 2,
                                    display: "flex",
                                    justifyContent: "space-between",
                                }}
                            >
                                <Typography>
                                    {new Date(transaction.createdAt).toLocaleString()}
                                </Typography>

                                <Typography>{category?.name || "Unknown category"}</Typography>

                                <Typography color={isIncome ? "success.main" : "error.main"}>
                                    {isIncome ? "+" : "-"}
                                    {transaction.amount} KGS
                                </Typography>
                            </Paper>
                        );
                    })}
                </Box>
            )}
        </Box>
    );
};

export default TransactionsPage;
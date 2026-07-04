import { Box, IconButton, Paper, Typography } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import type { CategoryWithId, TransactionWithId } from "../../types";

interface Props {
    transaction: TransactionWithId;
    categories: CategoryWithId[];
    onEdit: (transaction: TransactionWithId) => void;
    onDelete: (id: string) => void;
}

const TransactionItem = ({ transaction, categories, onEdit, onDelete }: Props) => {
    const category = categories.find((item) => item.id === transaction.category);
    const isIncome = category?.type === "income";

    return (
        <Paper
            elevation={2}
            sx={{
                p: 2,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 2,
            }}
        >
            <Typography sx={{ width: 180 }}>
                {new Date(transaction.createdAt).toLocaleString()}
            </Typography>

            <Typography sx={{ flexGrow: 1, fontWeight: 600 }}>
                {category?.name || "Unknown category"}
            </Typography>

            <Typography
                sx={{
                    width: 140,
                    textAlign: "right",
                    fontWeight: 700,
                    color: isIncome ? "success.main" : "error.main",
                }}
            >
                {isIncome ? "+" : "-"}
                {transaction.amount} KGS
            </Typography>

            <Box>
                <IconButton onClick={() => onEdit(transaction)}>
                    <EditIcon />
                </IconButton>

                <IconButton color="error" onClick={() => onDelete(transaction.id)}>
                    <DeleteIcon />
                </IconButton>
            </Box>
        </Paper>
    );
};

export default TransactionItem;
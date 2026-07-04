import { Button, Dialog, DialogActions, DialogContent, DialogTitle, InputAdornment, MenuItem, TextField } from "@mui/material";
import { type ChangeEvent, type SubmitEvent, useEffect, useState } from "react";
import type { CategoryType, CategoryWithId, Transaction, TransactionWithId } from "../../types";
import { categoryTypes } from "../../constants";

interface Props {
    open: boolean;
    onClose: () => void;
    onSubmit: (transaction: Transaction) => Promise<void>;
    categories: CategoryWithId[];
    existingTransaction: TransactionWithId | null;
    loading: boolean;
}

interface TransactionFormState {
    type: CategoryType;
    category: string;
    amount: string;
}

const emptyForm: TransactionFormState = {
    type: "income",
    category: "",
    amount: "",
};

const TransactionForm = ({
                             open,
                             onClose,
                             onSubmit,
                             categories,
                             existingTransaction,
                             loading,
                         }: Props) => {
    const [form, setForm] = useState<TransactionFormState>(emptyForm);

    const filteredCategories = categories.filter(
        (category) => category.type === form.type
    );

    useEffect(() => {
        if (existingTransaction) {
            const currentCategory = categories.find(
                (category) => category.id === existingTransaction.category
            );

            setForm({
                type: currentCategory?.type || "income",
                category: existingTransaction.category,
                amount: String(existingTransaction.amount),
            });
        } else {
            setForm(emptyForm);
        }
    }, [existingTransaction, categories, open]);

    const changeForm = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        setForm((prevState) => ({
            ...prevState,
            [name]: value,
            ...(name === "type" ? { category: "" } : {}),
        }));
    };

    const submitForm = async (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!form.category) {
            alert("Выберите категорию");
            return;
        }

        if (!form.amount || Number(form.amount) <= 0) {
            alert("Введите сумму больше 0");
            return;
        }

        const transaction: Transaction = {
            category: form.category,
            amount: Number(form.amount),
            createdAt: existingTransaction
                ? existingTransaction.createdAt
                : new Date().toISOString(),
        };

        await onSubmit(transaction);
        onClose();
    };

    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
            <form onSubmit={submitForm}>
                <DialogTitle>
                    {existingTransaction ? "Edit transaction" : "Add transaction"}
                </DialogTitle>

                <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2, pt: 2 }}>
                    <TextField
                        select
                        label="Type"
                        name="type"
                        value={form.type}
                        onChange={changeForm}
                    >
                        {categoryTypes.map((type) => (
                            <MenuItem key={type.value} value={type.value}>
                                {type.title}
                            </MenuItem>
                        ))}
                    </TextField>

                    <TextField
                        select
                        label="Category"
                        name="category"
                        value={form.category}
                        onChange={changeForm}
                    >
                        {filteredCategories.map((category) => (
                            <MenuItem key={category.id} value={category.id}>
                                {category.name}
                            </MenuItem>
                        ))}
                    </TextField>

                    <TextField
                        label="Amount"
                        name="amount"
                        type="number"
                        value={form.amount}
                        onChange={changeForm}
                        slotProps={{
                            input: {
                                endAdornment: (
                                    <InputAdornment position="end">KGS</InputAdornment>
                                ),
                            },
                        }}
                    />
                </DialogContent>

                <DialogActions>
                    <Button onClick={onClose}>Cancel</Button>
                    <Button type="submit" variant="contained" disabled={loading}>
                        {loading ? "Saving..." : "Save"}
                    </Button>
                </DialogActions>
            </form>
        </Dialog>
    );
};

export default TransactionForm;
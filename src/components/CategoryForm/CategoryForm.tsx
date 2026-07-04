import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    MenuItem,
    TextField,
} from "@mui/material";
import { useEffect, useState } from "react";
import { type ChangeEvent, type SubmitEvent } from "react";
import type { Category, CategoryWithId } from "../../types";
import { categoryTypes } from "../../constants";

interface Props {
    open: boolean;
    onClose: () => void;
    onSubmit: (category: Category) => Promise<void>;
    existingCategory: CategoryWithId | null;
    loading: boolean;
}

const emptyCategory: Category = {
    type: "income",
    name: "",
};

const CategoryForm = ({ open, onClose, onSubmit, existingCategory, loading }: Props) => {
    const [category, setCategory] = useState<Category>(emptyCategory);

    useEffect(() => {
        if (existingCategory) {
            setCategory({
                type: existingCategory.type,
                name: existingCategory.name,
            });
        } else {
            setCategory(emptyCategory);
        }
    }, [existingCategory, open]);

    const changeCategory = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        setCategory((prevState) => ({
            ...prevState,
            [name]: value,
        }));
    };

    const submitForm = async (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!category.name.trim()) {
            alert("Введите название категории");
            return;
        }

        await onSubmit(category);
        onClose();
    };

    return (
        <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
            <form onSubmit={submitForm}>
                <DialogTitle>
                    {existingCategory ? "Edit category" : "Add category"}
                </DialogTitle>

                <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2, pt: 2 }}>
                    <TextField
                        select
                        label="Type"
                        name="type"
                        value={category.type}
                        onChange={changeCategory}
                    >
                        {categoryTypes.map((type) => (
                            <MenuItem key={type.value} value={type.value}>
                                {type.title}
                            </MenuItem>
                        ))}
                    </TextField>

                    <TextField
                        label="Name"
                        name="name"
                        value={category.name}
                        onChange={changeCategory}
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

export default CategoryForm;
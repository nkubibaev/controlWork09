import { Box, Button, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import CategoryForm from "../../components/CategoryForm/CategoryForm";
import CategoryItem from "../../components/CategoryItem/CategoryItem";
import Spinner from "../../components/Spinner/Spinner";
import { useCategoriesStore } from "../../store/categoriesStore";
import type { Category, CategoryWithId } from "../../types";

const CategoriesPage = () => {
    const {
        categories,
        categoriesLoading,
        categoriesSaving,
        fetchCategories,
        createCategory,
        updateCategory,
        deleteCategory,
    } = useCategoriesStore();

    const [open, setOpen] = useState(false);
    const [editingCategory, setEditingCategory] = useState<CategoryWithId | null>(null);

    useEffect(() => {
        void fetchCategories();
    }, [fetchCategories]);

    const openCreateModal = () => {
        setEditingCategory(null);
        setOpen(true);
    };

    const openEditModal = (category: CategoryWithId) => {
        setEditingCategory(category);
        setOpen(true);
    };

    const submitCategory = async (category: Category) => {
        if (editingCategory) {
            await updateCategory(editingCategory.id, category);
        } else {
            await createCategory(category);
        }

        await fetchCategories();
    };

    const removeCategory = async (id: string) => {
        if (confirm("Удалить категорию?")) {
            await deleteCategory(id);
            await fetchCategories();
        }
    };

    return (
        <Box>
            <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
                <Typography variant="h4" sx={{ fontWeight: 700 }} >
                    Categories
                </Typography>

                <Button variant="contained" onClick={openCreateModal}>
                    Add
                </Button>
            </Box>

            {categoriesLoading ? (
                <Spinner />
            ) : (
                <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    {categories.map((category) => (
                        <CategoryItem
                            key={category.id}
                            category={category}
                            onEdit={openEditModal}
                            onDelete={removeCategory}
                        />
                    ))}
                </Box>
            )}

            <CategoryForm
                open={open}
                onClose={() => setOpen(false)}
                onSubmit={submitCategory}
                existingCategory={editingCategory}
                loading={categoriesSaving}
            />
        </Box>
    );
};

export default CategoriesPage;
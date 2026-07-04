import { Box, Paper, Typography } from "@mui/material";
import { useEffect } from "react";
import Spinner from "../../components/Spinner/Spinner";
import { useCategoriesStore } from "../../store/categoriesStore";

const CategoriesPage = () => {
    const { categories, categoriesLoading, fetchCategories } = useCategoriesStore();

    useEffect(() => {
        void fetchCategories();
    }, [fetchCategories]);

    return (
        <Box>
            <Typography variant="h4" sx={{ mb: 3, fontWeight: 700 }}>
                Categories
            </Typography>

            {categoriesLoading ? (
                <Spinner />
            ) : (
                <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                    {categories.map((category) => (
                        <Paper key={category.id} sx={{ p: 2 }}>
                            <Typography variant="h6">{category.name}</Typography>
                            <Typography
                                color={category.type === "income" ? "success.main" : "error.main"}
                            >
                                {category.type}
                            </Typography>
                        </Paper>
                    ))}
                </Box>
            )}
        </Box>
    );
};

export default CategoriesPage;
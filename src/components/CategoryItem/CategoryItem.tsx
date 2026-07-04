import { Box, IconButton, Paper, Typography } from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import type { CategoryWithId } from "../../types";

interface Props {
    category: CategoryWithId;
    onEdit: (category: CategoryWithId) => void;
    onDelete: (id: string) => void;
}

const CategoryItem = ({ category, onEdit, onDelete }: Props) => {
    return (
        <Paper
            elevation={2}
            sx={{
                p: 2,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
            }}
        >
            <Box>
                <Typography variant="h6">{category.name}</Typography>
                <Typography sx={{
                    color: category.type === "income" ? "success.main" : "error.main",
                    fontWeight: 700,
                }}>
                    {category.type}
                </Typography>
            </Box>

            <Box>
                <IconButton onClick={() => onEdit(category)}>
                    <EditIcon />
                </IconButton>

                <IconButton color="error" onClick={() => onDelete(category.id)}>
                    <DeleteIcon />
                </IconButton>
            </Box>
        </Paper>
    );
};

export default CategoryItem;
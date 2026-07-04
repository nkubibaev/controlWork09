import { Box, CircularProgress } from "@mui/material";

const Spinner = () => {
    return (
        <Box sx={{ display: "flex", justifyContent: "center", py: 5 }}>
            <CircularProgress />
        </Box>
    );
};

export default Spinner;
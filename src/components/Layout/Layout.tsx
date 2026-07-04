import { AppBar, Button, Container, Toolbar, Typography, Box } from "@mui/material";
import { NavLink, Outlet } from "react-router-dom";

const Layout = () => {
    return (
        <>
            <AppBar position="static" color="inherit">
                <Toolbar>
                    <Typography
                        component={NavLink}
                        to="/"
                        variant="h5"
                        sx={{
                            flexGrow: 1,
                            fontWeight: 700,
                            textDecoration: "none",
                            color: "inherit",
                        }}
                    >
                        Budget App
                    </Typography>

                    <Box sx={{ display: "flex", gap: 2 }}>
                        <Button component={NavLink} to="/categories" color="inherit">
                            Categories
                        </Button>

                        <Button component={NavLink} to="/" color="inherit">
                            Add
                        </Button>
                    </Box>
                </Toolbar>
            </AppBar>

            <Container maxWidth="md" sx={{ py: 4 }}>
                <Outlet />
            </Container>
        </>
    );
};

export default Layout;
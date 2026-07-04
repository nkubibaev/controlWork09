import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import TransactionsPage from "./pages/TransactionsPage/TransactionsPage";
import CategoriesPage from "./pages/CategoriesPage/CategoriesPage";

const App = () => {
    return (
        <Routes>
            <Route path="/" element={<Layout />}>
                <Route index element={<TransactionsPage />} />
                <Route path="categories" element={<CategoriesPage />} />
            </Route>
        </Routes>
    );
};

export default App;
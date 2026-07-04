import { Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import AddUrl from "./pages/AddUrl";
import History from "./pages/History";

function App() {

    return (

        <Routes>

            <Route
                path="/"
                element={<Dashboard />}
            />

            <Route
                path="/add"
                element={<AddUrl />}
            />

            <Route
                path="/history/:id"
                element={<History />}
            />

        </Routes>

    );

}

export default App;
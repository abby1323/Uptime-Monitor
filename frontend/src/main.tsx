import React from "react";
import ReactDOM from "react-dom/client";

import { BrowserRouter } from "react-router-dom";

import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

import { ToastContainer } from "react-toastify";

import theme from "./theme/theme";

import App from "./App";

import "react-toastify/dist/ReactToastify.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
    <React.StrictMode>

        <BrowserRouter>

            <ThemeProvider theme={theme}>

                <CssBaseline />

                <App />

                <ToastContainer
                    position="top-right"
                    autoClose={2500}
                />

            </ThemeProvider>

        </BrowserRouter>

    </React.StrictMode>
);

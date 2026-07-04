import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
    Button,
    Container,
    Paper,
    Typography,
} from "@mui/material";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";

import Navbar from "../components/layout/Navbar";
import Loading from "../components/common/Loading";
import EmptyState from "../components/common/EmptyState";
// import HistoryTable from "../components/tables/HistoryTable";
import HistoryTable from "./HistoryTable";

import urlService from "../services/urlService";

import type { HealthCheckResponse } from "../models/HealthCheckResponse";

function History() {

    const { id } = useParams();

    const navigate = useNavigate();

    const [history, setHistory] = useState<HealthCheckResponse[]>([]);

    const [loading, setLoading] = useState(true);

    const loadHistory = async () => {

        try {

            if (!id) {
                return;
            }

            const response =
                await urlService.getHistory(Number(id));

            setHistory(response);

        } catch (error) {

            console.error(error);

        } finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        loadHistory();

    }, [id]);

    if (loading) {

        return (
            <>
                <Navbar />
                <Loading />
            </>
        );

    }

    return (

        <>
            <Navbar />

            <Container
                maxWidth="lg"
                sx={{
                    mt: 5,
                    mb: 5,
                }}
            >

                <Paper
                    elevation={3}
                    sx={{
                        p: 4,
                    }}
                >

                    <Button
                        startIcon={<ArrowBackIcon />}
                        onClick={() => navigate("/")}
                        sx={{
                            mb: 3,
                        }}
                    >
                        Back
                    </Button>

                    <Typography
                        variant="h5"
                        sx={{
                            fontWeight: 600,
                            mb: 3,
                        }}
                    >

                        {history.length > 0
                            ? history[0].url
                            : "History"}

                    </Typography>

                    {
                        history.length === 0
                            ? <EmptyState />
                            : <HistoryTable history={history} />
                    }

                </Paper>

            </Container>

        </>

    );

}

export default History;
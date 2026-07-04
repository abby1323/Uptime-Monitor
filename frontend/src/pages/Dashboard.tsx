import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { Alert,Button, Container, Paper, Stack, Typography } from "@mui/material";
import AddIcon from "@mui/icons-material/Add";

import Navbar from "../components/layout/Navbar";
import Loading from "../components/common/Loading";
import EmptyState from "../components/common/EmptyState";
import  UrlTable from "../components/tables/UrlTable";

import urlService from "../services/urlService";

import type { HealthCheckResponse } from "../models/HealthCheckResponse";

function Dashboard() {
    const navigate = useNavigate();

    const [urls, setUrls] = useState<HealthCheckResponse[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error,setError] = useState<string | null>(null);

    const loadUrls = async () => {
        try {
            const response = await urlService.getUrls();
            setUrls(response);
        } catch (error) {
            console.error("Failed to load URLs", error);
            setError("Failed to load URLs. Is the backend running?");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (urlId: number) => {
    try {
            await urlService.deleteUrl(urlId);
            await loadUrls();
        } catch (error) {
            console.error(error);
            setError("Failed to delete URL. Please try again");
        }
    };

    useEffect(() => {
        loadUrls();

        const interval = setInterval(() => {
            loadUrls();
        }, 10000);

        return () => clearInterval(interval);
    }, []);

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
                    <Stack
                        direction="row"
                        sx={{
                            justifyContent: "space-between",
                            alignItems: "center",
                            mb: 3,
                        }}
                    >
                        <Typography variant="h5" sx={{
                            fontWeight:600,
                        }}>
                            Monitored URLs
                        </Typography>

                        <Button
                            variant="contained"
                            startIcon={<AddIcon />}
                            onClick={() => navigate("/add")}
                        >
                            Add URL
                        </Button>
                    </Stack>
                    {error && (
                        <Alert 
                            severity="error"
                            sx={{mb:2}}
                            onClose={()=> setError(null)}
                    >{error}
                    </Alert>
                    )}

                    {urls.length === 0 ? (
                        <EmptyState />
                    ) : (
                        <UrlTable 
                        urls={urls} 
                        onDelete={handleDelete}/>
                    )}
                </Paper>
            </Container>
        </>
    );
}

export default Dashboard;
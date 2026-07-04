import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

import {
    Box,
    Button,
    Container,
    Paper,
    TextField,
    Typography,
} from "@mui/material";

import ArrowBackIcon from "@mui/icons-material/ArrowBack";

import { toast } from "react-toastify";

import Navbar from "../components/layout/Navbar";
import urlService from "../services/urlService";

import type { UrlRequest } from "../models/UrlRequest";

function AddUrl() {

    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<UrlRequest>();

    const onSubmit = async (data: UrlRequest) => {

        try {

            await urlService.addUrl(data);

            toast.success("URL added successfully.");

            navigate("/");

        } catch (error) {

            console.error(error);

            toast.error("Unable to add URL.");

        }

    };

    return (

        <>
            <Navbar />

            <Container
                maxWidth="sm"
                sx={{
                    mt: 5,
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
                            mb: 2,
                        }}
                    >
                        Back
                    </Button>

                    <Typography
                        variant="h5"
                        sx={{
                            mb: 3,
                            fontWeight: 600,
                        }}
                    >
                        Add New URL
                    </Typography>

                    <Box
                        component="form"
                        onSubmit={handleSubmit(onSubmit)}
                        sx={{
                            display: "flex",
                            flexDirection: "column",
                            gap: 3,
                        }}
                    >

                        <TextField

                            label="Name"

                            fullWidth

                            {...register("name", {
                                required: "Name is required",
                            })}

                            error={!!errors.name}

                            helperText={errors.name?.message}

                        />

                        <TextField

                            label="URL"

                            fullWidth

                            {...register("url", {
                                required: "URL is required",
                                pattern: {
                                    value: /^https?:\/\/.+$/,
                                    message: "Enter a valid URL",
                                },
                            })}

                            error={!!errors.url}

                            helperText={errors.url?.message}

                        />

                        <Button

                            type="submit"

                            variant="contained"

                            disabled={isSubmitting}

                        >

                            Add URL

                        </Button>

                    </Box>

                </Paper>

            </Container>

        </>

    );

}

export default AddUrl;
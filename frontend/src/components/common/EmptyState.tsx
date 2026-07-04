import { Paper, Typography } from "@mui/material";

function EmptyState() {

    return (

        <Paper
            sx={{
                p: 5,
                textAlign: "center"
            }}
        >

            <Typography variant="h6">

                No monitored URLs yet.

            </Typography>

            <Typography
                color="text.secondary"
            >

                Click "Add URL" to begin monitoring.

            </Typography>

        </Paper>

    );

}

export default EmptyState;
import { AppBar, Toolbar, Typography } from "@mui/material";

function Navbar() {

    return (

        <AppBar position="static">

            <Toolbar>

                <Typography
                    variant="h6"
                    sx={{ fontWeight: 600 }}
                >
                    Uptime Monitor
                </Typography>

            </Toolbar>

        </AppBar>

    );

}

export default Navbar;
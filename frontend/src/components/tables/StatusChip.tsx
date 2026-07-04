import {
    Chip,
    CircularProgress
} from "@mui/material";

type Props = {

    isUp: boolean | null;

};

function StatusChip({ isUp }: Props) {

    if (isUp === null) {

        return (

            <Chip

                icon={
                    <CircularProgress
                        size={14}
                    />
                }

                label="Pending"

                color="warning"

                variant="outlined"
            />

        );

    }

    if (isUp) {

        return (

            <Chip

                label="Up"

                color="success"

            />

        );

    }

    return (

        <Chip

            label="Down"

            color="error"

        />

    );

}

export default StatusChip;
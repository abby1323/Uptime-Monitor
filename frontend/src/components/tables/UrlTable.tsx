import {
    IconButton,
    Link,
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
    Tooltip,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";
import { useNavigate } from "react-router-dom";
import dayjs from "dayjs";

import StatusChip from "./StatusChip";

import type { HealthCheckResponse } from "../../models/HealthCheckResponse";

type Props = {
    urls: HealthCheckResponse[];
    onDelete: (urlId: number) => void;
};

function UrlTable({ urls, onDelete }: Props) {
    const navigate = useNavigate();

    const formatResponseTime = (responseTime: number | null) => {
        if (responseTime === null) {
            return "-";
        }

        return `${responseTime} ms`;
    };

    const formatLastCheck = (lastCheck: string | null) => {
        if (lastCheck === null) {
            return "-";
        }

        return dayjs(lastCheck).format("DD MMM YYYY hh:mm A");
    };

    const formatStatusCode = (statusCode: number | null) => {
        if (statusCode === null) {
            return "-";
        }

        return statusCode;
    };

    return (
        <Table>
            <TableHead>
                <TableRow>
                    <TableCell>
                        <strong>URL</strong>
                    </TableCell>

                    <TableCell>
                        <strong>Status</strong>
                    </TableCell>

                    <TableCell>
                        <strong>Status Code</strong>
                    </TableCell>

                    <TableCell>
                        <strong>Response Time</strong>
                    </TableCell>

                    <TableCell>
                        <strong>Last Checked</strong>
                    </TableCell>

                    <TableCell align="center">
                        <strong>Actions</strong>
                    </TableCell>
                </TableRow>
            </TableHead>

            <TableBody>
                {urls.map((url) => (
                    <TableRow
                        key={url.urlId}
                        hover
                    >
                        <TableCell>
                            <Link
                                component="button"
                                underline="hover"
                                onClick={() =>
                                    navigate(`/history/${url.urlId}`)
                                }
                            >
                                {url.url}
                            </Link>
                        </TableCell>

                        <TableCell>
                            <StatusChip isUp={url.isUp} />
                        </TableCell>

                        <TableCell>
                            {formatStatusCode(url.statusCode)}
                        </TableCell>

                        <TableCell>
                            {formatResponseTime(url.responseTime)}
                        </TableCell>

                        <TableCell>
                            {formatLastCheck(url.lastCheck)}
                        </TableCell>

                        <TableCell align="center">
                            <Tooltip title="Delete URL">
                                <IconButton
                                    color="error"
                                    onClick={() =>
                                        onDelete(url.urlId)
                                    }
                                >
                                    <DeleteIcon />
                                </IconButton>
                            </Tooltip>
                        </TableCell>
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
}

export default UrlTable;
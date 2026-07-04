import dayjs from "dayjs";

import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableRow,
} from "@mui/material";

import StatusChip from "../components/tables/StatusChip";

import type { HealthCheckResponse } from "../models/HealthCheckResponse";

type Props = {

    history: HealthCheckResponse[];

};

function HistoryTable({ history }: Props) {

    const formatResponseTime = (
        responseTime: number | null
    ) => {

        if (responseTime === null) {

            return "-";

        }

        return `${responseTime} ms`;

    };

    const formatLastCheck = (
        lastCheck: string | null
    ) => {

        if (lastCheck === null) {

            return "-";

        }

        return dayjs(lastCheck)
            .format("DD MMM YYYY hh:mm:ss A");

    };

    return (

        <Table>

            <TableHead>

                <TableRow>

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
                        <strong>Checked At</strong>
                    </TableCell>

                    <TableCell>
                        <strong>Error</strong>
                    </TableCell>

                </TableRow>

            </TableHead>

            <TableBody>

                {
                    history.map((check, index) => (

                        <TableRow
                            key={index}
                            hover
                        >

                            <TableCell>

                                <StatusChip
                                    isUp={check.isUp}
                                />

                            </TableCell>

                            <TableCell>

                                {
                                    check.statusCode ??
                                    "-"
                                }

                            </TableCell>

                            <TableCell>

                                {
                                    formatResponseTime(
                                        check.responseTime
                                    )
                                }

                            </TableCell>

                            <TableCell>

                                {
                                    formatLastCheck(
                                        check.lastCheck
                                    )
                                }

                            </TableCell>

                            <TableCell>

                                {
                                    check.errorMessage ??
                                    "-"
                                }

                            </TableCell>

                        </TableRow>

                    ))
                }

            </TableBody>

        </Table>

    );

}

export default HistoryTable;
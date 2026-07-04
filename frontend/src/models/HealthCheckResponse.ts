export interface HealthCheckResponse {

    urlId: number;

    url: string;

    statusCode: number | null;

    responseTime: number | null;

    isUp: boolean | null;

    lastCheck: string | null;

    createdAt: string;

    errorMessage: string | null;
}
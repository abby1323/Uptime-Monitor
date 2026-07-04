import api from "../api/axios";

import type { HealthCheckResponse } from "../models/HealthCheckResponse";
import type { UrlRequest } from "../models/UrlRequest";
import type { UrlResponse } from "../models/UrlResponse";

class UrlService {

    async getUrls(): Promise<HealthCheckResponse[]> {

        const response =
            await api.get<HealthCheckResponse[]>("/urls");

        return response.data;
    }

    async addUrl(
        request: UrlRequest
    ): Promise<UrlResponse> {

        const response =
            await api.post<UrlResponse>("/urls", request);

        return response.data;
    }

    async getHistory(
        id: number
    ): Promise<HealthCheckResponse[]> {

        const response =
            await api.get<HealthCheckResponse[]>(
                `/urls/${id}/history`
            );

        return response.data;
    }

    async deleteUrl(id: number): Promise<void> {

        await api.delete(`/urls/${id}`);

    }

}

export default new UrlService();
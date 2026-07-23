import type { AxiosInstance } from 'axios';

import { apiClient } from '../api/ApiClient';
import type { HealthResponse } from '../types/Health';

export class HealthService {
  private readonly client: AxiosInstance;

  public constructor(client: AxiosInstance) {
    this.client = client;
  }

  public async getHealth(): Promise<HealthResponse> {
    const response = await this.client.get<HealthResponse>('/api/health');

    return response.data;
  }
}

export const healthService = new HealthService(apiClient);

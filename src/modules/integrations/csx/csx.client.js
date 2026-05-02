import axios from 'axios';
import { services } from '../../../config/services.js';
import { env } from '../../../config/env.js';

export class CsxClient {
  constructor() {
    this.http = axios.create({
      baseURL: services.csx,
      timeout: 10000
    });
  }

  async attachRmsRequest({ csxCaseId, rmsRequestId, status }) {
    if (env.USE_MOCK_CLIENTS) {
      return { csxCaseId, rmsRequestId, status };
    }

    const { data } = await this.http.post(`/cases/${csxCaseId}/rms-request`, {
      rmsRequestId,
      status
    });

    return data;
  }

  async updateCaseStatus({ csxCaseId, rmsRequestId, status, comment }) {
    if (env.USE_MOCK_CLIENTS) {
      return { csxCaseId, rmsRequestId, status, comment };
    }

    const { data } = await this.http.patch(`/cases/${csxCaseId}/rms-status`, {
      rmsRequestId,
      status,
      comment
    });

    return data;
  }
}

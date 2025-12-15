import { APIRequestContext } from '@playwright/test';
import { endpointsPath } from './enums/endpointsPath';
import { BaseAPI } from '../../utils/API/BaseApi';

export class ApiLogin {

    private request: APIRequestContext;
    private apiBaseUrl: string;

    constructor(request: APIRequestContext) {
        this.request = request;
        this.apiBaseUrl = process.env.API_BASE_URL || '';
        if (!this.apiBaseUrl) {
            throw new Error('PAY_MAILBOX_BASE_URL environment variable is not set');
        }
    }

    async loginWithEmailEndpoint(email: string) {
        const formData = new URLSearchParams();
        formData.append('email', email);

        const response = await this.request.post(`${this.apiBaseUrl}${endpointsPath.LOGIN_QA}`, {
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded',
                'Connection': 'keep-alive',
                'X-Client-Id': process.env.CLIENT_ID || '',
                'X-Client-Secret': process.env.CLIENT_SECRET || '',
                'Accept': 'application/json',
            },
            data: formData.toString(),
        });

        if (!response.ok()) {
            const errorText = await response.text();
            throw new Error(`Login failed with status ${response.status()}: ${errorText}`);
        }

        const responseBody = await response.json();
        return BaseAPI.extractToken(responseBody);
    }
}
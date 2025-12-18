import { APIRequestContext, expect } from '@playwright/test';
import { endpointsPath } from './enums/endpointsPath';

export class addWhitelist {

    private request: APIRequestContext;
    private apiBaseUrl: string;

    constructor(request: APIRequestContext) {
        this.request = request;
        this.apiBaseUrl = process.env.API_BASE_URL || '';
        if (!this.apiBaseUrl) {
            throw new Error('API_BASE_URL environment variable is not set');
        }
    }

    async addWhitelist(F5AccountNumber: string, token: string) {

        const response = await this.request.post(`${this.apiBaseUrl}${endpointsPath.ADD_WHITELIST}`, {
            headers: {
                'Content-Type': 'application/json',
                'Connection': 'keep-alive',
                'X-Client-Id': process.env.CLIENT_ID || '',
                'X-Client-Secret': process.env.CLIENT_SECRET || '',
                'Accept': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
            data: JSON.stringify ({
                type: '1',
                reference: F5AccountNumber
            }),
        });

        if (response.status() !== 201) {
            const errorText = await response.text();
            throw new Error(`Whitelisting f5 number failed with status ${response.status()}: ${errorText}`);
        }
        await expect(response.status()).toBe(201);

        const responseBody = await response.json();
        await expect(responseBody.reference).toBe(F5AccountNumber);
    }
}
import { APIRequestContext, expect } from '@playwright/test';
import { endpointsPath } from './enums/endpointsPath';
import userCredentials from '../testData/Cashflow/userCredentials';
import crypto from 'crypto';

const HMAC_ALGORITHM = 'sha256';

export class d360Webhooks {
    private request: APIRequestContext;
    private apiBaseUrl: string;
    private secret: string;

    constructor(request: APIRequestContext) {
        this.request = request;
        this.secret = process.env.D360_SECRET || '';
        this.apiBaseUrl = process.env.API_BASE_URL || '';
        if (!this.apiBaseUrl) {
            throw new Error('API_BASE_URL environment variable is not set');
        }
    }

    private generateSignature(method: string, host: string, path: string, body: string): string {
        const payload = [method, host, path, body].join('|');
        return crypto.createHmac(HMAC_ALGORITHM, this.secret).update(payload).digest('hex');
    }

    async sendOutgoingTransferReceived(senderReference: string) {
        const body = {
            type: 'OutgoingTransferReceived',
            payload: {
                senderReference,
                paymentId: '1fdd5f0d-123b-4930-bfea-b2d9ae67058b',
                status: 'PAID',
                createdAt: '2025-06-29T09:12:06.176Z'
            }
        };

        const method = 'POST';
        const host = this.apiBaseUrl.replace(/^https?:\/\//, '').split('/')[0];
        const path = endpointsPath.TRANSFER_RECEIVED;
        const bodyString = JSON.stringify(body);
        const url = `${this.apiBaseUrl}${path}`;

        const signature = this.generateSignature(method, host, path, bodyString);
        const basicAuthToken = Buffer.from(`${userCredentials.basicAuthUsername}:${userCredentials.basicAuthPassword}`).toString('base64');

        const response = await this.request.post(url, {
            headers: {
                'Content-Type': 'application/json',
                'X-Signature': signature,
                'Authorization': `Basic ${basicAuthToken}`
            },
            data: body
        });

        expect(response.ok()).toBeTruthy();
        return response;
    }

}
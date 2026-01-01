import { APIRequestContext, expect } from '@playwright/test';
import { endpointsPath } from './enums/endpointsPath';
import apiConfig from '../testData/Cashflow/apiConfing';
import { BaseAPI } from '../utils/API/BaseApi';
import d360Payloads from '../testData/Cashflow/payloads/d360Payloads.json';

type D360Event = 'OutgoingTransferReceived' | 'OutgoingTransferFailed' | 'OutgoingTransferReversed';

export class d360Webhooks {
    private request: APIRequestContext;
    private apiBaseUrl: string;
    private secret: string;
    private hmacAlgorithm: string;

    constructor(request: APIRequestContext) {
        this.request = request;
        this.secret = process.env.D360_SECRET || '';
        this.apiBaseUrl = process.env.API_BASE_URL || '';
        this.hmacAlgorithm = process.env.HMAC_ALGORITHM || '';
        if (!this.apiBaseUrl) {
            throw new Error('API_BASE_URL environment variable is not set');
        }
    }

    async sendD360Webhook(eventName: D360Event, overrides: Partial<typeof d360Payloads[D360Event]['payload']> = {}) {
        // Clone template to avoid mutation
        const body = structuredClone(d360Payloads[eventName]);

        // Inject dynamic values
        body.payload = { ...body.payload, ...overrides };

        // Map event to endpoint
        let path: string;
        switch (eventName) {
            case 'OutgoingTransferReceived':
                path = endpointsPath.OUTGOING_TRANSFER_RECEIVED;
                break;
            case 'OutgoingTransferFailed':
                path = endpointsPath.OUTGOING_TRANSFER_FAILED;
                break;
            case 'OutgoingTransferReversed':
                path = endpointsPath.OUTGOING_TRANSFER_REVERSED;
                break;
        }

        const method = 'POST';
        const host = this.apiBaseUrl.replace(/^https?:\/\//, '').split('/')[0];
        const bodyString = JSON.stringify(body);
        const url = `${this.apiBaseUrl}${path}`;

        const baseAPI = new BaseAPI();
        const signature = baseAPI.generateD360Signature(method, host, path, bodyString, this.hmacAlgorithm, this.secret);
        const basicAuthToken = Buffer.from(`${apiConfig.basicAuthUsername}:${apiConfig.basicAuthPassword}`).toString('base64');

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
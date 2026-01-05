import { APIRequestContext, expect } from '@playwright/test';
import { endpointsPath } from './enums/endpointsPath';
import apiConfig from '../testData/Cashflow/apiConfing';
import { D360API } from '../utils/API/d360Api';
import d360Payloads from '../testData/Cashflow/payloads/d360Payloads.json';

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

    async sendOutgoingTransferReceived(senderReference: string) {
        const body = structuredClone(d360Payloads.OutgoingTransferReceived);
        body.payload.senderReference = senderReference;

        const method = 'POST';
        const host = this.apiBaseUrl.replace(/^https?:\/\//, '').split('/')[0];
        const path = endpointsPath.OUTGOING_TRANSFER_RECEIVED;
        const bodyString = JSON.stringify(body);
        const url = `${this.apiBaseUrl}${path}`;

        const d360Api = new D360API();
        const signature = d360Api.generateD360Signature(method, host, path, bodyString, this.hmacAlgorithm, this.secret);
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
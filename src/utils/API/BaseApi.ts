import { Locator, Page } from '@playwright/test';
import { ui } from '../reusables';
import crypto from 'crypto';
export class BaseAPI {
   
    static extractToken(response: { token: string }): string {
        if (!response || !response.token) {
            throw new Error('Invalid response: Token not found');
        }
        return response.token;
    }

    static async clickAndGetResponseJson(page: Page, locator: Locator): Promise<any> {
        const responsePromise = page.waitForResponse(async (response) => {
            if (!response.ok()) return false;
            try {
                const json = await response.json();
                return json?.data?.reference;
            } catch {
                return false;
            }
        });
        await ui.click(page, locator);
        const response = await responsePromise;
        return await response.json();
    }

        generateD360Signature(method: string, host: string, path: string, body: string,hmac: string, secret: string): string {
        const payload = [method, host, path, body].join('|');
        return crypto.createHmac(hmac, secret).update(payload).digest('hex');
    }

}
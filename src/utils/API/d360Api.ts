import crypto from 'crypto';

export class D360API { 
        generateD360Signature(method: string, host: string, path: string, body: string,hmac: string, secret: string): string {
        const payload = [method, host, path, body].join('|');
        return crypto.createHmac(hmac, secret).update(payload).digest('hex');
    }

}
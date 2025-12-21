export class BaseAPI {
   
    static extractToken(response: { token: string }): string {
        if (!response || !response.token) {
            throw new Error('Invalid response: Token not found');
        }
        return response.token;
    }
}
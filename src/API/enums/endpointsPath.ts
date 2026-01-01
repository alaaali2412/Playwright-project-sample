export class endpointsPath {
    static readonly LOGIN_QA = '/qa/login';
    static readonly ADD_WHITELIST ='/qa/whitelists';
    
    // d360 webhook endpoints
    static readonly OUTGOING_TRANSFER_RECEIVED = '/webhooks/d360/notifications/outgoingTransferReceived';
    static readonly OUTGOING_TRANSFER_FAILED = '/webhooks/d360/notifications/outgoingTransferFailed';
    static readonly OUTGOING_TRANSFER_REVERSED = '/webhooks/d360/notifications/outgoingTransferReversed';    
}
class AdminOrderService {
    static cancellationRequests: any[] = []; // Store cancellation requests

    static receiveCancellationRequest(request: any) {
        this.cancellationRequests.push(request);
        console.log(`Received cancellation request for order ${request.orderId}.`);
    }

    processCancellationRequest(orderId: string, action: 'Accept' | 'Reject', reason?: string) {
        const request = AdminOrderService.cancellationRequests.find(req => req.orderId === orderId);
        if (!request) {
            console.log(`No cancellation request found for order ${orderId}.`);
            return;
        }

        if (action === 'Accept') {
            request.status = 'Accepted';
            console.log(`Cancellation request for order ${orderId} accepted.`);
            this.notifyUser(orderId, 'Your cancellation request has been accepted.');
        } else if (action === 'Reject') {
            request.status = 'Rejected';
            request.reason = reason;
            console.log(`Cancellation request for order ${orderId} rejected. Reason: ${reason}`);
            this.notifyUser(orderId, `Your cancellation request has been rejected. Reason: ${reason}`);
        }
    }

    notifyUser(orderId: string, message: string) {
        // Simulate notifying the user (e.g., via email or app notification)
        console.log(`Notification to user for order ${orderId}: ${message}`);
    }
}

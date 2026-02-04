const userOrderService = new UserOrderService();
const adminOrderService = new AdminOrderService();

// User requests order cancellation
userOrderService.requestOrderCancellation('order123', 'Changed my mind');

// Admin processes the cancellation request
adminOrderService.processCancellationRequest('order123', 'Reject', 'Order already shipped');
adminOrderService.processCancellationRequest('order123', 'Accept');

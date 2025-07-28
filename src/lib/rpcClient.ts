// Mock RPC client for future JSON-RPC backend integration
export interface RPCRequest {
  jsonrpc: '2.0';
  method: string;
  params?: any;
  id: string | number;
}

export interface RPCResponse {
  jsonrpc: '2.0';
  result?: any;
  error?: {
    code: number;
    message: string;
    data?: any;
  };
  id: string | number;
}

export interface OrderData {
  customerName: string;
  customerPhone: string;
  customerAddress: string;
  paymentMethod: string;
  items: Array<{
    id: string;
    name: string;
    price: number;
    quantity: number;
  }>;
  total: number;
}

class RPCClient {
  private baseUrl: string;
  private requestId: number = 1;

  constructor(baseUrl: string = '/api/rpc') {
    this.baseUrl = baseUrl;
  }

  private async makeRequest(method: string, params?: any): Promise<any> {
    const request: RPCRequest = {
      jsonrpc: '2.0',
      method,
      params,
      id: this.requestId++,
    };

    // For now, simulate API calls with mock responses
    return this.mockRPCCall(request);
  }

  private async mockRPCCall(request: RPCRequest): Promise<any> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500 + Math.random() * 1000));

    switch (request.method) {
      case 'getMenu':
        const { mockMenuData } = await import('../data/mockMenu');
        return {
          jsonrpc: '2.0',
          result: mockMenuData,
          id: request.id,
        };

      case 'placeOrder':
        return {
          jsonrpc: '2.0',
          result: {
            orderId: Math.random().toString(36).substr(2, 9),
            status: 'PENDING',
            estimatedTime: '25-30 minutes',
            message: 'Order placed successfully!',
          },
          id: request.id,
        };

      case 'getOrderStatus':
        const statuses = ['PENDING', 'ACCEPTED', 'PREPARING', 'READY', 'COMPLETED'];
        const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
        return {
          jsonrpc: '2.0',
          result: {
            orderId: request.params?.orderId,
            status: randomStatus,
            estimatedTime: randomStatus === 'COMPLETED' ? null : '15-20 minutes',
          },
          id: request.id,
        };

      case 'getAnalytics':
        return {
          jsonrpc: '2.0',
          result: {
            ordersToday: Math.floor(Math.random() * 50) + 20,
            revenueToday: Math.floor(Math.random() * 2000) + 500,
            averageOrderValue: Math.floor(Math.random() * 30) + 15,
            popularItems: ['Classic Cheeseburger', 'Margherita Supreme', 'Caesar Salad'],
          },
          id: request.id,
        };

      default:
        return {
          jsonrpc: '2.0',
          error: {
            code: -32601,
            message: 'Method not found',
          },
          id: request.id,
        };
    }
  }

  // Public API methods
  async getMenu() {
    const response = await this.makeRequest('getMenu');
    if (response.error) throw new Error(response.error.message);
    return response.result;
  }

  async placeOrder(orderData: OrderData) {
    const response = await this.makeRequest('placeOrder', orderData);
    if (response.error) throw new Error(response.error.message);
    return response.result;
  }

  async getOrderStatus(orderId: string) {
    const response = await this.makeRequest('getOrderStatus', { orderId });
    if (response.error) throw new Error(response.error.message);
    return response.result;
  }

  async getAnalytics() {
    const response = await this.makeRequest('getAnalytics');
    if (response.error) throw new Error(response.error.message);
    return response.result;
  }
}

export const rpcClient = new RPCClient();
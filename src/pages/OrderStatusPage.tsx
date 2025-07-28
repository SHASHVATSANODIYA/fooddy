import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Layout from '@/components/Layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { RootState } from '@/store/store';
import { updateOrderStatus, OrderStatus } from '@/store/slices/orderSlice';
import { rpcClient } from '@/lib/rpcClient';
import { CheckCircle, Clock, ChefHat, Package, Truck, Star } from 'lucide-react';

const statusConfig = {
  PENDING: {
    label: 'Order Pending',
    description: 'Your order has been received and is being processed',
    icon: Clock,
    color: 'bg-warning',
    progress: 20,
  },
  ACCEPTED: {
    label: 'Order Accepted',
    description: 'Restaurant has confirmed your order',
    icon: CheckCircle,
    color: 'bg-success',
    progress: 40,
  },
  PREPARING: {
    label: 'Preparing',
    description: 'Your delicious meal is being prepared',
    icon: ChefHat,
    color: 'bg-primary',
    progress: 60,
  },
  READY: {
    label: 'Ready for Pickup',
    description: 'Your order is ready and waiting for delivery',
    icon: Package,
    color: 'bg-primary',
    progress: 80,
  },
  COMPLETED: {
    label: 'Delivered',
    description: 'Your order has been delivered. Enjoy your meal!',
    icon: Truck,
    color: 'bg-success',
    progress: 100,
  },
};

export default function OrderStatusPage() {
  const dispatch = useDispatch();
  const { currentOrder, orderHistory } = useSelector((state: RootState) => state.order);
  const [loading, setLoading] = useState(false);

  // Simulate order status updates
  useEffect(() => {
    if (!currentOrder || currentOrder.status === 'COMPLETED') return;

    const interval = setInterval(async () => {
      try {
        const response = await rpcClient.getOrderStatus(currentOrder.id);
        if (response.status !== currentOrder.status) {
          dispatch(updateOrderStatus({
            orderId: currentOrder.id,
            status: response.status as OrderStatus,
          }));
        }
      } catch (error) {
        console.error('Failed to check order status:', error);
      }
    }, 10000); // Check every 10 seconds

    return () => clearInterval(interval);
  }, [currentOrder, dispatch]);

  // Simulate realistic status progression for demo
  useEffect(() => {
    if (!currentOrder || currentOrder.status === 'COMPLETED') return;

    const statusProgression: OrderStatus[] = ['PENDING', 'ACCEPTED', 'PREPARING', 'READY', 'COMPLETED'];
    const currentIndex = statusProgression.indexOf(currentOrder.status);
    
    if (currentIndex < statusProgression.length - 1) {
      const nextStatus = statusProgression[currentIndex + 1];
      const delay = 15000 + Math.random() * 10000; // 15-25 seconds
      
      const timeout = setTimeout(() => {
        dispatch(updateOrderStatus({
          orderId: currentOrder.id,
          status: nextStatus,
        }));
      }, delay);

      return () => clearTimeout(timeout);
    }
  }, [currentOrder, dispatch]);

  if (!currentOrder && orderHistory.length === 0) {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center py-16 space-y-6">
          <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center">
            <Package className="h-12 w-12 text-muted-foreground" />
          </div>
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-bold">No orders found</h2>
            <p className="text-muted-foreground">
              Place an order to track its status here
            </p>
          </div>
        </div>
      </Layout>
    );
  }

  const currentConfig = currentOrder ? statusConfig[currentOrder.status] : null;
  const CurrentIcon = currentConfig?.icon || Clock;

  return (
    <Layout>
      <div className="space-y-8">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Order Status</h1>
          <p className="text-xl text-muted-foreground">
            Track your order in real-time
          </p>
        </div>

        {/* Current Order */}
        {currentOrder && (
          <Card className="shadow-glow border-2 border-primary/20">
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <div className={`w-16 h-16 rounded-full ${currentConfig?.color} flex items-center justify-center`}>
                  <CurrentIcon className="h-8 w-8 text-white" />
                </div>
              </div>
              <CardTitle className="text-2xl">Order #{currentOrder.id}</CardTitle>
              <Badge variant="secondary" className="w-fit mx-auto">
                {currentConfig?.label}
              </Badge>
            </CardHeader>
            
            <CardContent className="space-y-6">
              <div className="text-center">
                <p className="text-muted-foreground mb-4">
                  {currentConfig?.description}
                </p>
                <Progress value={currentConfig?.progress || 0} className="h-3" />
                <p className="text-sm text-muted-foreground mt-2">
                  {currentConfig?.progress}% Complete
                </p>
              </div>

              {/* Order Timeline */}
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Order Timeline</h3>
                <div className="space-y-3">
                  {Object.entries(statusConfig).map(([status, config]) => {
                    const StatusIcon = config.icon;
                    const isCompleted = Object.keys(statusConfig).indexOf(currentOrder.status) >= Object.keys(statusConfig).indexOf(status);
                    const isCurrent = currentOrder.status === status;
                    
                    return (
                      <div key={status} className={`flex items-center space-x-3 p-3 rounded-lg ${isCurrent ? 'bg-primary/10 border border-primary/20' : ''}`}>
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          isCompleted ? config.color : 'bg-muted'
                        }`}>
                          <StatusIcon className={`h-4 w-4 ${isCompleted ? 'text-white' : 'text-muted-foreground'}`} />
                        </div>
                        <div className="flex-1">
                          <p className={`font-medium ${isCurrent ? 'text-primary' : ''}`}>
                            {config.label}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {config.description}
                          </p>
                        </div>
                        {isCurrent && (
                          <Badge className="bg-primary">Current</Badge>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Order Details */}
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Order Details</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Customer:</span>
                    <span>{currentOrder.customerName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Phone:</span>
                    <span>{currentOrder.customerPhone}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Address:</span>
                    <span className="text-right max-w-[200px]">{currentOrder.customerAddress}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Payment:</span>
                    <span className="capitalize">{currentOrder.paymentMethod.replace('-', ' ')}</span>
                  </div>
                  <div className="flex justify-between font-semibold">
                    <span>Total:</span>
                    <span>${currentOrder.total.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              {/* Items Ordered */}
              <div className="space-y-4">
                <h3 className="font-semibold text-lg">Items Ordered</h3>
                <div className="space-y-2">
                  {currentOrder.items.map((item) => (
                    <div key={item.id} className="flex justify-between">
                      <span>{item.quantity}x {item.name}</span>
                      <span>${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>

              {currentOrder.status === 'COMPLETED' && (
                <div className="text-center p-4 bg-success/10 rounded-lg border border-success/20">
                  <Star className="h-8 w-8 mx-auto mb-2 text-success" />
                  <p className="font-semibold text-success">Order Completed!</p>
                  <p className="text-sm text-muted-foreground">
                    Thank you for ordering with us. We hope you enjoyed your meal!
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {/* Order History */}
        {orderHistory.length > 1 && (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold">Order History</h2>
            <div className="grid gap-4">
              {orderHistory.slice(1).map((order) => (
                <Card key={order.id} className="shadow-card">
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold">Order #{order.id}</p>
                        <p className="text-sm text-muted-foreground">
                          {new Date(order.createdAt).toLocaleDateString()}
                        </p>
                        <Badge variant="outline" className="mt-1">
                          {statusConfig[order.status].label}
                        </Badge>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold">${order.total.toFixed(2)}</p>
                        <p className="text-sm text-muted-foreground">
                          {order.items.length} items
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
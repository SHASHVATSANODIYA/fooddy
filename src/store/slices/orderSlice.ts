import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export type OrderStatus = 'PENDING' | 'ACCEPTED' | 'PREPARING' | 'READY' | 'COMPLETED';

export interface Order {
  id: string;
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
  status: OrderStatus;
  createdAt: string;
  updatedAt: string;
}

interface OrderState {
  currentOrder: Order | null;
  orderHistory: Order[];
}

const initialState: OrderState = {
  currentOrder: null,
  orderHistory: [],
};

const orderSlice = createSlice({
  name: 'order',
  initialState,
  reducers: {
    createOrder: (state, action: PayloadAction<Omit<Order, 'id' | 'status' | 'createdAt' | 'updatedAt'>>) => {
      const newOrder: Order = {
        ...action.payload,
        id: Math.random().toString(36).substr(2, 9),
        status: 'PENDING',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };
      
      state.currentOrder = newOrder;
      state.orderHistory.unshift(newOrder);
    },
    updateOrderStatus: (state, action: PayloadAction<{ orderId: string; status: OrderStatus }>) => {
      if (state.currentOrder && state.currentOrder.id === action.payload.orderId) {
        state.currentOrder.status = action.payload.status;
        state.currentOrder.updatedAt = new Date().toISOString();
      }
      
      const orderInHistory = state.orderHistory.find(order => order.id === action.payload.orderId);
      if (orderInHistory) {
        orderInHistory.status = action.payload.status;
        orderInHistory.updatedAt = new Date().toISOString();
      }
    },
    clearCurrentOrder: (state) => {
      state.currentOrder = null;
    },
  },
});

export const { createOrder, updateOrderStatus, clearCurrentOrder } = orderSlice.actions;
export default orderSlice.reducer;
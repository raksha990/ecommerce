import { Order } from '../types';

export const initialOrders: Order[] = [
  {
    id: 'ORD-98234-A1',
    userId: 'usr_demo',
    userName: 'Alex Johnson',
    userEmail: 'user@shop.com',
    items: [
      {
        productId: 'prod_1',
        name: 'AuraSound Pro Wireless ANC Headphones',
        price: 249.99,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800',
        color: 'Matte Black'
      }
    ],
    shippingAddress: {
      id: 'addr_ord_1',
      fullName: 'Alex Johnson',
      phone: '+1 (555) 234-5678',
      street: '123 Market Street, Suite 400',
      city: 'San Francisco',
      state: 'CA',
      zipCode: '94103',
      country: 'USA'
    },
    billingAddress: {
      id: 'addr_ord_1',
      fullName: 'Alex Johnson',
      phone: '+1 (555) 234-5678',
      street: '123 Market Street, Suite 400',
      city: 'San Francisco',
      state: 'CA',
      zipCode: '94103',
      country: 'USA'
    },
    subtotal: 249.99,
    discount: 40.00,
    couponCode: 'WELCOME20',
    gstAmount: 37.80,
    shippingCharge: 0,
    totalAmount: 247.79,
    paymentMethod: 'UPI',
    paymentStatus: 'Paid',
    orderStatus: 'Delivered',
    trackingNumber: 'TRK-9812457902',
    estimatedDelivery: '2026-07-10',
    createdAt: '2026-07-05T14:20:00.000Z'
  },
  {
    id: 'ORD-71289-B2',
    userId: 'usr_demo',
    userName: 'Alex Johnson',
    userEmail: 'user@shop.com',
    items: [
      {
        productId: 'prod_5',
        name: 'Botanica Hydra-Glow Facial Oil Set',
        price: 64.00,
        quantity: 2,
        image: 'https://images.unsplash.com/photo-1608248597263-000799965813?auto=format&fit=crop&q=80&w=800'
      }
    ],
    shippingAddress: {
      id: 'addr_ord_2',
      fullName: 'Alex Johnson',
      phone: '+1 (555) 234-5678',
      street: '123 Market Street, Suite 400',
      city: 'San Francisco',
      state: 'CA',
      zipCode: '94103',
      country: 'USA'
    },
    billingAddress: {
      id: 'addr_ord_2',
      fullName: 'Alex Johnson',
      phone: '+1 (555) 234-5678',
      street: '123 Market Street, Suite 400',
      city: 'San Francisco',
      state: 'CA',
      zipCode: '94103',
      country: 'USA'
    },
    subtotal: 128.00,
    discount: 0,
    gstAmount: 23.04,
    shippingCharge: 0,
    totalAmount: 151.04,
    paymentMethod: 'COD',
    paymentStatus: 'Paid',
    orderStatus: 'Shipped',
    trackingNumber: 'TRK-3301982341',
    estimatedDelivery: '2026-07-28',
    createdAt: '2026-07-20T09:15:00.000Z'
  }
];

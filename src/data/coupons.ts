import { Coupon } from '../types';

export const coupons: Coupon[] = [
  {
    id: 'coup_WELCOME20',
    code: 'WELCOME20',
    discountPercent: 20,
    minOrderAmount: 50,
    maxDiscount: 40,
    validUntil: '2027-12-31',
    isActive: true,
  },
  {
    id: 'coup_SUMMER15',
    code: 'SUMMER15',
    discountPercent: 15,
    minOrderAmount: 100,
    maxDiscount: 50,
    validUntil: '2027-08-31',
    isActive: true,
  },
  {
    id: 'coup_MEGA10',
    code: 'MEGA10',
    discountPercent: 10,
    minOrderAmount: 30,
    maxDiscount: 25,
    validUntil: '2027-12-31',
    isActive: true,
  }
];

import { User } from '../types';

export const initialUsers: User[] = [
  {
    id: 'usr_admin',
    name: 'Admin Manager',
    email: 'admin@shop.com',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250',
    phone: '+1 (555) 019-2834',
    isBlocked: false,
    addresses: [
      {
        id: 'addr_1',
        fullName: 'Admin Store HQ',
        phone: '+1 (555) 019-2834',
        street: '742 Evergreen Terrace',
        city: 'Techville',
        state: 'California',
        zipCode: '90210',
        country: 'USA',
        isDefault: true,
      }
    ],
    createdAt: new Date().toISOString(),
  },
  {
    id: 'usr_demo',
    name: 'Alex Johnson',
    email: 'user@shop.com',
    role: 'user',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=250',
    phone: '+1 (555) 234-5678',
    isBlocked: false,
    addresses: [
      {
        id: 'addr_demo_1',
        fullName: 'Alex Johnson',
        phone: '+1 (555) 234-5678',
        street: '123 Market Street, Suite 400',
        city: 'San Francisco',
        state: 'CA',
        zipCode: '94103',
        country: 'USA',
        isDefault: true,
      }
    ],
    createdAt: new Date().toISOString(),
  }
];

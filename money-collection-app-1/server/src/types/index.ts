// This file defines TypeScript types and interfaces used throughout the server application.

export interface Collection {
    id: string;
    customerName: string;
    serviceType: 'Cable' | 'Internet';
    amount: number;
    paymentMethod: 'Cash' | 'Credit Card' | 'Debit Card' | 'Check';
    date: Date;
}

export interface User {
    id: string;
    username: string;
    password: string; // In a real application, this should be hashed
    role: 'admin' | 'collector';
}

export interface Report {
    totalCollections: number;
    totalAmount: number;
    collections: Collection[];
    startDate: Date;
    endDate: Date;
}
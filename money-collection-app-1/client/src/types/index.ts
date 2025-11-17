interface Collection {
    id: string;
    name: string;
    amount: number;
    date: Date;
    collectorId: string;
    serviceType: 'Cable' | 'Internet';
}

interface Report {
    totalCollections: number;
    totalAmount: number;
    collections: Collection[];
    startDate: Date;
    endDate: Date;
}

interface User {
    id: string;
    username: string;
    role: 'admin' | 'collector';
}

interface AuthResponse {
    user: User;
    token: string;
}
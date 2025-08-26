export type * from './auth';

export interface User {
    id: number;
    email: string;
    firstName: string;
    lastName: string;
    mobile?: string;
    rewardPoints: number;
    roles: string[];
    addresses: Address[];
    enabled: boolean;
}

export interface Address {
    id: number;
    streetAddress: string;
    city: string;
    state: string;
    postalCode: string;
    landmark?: string;
    isDefault: boolean;
    addressType: string;
}

export interface Product {
    id: number;
    name: string;
    description: string;
    price: number;
    mrp: number;
    stockQuantity: number;
    category: string;
    minimumAge?: number;
    maximumAge?: number;
    educationalBenefits?: string;
    imageUrls: string[];
    averageRating: number;
    reviewCount: number;
    isActive: boolean;
    rewardPoints: number;
}

export interface Order {
    id: number;
    userId: number;
    items: OrderItem[];
    orderDate: string;
    status: OrderStatus;
    totalAmount: number;
    discountAmount: number;
    rewardPointsEarned: number;
    rewardPointsUsed: number;
    shippingAddressId: number;
    paymentId?: string;
    shippingTrackingId?: string;
}

export interface OrderItem {
    id: number;
    orderId: number;
    productId: number;
    quantity: number;
    price: number;
    discount?: number;
    rewardPoints?: number;
}

export interface Quiz {
    id: number;
    title: string;
    description?: string;
    category: string;
    minimumAge?: number;
    maximumAge?: number;
    rewardPoints: number;
    isActive: boolean;
    questions: QuizQuestion[];
}

export interface QuizQuestion {
    id: number;
    quizId: number;
    question: string;
    options: string[];
    correctAnswer: number;
    explanation?: string;
    orderIndex: number;
}

export interface Blog {
    id: number;
    title: string;
    content: string;
    category: string;
    tags: string[];
    createdAt: string;
    updatedAt: string;
    authorId: number;
    featuredImage?: string;
    metaDescription?: string;
    metaKeywords?: string;
    slug: string;
    isPublished: boolean;
}

export type OrderStatus = 'PENDING' | 'CONFIRMED' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED' | 'RETURNED';

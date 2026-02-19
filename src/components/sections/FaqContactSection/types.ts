export interface FaqItem {
    question: string;
    answer: string;
}

export interface ContactFormData {
    firstName: string;
    lastName: string;
    email: string;
    company: string;
    message: string;
}

export interface ContactFormErrors {
    firstName?: string;
    lastName?: string;
    email?: string;
    company?: string;
    message?: string;
}

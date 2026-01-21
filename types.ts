export interface Guide {
    id: string;
    title: string;
    slug: string;
    summary: string;
    content: string;
    category: string;
    faqs: { question: string; answer: string }[];
}

export interface BreadcrumbItem {
    label: string;
    path: string;
}

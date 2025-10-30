import type { ProductCategoryType } from "./Types";

export interface Arrival {
    id: number;
    name: string;
    productCount: number;
    date: number;
    total: number;
}

export interface Product {
    id: number;
    name: string;
    category: ProductCategoryType | '';
    date: number;
    price: number;
    arrival: string;
    arrivalId: number | null;
}
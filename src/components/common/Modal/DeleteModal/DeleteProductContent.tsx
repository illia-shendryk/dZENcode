import React from 'react';
import type { Product } from '@/types/Interfaces';
import ProductRowTitle from '@/components/common/Products/ProductRowTitle';
import ProductRowCategory from '@/components/common/Products/ProductRowCategory';

interface DeleteProductContentProps {
    product: Product | null;
}

const DeleteProductContent: React.FC<DeleteProductContentProps> = ({ product }) => {
    if (!product) return null;

    return (
        <>
            <ProductRowTitle name={product.name} category={product.category} />
            <ProductRowCategory category={product.category} />
        </>
    );
};

export default DeleteProductContent;

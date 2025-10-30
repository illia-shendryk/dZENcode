import React from 'react';
import type { Product } from '@/types/Interfaces';
import ProductRow from './ProductRow';
import "../../../styles/panels/products/productsTable.scss"

interface ProductsTableProps {
    products: Product[];
    handleDeleteClick: (product: Product) => void;
}

const ProductsTable: React.FC<ProductsTableProps> = ({ products, handleDeleteClick }) => {
    return (
        <div className="products-table">
            {products.map((product) => (
                <ProductRow
                    key={product.id}
                    id={product.id}
                    name={product.name}
                    category={product.category}
                    date={product.date}
                    price={product.price}
                    arrivalName={product.arrival}
                    onDelete={() => handleDeleteClick(product)}
                />
            ))}
        </div>
    );
};

export default ProductsTable;
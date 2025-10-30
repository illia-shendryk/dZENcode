import React from 'react';
import DateFormatter from '@/components/common/Formatter/DateFormatter';
import PriceFormatter from '@/components/common/Formatter/PriceFormatter';
import DeleteButton from '@/components/common/Buttons/DeleteButton';
import ProductRowTitle from '../../common/Products/ProductRowTitle';
import "../../../styles/panels/products/productRow.scss"
import ProductRowCategory from '../../common/Products/ProductRowCategory';

interface ProductRowProps {
    id: number;
    name: string;
    category: string;
    date: number;
    price: number;
    arrivalName: string;
    onDelete: () => void;
}

const ProductRow: React.FC<ProductRowProps> = ({ name, category, date, price, arrivalName, onDelete }) => {
    return (
        <div className="product-row">
            <ProductRowTitle name={name} category={category} />
            <ProductRowCategory category={category} />
            <DateFormatter ticks={date} />
            <PriceFormatter amountUAH={price} />

            <div className="product-row__arrival">
                {arrivalName}
            </div>

            <DeleteButton onClick={onDelete} />
        </div>
    );
};

export default ProductRow;
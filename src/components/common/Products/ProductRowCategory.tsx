import React from 'react';
import '../../../styles/common/products/productRowCategory.scss';
import { useTranslation } from 'react-i18next';

interface ProductRowCategoryProps {
    category: string;
}

const ProductRowCategory: React.FC<ProductRowCategoryProps> = ({ category }) => {
    const { t } = useTranslation();
    return (
        <div className="product-row-category">
            {t(`categories.${category}`)}
        </div>
    );
};

export default ProductRowCategory;
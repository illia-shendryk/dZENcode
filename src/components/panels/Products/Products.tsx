import React, { useEffect, useState } from 'react';
import '../../../styles/panels/products/products.scss';
import { useAppSelector, useAppDispatch } from '@/lib/redux/hooks';
import PanelPageHeader from '@/components/layout/Header/PanelPageHeader';
import ProductsTable from './ProductsTable';
import { ProductCategory } from '@/types/Constants';
import SelectInput from '@/components/common/Inputs/SelectInput';
import type { Product } from '@/types/Interfaces';
import { useTranslation } from 'react-i18next';
import { fetchProducts } from '@/lib/redux/slices/productsSlice';
import LoadingState from '@/components/common/State/LoadingState';

interface ProductsProps {
    handleDeleteClick: (product: Product) => void;
}

const Products: React.FC<ProductsProps> = ({ handleDeleteClick }) => {
    const { t } = useTranslation();
    const dispatch = useAppDispatch();
    const [isMounted, setIsMounted] = useState(false);
    const [filterCategory, setFilterCategory] = useState('all');
    const { items: products, loading: isLoading } = useAppSelector((state) => state.products);

    useEffect(() => setIsMounted(true), []);
    useEffect(() => {
        dispatch(fetchProducts(filterCategory));
    }, [dispatch, filterCategory]);

    const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setFilterCategory(e.target.value);
    };

    return (
        <div className="products">
            <div className="products__header">
                <PanelPageHeader
                    title={t('product.title')}
                    count={isMounted ? products.length : 0}
                    showButton={false}
                />

                <div className="products__filter">
                    <SelectInput
                        name="filterCategory"
                        value={filterCategory}
                        onChange={handleCategoryChange}
                        placeholder={t('product.filter_by_category')}
                        options={[
                            { value: 'all', label: t('categories.all') },
                            { value: ProductCategory.Smartphones, label: t(`categories.${ProductCategory.Smartphones}`) },
                            { value: ProductCategory.TVs, label: t(`categories.${ProductCategory.TVs}`) },
                            { value: ProductCategory.Audio, label: t(`categories.${ProductCategory.Audio}`) },
                            { value: ProductCategory.Computers, label: t(`categories.${ProductCategory.Computers}`) },
                            { value: ProductCategory.Video, label: t(`categories.${ProductCategory.Video}`) },
                        ]}
                    />
                </div>
            </div>
            {isLoading ? (
                <LoadingState message={t('groups.loading_products')} />
            ) : (
                <ProductsTable
                    products={products}
                    handleDeleteClick={handleDeleteClick}
                />
            )}
        </div>
    );
};

export default Products;
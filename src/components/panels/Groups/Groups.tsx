import React, { useEffect, useMemo } from 'react';
import "../../../styles/panels/groups/groups.scss"
import { useAppDispatch, useAppSelector } from '@/lib/redux/hooks';
import { fetchProductsByArrival } from '@/lib/redux/slices/productsSlice';
import GroupsDetailItem from './GroupsDetailItem';
import CloseButton from '@/components/common/Buttons/CloseButton';
import type { Product, Arrival } from '@/types/Interfaces';
import { Mode } from '@/types/Constants';
import { useTranslation } from 'react-i18next';
import EmptyState from '@/components/common/State/EmptyState';
import LoadingState from '@/components/common/State/LoadingState';

interface GroupsProps {
    selectedArrival: Arrival;
    onClose: () => void;
    handleAddClick: (modalMode: string) => void;
    handleDeleteClick: (product: Product) => void;
}

const Groups: React.FC<GroupsProps> = ({ selectedArrival, onClose, handleAddClick, handleDeleteClick }) => {
    const { t } = useTranslation();
    const dispatch = useAppDispatch();
    const allProducts = useAppSelector((state) => state.products.items);
    const loading = useAppSelector((state) => state.products.loading);

    useEffect(() => {
        dispatch(fetchProductsByArrival(selectedArrival.id));
    }, [dispatch, selectedArrival.id])

    const filteredProducts = useMemo(() => {
        return allProducts.filter(product => product.arrivalId === selectedArrival.id);
    }, [allProducts, selectedArrival.id]);

    const onAddClick = () => {
        handleAddClick(Mode.PRODUCT);
    };

    return (
        <div className="groups">
            <CloseButton onClick={onClose} />
            <div className="groups__header">
                <div className="groups__header-content">
                    <div className="groups__title">{selectedArrival?.name}</div>
                    <button className="groups__add-button" onClick={onAddClick}>
                        <div className="groups__add-button-icon">
                            <svg className="groups__add-button-svg">
                                <use href="/sprite.svg#icon-plus" />
                            </svg>
                        </div>
                        <div className="groups__add-button-text">
                            {t('groups.add_product')}
                        </div>
                    </button>
                </div>
            </div>

            <div className="groups__products-list">
                {loading ? (
                    <LoadingState message={t('groups.loading_products')} />
                ) : filteredProducts.length > 0 ? (
                    filteredProducts.map(product => (
                        <GroupsDetailItem
                            key={product.id}
                            name={product.name}
                            category={product.category}
                            date={product.date}
                            price={product.price}
                            onDelete={() => handleDeleteClick(product)}
                        />
                    ))
                ) : (
                    <EmptyState message={t('groups.no_products')} />
                )}
            </div>
        </div>
    );
};

export default Groups;
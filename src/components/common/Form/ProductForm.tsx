import React from 'react';
import TextInput from '../Inputs/TextInput';
import SelectInput from '../Inputs/SelectInput';
import FormRow from './FormRow';
import { ProductCategory } from '@/types/Constants';
import type { Product } from '@/types/Interfaces';
import { useTranslation } from 'react-i18next';

interface ProductFormProps {
    data: Omit<Product, 'id'>;
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
    errors?: Record<string, string>;
}

const ProductForm: React.FC<ProductFormProps> = ({ data, onChange, errors = {} }) => {
    const { t } = useTranslation();
    const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value.replace(',', '.');
        const numericValue = parseFloat(value);
        if (!isNaN(numericValue)) {
            e.target.value = numericValue.toFixed(2);
        }
        onChange(e);
    };

    const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const dateValue = e.target.value;
        if (dateValue) {
            const ticks = new Date(dateValue).getTime();
            const syntheticEvent = {
                ...e,
                target: { ...e.target, name: 'date', value: ticks.toString() },
            } as React.ChangeEvent<HTMLInputElement>;
            onChange(syntheticEvent);
        } else {
            onChange(e);
        }
    };

    const formattedDate =
        data.date && !isNaN(data.date) ? new Date(data.date).toISOString().split('T')[0] : '';

    return (
        <>
            <FormRow label={t('product.name_product')} error={errors.name}>
                <TextInput
                    name="name"
                    value={data.name}
                    onChange={onChange}
                    placeholder={t('product.name_placeholder')}
                />
            </FormRow>

            <FormRow label={t('product.category_label')} error={errors.category}>
                <SelectInput
                    name="category"
                    value={data.category || ''}
                    onChange={onChange}
                    placeholder={t('product.category_placeholder')}
                    options={[
                        { value: ProductCategory.Smartphones, label: t(`categories.${ProductCategory.Smartphones}`) },
                        { value: ProductCategory.TVs, label: t(`categories.${ProductCategory.TVs}`) },
                        { value: ProductCategory.Audio, label: t(`categories.${ProductCategory.Audio}`) },
                        { value: ProductCategory.Computers, label: t(`categories.${ProductCategory.Computers}`) },
                        { value: ProductCategory.Video, label: t(`categories.${ProductCategory.Video}`) },
                    ]}
                />
            </FormRow>

            <FormRow label={t('product.date_label')} error={errors.date}>
                <TextInput
                    type="date"
                    name="date"
                    value={formattedDate}
                    onChange={handleDateChange}
                />
            </FormRow>

            <FormRow label={t('product.price_label')} error={errors.price}>
                <TextInput
                    type="number"
                    name="price"
                    value={data.price.toString()}
                    onChange={handlePriceChange}
                    placeholder={t('product.price_placeholder')}
                    step="0.01"
                />
            </FormRow>
        </>
    );
};

export default ProductForm;
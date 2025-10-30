import { useAppDispatch, useAppSelector } from '@/lib/redux/hooks';
import { createArrival } from '@/lib/redux/slices/arrivalsSlice';
import { createProduct } from '@/lib/redux/slices/productsSlice';
import type { Arrival, Product } from '@/types/Interfaces';
import React, { useEffect, useState } from 'react';
import ModalWrapper from './ModalWrapper';
import ProductForm from '../Form/ProductForm';
import ArrivalForm from '../Form/ArrivalForm';
import FooterButtons from '../Buttons/FooterButtons';
import type { ModeType } from '@/types/Types';
import { Mode } from '@/types/Constants';
import { useTranslation } from 'react-i18next';

interface CreateProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode: ModeType;
  selectedArrival?: Arrival | null;
}

const CreateProductModal: React.FC<CreateProductModalProps> = ({
  isOpen,
  onClose,
  mode,
  selectedArrival,
}) => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();
  const { loading: productsLoading, error: productsError } = useAppSelector((state) => state.products);
  const { loading: arrivalsLoading, error: arrivalsError } = useAppSelector((state) => state.arrivals);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const [productData, setProductData] = useState<Omit<Product, 'id'>>({
    name: '',
    category: '',
    date: Date.now(),
    price: 0,
    arrival: '',
    arrivalId: 0,
  });

  const [arrivalData, setArrivalData] = useState<Omit<Arrival, 'id'>>({
    name: '',
    date: Date.now(),
    productCount: 0,
    total: 0,
  });

  useEffect(() => {
    if (isOpen) {
      setErrors({});
      if (mode === Mode.PRODUCT) {
        setProductData({
          name: '',
          category: '',
          date: Date.now(),
          price: 0,
          arrival: selectedArrival?.name || '',
          arrivalId: selectedArrival?.id || 0,
        });
      } else {
        setArrivalData({
          name: '',
          date: Date.now(),
          productCount: 0,
          total: 0,
        });
      }
    }
  }, [isOpen, mode, selectedArrival]);

  const fieldParsers: Record<string, (value: string) => any> = {
    price: (v) => parseFloat(v),
    date: (v) => Number(v),
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const parser = fieldParsers[name];
    const parsedValue = parser ? parser(value) : value;

    if (mode === Mode.PRODUCT) {
      setProductData((p) => ({ ...p, [name]: parsedValue }));
    } else {
      setArrivalData((p) => ({ ...p, [name]: parsedValue }));
    }

    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (mode === Mode.PRODUCT) {
      if (!productData.name.trim()) newErrors.name = t('validation.required');
      if (!productData.category) newErrors.category = t('validation.required');
      if (!productData.date) newErrors.date = t('validation.required');
      if (!productData.price || productData.price <= 0) newErrors.price = t('validation.price_positive');
    } else {
      if (!arrivalData.name.trim()) newErrors.name = t('validation.required');
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    try {
      if (mode === Mode.PRODUCT) {
        await dispatch(createProduct({ ...productData })).unwrap();
      } else {
        await dispatch(createArrival(arrivalData)).unwrap();
      }
      onClose();
    } catch (e) {
      console.error('Ошибка создания:', e);
    }
  };

  const isLoading = mode === Mode.PRODUCT ? productsLoading : arrivalsLoading;
  const error = mode === Mode.PRODUCT ? productsError : arrivalsError;

  return (
    <ModalWrapper
      title={mode === Mode.PRODUCT ? t('product.create_title') : t('arrival.create_title')}
      isOpen={isOpen}
      onClose={onClose}
      footer={
        <FooterButtons
          cancelText={t('common.cancel')}
          confirmText={t('common.create')}
          onCancel={onClose}
          onConfirm={handleSubmit}
          isLoading={isLoading}
        />
      }
    >
      {mode === Mode.PRODUCT ? (
        <ProductForm data={productData} onChange={handleChange} errors={errors} />
      ) : (
        <ArrivalForm data={arrivalData} onChange={handleChange} errors={errors} />
      )}

      {error && <div style={{ color: 'red', marginTop: 10 }}>{t('common.error')} {error}</div>}
    </ModalWrapper>
  );
};

export default CreateProductModal;
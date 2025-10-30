import type { Arrival } from '@/types/Interfaces';
import React from 'react';
import FormRow from './FormRow';
import TextInput from '../Inputs/TextInput';
import { useTranslation } from 'react-i18next';

interface ArrivalFormProps {
  data: Omit<Arrival, 'id' | 'productCount'>;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
  errors?: Record<string, string>;
}

const ArrivalForm: React.FC<ArrivalFormProps> = ({ data, onChange, errors = {} }) => {
  const { t } = useTranslation();

  return (
    <>
      <FormRow label={t('arrival.name_label')} error={errors.name}>
        <TextInput
          name="name"
          value={data.name}
          onChange={onChange}
          placeholder={t('arrival.name_placeholder')}
        />
      </FormRow>
    </>
  );
};

export default ArrivalForm;
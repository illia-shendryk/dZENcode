import React from 'react';
import "../../../styles/common/form/formRow.scss"
import FormError from './FormError';

interface FormRowProps {
    label?: string;
    children: React.ReactNode;
    error?: string;
}

const FormRow: React.FC<FormRowProps> = ({ label, children, error }) => (
    <div className="form-row">
        {label && (
            <label className="form-row__label">
                {label}
            </label>
        )}
        <div className="form-row__content">
            {children}
            <FormError message={error} />
        </div>
    </div>
);

export default FormRow;
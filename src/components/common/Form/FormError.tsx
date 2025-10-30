import React from 'react';
import "../../../styles/common/form/formError.scss";

interface FormErrorProps {
    message?: string;
}

const FormError: React.FC<FormErrorProps> = ({ message }) => {
    if (!message) return null;
    return <div className="form-error">{message}</div>;
};

export default FormError;
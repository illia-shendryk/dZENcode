import React from 'react';

interface TextInputProps {
    name: string;
    value: string;
    placeholder?: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    type?: string;
    step?: string;
    disabled?: boolean;
}

const TextInput: React.FC<TextInputProps> = ({ name, value, placeholder, onChange, type = 'text', step, disabled }) => (
    <input name={name} value={value} onChange={onChange} placeholder={placeholder} type={type} step={step} disabled={disabled} />
);

export default TextInput;
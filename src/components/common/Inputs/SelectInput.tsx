import React from 'react';

interface SelectInputItem {
    value: any,
    label: string
}

interface SelectInputProps {
    name: string;
    value: string;
    placeholder: string;
    options: SelectInputItem[];
    onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}

const SelectInput: React.FC<SelectInputProps> = ({
    name,
    value,
    options,
    onChange,
    placeholder,
}) => (
    <select name={name} value={value} onChange={onChange}>
        <option value="" disabled hidden>
            {placeholder}
        </option>

        {options.map((opt) => (
            <option key={opt.value} value={opt.value} label={opt.label} />
        ))}
    </select>
);

export default SelectInput;
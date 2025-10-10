import React from 'react';
import '../styles/InputField.css'; 

interface InputFieldProps {
    label: string;
    type?: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    placeholder?: string;
    required?: boolean;
}

const InputField: React.FC<InputFieldProps> = ({ 
    label, 
    type = 'text', 
    value, 
    onChange, 
    placeholder, 
    required = false 
}) => {
  return (
    <div className="input-field-group">
      <label>{label} {required && <span className="required-star">*</span>}</label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="custom-input"
      />
    </div>
  );
};

export default InputField;
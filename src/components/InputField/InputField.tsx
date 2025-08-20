import React from 'react';
import clsx from 'clsx';

// Prop definitions based on the assignment [cite: 18]
export interface InputFieldProps {
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  label?: string;
  placeholder?: string;
  helperText?: string; // Corrected prop name from "helper Text" [cite: 23]
  errorMessage?: string;
   defaultValue?: string;
  disabled?: boolean;
  invalid?: boolean;
  loading?: boolean;
  variant?: 'filled' | 'outlined' | 'ghost'; // [cite: 27]
  size?: 'sm' | 'md' | 'lg'; // [cite: 28]
  type?: 'text' | 'password' | 'email';
}

export const InputField = ({
  value,
  onChange,
  label,
  placeholder,
  helperText,
  errorMessage,
  disabled = false,
  invalid = false,
  loading = false,
  variant = 'outlined',
  size = 'md',
  type = 'text',
}: InputFieldProps) => {
  // Base classes
  const baseClasses = 'w-full border rounded-md focus:outline-none focus:ring-2 focus:ring-opacity-50 transition-colors duration-300';

  // Size classes [cite: 13]
  const sizeClasses = {
    sm: 'px-2 py-1 text-sm',
    md: 'px-3 py-2 text-base',
    lg: 'px-4 py-3 text-lg',
  };

  // Variant and state classes [cite: 11, 12]
  const variantClasses = {
    filled: 'bg-gray-100 border-gray-100 focus:bg-white focus:border-blue-500',
    outlined: 'bg-white border-gray-300 focus:border-blue-500 focus:ring-blue-200',
    ghost: 'bg-transparent border-transparent hover:bg-gray-100 focus:bg-white focus:border-blue-500',
  };

  const invalidClasses = 'border-red-500 focus:border-red-500 focus:ring-red-200';
  const disabledClasses = 'bg-gray-200 cursor-not-allowed text-gray-500';

  const inputClassName = clsx(
    baseClasses,
    sizeClasses[size],
    variantClasses[variant],
    { [invalidClasses]: invalid && !disabled },
    { [disabledClasses]: disabled }
  );

  return (
    <div className="relative flex flex-col w-full">
      {label && <label className="mb-1 text-sm font-medium text-gray-700">{label}</label>}
      <div className="relative w-full">
         <input
            type={type}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            disabled={disabled || loading}
            className={inputClassName}
            aria-invalid={invalid} // Basic accessibility [cite: 55]
         />
         {loading && (
             <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                <svg className="w-5 h-5 text-gray-400 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
             </div>
         )}
      </div>
      {helperText && !errorMessage && <p className="mt-1 text-xs text-gray-500">{helperText}</p>}
      {errorMessage && invalid && <p className="mt-1 text-xs text-red-600">{errorMessage}</p>}
    </div>
  );
};
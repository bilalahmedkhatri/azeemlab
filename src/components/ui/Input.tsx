import React from 'react';

const labelStyles = 'mb-2 block text-sm font-semibold text-foreground';
const fieldStyles = 'w-full rounded-2xl border border-border bg-card px-4 py-3 text-foreground shadow-[inset_0_1px_2px_#243a3014,0_3px_8px_#243a300d] outline-none transition-[border-color,background-color,box-shadow] duration-200 placeholder:text-muted-foreground hover:border-[#a4bcb0] focus:border-primary focus:bg-white focus:shadow-[0_0_0_3px_#bd4f3626,0_6px_14px_#243a3017] disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground aria-invalid:border-destructive aria-invalid:focus:shadow-[0_0_0_3px_#b4231826] motion-reduce:transition-none';
const errorStyles = 'mt-2 text-sm text-destructive';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input: React.FC<InputProps> = ({ label, error, className = '', ...props }) => {
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={props.id || props.name} className={labelStyles}>
          {label}
        </label>
      )}
      <input
        id={props.id || props.name}
        className={`${fieldStyles} ${className}`}
        {...props}
        aria-invalid={error ? true : props['aria-invalid']}
      />
      {error && (
        <p className={errorStyles}>{error}</p>
      )}
    </div>
  );
};

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const TextArea: React.FC<TextAreaProps> = ({ label, error, className = '', ...props }) => {
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={props.id || props.name} className={labelStyles}>
          {label}
        </label>
      )}
      <textarea
        id={props.id || props.name}
        className={`${fieldStyles} resize-none ${className}`}
        {...props}
        aria-invalid={error ? true : props['aria-invalid']}
      />
      {error && (
        <p className={errorStyles}>{error}</p>
      )}
    </div>
  );
};

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options?: { value: string; label: string }[];
  children?: React.ReactNode;
}

export const Select: React.FC<SelectProps> = ({ label, error, options, children, className = '', ...props }) => {
  return (
    <div className="w-full">
      {label && (
        <label htmlFor={props.id || props.name} className={labelStyles}>
          {label}
        </label>
      )}
      <select
        id={props.id || props.name}
        className={`${fieldStyles} ${className}`}
        {...props}
        aria-invalid={error ? true : props['aria-invalid']}
      >
        {children || options?.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && (
        <p className={errorStyles}>{error}</p>
      )}
    </div>
  );
};

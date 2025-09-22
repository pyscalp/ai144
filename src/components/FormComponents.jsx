import React from 'react';

/**
 * Reusable Input component for forms.
 * @param {object} props - Component props.
 * @param {string} props.id - The ID for the input and label.
 * @param {string} props.label - The label text for the input.
 * @param {string} props.type - The input type (e.g., 'text', 'email', 'password').
 * @param {string} [props.placeholder] - The placeholder text.
 * @param {object} [props.register] - React Hook Form register function.
 * @param {object} [props.error] - React Hook Form error object.
 * @param {string} [props.className=''] - Additional CSS classes for the input.
 */
export const Input = ({ id, label, type, placeholder, register, error, className = '', ...props }) => (
  <div className="mb-4">
    <label htmlFor={id} className="block text-gray-700 text-sm font-bold mb-2">
      {label}
    </label>
    <input
      id={id}
      type={type}
      placeholder={placeholder}
      className={`form-input ${error ? 'border-red-500' : ''} ${className}`}
      {...register}
      {...props}
    />
    {error && <p className="form-error">{error.message}</p>}
  </div>
);

/**
 * Reusable TextArea component for forms.
 * @param {object} props - Component props.
 * @param {string} props.id - The ID for the textarea and label.
 * @param {string} props.label - The label text for the textarea.
 * @param {string} [props.placeholder] - The placeholder text.
 * @param {object} [props.register] - React Hook Form register function.
 * @param {object} [props.error] - React Hook Form error object.
 * @param {string} [props.className=''] - Additional CSS classes for the textarea.
 */
export const TextArea = ({ id, label, placeholder, register, error, className = '', ...props }) => (
  <div className="mb-4">
    <label htmlFor={id} className="block text-gray-700 text-sm font-bold mb-2">
      {label}
    </label>
    <textarea
      id={id}
      placeholder={placeholder}
      rows="5"
      className={`form-textarea ${error ? 'border-red-500' : ''} ${className}`}
      {...register}
      {...props}
    ></textarea>
    {error && <p className="form-error">{error.message}</p>}
  </div>
);

/**
 * Reusable Select component for forms.
 * @param {object} props - Component props.
 * @param {string} props.id - The ID for the select and label.
 * @param {string} props.label - The label text for the select.
 * @param {Array<object>} props.options - Array of { value, label } for select options.
 * @param {object} [props.register] - React Hook Form register function.
 * @param {object} [props.error] - React Hook Form error object.
 * @param {string} [props.className=''] - Additional CSS classes for the select.
 */
export const Select = ({ id, label, options, register, error, className = '', ...props }) => (
  <div className="mb-4">
    <label htmlFor={id} className="block text-gray-700 text-sm font-bold mb-2">
      {label}
    </label>
    <select
      id={id}
      className={`form-input appearance-none ${error ? 'border-red-500' : ''} ${className}`}
      {...register}
      {...props}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
    {error && <p className="form-error">{error.message}</p>}
  </div>
);
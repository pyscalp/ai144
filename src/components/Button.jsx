import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable Button component with variants and hover effects.
 * @param {object} props - Component props.
 * @param {string} [props.variant='primary'] - The button style variant ('primary', 'secondary', 'outline').
 * @param {string} [props.type='button'] - The button type ('button', 'submit', 'reset').
 * @param {string} [props.className=''] - Additional CSS classes.
 * @param {React.ReactNode} props.children - The content of the button.
 * @param {Function} [props.onClick] - Click event handler.
 */
const Button = ({ variant = 'primary', type = 'button', className = '', children, onClick, ...props }) => {
  const baseClasses = 'px-6 py-3 rounded-lg font-semibold transition-all duration-300 shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2';
  let variantClasses = '';

  switch (variant) {
    case 'primary':
      variantClasses = 'bg-primary text-white hover:bg-blue-700 focus:ring-primary';
      break;
    case 'secondary':
      variantClasses = 'bg-secondary text-white hover:bg-emerald-600 focus:ring-secondary';
      break;
    case 'outline':
      variantClasses = 'border border-primary text-primary hover:bg-primary hover:text-white focus:ring-primary';
      break;
    default:
      variantClasses = 'bg-primary text-white hover:bg-blue-700 focus:ring-primary';
  }

  return (
    <motion.button
      type={type}
      className={`${baseClasses} ${variantClasses} ${className}`}
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;
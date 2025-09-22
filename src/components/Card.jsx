import React from 'react';
import { motion } from 'framer-motion';

/**
 * Reusable Card component.
 * @param {object} props - Component props.
 * @param {React.ReactNode} props.children - The content of the card.
 * @param {string} [props.className=''] - Additional CSS classes.
 * @param {object} [props.variants] - Framer Motion variants.
 * @param {string} [props.initial='hidden'] - Framer Motion initial state.
 * @param {string} [props.animate='show'] - Framer Motion animate state.
 * @param {number} [props.transitionDelay=0] - Delay for Framer Motion transition.
 */
const Card = ({ children, className = '', variants, initial = 'hidden', animate = 'show', transitionDelay = 0, ...props }) => {
  return (
    <motion.div
      className={`bg-white p-6 rounded-lg shadow-lg ${className}`}
      variants={variants}
      initial={initial}
      animate={animate}
      transition={{ delay: transitionDelay }}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default Card;
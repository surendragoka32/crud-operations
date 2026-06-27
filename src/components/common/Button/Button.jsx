import React from 'react';
import styles from './Button.module.css';

/**
 * Button
 * Single-responsibility presentational component. `variant` selects the
 * visual treatment; all behaviour is passed in via props from the caller.
 */
function Button({
  children,
  variant = 'primary',
  type = 'button',
  onClick,
  disabled = false,
  fullWidth = false,
  ...rest
}) {
  const variantClass = styles[variant] || styles.primary;
  const className = [styles.button, variantClass, fullWidth ? styles.fullWidth : '']
    .filter(Boolean)
    .join(' ');

  return (
    <button type={type} className={className} onClick={onClick} disabled={disabled} {...rest}>
      {children}
    </button>
  );
}

export default Button;

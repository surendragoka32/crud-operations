import React from 'react';
import field from '../FieldShell.module.css';
import styles from './TextInput.module.css';

/**
 * TextInput
 * Controlled text input wired to a parent-owned value/onChange pair. It has
 * no knowledge of which form it lives in or what the value means — that
 * keeps it reusable for name, mobile, email, or any future text field.
 */
function TextInput({ label, name, value, onChange, error, required = false, type = 'text', ...rest }) {
  const inputId = `field-${name}`;

  return (
    <div className={field.field}>
      <label htmlFor={inputId} className={field.label}>
        {label}
        {required && <span className={field.requiredMark}>*</span>}
      </label>
      <input
        id={inputId}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        className={[styles.input, error ? field.invalidControl : ''].filter(Boolean).join(' ')}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${inputId}-error` : undefined}
        {...rest}
      />
      {error && (
        <span id={`${inputId}-error`} className={field.errorText}>
          {error}
        </span>
      )}
    </div>
  );
}

export default TextInput;

import React from 'react';
import field from '../FieldShell.module.css';
import styles from './SelectDropdown.module.css';

/**
 * SelectDropdown
 * Native <select> wrapped with the shared label/error chrome. Options are
 * passed in as data, so this component carries no domain knowledge of what
 * it's selecting between.
 */
function SelectDropdown({ label, name, value, onChange, options, error, required = false }) {
  const inputId = `field-${name}`;

  return (
    <div className={field.field}>
      <label htmlFor={inputId} className={field.label}>
        {label}
        {required && <span className={field.requiredMark}>*</span>}
      </label>
      <select
        id={inputId}
        name={name}
        value={value}
        onChange={onChange}
        className={[styles.select, error ? field.invalidControl : ''].filter(Boolean).join(' ')}
        aria-invalid={Boolean(error)}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <span className={field.errorText}>{error}</span>}
    </div>
  );
}

export default SelectDropdown;

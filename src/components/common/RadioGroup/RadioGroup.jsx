import React from 'react';
import field from '../FieldShell.module.css';
import styles from './RadioGroup.module.css';

/**
 * RadioGroup
 * Renders a set of mutually-exclusive options. The component only knows
 * about `options` (value/label pairs) — the meaning of those options
 * (gender, status, anything else) lives entirely in the caller.
 */
function RadioGroup({ label, name, value, onChange, options, error, required = false }) {
  return (
    <div className={field.field} role="radiogroup" aria-label={label}>
      <span className={field.label}>
        {label}
        {required && <span className={field.requiredMark}>*</span>}
      </span>
      <div className={styles.optionsRow}>
        {options.map((option) => {
          const optionId = `${name}-${option.value}`;
          return (
            <label key={option.value} htmlFor={optionId} className={styles.optionLabel}>
              <input
                id={optionId}
                type="radio"
                name={name}
                value={option.value}
                checked={value === option.value}
                onChange={onChange}
                className={styles.radioInput}
              />
              <span>{option.label}</span>
            </label>
          );
        })}
      </div>
      {error && <span className={field.errorText}>{error}</span>}
    </div>
  );
}

export default RadioGroup;

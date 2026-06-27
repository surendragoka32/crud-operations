import React from 'react';
import field from '../FieldShell.module.css';
import styles from './TextArea.module.css';

/**
 * TextArea
 * Controlled multi-line text control, following the same prop contract as
 * TextInput so the parent form can treat every field uniformly.
 */
function TextArea({ label, name, value, onChange, error, required = false, rows = 3, ...rest }) {
  const inputId = `field-${name}`;

  return (
    <div className={field.field}>
      <label htmlFor={inputId} className={field.label}>
        {label}
        {required && <span className={field.requiredMark}>*</span>}
      </label>
      <textarea
        id={inputId}
        name={name}
        value={value}
        onChange={onChange}
        rows={rows}
        className={[styles.textarea, error ? field.invalidControl : ''].filter(Boolean).join(' ')}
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

export default TextArea;

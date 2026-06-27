import React from 'react';
import field from '../FieldShell.module.css';
import styles from './ToggleSwitch.module.css';

/**
 * ToggleSwitch
 * A boolean on/off control styled as a switch. `checked` and `onChange`
 * follow the standard checkbox contract so it can be wired up exactly like
 * a native <input type="checkbox"> from the parent form's perspective.
 */
function ToggleSwitch({ label, name, checked, onChange, onLabel = 'Active', offLabel = 'Inactive' }) {
  const inputId = `field-${name}`;

  return (
    <div className={field.field}>
      <span className={field.label}>{label}</span>
      <label htmlFor={inputId} className={styles.switchRow}>
        <span className={styles.track}>
          <input
            id={inputId}
            type="checkbox"
            name={name}
            checked={checked}
            onChange={onChange}
            className={styles.checkboxInput}
            role="switch"
            aria-checked={checked}
          />
          <span className={styles.thumb} aria-hidden="true" />
        </span>
        <span className={[styles.stateText, checked ? styles.stateOn : styles.stateOff].join(' ')}>
          {checked ? onLabel : offLabel}
        </span>
      </label>
    </div>
  );
}

export default ToggleSwitch;

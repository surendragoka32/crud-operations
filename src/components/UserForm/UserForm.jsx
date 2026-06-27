import React, { useState } from 'react';
import TextInput from '../common/TextInput/TextInput.jsx';
import TextArea from '../common/TextArea/TextArea.jsx';
import RadioGroup from '../common/RadioGroup/RadioGroup.jsx';
import ToggleSwitch from '../common/ToggleSwitch/ToggleSwitch.jsx';
import SelectDropdown from '../common/SelectDropdown/SelectDropdown.jsx';
import Button from '../common/Button/Button.jsx';
import { GENDER_OPTIONS, DEPARTMENT_OPTIONS, validateUser } from '../../models/userModel.js';
import styles from './UserForm.module.css';

/**
 * UserForm
 *
 * Pure, reusable form: it receives `initialValues` and an `onSubmit`
 * callback and knows nothing about whether it is creating a brand new
 * record or editing an existing one. CreatePage and EditPage each supply
 * their own initial values and submit handler, so the form itself never
 * has to branch on "mode" — Open/Closed in practice: new flows can reuse
 * this component without modifying it.
 */
function UserForm({ initialValues, onSubmit, onCancel, submitLabel = 'Save', isSubmitting = false }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});

  const handleTextChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSwitchChange = (event) => {
    const { name, checked } = event.target;
    setValues((prev) => ({ ...prev, [name]: checked }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateUser(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    onSubmit(values);
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.grid}>
        <TextInput
          label="Full name"
          name="name"
          value={values.name}
          onChange={handleTextChange}
          error={errors.name}
          required
          placeholder="e.g. Aarav Sharma"
        />

        <TextInput
          label="Mobile number"
          name="mobile"
          value={values.mobile}
          onChange={handleTextChange}
          error={errors.mobile}
          required
          inputMode="numeric"
          maxLength={10}
          placeholder="10-digit mobile number"
        />

        <TextInput
          label="Email address"
          name="email"
          type="email"
          value={values.email}
          onChange={handleTextChange}
          error={errors.email}
          required
          placeholder="name@example.com"
        />

        <SelectDropdown
          label="Department"
          name="department"
          value={values.department}
          onChange={handleTextChange}
          options={DEPARTMENT_OPTIONS}
          error={errors.department}
          required
        />

        <RadioGroup
          label="Gender"
          name="gender"
          value={values.gender}
          onChange={handleTextChange}
          options={GENDER_OPTIONS}
          error={errors.gender}
          required
        />

        <ToggleSwitch
          label="Status"
          name="isActive"
          checked={values.isActive}
          onChange={handleSwitchChange}
        />
      </div>

      <TextArea
        label="Address"
        name="address"
        value={values.address}
        onChange={handleTextChange}
        error={errors.address}
        required
        placeholder="House / street, city, state"
      />

      <div className={styles.actions}>
        <Button variant="secondary" type="button" onClick={onCancel} disabled={isSubmitting}>
          Cancel
        </Button>
        <Button variant="primary" type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Saving…' : submitLabel}
        </Button>
      </div>
    </form>
  );
}

export default UserForm;

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import UserForm from '../../components/UserForm/UserForm.jsx';
import { createEmptyUser } from '../../models/userModel.js';
import { userService } from '../../services/UserService.js';
import styles from './CreatePage.module.css';

/**
 * CreatePage
 * Supplies an empty record to UserForm and, on submit, asks UserService to
 * persist it. The page owns navigation (back to the list once saved) but
 * delegates every bit of validation and storage to the service layer.
 */
function CreatePage() {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  const handleSubmit = (values) => {
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      userService.createUser(values);
      navigate('/');
    } catch (error) {
      setSubmitError('Could not save the record. Please check the fields and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page-shell">
      <Link to="/" className={styles.backLink}>
        ← Back to records
      </Link>
      <h1 className={styles.heading}>Create record</h1>
      <p className={styles.subtitle}>Fill in the details below to add a new entry to the registry.</p>

      {submitError && <p className={styles.errorText}>{submitError}</p>}

      <UserForm
        initialValues={createEmptyUser()}
        onSubmit={handleSubmit}
        onCancel={() => navigate('/')}
        submitLabel="Create record"
        isSubmitting={isSubmitting}
      />
    </div>
  );
}

export default CreatePage;

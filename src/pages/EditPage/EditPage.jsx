import React, { useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import UserForm from '../../components/UserForm/UserForm.jsx';
import Button from '../../components/common/Button/Button.jsx';
import ConfirmDialog from '../../components/common/ConfirmDialog/ConfirmDialog.jsx';
import useUser from '../../hooks/useUser.js';
import { userService } from '../../services/UserService.js';
import styles from './EditPage.module.css';

/**
 * EditPage
 * Acts as the record's "details" view: it loads the single record by id
 * (via useUser), pre-fills UserForm with that data, and offers both
 * "Update record" and "Delete record" actions. Reusing UserForm here -
 * rather than building a second form - is what keeps validation and field
 * rendering identical between create and edit.
 */
function EditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, isLoading, notFound } = useUser(id);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [confirmOpen, setConfirmOpen] = useState(false);

  const handleSubmit = (values) => {
    setIsSubmitting(true);
    setSubmitError(null);
    try {
      userService.updateUser(id, values);
      navigate('/');
    } catch (error) {
      setSubmitError('Could not save the changes. Please check the fields and try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = () => {
    userService.deleteUser(id);
    setConfirmOpen(false);
    navigate('/');
  };

  if (isLoading) {
    return (
      <div className="page-shell">
        <p className={styles.statusText}>Loading record…</p>
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="page-shell">
        <p className={styles.statusText}>This record could not be found. It may have already been deleted.</p>
        <Link to="/" className={styles.backLink}>
          ← Back to records
        </Link>
      </div>
    );
  }

  return (
    <div className="page-shell">
      <Link to="/" className={styles.backLink}>
        ← Back to records
      </Link>

      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.heading}>Record details</h1>
          <p className={styles.subtitle}>Update the fields below, or remove this record entirely.</p>
        </div>
        <Button variant="danger" onClick={() => setConfirmOpen(true)}>
          Delete record
        </Button>
      </div>

      {submitError && <p className={styles.errorText}>{submitError}</p>}

      <UserForm
        initialValues={user}
        onSubmit={handleSubmit}
        onCancel={() => navigate('/')}
        submitLabel="Update record"
        isSubmitting={isSubmitting}
      />

      <ConfirmDialog
        open={confirmOpen}
        title="Delete this record?"
        message={`"${user.name}" will be permanently removed from the registry. This cannot be undone.`}
        confirmLabel="Delete"
        onCancel={() => setConfirmOpen(false)}
        onConfirm={handleDelete}
      />
    </div>
  );
}

export default EditPage;

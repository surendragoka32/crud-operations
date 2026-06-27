import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../common/Button/Button.jsx';
import ConfirmDialog from '../common/ConfirmDialog/ConfirmDialog.jsx';
import styles from './UserTable.module.css';

/**
 * UserTable
 *
 * Purely presentational: receives the list of users and an `onDelete`
 * callback, and renders rows plus the delete confirmation flow. It has no
 * idea where the data came from or how delete is actually persisted —
 * that's the parent page's job, delegated through the `onDelete` prop.
 */
function UserTable({ users, onDelete }) {
  const [pendingDelete, setPendingDelete] = useState(null);

  if (users.length === 0) {
    return (
      <div className={styles.emptyState}>
        <p className={styles.emptyTitle}>No records yet</p>
        <p className={styles.emptyHint}>Use the Create record button above to add your first entry.</p>
      </div>
    );
  }

  return (
    <>
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.indexCol}>#</th>
              <th>Name</th>
              <th>Mobile</th>
              <th>Email</th>
              <th>Department</th>
              <th>Gender</th>
              <th>Status</th>
              <th className={styles.actionsCol}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, index) => (
              <tr key={user.id}>
                <td className={styles.indexCol}>
                  <span className={styles.indexTag}>{String(index + 1).padStart(2, '0')}</span>
                </td>
                <td className={styles.nameCell}>{user.name}</td>
                <td className={styles.monoCell}>{user.mobile}</td>
                <td className={styles.monoCell}>{user.email}</td>
                <td>{user.department}</td>
                <td>{user.gender}</td>
                <td>
                  <span
                    className={[styles.statusPill, user.isActive ? styles.statusActive : styles.statusInactive].join(
                      ' '
                    )}
                  >
                    {user.isActive ? 'Active' : 'Inactive'}
                  </span>
                </td>
                <td>
                  <div className={styles.rowActions}>
                    <Link to={`/edit/${user.id}`} className={styles.editLink}>
                      Edit
                    </Link>
                    <Button variant="ghost" onClick={() => setPendingDelete(user)}>
                      Delete
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title="Delete this record?"
        message={
          pendingDelete
            ? `"${pendingDelete.name}" will be permanently removed from the registry. This cannot be undone.`
            : ''
        }
        confirmLabel="Delete"
        onCancel={() => setPendingDelete(null)}
        onConfirm={() => {
          onDelete(pendingDelete.id);
          setPendingDelete(null);
        }}
      />
    </>
  );
}

export default UserTable;

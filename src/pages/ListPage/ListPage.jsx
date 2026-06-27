import React from 'react';
import { useNavigate } from 'react-router-dom';
import UserTable from '../../components/UserTable/UserTable.jsx';
import Button from '../../components/common/Button/Button.jsx';
import useUsers from '../../hooks/useUsers.js';
import styles from './ListPage.module.css';

/**
 * ListPage
 * Top-level "index" view: loads all records via useUsers and renders the
 * table plus the Create record button. Navigation to the create/edit
 * pages is delegated to react-router so this component stays a thin
 * composition of hook + table + button.
 */
function ListPage() {
  const navigate = useNavigate();
  const { users, isLoading, error, removeUser } = useUsers();

  return (
    <div className="page-shell">
      <div className={styles.pageHeader}>
        <div>
          <h1>Contact records</h1>
          <p className={styles.subtitle}>
            {users.length} {users.length === 1 ? 'record' : 'records'} in the registry
          </p>
        </div>
        <Button variant="primary" onClick={() => navigate('/create')}>
          + Create record
        </Button>
      </div>

      {isLoading && <p className={styles.statusText}>Loading records…</p>}
      {error && <p className={styles.errorText}>{error}</p>}

      {!isLoading && !error && <UserTable users={users} onDelete={removeUser} />}
    </div>
  );
}

export default ListPage;

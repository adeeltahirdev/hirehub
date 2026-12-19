
import { useMemo, useState } from 'react';
import DashboardLayout from '../../../components/dashboard/DashboardLayout/DashboardLayout';
import adminNavigation from '../../../data/adminNavigation';
import './UserManagement.css';

const initialUsers = [
  {
    id: 1,
    name: 'Sarah Johnson',
    email: 'sarah@example.com',
    role: 'Candidate',
    status: 'Active',
    joined: 'Dec 19, 2026',
    location: 'Lahore, Pakistan',
  },
  {
    id: 2,
    name: 'PixelCraft Studios',
    email: 'hr@pixelcraft.com',
    role: 'Employer',
    status: 'Active',
    joined: 'Dec 18, 2026',
    location: 'Lahore, Pakistan',
  },
  {
    id: 3,
    name: 'Daniel Smith',
    email: 'daniel@example.com',
    role: 'Candidate',
    status: 'Active',
    joined: 'Dec 18, 2026',
    location: 'Islamabad, Pakistan',
  },
  {
    id: 4,
    name: 'Northstar Digital',
    email: 'careers@northstar.com',
    role: 'Employer',
    status: 'Deactivated',
    joined: 'Dec 17, 2026',
    location: 'Islamabad, Pakistan',
  },
  {
    id: 5,
    name: 'Emily Carter',
    email: 'emily@example.com',
    role: 'Candidate',
    status: 'Deactivated',
    joined: 'Dec 16, 2026',
    location: 'Karachi, Pakistan',
  },
  {
    id: 6,
    name: 'Vertex Solutions',
    email: 'jobs@vertex.com',
    role: 'Employer',
    status: 'Active',
    joined: 'Dec 15, 2026',
    location: 'Karachi, Pakistan',
  },
  {
    id: 7,
    name: 'Michael Brown',
    email: 'michael@example.com',
    role: 'Candidate',
    status: 'Active',
    joined: 'Dec 14, 2026',
    location: 'Lahore, Pakistan',
  },
];

function UserManagement() {
  const [users, setUsers] = useState(initialUsers);
  const [roleFilter, setRoleFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);
  const [message, setMessage] = useState('');

  const stats = {
    total: users.length,
    candidates: users.filter((user) => user.role === 'Candidate').length,
    employers: users.filter((user) => user.role === 'Employer').length,
    active: users.filter((user) => user.status === 'Active').length,
  };

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchesRole =
        roleFilter === 'All' || user.role === roleFilter;

      const matchesStatus =
        statusFilter === 'All' || user.status === statusFilter;

      const searchValue = search.toLowerCase();

      const matchesSearch =
        user.name.toLowerCase().includes(searchValue) ||
        user.email.toLowerCase().includes(searchValue);

      return matchesRole && matchesStatus && matchesSearch;
    });
  }, [users, roleFilter, statusFilter, search]);

  const handleStatusChange = (id) => {
    const user = users.find((item) => item.id === id);

    if (!user) return;

    const nextStatus =
      user.status === 'Active' ? 'Deactivated' : 'Active';

    const confirmed = window.confirm(
      `Are you sure you want to ${nextStatus.toLowerCase()} ${user.name}?`
    );

    if (!confirmed) return;

    setUsers((previousUsers) =>
      previousUsers.map((item) =>
        item.id === id
          ? { ...item, status: nextStatus }
          : item
      )
    );

    setSelectedUser((previousUser) =>
      previousUser?.id === id
        ? { ...previousUser, status: nextStatus }
        : previousUser
    );

    setMessage(
      `${user.name}'s account has been ${nextStatus.toLowerCase()}.`
    );
  };

  const openUserDetails = (user) => {
    setSelectedUser(user);
    setMessage('');
  };

  return (
    <DashboardLayout
      title="Admin Portal"
      navigation={adminNavigation}
    >
      <div className="admin-users-page">
        <header className="admin-users-header">
          <div>
            <p className="admin-eyebrow">PLATFORM MANAGEMENT</p>
            <h1>User Management</h1>
            <p>Manage candidate and employer accounts.</p>
          </div>
        </header>

        {message && (
          <div className="admin-users-message" role="status">
            {message}
          </div>
        )}

        <section className="admin-users-stats">
          <article>
            <span>Total users</span>
            <strong>{stats.total}</strong>
          </article>

          <article>
            <span>Candidates</span>
            <strong>{stats.candidates}</strong>
          </article>

          <article>
            <span>Employers</span>
            <strong>{stats.employers}</strong>
          </article>

          <article>
            <span>Active accounts</span>
            <strong>{stats.active}</strong>
          </article>
        </section>

        <section className="admin-users-content">
          <div className="admin-users-toolbar">
            <input
              type="search"
              placeholder="Search by name or email..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />

            <select
              value={roleFilter}
              onChange={(event) => setRoleFilter(event.target.value)}
            >
              <option value="All">All roles</option>
              <option value="Candidate">Candidates</option>
              <option value="Employer">Employers</option>
            </select>

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
            >
              <option value="All">All statuses</option>
              <option value="Active">Active</option>
              <option value="Deactivated">Deactivated</option>
            </select>
          </div>

          <div className="admin-users-table-wrapper">
            <table className="admin-users-table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Role</th>
                  <th>Joined</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredUsers.map((user) => (
                  <tr key={user.id}>
                    <td>
                      <strong>{user.name}</strong>
                      <span>{user.email}</span>
                    </td>

                    <td>{user.role}</td>
                    <td>{user.joined}</td>

                    <td>
                      <span
                        className={`admin-user-status ${user.status.toLowerCase()}`}
                      >
                        {user.status}
                      </span>
                    </td>

                    <td>
                      <div className="admin-user-actions">
                        <button
                          type="button"
                          className="admin-user-view"
                          onClick={() => openUserDetails(user)}
                        >
                          View
                        </button>

                        <button
                          type="button"
                          className={
                            user.status === 'Active'
                              ? 'admin-user-deactivate'
                              : 'admin-user-activate'
                          }
                          onClick={() => handleStatusChange(user.id)}
                        >
                          {user.status === 'Active'
                            ? 'Deactivate'
                            : 'Activate'}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredUsers.length === 0 && (
              <div className="admin-users-empty">
                <h3>No users found</h3>
                <p>Try adjusting your search or filters.</p>
              </div>
            )}
          </div>
        </section>

        {selectedUser && (
          <div
            className="admin-user-modal-overlay"
            onClick={() => setSelectedUser(null)}
          >
            <div
              className="admin-user-modal"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="admin-user-modal-header">
                <div>
                  <p>ACCOUNT DETAILS</p>
                  <h2>{selectedUser.name}</h2>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedUser(null)}
                  aria-label="Close"
                >
                  ×
                </button>
              </div>

              <div className="admin-user-details">
                <div>
                  <span>Email address</span>
                  <strong>{selectedUser.email}</strong>
                </div>

                <div>
                  <span>Account role</span>
                  <strong>{selectedUser.role}</strong>
                </div>

                <div>
                  <span>Location</span>
                  <strong>{selectedUser.location}</strong>
                </div>

                <div>
                  <span>Registration date</span>
                  <strong>{selectedUser.joined}</strong>
                </div>

                <div>
                  <span>Account status</span>
                  <strong>{selectedUser.status}</strong>
                </div>
              </div>

              <div className="admin-user-modal-footer">
                <button
                  type="button"
                  className={
                    selectedUser.status === 'Active'
                      ? 'admin-user-deactivate'
                      : 'admin-user-activate'
                  }
                  onClick={() => handleStatusChange(selectedUser.id)}
                >
                  {selectedUser.status === 'Active'
                    ? 'Deactivate account'
                    : 'Activate account'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

export default UserManagement;

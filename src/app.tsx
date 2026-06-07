import React, { useState } from 'react';
// Make sure you ran 'npm i react-icons' in the terminal below
import { FaEdit, FaTrashAlt, FaUserCog, FaTimes } from 'react-icons/fa';
import './app.css';

// --- PART A: REGISTRATION FORM COMPONENT ---
function RegistrationForm({
  onAddUser,
  onViewAdmin,
}: {
  onAddUser: (user: any) => void;
  onViewAdmin: () => void;
}) {
  const initialState = {
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'Student', // Default to Student
    newsletter: false,
    country: '',
  };

  const [formData, setFormData] = useState(initialState);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Real-time validation logic
  const validateField = (
    name: string,
    value: any,
    currentFormData: typeof initialState
  ) => {
    let error = '';
    switch (name) {
      case 'fullName':
        if (!value) error = 'Full Name is required.';
        else if (value.length < 3)
          error = 'Name must be at least 3 characters.';
        break;
      case 'email':
        if (!value) error = 'Email is required.';
        else if (!value.includes('@') || !value.includes('.')) {
          error = "Email must contain both '@' and '.'";
        }
        break;
      case 'password':
        if (!value) error = 'Password is required.';
        else if (value.length < 6)
          error = 'Password must be at least 6 characters.';
        break;
      case 'confirmPassword':
        if (value !== currentFormData.password) {
          error = 'Passwords do not match.';
        }
        break;
      case 'role':
        if (!value) error = 'Please select a role.';
        break;
      default:
        break;
    }
    return error;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    const fieldValue = type === 'checkbox' ? checked : value;

    const updatedFormData = {
      ...formData,
      [name]: fieldValue,
    };

    setFormData(updatedFormData);

    const fieldError = validateField(name, fieldValue, updatedFormData);
    setErrors((prev) => ({ ...prev, [name]: fieldError }));

    if (name === 'password' && updatedFormData.confirmPassword) {
      const confirmErr =
        updatedFormData.confirmPassword !== fieldValue
          ? 'Passwords do not match.'
          : '';
      setErrors((prev) => ({ ...prev, confirmPassword: confirmErr }));
    }
  };

  const isFormValid = () => {
    if (
      !formData.fullName ||
      !formData.email ||
      !formData.password ||
      !formData.role
    ) {
      return false;
    }
    const hasErrors = Object.values(errors).some((err) => err !== '');
    return !hasErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const summary = `
      --- Registration Successful ---
      Name: ${formData.fullName}
      Email: ${formData.email}
      Role: ${formData.role}
      Country: ${formData.country || 'Not Specified'}
      Newsletter Subscribed: ${formData.newsletter ? 'Yes' : 'No'}
    `;
    alert(summary);

    onAddUser({
      id: Date.now(),
      fullName: formData.fullName,
      email: formData.email,
      role: formData.role,
      newsletter: formData.newsletter,
      country: formData.country || 'Other',
    });

    setFormData(initialState);
    setErrors({});
    onViewAdmin();
  };

  return (
    <div className="card">
      <h2>Register New User</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label>Full Name *</label>
          <input
            type="text"
            name="fullName"
            value={formData.fullName}
            onChange={handleChange}
          />
          {errors.fullName && (
            <span className="error-text">{errors.fullName}</span>
          )}
        </div>

        <div className="form-group">
          <label>Email *</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && <span className="error-text">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label>Password *</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
          />
          {errors.password && (
            <span className="error-text">{errors.password}</span>
          )}
        </div>

        <div className="form-group">
          <label>Confirm Password *</label>
          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
          />
          {errors.confirmPassword && (
            <span className="error-text">{errors.confirmPassword}</span>
          )}
        </div>

        <div className="form-group">
          <label>Role *</label>
          <div className="radio-group">
            <label>
              <input
                type="radio"
                name="role"
                value="Student"
                checked={formData.role === 'Student'}
                onChange={handleChange}
              />{' '}
              Student
            </label>
            <label>
              <input
                type="radio"
                name="role"
                value="Teacher"
                checked={formData.role === 'Teacher'}
                onChange={handleChange}
              />{' '}
              Teacher
            </label>
            <label>
              <input
                type="radio"
                name="role"
                value="Admin"
                checked={formData.role === 'Admin'}
                onChange={handleChange}
              />{' '}
              Admin
            </label>
          </div>
          {errors.role && <span className="error-text">{errors.role}</span>}
        </div>

        <div className="form-group checkbox-group">
          <label>
            <input
              type="checkbox"
              name="newsletter"
              checked={formData.newsletter}
              onChange={handleChange}
            />{' '}
            Subscribe to Newsletter
          </label>
        </div>

        <div className="form-group">
          <label>Country</label>
          <select
            name="country"
            value={formData.country}
            onChange={handleChange}
          >
            <option value="">-- Select Country --</option>
            <option value="USA">USA</option>
            <option value="Canada">Canada</option>
            <option value="UK">UK</option>
            <option value="Australia">Australia</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <button
          type="submit"
          className="btn btn-submit"
          disabled={!isFormValid()}
        >
          Submit Registration
        </button>
      </form>
    </div>
  );
}

// --- PART B: USER ROW SUB-COMPONENT ---
function UserRow({
  user,
  onEdit,
  onDelete,
}: {
  user: any;
  onEdit: (user: any) => void;
  onDelete: (id: number) => void;
}) {
  const fallbackUser = {
    fullName: 'Unknown User',
    email: 'N/A',
    role: 'Viewer',
    newsletter: false,
    country: 'Other',
    ...user,
  };

  return (
    <tr>
      <td>
        {fallbackUser.fullName}
        {fallbackUser.role === 'Admin' && (
          <FaUserCog className="icon-admin" title="System Administrator" />
        )}
      </td>
      <td>{fallbackUser.email}</td>
      <td>{fallbackUser.role}</td>
      <td>{fallbackUser.newsletter ? 'Yes' : 'No'}</td>
      <td>{fallbackUser.country}</td>
      <td>
        <button
          className="action-btn edit"
          onClick={() => onEdit(fallbackUser)}
          title="Edit User"
        >
          <FaEdit />
        </button>
        <button
          className="action-btn delete"
          onClick={() => onDelete(fallbackUser.id)}
          title="Delete User"
        >
          <FaTrashAlt />
        </button>
      </td>
    </tr>
  );
}

// --- PART B: MAIN ADMIN PANEL COMPONENT ---
function AdminPanel({
  users,
  onDeleteUser,
  onUpdateUser,
}: {
  users: any[];
  onDeleteUser: (id: number) => void;
  onUpdateUser: (user: any) => void;
}) {
  const [editingUser, setEditingUser] = useState<any>(null);

  const totalUsers = users.length;
  const adminCount = users.filter((user) => user.role === 'Admin').length;
  const newsletterCount = users.filter((user) => user.newsletter).length;

  const handleDeleteClick = (id: number) => {
    if (
      window.confirm('Are you absolutely sure you want to delete this user?')
    ) {
      onDeleteUser(id);
    }
  };

  const handleEditClick = (user: any) => {
    setEditingUser({ ...user });
  };

  const handleModalChange = (
    e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setEditingUser((prev: any) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleModalSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser(editingUser);
    setEditingUser(null);
  };

  return (
    <div className="admin-container">
      <div className="stats-grid">
        <div className="stat-card">
          <h3>{totalUsers}</h3>
          <p>Total Registered Users</p>
        </div>
        <div className="stat-card">
          <h3>{adminCount}</h3>
          <p>Admin Users</p>
        </div>
        <div className="stat-card">
          <h3>{newsletterCount}</h3>
          <p>Newsletter Subscribers</p>
        </div>
      </div>

      <div className="card table-card">
        <h2>Registered Users Management</h2>
        {users.length === 0 ? (
          <p className="no-data">
            No users registered yet. Click "Register New User" to add one.
          </p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Full Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Newsletter Subscribed</th>
                  <th>Country</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <UserRow
                    key={user.id}
                    user={user}
                    onEdit={handleEditClick}
                    onDelete={handleDeleteClick}
                  />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {editingUser && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Edit User Status</h3>
              <button
                className="close-modal"
                onClick={() => setEditingUser(null)}
              >
                <FaTimes />
              </button>
            </div>
            <form onSubmit={handleModalSave}>
              <div className="form-group">
                <label>
                  User: <strong>{editingUser.fullName}</strong>
                </label>
              </div>

              <div className="form-group">
                <label>Role</label>
                <select
                  name="role"
                  value={editingUser.role}
                  onChange={handleModalChange}
                >
                  <option value="Admin">Admin</option>
                  <option value="Editor">Editor</option>
                  <option value="Viewer">Viewer</option>
                  <option value="Student">Student</option>
                  <option value="Teacher">Teacher</option>
                </select>
              </div>

              <div className="form-group checkbox-group">
                <label>
                  <input
                    type="checkbox"
                    name="newsletter"
                    checked={editingUser.newsletter}
                    onChange={handleModalChange}
                  />{' '}
                  Newsletter Subscription Status
                </label>
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setEditingUser(null)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// --- PART C: MAIN CONTAINER LAYOUT ---
export default function App() {
  const [currentView, setCurrentView] = useState<'register' | 'admin'>(
    'register'
  );

  const [users, setUsers] = useState<any[]>([
    {
      id: 1,
      fullName: 'John Doe',
      email: 'john@example.com',
      role: 'Admin',
      newsletter: true,
      country: 'USA',
    },
    {
      id: 2,
      fullName: 'Jane Smith',
      email: 'jane@example.com',
      role: 'Viewer',
      newsletter: false,
      country: 'Canada',
    },
    {
      id: 3,
      fullName: 'Professor X',
      email: 'charles@xavier.edu',
      role: 'Teacher',
      newsletter: true,
      country: 'UK',
    },
  ]);

  const handleAddUser = (newUser: any) => {
    setUsers((prevUsers) => [...prevUsers, newUser]);
  };

  const handleDeleteUser = (id: number) => {
    setUsers((prevUsers) => prevUsers.filter((user) => user.id !== id));
  };

  const handleUpdateUser = (updatedUser: any) => {
    setUsers((prevUsers) =>
      prevUsers.map((user) => (user.id === updatedUser.id ? updatedUser : user))
    );
  };

  return (
    <div className="app-layout">
      <header className="app-header">
        <h1>Dashboard System</h1>
        <div className="nav-toggle-buttons">
          <button
            className={`nav-btn ${currentView === 'register' ? 'active' : ''}`}
            onClick={() => setCurrentView('register')}
          >
            Register New User
          </button>
          <button
            className={`nav-btn ${currentView === 'admin' ? 'active' : ''}`}
            onClick={() => setCurrentView('admin')}
          >
            View Admin Panel
          </button>
        </div>
      </header>

      <main className="app-content">
        {currentView === 'register' ? (
          <RegistrationForm
            onAddUser={handleAddUser}
            onViewAdmin={() => setCurrentView('admin')}
          />
        ) : (
          <AdminPanel
            users={users}
            onDeleteUser={handleDeleteUser}
            onUpdateUser={handleUpdateUser}
          />
        )}
      </main>
    </div>
  );
}

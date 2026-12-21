import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Users,
  Globe,
  Mail,
  Activity,
  Clock,
  Search,
  RefreshCw,
  LogOut,
  Trash2,
  UserCog,
  Eye,
  EyeOff,
  Lock,
  User,
  ArrowLeft,
} from 'lucide-react';
import styles from '../../Stylesheet/AdminCRM.module.css';

const ADMIN_TOKEN_KEY = 'tamizhi_admin_token';
const BACKEND_URL = import.meta.env.VITE_APP_BACKEND_URL;

export default function AdminCRM() {
  const [adminToken, setAdminToken] = useState(() =>
    localStorage.getItem(ADMIN_TOKEN_KEY),
  );
  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState({
    totalUsers: 0,
    googleUsers: 0,
    localUsers: 0,
    adminUsers: 0,
    totalLogins: 0,
    activeToday: 0,
  });
  const [dataLoading, setDataLoading] = useState(false);
  const [dataError, setDataError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterTab, setFilterTab] = useState('all');

  const handleAdminLogout = useCallback(() => {
    localStorage.removeItem(ADMIN_TOKEN_KEY);
    setAdminToken(null);
    setUsers([]);
  }, []);

  const fetchUsers = useCallback(async () => {
    if (!adminToken) return;
    try {
      setDataLoading(true);
      setDataError('');
      const res = await fetch(`${BACKEND_URL}/admin/users`, {
        headers: {
          Authorization: `Bearer ${adminToken}`,
        },
      });
      if (res.status === 401 || res.status === 403) {
        handleAdminLogout();
        setAuthError('Admin session expired. Please sign in again.');
        return;
      }
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.msg || 'Failed to load users');
      }
      setUsers(data.users || []);
      if (data.stats) setStats(data.stats);
    } catch (err) {
      setDataError(err.message || 'Failed to fetch CRM data');
    } finally {
      setDataLoading(false);
    }
  }, [adminToken, handleAdminLogout]);

  useEffect(() => {
    if (adminToken) {
      fetchUsers();
    }
  }, [adminToken, fetchUsers]);

  async function handleAdminLogin(e) {
    e.preventDefault();
    setAuthError('');
    if (!identifier.trim() || !password) {
      setAuthError('Enter Admin ID and Password');
      return;
    }

    try {
      setAuthLoading(true);
      const res = await fetch(`${BACKEND_URL}/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier: identifier.trim(), password }),
      });
      const data = await res.json();
      if (!res.ok || !data.token) {
        setAuthError(data.msg || 'Invalid admin credentials');
        return;
      }
      localStorage.setItem(ADMIN_TOKEN_KEY, data.token);
      setAdminToken(data.token);
      setPassword('');
    } catch {
      setAuthError('Unable to reach backend server');
    } finally {
      setAuthLoading(false);
    }
  }

  async function handleToggleRole(user) {
    const nextRole = user.role === 'admin' ? 'user' : 'admin';
    try {
      const res = await fetch(`${BACKEND_URL}/admin/users/${user.id}/role`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${adminToken}`,
        },
        body: JSON.stringify({ role: nextRole }),
      });
      const data = await res.json();
      if (!res.ok) {
        alert(data.msg || 'Failed to update role');
        return;
      }
      fetchUsers();
    } catch {
      alert('Failed to update role');
    }
  }

  async function handleDeleteUser(user) {
    if (!window.confirm(`Delete user "${user.name}" (${user.email})?`)) {
      return;
    }
    try {
      const res = await fetch(`${BACKEND_URL}/admin/users/${user.id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${adminToken}`,
        },
      });
      const data = await res.json();
      if (!res.ok) {
        alert(data.msg || 'Failed to delete user');
        return;
      }
      fetchUsers();
    } catch {
      alert('Failed to delete user');
    }
  }

  const filteredUsers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return users.filter((u) => {
      if (filterTab === 'google' && u.authProvider !== 'google') return false;
      if (filterTab === 'local' && u.authProvider !== 'local') return false;
      if (filterTab === 'admin' && u.role !== 'admin') return false;
      if (!q) return true;
      return (
        u.name?.toLowerCase().includes(q) ||
        u.email?.toLowerCase().includes(q) ||
        u.phone?.toLowerCase().includes(q)
      );
    });
  }, [users, searchQuery, filterTab]);

  if (!adminToken) {
    return (
      <div className={styles.loginGate}>
        <form className={styles.loginCard} onSubmit={handleAdminLogin}>
          <div className={styles.vaultBadge}>
            <ShieldCheck size={15} />
            <span>Restricted CRM Vault</span>
          </div>
          <h1 className={styles.loginTitle}>Tamizhi Admin</h1>
          <p className={styles.loginSub}>
            Sign in with administrator credentials to manage users & analytics.
          </p>

          {authError && <div className={styles.errorBox}>{authError}</div>}

          <div className={styles.fieldGroup}>
            <label className={styles.fieldLabel} htmlFor="admin-id">
              Admin ID
            </label>
            <div className={styles.inputWrap}>
              <User size={16} className={styles.inputIcon} />
              <input
                id="admin-id"
                type="text"
                className={styles.inputField}
                placeholder="Enter Admin ID"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                autoComplete="username"
              />
            </div>
          </div>

          <div className={styles.fieldGroup}>
            <label className={styles.fieldLabel} htmlFor="admin-pass">
              Password
            </label>
            <div className={styles.inputWrap}>
              <Lock size={16} className={styles.inputIcon} />
              <input
                id="admin-pass"
                type={showPassword ? 'text' : 'password'}
                className={styles.inputField}
                placeholder="Enter Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
              />
              <button
                type="button"
                className={styles.eyeBtn}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                onClick={() => setShowPassword((prev) => !prev)}
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className={styles.primaryBtn}
            disabled={authLoading}
          >
            {authLoading ? 'Verifying...' : 'Enter Admin CRM'}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className={styles.crmShell}>
      <div className={styles.crmContainer}>
        <header className={styles.topHeader}>
          <div className={styles.brandCluster}>
            <img
              src="https://tamizhiv2.s3.eu-north-1.amazonaws.com/tamizhi2-0/FINAL-LOGO.webp"
              alt="Tamizhi"
              className={styles.brandLogo}
            />
            <div>
              <h1 className={styles.crmTitle}>Tamizhi Admin CRM</h1>
              <p className={styles.crmSubtitle}>
                Live MongoDB User Directory & Access Control
              </p>
            </div>
          </div>

          <div className={styles.headerActions}>
            <button
              type="button"
              className={styles.outlineBtn}
              onClick={fetchUsers}
              disabled={dataLoading}
            >
              <RefreshCw size={15} />
              <span>{dataLoading ? 'Syncing...' : 'Refresh'}</span>
            </button>
            <Link to="/" className={styles.outlineBtn}>
              <ArrowLeft size={15} />
              <span>Back to Site</span>
            </Link>
            <button
              type="button"
              className={styles.dangerBtn}
              onClick={handleAdminLogout}
            >
              <LogOut size={15} />
              <span>Logout</span>
            </button>
          </div>
        </header>

        <section className={styles.statsGrid}>
          <div className={styles.statCard}>
            <div className={styles.statTop}>
              <span>Total Users</span>
              <Users size={18} color="#d4af37" />
            </div>
            <div className={styles.statValue}>{stats.totalUsers}</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statTop}>
              <span>Google OAuth</span>
              <Globe size={18} color="#93c5fd" />
            </div>
            <div className={styles.statValue}>{stats.googleUsers}</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statTop}>
              <span>Email Accounts</span>
              <Mail size={18} color="#e6c68a" />
            </div>
            <div className={styles.statValue}>{stats.localUsers}</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statTop}>
              <span>Total Logins</span>
              <Activity size={18} color="#6ee7b7" />
            </div>
            <div className={styles.statValue}>{stats.totalLogins}</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statTop}>
              <span>Active Today</span>
              <Clock size={18} color="#fbbf24" />
            </div>
            <div className={styles.statValue}>{stats.activeToday}</div>
          </div>
        </section>

        {dataError && <div className={styles.errorBox}>{dataError}</div>}

        <div className={styles.toolbar}>
          <div className={styles.searchBox}>
            <Search size={16} className={styles.inputIcon} style={{ top: '13px' }} />
            <input
              type="text"
              className={styles.inputField}
              placeholder="Search by name, email, or phone..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className={styles.filterTabs}>
            {[
              { id: 'all', label: 'All' },
              { id: 'google', label: 'Google' },
              { id: 'local', label: 'Email' },
              { id: 'admin', label: 'Admins' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                className={`${styles.filterTab} ${
                  filterTab === tab.id ? styles.filterTabActive : ''
                }`}
                onClick={() => setFilterTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.tableCard}>
          <div className={styles.tableScroll}>
            <table className={styles.usersTable}>
              <thead>
                <tr>
                  <th>User</th>
                  <th>Email</th>
                  <th>Auth</th>
                  <th>Role</th>
                  <th>Logins</th>
                  <th>Last Login</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.length === 0 ? (
                  <tr>
                    <td colSpan={7} className={styles.emptyState}>
                      {dataLoading ? 'Loading users...' : 'No matching users found'}
                    </td>
                  </tr>
                ) : (
                  filteredUsers.map((user) => (
                    <tr key={user.id}>
                      <td>
                        <div className={styles.userCell}>
                          <div className={styles.userAvatar}>
                            {user.picture ? (
                              <img
                                src={user.picture}
                                alt={user.name}
                                referrerPolicy="no-referrer"
                              />
                            ) : (
                              (user.name || 'T').charAt(0).toUpperCase()
                            )}
                          </div>
                          <div>
                            <div className={styles.userName}>{user.name}</div>
                            {user.phone && (
                              <div className={styles.userPhone}>{user.phone}</div>
                            )}
                          </div>
                        </div>
                      </td>
                      <td>{user.email}</td>
                      <td>
                        <span
                          className={`${styles.badge} ${
                            user.authProvider === 'google'
                              ? styles.badgeGoogle
                              : styles.badgeLocal
                          }`}
                        >
                          {user.authProvider === 'google' ? 'Google' : 'Email'}
                        </span>
                      </td>
                      <td>
                        <span
                          className={`${styles.badge} ${
                            user.role === 'admin'
                              ? styles.badgeAdmin
                              : styles.badgeLocal
                          }`}
                        >
                          {user.role}
                        </span>
                      </td>
                      <td>{user.loginCount ?? 1}</td>
                      <td>
                        {user.lastLoginAt
                          ? new Date(user.lastLoginAt).toLocaleString()
                          : '—'}
                      </td>
                      <td>
                        <div className={styles.rowActions}>
                          <button
                            type="button"
                            className={styles.iconActionBtn}
                            title="Toggle role"
                            onClick={() => handleToggleRole(user)}
                          >
                            <UserCog size={14} />
                            <span>
                              {user.role === 'admin' ? 'Make User' : 'Make Admin'}
                            </span>
                          </button>
                          <button
                            type="button"
                            className={`${styles.iconActionBtn} ${styles.iconDeleteBtn}`}
                            title="Delete user"
                            disabled={user.email === 'admin@tamizhi.internal'}
                            onClick={() => handleDeleteUser(user)}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

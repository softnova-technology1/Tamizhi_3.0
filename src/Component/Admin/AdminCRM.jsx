import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import '@fontsource/montserrat/400.css';
import '@fontsource/montserrat/500.css';
import '@fontsource/montserrat/600.css';
import '@fontsource/montserrat/700.css';
import '@fontsource/montserrat/800.css';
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
  ChevronDown,
  Check,
  SlidersHorizontal,
  Video,
  ExternalLink,
  X,
} from 'lucide-react';
import styles from '../../Stylesheet/AdminCRM.module.css';
import MediaManager from './MediaManager';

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
  const [actionNotice, setActionNotice] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterTab, setFilterTab] = useState('all');

  const [segmentsOpen, setSegmentsOpen] = useState(false);
  const [filterDropdownOpen, setFilterDropdownOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('users');
  const [mediaTotal, setMediaTotal] = useState(0);
  const dropdownRef = useRef(null);

  const handleAdminLogout = useCallback(() => {
    localStorage.removeItem(ADMIN_TOKEN_KEY);
    setAdminToken(null);
    setUsers([]);
    setActionNotice('');
  }, []);

  const handleAdminUnauthorized = useCallback(() => {
    handleAdminLogout();
    setAuthError('Admin session expired. Please sign in again.');
  }, [handleAdminLogout]);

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

  useEffect(() => {
    if (!actionNotice) return;
    const timer = setTimeout(() => setActionNotice(''), 4000);
    return () => clearTimeout(timer);
  }, [actionNotice]);

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setFilterDropdownOpen(false);
      }
    }
    function handleKeyDown(e) {
      if (e.key === 'Escape') {
        setFilterDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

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
      setDataError('');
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
        setDataError(data.msg || 'Failed to update role');
        return;
      }
      setActionNotice(`Updated "${user.name}" to ${nextRole} role.`);
      fetchUsers();
    } catch {
      setDataError('Failed to update role');
    }
  }

  async function handleDeleteUser(user) {
    if (!window.confirm(`Delete user "${user.name}" (${user.email})?`)) {
      return;
    }
    try {
      setDataError('');
      const res = await fetch(`${BACKEND_URL}/admin/users/${user.id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${adminToken}`,
        },
      });
      const data = await res.json();
      if (!res.ok) {
        setDataError(data.msg || 'Failed to delete user');
        return;
      }
      setActionNotice(`Deleted user "${user.name}".`);
      fetchUsers();
    } catch {
      setDataError('Failed to delete user');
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

  const segmentItems = [
    { id: 'google', label: 'Google OAuth', count: stats.googleUsers, icon: Globe },
    { id: 'local', label: 'Email Accounts', count: stats.localUsers, icon: Mail },
    { id: 'admin', label: 'Administrators', count: stats.adminUsers, icon: ShieldCheck },
  ];

  const allFilterItems = [
    { id: 'all', label: 'All Users', count: stats.totalUsers, icon: Users },
    ...segmentItems,
  ];

  const activeFilterMeta =
    allFilterItems.find((item) => item.id === filterTab) || allFilterItems[0];

  const pct = (val) =>
    stats.totalUsers > 0 ? `${Math.round((val / stats.totalUsers) * 100)}%` : '0%';

  if (!adminToken) {
    return (
      <div className={styles.loginGate}>
        <div className={styles.loginGridGlow} aria-hidden="true" />

        <form className={styles.loginCard} onSubmit={handleAdminLogin}>
          <div className={styles.loginBrandRow}>
            <img
              src="https://tamizhiv2.s3.eu-north-1.amazonaws.com/tamizhi2-0/FINAL-LOGO.webp"
              alt="Tamizhi"
              className={styles.loginLogo}
            />
            <div className={styles.vaultBadge}>
              <ShieldCheck size={13} />
              <span>Restricted CRM Vault</span>
            </div>
            <h1 className={styles.loginTitle}>Tamizhi Admin</h1>
            <p className={styles.loginTamilTag}>தமிழி நிர்வாக மையம்</p>
            <p className={styles.loginSub}>
              Sign in to manage the user directory and access analytics.
            </p>
          </div>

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
                className={styles.loginInput}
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
                className={styles.loginInput}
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

          <div className={styles.loginFooter}>
            <Link to="/" className={styles.backLink}>
              <ArrowLeft size={14} />
              <span>Return to Tamizhi Website</span>
            </Link>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className={styles.crmShell}>
      {/* Left Executive Sidebar — Refined Luxury Rail */}
      <aside className={styles.sidebar}>
        <div className={styles.sidebarGlow} aria-hidden="true" />

        <div className={styles.sidebarBrand}>
          <div className={styles.brandLogoWell}>
            <img
              src="https://tamizhiv2.s3.eu-north-1.amazonaws.com/tamizhi2-0/FINAL-LOGO.webp"
              alt="Tamizhi"
              className={styles.brandLogo}
            />
          </div>
          <div className={styles.brandMeta}>
            <div className={styles.sidebarBrandTitle}>Tamizhi CRM</div>
            <div className={styles.sidebarBrandSub}>தமிழி நிர்வாக மையம்</div>
          </div>
        </div>

        <div className={styles.navSectionLabel}>Directory</div>
        <nav className={styles.sidebarNav} aria-label="Directory navigation">
          {/* Primary single page: All Users */}
          <button
            type="button"
            className={`${styles.navItem} ${
              activeSection === 'users' && filterTab === 'all'
                ? styles.navItemActive
                : ''
            }`}
            onClick={() => {
              setActiveSection('users');
              setFilterTab('all');
            }}
          >
            <span className={styles.navItemLeft}>
              <span className={styles.navIconWell}>
                <Users size={15} />
              </span>
              <span>All Users</span>
            </span>
            <span className={styles.navCount}>{stats.totalUsers}</span>
          </button>

          {/* Other 3 segments neatly inside a collapsible dropdown */}
          <div className={styles.sidebarDropdownWrap}>
            <button
              type="button"
              className={`${styles.navItem} ${
                activeSection === 'users' && filterTab !== 'all'
                  ? styles.navItemActive
                  : ''
              }`}
              aria-expanded={segmentsOpen}
              onClick={() => setSegmentsOpen((prev) => !prev)}
            >
              <span className={styles.navItemLeft}>
                <span className={styles.navIconWell}>
                  <SlidersHorizontal size={15} />
                </span>
                <span>Segments</span>
              </span>
              <ChevronDown
                size={15}
                className={`${styles.chevron} ${
                  segmentsOpen ? styles.chevronOpen : ''
                }`}
              />
            </button>

            {segmentsOpen && (
              <div className={styles.sidebarSubMenu}>
                {segmentItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={`${styles.subNavItem} ${
                        activeSection === 'users' && filterTab === item.id
                          ? styles.subNavItemActive
                          : ''
                      }`}
                      onClick={() => {
                        setActiveSection('users');
                        setFilterTab(item.id);
                      }}
                    >
                      <span className={styles.navItemLeft}>
                        <Icon size={14} />
                        <span>{item.label}</span>
                      </span>
                      <span className={styles.subNavCount}>{item.count}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className={styles.navSectionLabel} style={{ marginTop: '20px' }}>
            Publishing
          </div>

          <button
            type="button"
            className={`${styles.navItem} ${
              activeSection === 'media' ? styles.navItemActive : ''
            }`}
            onClick={() => setActiveSection('media')}
          >
            <span className={styles.navItemLeft}>
              <span className={styles.navIconWell}>
                <Video size={15} />
              </span>
              <span>Content &amp; Videos</span>
            </span>
            {mediaTotal > 0 && (
              <span className={styles.navCount}>{mediaTotal}</span>
            )}
          </button>

          <div className={styles.navSectionLabel} style={{ marginTop: '20px' }}>
            Quick Links
          </div>

          <Link to="/podcast" className={styles.sidebarExtItem}>
            <span className={styles.navItemLeft}>
              <span className={styles.navIconWell}>
                <ExternalLink size={14} />
              </span>
              <span>View Podcast Hub</span>
            </span>
          </Link>
          <a
            href="https://www.youtube.com/@TamizhiBlog"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.sidebarExtItem}
          >
            <span className={styles.navItemLeft}>
              <span className={styles.navIconWell}>
                <Globe size={14} />
              </span>
              <span>@TamizhiBlog</span>
            </span>
          </a>
        </nav>

        <div className={styles.sidebarFooter}>
          <div className={styles.adminProfileCard}>
            <div className={styles.adminAvatar}>TA</div>
            <div className={styles.adminMeta}>
              <span className={styles.adminName}>Tamizhi Admin</span>
              <span className={styles.adminStatus}>
                <span className={styles.syncDot} aria-hidden="true" />
                {dataLoading ? 'Syncing DB...' : 'MongoDB Live'}
              </span>
            </div>
          </div>

          <div className={styles.sidebarActionRow}>
            <Link to="/" className={styles.sidebarMiniBtn}>
              <ArrowLeft size={14} />
              <span>Site</span>
            </Link>
            <button
              type="button"
              className={`${styles.sidebarMiniBtn} ${styles.sidebarMiniLogout}`}
              onClick={handleAdminLogout}
            >
              <LogOut size={14} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Clean Ivory Workspace */}
      <main className={styles.mainArea}>
        <div className={styles.mainInner}>
          {activeSection === 'media' ? (
            <MediaManager
              backendUrl={BACKEND_URL}
              adminToken={adminToken}
              onUnauthorized={handleAdminUnauthorized}
              onStatsChange={setMediaTotal}
            />
          ) : (
            <>
          <header className={styles.topHeader}>
            <div>
              <div className={styles.headerKicker}>
                <span className={styles.kickerDot} aria-hidden="true" />
                <span>Tamizhi Admin Console</span>
              </div>
              <h1 className={styles.crmTitle}>{activeFilterMeta.label}</h1>
              <p className={styles.crmSubtitle}>
                Live user directory, authentication insights &amp; role management
              </p>
            </div>

            <div className={styles.headerActions}>
              <span className={styles.countPill}>
                {filteredUsers.length} of {stats.totalUsers} users
              </span>
              <button
                type="button"
                className={styles.refreshBtn}
                onClick={fetchUsers}
                disabled={dataLoading}
              >
                <RefreshCw
                  size={14}
                  className={dataLoading ? styles.spinning : ''}
                />
                <span>{dataLoading ? 'Syncing...' : 'Refresh'}</span>
              </button>
            </div>
          </header>

          {/* 5 Tactile Premium KPI Cards */}
          <section className={styles.statsGrid} aria-label="CRM Statistics">
            <div className={`${styles.statCard} ${styles.accentGold}`}>
              <div className={styles.statTop}>
                <span className={styles.statLabel}>Total Users</span>
                <span className={styles.statIconBadge}>
                  <Users size={17} />
                </span>
              </div>
              <div className={styles.statValue}>{stats.totalUsers}</div>
              <div className={styles.statMeta}>Registered accounts</div>
            </div>

            <div className={`${styles.statCard} ${styles.accentSlate}`}>
              <div className={styles.statTop}>
                <span className={styles.statLabel}>Google OAuth</span>
                <span className={`${styles.statIconBadge} ${styles.iconSlate}`}>
                  <Globe size={17} />
                </span>
              </div>
              <div className={styles.statValue}>{stats.googleUsers}</div>
              <div className={styles.statMeta}>
                {pct(stats.googleUsers)} of directory
              </div>
            </div>

            <div className={`${styles.statCard} ${styles.accentBronze}`}>
              <div className={styles.statTop}>
                <span className={styles.statLabel}>Email Users</span>
                <span className={`${styles.statIconBadge} ${styles.iconBronze}`}>
                  <Mail size={17} />
                </span>
              </div>
              <div className={styles.statValue}>{stats.localUsers}</div>
              <div className={styles.statMeta}>
                {pct(stats.localUsers)} of directory
              </div>
            </div>

            <div className={`${styles.statCard} ${styles.accentLeaf}`}>
              <div className={styles.statTop}>
                <span className={styles.statLabel}>Total Logins</span>
                <span className={`${styles.statIconBadge} ${styles.iconLeaf}`}>
                  <Activity size={17} />
                </span>
              </div>
              <div className={styles.statValue}>{stats.totalLogins}</div>
              <div className={styles.statMeta}>Cumulative sign-ins</div>
            </div>

            <div className={`${styles.statCard} ${styles.accentTerracotta}`}>
              <div className={styles.statTop}>
                <span className={styles.statLabel}>Active Today</span>
                <span className={`${styles.statIconBadge} ${styles.iconTerracotta}`}>
                  <Clock size={17} />
                </span>
              </div>
              <div className={styles.statValue}>{stats.activeToday}</div>
              <div className={styles.statMeta}>Signed in today</div>
            </div>
          </section>

          {dataError && <div className={styles.lightErrorBox}>{dataError}</div>}
          {actionNotice && <div className={styles.noticeBox}>{actionNotice}</div>}

          {/* Toolbar: Search + Custom Dropdown Filter */}
          <div className={styles.toolbar}>
            <div className={styles.searchBox}>
              <Search size={16} className={styles.searchIcon} />
              <input
                type="text"
                className={styles.searchInput}
                placeholder="Search by name, email, or phone..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button
                  type="button"
                  className={styles.clearBtn}
                  aria-label="Clear search"
                  onClick={() => setSearchQuery('')}
                >
                  <X size={15} />
                </button>
              )}
            </div>

            {/* Custom Filter Dropdown */}
            <div className={styles.dropdownWrap} ref={dropdownRef}>
              <button
                type="button"
                className={`${styles.dropdownTrigger} ${
                  filterDropdownOpen ? styles.dropdownTriggerOpen : ''
                }`}
                aria-haspopup="listbox"
                aria-expanded={filterDropdownOpen}
                onClick={() => setFilterDropdownOpen((prev) => !prev)}
              >
                <SlidersHorizontal size={15} />
                <span className={styles.dropdownPrefix}>View:</span>
                <span>{activeFilterMeta.label}</span>
                <ChevronDown
                  size={15}
                  className={`${styles.chevron} ${
                    filterDropdownOpen ? styles.chevronOpen : ''
                  }`}
                />
              </button>

              {filterDropdownOpen && (
                <div className={styles.dropdownMenu} role="listbox">
                  <button
                    type="button"
                    role="option"
                    aria-selected={filterTab === 'all'}
                    className={`${styles.dropdownOption} ${
                      filterTab === 'all' ? styles.dropdownOptionActive : ''
                    }`}
                    onClick={() => {
                      setFilterTab('all');
                      setFilterDropdownOpen(false);
                    }}
                  >
                    <span className={styles.dropdownOptionLeft}>
                      <Users size={15} />
                      <span>All Users</span>
                    </span>
                    <span className={styles.dropdownOptionRight}>
                      <span className={styles.dropdownCount}>{stats.totalUsers}</span>
                      {filterTab === 'all' && <Check size={14} />}
                    </span>
                  </button>

                  <div className={styles.dropdownDivider} />

                  {segmentItems.map((item) => {
                    const Icon = item.icon;
                    const isSelected = filterTab === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        className={`${styles.dropdownOption} ${
                          isSelected ? styles.dropdownOptionActive : ''
                        }`}
                        onClick={() => {
                          setFilterTab(item.id);
                          setFilterDropdownOpen(false);
                        }}
                      >
                        <span className={styles.dropdownOptionLeft}>
                          <Icon size={15} />
                          <span>{item.label}</span>
                        </span>
                        <span className={styles.dropdownOptionRight}>
                          <span className={styles.dropdownCount}>{item.count}</span>
                          {isSelected && <Check size={14} />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Executive Data Table */}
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
                        {dataLoading
                          ? 'Syncing user directory from MongoDB...'
                          : 'No matching users found.'}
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
                        <td className={styles.emailCell}>{user.email}</td>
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
                                : styles.badgeUser
                            }`}
                          >
                            {user.role}
                          </span>
                        </td>
                        <td>
                          <span className={styles.loginCountPill}>
                            {user.loginCount ?? 1}
                          </span>
                        </td>
                        <td className={styles.dateCell}>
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
                                {user.role === 'admin'
                                  ? 'Make User'
                                  : 'Make Admin'}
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
            </>
          )}
        </div>
      </main>
    </div>
  );
}

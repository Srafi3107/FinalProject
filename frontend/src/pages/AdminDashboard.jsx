import React, { useState, useEffect } from 'react';
import { mockUsers, mockListings, mockReports } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import { adminService } from '../services/adminService';
import UsersTable from '../components/admin/UsersTable';
import ListingApprovalTable from '../components/admin/ListingApprovalTable';
import ReportsTable from '../components/admin/ReportsTable';
import ProfilePhotoPicker from '../components/common/ProfilePhotoPicker';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const { user, updateAvatar } = useAuth();
  const [activeTab, setActiveTab] = useState('users');
  const [users, setUsers] = useState(mockUsers);
  const [listings, setListings] = useState(mockListings);
  const [reports, setReports] = useState(mockReports);
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  useEffect(() => {
    let isMounted = true;
    const fetchAdminData = async () => {
      try {
        const [usersRes, listingsRes, reportsRes] = await Promise.all([
          adminService.getUsers(),
          adminService.getListings(),
          adminService.getReports()
        ]);
        if (isMounted) {
          if (usersRes.users?.length > 0) setUsers(usersRes.users);
          if (listingsRes.listings?.length > 0) setListings(listingsRes.listings);
          if (reportsRes.reports?.length > 0) setReports(reportsRes.reports);
        }
      } catch (e) {
        // Fallback already populated
      }
    };

    fetchAdminData();
    return () => { isMounted = false; };
  }, []);

  const handleToggleVerify = (userId) => {
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id === userId) {
          const newState = !u.isVerified;
          showToast(`Updated verification for ${u.name}.`);
          return { ...u, isVerified: newState };
        }
        return u;
      })
    );
  };

  const handleToggleBlock = async (userId) => {
    const target = users.find(u => u.id === userId);
    const nextBlock = !(target?.is_blocked || target?.status === 'blocked');
    await adminService.setUserBlockStatus(userId, nextBlock);

    setUsers((prev) =>
      prev.map((u) => {
        if (u.id === userId) {
          showToast(`${u.name} has been ${nextBlock ? 'blocked' : 'unblocked'}.`);
          return { ...u, is_blocked: nextBlock, status: nextBlock ? 'blocked' : 'active' };
        }
        return u;
      })
    );
  };

  const handleToggleApproval = async (listingId) => {
    const target = listings.find(l => l.id === listingId);
    const nextApproved = !target?.is_approved;
    await adminService.setListingApproval(listingId, nextApproved);

    setListings((prev) =>
      prev.map((l) => {
        if (l.id === listingId) {
          showToast(`Listing #${listingId} ${nextApproved ? 'approved' : 'marked pending'}.`);
          return { ...l, is_approved: nextApproved, isApproved: nextApproved };
        }
        return l;
      })
    );
  };

  const handleResolveReport = async (reportId) => {
    await adminService.updateReportStatus(reportId, 'resolved');
    setReports((prev) =>
      prev.map((r) => {
        if (r.id === reportId) {
          showToast(`Report #${reportId} resolved.`);
          return { ...r, status: 'resolved' };
        }
        return r;
      })
    );
  };

  const handleDismissReport = async (reportId) => {
    await adminService.updateReportStatus(reportId, 'dismissed');
    setReports((prev) =>
      prev.map((r) => {
        if (r.id === reportId) {
          showToast(`Report #${reportId} dismissed.`);
          return { ...r, status: 'dismissed' };
        }
        return r;
      })
    );
  };

  const pendingListingsCount = listings.filter((l) => !l.is_approved && !l.isApproved).length;
  const pendingReportsCount = reports.filter((r) => r.status === 'pending').length;

  return (
    <div className="admin-page">
      {toastMessage && (
        <div className="admin-floating-toast">
          <span>{toastMessage}</span>
        </div>
      )}

      <div className="container">
        <div className="admin-top-header">
          <div>
            <h1>Admin Panel</h1>
            <p className="text-muted">Manage users, approve listings, and review reports.</p>
          </div>

          <div className="admin-stats-grid">
            <div className="admin-stat-card">
              <span className="stat-label">Users</span>
              <span className="stat-number">{users.length}</span>
            </div>
            <div className="admin-stat-card">
              <span className="stat-label">Listings</span>
              <span className="stat-number">{listings.length}</span>
            </div>
            <div className="admin-stat-card">
              <span className="stat-label">Pending Approval</span>
              <span className="stat-number">{pendingListingsCount}</span>
            </div>
            <div className="admin-stat-card">
              <span className="stat-label">Open Reports</span>
              <span className="stat-number">{pendingReportsCount}</span>
            </div>
          </div>
        </div>

        <div className="admin-layout">
          <aside className="admin-sidebar">
            <div className="admin-sidebar-menu">
              <button
                type="button"
                className={`admin-nav-btn ${activeTab === 'users' ? 'active' : ''}`}
                onClick={() => setActiveTab('users')}
              >
                <span className="nav-label">Users</span>
                <span className="admin-badge-sub">{users.length}</span>
              </button>

              <button
                type="button"
                className={`admin-nav-btn ${activeTab === 'listings' ? 'active' : ''}`}
                onClick={() => setActiveTab('listings')}
              >
                <span className="nav-label">Listings</span>
                <span className="admin-badge-sub">{listings.length}</span>
              </button>

              <button
                type="button"
                className={`admin-nav-btn ${activeTab === 'reports' ? 'active' : ''}`}
                onClick={() => setActiveTab('reports')}
              >
                <span className="nav-label">Reports</span>
                {pendingReportsCount > 0 && (
                  <span className="admin-badge-danger">{pendingReportsCount}</span>
                )}
              </button>

              <button
                type="button"
                className={`admin-nav-btn ${activeTab === 'profile' ? 'active' : ''}`}
                onClick={() => setActiveTab('profile')}
              >
                <span className="nav-label">My Profile</span>
              </button>
            </div>
          </aside>

          <main className="admin-content-main">
            {activeTab === 'users' && (
              <UsersTable
                users={users}
                onToggleVerify={handleToggleVerify}
                onToggleBlock={handleToggleBlock}
              />
            )}

            {activeTab === 'listings' && (
              <ListingApprovalTable
                listings={listings}
                onToggleApproval={handleToggleApproval}
              />
            )}

            {activeTab === 'reports' && (
              <ReportsTable
                reports={reports}
                onResolveReport={handleResolveReport}
                onDismissReport={handleDismissReport}
              />
            )}

            {activeTab === 'profile' && (
              <div className="card" style={{ padding: '1.5rem' }}>
                <h2 style={{ marginBottom: '1rem' }}>Admin Profile</h2>
                <ProfilePhotoPicker
                  name={user?.name || 'Admin'}
                  currentAvatar={user?.avatar || ''}
                  onChangeAvatar={updateAvatar}
                />
                <div style={{ marginTop: '1rem', fontSize: '0.9rem', color: 'var(--text-body)' }}>
                  <div><strong>Name:</strong> {user?.name || 'System Administrator'}</div>
                  <div><strong>Email:</strong> {user?.email || 'admin@homematch.bd'}</div>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

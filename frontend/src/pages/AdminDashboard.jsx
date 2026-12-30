import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { adminService } from '../services/adminService';
import UsersTable from '../components/admin/UsersTable';
import ListingApprovalTable from '../components/admin/ListingApprovalTable';
import ReportsTable from '../components/admin/ReportsTable';
import ProfilePhotoPicker from '../components/common/ProfilePhotoPicker';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const { user, updateAvatar } = useAuth();
  const { showSuccess, showError } = useToast();

  const [activeTab, setActiveTab] = useState('users');
  const [users, setUsers] = useState([]);
  const [listings, setListings] = useState([]);
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAdminData = useCallback(async () => {
    setLoading(true);
    try {
      const [usersRes, listingsRes, reportsRes] = await Promise.all([
        adminService.getUsers(),
        adminService.getListings(),
        adminService.getReports()
      ]);
      setUsers(usersRes.users || []);
      setListings(listingsRes.listings || []);
      setReports(reportsRes.reports || []);
    } catch (err) {
      showError(err.response?.data?.message || 'Failed to load admin data.');
    } finally {
      setLoading(false);
    }
  }, [showError]);

  useEffect(() => {
    fetchAdminData();
  }, [fetchAdminData]);

  const handleToggleVerify = async (userId) => {
    const target = users.find((u) => u.id === userId);
    if (!target) return;
    const nextVerified = !target.isVerified;
    try {
      await adminService.setUserVerificationStatus(userId, nextVerified);
      setUsers((prev) =>
        prev.map((u) =>
          u.id === userId ? { ...u, isVerified: nextVerified, is_verified: nextVerified } : u
        )
      );
      showSuccess(`${target.name} ${nextVerified ? 'verified' : 'verification revoked'}.`);
    } catch (err) {
      showError(err.response?.data?.message || 'Could not update verification status.');
    }
  };

  const handleToggleBlock = async (userId) => {
    const target = users.find((u) => u.id === userId);
    if (!target) return;
    const nextBlock = !(target.is_blocked || target.status === 'blocked');
    try {
      await adminService.setUserBlockStatus(userId, nextBlock);
      setUsers((prev) =>
        prev.map((u) =>
          u.id === userId
            ? { ...u, is_blocked: nextBlock, isBlocked: nextBlock, status: nextBlock ? 'blocked' : 'active' }
            : u
        )
      );
      showSuccess(`${target.name} has been ${nextBlock ? 'blocked' : 'unblocked'}.`);
    } catch (err) {
      showError(err.response?.data?.message || 'Could not update user status.');
    }
  };

  const handleToggleApproval = async (listingId) => {
    const target = listings.find((l) => l.id === listingId);
    if (!target) return;
    const nextApproved = !(target.is_approved ?? target.isApproved);
    try {
      await adminService.setListingApproval(listingId, nextApproved);
      setListings((prev) =>
        prev.map((l) =>
          l.id === listingId ? { ...l, is_approved: nextApproved, isApproved: nextApproved } : l
        )
      );
      showSuccess(`Listing #${listingId} ${nextApproved ? 'approved' : 'unapproved'}.`);
    } catch (err) {
      showError(err.response?.data?.message || 'Could not update listing approval.');
    }
  };

  const handleRemoveListing = async (listingId) => {
    if (!window.confirm('Are you sure you want to permanently remove this listing?')) return;
    try {
      await adminService.deleteListing(listingId);
      setListings((prev) => prev.filter((l) => l.id !== listingId));
      showSuccess(`Listing #${listingId} removed.`);
    } catch (err) {
      showError(err.response?.data?.message || 'Could not remove listing.');
    }
  };

  const handleUpdateReportStatus = async (reportId, status) => {
    try {
      await adminService.updateReportStatus(reportId, status);
      setReports((prev) =>
        prev.map((r) => (r.id === reportId ? { ...r, status } : r))
      );
      showSuccess(`Report #${reportId} marked as ${status}.`);
    } catch (err) {
      showError(err.response?.data?.message || 'Could not update report status.');
    }
  };

  const pendingListingsCount = listings.filter((l) => !l.is_approved && !l.isApproved).length;
  const pendingReportsCount = reports.filter((r) => r.status === 'pending').length;

  return (
    <div className="admin-page">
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
            {loading ? (
              <div style={{ textAlign: 'center', padding: '3rem 0' }}>
                <div className="spinner" style={{ margin: '0 auto 0.75rem' }}></div>
                <p className="text-muted">Loading admin data...</p>
              </div>
            ) : (
              <>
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
                    onRemoveListing={handleRemoveListing}
                  />
                )}

                {activeTab === 'reports' && (
                  <ReportsTable
                    reports={reports}
                    onUpdateReportStatus={handleUpdateReportStatus}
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
                      <div><strong>Name:</strong> {user?.name}</div>
                      <div><strong>Email:</strong> {user?.email}</div>
                    </div>
                  </div>
                )}
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

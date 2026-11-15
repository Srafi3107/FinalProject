import React, { useState, useEffect } from 'react';
import { mockUsers, mockListings, mockReports } from '../data/mockData';
import { adminService } from '../services/adminService';
import UsersTable from '../components/admin/UsersTable';
import ListingApprovalTable from '../components/admin/ListingApprovalTable';
import ReportsTable from '../components/admin/ReportsTable';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('users'); // 'users', 'listings', 'reports'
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
        // Fallback already kept
      }
    };

    fetchAdminData();
    return () => { isMounted = false; };
  }, []);

  // Toggle user verification
  const handleToggleVerify = (userId) => {
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id === userId) {
          const newState = !u.isVerified;
          showToast(`User ${u.name} verification status updated.`);
          return { ...u, isVerified: newState };
        }
        return u;
      })
    );
  };

  // Toggle user block
  const handleToggleBlock = async (userId) => {
    const target = users.find(u => u.id === userId);
    const nextBlock = !(target?.is_blocked || target?.status === 'blocked');
    await adminService.setUserBlockStatus(userId, nextBlock);

    setUsers((prev) =>
      prev.map((u) => {
        if (u.id === userId) {
          showToast(`User ${u.name} has been ${nextBlock ? 'Suspended/Blocked' : 'Unblocked'}.`);
          return { ...u, is_blocked: nextBlock, status: nextBlock ? 'blocked' : 'active' };
        }
        return u;
      })
    );
  };

  // Toggle listing approval
  const handleToggleApproval = async (listingId) => {
    const target = listings.find(l => l.id === listingId);
    const nextApproved = !target?.is_approved;
    await adminService.setListingApproval(listingId, nextApproved);

    setListings((prev) =>
      prev.map((l) => {
        if (l.id === listingId) {
          showToast(`Listing #${listingId} ${nextApproved ? 'Approved for public search' : 'Rejected/Pending'}.`);
          return { ...l, is_approved: nextApproved, isApproved: nextApproved };
        }
        return l;
      })
    );
  };

  // Resolve moderation report
  const handleResolveReport = async (reportId) => {
    await adminService.updateReportStatus(reportId, 'resolved');
    setReports((prev) =>
      prev.map((r) => {
        if (r.id === reportId) {
          showToast(`Report #${reportId} has been resolved.`);
          return { ...r, status: 'resolved' };
        }
        return r;
      })
    );
  };

  // Dismiss moderation report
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
      {/* Toast Alert */}
      {toastMessage && (
        <div className="admin-floating-toast">
          <span>✓ {toastMessage}</span>
        </div>
      )}

      {/* Top Banner */}
      <section className="admin-banner">
        <div className="container admin-banner-container">
          <div className="admin-header-meta">
            <span className="badge badge-warning">System Administration</span>
            <h1 className="admin-title">HomeMatch Admin Portal</h1>
            <p className="admin-subtitle">
              Dhaka property moderation, tenant &amp; owner NID/student ID verifications, and user trust governance.
            </p>
          </div>

          <div className="admin-stats-summary">
            <div className="admin-metric-card">
              <span className="metric-num">{users.length}</span>
              <span className="metric-caption">Total Users</span>
            </div>
            <div className="admin-metric-card">
              <span className="metric-num text-primary">{listings.length}</span>
              <span className="metric-caption">Properties</span>
            </div>
            <div className="admin-metric-card">
              <span className="metric-num text-warning">{pendingListingsCount}</span>
              <span className="metric-caption">Pending Approvals</span>
            </div>
            <div className="admin-metric-card">
              <span className="metric-num text-danger">{pendingReportsCount}</span>
              <span className="metric-caption">Active Reports</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Admin Content */}
      <div className="container admin-layout">
        {/* Nav Tabs */}
        <div className="admin-nav-bar card">
          <button
            type="button"
            className={`admin-nav-tab ${activeTab === 'users' ? 'active' : ''}`}
            onClick={() => setActiveTab('users')}
          >
            👥 User Management ({users.length})
          </button>

          <button
            type="button"
            className={`admin-nav-tab ${activeTab === 'listings' ? 'active' : ''}`}
            onClick={() => setActiveTab('listings')}
          >
            🏠 Listing Approvals ({listings.length})
            {pendingListingsCount > 0 && (
              <span className="tab-pending-badge">{pendingListingsCount}</span>
            )}
          </button>

          <button
            type="button"
            className={`admin-nav-tab ${activeTab === 'reports' ? 'active' : ''}`}
            onClick={() => setActiveTab('reports')}
          >
            🚩 Moderation Reports ({reports.length})
            {pendingReportsCount > 0 && (
              <span className="tab-pending-badge danger">{pendingReportsCount}</span>
            )}
          </button>
        </div>

        {/* Dynamic Views */}
        <div className="admin-view-body">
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
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

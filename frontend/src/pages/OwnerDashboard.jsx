import React, { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import listingService from '../services/listingService';
import requestService from '../services/requestService';
import MyListingsTable from '../components/owner/MyListingsTable';
import AddListingForm from '../components/owner/AddListingForm';
import EditListingModal from '../components/owner/EditListingModal';
import RequestsList from '../components/owner/RequestsList';
import ProfilePhotoPicker from '../components/common/ProfilePhotoPicker';
import './OwnerDashboard.css';

const OwnerDashboard = () => {
  const { user, updateAvatar } = useAuth();
  const { showSuccess, showError } = useToast();

  const [activeTab, setActiveTab] = useState('listings');
  const [ownerListings, setOwnerListings] = useState([]);
  const [loadingListings, setLoadingListings] = useState(true);
  const [requests, setRequests] = useState([]);
  const [editingListing, setEditingListing] = useState(null);

  const fetchOwnerData = useCallback(async () => {
    setLoadingListings(true);
    try {
      const [listingsRes, requestsRes] = await Promise.all([
        listingService.getMyListings(),
        requestService.getOwnerRequests()
      ]);
      setOwnerListings(listingsRes.listings || []);
      setRequests(requestsRes.requests || []);
    } catch (err) {
      showError(err.response?.data?.message || 'Failed to load owner dashboard data.');
    } finally {
      setLoadingListings(false);
    }
  }, [showError]);

  useEffect(() => {
    fetchOwnerData();
  }, [fetchOwnerData, user?.id]);

  const handleAddListing = (newListing) => {
    setOwnerListings((prev) => [newListing, ...prev]);
    setActiveTab('listings');
    showSuccess(`"${newListing.title}" published!`);
  };

  const handleSaveEdit = (updatedListing) => {
    setOwnerListings((prev) =>
      prev.map((l) => (l.id === updatedListing.id ? updatedListing : l))
    );
    showSuccess(`Listing #${updatedListing.id} updated.`);
  };

  const handleDeleteListing = async (listingId) => {
    if (!window.confirm('Are you sure you want to delete this listing?')) return;
    try {
      await listingService.deleteListing(listingId);
      setOwnerListings((prev) => prev.filter((l) => l.id !== listingId));
      showSuccess(`Listing #${listingId} removed.`);
    } catch (err) {
      showError(err.response?.data?.message || 'Could not delete listing.');
    }
  };

  const handleToggleRented = async (listingId) => {
    const target = ownerListings.find((l) => l.id === listingId);
    if (!target) return;
    const nextStatus = target.isAvailable ? 'rented' : 'available';
    try {
      await listingService.toggleStatus(listingId, nextStatus);
      setOwnerListings((prev) =>
        prev.map((l) =>
          l.id === listingId
            ? { ...l, isAvailable: nextStatus === 'available', status: nextStatus }
            : l
        )
      );
      showSuccess(`Listing #${listingId} marked as ${nextStatus === 'available' ? 'Available' : 'Rented Out'}.`);
    } catch (err) {
      showError(err.response?.data?.message || 'Could not update listing status.');
    }
  };

  const handleUpdateRequestStatus = async (requestId, newStatus) => {
    try {
      const res = await requestService.updateStatus(requestId, newStatus);
      if (res.success) {
        setRequests((prev) =>
          prev.map((r) => (r.id === requestId ? { ...r, status: newStatus } : r))
        );
        showSuccess(`Request #${requestId} marked as ${newStatus}.`);
      }
    } catch (err) {
      showError(err.response?.data?.message || 'Could not update request status.');
    }
  };

  const totalListings = ownerListings.length;
  const availableCount = ownerListings.filter((l) => l.isAvailable).length;
  const pendingVisits = requests.filter((r) => r.type === 'visit' && r.status === 'pending').length;
  const pendingRents = requests.filter((r) => r.type === 'rent' && r.status === 'pending').length;

  return (
    <div className="owner-dashboard-page">
      <div className="container">
        <div className="owner-top-header">
          <div>
            <h1>Owner Portal — {user?.name || 'Owner'}</h1>
            <p className="text-muted">Manage your property listings and respond to tenant inquiries.</p>
          </div>

          <div className="owner-stats-row">
            <div className="owner-stat-card">
              <span className="stat-lbl">Listings</span>
              <span className="stat-num">{totalListings}</span>
            </div>
            <div className="owner-stat-card">
              <span className="stat-lbl">Available</span>
              <span className="stat-num text-success">{availableCount}</span>
            </div>
            <div className="owner-stat-card">
              <span className="stat-lbl">Visits Pending</span>
              <span className="stat-num text-warning">{pendingVisits}</span>
            </div>
            <div className="owner-stat-card">
              <span className="stat-lbl">Rent Requests</span>
              <span className="stat-num text-primary">{pendingRents}</span>
            </div>
          </div>
        </div>

        <div className="owner-layout">
          <aside className="owner-sidebar">
            <div className="owner-sidebar-menu">
              <button
                type="button"
                className={`owner-nav-btn ${activeTab === 'listings' ? 'active' : ''}`}
                onClick={() => setActiveTab('listings')}
              >
                <span className="nav-label">My Listings</span>
                <span className="nav-count">{totalListings}</span>
              </button>

              <button
                type="button"
                className={`owner-nav-btn ${activeTab === 'add' ? 'active' : ''}`}
                onClick={() => setActiveTab('add')}
              >
                <span className="nav-label">Add Listing</span>
              </button>

              <button
                type="button"
                className={`owner-nav-btn ${activeTab === 'requests' ? 'active' : ''}`}
                onClick={() => setActiveTab('requests')}
              >
                <span className="nav-label">Tenant Requests</span>
                {(pendingVisits + pendingRents) > 0 && (
                  <span className="nav-pending-badge">{pendingVisits + pendingRents}</span>
                )}
              </button>

              <button
                type="button"
                className={`owner-nav-btn ${activeTab === 'profile' ? 'active' : ''}`}
                onClick={() => setActiveTab('profile')}
              >
                <span className="nav-label">Owner Profile</span>
              </button>
            </div>
          </aside>

          <main className="owner-main-content">
            {activeTab === 'listings' && (
              loadingListings ? (
                <div style={{ textAlign: 'center', padding: '3rem 0' }}>
                  <div className="spinner" style={{ margin: '0 auto 0.75rem' }}></div>
                  <p className="text-muted">Loading listings...</p>
                </div>
              ) : (
                <MyListingsTable
                  listings={ownerListings}
                  onEditListing={(listing) => setEditingListing(listing)}
                  onDeleteListing={handleDeleteListing}
                  onToggleRented={handleToggleRented}
                  onAddNewClick={() => setActiveTab('add')}
                />
              )
            )}

            {activeTab === 'add' && (
              <AddListingForm
                onAddListing={handleAddListing}
                onCancel={() => setActiveTab('listings')}
              />
            )}

            {activeTab === 'requests' && (
              <RequestsList
                requests={requests}
                onUpdateStatus={handleUpdateRequestStatus}
              />
            )}

            {activeTab === 'profile' && (
              <div className="card dashboard-card">
                <div className="card-header-row">
                  <h2 className="card-title">Owner Profile</h2>
                  {user?.is_verified ? (
                    <span className="badge badge-success">Verified</span>
                  ) : (
                    <span className="badge badge-warning">Unverified</span>
                  )}
                </div>

                <div className="profile-view-stack">
                  <div style={{ marginBottom: '1.25rem' }}>
                    <ProfilePhotoPicker
                      name={user?.name || 'Owner'}
                      currentAvatar={user?.avatar || ''}
                      onChangeAvatar={updateAvatar}
                    />
                  </div>
                  <div className="profile-avatar-row">
                    <div className="profile-info-header">
                      <h3>{user?.name}</h3>
                      <div className="profile-contacts">
                        <span>Email: {user?.email}</span>
                        <span>Phone: {user?.phone}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>

      {editingListing && (
        <EditListingModal
          listing={editingListing}
          onSave={handleSaveEdit}
          onClose={() => setEditingListing(null)}
        />
      )}
    </div>
  );
};

export default OwnerDashboard;

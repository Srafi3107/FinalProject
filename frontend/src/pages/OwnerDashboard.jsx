import React, { useState, useEffect, useCallback } from 'react';
import { mockRequests, defaultOwnerProfile } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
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
  const [activeTab, setActiveTab] = useState('listings');
  const [ownerListings, setOwnerListings] = useState([]);
  const [loadingListings, setLoadingListings] = useState(true);
  const [requests, setRequests] = useState(mockRequests);
  const [editingListing, setEditingListing] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const fetchOwnerData = useCallback(async () => {
    setLoadingListings(true);
    const [listingsRes, requestsRes] = await Promise.all([
      listingService.getMyListings(),
      requestService.getOwnerRequests()
    ]);
    setOwnerListings(listingsRes.listings);
    if (requestsRes?.requests) {
      setRequests(requestsRes.requests);
    }
    setLoadingListings(false);
  }, []);

  useEffect(() => {
    fetchOwnerData();
  }, [fetchOwnerData]);

  const handleAddListing = (newListing) => {
    setOwnerListings((prev) => [newListing, ...prev]);
    setActiveTab('listings');
    showToast(`"${newListing.title}" added.`);
  };

  const handleSaveEdit = (updatedListing) => {
    setOwnerListings((prev) =>
      prev.map((l) => (l.id === updatedListing.id ? updatedListing : l))
    );
    showToast(`Listing #${updatedListing.id} updated.`);
  };

  const handleDeleteListing = async (listingId) => {
    if (window.confirm('Are you sure you want to delete this listing?')) {
      try {
        await listingService.deleteListing(listingId);
      } catch (err) {
        console.warn('[OwnerDashboard] Delete API call error or offline:', err.message);
      }
      setOwnerListings((prev) => prev.filter((l) => l.id !== listingId));
      showToast(`Listing #${listingId} removed.`);
    }
  };

  const handleToggleRented = async (listingId) => {
    const target = ownerListings.find(l => l.id === listingId);
    const nextStatus = target?.isAvailable ? 'rented' : 'available';

    try {
      await listingService.toggleStatus(listingId, nextStatus);
    } catch (err) {
      console.warn('[OwnerDashboard] Toggle status API error or offline:', err.message);
    }

    setOwnerListings((prev) =>
      prev.map((l) => {
        if (l.id === listingId) {
          const nextState = !l.isAvailable;
          showToast(
            `Listing #${listingId} marked as ${nextState ? 'Available' : 'Rented Out'}.`
          );
          return { ...l, isAvailable: nextState, status: nextStatus };
        }
        return l;
      })
    );
  };

  const handleUpdateRequestStatus = async (requestId, newStatus) => {
    await requestService.updateStatus(requestId, newStatus);
    setRequests((prev) =>
      prev.map((r) => (r.id === requestId ? { ...r, status: newStatus } : r))
    );
  };

  const totalListings = ownerListings.length;
  const availableCount = ownerListings.filter((l) => l.isAvailable).length;
  const pendingVisits = requests.filter((r) => r.type === 'visit' && r.status === 'pending').length;
  const pendingRents = requests.filter((r) => r.type === 'rent' && r.status === 'pending').length;

  return (
    <div className="owner-dashboard-page">
      {toastMessage && (
        <div className="owner-floating-toast">
          <span>{toastMessage}</span>
        </div>
      )}

      <div className="container">
        <div className="owner-top-header">
          <div>
            <h1>Owner Portal — {defaultOwnerProfile.name}</h1>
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
                  <span className="badge badge-success">NID Verified</span>
                </div>

                <div className="profile-view-stack">
                  <div style={{ marginBottom: '1.25rem' }}>
                    <ProfilePhotoPicker
                      name={user?.name || defaultOwnerProfile.name}
                      currentAvatar={user?.avatar || ''}
                      onChangeAvatar={updateAvatar}
                    />
                  </div>
                  <div className="profile-avatar-row">
                    <div className="profile-info-header">
                      <h3>{user?.name || defaultOwnerProfile.name}</h3>
                      <p className="text-muted">Member since {defaultOwnerProfile.memberSince}</p>
                      <div className="profile-contacts">
                        <span>Email: {user?.email || defaultOwnerProfile.email}</span>
                        <span>Phone: {user?.phone || defaultOwnerProfile.phone}</span>
                        <span>Dhaka, Bangladesh</span>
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

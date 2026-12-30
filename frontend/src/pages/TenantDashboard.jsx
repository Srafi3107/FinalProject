import React, { useState, useEffect, useCallback } from 'react';
import { tenantService } from '../services/tenantService';
import requestService from '../services/requestService';
import { roommateService } from '../services/roommateService';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import TenantProfileView from '../components/dashboard/TenantProfileView';
import HousingPreferencesForm from '../components/dashboard/HousingPreferencesForm';
import LifestyleHabitsForm from '../components/dashboard/LifestyleHabitsForm';
import RecommendedHouses from '../components/dashboard/RecommendedHouses';
import TenantRequestsList from '../components/dashboard/TenantRequestsList';
import './TenantDashboard.css';

const TenantDashboard = () => {
  const { user, refreshUser } = useAuth();
  const { showSuccess, showError } = useToast();

  const [activeTab, setActiveTab] = useState('overview');
  const [profile, setProfile] = useState(null);
  const [requests, setRequests] = useState([]);
  const [roommateRequests, setRoommateRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchDashboardData = useCallback(async () => {
    setLoading(true);
    try {
      const [profileRes, requestsRes, rmReqRes] = await Promise.all([
        tenantService.getProfile(),
        requestService.getMyRequests(),
        roommateService.getMyRequests()
      ]);

      setProfile(profileRes?.profile || null);
      setRequests(requestsRes?.requests || []);
      setRoommateRequests(rmReqRes?.requests || []);
    } catch (err) {
      showError(err.response?.data?.message || 'Failed to load dashboard data.');
    } finally {
      setLoading(false);
    }
  }, [showError]);

  useEffect(() => {
    fetchDashboardData();
  }, [fetchDashboardData, user?.id]);

  const handleUpdatePersonal = async (personalData) => {
    const res = await tenantService.updatePersonal(personalData);
    if (res?.profile) {
      setProfile(res.profile);
      refreshUser({ name: res.profile.name, phone: res.profile.phone });
      showSuccess('Personal details saved.');
    }
  };

  const handleUpdateHousing = async (newHousingPrefs) => {
    try {
      const res = await tenantService.updatePreferences(newHousingPrefs);
      if (res?.profile) {
        setProfile(res.profile);
        showSuccess('Housing preferences saved.');
      }
    } catch (err) {
      showError(err.response?.data?.message || 'Failed to save housing preferences.');
      throw err;
    }
  };

  const handleUpdateLifestyle = async (newLifestyleHabits) => {
    try {
      const res = await tenantService.updateLifestyle(newLifestyleHabits);
      if (res?.profile) {
        setProfile(res.profile);
        showSuccess('Lifestyle habits saved.');
      }
    } catch (err) {
      showError(err.response?.data?.message || 'Failed to save lifestyle habits.');
      throw err;
    }
  };

  const handleCancelRequest = async (requestId) => {
    try {
      await requestService.updateStatus(requestId, 'rejected');
      setRequests((prev) =>
        prev.map((r) => (r.id === requestId ? { ...r, status: 'rejected' } : r))
      );
      showSuccess('Request cancelled.');
    } catch (err) {
      showError(err.response?.data?.message || 'Could not cancel request.');
    }
  };

  const handleRespondRoommate = async (requestId, status) => {
    try {
      await roommateService.updateRequestStatus(requestId, status);
      setRoommateRequests((prev) =>
        prev.map((r) => (r.id === requestId ? { ...r, status } : r))
      );
      showSuccess(status === 'accepted' ? 'Roommate request accepted!' : 'Roommate request declined.');
    } catch (err) {
      showError(err.response?.data?.message || 'Could not update roommate request.');
    }
  };

  const handleRemoveRoommateRequest = async (requestId) => {
    try {
      await roommateService.cancelRequest(requestId);
      setRoommateRequests((prev) => prev.filter((r) => r.id !== requestId));
      showSuccess('Roommate request cancelled.');
    } catch (err) {
      showError(err.response?.data?.message || 'Could not cancel roommate request.');
    }
  };

  const housingPrefs = profile?.housingPreferences || {};
  const lifestyleHabits = profile?.lifestyleHabits || {};
  const pendingRequestsCount = requests.filter((r) => r.status === 'pending').length;
  const pendingRoommateIncoming = roommateRequests.filter((r) => r.isIncoming && r.status === 'pending').length;

  return (
    <div className="dashboard-page">
      <div className="container">
        <div className="dashboard-top-header">
          <div>
            <h1>Tenant Dashboard — {profile?.name || user?.name || 'User'}</h1>
            <p className="text-muted">Manage your profile, preferences, house visits, and roommate requests.</p>
          </div>

          <div className="dashboard-quick-stats">
            <div className="quick-stat-box">
              <span className="stat-caption">Budget</span>
              <span className="stat-value">৳ {Number(housingPrefs.targetBudget || 15000).toLocaleString()}</span>
            </div>
            <div className="quick-stat-box">
              <span className="stat-caption">Preferred Area</span>
              <span className="stat-value">
                {Array.isArray(housingPrefs.preferredAreas) && housingPrefs.preferredAreas.length > 0
                  ? housingPrefs.preferredAreas[0]
                  : 'Not set'}
              </span>
            </div>
            <div className="quick-stat-box">
              <span className="stat-caption">Requests</span>
              <span className="stat-value">{requests.length} ({pendingRequestsCount} pending)</span>
            </div>
          </div>
        </div>

        <div className="dashboard-layout">
          <aside className="dashboard-sidebar">
            <div className="sidebar-menu">
              <button
                type="button"
                className={`sidebar-nav-item ${activeTab === 'overview' ? 'active' : ''}`}
                onClick={() => setActiveTab('overview')}
              >
                <span className="nav-label">Profile Overview</span>
              </button>

              <button
                type="button"
                className={`sidebar-nav-item ${activeTab === 'houses' ? 'active' : ''}`}
                onClick={() => setActiveTab('houses')}
              >
                <span className="nav-label">Recommended Houses</span>
              </button>

              <button
                type="button"
                className={`sidebar-nav-item ${activeTab === 'housing' ? 'active' : ''}`}
                onClick={() => setActiveTab('housing')}
              >
                <span className="nav-label">Housing Preferences</span>
              </button>

              <button
                type="button"
                className={`sidebar-nav-item ${activeTab === 'lifestyle' ? 'active' : ''}`}
                onClick={() => setActiveTab('lifestyle')}
              >
                <span className="nav-label">Lifestyle Habits</span>
              </button>

              <button
                type="button"
                className={`sidebar-nav-item ${activeTab === 'requests' ? 'active' : ''}`}
                onClick={() => setActiveTab('requests')}
              >
                <span className="nav-label">Visit Requests</span>
                {pendingRequestsCount > 0 && (
                  <span className="sidebar-badge">{pendingRequestsCount}</span>
                )}
              </button>

              <button
                type="button"
                className={`sidebar-nav-item ${activeTab === 'roommates' ? 'active' : ''}`}
                onClick={() => setActiveTab('roommates')}
              >
                <span className="nav-label">Roommate Requests</span>
                {pendingRoommateIncoming > 0 && (
                  <span className="sidebar-badge">{pendingRoommateIncoming}</span>
                )}
              </button>
            </div>
          </aside>

          <main className="dashboard-content">
            {loading ? (
              <div style={{ textAlign: 'center', padding: '3rem 0' }}>
                <div className="spinner" style={{ margin: '0 auto 0.75rem' }}></div>
                <p className="text-muted">Loading profile...</p>
              </div>
            ) : !profile ? (
              <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
                <p>Could not load your tenant profile.</p>
                <button type="button" className="btn btn-primary btn-sm" onClick={fetchDashboardData}>
                  Retry
                </button>
              </div>
            ) : (
              <>
                {activeTab === 'overview' && (
                  <TenantProfileView
                    profile={profile}
                    onSwitchTab={setActiveTab}
                    onSavePersonal={handleUpdatePersonal}
                  />
                )}

                {activeTab === 'houses' && (
                  <RecommendedHouses />
                )}

                {activeTab === 'housing' && (
                  <HousingPreferencesForm
                    initialPreferences={housingPrefs}
                    onSave={handleUpdateHousing}
                  />
                )}

                {activeTab === 'lifestyle' && (
                  <LifestyleHabitsForm
                    initialHabits={lifestyleHabits}
                    onSave={handleUpdateLifestyle}
                  />
                )}

                {activeTab === 'requests' && (
                  <TenantRequestsList
                    requests={requests}
                    onCancelRequest={handleCancelRequest}
                  />
                )}

                {activeTab === 'roommates' && (
                  <div className="card dashboard-card">
                    <div className="card-header-row">
                      <div>
                        <h2 className="card-title">Roommate Connection Requests</h2>
                        <p className="card-desc">Incoming and outgoing roommate invitations.</p>
                      </div>
                    </div>

                    {roommateRequests.length === 0 ? (
                      <p className="text-muted" style={{ padding: '1rem 0' }}>
                        No roommate requests yet.
                      </p>
                    ) : (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                        {roommateRequests.map((req) => (
                          <div
                            key={req.id}
                            style={{
                              border: '1px solid #e2e8f0',
                              borderRadius: '8px',
                              padding: '1rem',
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              flexWrap: 'wrap',
                              gap: '0.75rem'
                            }}
                          >
                            <div>
                              <span className={`badge ${req.isIncoming ? 'badge-primary' : 'badge-secondary'}`} style={{ marginRight: '0.5rem' }}>
                                {req.isIncoming ? 'Incoming' : 'Sent'}
                              </span>
                              <strong>{req.otherUser?.name}</strong>
                              <span className="text-muted"> · {req.otherUser?.email}</span>
                              {req.message && (
                                <div style={{ fontSize: '0.875rem', color: '#475569', marginTop: '0.25rem' }}>
                                  "{req.message}"
                                </div>
                              )}
                            </div>

                            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                              {req.status === 'pending' && req.isIncoming ? (
                                <>
                                  <button type="button" className="btn btn-primary btn-sm" onClick={() => handleRespondRoommate(req.id, 'accepted')}>
                                    Accept
                                  </button>
                                  <button type="button" className="btn btn-outline btn-sm" onClick={() => handleRespondRoommate(req.id, 'rejected')}>
                                    Decline
                                  </button>
                                </>
                              ) : req.status === 'pending' && !req.isIncoming ? (
                                <>
                                  <span className="badge badge-warning">Pending</span>
                                  <button type="button" className="btn btn-outline btn-sm" onClick={() => handleRemoveRoommateRequest(req.id)}>
                                    Cancel
                                  </button>
                                </>
                              ) : req.status === 'accepted' ? (
                                <span className="badge badge-success">
                                  Matched {req.otherUser?.phone ? `· ${req.otherUser.phone}` : ''}
                                </span>
                              ) : (
                                <span className="badge badge-danger">Declined</span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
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

export default TenantDashboard;

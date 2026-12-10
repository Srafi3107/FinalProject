import React, { useState, useEffect } from 'react';
import { defaultTenantProfile } from '../data/mockData';
import { tenantService } from '../services/tenantService';
import requestService from '../services/requestService';
import TenantProfileView from '../components/dashboard/TenantProfileView';
import HousingPreferencesForm from '../components/dashboard/HousingPreferencesForm';
import LifestyleHabitsForm from '../components/dashboard/LifestyleHabitsForm';
import RecommendedHouses from '../components/dashboard/RecommendedHouses';
import TenantRequestsList from '../components/dashboard/TenantRequestsList';
import './TenantDashboard.css';

const TenantDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [profile, setProfile] = useState(defaultTenantProfile);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const fetchDashboardData = async () => {
      try {
        const [profileRes, requestsRes] = await Promise.all([
          tenantService.getProfile(),
          requestService.getMyRequests()
        ]);

        if (isMounted) {
          if (profileRes?.profile) {
            setProfile(profileRes.profile);
          }
          if (requestsRes?.requests) {
            setRequests(requestsRes.requests);
          }
        }
      } catch (err) {
        console.error('Failed to load dashboard data:', err);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchDashboardData();
    return () => { isMounted = false; };
  }, []);

  const handleUpdateHousing = async (newHousingPrefs) => {
    const res = await tenantService.updatePreferences(newHousingPrefs);
    if (res?.profile) {
      setProfile(res.profile);
    } else {
      setProfile((prev) => ({
        ...prev,
        housingPreferences: newHousingPrefs
      }));
    }
  };

  const handleUpdateLifestyle = async (newLifestyleHabits) => {
    const res = await tenantService.updateLifestyle(newLifestyleHabits);
    if (res?.profile) {
      setProfile(res.profile);
    } else {
      setProfile((prev) => ({
        ...prev,
        lifestyleHabits: newLifestyleHabits
      }));
    }
  };

  const handleCancelRequest = async (requestId) => {
    await requestService.updateStatus(requestId, 'rejected');
    setRequests((prev) =>
      prev.map((r) => (r.id === requestId ? { ...r, status: 'rejected' } : r))
    );
  };

  const housingPrefs = profile.housingPreferences || defaultTenantProfile.housingPreferences;
  const lifestyleHabits = profile.lifestyleHabits || defaultTenantProfile.lifestyleHabits;
  const pendingRequestsCount = requests.filter((r) => r.status === 'pending').length;

  return (
    <div className="dashboard-page">
      <div className="container">
        <div className="dashboard-top-header">
          <div>
            <h1>Tenant Dashboard — {profile.name || 'User'}</h1>
            <p className="text-muted">Manage your housing budget, habits, and property requests.</p>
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
                  : 'Mirpur'}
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
            </div>
          </aside>

          <main className="dashboard-content">
            {loading ? (
              <div style={{ textAlign: 'center', padding: '3rem 0' }}>
                <div className="spinner" style={{ margin: '0 auto 0.75rem' }}></div>
                <p className="text-muted">Loading profile...</p>
              </div>
            ) : (
              <>
                {activeTab === 'overview' && (
                  <TenantProfileView
                    profile={profile}
                    onSwitchTab={setActiveTab}
                  />
                )}

                {activeTab === 'houses' && (
                  <RecommendedHouses
                    tenantPreferences={housingPrefs}
                  />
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
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default TenantDashboard;

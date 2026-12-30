import api from './api';

export const tenantService = {
  async getProfile() {
    const res = await api.get('/tenant/profile');
    return { profile: res.data?.profile || null, fromApi: true };
  },

  async updatePreferences(preferences) {
    const res = await api.put('/tenant/preferences', preferences);
    return { success: Boolean(res.data?.success), profile: res.data?.profile };
  },

  async updateLifestyle(lifestyleHabits) {
    const res = await api.put('/tenant/lifestyle', lifestyleHabits);
    return { success: Boolean(res.data?.success), profile: res.data?.profile };
  },

  async updatePersonal(personalData) {
    const res = await api.put('/tenant/personal', personalData);
    return { success: Boolean(res.data?.success), profile: res.data?.profile };
  }
};

export default tenantService;

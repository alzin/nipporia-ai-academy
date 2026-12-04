import api from './api';

// Display name (header, posts) and profile photo (posts, comments).
export interface Profile {
  id: string;
  userId: string;
  name: string;
  avatarUrl?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface UpdateProfileData {
  name?: string;
}

export const profileService = {
  async getMyProfile(): Promise<Profile> {
    const response = await api.get('/profile/me');
    return response.data;
  },

  async updateProfile(data: UpdateProfileData): Promise<Profile> {
    const response = await api.put('/profile/me', data);
    return response.data;
  },

  async uploadAvatar(image: Blob, filename: string): Promise<{ avatarUrl: string }> {
    const form = new FormData();
    form.append('avatar', image, filename);
    const response = await api.post('/profile/me/avatar', form, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return response.data;
  },

  async removeAvatar(): Promise<void> {
    await api.delete('/profile/me/avatar');
  },
};

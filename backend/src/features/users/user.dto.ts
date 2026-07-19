import { UserProfile, UserStats } from './user.types';

export interface UpdateProfileInput {
  username?: string;
  email?: string;
}

export interface UserResponseDTO {
  success: boolean;
  data: UserProfile;
}

export interface UserStatsResponseDTO {
  success: boolean;
  data: UserStats;
}
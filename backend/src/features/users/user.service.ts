import { UserRepository } from './user.repository';
import { UpdateProfileInput, UserProfile, UserStats } from './user.types';

export class UserService {
  private userRepository: UserRepository;

  constructor() {
    this.userRepository = new UserRepository();
  }

  async getProfile(userId: string): Promise<UserProfile> {
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new Error('User not found');
    }
    return user;
  }

  async updateProfile(userId: string, input: UpdateProfileInput): Promise<UserProfile> {
    const userExists = await this.userRepository.findById(userId);
    if (!userExists) {
      throw new Error('User not found');
    }

    if (input.username) {
      const usernameTaken = await this.userRepository.findByUsername(input.username);
      if (usernameTaken && usernameTaken.id !== userId) {
        throw new Error('Username is already taken');
      }
    }

    return this.userRepository.update(userId, input);
  }

  async getPlayerStats(userId: string): Promise<UserStats> {
    const stats = await this.userRepository.getUserStats(userId);
    if (!stats) {
      throw new Error('User stats not found');
    }
    return stats;
  }
}
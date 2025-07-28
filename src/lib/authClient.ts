// Mock authentication client for future JSON-RPC backend integration
export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
  };
}

export interface User {
  id: string;
  name: string;
  email: string;
}

// Mock user database
const mockUsers: Array<User & { password: string }> = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    password: 'password123',
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane@example.com',
    password: 'password123',
  },
];

class AuthClient {
  private generateToken(user: User): string {
    // Mock JWT token generation - in real app this would be done by backend
    const payload = {
      userId: user.id,
      email: user.email,
      name: user.name,
      exp: Math.floor(Date.now() / 1000) + (7 * 24 * 60 * 60), // 7 days
    };
    return btoa(JSON.stringify(payload));
  }

  private decodeToken(token: string): any {
    try {
      return JSON.parse(atob(token));
    } catch {
      throw new Error('Invalid token');
    }
  }

  private async simulateNetworkDelay(): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 400));
  }

  async login({ email, password }: LoginRequest): Promise<AuthResponse> {
    await this.simulateNetworkDelay();

    const user = mockUsers.find(u => u.email === email && u.password === password);
    
    if (!user) {
      throw new Error('Invalid email or password');
    }

    const { password: _, ...userWithoutPassword } = user;
    const token = this.generateToken(userWithoutPassword);

    return {
      token,
      user: userWithoutPassword,
    };
  }

  async register({ name, email, password }: RegisterRequest): Promise<AuthResponse> {
    await this.simulateNetworkDelay();

    // Check if user already exists
    if (mockUsers.find(u => u.email === email)) {
      throw new Error('User with this email already exists');
    }

    // Validate inputs
    if (!name.trim()) {
      throw new Error('Name is required');
    }

    if (!email.includes('@')) {
      throw new Error('Invalid email format');
    }

    if (password.length < 6) {
      throw new Error('Password must be at least 6 characters');
    }

    // Create new user
    const newUser: User & { password: string } = {
      id: (mockUsers.length + 1).toString(),
      name: name.trim(),
      email: email.toLowerCase(),
      password,
    };

    mockUsers.push(newUser);

    const { password: _, ...userWithoutPassword } = newUser;
    const token = this.generateToken(userWithoutPassword);

    return {
      token,
      user: userWithoutPassword,
    };
  }

  async getProfile(token: string): Promise<User> {
    await this.simulateNetworkDelay();

    try {
      const decoded = this.decodeToken(token);
      
      // Check if token is expired
      if (decoded.exp < Math.floor(Date.now() / 1000)) {
        throw new Error('Token expired');
      }

      const user = mockUsers.find(u => u.id === decoded.userId);
      if (!user) {
        throw new Error('User not found');
      }

      const { password: _, ...userWithoutPassword } = user;
      return userWithoutPassword;
    } catch (error) {
      throw new Error('Invalid or expired token');
    }
  }

  async validateToken(token: string): Promise<boolean> {
    try {
      const decoded = this.decodeToken(token);
      return decoded.exp > Math.floor(Date.now() / 1000);
    } catch {
      return false;
    }
  }
}

export const authClient = new AuthClient();
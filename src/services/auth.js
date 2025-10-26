// Simulated user database (in real app, this would be an API)
const mockUsers = [
  {
    id: 1,
    email: "demo@ticketapp.com",
    password: "password123",
    name: "Demo User",
  },
  {
    id: 2,
    email: "admin@ticketapp.com",
    password: "admin123",
    name: "Admin User",
  },
];

// Authentication service
export const authService = {
  // Login user
  login: async (email, password) => {
    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const user = mockUsers.find(
      (u) => u.email === email && u.password === password
    );

    if (user) {
      const token = btoa(JSON.stringify({ id: user.id, email: user.email }));
      localStorage.setItem("ticketapp_session", token);
      localStorage.setItem("ticketapp_user", JSON.stringify(user));
      return { success: true, user };
    } else {
      throw new Error("Invalid email or password");
    }
  },

  // Signup user
  signup: async (name, email, password) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const existingUser = mockUsers.find((u) => u.email === email);
    if (existingUser) {
      throw new Error("User already exists with this email");
    }

    const newUser = {
      id: mockUsers.length + 1,
      name,
      email,
      password,
    };

    mockUsers.push(newUser);
    const token = btoa(
      JSON.stringify({ id: newUser.id, email: newUser.email })
    );
    localStorage.setItem("ticketapp_session", token);
    localStorage.setItem("ticketapp_user", JSON.stringify(newUser));

    return { success: true, user: newUser };
  },

  // Logout user
  logout: () => {
    localStorage.removeItem("ticketapp_session");
    localStorage.removeItem("ticketapp_user");
    window.location.href = "/";
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    return !!localStorage.getItem("ticketapp_session");
  },

  // Get current user
  getCurrentUser: () => {
    const user = localStorage.getItem("ticketapp_user");
    return user ? JSON.parse(user) : null;
  },
};

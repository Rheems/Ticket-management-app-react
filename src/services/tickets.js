// services/tickets.js
// Mock data for development
const mockTickets = [
  {
    _id: "1",
    title: "Website not loading",
    description: "The homepage is showing a 500 error",
    priority: "high",
    status: "open",
    assignee: "John Doe",
    createdBy: "user1",
    createdAt: new Date().toISOString(),
  },
  {
    _id: "2",
    title: "Update user profile",
    description: "Users cannot update their profile pictures",
    priority: "medium",
    status: "in-progress",
    assignee: "Jane Smith",
    createdBy: "user2",
    createdAt: new Date().toISOString(),
  },
];

export const getTickets = async () => {
  // Simulate API call
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockTickets);
    }, 500);
  });
};

export const createTicket = async (ticketData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const newTicket = {
        ...ticketData,
        _id: Date.now().toString(),
      };
      resolve(newTicket);
    }, 500);
  });
};

export const updateTicket = async (id, ticketData) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const updatedTicket = {
        ...ticketData,
        _id: id,
      };
      resolve(updatedTicket);
    }, 500);
  });
};

export const deleteTicket = async (id) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true });
    }, 500);
  });
};

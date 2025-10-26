import React, { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { ticketService } from "../services/tickets";
import Header from "../components/Layout/Header";
import Footer from "../components/Layout/Footer";
import Toast from "../components/UI/Toast";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [statistics, setStatistics] = useState({
    total: 0,
    open: 0,
    inProgress: 0,
    closed: 0,
  });
  const [recentTickets, setRecentTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      const [stats, tickets] = await Promise.all([
        ticketService.getStatistics(),
        ticketService.getTickets(),
      ]);

      setStatistics(stats);
      // Get 3 most recent tickets
      const sortedTickets = tickets
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 3);
      setRecentTickets(sortedTickets);
    } catch (error) {
      setToast({
        message: `Failed to load dashboard data`,
        type: "error:",
        error,
      });
    } finally {
      setLoading(false);
    }
  };

  const handleNavigateToTickets = () => {
    navigate("/tickets");
  };

  const handleLogout = () => {
    logout();
  };

  const getStatusColor = (status) => {
    switch (status) {
      case "open":
        return "var(--secondary-color)";
      case "in_progress":
        return "var(--warning-color)";
      case "closed":
        return "var(--gray-500)";
      default:
        return "var(--gray-500)";
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case "high":
        return "var(--error-color)";
      case "medium":
        return "var(--warning-color)";
      case "low":
        return "var(--secondary-color)";
      default:
        return "var(--gray-500)";
    }
  };

  if (loading) {
    return (
      <div className="dashboard-page">
        <Header />
        <div className="loading-container">
          <div className="loading-spinner"></div>
          <p>Loading dashboard...</p>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <Header />

      <div className="dashboard-container">
        <div className="container">
          {/* Welcome Section */}
          <section className="welcome-section">
            <div className="welcome-content">
              <h1>Welcome back, {user?.name}!</h1>
              <p>Here's what's happening with your tickets today.</p>
            </div>
            <div className="welcome-actions">
              <button onClick={handleNavigateToTickets} className="btn-primary">
                Manage Tickets
              </button>
              <button onClick={handleLogout} className="btn-secondary">
                Logout
              </button>
            </div>
          </section>

          {/* Statistics Cards */}
          <section className="statistics-section">
            <h2>Ticket Overview</h2>
            <div className="statistics-grid">
              <div className="stat-card total">
                <div className="stat-icon">📊</div>
                <div className="stat-content">
                  <h3>{statistics.total}</h3>
                  <p>Total Tickets</p>
                </div>
              </div>

              <div className="stat-card open">
                <div className="stat-icon">🔓</div>
                <div className="stat-content">
                  <h3>{statistics.open}</h3>
                  <p>Open Tickets</p>
                </div>
              </div>

              <div className="stat-card progress">
                <div className="stat-icon">⚡</div>
                <div className="stat-content">
                  <h3>{statistics.inProgress}</h3>
                  <p>In Progress</p>
                </div>
              </div>

              <div className="stat-card closed">
                <div className="stat-icon">✅</div>
                <div className="stat-content">
                  <h3>{statistics.closed}</h3>
                  <p>Resolved</p>
                </div>
              </div>
            </div>
          </section>

          {/* Recent Tickets & Quick Actions */}
          <section className="dashboard-content">
            <div className="recent-tickets">
              <div className="section-header">
                <h2>Recent Tickets</h2>
                <button onClick={handleNavigateToTickets} className="btn-text">
                  View All →
                </button>
              </div>

              {recentTickets.length === 0 ? (
                <div className="empty-state">
                  <p>
                    No tickets yet. Create your first ticket to get started!
                  </p>
                  <button
                    onClick={handleNavigateToTickets}
                    className="btn-primary"
                  >
                    Create Ticket
                  </button>
                </div>
              ) : (
                <div className="tickets-list">
                  {recentTickets.map((ticket) => (
                    <div key={ticket.id} className="ticket-item">
                      <div className="ticket-main">
                        <h4>{ticket.title}</h4>
                        <p className="ticket-description">
                          {ticket.description || "No description provided"}
                        </p>
                      </div>
                      <div className="ticket-meta">
                        <span
                          className="status-badge"
                          style={{
                            backgroundColor: getStatusColor(ticket.status),
                          }}
                        >
                          {ticket.status.replace("_", " ")}
                        </span>
                        <span
                          className="priority-badge"
                          style={{
                            backgroundColor: getPriorityColor(ticket.priority),
                          }}
                        >
                          {ticket.priority}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="quick-actions">
              <h2>Quick Actions</h2>
              <div className="action-cards">
                <div className="action-card" onClick={handleNavigateToTickets}>
                  <div className="action-icon">➕</div>
                  <h3>Create New Ticket</h3>
                  <p>Add a new support ticket</p>
                </div>

                <div className="action-card" onClick={handleNavigateToTickets}>
                  <div className="action-icon">📋</div>
                  <h3>View All Tickets</h3>
                  <p>See all your tickets</p>
                </div>

                <div className="action-card">
                  <div className="action-icon">📈</div>
                  <h3>Reports</h3>
                  <p>Generate ticket reports</p>
                </div>

                <div className="action-card">
                  <div className="action-icon">⚙</div>
                  <h3>Settings</h3>
                  <p>Manage your preferences</p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

      <Footer />
    </div>
  );
};

export default Dashboard;

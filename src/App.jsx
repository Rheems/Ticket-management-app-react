// App.jsx - Comprehensive Ticket Management App
import { useState, useEffect } from "react";

function App() {
  const [currentPage, setCurrentPage] = useState("dashboard");
  const [tickets, setTickets] = useState([]);
  const [users] = useState([
    "John Doe",
    "Jane Smith",
    "Mike Johnson",
    "Sarah Wilson",
    "Unassigned",
  ]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterPriority, setFilterPriority] = useState("all");

  // Load tickets from localStorage on component mount
  useEffect(() => {
    const savedTickets = localStorage.getItem("tickets");
    if (savedTickets) {
      setTickets(JSON.parse(savedTickets));
    } else {
      // Sample initial data
      const initialTickets = [
        {
          id: 1,
          title: "Login page not working",
          description:
            "Users cannot login with correct credentials. Error 500 when submitting form.",
          status: "open",
          priority: "high",
          assignee: "John Doe",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: 2,
          title: "Mobile responsive issues",
          description: "Layout breaks on mobile devices below 768px width.",
          status: "in-progress",
          priority: "medium",
          assignee: "Jane Smith",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
        {
          id: 3,
          title: "Update user profile page",
          description: "Add new fields for user profile and improve UI design.",
          status: "completed",
          priority: "low",
          assignee: "Mike Johnson",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      ];
      setTickets(initialTickets);
    }
  }, []);

  // Save to localStorage when tickets change
  useEffect(() => {
    localStorage.setItem("tickets", JSON.stringify(tickets));
  }, [tickets]);

  // Filter tickets based on search and filters
  const filteredTickets = tickets.filter((ticket) => {
    const matchesSearch =
      ticket.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ticket.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus =
      filterStatus === "all" || ticket.status === filterStatus;
    const matchesPriority =
      filterPriority === "all" || ticket.priority === filterPriority;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  // Navigation Component
  const Navigation = () => (
    <nav
      style={{
        background: "#2c3e50",
        padding: "15px 20px",
        marginBottom: "20px",
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "30px" }}>
          <h2 style={{ color: "white", margin: 0, fontSize: "24px" }}>
            🎫 TicketMaster
          </h2>
          <div style={{ display: "flex", gap: "15px" }}>
            {["dashboard", "tickets", "new", "analytics", "team"].map(
              (page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  style={{
                    padding: "8px 16px",
                    background:
                      currentPage === page ? "#3498db" : "transparent",
                    color: "white",
                    border: "1px solid #3498db",
                    borderRadius: "5px",
                    cursor: "pointer",
                    textTransform: "capitalize",
                    fontSize: "14px",
                  }}
                >
                  {page}
                </button>
              )
            )}
          </div>
        </div>
        <div style={{ color: "white", fontSize: "14px" }}>
          {tickets.filter((t) => t.status === "open").length} Open Tickets
        </div>
      </div>
    </nav>
  );

  // Dashboard Page
  const Dashboard = () => {
    const stats = {
      total: tickets.length,
      open: tickets.filter((t) => t.status === "open").length,
      inProgress: tickets.filter((t) => t.status === "in-progress").length,
      completed: tickets.filter((t) => t.status === "completed").length,
      highPriority: tickets.filter((t) => t.priority === "high").length,
    };

    const recentTickets = [...tickets]
      .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
      .slice(0, 5);

    return (
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <h2>Dashboard Overview</h2>

        {/* Statistics Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "20px",
            marginBottom: "30px",
          }}
        >
          {[
            { label: "Total Tickets", value: stats.total, color: "#3498db" },
            { label: "Open Tickets", value: stats.open, color: "#e74c3c" },
            { label: "In Progress", value: stats.inProgress, color: "#f39c12" },
            { label: "Completed", value: stats.completed, color: "#27ae60" },
            {
              label: "High Priority",
              value: stats.highPriority,
              color: "#9b59b6",
            },
          ].map((stat) => (
            <div
              key={stat.label}
              style={{
                background: "white",
                padding: "20px",
                borderRadius: "8px",
                boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                borderLeft: `4px solid ${stat.color}`,
              }}
            >
              <h3 style={{ margin: "0 0 10px 0", color: "#7f8c8d" }}>
                {stat.label}
              </h3>
              <p
                style={{
                  fontSize: "32px",
                  margin: 0,
                  fontWeight: "bold",
                  color: stat.color,
                }}
              >
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        {/* Recent Tickets */}
        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "8px",
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          }}
        >
          <h3>Recent Tickets</h3>
          {recentTickets.map((ticket) => (
            <div
              key={ticket.id}
              style={{
                padding: "15px",
                border: "1px solid #ecf0f1",
                margin: "10px 0",
                borderRadius: "5px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <h4 style={{ margin: "0 0 5px 0" }}>{ticket.title}</h4>
                <p style={{ margin: 0, color: "#7f8c8d", fontSize: "14px" }}>
                  {ticket.description.substring(0, 60)}...
                </p>
              </div>
              <div
                style={{ display: "flex", gap: "10px", alignItems: "center" }}
              >
                <span
                  style={{
                    padding: "4px 12px",
                    background:
                      ticket.status === "open"
                        ? "#e74c3c"
                        : ticket.status === "in-progress"
                        ? "#f39c12"
                        : "#27ae60",
                    color: "white",
                    borderRadius: "20px",
                    fontSize: "12px",
                  }}
                >
                  {ticket.status}
                </span>
                <span
                  style={{
                    padding: "4px 12px",
                    background:
                      ticket.priority === "high"
                        ? "#e74c3c"
                        : ticket.priority === "medium"
                        ? "#f39c12"
                        : "#27ae60",
                    color: "white",
                    borderRadius: "20px",
                    fontSize: "12px",
                  }}
                >
                  {ticket.priority}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // Tickets List Page with Search and Filters
  const TicketsList = () => (
    <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        <h2>All Tickets ({filteredTickets.length})</h2>
        <button
          onClick={() => setCurrentPage("new")}
          style={{
            padding: "10px 20px",
            background: "#27ae60",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          + New Ticket
        </button>
      </div>

      {/* Search and Filters */}
      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "8px",
          boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          marginBottom: "20px",
        }}
      >
        <div style={{ display: "flex", gap: "15px", flexWrap: "wrap" }}>
          <input
            type="text"
            placeholder="Search tickets..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              padding: "10px",
              border: "1px solid #bdc3c7",
              borderRadius: "5px",
              flex: "1",
              minWidth: "200px",
            }}
          />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            style={{
              padding: "10px",
              border: "1px solid #bdc3c7",
              borderRadius: "5px",
            }}
          >
            <option value="all">All Status</option>
            <option value="open">Open</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
          <select
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
            style={{
              padding: "10px",
              border: "1px solid #bdc3c7",
              borderRadius: "5px",
            }}
          >
            <option value="all">All Priority</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>
      </div>

      {/* Tickets Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))",
          gap: "20px",
        }}
      >
        {filteredTickets.map((ticket) => (
          <div
            key={ticket.id}
            style={{
              background: "white",
              padding: "20px",
              borderRadius: "8px",
              boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
              borderLeft: `4px solid ${
                ticket.priority === "high"
                  ? "#e74c3c"
                  : ticket.priority === "medium"
                  ? "#f39c12"
                  : "#27ae60"
              }`,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                marginBottom: "10px",
              }}
            >
              <h3 style={{ margin: 0, flex: 1 }}>{ticket.title}</h3>
              <button
                onClick={() => {
                  const newStatus =
                    ticket.status === "open"
                      ? "in-progress"
                      : ticket.status === "in-progress"
                      ? "completed"
                      : "open";
                  updateTicketStatus(ticket.id, newStatus);
                }}
                style={{
                  padding: "5px 10px",
                  background: "transparent",
                  border: "1px solid #3498db",
                  borderRadius: "3px",
                  cursor: "pointer",
                  fontSize: "12px",
                }}
              >
                {ticket.status === "open"
                  ? "Start Work"
                  : ticket.status === "in-progress"
                  ? "Complete"
                  : "Reopen"}
              </button>
            </div>

            <p
              style={{
                color: "#7f8c8d",
                marginBottom: "15px",
                fontSize: "14px",
              }}
            >
              {ticket.description}
            </p>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                fontSize: "12px",
              }}
            >
              <span
                style={{
                  padding: "4px 12px",
                  background:
                    ticket.status === "open"
                      ? "#e74c3c"
                      : ticket.status === "in-progress"
                      ? "#f39c12"
                      : "#27ae60",
                  color: "white",
                  borderRadius: "20px",
                }}
              >
                {ticket.status}
              </span>

              <span>👤 {ticket.assignee}</span>

              <span style={{ color: "#95a5a6" }}>
                {new Date(ticket.updatedAt).toLocaleDateString()}
              </span>
            </div>
          </div>
        ))}
      </div>

      {filteredTickets.length === 0 && (
        <div style={{ textAlign: "center", padding: "40px", color: "#7f8c8d" }}>
          <p>No tickets found matching your criteria.</p>
          <button
            onClick={() => {
              setSearchTerm("");
              setFilterStatus("all");
              setFilterPriority("all");
            }}
            style={{
              padding: "10px 20px",
              background: "#3498db",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );

  // New Ticket Page
  const NewTicket = () => {
    const [formData, setFormData] = useState({
      title: "",
      description: "",
      priority: "medium",
      assignee: "Unassigned",
    });

    const handleSubmit = (e) => {
      e.preventDefault();
      if (formData.title && formData.description) {
        const newTicket = {
          id: Date.now(),
          ...formData,
          status: "open",
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        setTickets([...tickets, newTicket]);
        setFormData({
          title: "",
          description: "",
          priority: "medium",
          assignee: "Unassigned",
        });
        setCurrentPage("tickets");
      }
    };

    return (
      <div style={{ maxWidth: "600px", margin: "0 auto" }}>
        <h2>Create New Ticket</h2>
        <form
          onSubmit={handleSubmit}
          style={{
            background: "white",
            padding: "30px",
            borderRadius: "8px",
            boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
          }}
        >
          <div style={{ marginBottom: "20px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "5px",
                fontWeight: "bold",
              }}
            >
              Title:
            </label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) =>
                setFormData({ ...formData, title: e.target.value })
              }
              placeholder="Enter ticket title..."
              style={{
                width: "100%",
                padding: "12px",
                border: "1px solid #bdc3c7",
                borderRadius: "5px",
                fontSize: "16px",
              }}
              required
            />
          </div>

          <div style={{ marginBottom: "20px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "5px",
                fontWeight: "bold",
              }}
            >
              Description:
            </label>
            <textarea
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              placeholder="Describe the issue or task..."
              style={{
                width: "100%",
                padding: "12px",
                border: "1px solid #bdc3c7",
                borderRadius: "5px",
                height: "120px",
                fontSize: "16px",
                resize: "vertical",
              }}
              required
            />
          </div>

          <div style={{ display: "flex", gap: "20px", marginBottom: "30px" }}>
            <div style={{ flex: 1 }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "5px",
                  fontWeight: "bold",
                }}
              >
                Priority:
              </label>
              <select
                value={formData.priority}
                onChange={(e) =>
                  setFormData({ ...formData, priority: e.target.value })
                }
                style={{
                  width: "100%",
                  padding: "12px",
                  border: "1px solid #bdc3c7",
                  borderRadius: "5px",
                }}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>

            <div style={{ flex: 1 }}>
              <label
                style={{
                  display: "block",
                  marginBottom: "5px",
                  fontWeight: "bold",
                }}
              >
                Assignee:
              </label>
              <select
                value={formData.assignee}
                onChange={(e) =>
                  setFormData({ ...formData, assignee: e.target.value })
                }
                style={{
                  width: "100%",
                  padding: "12px",
                  border: "1px solid #bdc3c7",
                  borderRadius: "5px",
                }}
              >
                {users.map((user) => (
                  <option key={user} value={user}>
                    {user}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div style={{ display: "flex", gap: "10px" }}>
            <button
              type="submit"
              style={{
                padding: "12px 30px",
                background: "#27ae60",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
                fontSize: "16px",
                fontWeight: "bold",
                flex: 1,
              }}
            >
              Create Ticket
            </button>
            <button
              type="button"
              onClick={() => setCurrentPage("tickets")}
              style={{
                padding: "12px 30px",
                background: "transparent",
                color: "#7f8c8d",
                border: "1px solid #bdc3c7",
                borderRadius: "5px",
                cursor: "pointer",
                fontSize: "16px",
                flex: 1,
              }}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    );
  };

  // Analytics Page
  const Analytics = () => {
    const statusData = {
      open: tickets.filter((t) => t.status === "open").length,
      inProgress: tickets.filter((t) => t.status === "in-progress").length,
      completed: tickets.filter((t) => t.status === "completed").length,
    };

    const priorityData = {
      high: tickets.filter((t) => t.priority === "high").length,
      medium: tickets.filter((t) => t.priority === "medium").length,
      low: tickets.filter((t) => t.priority === "low").length,
    };

    return (
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        <h2>Analytics & Reports</h2>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "30px",
          }}
        >
          {/* Status Chart */}
          <div
            style={{
              background: "white",
              padding: "25px",
              borderRadius: "8px",
              boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
            }}
          >
            <h3>Ticket Status Distribution</h3>
            {Object.entries(statusData).map(([status, count]) => (
              <div key={status} style={{ marginBottom: "15px" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "5px",
                  }}
                >
                  <span style={{ textTransform: "capitalize" }}>{status}</span>
                  <span>{count} tickets</span>
                </div>
                <div
                  style={{
                    background: "#ecf0f1",
                    borderRadius: "10px",
                    height: "10px",
                  }}
                >
                  <div
                    style={{
                      background:
                        status === "open"
                          ? "#e74c3c"
                          : status === "in-progress"
                          ? "#f39c12"
                          : "#27ae60",
                      width: `${(count / tickets.length) * 100}%`,
                      height: "100%",
                      borderRadius: "10px",
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          {/* Priority Chart */}
          <div
            style={{
              background: "white",
              padding: "25px",
              borderRadius: "8px",
              boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
            }}
          >
            <h3>Priority Distribution</h3>
            {Object.entries(priorityData).map(([priority, count]) => (
              <div key={priority} style={{ marginBottom: "15px" }}>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginBottom: "5px",
                  }}
                >
                  <span style={{ textTransform: "capitalize" }}>
                    {priority} Priority
                  </span>
                  <span>{count} tickets</span>
                </div>
                <div
                  style={{
                    background: "#ecf0f1",
                    borderRadius: "10px",
                    height: "10px",
                  }}
                >
                  <div
                    style={{
                      background:
                        priority === "high"
                          ? "#e74c3c"
                          : priority === "medium"
                          ? "#f39c12"
                          : "#27ae60",
                      width: `${(count / tickets.length) * 100}%`,
                      height: "100%",
                      borderRadius: "10px",
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>

          {/* Team Performance */}
          <div
            style={{
              background: "white",
              padding: "25px",
              borderRadius: "8px",
              boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
            }}
          >
            <h3>Team Performance</h3>
            {users
              .filter((user) => user !== "Unassigned")
              .map((user) => {
                const userTickets = tickets.filter((t) => t.assignee === user);
                const completed = userTickets.filter(
                  (t) => t.status === "completed"
                ).length;
                return (
                  <div
                    key={user}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "10px 0",
                      borderBottom: "1px solid #ecf0f1",
                    }}
                  >
                    <span>{user}</span>
                    <span>
                      {completed}/{userTickets.length} completed
                    </span>
                  </div>
                );
              })}
          </div>
        </div>
      </div>
    );
  };

  // Team Page
  const Team = () => (
    <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
      <h2>Team Members</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: "20px",
        }}
      >
        {users
          .filter((user) => user !== "Unassigned")
          .map((user) => {
            const userTickets = tickets.filter((t) => t.assignee === user);
            return (
              <div
                key={user}
                style={{
                  background: "white",
                  padding: "25px",
                  borderRadius: "8px",
                  boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    width: "80px",
                    height: "80px",
                    background: "#3498db",
                    borderRadius: "50%",
                    margin: "0 auto 15px auto",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "white",
                    fontSize: "24px",
                    fontWeight: "bold",
                  }}
                >
                  {user
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
                <h3 style={{ margin: "0 0 10px 0" }}>{user}</h3>
                <div style={{ color: "#7f8c8d", fontSize: "14px" }}>
                  <p>{userTickets.length} assigned tickets</p>
                  <p>
                    {userTickets.filter((t) => t.status === "completed").length}{" "}
                    completed
                  </p>
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );

  // Update ticket status function
  const updateTicketStatus = (ticketId, newStatus) => {
    setTickets(
      tickets.map((ticket) =>
        ticket.id === ticketId
          ? {
              ...ticket,
              status: newStatus,
              updatedAt: new Date().toISOString(),
            }
          : ticket
      )
    );
  };

  // Render current page
  const renderPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <Dashboard />;
      case "tickets":
        return <TicketsList />;
      case "new":
        return <NewTicket />;
      case "analytics":
        return <Analytics />;
      case "team":
        return <Team />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div
      style={{
        background: "#ecf0f1",
        minHeight: "100vh",
        padding: "0 20px 20px 20px",
      }}
    >
      <Navigation />
      {renderPage()}
    </div>
  );
}

export default App;

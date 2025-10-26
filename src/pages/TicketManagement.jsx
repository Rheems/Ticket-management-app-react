// pages/TicketManagement.jsx
import React, { useState } from "react";
import TicketForm from "../components/TicketForm";

const TicketManagement = () => {
  const [showForm, setShowForm] = useState(false);
  const [editingTicket, setEditingTicket] = useState(null);

  const handleSaveTicket = (savedTicket) => {
    console.log("Ticket saved:", savedTicket);
    setShowForm(false);
    setEditingTicket(null);
    // Refresh tickets list or update state
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingTicket(null);
  };

  const handleEditTicket = (ticket) => {
    setEditingTicket(ticket);
    setShowForm(true);
  };

  return (
    <div>
      <div className="page-header">
        <h1>Ticket Management</h1>
        <button onClick={() => setShowForm(true)} className="btn-primary">
          Create New Ticket
        </button>
      </div>

      {showForm && (
        <TicketForm
          ticket={editingTicket}
          isEditing={!!editingTicket}
          onSave={handleSaveTicket}
          onCancel={handleCancel}
        />
      )}

      {/* Your tickets list would go here */}
    </div>
  );
};

export default TicketManagement;

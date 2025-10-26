// components/TicketCard.jsx
import React from "react";

const TicketCard = ({ ticket, onEdit, onDelete }) => {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        padding: "15px",
        margin: "10px 0",
        borderRadius: "5px",
      }}
    >
      <h3>{ticket.title}</h3>
      <p>{ticket.description}</p>
      <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
        <span
          style={{
            background: ticket.priority === "high" ? "red" : "orange",
            color: "white",
            padding: "2px 8px",
            borderRadius: "3px",
            fontSize: "12px",
          }}
        >
          {ticket.priority}
        </span>
        <span
          style={{
            background: "#007bff",
            color: "white",
            padding: "2px 8px",
            borderRadius: "3px",
            fontSize: "12px",
          }}
        >
          {ticket.status}
        </span>
      </div>
      <div style={{ marginTop: "10px" }}>
        <button onClick={() => onEdit(ticket)} style={{ marginRight: "10px" }}>
          Edit
        </button>
        <button onClick={() => onDelete(ticket._id)}>Delete</button>
      </div>
    </div>
  );
};

export default TicketCard;

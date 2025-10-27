import TicketCard from "./TicketCard";

const TicketList = ({ tickets, onEdit, onDelete, onStatusUpdate, view }) => {
  if (view === "board") {
    const columns = {
      open: tickets.filter((t) => t.status === "open"),
      "in-progress": tickets.filter((t) => t.status === "in-progress"),
      resolved: tickets.filter((t) => t.status === "resolved"),
      closed: tickets.filter((t) => t.status === "closed"),
    };

    return (
      <div className="board-view">
        {Object.entries(columns).map(([status, columnTickets]) => (
          <div key={status} className="board-column">
            <h3>
              {status.toUpperCase()} ({columnTickets.length})
            </h3>
            {columnTickets.map((ticket) => (
              <TicketCard
                key={ticket.id}
                ticket={ticket}
                onEdit={onEdit}
                onDelete={onDelete}
                onStatusUpdate={onStatusUpdate}
              />
            ))}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="list-view">
      <div className="ticket-header">
        <span>Ticket</span>
        <span>Status</span>
        <span>Priority</span>
        <span>Assignee</span>
        <span>Actions</span>
      </div>
      {tickets.map((ticket) => (
        <TicketCard
          key={ticket.id}
          ticket={ticket}
          onEdit={onEdit}
          onDelete={onDelete}
          onStatusUpdate={onStatusUpdate}
        />
      ))}
    </div>
  );
};

export default TicketList;

import React, { useEffect } from "react";

const Toast = ({ message, type = "error", onClose, duration = 5000 }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [onClose, duration]);

  const getBackgroundColor = () => {
    switch (type) {
      case "success":
        return "var(--secondary-color)";
      case "warning":
        return "var(--warning-color)";
      case "error":
        return "var(--error-color)";
      default:
        return "var(--primary-color)";
    }
  };

  return (
    <div
      className="toast"
      style={{
        position: "fixed",
        top: "20px",
        right: "20px",
        backgroundColor: getBackgroundColor(),
        color: "white",
        padding: "1rem 1.5rem",
        borderRadius: "0.5rem",
        boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
        zIndex: 10000,
        animation: "slideIn 0.3s ease-out",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <span>{message}</span>
        <button
          onClick={onClose}
          style={{
            background: "none",
            border: "none",
            color: "white",
            fontSize: "1.2rem",
            cursor: "pointer",
            marginLeft: "1rem",
          }}
        >
          ×
        </button>
      </div>
    </div>
  );
};

export default Toast;

import React from "react";

const GateButton = ({ label, onClick }) => {
  return (
    <button
      className="px-4 py-2 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600"
      onClick={onClick}
    >
      {label}
    </button>
  );
};

export default GateButton;

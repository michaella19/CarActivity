import React from "react";

const PrimaryButton = ({ label, onClick }) => {
  return (
    <button onClick={onClick} className="btn-primary">
      {label}
    </button>
  );
};

export default PrimaryButton;

import React, { useState, useRef, useEffect } from "react";
import ShiftChangeForm from "./ShiftChangeForm";
import ShiftChangeTable from "./ShiftChangeTable";
import './ShiftChangeDashboard.css';

const ShiftChangeDashboard = () => {
  const [selectedAction, setSelectedAction] = useState("table");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const actions = [
    { label: "New", value: "new" },
    { label: "View List", value: "table" },
    { label: "Export", value: "export" }
  ];

  const handleMenuClick = (action) => {
    setSelectedAction(action);
    setDropdownOpen(false);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };

    if (dropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [dropdownOpen]);

  return (
    <div className="shift-dashboard-container">
      {/* Header Row */}
      <div className="shift-dashboard-header">
        <h2 className="shift-dashboard-title">Shift Change Dashboard </h2>
        <div className="shift-dropdown-wrapper" ref={dropdownRef}>
          <button className="shift-dropdown-toggle" onClick={() => setDropdownOpen(!dropdownOpen)}>
            ☰
          </button>
          {dropdownOpen && (
            <ul className="shift-dropdown-menu">
              {actions.map((action) => (
                <li key={action.value} onClick={() => handleMenuClick(action.value)}>
                  {action.label}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Content based on menu click */}
      <div className="shift-dashboard-content">
        {selectedAction === "table" && <ShiftChangeTable />}
        {selectedAction === "new" && <ShiftChangeForm />}
        {/* Optionally handle "export" here */}
      </div>
    </div>
  );
};

export default ShiftChangeDashboard;


import React from 'react';

const DarkModeToggle = ({ darkmode, toggleDarkMode }) => {
  return (
    <button onClick={toggleDarkMode}>
      {darkmode ? 'Toggle Light Mode' : 'Toggle Dark Mode'}
    </button>
  );
};

export default DarkModeToggle;

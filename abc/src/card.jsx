import React from 'react';

function Card({ children }) {
  return (
    <div className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6 mb-6 hover:shadow-2xl transition-shadow duration-300">
      {children}
    </div>
  );
}

export default Card;

import React from 'react';

function Footer() {
  return (
    <footer className="bg-white dark:bg-gray-900 shadow mt-auto">
      <div className="max-w-7xl mx-auto py-6 px-4 text-center text-gray-500 dark:text-gray-400">
        © {new Date().getFullYear()} PLP Task Manager. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;

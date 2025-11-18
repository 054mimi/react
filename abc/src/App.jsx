import React from 'react';
import Navbar from './navbar';
import TaskManager from './TaskManager';
import Footer from './footer';

function App() {
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100 flex flex-col">
      <Navbar />
      <main className="flex-grow max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <TaskManager />
      </main>
      <Footer />
    </div>
  );
}

export default App;

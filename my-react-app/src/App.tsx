import React from "react";
import NotesPage from "./pages/NotesPage";

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-100 text-gray-900">
      <header className="bg-indigo-600 text-white py-4 shadow-md">
        <h1 className="text-2xl font-semibold text-center">📝 Notes Manager</h1>
      </header>

      <main className="max-w-4xl mx-auto p-6">
        <NotesPage />
      </main>
    </div>
  );
};

export default App;

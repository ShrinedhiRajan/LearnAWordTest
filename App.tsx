import React from 'react';
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import { Home } from './pages/Home';
import { History } from './pages/History';
import { BookOpenIcon, ClockIcon } from 'lucide-react';
export function App() {
  return <div className="flex flex-col w-full min-h-screen bg-slate-50">
      <BrowserRouter>
        <main className="flex-1 container mx-auto p-4 max-w-2xl">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/history" element={<History />} />
          </Routes>
        </main>
        <nav className="bg-white border-t border-gray-200 py-3">
          <div className="container mx-auto max-w-2xl">
            <div className="flex justify-around">
              <NavLink to="/" className={({
              isActive
            }) => `flex flex-col items-center text-sm ${isActive ? 'text-blue-600' : 'text-gray-500'}`}>
                <BookOpenIcon size={24} />
                <span>Today's Word</span>
              </NavLink>
              <NavLink to="/history" className={({
              isActive
            }) => `flex flex-col items-center text-sm ${isActive ? 'text-blue-600' : 'text-gray-500'}`}>
                <ClockIcon size={24} />
                <span>History</span>
              </NavLink>
            </div>
          </div>
        </nav>
      </BrowserRouter>
    </div>;
}
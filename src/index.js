// index.js (or App.js)
import React from 'react';
import ReactDOM from 'react-dom/client'; // Use createRoot for React 18+
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import App from './App';
// import Singham from './singham.jsx'; // Import your component
import DetailsPage from './singham1';
import BookTicket from './book_tickets';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        {/* Define a route for your Singham component */}
        <Route path="/DetailsPage" element={<DetailsPage />} />
        <Route path="/DetailsPage/BookTicket" element={<BookTicket />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);

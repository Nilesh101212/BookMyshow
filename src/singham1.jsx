import React, { useState } from 'react';
import BookTicket from './book_tickets';
import { BrowserRouter as Router, Routes, Route, useNavigate, Navigate } from 'react-router-dom';
import { CButton, CCard, CCardBody, CCardImage, CCardText, CCardTitle } from '@coreui/react'
function DetailsPage() {
  const [showDetails, setShowDetails] = useState(false);
 const navigate = useNavigate();
  const itemDetails = {
    title: "The Great Adventure",
    text: "A thrilling story of exploration and discovery.",
    duration: "2 hours 15 minutes",
    releaseDate: "October 26, 2024",
    language: "English",
    cast: ["Actor A", "Actress B", "Actor C"],
    director: "Director X"
  };

  const handleClick = () => {
    setShowDetails(!showDetails); // Toggles the visibility of details
  };

  return (
    <div>
      {/* <h1>Click to view details</h1>
      <button onClick={handleClick}>
        {showDetails ? "Hide Details" : "Show Details"}
      </button> */}

      { (
        <div style={{ marginTop: '20px', border: '1px solid #ccc', padding: '15px' }}>
          <h2>{itemDetails.title}</h2>
          <p><strong>Description:</strong> {itemDetails.text}</p>
          <p><strong>Duration:</strong> {itemDetails.duration}</p>
          <p><strong>Release Date:</strong> {itemDetails.releaseDate}</p>
          <p><strong>Language:</strong> {itemDetails.language}</p>
          <p><strong>Cast:</strong> {itemDetails.cast.join(', ')}</p>
          <p><strong>Director:</strong> {itemDetails.director}</p>
          {/* <Button onClick={() => navigate('BookTicket')}>Click me</Button> */}
         <button onClick={() => navigate('BookTicket')}>Click me</button>
        </div>
      )}
    </div>
  );
}

export default DetailsPage;
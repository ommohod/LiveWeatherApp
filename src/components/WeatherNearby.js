import React from "react";
import "./WeatherCards.css"; // Your provided CSS file

// MOCK DATA: An array of emergency and shelter information.
const emergencyData = [
  { 
    type: "Hospital", 
    name: "Jehangir Hospital", 
    number: "+912012345678", 
    location: "32, Bhamburda, Pune, MH" 
  },
  { 
    type: "Hospital", 
    name: "Ruby Hall Clinic", 
    number: "+912012345679", 
    location: "40, Sassoon Road, Pune, MH" 
  },
  { 
    type: "Helpline", 
    name: "Police", 
    number: "100", 
    location: "Pune City Police Station" 
  },
  { 
    type: "Helpline", 
    name: "Fire", 
    number: "101", 
    location: "Pune Fire Brigade"
  },
  { 
    type: "Helpline", 
    name: "Ambulance", 
    number: "108", 
    location: "Emergency Ambulance Services"
  },
  { 
    type: "Shelter", 
    name: "Deccan Community Hall", 
    number: "+912012345680", 
    location: "Deccan Gymkhana, Pune"
  },
];

// A simple function to get an icon based on the type
const getIconForType = (type) => {
  switch (type.toLowerCase()) {
    case 'hospital':
      return '🏥'; // Hospital emoji
    case 'helpline':
      return '📞'; // Phone emoji
    case 'shelter':
      return '🏠'; // House emoji
    default:
      return 'ℹ️'; // Info emoji
  }
};


const WeatherNearby = () => {
  return (
    <div style={{ backgroundColor: '#0f172a', minHeight: '100vh', color: 'white', paddingTop: '2rem' }}>
      <h1 style={{ textAlign: 'center', marginBottom: '1rem' }}>Emergency Contacts & Shelters</h1>
      <div className="cards-container">
        {emergencyData.map((item, index) => (
          <div className="weather-card" key={index}>
            {/* Using an emoji as a placeholder for the image */}
            <div style={{ fontSize: '50px', marginBottom: '10px' }}>{getIconForType(item.type)}</div>
            <h3 style={{ marginBottom: '8px' }}>{item.name}</h3>
            <p style={{ fontSize: '0.9rem', opacity: '0.8' }}>{item.location}</p>
            <a href={`tel:${item.number}`} style={{ color: '#6a8afc', textDecoration: 'none', fontWeight: 'bold', marginTop: '10px', display: 'block' }}>
              Call: {item.number}
            </a>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeatherNearby;

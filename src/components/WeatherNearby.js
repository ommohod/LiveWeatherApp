import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import axios from "axios";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./NearbyServices.css"; // 👈 Make sure this CSS file is imported

// --- (Icon and Emoji functions remain the same) ---
const createIcon = (iconUrl) => {
  return new L.Icon({
    iconUrl,
    iconRetinaUrl: iconUrl,
    shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41],
  });
};

const icons = {
  hospital: createIcon("https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png"),
  police: createIcon("https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png"),
  clinic: createIcon("https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-orange.png"),
  shelter: createIcon("https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png"),
  user: createIcon("https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-violet.png"),
  default: createIcon("https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-grey.png")
};

const getIcon = (type) => icons[type] || icons.default;

const emojis = {
  hospital: "🏥",
  police: "🚓",
  clinic: "⚕️",
  shelter: "쉼",
  default: "📍"
};

const getEmoji = (type) => emojis[type] || emojis.default;


const NearbyServicesLeaflet = () => {
  const [location, setLocation] = useState(null);
  const [places, setPlaces] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  // --- (useEffect hooks for location and data fetching remain the same) ---
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
          setError(null);
        },
        (err) => {
          setError(err.message);
          setLoading(false);
        }
      );
    } else {
      setError("Geolocation is not supported by your browser.");
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!location) return;

    setLoading(true);
    const query = `
      [out:json];
      (
        node["amenity"="hospital"](around:5000,${location.lat},${location.lng});
        node["amenity"="police"](around:5000,${location.lat},${location.lng});
        node["amenity"="clinic"](around:5000,${location.lat},${location.lng});
        node["amenity"="shelter"](around:5000,${location.lat},${location.lng});
      );
      out body;
    `;

    axios
      .get("https://overpass-api.de/api/interpreter", { params: { data: query } })
      .then((res) => {
        const data = res.data.elements.map((el) => ({
          id: el.id,
          name: el.tags.name || "Unknown Place",
          type: el.tags.amenity,
          lat: el.lat,
          lng: el.lon,
        }));
        setPlaces(data);
      })
      .catch(() => setError("Failed to fetch nearby places. The API may be down."))
      .finally(() => setLoading(false));
  }, [location]);


  if (loading && !error) return <p className="loading-text">Getting your location and nearby services...</p>;
  if (error) return <p className="error-text">Error: {error}</p>;

  return (
    <div className="services-container">
      <h1 className="main-title">
        Nearby Hospitals, Police & Shelters
      </h1>

      {location && (
        <MapContainer
          center={[location.lat, location.lng]}
          zoom={13}
          style={{ height: "500px", width: "100%", borderRadius: "8px" }}
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          />
          <Marker position={[location.lat, location.lng]} icon={getIcon("user")}>
            <Popup>You are here 🧍</Popup>
          </Marker>
          {places.map((place) => (
            <Marker key={place.id} position={[place.lat, place.lng]} icon={getIcon(place.type)}>
              <Popup>
                <strong>{getEmoji(place.type)} {place.name}</strong>
                <br />
                Type: {place.type}
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      )}

      <div className="card-section">
        <h2 className="section-title">Nearby Places Summary</h2>

        <div className="summary-card">
          <h3 className="summary-title">
            Total Locations Found: {places.length}
          </h3>
          <p className="summary-description">
            Showing services within a 5km radius.
          </p>
        </div>

        {places.length > 0 ? (
          <div className="places-grid">
            {places.map((place) => (
              //-- 👇 ADDED: Link to Google Maps for navigation --
              <a
                key={place.id}
                href={`https://www.google.com/maps/dir/?api=1&origin=${location.lat},${location.lng}&destination=${place.lat},${place.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="place-card-link"
              >
                <div className="place-card">
                  <h4 className="place-name">
                    <span className="place-emoji">{getEmoji(place.type)}</span>
                    {place.name}
                  </h4>
                  <p className="place-type">
                    Type: {place.type}
                  </p>
                </div>
              </a>
            ))}
          </div>
        ) : (
          <p className="no-places-text">No nearby places found.</p>
        )}
      </div>
    </div>
  );
};

export default NearbyServicesLeaflet;


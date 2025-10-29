import React, { useEffect, useState } from "react";

function App() {
  const [earthquakes, setEarthquakes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(
      "https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson"
    )
      .then((res) => res.json())
      .then((data) => {
        setEarthquakes(data.features);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load earthquake data.");
        setLoading(false);
      });
  }, []);

  return (
    <div style={{ fontFamily: "Arial", padding: "20px" }}>
      <h1>🌋 Earthquake Visualizer</h1>

      <div
        style={{
          width: "100%",
          height: "250px",
          borderRadius: "8px",
          backgroundImage:
            "url('https://upload.wikimedia.org/wikipedia/commons/8/83/Equirectangular_projection_SW.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          border: "1px solid #ccc",
        }}
      >
        <h3
          style={{
            textAlign: "center",
            paddingTop: "100px",
            color: "white",
            textShadow: "1px 1px 3px black",
          }}
        >
          🌍 World Earthquake Map (Static)
        </h3>
      </div>

      {loading && <p>Loading data...</p>}
      {error && <p>{error}</p>}

      {!loading && earthquakes.length > 0 && (
        <>
          <h2 style={{ marginTop: "20px" }}>Recent Earthquakes</h2>
          <ul style={{ listStyle: "none", padding: 0 }}>
            {earthquakes.map((eq, i) => (
              <li
                key={i}
                style={{
                  background: "#f4f4f4",
                  padding: "10px",
                  marginBottom: "10px",
                  borderRadius: "8px",
                }}
              >
                <strong>Place:</strong> {eq.properties.place} <br />
                <strong>Magnitude:</strong> {eq.properties.mag} <br />
                <strong>Time:</strong>{" "}
                {new Date(eq.properties.time).toLocaleString()}
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export default App;

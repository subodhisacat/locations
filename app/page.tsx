"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

type Location = {
  id: number;
  latitude: number;
  longitude: number;
  created_at: string;
};

export default function Home() {
  const [locations, setLocations] = useState<Location[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLocations();
  }, []);

  async function fetchLocations() {
    setLoading(true);

    const { data, error } = await supabase
      .from("locations")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching locations:", error);
      setLocations([]);
    } else {
      setLocations(data || []);
    }

    setLoading(false);
  }

  return (
    <main style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>Saved Locations 📍</h1>

      {loading ? (
        <p>Loading...</p>
      ) : locations.length === 0 ? (
        <p>No locations found.</p>
      ) : (
        <div style={{ marginTop: "20px" }}>
          {locations.map((loc) => {
            const mapsUrl = `https://www.google.com/maps?q=${loc.latitude},${loc.longitude}`;

            return (
              <div
                key={loc.id}
                style={{
                  padding: "15px",
                  marginBottom: "10px",
                  border: "1px solid #ddd",
                  borderRadius: "10px",
                }}
              >
                <h3>Location #{loc.id}</h3>

                <p>
                  <strong>Latitude:</strong> {loc.latitude}
                </p>

                <p>
                  <strong>Longitude:</strong> {loc.longitude}
                </p>

                <p style={{ fontSize: "12px", opacity: 0.6 }}>
                  Saved: {new Date(loc.created_at).toLocaleString()}
                </p>

                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-block",
                    marginTop: "10px",
                    padding: "8px 12px",
                    background: "#4285F4",
                    color: "white",
                    borderRadius: "6px",
                    textDecoration: "none",
                    fontSize: "14px",
                  }}
                >
                  Open in Google Maps
                </a>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}
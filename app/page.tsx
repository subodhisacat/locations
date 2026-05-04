"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function Home() {
  const [locations, setLocations] = useState([]);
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
    } else {
      setLocations(data);
    }

    setLoading(false);
  }

  return (
    <main style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>Saved Locations 📍</h1>

      {loading ? (
        <p>Loading...</p>
      ) : locations.length === 0 ? (
        <p>No locations saved yet.</p>
      ) : (
        <div style={{ marginTop: "20px" }}>
          {locations.map((loc) => (
            <div
              key={loc.id}
              style={{
                padding: "15px",
                marginBottom: "10px",
                border: "1px solid #ddd",
                borderRadius: "10px",
              }}
            >
              <h3>{loc.name}</h3>
              <p>{loc.address}</p>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
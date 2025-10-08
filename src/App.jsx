import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

const API_URL = import.meta.env.VITE_API_URL;

function App() {
  const [health, setHealth] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkHealth();
  }, []);

  const checkHealth = async () => {
    try {
      const response = await axios.get(`${API_URL}/health`);
      setHealth(response.data);
    } catch (error) {
      console.error("Health check failed:", error);
      setHealth({ status: "ERROR", message: "Backend is not reachable" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>IMS - Inventory Management System</h1>
        <p>Welcome to the development environment!</p>

        {loading ? (
          <p>Checking backend connection...</p>
        ) : (
          <div className="health-status">
            <h2>Backend Status: {health?.status}</h2>
            <p>{health?.message}</p>
            {health?.timestamp && (
              <small>
                Last checked: {new Date(health.timestamp).toLocaleString()}
              </small>
            )}
          </div>
        )}

        <div className="links">
          <h3>Development Resources</h3>
          <ul>
            <li>Frontend: http://localhost:5173</li>
            <li>Backend API: http://localhost:5000</li>
            <li>Database: localhost:5432</li>
          </ul>
        </div>
      </header>
    </div>
  );
}

export default App;

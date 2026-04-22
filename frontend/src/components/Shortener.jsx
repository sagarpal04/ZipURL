import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Shortener() {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [shortId, setShortId] = useState("");
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [userUrls, setUserUrls] = useState([]);
  
  const [userInfo, setUserInfo] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const user = localStorage.getItem("userInfo");
    if (user) {
      const parsedUser = JSON.parse(user);
      setUserInfo(parsedUser);
      loadUserUrls(parsedUser.id);
    }
  }, []);

  const loadUserUrls = async (userId) => {
    try {
      const res = await axios.get(`http://localhost:5005/user/${userId}`);
      setUserUrls(res.data);
    } catch (err) {
      console.error("Could not load user history");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("userInfo");
    setUserInfo(null);
    navigate("/");
  };

  const handleSubmit = async () => {
    if (!url) return;
    setLoading(true);
    try {
      const payload = { url };
      if (userInfo) payload.userId = userInfo.id;

      const res = await axios.post("http://localhost:5005/shorten", payload);
      setShortUrl(res.data.shortUrl);
      setShortId(res.data.shortId);
      setStats(null);
      setUrl("");
      if (userInfo) loadUserUrls(userInfo.id);
    } catch (err) {
      alert("Error shortening url");
    } finally {
      setLoading(false);
    }
  };

  const loadStats = async () => {
    if (!shortId) return;
    try {
      const res = await axios.get(`http://localhost:5005/stats/${shortId}`);
      setStats(res.data);
    } catch (err) {
      alert("Error loading stats. Maybe no clicks yet?");
    }
  };

  return (
    <div className="page-container">
      <div className="dashboard-header">
        <h2 className="text-gradient" style={{ margin: 0 }}>ZipURL Dashboard</h2>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          {userInfo && <span style={{ color: "var(--text-secondary)" }}>Welcome, <strong style={{ color: "var(--text-primary)" }}>{userInfo.username}</strong></span>}
          <button onClick={handleLogout} className="btn btn-outline" style={{ padding: "8px 16px" }}>Logout</button>
        </div>
      </div>

      <div className="flex-center" style={{ minHeight: "auto", marginTop: "3rem" }}>
        <div className="glass-panel animate-fade-in-up" style={{ width: "100%", maxWidth: "800px" }}>
          
          <div style={{ display: "flex", gap: "1rem", marginBottom: "2rem" }}>
            <input
              type="url"
              className="form-control"
              placeholder="Paste your long URL here..."
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              style={{ flex: 1, padding: "16px", fontSize: "1.1rem" }}
            />
            <button onClick={handleSubmit} className="btn" disabled={loading} style={{ padding: "0 2rem" }}>
              {loading ? "Shortening..." : "Shorten"}
            </button>
          </div>

          {shortUrl && (
            <div style={{ background: "rgba(59, 130, 246, 0.1)", border: "1px solid rgba(59, 130, 246, 0.3)", padding: "1.5rem", borderRadius: "12px", marginBottom: "2rem" }}>
              <p style={{ color: "var(--text-secondary)", marginBottom: "0.5rem" }}>Your shortened link is ready!</p>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <a href={shortUrl} target="_blank" rel="noreferrer" style={{ fontSize: "1.25rem", fontWeight: "600" }}>{shortUrl}</a>
                <button onClick={loadStats} className="btn btn-outline" style={{ padding: "8px 16px" }}>
                  View Analytics
                </button>
              </div>
            </div>
          )}

          {stats && (
            <div className="animate-fade-in-up" style={{ marginTop: "3rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "1.5rem" }}>
                <div>
                  <h3 style={{ marginBottom: "0.5rem" }}>Analytics Overview</h3>
                  <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", wordBreak: "break-all" }}>Original: {stats.originalUrl}</p>
                </div>
                <div style={{ textAlign: "right" }}>
                  <span style={{ fontSize: "2.5rem", fontWeight: "800", color: "var(--accent)" }}>{stats.totalClicks}</span>
                  <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>Total Clicks</p>
                </div>
              </div>
              
              <div style={{ overflowX: "auto" }}>
                <table className="custom-table">
                  <thead>
                    <tr>
                      <th>Time</th>
                      <th>Country</th>
                      <th>City</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats.clicks.map((click, i) => (
                      <tr key={i}>
                        <td>{new Date(click.time).toLocaleString()}</td>
                        <td>{click.country}</td>
                        <td>{click.city}</td>
                      </tr>
                    ))}
                    {stats.clicks.length === 0 && (
                      <tr>
                        <td colSpan="3" style={{ textAlign: "center", padding: "2rem", color: "var(--text-secondary)" }}>
                          No clicks recorded yet. Share your link to gain traffic!
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
          
          {/* History Section */}
          {userInfo && userUrls.length > 0 && (
            <div className="animate-fade-in-up" style={{ marginTop: "3rem" }}>
              <h3 style={{ marginBottom: "1.5rem" }}>Your Recent Links</h3>
              <div style={{ overflowX: "auto" }}>
                <table className="custom-table">
                  <thead>
                    <tr>
                      <th>Original URL</th>
                      <th>Short Link</th>
                      <th>Clicks</th>
                    </tr>
                  </thead>
                  <tbody>
                    {userUrls.map((u, i) => (
                      <tr key={i}>
                        <td style={{ maxWidth: "200px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }} title={u.originalUrl}>
                          {u.originalUrl}
                        </td>
                        <td>
                          <a href={u.shortUrl} target="_blank" rel="noreferrer" style={{ color: "var(--accent)" }}>
                            {u.shortUrl}
                          </a>
                        </td>
                        <td style={{ fontWeight: "bold" }}>{u.clicksCount}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
          
        </div>
      </div>
    </div>
  );
}

export default Shortener;

import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const Dashboard = () => {

  const [profile, setProfile] = useState(null);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {

    const loadProfile = async () => {

      try {

        const res = await api.get("/profile");

        setProfile(res.data);

      } catch (err) {

        setError("Session expired");

        localStorage.removeItem("token");

        navigate("/login");
      }
    };

    loadProfile();

  }, []);

  const handleLogout = async () => {

    try {

      await api.post("/logout");

    } catch (e) {}

    localStorage.removeItem("token");

    navigate("/login");
  };

  if (!profile) return <p>Loading profile...</p>;

  return (

    <div>

      <h2>Dashboard</h2>

      <h3>Hello {profile.username}</h3>

      <p>{profile.message}</p>

      <p>Login Time: {profile.loginTimestamp}</p>

      <button onClick={handleLogout}>
        Logout
      </button>

    </div>
  );
};

export default Dashboard;
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

const Login = () => {

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [errorMsg, setErrorMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validate = () => {

    if (!formData.username || !formData.password) {
      return "All fields are required";
    }

    if (formData.password.length < 6) {
      return "Password must contain at least 6 characters";
    }

    return null;
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    const validationError = validate();

    if (validationError) {
      setErrorMsg(validationError);
      return;
    }

    try {

      setIsLoading(true);
      setErrorMsg("");

      const response = await api.post("/login", formData);

      localStorage.setItem("token", response.data.token);

      navigate("/dashboard");

    } catch (error) {

      setErrorMsg(
        error?.response?.data?.message ||
        "Login failed"
      );

    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>

      <h2>Login</h2>

      {errorMsg && <p>{errorMsg}</p>}

      <form onSubmit={handleSubmit}>

        <input
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
        />

        <button type="submit">
          {isLoading ? "Processing..." : "Login"}
        </button>

      </form>

    </div>
  );
};

export default Login;
import React, { useState, useEffect } from "react";
import InputField from "./Input";

export default function App() {
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");

  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  const clearAll = () => {
    setEmail("");
    setPassword("");
    setUsername("");
  };

  return (
    <div
      className={`min-h-screen flex items-center justify-center p-6 ${
        theme === "light" ? "bg-gray-100" : "bg-gray-900"
      }`}
    >
      <div
        className={`max-w-md w-full p-6 rounded-xl shadow-lg ${
          theme === "light" ? "bg-white" : "bg-gray-800"
        }`}
      >
        <div className="flex justify-between items-center mb-4">
          <h2
            className={`text-xl font-bold ${
              theme === "light" ? "text-gray-800" : "text-gray-200"
            }`}
          >
            Form Inputs
          </h2>
          <button
            onClick={toggleTheme}
            className={`px-4 py-2 rounded ${
              theme === "light"
                ? "bg-gray-800 text-white"
                : "bg-gray-200 text-gray-800"
            }`}
          >
            {theme === "light" ? "Dark Mode" : "Light Mode"}
          </button>
        </div>

       

        <InputField
          label="Email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          helperText="We'll never share your email."
          errorMessage={!email.includes("@") && email ? "Invalid email!" : ""}
          variant="outlined"
          size="md"
          clearable
          theme={theme}
        />

        <InputField
          label="Password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          errorMessage={password.length < 6 && password ? "Too short!" : ""}
          variant="filled"
          size="md"
          passwordToggle
          clearable
          theme={theme}
        />

        <InputField
          label="Username"
          placeholder="Type a username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          variant="ghost"
          size="lg"
          clearable
          theme={theme}
        />
        
        <button
          onClick={clearAll}
          className="mb-4 w-full px-4 py-2 rounded bg-red-500 text-white hover:bg-red-600 transition"
        >
          Clear All
        </button>
      </div>
    </div>
  );
}

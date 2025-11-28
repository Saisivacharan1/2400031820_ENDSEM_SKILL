import React, { useState } from "react";

// ------------------------
// Custom Hook: useForm
// ------------------------
function useForm(initialValues = {}, onSubmit = () => {}) {
  const [values, setValues] = useState(initialValues);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === "checkbox" ? checked : value;

    setValues((prev) => {
      const updated = { ...prev, [name]: newValue };
      console.log("[useForm] Input changed:", name, "=", newValue); // console log
      return updated;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("[useForm] Form submitted:", values); // console log
    onSubmit(values);
  };

  return { values, handleChange, handleSubmit, setValues };
}

// ------------------------
// Login Form
// ------------------------
function LoginForm() {
  const onLogin = (values) => {
    console.log("[LoginForm] Login submitted:", values);
    alert(`Login: ${values.email}`);
  };

  const { values, handleChange, handleSubmit } = useForm(
    { email: "", password: "" },
    onLogin
  );

  return (
    <form onSubmit={handleSubmit} style={formStyle}>
      <h2>Student Login</h2>

      <label>
        Email:
        <input
          name="email"
          type="email"
          value={values.email}
          onChange={handleChange}
          style={inputStyle}
        />
      </label>

      <label>
        Password:
        <input
          name="password"
          type="password"
          value={values.password}
          onChange={handleChange}
          style={inputStyle}
        />
      </label>

      <button style={buttonStyle}>Login</button>
    </form>
  );
}

// ------------------------
// Registration Form
// ------------------------
function RegistrationForm() {
  const onRegister = (values) => {
    console.log("[RegistrationForm] Register submitted:", values);
    alert(`Registered: ${values.firstName} ${values.lastName}`);
  };

  const { values, handleChange, handleSubmit } = useForm(
    { firstName: "", lastName: "", email: "", password: "", subscribe: false },
    onRegister
  );

  return (
    <form onSubmit={handleSubmit} style={formStyle}>
      <h2>Student Registration</h2>

      <label>
        First Name:
        <input
          name="firstName"
          value={values.firstName}
          onChange={handleChange}
          style={inputStyle}
        />
      </label>

      <label>
        Last Name:
        <input
          name="lastName"
          value={values.lastName}
          onChange={handleChange}
          style={inputStyle}
        />
      </label>

      <label>
        Email:
        <input
          name="email"
          type="email"
          value={values.email}
          onChange={handleChange}
          style={inputStyle}
        />
      </label>

      <label>
        Password:
        <input
          name="password"
          type="password"
          value={values.password}
          onChange={handleChange}
          style={inputStyle}
        />
      </label>

      <label style={{ marginTop: "10px" }}>
        <input
          type="checkbox"
          name="subscribe"
          checked={values.subscribe}
          onChange={handleChange}
        />
        Subscribe to newsletter
      </label>

      <button style={buttonStyle}>Register</button>
    </form>
  );
}

// ------------------------
// App Component
// ------------------------
export default function App() {
  return (
    <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
      <LoginForm />
      <RegistrationForm />
    </div>
  );
}

// Simple styling
const formStyle = {
  border: "1px solid #ccc",
  padding: "20px",
  borderRadius: "8px",
  width: "280px",
  display: "flex",
  flexDirection: "column",
  gap: "10px",
};

const inputStyle = {
  display: "block",
  padding: "8px",
  width: "100%",
  marginTop: "5px",
  borderRadius: "5px",
  border: "1px solid #888",
};

const buttonStyle = {
  padding: "10px",
  background: "#2563eb",
  color: "white",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
};

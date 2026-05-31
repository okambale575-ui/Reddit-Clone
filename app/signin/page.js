"use client";

import { useState } from "react";

export default function SignInPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
  if (!email || !password) {
    alert("Fill all fields");
    return;
  }

  const res = await fetch("/api/signin", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email,
      password,
    }),
  });

  const data = await res.json();

  if (!res.ok) {
    alert(data.error);
    return;
  }

  // SAVE USER
  localStorage.setItem(
    "user",
    JSON.stringify(data.user)
  );

  // REDIRECT
  window.location.href = "/";
};

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0f0f10",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: "400px",
          background: "#1a1a1b",
          padding: "30px",
          borderRadius: "16px",
          color: "white",
        }}
      >
        {/* LOGO */}
        <h1
          style={{
            textAlign: "center",
            marginBottom: "10px",
          }}
        >
          🟠 O-Reddit
        </h1>

        <p
          style={{
            textAlign: "center",
            color: "#b0b3b8",
            marginBottom: "30px",
          }}
        >
          Sign in to continue
        </p>

        {/* EMAIL */}
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            width: "100%",
            padding: "14px",
            marginBottom: "15px",
            borderRadius: "12px",
            border: "none",
            outline: "none",
            background: "#272729",
            color: "white",
            boxSizing: "border-box",
          }}
        />

        {/* PASSWORD */}
        <input
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: "100%",
            padding: "14px",
            marginBottom: "20px",
            borderRadius: "12px",
            border: "none",
            outline: "none",
            background: "#272729",
            color: "white",
            boxSizing: "border-box",
          }}
        />

        {/* LOGIN BUTTON */}
        <button
          onClick={handleLogin}
          style={{
            width: "100%",
            padding: "14px",
            border: "none",
            borderRadius: "12px",
            background: "#ff4500",
            color: "white",
            fontWeight: "bold",
            fontSize: "16px",
            cursor: "pointer",
          }}
        >
          Login
        </button>

        {/* SIGNUP LINK */}
        <p
          style={{
            textAlign: "center",
            marginTop: "20px",
            color: "#b0b3b8",
          }}
        >
          Don’t have an account?{" "}
          <a
            href="/signup"
            style={{
              color: "#ff4500",
              textDecoration: "none",
            }}
          >
            Sign Up
          </a>
        </p>
      </div>
    </div>
  );
}
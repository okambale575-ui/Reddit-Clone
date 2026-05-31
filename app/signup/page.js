"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import emailjs from "@emailjs/browser";

export default function SignUpPage() {

  const router = useRouter();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [otp, setOtp] = useState("");
  const [generatedOtp, setGeneratedOtp] = useState("");

  const [showOtpPage, setShowOtpPage] =
    useState(false);

  // EMAIL VALIDATION

  const emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const isEmailValid =
    emailPattern.test(email);

  // PASSWORD VALIDATION

  const passwordPattern =
    /^(?=.*[A-Z])(?=.*[0-9])(?=.*[\W_]).{8,}$/;

  const isPasswordValid =
    passwordPattern.test(password);

  // SIGNUP

  const handleSignUp = async () => {

    if (!username || !email || !password) {
      alert("Fill all fields");
      return;
    }

    if (!isEmailValid) {
      alert("Invalid Email");
      return;
    }

    if (!isPasswordValid) {
      alert("Weak Password");
      return;
    }

    const randomOtp = Math.floor(
      100000 + Math.random() * 900000
    );

    setGeneratedOtp(randomOtp.toString());

    emailjs
      .send(
        "service_emb957b",
        "template_wlebkk4",
        {
          otp_code: randomOtp,
          user_email: email,
        },
        "xc4voOmgx6PxvUiku"
      )
      .then(() => {
        alert("OTP Sent 📧");
        setShowOtpPage(true);
      })
      .catch((error) => {
        console.log(error);
        alert("OTP Error");
      });
  };

  // VERIFY OTP

  async function verifyOtp() {

  // WRONG OTP

  if (otp !== generatedOtp) {
    alert("Wrong OTP");
    return;
  }

  try {

    // API CALL

    const res = await fetch("/api/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        username,
        email,
        password,
      }),
    });

    // RESPONSE

    const data = await res.json();

    console.log(data);

    // ERROR

    if (!res.ok) {
      alert(data.error || "Signup failed");
      return;
    }

    // SAVE USER

    localStorage.setItem(
  "user",
  JSON.stringify({
    id: data.user.id,
    username: data.user.username,
    email: data.user.email,
    karma: data.user.karma,
  })
);

// WAIT SMALL TIME

setTimeout(() => {
  window.location.href = "/";
}, 500);

    // SUCCESS

    alert("Account Created 🚀");

    router.push("/");

  } catch (error) {

    console.log(error);

    alert("Something went wrong");
  }
}
  // OTP PAGE

  if (showOtpPage) {

    return (
      <div
        style={{
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "#0f1113",
        }}
      >

        <div
          style={{
            width: "400px",
            background: "#1a1a1b",
            padding: "30px",
            borderRadius: "15px",
            color: "white",
          }}
        >

          <h1>Verify OTP</h1>

          <p>
            OTP sent to:
            <br />
            {email}
          </p>

          <input
            type="text"
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            style={{
              width: "100%",
              padding: "12px",
              marginTop: "20px",
              borderRadius: "10px",
              border: "none",
              outline: "none",
            }}
          />

          <button
            onClick={verifyOtp}
            style={{
              width: "100%",
              padding: "12px",
              marginTop: "20px",
              background: "#ff4500",
              color: "white",
              border: "none",
              borderRadius: "20px",
              cursor: "pointer",
            }}
          >
            Verify OTP
          </button>

        </div>

      </div>
    );
  }

  // SIGNUP PAGE

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#0f1113",
      }}
    >

      <div
        style={{
          width: "400px",
          background: "#1a1a1b",
          padding: "30px",
          borderRadius: "15px",
          color: "white",
        }}
      >

        <h1>Create Account</h1>

        {/* USERNAME */}

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "20px",
            borderRadius: "10px",
            border: "none",
            outline: "none",
          }}
        />

        {/* EMAIL */}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "10px",
            borderRadius: "10px",
            outline: "none",
            border: email === ""
              ? "2px solid transparent"
              : isEmailValid
              ? "2px solid green"
              : "2px solid red",
          }}
        />

        {/* PASSWORD */}

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "10px",
            borderRadius: "10px",
            outline: "none",
            border: password === ""
              ? "2px solid transparent"
              : isPasswordValid
              ? "2px solid green"
              : "2px solid red",
          }}
        />

        <p
          style={{
            fontSize: "12px",
            color: "#999",
            marginTop: "10px",
          }}
        >
          Password needs:
          <br />
          • 8 characters
          <br />
          • 1 uppercase letter
          <br />
          • 1 number
          <br />
          • 1 special character
        </p>

        {/* SIGNUP BUTTON */}

        <button
          onClick={handleSignUp}
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "20px",
            background: "#ff4500",
            color: "white",
            border: "none",
            borderRadius: "20px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          Sign Up
        </button>

      </div>

    </div>
  );
}
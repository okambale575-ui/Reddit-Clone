"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Navbar() {

  const [user, setUser] = useState(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {

    const storedUser =
      localStorage.getItem("user");

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

  }, []);

  const karma = user?.karma || 0;

  const logout = () => {

    localStorage.removeItem("user");

    window.location.href = "/signin";

  };

  return (

    <div
      style={{
        height: "60px",
        background: "#1a1a1b",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 20px",
        borderBottom: "1px solid #343536",
        gap: "20px",
      }}
    >

      {/* LEFT */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "20px",
          minWidth: "220px",
        }}
      >

        <Link
          href="/"
          style={{
            color: "#ff4500",
            textDecoration: "none",
            fontWeight: "bold",
            fontSize: "28px",
          }}
        >
          O-Reddit
        </Link>

        <Link
          href="/"
          style={{
            color: "white",
            textDecoration: "none",
            fontWeight: "bold",
          }}
        >
          Home
        </Link>

      </div>

      {/* SEARCH */}
      <form
        action="/search"
        method="GET"
        style={{
          flex: 1,
          maxWidth: "600px",
        }}
      >

        <input
          type="text"
          name="q"
          placeholder="Search Reddit"
          style={{
            width: "100%",
            padding: "12px",
            borderRadius: "25px",
            border: "1px solid #343536",
            background: "#272729",
            color: "white",
            outline: "none",
          }}
        />

      </form>

      {/* RIGHT */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
        }}
      >

        {!user ? (

          <>
          
            <Link
              href="/signin"
              style={{
                padding: "10px 18px",
                borderRadius: "20px",
                textDecoration: "none",
                backgroundColor: "white",
                color: "black",
                fontWeight: "bold",
              }}
            >
              Sign In
            </Link>

            <Link
              href="/signup"
              style={{
                padding: "10px 18px",
                borderRadius: "20px",
                textDecoration: "none",
                backgroundColor: "#ff4500",
                color: "white",
                fontWeight: "bold",
              }}
            >
              Sign Up
            </Link>

          </>

        ) : (

          <>

            <Link
              href="/create-community"
              style={{
                padding: "10px 18px",
                borderRadius: "20px",
                textDecoration: "none",
                backgroundColor: "#272729",
                color: "white",
                fontWeight: "bold",
              }}
            >
              Create Community
            </Link>

            <Link
              href="/create-post"
              style={{
                padding: "10px 18px",
                borderRadius: "20px",
                textDecoration: "none",
                backgroundColor: "#ff4500",
                color: "white",
                fontWeight: "bold",
              }}
            >
              + Create Post
            </Link>

            {/* PROFILE */}
            <div
              style={{
                position: "relative",
              }}
            >

              <button
                onClick={() => setOpen(!open)}
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  border: "none",
                  background: "#ff4500",
                  color: "white",
                  fontWeight: "bold",
                  cursor: "pointer",
                  fontSize: "16px",
                }}
              >
                {user.username
                  ?.charAt(0)
                  ?.toUpperCase()}
              </button>

              {/* DROPDOWN */}
              {open && (

                <div
                  style={{
                    position: "absolute",
                    right: 0,
                    top: "50px",
                    width: "220px",
                    background: "#1a1a1b",
                    border: "1px solid #343536",
                    borderRadius: "12px",
                    padding: "15px",
                    color: "white",
                    zIndex: 100,
                  }}
                >

                  <h3
                    style={{
                      marginTop: 0,
                    }}
                  >
                    u/{user.username}
                  </h3>

                  <p>
                    Karma: {karma}
                  </p>

                  <Link
                    href="/profile"
                    style={{
                      display: "block",
                      color: "white",
                      marginBottom: "10px",
                      textDecoration: "none",
                    }}
                  >
                    My Profile
                  </Link>

                  <button
                    onClick={logout}
                    style={{
                      width: "100%",
                      padding: "10px",
                      border: "none",
                      borderRadius: "10px",
                      background: "#ff4500",
                      color: "white",
                      cursor: "pointer",
                      fontWeight: "bold",
                    }}
                  >
                    Logout
                  </button>

                </div>

              )}

            </div>

          </>

        )}

      </div>

    </div>

  );

}
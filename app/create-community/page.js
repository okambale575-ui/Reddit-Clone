"use client";

import { useState } from "react";

export default function CreateCommunityPage() {

  const [loading, setLoading] =
    useState(false);

  return (

    <div
      style={{
        minHeight: "100vh",
        background: "#0f0f10",
        color: "white",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
      }}
    >

      <div
        style={{
          width: "100%",
          maxWidth: "600px",
          background: "#1a1a1b",
          padding: "30px",
          borderRadius: "16px",
          border: "1px solid #343536",
        }}
      >

        {/* TITLE */}
        <h1
          style={{
            marginBottom: "25px",
            fontSize: "32px",
          }}
        >
          Create Community
        </h1>

        {/* FORM */}
        <form
          action="/api/community/create"
          method="POST"
          onSubmit={() => setLoading(true)}
        >

          {/* COMMUNITY NAME */}
          <div
            style={{
              marginBottom: "20px",
            }}
          >

            <label>
              Community Name
            </label>

            <input
              type="text"
              name="name"
              placeholder="Gaming Community"
              required
              style={{
                width: "100%",
                marginTop: "8px",
                padding: "14px",
                borderRadius: "10px",
                border: "1px solid #343536",
                background: "#272729",
                color: "white",
                outline: "none",
              }}
            />

          </div>

          {/* SLUG */}
          <div
            style={{
              marginBottom: "20px",
            }}
          >

            <label>
              Community Slug
            </label>

            <input
              type="text"
              name="slug"
              placeholder="gaming"
              required
              style={{
                width: "100%",
                marginTop: "8px",
                padding: "14px",
                borderRadius: "10px",
                border: "1px solid #343536",
                background: "#272729",
                color: "white",
                outline: "none",
              }}
            />

            <p
              style={{
                color: "#888",
                marginTop: "6px",
                fontSize: "14px",
              }}
            >
              Your community URL:
              /r/gaming
            </p>

          </div>

          {/* DESCRIPTION */}
          <div
            style={{
              marginBottom: "20px",
            }}
          >

            <label>
              Description
            </label>

            <textarea
              name="description"
              placeholder="Tell people about your community..."
              required
              rows={5}
              style={{
                width: "100%",
                marginTop: "8px",
                padding: "14px",
                borderRadius: "10px",
                border: "1px solid #343536",
                background: "#272729",
                color: "white",
                outline: "none",
                resize: "none",
              }}
            />

          </div>

          {/* MIN KARMA */}
          <div
            style={{
              marginBottom: "30px",
            }}
          >

            <label>
              Minimum Karma
            </label>

            <input
              type="number"
              name="minKarma"
              placeholder="0"
              defaultValue={0}
              style={{
                width: "100%",
                marginTop: "8px",
                padding: "14px",
                borderRadius: "10px",
                border: "1px solid #343536",
                background: "#272729",
                color: "white",
                outline: "none",
              }}
            />

          </div>

          {/* BUTTON */}
          <button
            type="submit"
            disabled={loading}
            style={{
              width: "100%",
              padding: "15px",
              border: "none",
              borderRadius: "30px",
              background: "#ff4500",
              color: "white",
              fontWeight: "bold",
              fontSize: "16px",
              cursor: "pointer",
            }}
          >

            {loading
              ? "Creating..."
              : "Create Community"}

          </button>

        </form>

      </div>

    </div>

  );

}
import { cookies } from "next/headers";

export default async function EditProfilePage() {

  const cookieStore =
    await cookies();

  const userCookie =
    cookieStore.get("user");

  if (!userCookie) {

    return (

      <div
        style={{
          color: "white",
          padding: "30px",
        }}
      >
        Login first
      </div>

    );

  }

  const user =
    JSON.parse(userCookie.value);

  return (

    <div
      style={{
        maxWidth: "700px",
        margin: "40px auto",
        background: "#1a1a1b",
        padding: "25px",
        borderRadius: "15px",
        color: "white",
        border: "1px solid #343536",
      }}
    >

      <h1>
        Edit Profile
      </h1>

      <form
        action="/api/profile/update"
        method="POST"
      >

        {/* USERNAME */}
        <input
          type="text"
          name="username"
          defaultValue={user.username}
          placeholder="Username"
          required
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "20px",
            borderRadius: "10px",
            border: "1px solid gray",
            background: "#111",
            color: "white",
          }}
        />

        {/* PROFILE IMAGE */}
        <input
          type="text"
          name="image"
          defaultValue={user.image || ""}
          placeholder="Profile Image URL"
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "15px",
            borderRadius: "10px",
            border: "1px solid gray",
            background: "#111",
            color: "white",
          }}
        />

        {/* BIO */}
        <textarea
          name="bio"
          defaultValue={user.bio || ""}
          placeholder="Bio"
          rows="5"
          style={{
            width: "100%",
            padding: "12px",
            marginTop: "15px",
            borderRadius: "10px",
            border: "1px solid gray",
            background: "#111",
            color: "white",
          }}
        />

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "14px",
            marginTop: "20px",
            background: "#ff4500",
            color: "white",
            border: "none",
            borderRadius: "10px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Save Changes
        </button>

      </form>

    </div>

  );

}
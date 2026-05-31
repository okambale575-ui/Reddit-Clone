import prisma from "../../lib/prisma";

export default async function CreatePostPage() {

  // GET COMMUNITIES
  const communities =
    await prisma.community.findMany();

  return (

    <div
      style={{
        minHeight: "100vh",
        background: "#0f0f10",
        color: "white",
        padding: "30px",
      }}
    >

      <div
        style={{
          maxWidth: "700px",
          margin: "auto",
          background: "#1a1a1b",
          padding: "20px",
          borderRadius: "15px",
        }}
      >

        <h1>Create Post</h1>

        <form
          action="/api/post/create"
          method="POST"
        >

          {/* TITLE */}
          <input
            type="text"
            name="title"
            placeholder="Post title"
            required
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "15px",
              borderRadius: "10px",
              border: "1px solid gray",
              background: "#111",
              color: "white",
            }}
          />

          <input
            type="text"
            name="image"
            placeholder="Image URL"
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "15px",
              borderRadius: "10px",
              border: "1px solid gray",
              background: "#111",
              color: "white",
            }}
          />

          <select
            name="flair"
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "15px",
              borderRadius: "10px",
              background: "#111",
              color: "white",
              border: "1px solid gray",
            }}
          >

            <option value="">
              Select Flair
            </option>

            <option value="Discussion">
              Discussion
            </option>

            <option value="Meme">
              Meme
            </option>

            <option value="News">
              News
            </option>

            <option value="Help">
              Help
            </option>

            <option value="Question">
              Question
            </option>

          </select>

          {/* CONTENT */}
          <textarea
            name="content"
            placeholder="Write something..."
            rows="8"
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "15px",
              borderRadius: "10px",
              border: "1px solid gray",
              background: "#111",
              color: "white",
            }}
          />

          {/* COMMUNITY */}
          <select
            name="communityId"
            required
            style={{
              width: "100%",
              padding: "12px",
              marginBottom: "20px",
              borderRadius: "10px",
              background: "#111",
              color: "white",
              border: "1px solid gray",
            }}
          >

            <option value="">
              Select Community
            </option>

            {communities.map((community) => (

              <option
                key={community.id}
                value={community.id}
              >
                r/{community.slug}
              </option>

            ))}

          </select>

          {/* BUTTON */}
          <button
            type="submit"
            style={{
              width: "100%",
              padding: "14px",
              background: "#ff4500",
              color: "white",
              border: "none",
              borderRadius: "10px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            Create Post
          </button>

        </form>

      </div>

    </div>
  );
}
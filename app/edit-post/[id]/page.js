import prisma from "../../../lib/prisma";

export default async function EditPostPage({
  params,
}) {

  // NEXTJS 16 FIX
  const resolvedParams =
    await params;

  // GET POST
  const post =
    await prisma.post.findUnique({

      where: {
        id: parseInt(
          resolvedParams.id
        ),
      },

    });

  // NOT FOUND
  if (!post) {

    return (

      <div
        style={{
          color: "white",
          padding: "30px",
        }}
      >
        Post not found
      </div>

    );

  }

  return (

    <div
      style={{
        maxWidth: "700px",
        margin: "30px auto",
        color: "white",
      }}
    >

      <div
        style={{
          background: "#1a1a1b",
          padding: "20px",
          borderRadius: "15px",
          border: "1px solid #343536",
        }}
      >

        <h1>
          Edit Post
        </h1>

        <form
          action="/api/post/edit"
          method="POST"
        >

          {/* POST ID */}
          <input
            type="hidden"
            name="postId"
            value={post.id}
          />

          {/* TITLE */}
          <input
            type="text"
            name="title"
            defaultValue={post.title}
            required
            style={{
              width: "100%",
              padding: "12px",
              marginTop: "20px",
              borderRadius: "10px",
              background: "#111",
              color: "white",
              border: "1px solid gray",
            }}
          />

          {/* CONTENT */}
          <textarea
            name="content"
            defaultValue={post.content}
            rows="8"
            style={{
              width: "100%",
              padding: "12px",
              marginTop: "15px",
              borderRadius: "10px",
              background: "#111",
              color: "white",
              border: "1px solid gray",
            }}
          />

          {/* IMAGE */}
          <input
            type="text"
            name="image"
            defaultValue={post.image || ""}
            placeholder="Image URL"
            style={{
              width: "100%",
              padding: "12px",
              marginTop: "15px",
              borderRadius: "10px",
              background: "#111",
              color: "white",
              border: "1px solid gray",
            }}
          />

          {/* BUTTON */}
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

    </div>

  );

}
import prisma from "../../../lib/prisma";

export default async function CommunityPage({
  params,
}) {

  // NEXTJS 16 FIX
  const resolvedParams =
    await params;

  const slug =
    resolvedParams.slug;

  // GET COMMUNITY
  const community =
    await prisma.community.findUnique({

      where: {
        slug: slug,
      },

      include: {

        members: true,

        posts: {

          include: {

            votes: true,

            comments: {

              where: {
                parentId: null,
              },

              include: {

                user: true,

                commentVotes: true,

                replies: {

                  include: {

                    user: true,

                    commentVotes: true,

                  },

                },

              },

            },

          },

        },

      },

    });

  // COMMUNITY NOT FOUND
  if (!community) {

    return (

      <div
        style={{
          color: "white",
          padding: "20px",
        }}
      >
        Community not found
      </div>

    );

  }

  return (

    <div
      style={{
        display: "flex",
        gap: "20px",
        padding: "20px",
        color: "white",
        background: "#0f0f10",
      }}
    >

      {/* LEFT SIDE */}
      <div
        style={{
          flex: 3,
        }}
      >

        {/* COMMUNITY INFO */}
        <h1>
          r/{community.slug}
        </h1>

        <h2>
          {community.name}
        </h2>

        <p>
          {community.description}
        </p>

        <p>
          Minimum Karma:
          {" "}
          {community.minKarma}
        </p>

        <p>
          Members:
          {" "}
          {community.members.length}
        </p>

        <hr
          style={{
            margin: "20px 0",
          }}
        />

        {/* POSTS */}
        {community.posts.length === 0 ? (

          <p>
            No posts yet
          </p>

        ) : (

          community.posts.map((post) => {

            // POST SCORE
            const score =
              post.votes.reduce(
                (sum, vote) =>
                  sum + vote.value,
                0
              );

            return (

              <div
                key={post.id}
                style={{
                  border: "1px solid gray",
                  padding: "15px",
                  marginBottom: "20px",
                  borderRadius: "10px",
                  background: "#1a1a1b",
                }}
              >

                {/* POST HEADER */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    marginBottom: "10px",
                  }}
                >

                  {post.flair && (

                    <span
                      style={{
                        background: "#ff4500",
                        padding: "4px 10px",
                        borderRadius: "20px",
                        fontSize: "12px",
                        fontWeight: "bold",
                      }}
                    >
                      {post.flair}
                    </span>

                  )}

                 <a
                  href={`/post/${post.id}`}
                  style={{
                    color: "white",
                    textDecoration: "none",
                  }}
                >

                  <h3>
                    {post.title}
                  </h3>

                </a>

                </div>

                {/* CONTENT */}
                <p>
                  {post.content}
                </p>

                {/* IMAGE */}
                {post.image && (

                  <img
                    src={post.image}
                    alt="post"
                    style={{
                      width: "100%",
                      borderRadius: "12px",
                      marginTop: "15px",
                      maxHeight: "500px",
                      objectFit: "cover",
                    }}
                  />

                )}

                {/* EDIT + DELETE */}
                <div
                  style={{
                    display: "flex",
                    gap: "10px",
                    marginTop: "15px",
                    marginBottom: "15px",
                  }}
                >

                  {/* EDIT */}
                  <a
                    href={`/edit-post/${post.id}`}
                    style={{
                      background: "#272729",
                      padding: "8px 14px",
                      borderRadius: "8px",
                      color: "white",
                      textDecoration: "none",
                      fontSize: "14px",
                    }}
                  >
                    ✏️ Edit
                  </a>

                  {/* DELETE */}
                  <form
                    action="/api/post/delete"
                    method="POST"
                  >

                    <input
                      type="hidden"
                      name="postId"
                      value={post.id}
                    />

                    <button
                      type="submit"
                      style={{
                        background: "#ff0000",
                        padding: "8px 14px",
                        borderRadius: "8px",
                        color: "white",
                        border: "none",
                        cursor: "pointer",
                        fontSize: "14px",
                      }}
                    >
                      🗑 Delete
                    </button>

                  </form>

                </div>

                {/* VOTES + COMMENTS */}
                <div
                  style={{
                    display: "flex",
                    gap: "10px",
                    alignItems: "center",
                    marginTop: "10px",
                    marginBottom: "15px",
                  }}
                >

                  {/* UPVOTE */}
                  <form
                    action="/api/vote"
                    method="POST"
                  >

                    <input
                      type="hidden"
                      name="postId"
                      value={post.id}
                    />

                    <input
                      type="hidden"
                      name="value"
                      value="1"
                    />

                    <button type="submit">
                      👍
                    </button>

                  </form>

                  {/* DOWNVOTE */}
                  <form
                    action="/api/vote"
                    method="POST"
                  >

                    <input
                      type="hidden"
                      name="postId"
                      value={post.id}
                    />

                    <input
                      type="hidden"
                      name="value"
                      value="-1"
                    />

                    <button type="submit">
                      👎
                    </button>

                  </form>

                  {/* SCORE */}
                  <span>
                    Score: {score}
                  </span>

                  {/* COMMENTS */}
                  <span>
                    💬 {post.comments.length}
                  </span>

                </div>

                {/* COMMENT BOX */}
                <form
                  action="/api/comment/create"
                  method="POST"
                >

                  <input
                    type="hidden"
                    name="postId"
                    value={post.id}
                  />

                  <textarea
                    name="text"
                    placeholder="Write comment..."
                    required
                    style={{
                      width: "100%",
                      padding: "10px",
                      borderRadius: "8px",
                      marginBottom: "10px",
                      background: "#111",
                      color: "white",
                      border: "1px solid gray",
                    }}
                  />

                  <button
                    type="submit"
                    style={{
                      padding: "8px 15px",
                      background: "#ff4500",
                      color: "white",
                      border: "none",
                      borderRadius: "8px",
                      cursor: "pointer",
                    }}
                  >
                    Comment
                  </button>

                </form>

              </div>

            );

          })

        )}

      </div>

      {/* SIDEBAR */}
      <div
        style={{
          flex: 1,
        }}
      >

        <div
          style={{
            background: "#1a1a1b",
            padding: "20px",
            borderRadius: "12px",
            border: "1px solid #343536",
            position: "sticky",
            top: "20px",
          }}
        >

          <h3>
            About Community
          </h3>

          <p>
            {community.description}
          </p>

          <hr
            style={{
              margin: "15px 0",
              borderColor: "#343536",
            }}
          />

          <p>
            👥 Members:
            {" "}
            {community.members.length}
          </p>

          <p
            style={{
              color: "#46d160",
              fontWeight: "bold",
            }}
          >
            🟢
            {" "}
            {
              Math.floor(
                community.members.length * (Math.random() * 0.4 + 0.1)
              ) 
            }
            {" "}
            online
          </p>

          <p>
            ⭐ Minimum Karma:
            {" "}
            {community.minKarma}
          </p>

          <p>
            📝 Posts:
            {" "}
            {community.posts.length}
          </p>

        </div>

      </div>

    </div>

  );

}
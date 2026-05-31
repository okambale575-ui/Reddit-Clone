import prisma from "../../../lib/prisma";

export default async function PostPage({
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

      include: {

        user: true,

        community: true,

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

  // POST SCORE
  const score =
    post.votes.reduce(
      (sum, vote) =>
        sum + vote.value,
      0
    );

  return (

    <div
      style={{
        maxWidth: "900px",
        margin: "30px auto",
        color: "white",
      }}
    >

      {/* POST CARD */}
      <div
        style={{
          background: "#1a1a1b",
          padding: "20px",
          borderRadius: "15px",
          border: "1px solid #343536",
        }}
      >

        {/* COMMUNITY */}
        <p
          style={{
            color: "#b0b3b8",
            marginBottom: "10px",
          }}
        >
          r/{post.community.slug}
        </p>

        {/* TITLE */}
        <h1>
          {post.title}
        </h1>

        {/* USER */}
        <p
          style={{
            color: "#b0b3b8",
          }}
        >
          Posted by u/
          {post.user.username}
        </p>

        {/* CONTENT */}
        <p
          style={{
            marginTop: "20px",
            lineHeight: "28px",
          }}
        >
          {post.content}
        </p>

        {/* IMAGE */}
        {post.image && (

          <img
            src={post.image}
            alt="post"
            style={{
              width: "100%",
              marginTop: "20px",
              borderRadius: "15px",
              maxHeight: "500px",
              objectFit: "cover",
            }}
          />

        )}

        {/* ACTIONS */}
        <div
          style={{
            display: "flex",
            gap: "15px",
            marginTop: "20px",
            alignItems: "center",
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

      </div>

      {/* COMMENTS SECTION */}
      <div
        style={{
          marginTop: "30px",
        }}
      >

        <h2>
          Comments
        </h2>

        {/* COMMENT FORM */}
        <form
          action="/api/comment/create"
          method="POST"
          style={{
            marginTop: "20px",
          }}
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
              padding: "12px",
              borderRadius: "10px",
              background: "#111",
              color: "white",
              border: "1px solid gray",
              marginBottom: "10px",
            }}
          />

          <button
            type="submit"
            style={{
              padding: "10px 16px",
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

        {/* COMMENTS */}
        <div
          style={{
            marginTop: "30px",
          }}
        >

          {post.comments.length === 0 ? (

            <p>
              No comments yet
            </p>

          ) : (

            post.comments.map((comment) => {

              const commentScore =
                comment.commentVotes.reduce(
                  (sum, vote) =>
                    sum + vote.value,
                  0
                );

              return (

                <div
                  key={comment.id}
                  style={{
                    background: "#1a1a1b",
                    padding: "15px",
                    borderRadius: "12px",
                    marginBottom: "15px",
                    border: "1px solid #343536",
                  }}
                >

                  {/* USER */}
                  <b>
                    u/{comment.user?.username}
                  </b>

                  {/* TEXT */}
                  <p
                    style={{
                      marginTop: "10px",
                    }}
                  >
                    {comment.text}
                  </p>

                  {/* COMMENT ACTIONS */}
                  <div
                    style={{
                      display: "flex",
                      gap: "10px",
                      alignItems: "center",
                      marginTop: "10px",
                    }}
                  >

                    {/* UPVOTE */}
                    <form
                      action="/api/comment/vote"
                      method="POST"
                    >

                      <input
                        type="hidden"
                        name="commentId"
                        value={comment.id}
                      />

                      <input
                        type="hidden"
                        name="value"
                        value="1"
                      />

                      <button
                        type="submit"
                        style={{
                          background: "transparent",
                          border: "none",
                          color: "white",
                          cursor: "pointer",
                        }}
                      >
                        👍
                      </button>

                    </form>

                    {/* DOWNVOTE */}
                    <form
                      action="/api/comment/vote"
                      method="POST"
                    >

                      <input
                        type="hidden"
                        name="commentId"
                        value={comment.id}
                      />

                      <input
                        type="hidden"
                        name="value"
                        value="-1"
                      />

                      <button
                        type="submit"
                        style={{
                          background: "transparent",
                          border: "none",
                          color: "white",
                          cursor: "pointer",
                        }}
                      >
                        👎
                      </button>

                    </form>

                    {/* SCORE */}
                    <span>
                      {commentScore}
                    </span>

                  </div>

                  {/* REPLY FORM */}
                  <form
                    action="/api/comment/create"
                    method="POST"
                    style={{
                      marginTop: "15px",
                    }}
                  >

                    <input
                      type="hidden"
                      name="postId"
                      value={post.id}
                    />

                    <input
                      type="hidden"
                      name="parentId"
                      value={comment.id}
                    />

                    <textarea
                      name="text"
                      placeholder="Write reply..."
                      required
                      style={{
                        width: "100%",
                        padding: "10px",
                        borderRadius: "8px",
                        background: "#111",
                        color: "white",
                        border: "1px solid gray",
                        marginTop: "10px",
                      }}
                    />

                    <button
                      type="submit"
                      style={{
                        marginTop: "10px",
                        padding: "8px 14px",
                        background: "#ff4500",
                        color: "white",
                        border: "none",
                        borderRadius: "8px",
                        cursor: "pointer",
                      }}
                    >
                      Reply
                    </button>

                  </form>

                  {/* REPLIES */}
                  {comment.replies.length > 0 && (

                    <div
                      style={{
                        marginTop: "20px",
                        marginLeft: "30px",
                        borderLeft: "2px solid #343536",
                        paddingLeft: "15px",
                      }}
                    >

                      {comment.replies.map((reply) => (

                        <div
                          key={reply.id}
                          style={{
                            marginBottom: "20px",
                          }}
                        >

                          {/* USER */}
                          <b>
                            u/{reply.user?.username}
                          </b>

                          {/* TEXT */}
                          <p
                            style={{
                              marginTop: "8px",
                            }}
                          >
                            {reply.text}
                          </p>

                        </div>

                      ))}

                    </div>

                  )}

                </div>

              );

            })

          )}

        </div>

      </div>

    </div>

  );

}
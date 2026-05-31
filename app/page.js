import prisma from "../lib/prisma";
import Link from "next/link";

export default async function HomePage() {

  // GET POSTS
  const posts =
    await prisma.post.findMany({

      include: {
        votes: true,
        user: true,
        community: true,
        comments: true,
      },

    });

  // TRENDING SORT
  const sortedPosts =
    posts.sort((a, b) => {

      const aVotes =
        a.votes.reduce(
          (sum, vote) =>
            sum + vote.value,
          0
        );

      const bVotes =
        b.votes.reduce(
          (sum, vote) =>
            sum + vote.value,
          0
        );

      return bVotes - aVotes;
    });

  return (

    <div
      style={{
        minHeight: "100vh",
        background: "#0f0f10",
        color: "white",
        padding: "20px",
      }}
    >

      <div
        style={{
          maxWidth: "800px",
          margin: "auto",
        }}
      >

        <h1
          style={{
            marginBottom: "20px",
          }}
        >
          Trending Posts 🔥
        </h1>

        {sortedPosts.length === 0 ? (

          <p>No posts yet</p>

        ) : (

          sortedPosts.map((post) => {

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
                  background: "#1a1a1b",
                  padding: "20px",
                  borderRadius: "15px",
                  marginBottom: "20px",
                  border: "1px solid #343536",
                }}
              >

                {/* COMMUNITY */}
                <Link
                  href={`/r/${post.community.slug}`}
                  style={{
                    color: "#ff4500",
                    textDecoration: "none",
                    fontSize: "14px",
                  }}
                >
                  r/{post.community.slug}
                </Link>

                {/* TITLE */}
                <h2
                  style={{
                    marginTop: "10px",
                  }}
                >
                  {post.title}
                </h2>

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

                {/* INFO */}
                <div
                  style={{
                    display: "flex",
                    gap: "15px",
                    marginTop: "15px",
                    color: "#b0b3b8",
                  }}
                >

                  <span>
                    ⬆️ {score}
                  </span>

                  <span>
                    💬 {post.comments.length}
                  </span>

                  <span>
                    Posted by u/
                    {post.user.username}
                  </span>

                </div>

              </div>

            );

          })

        )}

      </div>

    </div>
  );
}
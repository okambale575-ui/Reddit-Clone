import prisma from "../../lib/prisma";
import { cookies } from "next/headers";
import Link from "next/link";

export default async function ProfilePage() {

  const cookieStore =
    await cookies();

  const userCookie =
    cookieStore.get("user");

  // LOGIN CHECK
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

  const currentUser =
    JSON.parse(userCookie.value);

  // GET USER
  const user =
    await prisma.user.findUnique({

      where: {
        id: currentUser.id,
      },

      include: {

        posts: {
          include: {
            community: true,
            votes: true,
          },
        },

        comments: true,

      },

    });

  if (!user) {

    return (

      <div
        style={{
          color: "white",
          padding: "30px",
        }}
      >
        User not found
      </div>

    );

  }

  return (

    <div
      style={{
        maxWidth: "1000px",
        margin: "30px auto",
        color: "white",
      }}
    >

      {/* PROFILE CARD */}
      <div
        style={{
          background: "#1a1a1b",
          padding: "25px",
          borderRadius: "15px",
          border: "1px solid #343536",
          marginBottom: "30px",
        }}
      >

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "20px",
          }}
        >

          {/* PROFILE IMAGE */}
          {user.image ? (

            <img
              src={user.image}
              alt="profile"
              style={{
                width: "90px",
                height: "90px",
                borderRadius: "50%",
                objectFit: "cover",
              }}
            />

          ) : (

            <div
              style={{
                width: "90px",
                height: "90px",
                borderRadius: "50%",
                background: "#ff4500",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "35px",
                fontWeight: "bold",
              }}
            >
              {user.username?.charAt(0).toUpperCase()}
            </div>

          )}

          <div>

            <h1>
              u/{user.username}
            </h1>

            <p
              style={{
                color: "#b0b3b8",
              }}
            >
              {user.email}
            </p>

            <p>
              ⭐ Karma: {user.karma}
            </p>

            <p>
              📝 Posts: {user.posts.length}
            </p>

            <p>
              💬 Comments: {user.comments.length}
            </p>

          </div>

        </div>

        <Link
          href="/edit-profile"
          style={{
            display: "inline-block",
            marginTop: "20px",
            padding: "10px 16px",
            background: "#ff4500",
            color: "white",
            textDecoration: "none",
            borderRadius: "10px",
            fontWeight: "bold",
          }}
        >
          Edit Profile
        </Link>

      </div>

      {/* USER POSTS */}
      <h2
        style={{
          marginBottom: "20px",
        }}
      >
        My Posts
      </h2>

      {user.posts.length === 0 ? (

        <p>No posts yet</p>

      ) : (

        user.posts.map((post) => {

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
                border: "1px solid #343536",
                marginBottom: "20px",
              }}
            >

              <p
                style={{
                  color: "#b0b3b8",
                }}
              >
                r/{post.community.slug}
              </p>

              <h3>
                {post.title}
              </h3>

              <p>
                {post.content}
              </p>

              {post.image && (

                <img
                  src={post.image}
                  alt="post"
                  style={{
                    width: "100%",
                    marginTop: "15px",
                    borderRadius: "12px",
                    maxHeight: "400px",
                    objectFit: "cover",
                  }}
                />

              )}

              <div
                style={{
                  marginTop: "15px",
                  display: "flex",
                  gap: "15px",
                }}
              >

                <span>
                  👍 {score}
                </span>

                <Link
                  href={`/post/${post.id}`}
                  style={{
                    color: "#ff4500",
                    textDecoration: "none",
                  }}
                >
                  Open Post
                </Link>

              </div>

            </div>

          );

        })

      )}

    </div>

  );

}
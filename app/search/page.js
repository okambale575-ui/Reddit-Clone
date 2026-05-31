import prisma from "../../lib/prisma";

export default async function SearchPage({
  searchParams,
}) {

  const resolvedSearchParams =
    await searchParams;

  const query =
    resolvedSearchParams.q || "";

  const posts =
    await prisma.post.findMany({

      where: {
        OR: [

          {
            title: {
              contains: query,
              mode: "insensitive",
            },
          },

          {
            content: {
              contains: query,
              mode: "insensitive",
            },
          },

        ],
      },

      include: {
        community: true,
        user: true,
      },

    });

  return (

    <div
      style={{
        maxWidth: "800px",
        margin: "30px auto",
        color: "white",
      }}
    >

      <h1>
        Search Results
      </h1>

      <p>
        Results for:
        {" "}
        <b>{query}</b>
      </p>

      <div
        style={{
          marginTop: "20px",
        }}
      >

        {posts.length === 0 ? (

          <p>
            No results found
          </p>

        ) : (

          posts.map((post) => (

            <a
              key={post.id}
              href={`/post/${post.id}`}
              style={{
                display: "block",
                background: "#1a1a1b",
                padding: "20px",
                borderRadius: "12px",
                marginBottom: "15px",
                textDecoration: "none",
                color: "white",
                border: "1px solid #343536",
              }}
            >

              <p
                style={{
                  color: "#818384",
                }}
              >
                r/{post.community.slug}
              </p>

              <h2>
                {post.title}
              </h2>

              <p>
                {post.content}
              </p>

            </a>

          ))

        )}

      </div>

    </div>

  );

}
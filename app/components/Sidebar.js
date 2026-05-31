import Link from "next/link";

export default function Sidebar() {

  const communities = [

 {
  name: "gaming",
  logo: "🎮",
  banner:
    "https://images.unsplash.com/photo-1542751110-97427bbecf20",
},

  {
  name: "javascript",
  logo: "🚀",
  banner:
    "https://images.unsplash.com/photo-1515879218367-8466d910aaa4",
},

 {
  name: "hackers",
  logo: "💻",
  banner:
    "https://images.unsplash.com/photo-1510511459019-5dda7724fd87",
},

];

  return (

    <div>

      {/* TITLE */}
      <h2
        style={{
          color: "white",
          marginBottom: "15px",
        }}
      >
        Communities
      </h2>

      {/* COMMUNITY LIST */}
      {communities.map((c) => (

        <Link
          key={c.name}
          href={`/r/${c.name}`}

          style={{
            display: "block",
            textDecoration: "none",
            overflow: "hidden",
            borderRadius: "14px",
            marginTop: "15px",
            background: "#272729",
          }}
        >
          
          <img
            src={c.banner}
            alt={c.name}
            style={{
              width: "100%",
              height: "90px",
              objectFit: "cover",
            }}
          />

          <div
  style={{
    display: "flex",
    alignItems: "center",
    gap: "10px",
  }}
>

  <div
    style={{
      width: "35px",
      height: "35px",
      borderRadius: "50%",
      background: "#ff4500",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontSize: "18px",
    }}
  >
    {c.logo}
  </div>

  <span>
    r/{c.name}
  </span>

</div>
        </Link>

      ))}

      {/* DIVIDER */}
      <hr
        style={{
          margin: "20px 0",
          borderColor: "#343536",
        }}
      />

       {/* TRENDING */}
<h3
  style={{
    color: "white",
    marginTop: "25px",
  }}
>
  Trending Communities
</h3>

<div
  style={{
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    marginTop: "15px",
  }}
>

  <Link
    href="/r/gaming"
    style={{
      color: "white",
      textDecoration: "none",
      background: "#1a1a1b",
      padding: "10px",
      borderRadius: "10px",
      border: "1px solid #343536",
    }}
  >
    🔥 r/gaming
  </Link>

  <Link
    href="/r/javascript"
    style={{
      color: "white",
      textDecoration: "none",
      background: "#1a1a1b",
      padding: "10px",
      borderRadius: "10px",
      border: "1px solid #343536",
    }}
  >
    🚀 r/javascript
  </Link>

  <Link
    href="/r/hackers"
    style={{
      color: "white",
      textDecoration: "none",
      background: "#1a1a1b",
      padding: "10px",
      borderRadius: "10px",
      border: "1px solid #343536",
    }}
  >
    💻 r/hackers
  </Link>

</div>

      {/* RULES */}
      <h3
        style={{
          color: "white",
        }}
      >
        Community Rules
      </h3>

      <ol
        style={{
          paddingLeft: "20px",
          lineHeight: "30px",
          color: "white",
        }}
      >

        <li>
          Respect all members
        </li>

        <li>
          No spam or self promotion
        </li>

        <li>
          No abusive language
        </li>

        <li>
          Stay related to topic
        </li>

        <li>
          Follow O-Reddit guidelines
        </li>

      </ol>

    </div>
  );
}
export default function Loading() {

  return (

    <div
      style={{
        padding: "30px",
        background: "#0f0f10",
        minHeight: "100vh",
      }}
    >

      {[1, 2, 3, 4].map((item) => (

        <div
          key={item}
          style={{
            background: "#1a1a1b",
            borderRadius: "15px",
            padding: "20px",
            marginBottom: "20px",
            border: "1px solid #343536",
          }}
        >

          {/* TITLE */}
          <div
            style={{
              height: "20px",
              width: "60%",
              background: "#272729",
              borderRadius: "8px",
              marginBottom: "15px",
            }}
          />

          {/* CONTENT */}
          <div
            style={{
              height: "15px",
              width: "100%",
              background: "#272729",
              borderRadius: "8px",
              marginBottom: "10px",
            }}
          />

          <div
            style={{
              height: "15px",
              width: "90%",
              background: "#272729",
              borderRadius: "8px",
            }}
          />

        </div>

      ))}

    </div>

  );

}
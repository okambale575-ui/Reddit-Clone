import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";

export default function RootLayout({ children }) {
  return (
    <html>
      <body
        style={{
          margin: 0,
          background: "#0f0f10",
          color: "white",
          fontFamily: "Arial",
        }}
      >
        {/* NAVBAR */}
        <Navbar />

        {/* MAIN */}
        <div
          style={{
            display: "flex",
          }}
        >
          {/* SIDEBAR */}
          <div
            style={{
              width: "250px",
              minHeight: "100vh",
              background: "#1a1a1b",
              padding: "20px",
              borderRight: "1px solid #343536",
            }}
          >
            <Sidebar />
          </div>

          {/* CONTENT */}
          <div
            style={{
              flex: 1,
              padding: "20px",
            }}
          >
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}
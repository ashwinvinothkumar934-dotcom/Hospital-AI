import Sidebar from "../components/Sidebar";

function MainLayout({ children }) {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar />

      <main
        style={{
          flexGrow: 1,
          padding: "30px",
          marginLeft: "240px",
          background: "#f4f6f8",
          minHeight: "100vh",
        }}
      >
        {children}
      </main>
    </div>
  );
}

export default MainLayout;
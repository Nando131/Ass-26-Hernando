export default function StudentsLayout({ children }) {
  return (
    <section
      style={{
        background: "#f9f9f9",
        padding: "20px",
        borderRadius: "12px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: 20 }}>
        Student Management Page
      </h2>
      {children}
    </section>
  );
}

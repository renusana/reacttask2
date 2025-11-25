// Task 12: Reusable Card Component 

function Card({ title, description }) {
  return (
    <div
      style={{
        border: "2px solid #ddd",
        borderRadius: "10px",
        padding: "20px",
        margin: "15px",
        width: "250px",
        background: "#bcdfb5ff",
      }}
    >
      <h2 style={{ marginBottom: "10px" }}>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

export default Card;

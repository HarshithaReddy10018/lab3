// Skeleton.jsx
const Skeleton = () => {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }}>
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <div
          key={i}
          style={{
            height: "200px",
            backgroundColor: "#e0e0e0",
            borderRadius: "4px"
          }}
        />
      ))}
    </div>
  );
};

export default Skeleton;

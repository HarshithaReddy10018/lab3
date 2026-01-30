
const ProductList = ({ products }) => {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px" }}>
      {products.map((p) => (
        <div key={p.id} style={{ border: "1px solid #ccc", padding: "10px" }}>
          <img src={p.thumbnail} alt={p.title} width="100%" />
          <h4>{p.title}</h4>
          <p>₹ {p.price}</p>
        </div>
      ))}
    </div>
  );
};

export default ProductList;

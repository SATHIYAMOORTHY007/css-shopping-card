
import "./App.css";


function Card({ ProductList, myProduct, setMyProduct }) {
  const addProduct = (item) => {
    setMyProduct((prev) => {
      const existing = prev.find((oldItem) => oldItem.id === item.id);
      if (existing) {
        return prev.map((product) =>
          product.id === item.id
            ? { ...product, quantity: product.quantity + 1 }
            : product,
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const ChangeQuantity = (item, newQuantity) => {
    if (newQuantity < 1) {
      return;
    }
    setMyProduct((prev) =>
      prev.map((oldItem) =>
        oldItem.id === item.id ? { ...oldItem, quantity: newQuantity } : oldItem,
      ),
    );
  };

  return (
    <div className="flex-row">
      <div className="card-wrapper">
        {ProductList.map((item) => (
          <div className="Card" key={item.id}>
            <div>{item.name}</div>
            <div>Price: ${typeof item.price === "number" ? item.price.toFixed(2) : item.price}</div>
            <div>Category: {item.category}</div>
            <div>Stock: {item.inStock ? "In Stock" : "Out of Stock"}</div>
            <img src={item.imageUrl} width={"200px"} alt={item.name} />
            <button onClick={() => addProduct(item)}>Add Product</button>
          </div>
        ))}
      </div>
      <div className="flex-1">
        <h1>My Product List</h1>
        <div className="card-wrapper">
          {myProduct.length === 0 ? (
            <p>Your list is empty.</p>
          ) : (
            myProduct.map((item) => (
              <div className="my-product-list" key={item.id}>
                <div>{item.name}</div>
                <div>${typeof item.price === "number" ? item.price.toFixed(2) : item.price}</div>
                <div className="flex-row button-section">
                  <button onClick={() => ChangeQuantity(item, item.quantity + 1)}>
                    Increase
                  </button>
                  <div style={{ padding: "0 10px", lineHeight: "1.5" }}>{item.quantity}</div>
                  <button onClick={() => ChangeQuantity(item, item.quantity - 1)}>
                    Decrease
                  </button>
                </div>
              </div>
            ))
          )}
          <div style={{ marginTop: "20px", fontWeight: "bold", fontSize: "1.2rem" }}>
            Total: $
            {myProduct.reduce(
              (total, item) => total + item.price * item.quantity,
              0,
            ).toFixed(2)}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Card;


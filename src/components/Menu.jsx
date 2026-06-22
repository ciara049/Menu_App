import { useState } from "react";
import "./Menu.css";

const itemsData = [
  {
    id: 1,
    name: "Burger",
    price: 99,
    rating: 4.5,
    image:
      "data:image/jpeg;base64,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",
  },
  {
    id: 2,
    name: "Fries",
    price: 49,
    rating: 4.2,
    image: "https://th.bing.com/th/id/OIP.PYEi-pisjCJEIAPuVmQZGQHaE8?w=317&h=180&c=7&r=0&o=7&pid=1.7&rm=3",
  },
  {
    id: 3,
    name: "Chicken",
    price: 129,
    rating: 4.7,
    image: "https://th.bing.com/th/id/OIP.3G4yDU7dc_CLiNJikB19IwHaE8?w=276&h=184&c=7&r=0&o=7&pid=1.7&rm=3",
  },
  {
    id: 4,
    name: "Pizza",
    price: 199,
    rating: 4.8,
    image:
      "data:image/webp;base64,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",
  },
  {
    id: 5,
    name: "Footlong",
    price: 59,
    rating: 4.3,
    image: "https://th.bing.com/th/id/OIP.82FPdIDmlcd4n0Yh5dvHRAHaEJ?w=267&h=180&c=7&r=0&o=7&pid=1.7&rm=3",
  },
  {
    id: 6,
    name: "Coke",
    price: 30,
    rating: 4.1,
    image: "https://th.bing.com/th/id/OIP.kVdospZcbTYAoMVBp7JmmQHaKC?w=138&h=187&c=7&r=0&o=7&pid=1.7&rm=3",
  },
];

export default function Menu() {
  const [items, setItems] = useState(
    itemsData.map((i) => ({ ...i, qty: 1 }))
  );

  const [cart, setCart] = useState([]);

  const increase = (id) => {
    setItems((prev) =>
      prev.map((i) =>
        i.id === id ? { ...i, qty: i.qty + 1 } : i
      )
    );
  };

  const decrease = (id) => {
    setItems((prev) =>
      prev.map((i) =>
        i.id === id && i.qty > 1
          ? { ...i, qty: i.qty - 1 }
          : i
      )
    );
  };

  const addToCart = (item) => {
    setCart((prev) => {
      const exist = prev.find((c) => c.id === item.id);

      if (exist) {
        return prev.map((c) =>
          c.id === item.id
            ? { ...c, qty: c.qty + item.qty }
            : c
        );
      }

      return [...prev, { ...item }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i.id === id ? { ...i, qty: i.qty - 1 } : i
        )
        .filter((i) => i.qty > 0)
    );
  };

  const total = cart.reduce(
    (sum, i) => sum + i.price * i.qty,
    0
  );

  return (
    <div className="container">
      <div className="menu-grid">
        {items.map((item) => (
          <div className="card" key={item.id}>
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            <p>₱{item.price}</p>
            <p>⭐ {item.rating}</p>

            <div className="qty-box">
              <button onClick={() => decrease(item.id)}>-</button>
              <span>{item.qty}</span>
              <button onClick={() => increase(item.id)}>+</button>
            </div>

            <button onClick={() => addToCart(item)}>
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      <div className="cart">
        <h2>Cart</h2>

        {cart.length === 0 ? (
          <p>No items yet</p>
        ) : (
          cart.map((item) => (
            <div key={item.id} className="cart-item">
              <p>
                {item.name} x{item.qty}
              </p>

              <div>
                <button onClick={() => removeFromCart(item.id)}>-</button>
                <span> ₱{item.price * item.qty} </span>
              </div>
            </div>
          ))
        )}

        <h3>Total: ₱{total}</h3>
      </div>
    </div>
  );
}
import { useState } from "react";
import { useLocation, Link } from "react-router-dom";

// function NavBar({ cartCount, userEmail }) {
//   return (
//     <nav className="navbar">
//       <a href="/" className="logo">React Shop</a>
//       <div className="nav-right">
//         {userEmail && <span className="user">{userEmail}</span>}
//         <span className="cart">
//           {"\u{1F6D2}"} {cartCount}
//         </span>
//       </div>
//     </nav>
//   );
// }





import { FaShoppingCart } from "react-icons/fa";

function NavBar({ cartCount, userEmail }) {
  return (
    <nav className="navbar">
      <a href="/" className="logo">React Shop</a>
      <div className="nav-right">
        {userEmail && <span className="user">{userEmail}</span>}
        <span className="cart">
          <FaShoppingCart size={20} style={{ marginRight: "5px" }} color="#ff4500" /> {cartCount}
        </span>
      </div>
    </nav>
  );
}



function Products({ onAddToCart }) {
  const [search, setSearch] = useState("");

  const products = [
     { 
    id: 1, 
    name: "Sofa Set", 
    price: 499, 
    img: "https://thetimberguy.com/cdn/shop/files/Contemporary-Sheesham-Wood-Sofa-set-Choose-your-combination_1200x.jpg?v=1683482939" 
  },
  { 
    id: 2, 
    name: "Dining Table", 
    price: 299, 
    img: "https://thetimberguy.com/cdn/shop/products/Buy-Stylish-Wooden-Dining-table-Chair-Bench-furniture-set-for-modern-Home-Choose-your-combination_1200x.jpg?v=1739729337" 
  },
  { 
    id: 3, 
    name: "Bed Frame", 
    price: 399, 
    img: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTUdXbuE477bwVGevt27XoScsLr5R2Tx1HlGE2LqTq0z8hPzloq4xO2uadWuD02uLyvkXeS9gIQQevCc100pfVV-dgjDD330W21aAXb2YTA" 
  },
  { 
    id: 4, 
    name: "Study Chair", 
    price: 99, 
    img: "https://in.steelcase.com/cdn/shop/files/2.2MARKETING_ECOM_GESTURE_HR_DD_MONTANALEATHER_R3_REN01_2000x.jpg?v=1747895167" 
  },
  { 
    id: 5, 
    name: "Wardrobe", 
    price: 599, 
    img: "https://rukminim2.flixcart.com/image/1200/1200/xif0q/wardrobe-closet/i/a/f/no-45-180-particle-board-147-fk6038-brown-flipkart-perfect-homes-original-imah4gnzcczkzaad.jpeg" 
  },
  { 
    id: 6, 
    name: "Coffee Table", 
    price: 149, 
    img: "https://assets.boconcept.com/87507d0b-ad67-47a7-8089-ad4300b2ee2e/1106983_PNG-Web%2072dpi.png?format=pjpg&auto=webp&fit=bounds&width=768&quality=75" 
  },
  { 
    id: 7, 
    name: "Microwave Oven", 
    price: 199, 
    img: "https://m.media-amazon.com/images/I/61qeCimoKdL._SX679_.jpg" 
  },
  { 
    id: 8, 
    name: "Refrigerator", 
    price: 899, 
    img: "https://images-cdn.ubuy.co.in/6880933be69630cdb60fae0e-3-5cu-ft-compact-refrigerator-mini.jpg" 
  },
  { 
    id: 9, 
    name: "Washing Machine", 
    price: 699, 
    img: "https://whirlpoolindia.vtexassets.com/arquivos/ids/167790/Xpert-care-Silver-lid-open-7kg_1500x1500.jpg?v=638731268018600000" 
  },
  { 
    id: 10, 
    name: "Mobile Phone", 
    price: 79, 
    img: "https://image.made-in-china.com/202f0j00rOqoksSnpZcH/Brand-New-4G-Smart-Phone-Original-3GB-64GB-6-5inch-Smartphone-Mobile-Phone-Android-9-Fast-Charge-cellular-Mobile-Phone-Low-Price.webp" 
  },
  ];

  const filtered = search
    ? products.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
    : products;

  return (
    <div className="products-section">
      <div className="search-bar">
        <input
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button onClick={() => setSearch("")} className="btn-secondary">Clear</button>
      </div>

      {filtered.length === 0 ? (
        <p>No products found</p>
      ) : (
        <div className="product-grid">
          {filtered.map((p) => (
              <div key={p.id} className="product-card">
                  <img src={p.img} alt={p.name} className="product-img" />
                  <h4>{p.name}</h4>
                  <p>${p.price}</p>
                  <button onClick={() => onAddToCart(p)} className="btn-success">
                      Add to cart
                  </button>
              </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function CartPage() {
  const location = useLocation();
  const userEmail = location.state?.email || "";
  const [cartItems, setCartItems] = useState({});

  const addToCart = (product) => {
    setCartItems((prev) => {
      const next = { ...prev };
      next[product.id] = (next[product.id] || 0) + 1;
      return next;
    });
  };

  const cartCount = Object.values(cartItems).reduce((s, q) => s + q, 0);

  return (
    <div>
      <NavBar cartCount={cartCount} userEmail={userEmail} />
      <Products onAddToCart={addToCart} />
    </div>
  );
}

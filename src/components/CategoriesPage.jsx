import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import "@fortawesome/fontawesome-free/css/all.min.css";

export default function CategoriesPage({ addToCart }) {
  const navigate = useNavigate();

  // 🌿 All Products
  const products = [
    // Hair & Beauty
    { id: 1, name: "Aloe Hair Oil", category: "Hair Oil", price: 200, description: "Nourishes scalp and promotes hair growth.", image: "https://media.gettyimages.com/id/1332721627/photo/aloe-vera-leaves-and-cosmetic-bottle-with-dropper-on-wooden-table.jpg?s=612x612&w=0&k=20&c=_9bvDGUf5PnfQHrPV5fewZy7337VyE5VaMZFPSDPIXE=" },
    { id: 2, name: "Neem Powder Pack", category: "Powders", price: 150, description: "Natural skin care remedy for acne and inflammation.", image: "https://t4.ftcdn.net/jpg/11/43/30/43/240_F_1143304361_TPuIZmE3M0AEjDQDW3L2I85Muz4Fa2df.jpg" },
    { id: 3, name: "Herbal Shampoo", category: "Hair Oil", price: 300, description: "Gentle on hair, enriched with natural herbs.", image: "https://t4.ftcdn.net/jpg/10/18/24/95/240_F_1018249532_jdaa5HiK4x4QDOtNSiLKb0jILdhpdrhy.jpg" },

    // Soaps
    { id: 4, name: "Organic Neem Soap", category: "Soaps", price: 120, description: "Antibacterial neem soap for clear and healthy skin.", image: "https://t4.ftcdn.net/jpg/12/26/12/43/240_F_1226124396_ks1P4LSlMDnWSQPyoKnWbnhPlfPXHCYW.jpg" },
    { id: 5, name: "Tulsi Handmade Soap", category: "Soaps", price: 150, description: "Herbal soap infused with Tulsi for refreshing skin.", image: "https://t4.ftcdn.net/jpg/10/06/45/48/240_F_1006454893_TFADQOuY7FuLpoObg5OFiT1SCqFBSegQ.jpg" },
    { id: 6, name: "Aloe Vera Bath Soap", category: "Soaps", price: 100, description: "Keeps skin soft and moisturized naturally.", image: "https://t4.ftcdn.net/jpg/09/33/79/88/240_F_933798827_VF5B27F14tQgyHn9jVqZXB3d7sRhbEvg.jpg" },

    // Powders
    { id: 7, name: "Tulsi Leaf Powder", category: "Powders", price: 120, description: "Boosts immunity and improves digestion.", image: "https://t4.ftcdn.net/jpg/03/84/70/11/240_F_384701188_hJTfsPZD7p0vwIJKDjJVCurIr9MU2kda.jpg" },
    { id: 8, name: "Moringa Powder", category: "Powders", price: 200, description: "Rich in antioxidants and vitamins.", image: "https://t3.ftcdn.net/jpg/07/46/15/37/240_F_746153797_7glY1JgEY60vVotQyVYYwD7TAnjaV7b3.jpg" },
    { id: 9, name: "Amla Powder", category: "Powders", price: 180, description: "Enhances hair growth and skin health.", image: "https://t4.ftcdn.net/jpg/09/25/42/38/240_F_925423812_wI7WrSgEoF6nHApAq1kmW4PpxB1iF0YW.jpg" },

    // Nuts
    { id: 10, name: "Almonds (Organic)", category: "Nuts", price: 350, description: "Rich in healthy fats and vitamin E.", image: "https://t4.ftcdn.net/jpg/07/73/21/56/240_F_773215604_gPdvEFVhUdbHWe9qjz8oX29klK4yF0Ef.jpg" },
    { id: 11, name: "Cashews (Salted)", category: "Nuts", price: 300, description: "Crunchy and tasty roasted cashews.", image: "https://t4.ftcdn.net/jpg/08/07/02/36/240_F_807023642_L1FiBBMklZbKUJDNsy4bCHJbCdq2WqIS.jpg" },
    { id: 12, name: "Walnuts", category: "Nuts", price: 400, description: "Supports brain health and wellness.", image: "https://t4.ftcdn.net/jpg/07/43/10/62/240_F_743106243_9AAk5xghlZvqgbo44egvL6QbNNyqOmdr.jpg" },

    // Food Products
    { id: 13, name: "Organic Green Tea", category: "Food Products", price: 220, description: "Boosts metabolism and promotes relaxation.", image: "https://t4.ftcdn.net/jpg/00/80/80/01/240_F_80800153_mZhPpHuRLOICxFgmRiH7GOvELJZ2B4Lo.jpg" },
    { id: 14, name: "Herbal Spice Mix", category: "Food Products", price: 280, description: "A blend of aromatic herbs and spices.", image: "https://t3.ftcdn.net/jpg/08/25/24/74/240_F_825247405_33akDmadMrtObGOGsipqHbn19NoKOU4N.jpg" },
    { id: 15, name: "Organic Honey", category: "Food Products", price: 320, description: "Pure, natural, and chemical-free honey.", image: "https://t4.ftcdn.net/jpg/09/02/55/49/240_F_902554904_sTBT8wzsuE7bmfh9RySKghgG9PAgP4RZ.jpg" },
  ];

  const categories = ["All", "Hair Oil", "Soaps", "Powders", "Nuts", "Food Products"];
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [addedItems, setAddedItems] = useState([]);
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  
  

  

  

  
  const filteredProducts = products.filter(
    (product) =>
      (selectedCategory === "All" || product.category === selectedCategory) &&
      product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddToCart = (product) => {
    addToCart(product);
    setAddedItems([...addedItems, product.id]);
    setPopupMessage(`${product.name} added successfully!`);
    setShowPopup(true);
    setTimeout(() => setShowPopup(false), 2000);
  };
    
  return (
    <div className="min-h-screen bg-gray-50 p-6 relative">
      <h1 className="text-4xl font-bold text-center text-green-700 mb-6">Our Products</h1>

      {/* 🌿 Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 bg-white p-4 rounded-2xl shadow-md border border-green-200">
       {/* 🌿 Custom Elite Dropdown */}
<div className="relative w-full md:w-1/3">
  <label className="text-sm font-semibold text-green-800 mb-2 block">
    Choose Category 🌿
  </label>

  {/* Dropdown trigger button */}
  <button
    type="button"
    onClick={() => setDropdownOpen(!dropdownOpen)}
    className="w-full flex items-center justify-between p-3 rounded-xl border-2 border-green-500 
    bg-gradient-to-r from-white to-green-50 text-gray-800 font-semibold 
    focus:outline-none focus:ring-2 focus:ring-green-600 shadow-md hover:shadow-lg transition-all duration-300"
  >
    <span>
      {selectedCategory === "All" ? "🌿 All Products" : selectedCategory}
    </span>
    <i
      className={`fas fa-chevron-${dropdownOpen ? "up" : "down"} text-green-700`}
    ></i>
  </button>

  {/* Dropdown box */}
  {dropdownOpen && (
    <div
      className="absolute z-20 mt-2 w-full rounded-2xl border-2 border-green-400 shadow-2xl 
      bg-white overflow-hidden animate-fadeIn"
    >
      {[
        { label: "🌿 All Products", value: "All" },
        { label: "🪔 Hair Oil", value: "Hair Oil" },
        { label: "🧼 Soaps", value: "Soaps" },
        { label: "🍃 Powders", value: "Powders" },
        { label: "🥜 Nuts", value: "Nuts" },
        { label: "🍯 Food Products", value: "Food Products" },
      ].map((cat) => (
        <button
          key={cat.value}
          onClick={() => {
            setSelectedCategory(cat.value);
            setDropdownOpen(false);
          }}
          className={`block w-full text-left p-3 text-gray-800 font-medium transition-all duration-200
            ${
              selectedCategory === cat.value
                ? "bg-green-100 border-l-4 border-green-500 text-green-700"
                : "hover:bg-green-50"
            }`}
        >
          {cat.label}
        </button>
      ))}
    </div>
  )}
</div>


       {/* 🌿 Search Bar with Icon */}
<div className="relative w-full md:w-1/3">
  <label className="text-sm font-semibold text-green-800 mb-2 block">
    Search Products 🔍
  </label>

  <div className="relative">
    {/* Search Icon */}
    <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-green-600">
      <i className="fas fa-search"></i>
    </span>

    {/* Input Field */}
    <input
      type="text"
      placeholder="Search herbal products..."
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
      className="w-full pl-10 pr-4 py-3 border-2 border-green-400 rounded-xl bg-white text-gray-800 placeholder-gray-500 
      focus:outline-none focus:ring-2 focus:ring-green-600 shadow-inner hover:shadow-md transition-all duration-300"
    />
  </div>
</div>

      </div>

      {/* 🌸 Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="bg-white border border-green-300 rounded-xl p-6 shadow-lg hover:shadow-2xl transform hover:scale-105 transition duration-300"
          >
            
            <img src={product.image} alt={product.name} className="w-full h-40 object-cover rounded-lg mb-4" />
            <h2 className="text-2xl font-semibold text-green-700">{product.name}</h2>
            <p className="text-gray-600 mt-2">{product.description}</p>
            <p className="text-green-600 font-bold text-lg mt-2">₹{product.price}</p>

            {addedItems.includes(product.id) ? (
              <button
                onClick={() => navigate("/cart")}
                className="mt-4 bg-white border border-green-600 text-green-700 py-2 px-6 rounded-xl hover:bg-green-100 w-full font-semibold transition"
              >
                🛒 Go to Cart
              </button>
            ) : (
              <button
                onClick={() => handleAddToCart(product)}
                className="mt-4 bg-green-600 text-white py-2 px-6 rounded-xl hover:bg-green-700 w-full font-semibold transition"
              >
                ➕ Add to Cart
              </button>
            )}
          </div>
        ))}
      </div>

      {/* 🌿 No Products Message */}
      {filteredProducts.length === 0 && (
        <div className="text-center mt-10 bg-white border border-green-300 rounded-xl shadow-md p-6">
          <h2 className="text-2xl font-semibold text-green-700 mb-2">😕 No Products Found</h2>
          <p className="text-gray-600">Try adjusting your search or selecting another category.</p>
        </div>
      )}

      {/* 🌿 Center Popup */}
      {showPopup && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-30 backdrop-blur-sm z-50">
          <div className="bg-white border-2 border-green-500 rounded-2xl shadow-2xl p-8 w-80 text-center animate-fadeIn">
            <h2 className="text-2xl font-semibold text-green-700 mb-2">🛍️ Added Successfully!</h2>
            <p className="text-gray-600 mb-4">{popupMessage}</p>
            <button
              onClick={() => navigate("/cart")}
              className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 transition w-full"
            >
              Go to Cart
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

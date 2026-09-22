import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import auth from "../config";
import Bodyimg from "../assets/images/logoherb.jpg";
import Centerimg from "../assets/images/centerimg.png";
import Footer from "./footer";
import Categories from "./categories";
import { FaUserCircle } from "react-icons/fa";
import "@fortawesome/fontawesome-free/css/all.min.css";

export default function Home({ cart, addToCart }) {

  const navigate = useNavigate();
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isShopMenuOpen, setIsShopMenuOpen] = useState(false);
  const [cartBounce, setCartBounce] = useState(false);
  var totalItems = cart?.reduce((total, item) => total + (item.quantity || 1), 0) || 0;
  useEffect(() => {
   totalItems =
    cart?.reduce((total, item) => total + (item.quantity || 1), 0) || 0;

  if (totalItems > 0) {
    setCartBounce(true);

    const timeout = setTimeout(() => {
      setCartBounce(false);
    }, 600);

    return () => clearTimeout(timeout);
  }
}, [cart]);
  useEffect(() => {
    if (cart?.length > 0) {
      setCartBounce(true);
  
      const timeout = setTimeout(() => {
        setCartBounce(false);
      }, 600); // animation duration
  
      return () => clearTimeout(timeout);
    }
  }, [cart]);
  
    
  const logout = () => {
    signOut(auth)
      .then(() => navigate("/login"))
      .catch((error) => console.log(error));
  };

  return (
    <div className="bg-gradient-to-b from-green-50 to-white text-gray-800 font-sans">
      {/* 🌿 NAVBAR */}
      <nav className="bg-green-700 text-white p-4 flex justify-between items-center shadow-md sticky top-0 z-50">
        <div className="text-2xl font-bold tracking-wide">🌿 VKR Herbal Products</div>
        <div className="flex space-x-6 items-center">
          <Link to="/home" className="hover:text-lime-200">Home</Link>
          <div className="relative">
            <span
              onClick={() => setIsShopMenuOpen(!isShopMenuOpen)}
              className="cursor-pointer hover:text-lime-200"
            >
              Shop ▼
            </span>
            {isShopMenuOpen && (
              <div className="absolute bg-white text-green-800 rounded-md shadow-lg w-40 mt-2">
                <Link to="/categories" className="block p-2 hover:bg-green-100">Categories</Link>
                <Link to="/all-products" className="block p-2 hover:bg-green-100">All Products</Link>
              </div>
            )}
          </div>
          <Link to="/contact" className="hover:text-lime-200">Contact</Link>
         <Link to="/cart" className="relative hover:text-lime-200" cart={cart}>
  <i className="fas fa-shopping-cart text-2xl"></i>

  {/* Cart Count Badge */}
  <span
    className={`absolute -top-3 -right-3 bg-lime-400 text-green-900 text-xs font-bold px-2 rounded-full
      ${cartBounce ? "animate-bounce" : ""}`}
  >
   { totalItems || 0}
  </span>
</Link>


          {/* Profile Icon */}
          <div className="relative">
            <FaUserCircle
              className="text-3xl cursor-pointer hover:text-lime-200"
              onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
            />
            {isUserMenuOpen && (
              <div className="absolute right-0 mt-2 bg-white text-green-800 rounded-md shadow-lg w-40">
                <Link to="/profile" className="block p-2 hover:bg-green-100">Profile</Link>
                <Link to="/wishlist" className="block p-2 hover:bg-green-100">Wishlist</Link>
                <Link to="/orders" className="block p-2 hover:bg-green-100">Orders</Link>
                <button onClick={logout} className="block p-2 w-full text-left hover:bg-green-100">
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* 🌿 HERO SECTION */}
      <section className="flex flex-col md:flex-row items-center justify-between px-10 md:px-20 py-16">
        <div className="md:w-1/2 mb-10 md:mb-0">
          <h1 className="text-5xl font-bold text-green-800 leading-snug mb-4">
            Embrace Nature’s Healing Power 🌱
          </h1>
          <p className="text-gray-600 text-lg mb-6">
            Explore premium herbal, organic, and handcrafted products for your body and soul.
            100% natural, chemical-free, and made with love.
          </p>
          <div className="flex space-x-4">
            <Link
              to="/categories"
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold"
            >
              Explore Products
            </Link>
            <Link
              to="/contact"
              className="border-2 border-green-600 text-green-700 hover:bg-green-100 px-6 py-3 rounded-lg font-semibold"
            >
              Contact Us
            </Link>
          </div>
        </div>
        <div className="md:w-1/2 flex justify-center">
          <img
            src={Bodyimg}
            alt="Herbal Products"
            className="rounded-2xl shadow-xl hover:scale-105 transition-transform duration-300"
          />
        </div>
      </section>

      {/* 🌿 FEATURES SECTION */}
      <section className="bg-green-50 py-16">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-green-800 mb-8">
            Why Choose VKR Herbal Products?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { icon: "fa-leaf", text: "100% Organic" },
              { icon: "fa-truck", text: "Fast Delivery" },
              { icon: "fa-award", text: "Premium Quality" },
              { icon: "fa-heart", text: "Loved by Customers" },
            ].map((feature, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition"
              >
                <i className={`fas ${feature.icon} text-3xl text-green-600 mb-4`}></i>
                <p className="font-semibold text-gray-700">{feature.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 🌿 FEATURED PRODUCTS */}
      <section className="py-16 px-6 bg-gradient-to-r from-green-100 to-lime-50">
        <h2 className="text-3xl font-bold text-center text-green-800 mb-8">Our Featured Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            { img: "https://t4.ftcdn.net/jpg/12/26/12/43/240_F_1226124396_ks1P4LSlMDnWSQPyoKnWbnhPlfPXHCYW.jpg",name: "Organic Soap", price: 250, id: 1 },
            { img: "https://t3.ftcdn.net/jpg/08/25/24/74/240_F_825247405_33akDmadMrtObGOGsipqHbn19NoKOU4N.jpg", name: "Organic Spices", price: 400, id: 2 },
            { img: "https://t4.ftcdn.net/jpg/00/80/80/01/240_F_80800153_mZhPpHuRLOICxFgmRiH7GOvELJZ2B4Lo.jpg", name: "Green Tea", price: 350, id: 3 },
          ].map((product, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-5 hover:shadow-2xl transition transform hover:scale-105">
              <img src={product.img} alt={product.name} className="rounded-lg w-full h-52 object-cover mb-4" />
              <h3 className="text-xl font-semibold text-green-700">{product.name}</h3>
              <p className="text-green-600 font-bold mt-2">
  ₹{product.price}
</p>

              <button className="mt-4 w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"  onClick={() => addToCart(product)}>
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* 🌿 FOOTER */}
      <Footer />
    </div>
  );
}

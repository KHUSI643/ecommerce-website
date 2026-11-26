const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcrypt');

const app = express();
const path = require('path');
app.use(cors());
app.use(express.json());

// Serve static files (index.html, style.css, images, etc.) from project root
app.use(express.static(path.join(__dirname)));

mongoose.connect('mongodb://localhost:27017/ecommerce', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));

const userSchema = new mongoose.Schema({
    name: String,
    phone: String,
    password: String,
});

const User = mongoose.model('User', userSchema);

// Signup
app.post('/signup', async (req, res) => {
    const { name, phone, password } = req.body;

    const existingUser = await User.findOne({ phone });
    if (existingUser) {
        return res.status(400).json({ message: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ name, phone, password: hashedPassword });

    await newUser.save();
    res.status(200).json({ message: 'User registered successfully' });
});

// Login
app.post('/login', async (req, res) => {
    const { username, password } = req.body;

    const user = await User.findOne({ phone: username });
    if (!user) {
        return res.status(400).json({ message: 'User not found' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        return res.status(400).json({ message: 'Incorrect password' });
    }

    res.status(200).json({ message: 'Login successful' });
});


// serve index.html at root explicitly (optional because of express.static)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// simple health endpoint for debugging
app.get('/_health', (req, res) => {
    res.json({ status: 'ok', pid: process.pid });
});

// log incoming requests (debug)
app.use((req, res, next) => {
    console.log(new Date().toISOString(), req.method, req.url);
    next();
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});



import React, { useState } from "react";
import { motion } from "framer-motion";
import HomeSlider from "../../components/HomeSlider";
import HomeCatSlider from "../../components/HomeCatSlider";
import HomeProductSlider from "../../components/HomeProductSlider";

import {
  FaShippingFast,
  FaTruck,
  FaLaptop,
  FaTshirt,
  FaGem,
  FaCouch,
  FaMobileAlt,
} from "react-icons/fa";

const Home = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const brands = [
    { name: "Electronics", icon: <FaLaptop size={60} /> },
    { name: "Western", icon: <FaTshirt size={60} /> },
    { name: "Jewelry", icon: <FaGem size={60} /> },
    { name: "Fashion", icon: <FaTshirt size={60} /> },
    { name: "Appliances", icon: <FaCouch size={60} /> },
    { name: "Mobiles", icon: <FaMobileAlt size={60} /> },
  ];

  const sectionVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" },
    },
  };

  return (
    <>
      {/* Hero Slider */}
      <HomeSlider />

      {/* Horizontal line */}
      <hr className="border-t-2 border-gray-200 my-12" />

      {/* Category Slider */}
      <motion.div
        className="mb-16"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <HomeCatSlider />
      </motion.div>

      <hr className="border-t-2 border-gray-200 my-12" />

      {/* Free Shipping Banner */}
      <motion.section
        className="py-6"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="container mx-auto">
          <div className="border-2 border-red-400 bg-white rounded-md py-6 flex flex-col md:flex-row items-center gap-6 shadow-md px-4">
            {/* LEFT */}
            <motion.div
              className="flex items-center justify-center md:justify-start flex-1 p-4 rounded-md cursor-pointer"
              whileHover={{ scale: 1.05 }}
            >
              <FaShippingFast className="text-blue-600 text-3xl mr-2" />
              <h3 className="text-xl font-bold text-blue-700 tracking-wide">
                FREE SHIPPING
              </h3>
            </motion.div>

            {/* CENTER */}
            <motion.div
              className="flex-2 flex items-center justify-center gap-3 text-center p-4 rounded-md cursor-pointer bg-gradient-to-r from-yellow-100 via-yellow-200 to-yellow-100"
              whileHover={{
                scale: 1.05,
                boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
              }}
            >
              <FaTruck className="text-orange-500 text-2xl" />
              <p className="text-orange-600 text-xl md:text-2xl font-semibold">
                Free Delivery Now On Your First Order
              </p>
            </motion.div>

            {/* RIGHT */}
            <div className="flex items-center justify-center md:justify-end flex-1 p-4">
              <span className="text-gray-800 text-lg font-bold">
                – ONLY <span className="text-red-500">$200*</span>
              </span>
            </div>
          </div>
        </div>
      </motion.section>

      <hr className="border-t-2 border-gray-200 my-12" />

      {/* Brand Section */}
      <motion.section
        className="mb-16"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold mb-10 text-center">
            Shop by Brands
          </h2>

          <motion.div
            className="flex gap-10 whitespace-nowrap"
            animate={{ x: isHovered ? 0 : ["0%", "-50%"] }}
            transition={{
              repeat: Infinity,
              repeatType: "loop",
              duration: 25,
              ease: "linear",
            }}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
          >
            {brands.concat(brands).map((brand, index) => (
              <motion.div
                key={index}
                onClick={() => setSelectedCategory(brand.name)}
                className={`flex flex-col items-center justify-center min-w-[180px] h-[180px] bg-white rounded-2xl shadow-md p-8 cursor-pointer hover:scale-110 hover:shadow-xl transition-all duration-300 ${
                  selectedCategory === brand.name ? "bg-blue-100" : ""
                }`}
                whileHover={{ scale: 1.1 }}
              >
                {brand.icon}
                <p className="mt-4 text-center text-gray-700 font-semibold text-lg">
                  {brand.name}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.section>

      <hr className="border-t-2 border-gray-200 my-12" />

      {/* Product Grid */}
      <motion.div
        className="mb-16"
        variants={sectionVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <HomeProductSlider selectedCategory={selectedCategory} />
      </motion.div>
    </>
  );
};

export default Home;




import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaTshirt,
  FaLaptop,
  FaShoppingBag,
  FaShoePrints,
  FaAppleAlt,
  FaSpa,
  FaDumbbell,
  FaGem,
} from "react-icons/fa";

const Navigation = () => {
  const [hoveredCategory, setHoveredCategory] = useState(null);
  const [openMainMenu, setOpenMainMenu] = useState(false);
  const navigate = useNavigate();

  const categories = [
    { name: "Fashion", icon: <FaTshirt />, sub: ["Men", "Women", "Kids", "Girls", "Boys"] },
    { name: "Electronics", icon: <FaLaptop />, sub: ["Mobiles", "Laptops", "Cameras", "Headphones"] },
    { name: "Bags", icon: <FaShoppingBag />, sub: ["Handbags", "Backpacks", "Travel Bags"] },
    { name: "Footwear", icon: <FaShoePrints />, sub: ["Men", "Women", "Kids"] },
    { name: "Groceries", icon: <FaAppleAlt />, sub: ["Fruits", "Vegetables", "Snacks", "Beverages"] },
    { name: "Beauty", icon: <FaSpa />, sub: ["Makeup", "Skincare", "Haircare"] },
    { name: "Wellness", icon: <FaDumbbell />, sub: ["Supplements", "Personal Care", "Fitness"] },
    { name: "Jewellery", icon: <FaGem />, sub: ["Earrings", "Necklaces", "Rings"] },
  ];

  const handleCategoryClick = (category) => {
    navigate(`/category/${category.toLowerCase()}`);
    setOpenMainMenu(false);
  };

  const handleSubClick = (category, sub) => {
    navigate(`/category/${category.toLowerCase()}/${sub.toLowerCase()}`);
    setOpenMainMenu(false);
  };

  return (
    <nav
      style={{
        width: "100%",
        background: "white",
        borderBottom: "1px solid #ddd",
        padding: "4px 20px",
        display: "flex",
        alignItems: "center",
        gap: "10px",
        fontWeight: "500",
        fontSize: "12px",
        position: "relative",
        zIndex: 10,
        flexWrap: "wrap",
      }}
    >
      {/* SHOP BY CATEGORIES BUTTON */}
      <div
        onClick={() => setOpenMainMenu(!openMainMenu)}
        style={{
          fontWeight: "bold",
          cursor: "pointer",
          userSelect: "none",
          position: "relative",
          fontSize: "12px",
        }}
      >
        SHOP BY CATEGORIES ▾
        {openMainMenu && (
          <div
            style={{
              position: "absolute",
              top: "100%",
              left: "0",
              background: "white",
              border: "1px solid #eee",
              boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
              borderRadius: "4px",
              padding: "4px 0",
              minWidth: "180px",
            }}
          >
            {categories.map((cat, index) => (
              <div
                key={index}
                onMouseEnter={() => setHoveredCategory(cat.name)}
                onMouseLeave={() => setHoveredCategory(null)}
                onClick={() => handleCategoryClick(cat.name)}
                style={{
                  position: "relative",
                  padding: "4px 10px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  fontSize: "12px",
                }}
              >
                <span style={{ fontSize: "14px" }}>{cat.icon}</span>
                {cat.name}
                {hoveredCategory === cat.name && (
                  <div
                    style={{
                      position: "absolute",
                      top: "0",
                      left: "100%",
                      background: "white",
                      border: "1px solid #eee",
                      borderRadius: "4px",
                      boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
                      padding: "4px 0",
                      minWidth: "140px",
                    }}
                  >
                    {cat.sub.map((subItem, i) => (
                      <div
                        key={i}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSubClick(cat.name, subItem);
                        }}
                        style={{
                          padding: "4px 10px",
                          whiteSpace: "nowrap",
                          cursor: "pointer",
                          fontSize: "12px",
                        }}
                        onMouseEnter={(e) => {
                          e.target.style.backgroundColor = "#f5f5f5";
                          e.target.style.color = "#f97316";
                        }}
                        onMouseLeave={(e) => {
                          e.target.style.backgroundColor = "transparent";
                          e.target.style.color = "#333";
                        }}
                      >
                        {subItem}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* MAIN NAV */}
      {categories.map((cat, index) => (
        <div
          key={index}
          onMouseEnter={() => setHoveredCategory(cat.name)}
          onMouseLeave={() => setHoveredCategory(null)}
          onClick={() => handleCategoryClick(cat.name)}
          style={{ position: "relative", cursor: "pointer" }}
        >
          <span
            style={{
              display: "flex",
              alignItems: "center",
              gap: "4px",
              color: hoveredCategory === cat.name ? "#f97316" : "#333",
              fontSize: "12px",
            }}
          >
            <span>{cat.icon}</span> {cat.name}
          </span>
          {hoveredCategory === cat.name && (
            <div
              style={{
                position: "absolute",
                top: "100%",
                left: "0",
                background: "white",
                border: "1px solid #eee",
                borderRadius: "4px",
                boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
                padding: "4px 0",
                minWidth: "140px",
              }}
            >
              {cat.sub.map((item, i) => (
                <div
                  key={i}
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSubClick(cat.name, item);
                  }}
                  style={{ padding: "4px 10px", whiteSpace: "nowrap", cursor: "pointer", fontSize: "12px" }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = "#f5f5f5";
                    e.target.style.color = "#f97316";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = "transparent";
                    e.target.style.color = "#333";
                  }}
                >
                  {item}
                </div>
              ))}
            </div>
          )}
        </div>
      ))}

      <div style={{ marginLeft: "auto", fontWeight: "200", fontSize: "11px" }}>
        🚀 Free International Delivery
      </div>
    </nav>
  );
};

export default Navigation;

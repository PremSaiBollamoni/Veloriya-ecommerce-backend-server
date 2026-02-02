require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('../models/Product');
const Category = require('../models/Category');

// Import product data
const electronicsData = require('../data/products/electronics.json');
const computersData = require('../data/products/computers.json');
const accessoriesData = require('../data/products/accessories.json');
const photographyData = require('../data/products/photography.json');
const wearablesData = require('../data/products/wearables.json');
const fashionData = require('../data/products/fashion.json');
const homeData = require('../data/products/home.json');
const beautyData = require('../data/products/beauty.json');

const seedProducts = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Delete existing products and categories
    await Product.deleteMany({});
    await Category.deleteMany({});
    console.log('Deleted existing products and categories');

    // Combine all products
    const allProducts = [
      ...electronicsData.products,
      ...computersData.products,
      ...accessoriesData.products,
      ...photographyData.products,
      ...wearablesData.products,
      ...fashionData.products,
      ...homeData.products,
      ...beautyData.products
    ];

    // Extract unique categories and create them
    const uniqueCategories = [...new Set(allProducts.map(p => p.category))];
    const categoryMap = {};

    for (const categoryName of uniqueCategories) {
      if (categoryName) {
        const category = await Category.create({ name: categoryName });
        categoryMap[categoryName] = category._id;
      }
    }
    console.log(`Created ${Object.keys(categoryMap).length} categories`);

    // Map products to use Category ObjectIds
    const productsWithCategoryIds = allProducts.map(product => ({
      ...product,
      category: categoryMap[product.category]
    })).filter(p => p.category); // Ensure we only keep products with valid categories

    // Insert new products
    await Product.insertMany(productsWithCategoryIds);
    console.log(`Seeded ${productsWithCategoryIds.length} products`);

    // Disconnect from MongoDB
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');

    process.exit(0);
  } catch (error) {
    console.error('Error seeding products:', error);
    process.exit(1);
  }
};

seedProducts(); 
 'use client';

import { useState } from 'react';
import Image from 'next/image';

interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  image: string;
  size: string[];
}

const initialProducts: Product[] = [
  { id: 1, name: "Oversized Black Hoodie", category: "Hoodies", price: 59.99, stock: 124, image: "/products/hoodie-black.jpg", size: ["S", "M", "L", "XL"] },
  { id: 2, name: "Slim Fit Denim Jeans", category: "Jeans", price: 79.99, stock: 87, image: "/products/jeans-blue.jpg", size: ["28", "30", "32", "34"] },
  { id: 3, name: "White Graphic Tee", category: "T-Shirts", price: 29.99, stock: 203, image: "/products/tee-white.jpg", size: ["S", "M", "L"] },
  { id: 4, name: "Leather Jacket Vintage", category: "Jackets", price: 149.99, stock: 34, image: "/products/jacket-leather.jpg", size: ["M", "L"] },
];

export default function ProductsPage() {
  const [products, setProducts] = useState(initialProducts);
  const [search, setSearch] = useState('');

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Products</h1>
        <button className="bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-lg font-medium flex items-center gap-2">
          + Add New Product
        </button>
      </div>

      <div className="mb-6">
        <input
          type="text"
          placeholder="Search products..."
          className="w-full max-w-md px-4 py-3 bg-gray-900 border border-gray-700 rounded-lg focus:outline-none focus:border-blue-500"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map(product => (
          <div key={product.id} className="bg-gray-900 rounded-xl overflow-hidden border border-gray-800 hover:border-gray-700 transition-all">
            <div className="relative h-64 bg-gray-800">
              <Image 
                src={product.image} 
                alt={product.name}
                fill
                className="object-cover"
              />
            </div>
            
            <div className="p-4">
              <p className="text-sm text-gray-400">{product.category}</p>
              <h3 className="font-semibold text-lg mt-1">{product.name}</h3>
              
              <div className="flex justify-between items-center mt-4">
                <p className="text-2xl font-bold">${product.price}</p>
                <p className={`text-sm ${product.stock > 50 ? 'text-green-500' : 'text-orange-500'}`}>
                  {product.stock} in stock
                </p>
              </div>

              <div className="flex gap-1 mt-3">
                {product.size.map(s => (
                  <span key={s} className="text-xs bg-gray-800 px-2 py-1 rounded">{s}</span>
                ))}
              </div>

              <div className="flex gap-2 mt-6">
                <button className="flex-1 bg-gray-800 hover:bg-gray-700 py-2 rounded-lg text-sm">Edit</button>
                <button className="flex-1 bg-red-600/10 hover:bg-red-600/20 text-red-500 py-2 rounded-lg text-sm">Delete</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

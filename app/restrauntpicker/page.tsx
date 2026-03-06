"use client";
import { useState } from "react";

export default function RestaurantPicker() {
  const [category, setCategory] = useState("");
  const [result, setResult] = useState("");

  const handlePick = async () => {
    if (!category) return;
    const url = `https://afoapieg-h3cag2d5cbh6ajd8.westus3-01.azurewebsites.net/RestaurantPicker/Pick/${encodeURIComponent(category)}`;
    try {
      const response = await fetch(url);
      const data = await response.text();
      setResult(data);
    } catch (error) {
      setResult("Error connecting to API");
    }
     <a href="/" className="block mt-6 text-center text-blue-400 hover:underline">
          Back to Home
        </a>
  };

  return (
    <div className="bg-gray-900 min-h-screen text-gray-200 flex justify-center pt-10">
      <div className="max-w-md w-full p-6 bg-gray-800 rounded shadow">
        <h1 className="text-2xl font-bold mb-4 text-center">Restaurant Picker</h1>
        <p className="text-sm text-center mb-4 text-gray-400">Try "coffee", "italian", or "chinese"</p>
        <input type="text" placeholder="Enter category" value={category} onChange={(e) => setCategory(e.target.value)} className="border p-2 rounded w-full mb-4 text-gray-900" />
        <button onClick={handlePick} className="bg-red-600 text-white p-2 rounded w-full">Pick for me!</button>
        <div className="mt-4 p-4 bg-gray-700 rounded text-center font-bold text-xl">{result}</div>
      </div>
    </div>
  );
}
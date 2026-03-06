"use client";
import { useState } from "react";
import Link from "next/link";

export default function NumReverse() {
  const [num, setNum] = useState("");
  const [result, setResult] = useState("");

  const handleReverse = async () => {
  
    if (num === "") {
      alert("Please enter a number first!");
      return;
    }

    const url = `https://afoapieg-h3cag2d5cbh6ajd8.westus3-01.azurewebsites.net/ReverseItNumbers/Reverse/${num}`;

    try {
      const response = await fetch(url);
      const data = await response.text();
      setResult("Result: " + data);
    } catch (error) {
      setResult("Error: Could not connect to API");
    }
  };

  return (
    <div className="bg-gray-900 min-h-screen text-gray-200 flex flex-col items-center pt-10">
      <div className="max-w-md w-full p-6 bg-gray-800 rounded shadow-lg">
        <h1 className="text-2xl font-bold mb-4 text-center">Number Reverse</h1>

        
        <input
          type="number"
          placeholder="Enter numbers only"
          value={num}
          onChange={(e) => setNum(e.target.value)}
          className="border p-2 rounded w-full mb-4 text-gray-900"
        />

        <button
          onClick={handleReverse}
          className="bg-orange-600 text-white p-2 rounded w-full mb-4"
        >
          Reverse Now
        </button>

        <div className="mt-4 p-4 bg-gray-700 rounded text-center">
          {result}
        </div>

        <Link href="/" className="block mt-4 text-center text-blue-400">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
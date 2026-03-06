"use client";
import { useState } from "react";

export default function OddOrEven() {
  const [num, setNum] = useState("");
  const [result, setResult] = useState("");

  const handleCheck = async () => {
    if (num === "") return;
    const url = `https://afoapieg-h3cag2d5cbh6ajd8.westus3-01.azurewebsites.net/OddOrEven/Check/${num}`;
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
        <h1 className="text-2xl font-bold mb-4 text-center">Odd or Even</h1>
        <input type="number" placeholder="Enter a number" value={num} onChange={(e) => setNum(e.target.value)} className="border p-2 rounded w-full mb-4 text-gray-900" />
        <button onClick={handleCheck} className="bg-indigo-600 text-white p-2 rounded w-full">Check</button>
        <div className="mt-4 p-4 bg-gray-700 rounded text-center">{result}</div>
      </div>
    </div>
  );
}
"use client";
import { useState } from "react";
import Link from "next/link";

export default function ReverseIt() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");

  const handleReverse = async () => {
    if (!input) return;
    const url = `https://afoapieg-h3cag2d5cbh6ajd8.westus3-01.azurewebsites.net/ReverseIt/Reverse/${encodeURIComponent(input)}`;
    try {
      const response = await fetch(url);
      const data = await response.text();
      setResult(data);
    } catch (error) {
      setResult("Error");
    }
     <a href="/" className="block mt-6 text-center text-blue-400 hover:underline">
          Back to Home
        </a>
  };

  return (
    <div className="bg-gray-900 min-h-screen text-gray-200 flex flex-col items-center pt-10">
      <div className="max-w-md w-full p-6 bg-gray-800 rounded shadow">
        <h2 className="text-xl font-bold mb-4">Reverse It</h2>
        <input placeholder="Type anything" onChange={(e) => setInput(e.target.value)} className="p-2 mb-4 w-full text-black rounded" />
        <button onClick={handleReverse} className="bg-teal-600 p-2 w-full rounded">Reverse</button>
        <p className="mt-4 text-center">{result}</p>
        <Link href="/" className="block mt-4 text-blue-400">Back Home</Link>
      </div>
    </div>
  );
}
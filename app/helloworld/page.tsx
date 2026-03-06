"use client";
import { useState } from "react";

export default function HelloWorld() {
  const [name, setName] = useState("");
  const [result, setResult] = useState("");

  const handleHello = async () => {
    if (!name) {
      alert("Please enter your name!");
      return;
    }

    const url =
      "https://afoapieg-h3cag2d5cbh6ajd8.westus3-01.azurewebsites.net/helloworld/Hello/" +
      encodeURIComponent(name);

    try {
      const response = await fetch(url);
      const data = await response.text();
      setResult(data);
    } catch (error) {
      setResult("Error: Could not connect to API");
      console.error(error);
    }
  };

  return (
    <div className="bg-gray-900 min-h-screen font-sans text-gray-200 flex justify-center pt-10">
      <div className="max-w-md w-full p-6 bg-gray-800 rounded shadow">
        <h1 className="text-2xl font-bold mb-4 text-center">Say Hello</h1>

        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 rounded w-full mb-4 text-gray-900"
        />

        <button
          onClick={handleHello}
          className="bg-blue-600 text-white p-2 rounded w-full mb-4"
        >
          Say Hello
        </button>

        <div className="mt-4 p-4 bg-gray-700 rounded text-center">
          {result}
        </div>
      </div>
       <a href="/" className="block mt-6 text-center text-blue-400 hover:underline">
          Back to Home
        </a>
    </div>
    
  );
}
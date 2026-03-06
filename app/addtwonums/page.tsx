"use client";
import { useState } from "react";

export default function AddTwoNumbers() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState("");

  const handleAdd = async () => {
    if (num1 === "" || num2 === "") {
      alert("Please enter both numbers!");
      return;
    }

    const url = `https://afoapieg-h3cag2d5cbh6ajd8.westus3-01.azurewebsites.net/AddTwoNumbers/Add/${num1}/${num2}`;

    try {
      const response = await fetch(url);
      const data = await response.text();
      setResult("Result: " + data);
    } catch (error) {
      setResult("Error: Could not connect to API");
      console.error(error);
    }
  };

  return (
    <div className="bg-gray-900 min-h-screen font-sans text-gray-200 flex justify-center pt-10">
      <div className="max-w-md w-full p-6 bg-gray-800 rounded shadow">
        <h1 className="text-2xl font-bold mb-4 text-center">
          Adding Two Numbers
        </h1>

        <input
          type="number"
          placeholder="Enter first number"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
          className="border p-2 rounded w-full mb-4 text-gray-900"
        />

        <input
          type="number"
          placeholder="Enter second number"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
          className="border p-2 rounded w-full mb-4 text-gray-900"
        />

        <button
          onClick={handleAdd}
          className="bg-green-600 text-white p-2 rounded w-full mb-4"
        >
          Add
        </button>

        <div className="mt-4 p-4 bg-gray-700 rounded text-center">
          {result}
        </div>
        <a href="/" className="block mt-6 text-center text-blue-400 hover:underline">
          Back to Home
        </a>
      </div>
    </div>
  );
}
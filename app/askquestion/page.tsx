"use client";
import { useState } from "react";

export default function AskQuestions() {
  const [name, setName] = useState("");
  const [wakeUpTime, setWakeUpTime] = useState("");
  const [answer, setAnswer] = useState("");

  const handleAsk = async () => {
    if (!name || !wakeUpTime) return;

    const url = `https://afoapieg-h3cag2d5cbh6ajd8.westus3-01.azurewebsites.net/AskQuestions/Ask/${encodeURIComponent(
      name
    )}/${encodeURIComponent(wakeUpTime)}`;

    try {
      const response = await fetch(url);
      const data = await response.text();
      setAnswer(data);
    } catch (error) {
      setAnswer("Error: Could not connect to API");
      console.error(error);
    }
  };

  return (
    <div className="bg-gray-900 min-h-screen font-sans text-gray-200 flex justify-center pt-10">
      <div className="max-w-md w-full p-6 bg-gray-800 rounded shadow">
        <h1 className="text-2xl font-bold mb-4 text-center">Ask a Question</h1>

        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 rounded w-full mb-4 text-gray-900"
        />

        <input
          type="text"
          placeholder="Enter your wake-up time (e.g., 07:30)"
          value={wakeUpTime}
          onChange={(e) => setWakeUpTime(e.target.value)}
          className="border p-2 rounded w-full mb-4 text-gray-900"
        />

        <button
          onClick={handleAsk}
          className="bg-purple-600 text-white p-2 rounded w-full mb-4"
        >
          Ask
        </button>

        <div className="mt-4 p-4 bg-gray-700 rounded text-center">
          {answer}
        </div>
         <a href="/" className="block mt-6 text-center text-blue-400 hover:underline">
          Back to Home
        </a>
      </div>
    </div>
  );
}
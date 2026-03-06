"use client";
import { useState } from "react";
import Link from "next/link";

export default function Magic8Ball() {
  const [question, setQuestion] = useState("");
  const [result, setResult] = useState("");

  const askBall = async () => {
    if (!question) return;

  
    const url = `https://afoapieg-h3cag2d5cbh6ajd8.westus3-01.azurewebsites.net/Magic8Ball/Ask?question=${encodeURIComponent(question)}`;

    try {
      const response = await fetch(url);
      const data = await response.text();
      setResult(data);
    } catch (error) {
      setResult("Error: Try a simpler question");
    }
  };

  return (
    <div className="bg-gray-900 min-h-screen text-gray-200 flex flex-col items-center pt-10">
      <div className="max-w-md w-full p-6 bg-gray-800 rounded shadow">
        <h1 className="text-2xl font-bold mb-4 text-center">Magic 8 Ball</h1>
        <input 
          placeholder="Ask a question..." 
          value={question}
          onChange={(e) => setQuestion(e.target.value)} 
          className="p-2 mb-4 w-full text-black rounded" 
        />
        <button onClick={askBall} className="bg-purple-600 p-2 w-full rounded">Shake Ball</button>
        <p className="mt-6 text-center italic text-xl">{result}</p>
        <Link href="/" className="block mt-10 text-center text-blue-400"> Back Home</Link>
      </div>
    </div>
  );
}
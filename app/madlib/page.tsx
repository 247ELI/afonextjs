"use client";
import { useState } from "react";
import Link from "next/link";

export default function Madlib() {
  const [name, setName] = useState("");
  const [color, setColor] = useState("");
  const [animal, setAnimal] = useState("");
  const [place, setPlace] = useState("");
  const [result, setResult] = useState("");

  const handleMadlib = async () => {
    if (!name || !color || !animal || !place) {
      alert("Please fill in all 4 boxes first!");
      return;
    }

    const url = `https://afoapieg-h3cag2d5cbh6ajd8.westus3-01.azurewebsites.net/MadLib/GetMadLib?name=${name}&color=${color}&animal=${animal}&place=${place}`;

    try {
      const response = await fetch(url);
      
     
      if (!response.ok) {
        const fallbackUrl = `https://afoapieg-h3cag2d5cbh6ajd8.westus3-01.azurewebsites.net/Madlib/Story/${name}/${color}/${animal}/${place}`;
        const fallbackRes = await fetch(fallbackUrl);
        const fallbackData = await fallbackRes.text();
        setResult(fallbackData);
        return;
      }

      const data = await response.text();
      setResult(data);
    } catch (error) {
      setResult("Error: Could not connect to the story generator.");
    }
  };

  return (
    <div className="bg-gray-900 min-h-screen text-gray-200 flex flex-col items-center pt-10">
      <div className="max-w-md w-full p-6 bg-gray-800 rounded shadow-lg border border-yellow-600/30">
        <h1 className="text-2xl font-bold mb-4 text-center text-yellow-500">Madlib Story</h1>
        
        <input placeholder="A Name" value={name} onChange={(e) => setName(e.target.value)} className="p-2 mb-2 w-full text-black rounded" />
        <input placeholder="A Color" value={color} onChange={(e) => setColor(e.target.value)} className="p-2 mb-2 w-full text-black rounded" />
        <input placeholder="An Animal" value={animal} onChange={(e) => setAnimal(e.target.value)} className="p-2 mb-2 w-full text-black rounded" />
        <input placeholder="A Place" value={place} onChange={(e) => setPlace(e.target.value)} className="p-2 mb-4 w-full text-black rounded" />
        
        <button onClick={handleMadlib} className="bg-yellow-600 hover:bg-yellow-700 transition-colors p-2 w-full rounded font-bold text-white">
          Generate Story
        </button>

        <div className="mt-6 p-4 bg-gray-700 rounded min-h-80px">
          <p className="text-center italic">{result || "Your story will appear here..."}</p>
        </div>

        <Link href="/" className="block mt-6 text-center text-blue-400 hover:underline">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
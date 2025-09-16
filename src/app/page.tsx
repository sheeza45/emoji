"use client";

import { useState } from "react";
import EmojiCard from "@/components/EmojiCard";

const emojis = [
  { emoji: "😀", name: "grinning" },
  { emoji: "😂", name: "joy" },
  { emoji: "😍", name: "heart eyes" },
  { emoji: "😎", name: "cool" },
  { emoji: "😭", name: "cry" },
  { emoji: "🔥", name: "fire" },
  { emoji: "💯", name: "100" },
  { emoji: "👍", name: "thumbs up" },
  { emoji: "🎉", name: "party" },
  { emoji: "🌸", name: "flower" },
];

export default function Home() {
  const [search, setSearch] = useState("");

  const filteredEmojis = emojis.filter((e) =>
    e.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col items-center min-h-screen p-6 bg-gray-50">
      <h1 className="text-3xl font-bold mb-6">😀 Emoji Picker App</h1>

      <input
        type="text"
        placeholder="Search emoji..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="px-4 py-2 mb-6 w-72 border rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
      />

      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 gap-4">
        {filteredEmojis.map((e) => (
          <EmojiCard key={e.name} emoji={e.emoji} name={e.name} />
        ))}
      </div>
    </div>
  );
}

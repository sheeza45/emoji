"use client";

type Props = {
  emoji: string;
  name: string;
};

export default function EmojiCard({ emoji, name }: Props) {
  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(emoji);
    alert(`Copied ${emoji} to clipboard!`);
  };

  return (
    <div
      onClick={copyToClipboard}
      className="flex flex-col items-center p-4 bg-white rounded-xl shadow hover:shadow-lg cursor-pointer transition"
    >
      <span className="text-4xl mb-2">{emoji}</span>
      <p className="text-sm text-gray-600">{name}</p>
    </div>
  );
}

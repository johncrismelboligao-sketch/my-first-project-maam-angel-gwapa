"use client";

import { useState } from "react";

export default function FavoriteButton() {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <button
      onClick={() => setIsFavorite(!isFavorite)}
      className={`mt-4 mr-4 inline-block rounded-md px-4 py-2 font-semibold text-white transition ${
        isFavorite
          ? "bg-blue-800 hover:bg-blue-900"
          : "bg-blue-600 hover:bg-blue-700"
      }`}
    >
      {isFavorite ? "Favorited" : "Add to favorites"}
    </button>
  );
}
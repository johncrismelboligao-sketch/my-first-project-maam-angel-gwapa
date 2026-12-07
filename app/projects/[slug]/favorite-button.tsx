"use client";

import { useState } from "react";

export default function FavoriteButton() {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <button
      onClick={() => setIsFavorite(!isFavorite)}
      className="mt-4 mr-4 inline-block underline"
    >
      {isFavorite ? "Favorited" : "Add to favorites"}
    </button>
  );
}
"use client"

import { useState } from "react"

export default function LikeButton() {
  const [Likes, setLikes] = useState(0)

    return (
        <button 
            onClick={() => setLikes(Likes + 1)}
            className="px-4 py-2 bg-blue-500 text-white rounded"
        >
            Likes: {Likes}

        </button>
    )
}
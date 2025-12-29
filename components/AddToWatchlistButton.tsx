'use client';

import { FilmDetail } from "@/lib/api";

export default function AddToWatchlistButton({ film }: { film: FilmDetail }) {
  const addToWatchlist = () => {
    const stored = localStorage.getItem("watchlist");
    const watchlist = stored ? JSON.parse(stored) : [];
    if (!watchlist.find((f: FilmDetail) => f.bookId === film.bookId)) {
      watchlist.push(film);
      localStorage.setItem("watchlist", JSON.stringify(watchlist));
      alert("Added to watchlist!");
    } else {
      alert("Already in watchlist!");
    }
  };

  return (
    <button
      onClick={addToWatchlist}
      className="bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white font-semibold py-3 px-6 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg"
    >
      + Add to Watchlist
    </button>
  );
}

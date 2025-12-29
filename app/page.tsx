import Link from "next/link";
import Image from "next/image";
import { getLatest, getTrending, getPopularSearch, searchDrama, Film } from "@/lib/api";
import FilmCard from "@/components/FilmCard";
import Header from "@/components/Header";
import { Metadata } from "next";

async function getDashboardData(search?: string) {
  if (search) {
    try {
      const results = await searchDrama(search);
      return { latest: [], trending: [], popular: [], searchResults: results };
    } catch (error) {
      console.error(error);
      return { latest: [], trending: [], popular: [], searchResults: [] };
    }
  }
  try {
    const [latest, trending, popular] = await Promise.all([
      getLatest(),
      getTrending(),
      getPopularSearch(),
    ]);
    return { latest, trending, popular, searchResults: null };
  } catch (error) {
    console.error(error);
    return { latest: [], trending: [], popular: [], searchResults: null };
  }
}

function FilmGrid({ films, title }: { films: Film[]; title: string }) {
  return (
    <section className="mb-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-white">{title}</h2>
        <div className="h-1 flex-1 ml-4 bg-gradient-to-r from-red-500 to-pink-500 rounded"></div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
        {films.map((film) => (
          <FilmCard key={film.bookId} film={film} />
        ))}
      </div>
    </section>
  );
}

export const metadata: Metadata = {
  title: "DramaBox Streaming - Tonton Drama Terbaru",
  description: "Streaming drama terbaru, trending, dan populer dari DramaBox API.",
  openGraph: {
    title: "DramaBox Streaming",
    description: "Tonton drama favorit Anda secara online.",
    type: "website",
  },
};

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ search?: string }>;
}) {
  const params = await searchParams;
  const { latest, trending, popular, searchResults } = await getDashboardData(params.search);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {searchResults ? (
          <div>
            <div className="mb-8">
              <h1 className="text-3xl font-bold text-white mb-2">Search Results</h1>
              <p className="text-gray-400">Found {searchResults.length} results for "{params.search}"</p>
            </div>
            <FilmGrid films={searchResults} title={`Results for "${params.search}"`} />
          </div>
        ) : (
          <div>
            {/* Hero Section */}
            <section className="text-center py-16 mb-12">
              <h1 className="text-5xl font-bold text-white mb-4">
                Welcome to <span className="bg-gradient-to-r from-red-400 to-pink-400 bg-clip-text text-transparent">DramaBox</span>
              </h1>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Discover and stream the latest Korean dramas, romantic series, and trending shows from around the world.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="#latest"
                  className="bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white font-semibold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105"
                >
                  Explore Latest
                </Link>
                <Link
                  href="/watchlist"
                  className="bg-gray-800 hover:bg-gray-700 text-white font-semibold py-3 px-8 rounded-full transition-all duration-300"
                >
                  My Watchlist
                </Link>
              </div>
            </section>

            <div id="latest">
              <FilmGrid films={latest} title="Latest Dramas" />
            </div>
            <FilmGrid films={trending} title="Trending Now" />
            <FilmGrid films={popular} title="Popular Searches" />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 border-t border-gray-800 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-400">
            <p>&copy; 2025 DramaBox Streaming. All rights reserved.</p>
            <p className="mt-2">Built with Next.js and Tailwind CSS</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

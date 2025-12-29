import Link from "next/link";
import Image from "next/image";
import { getDetail, getAllEpisodes, FilmDetail, Episode } from "@/lib/api";
import Header from "@/components/Header";
import AddToWatchlistButton from "@/components/AddToWatchlistButton";
import { Metadata } from "next";

async function getFilmData(bookId: string): Promise<FilmDetail> {
  try {
    const [detail, episodes] = await Promise.all([
      getDetail(bookId),
      getAllEpisodes(bookId),
    ]);
    return { ...detail, episodes };
  } catch (error) {
    console.error(error);
    throw new Error("Failed to load film data");
  }
}

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  try {
    const { id } = await params;
    const film = await getFilmData(id);
    return {
      title: `${film.bookName} - DramaBox Streaming`,
      description: film.introduction,
    };
  } catch {
    return {
      title: "Detail Film - DramaBox Streaming",
    };
  }
}

export default async function VideoDetail({ params }: { params: { id: string } }) {
  const { id } = await params;
  const film = await getFilmData(id);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <Link href="/" className="text-red-400 hover:text-red-300 transition-colors mb-4 inline-block">
            ← Back to Home
          </Link>
        </div>

        {/* Movie Details */}
        <div className="bg-gray-800 rounded-2xl overflow-hidden shadow-2xl mb-12">
          <div className="relative h-96 md:h-[500px]">
            {film.coverWap ? (
              <Image
                src={film.coverWap}
                alt={film.bookName}
                fill
                className="object-cover"
                priority
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center">
                <div className="text-gray-400 text-center">
                  <svg className="w-16 h-16 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  <p>No Image Available</p>
                </div>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
              <div className="flex flex-col md:flex-row gap-8 items-end">
                <div className="flex-shrink-0">
                  {film.cover || film.coverWap ? (
                    <Image
                      src={film.cover || film.coverWap!}
                      alt={film.bookName}
                      width={200}
                      height={300}
                      className="rounded-xl shadow-2xl"
                    />
                  ) : (
                    <div className="w-[200px] h-[300px] bg-gray-700 rounded-xl shadow-2xl flex items-center justify-center">
                      <svg className="w-12 h-12 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                      </svg>
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <h1 className="text-4xl font-bold mb-4">{film.bookName}</h1>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {film.tags?.slice(0, 5).map((tag, index) => (
                      <span key={index} className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>
                  {film.playCount && (
                    <p className="text-gray-300 mb-2">{film.playCount} views</p>
                  )}
                  <p className="text-gray-200 text-lg leading-relaxed max-w-3xl">{film.introduction}</p>
                  <div className="mt-6">
                    <AddToWatchlistButton film={film} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Episodes */}
        <section>
          <h2 className="text-3xl font-bold text-white mb-6">Episodes</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {film.episodes?.map((episode) => (
              <Link
                key={episode.chapterId}
                href={`/watch/${film.bookId}/${episode.chapterIndex}`}
                className="group bg-gray-800 rounded-xl p-4 hover:bg-gray-700 transition-all duration-300 hover:scale-105 hover:shadow-xl"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-red-400 font-semibold">Episode {episode.chapterIndex}</span>
                  <svg className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1.586a1 1 0 01.707.293l.707.707A1 1 0 0012.414 11H13m-3 3a1 1 0 100-2 1 1 0 000 2z" />
                  </svg>
                </div>
                <h3 className="text-white font-medium line-clamp-2">{episode.chapterName}</h3>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

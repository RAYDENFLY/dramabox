import Link from "next/link";
import { getAllEpisodes, getDetail, Episode, FilmDetail } from "@/lib/api";
import { notFound } from "next/navigation";
import VideoPlayer from "@/components/VideoPlayer";
import Image from "next/image";

async function getEpisodeData(videoId: string, episodeIndex: number): Promise<{ episode: Episode; film: FilmDetail; allEpisodes: Episode[] }> {
  try {
    const [episodes, film] = await Promise.all([
      getAllEpisodes(videoId),
      getDetail(videoId)
    ]);
    const episode = episodes.find((ep: Episode) => ep.chapterIndex === episodeIndex);
    if (!episode) notFound();
    return { episode, film, allEpisodes: episodes };
  } catch (error) {
    console.error(error);
    notFound();
  }
}

export default async function WatchEpisode({
  params,
}: {
  params: { videoId: string; episode: string };
}) {
  const { videoId, episode: episodeParam } = await params;
  const episodeIndex = parseInt(episodeParam);
  const { episode, film, allEpisodes } = await getEpisodeData(videoId, episodeIndex);

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <div className="bg-gray-900 border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link href={`/video/${videoId}`} className="text-red-400 hover:text-red-300 transition-colors flex items-center">
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Episodes
            </Link>
            <div className="text-white text-center">
              <h1 className="text-lg font-semibold">Episode {episode.chapterIndex}</h1>
              <p className="text-gray-400 text-sm">{episode.chapterName}</p>
            </div>
            <div className="w-24"></div> {/* Spacer for centering */}
          </div>
        </div>
      </div>

      {/* Film Details */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 border-b border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="flex-shrink-0">
              {(film.cover || film.coverWap) ? (
                <Image
                  src={film.cover || film.coverWap!}
                  alt={film.bookName}
                  width={150}
                  height={200}
                  className="rounded-lg shadow-lg"
                />
              ) : (
                <div className="w-[150px] h-[200px] bg-gray-700 rounded-lg shadow-lg flex items-center justify-center">
                  <svg className="w-8 h-8 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                </div>
              )}
            </div>
            <div className="flex-1">
              <Link href={`/video/${film.bookId}`} className="text-red-400 hover:text-red-300 text-sm mb-2 inline-block">
                ← Back to Film Details
              </Link>
              <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">{film.bookName}</h1>
              <div className="flex flex-wrap gap-2 mb-3">
                {film.tags?.slice(0, 4).map((tag, index) => (
                  <span key={index} className="bg-red-500 text-white px-2 py-1 rounded text-xs font-medium">
                    {tag}
                  </span>
                ))}
              </div>
              {film.viewCount && (
                <p className="text-gray-300 text-sm mb-2">{film.viewCount.toLocaleString()} views</p>
              )}
              <p className="text-gray-200 text-sm leading-relaxed max-w-2xl line-clamp-3">{film.introduction}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Video Player and Episode List */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Video Player Section */}
          <div className="lg:col-span-2">
            <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-2xl mb-6">
              <VideoPlayer episode={episode} videoId={videoId} />
            </div>

            {/* Episode Info */}
            <div className="bg-gray-800 rounded-xl p-6 mb-6">
              <h2 className="text-2xl font-bold text-white mb-2">{episode.chapterName}</h2>
              <div className="flex items-center text-gray-400 mb-4">
                <span>Episode {episode.chapterIndex}</span>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed">{film.introduction}</p>
            </div>

            {/* Episode Navigation */}
            <div className="flex justify-between items-center">
              <Link
                href={episode.chapterIndex > 0 ? `/watch/${videoId}/${episode.chapterIndex - 1}` : '#'}
                className={`flex items-center gap-3 px-6 py-3 rounded-xl transition-all duration-200 ${
                  episode.chapterIndex > 0
                    ? 'bg-gray-800 hover:bg-gray-700 text-white'
                    : 'bg-gray-700 text-gray-500 cursor-not-allowed pointer-events-none'
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                <div className="text-left">
                  <div className="text-sm text-gray-400">Previous</div>
                  <div className="font-medium">Episode {episode.chapterIndex}</div>
                </div>
              </Link>

              <Link
                href={`/watch/${videoId}/${episode.chapterIndex + 1}`}
                className="flex items-center gap-3 px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl transition-all duration-200"
              >
                <div className="text-right">
                  <div className="text-sm text-red-200">Next</div>
                  <div className="font-medium">Episode {episode.chapterIndex + 2}</div>
                </div>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Episode List Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-gray-800 rounded-xl p-6 sticky top-8">
              <h3 className="text-xl font-bold text-white mb-4">Episodes</h3>
              <div className="max-h-96 overflow-y-auto space-y-2">
                {allEpisodes.map((ep) => (
                  <Link
                    key={ep.chapterId}
                    href={`/watch/${videoId}/${ep.chapterIndex}`}
                    className={`block p-3 rounded-lg transition-all duration-200 ${
                      ep.chapterIndex === episode.chapterIndex
                        ? 'bg-red-600 text-white'
                        : 'bg-gray-700 hover:bg-gray-600 text-gray-300 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium truncate">
                          Episode {ep.chapterIndex}
                        </div>
                        <div className="text-xs text-gray-400 truncate">
                          {ep.chapterName}
                        </div>
                      </div>
                      {ep.chapterIndex === episode.chapterIndex && (
                        <div className="ml-2">
                          <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                        </div>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

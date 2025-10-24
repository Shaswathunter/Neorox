import DownloadCard from "./DownloadCard";

export default function DownloadsSection({ games = [] }) {
  return (
    <section id="download" className="py-8">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-xl font-bold mb-4">Downloads</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {games.map((g) => (
            <DownloadCard key={g.title} game={g} />
          ))}
        </div>
      </div>
    </section>
  );
}

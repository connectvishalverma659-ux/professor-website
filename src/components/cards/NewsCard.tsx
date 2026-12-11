import { News } from "@/types/news";

type NewsCardProps = {
news: News;
};

export default function NewsCard({
news,
}: NewsCardProps) {
return ( <div className="p-6 overflow-hidden rounded-lg shadow-md hover:shadow-[0_15px_30px_rgba(26,46,74,0.20)] transition-shadow duration-300 bg-[#E6EFFB]  backdrop-blur-sm">

  <h3 className="font-[var(--font-playfair)] px-1 text-xl font-semibold mb-3">
    {news.title}
  </h3>

  <p className="font-[var(--font-inter)] px-2 text-sm text-gray-500 mb-3">
    {news.category} {news.date}
  </p>

  <p className="font-[var(--font-inter)] px-2 text-gray-700">
    {news.description}
  </p>

</div>

);
}

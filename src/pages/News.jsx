import BlogGrid from '../components/news/BlogGrid';

export default function News() {
  return (
    <div className="w-full">
      <div className="pt-24 pb-8 text-center px-6">
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">The Modern Alchemist</h1>
        <p className="text-xl text-slate-400 max-w-3xl mx-auto">
          Insights, updates, and research papers from the bleeding edge of civilizational infrastructure.
        </p>
      </div>
      <BlogGrid />
    </div>
  );
}

import { useState, useEffect } from 'react';
import { Search, ExternalLink, Activity, Zap, Clock } from 'lucide-react';

export default function App() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('Artificial Intelligence');
  const [trigger, setTrigger] = useState('Artificial Intelligence');

  useEffect(() => {
    const fetchNews = async () => {
      setLoading(true);
      try {
        const res = await fetch(`https://hn.algolia.com/api/v1/search_by_date?query=${trigger}&tags=story&hitsPerPage=30&numericFilters=created_at_i>=1732982400`);
        const data = await res.json();
        setArticles(data.hits.filter(hit => hit.title && hit.url));
      } catch (error) {
        setArticles([]);
      } finally {
        setLoading(false);
      }
    };
    fetchNews();
  }, [trigger]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) setTrigger(search);
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString('en-US', options);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2 text-indigo-600">
            <Activity size={28} />
            <h1 className="text-2xl font-bold tracking-tight">GianNews</h1>
          </div>
          <form onSubmit={handleSearch} className="relative w-full sm:w-96">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search tech topics..."
              className="w-full pl-10 pr-4 py-2 bg-slate-100 border-transparent rounded-lg focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
            />
            <Search className="absolute left-3 top-2.5 text-slate-400" size={18} />
          </form>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex items-center gap-2 mb-8">
          <Zap className="text-amber-500" size={24} />
          <h2 className="text-xl font-semibold">Live Headlines: {trigger}</h2>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm animate-pulse h-48 flex flex-col">
                <div className="h-5 bg-slate-200 rounded w-full mb-2"></div>
                <div className="h-5 bg-slate-200 rounded w-3/4 mb-4"></div>
                <div className="h-3 bg-slate-100 rounded w-1/3 mb-8"></div>
                <div className="h-10 bg-slate-50 rounded w-full mt-auto"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article) => (
              <article key={article.objectID} className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex flex-col">
                <h3 className="text-lg font-semibold mb-2 line-clamp-2">{article.title}</h3>
                <div className="flex flex-col gap-1 text-sm text-slate-500 mb-6 mt-2">
                  <div className="flex items-center gap-2 text-indigo-500 font-medium">
                    <Clock size={14} />
                    <span>{formatDate(article.created_at)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>{article.author}</span>
                    <span>•</span>
                    <span>{article.points || 0} points</span>
                  </div>
                </div>
                <a
                  href={article.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto inline-flex items-center justify-center gap-2 w-full py-2.5 bg-indigo-50 text-indigo-700 font-medium rounded-lg hover:bg-indigo-100 transition-colors"
                >
                  Read Article
                  <ExternalLink size={16} />
                </a>
              </article>
            ))}
          </div>
        )}
        
        {!loading && articles.length === 0 && (
          <div className="text-center py-20 text-slate-500">
            <p className="text-lg">No articles found from Dec 2024 to present for "{trigger}".</p>
          </div>
        )}
      </main>
    </div>
  );
}
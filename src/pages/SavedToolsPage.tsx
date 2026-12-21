import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Trash2, ArrowRight } from 'lucide-react';
import { getToolById, TOOLS } from '../data/tools';
import { useSavedTools } from '../hooks/useSavedTools';
import { useSEO } from '../hooks/useSEO';
import { CircularToolCard } from '../components/CircularToolCard';

export const SavedToolsPage: React.FC = () => {
  const { savedIds, clearSavedTools } = useSavedTools();
  const savedTools = savedIds
    .map((id) => getToolById(id))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  useSEO({
    title: 'Saved YouTube Tools — Your Favorites',
    description:
      'Access your bookmarked YouTube creator tools saved locally inside your browser on RajYouTubeBox.',
    path: '/saved',
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Saved Tools', path: '/saved' },
    ],
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#FF0033] to-[#FF5E7E] text-white flex items-center justify-center shadow-[0_0_22px_rgba(255,0,51,0.55)]">
            <Heart className="w-6 h-6 fill-current" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A] dark:text-white">
              Saved YouTube Tools
            </h1>
            <p className="text-sm text-[#475569] dark:text-[#CBD5E1]/80 mt-0.5">
              {savedTools.length} saved locally in your browser · No account required
            </p>
          </div>
        </div>

        {savedTools.length > 0 && (
          <button
            type="button"
            onClick={clearSavedTools}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-200 dark:border-[#FF1744]/40 bg-white dark:bg-[#080D24] text-xs font-bold text-[#FF0033] dark:text-[#FF5E7E] hover:bg-[#FF0033] hover:text-white transition-all"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Clear All Saved</span>
          </button>
        )}
      </div>

      {savedTools.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {savedTools.map((tool) => (
            <CircularToolCard key={tool.id} tool={tool} />
          ))}
        </div>
      ) : (
        <div className="glass-panel rounded-3xl p-10 sm:p-14 text-center max-w-2xl mx-auto">
          <Heart className="w-12 h-12 mx-auto text-[#FF1744]/70 mb-4" />
          <h2 className="text-xl font-extrabold text-[#0F172A] dark:text-white">
            No saved tools yet
          </h2>
          <p className="mt-2 text-sm text-[#475569] dark:text-[#CBD5E1]/80">
            Tap the heart icon on any calculator, generator, or checker to pin your favorites here for quick one-click access.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              to="/tools"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full btn-neon-red text-sm font-bold"
            >
              <span>Browse All {TOOLS.length} Tools</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/categories"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-slate-300 dark:border-[#00C8FF]/50 text-sm font-bold text-[#0F172A] dark:text-white hover:border-[#00F5FF]"
            >
              <span>Explore 15 Categories</span>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

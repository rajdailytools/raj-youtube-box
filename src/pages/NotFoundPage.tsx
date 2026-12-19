import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useSEO } from '../hooks/useSEO';
import { TOOLS } from '../data/tools';

export const NotFoundPage: React.FC = () => {
  useSEO({
    title: 'Page Not Found — RajYouTubeBox',
    description: 'The requested page could not be found on RajYouTubeBox.',
    path: '/404',
  });

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
      <p className="text-xs font-mono font-bold text-[#E62117] dark:text-[#FF7770]">404</p>
      <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-[#20242B] dark:text-[#F3F5F8]">
        Page not found
      </h1>
      <p className="mt-3 text-sm sm:text-base text-[#69717C] dark:text-[#9BA3B0]">
        The page you are looking for does not exist or may have moved. Browse all {TOOLS.length} free
        YouTube creator tools below.
      </p>
      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#E62117] hover:bg-[#CC1B12] text-white text-sm font-semibold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
        <Link
          to="/tools"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#E9EAEE] dark:border-[#2A3140] text-[#20242B] dark:text-[#F3F5F8] text-sm font-semibold hover:border-[#E62117]/50 transition-colors"
        >
          <span>Explore All Tools</span>
        </Link>
      </div>
    </div>
  );
};

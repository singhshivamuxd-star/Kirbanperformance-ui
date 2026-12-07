import React from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { ARTICLES } from '../data/articles';
import { SafeImage } from '../components/common/SafeImage';

export const ArticleDetails: React.FC = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const article = ARTICLES.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="p-6 text-center space-y-3">
        <p className="text-sm font-semibold text-zinc-900">Article not found</p>
        <Link to="/inner-circle" className="text-xs text-[#d9232e] underline">
          Back to Inner Circle
        </Link>
      </div>
    );
  }

  const related = ARTICLES.filter((a) => a.id !== article.id);

  return (
    <div className="p-3 pb-8 space-y-4">
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="flex items-center gap-1 text-xs font-semibold text-zinc-700 hover:text-zinc-900"
      >
        <ArrowLeft className="w-4 h-4" /> Back
      </button>

      <div className="h-44 rounded-xl overflow-hidden bg-white shadow-xs">
        <SafeImage src={article.image} alt={article.title} className="w-full h-full object-cover" />
      </div>

      <div className="space-y-1.5">
        <span className="text-[10px] font-bold uppercase tracking-wider text-[#d9232e]">
          {article.category} • {article.date}
        </span>
        <h1 className="font-display font-extrabold text-2xl leading-tight text-zinc-900">
          {article.title}
        </h1>
      </div>

      <div className="space-y-3 text-xs text-zinc-700 leading-relaxed">
        {article.content.map((para, idx) => (
          <p key={idx}>{para}</p>
        ))}
      </div>

      {related.length > 0 && (
        <div className="pt-4 border-t border-zinc-200 space-y-2.5">
          <h2 className="font-display font-bold text-base uppercase text-zinc-900">
            More from Inner Circle
          </h2>
          {related.map((r) => (
            <Link
              key={r.id}
              to={`/inner-circle/${r.slug}`}
              className="block bg-white shadow-xs border border-zinc-200 rounded-xl p-3"
            >
              <p className="text-xs font-bold text-zinc-900">{r.title}</p>
              <p className="text-[10px] text-zinc-500 mt-0.5">{r.date}</p>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

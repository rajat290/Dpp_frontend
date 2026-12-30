'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { ArrowRight, Clock3, Search, SlidersHorizontal } from '@/components/ui/icons';
import type { Article } from '@/lib/articles';

export function ResourceBrowser({ articles }: { articles: Article[] }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All topics');
  const categories = ['All topics', ...Array.from(new Set(articles.map(article => article.category)))];
  const results = useMemo(() => articles.filter(article => {
    const matchesCategory = category === 'All topics' || article.category === category;
    const searchable = `${article.title} ${article.description} ${article.category} ${article.content.map(section => section.heading + ' ' + section.body).join(' ')}`.toLowerCase();
    return matchesCategory && searchable.includes(query.trim().toLowerCase());
  }), [articles, category, query]);

  return (
    <div className="resource-browser">
      <div className="resource-controls">
        <label className="resource-search"><Search size={17}/><input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search topics, questions or keywords…" aria-label="Search resources"/>{query && <button type="button" onClick={() => setQuery('')} aria-label="Clear search">×</button>}</label>
        <div className="resource-filter-label"><SlidersHorizontal size={14}/><span>FILTER BY TOPIC</span></div>
        <div className="resource-categories" aria-label="Filter resources by topic">
          {categories.map(item => <button key={item} type="button" className={category === item ? 'active' : ''} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}
        </div>
        <p className="resource-result-count" aria-live="polite">Showing <strong>{results.length}</strong> of {articles.length} guides</p>
      </div>
      <div className="resource-list">
        {results.map((article, index) => (
          <Link className="resource-card" href={`/resources/${article.slug}`} key={article.slug}>
            <span className="resource-card-index">{String(index + 1).padStart(2, '0')}</span>
            <div className="resource-card-main">
              <div className="resource-card-meta"><span>{article.category}</span><span>{new Date(article.date + 'T00:00:00').toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })}</span></div>
              <h3>{article.title}</h3>
              <p>{article.description}</p>
              <span className="resource-card-read"><Clock3 size={13}/>{article.read}<span className="read-divider">/</span>Read guide</span>
            </div>
            <span className="resource-card-arrow" aria-hidden="true"><ArrowRight size={19}/></span>
          </Link>
        ))}
      </div>
      {!results.length && <div className="resource-empty"><Search size={22}/><b>No guides match that search.</b><p>Try a different keyword or reset the topic filter.</p><button type="button" onClick={() => { setQuery(''); setCategory('All topics'); }}>Clear filters</button></div>}
    </div>
  );
}
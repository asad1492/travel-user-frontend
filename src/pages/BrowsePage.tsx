import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { publicApi } from '../lib/api';
import { SiteHeader } from '../components/SiteHeader';

export function BrowsePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');

  const category = searchParams.get('category') || '';
  const subcategory = searchParams.get('subcategory') || '';
  const page = Number(searchParams.get('page') || '0');

  const { data: categories = [] } = useQuery({
    queryKey: ['categories'],
    queryFn: () => publicApi.getCategories(),
  });

  const { data: results, isLoading } = useQuery({
    queryKey: ['search', category, subcategory, searchParams.get('q'), page],
    queryFn: () =>
      publicApi.searchPages({
        category,
        subcategory,
        q: searchParams.get('q') || '',
        page,
        size: 12,
      }),
  });

  const subcategories = useMemo(() => {
    const parent = categories.find((c) => c.slug === category);
    return parent?.children || [];
  }, [categories, category]);

  function applyFilters(updates: Record<string, string>) {
    const next = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([key, value]) => {
      if (value) next.set(key, value);
      else next.delete(key);
    });
    next.delete('page');
    setSearchParams(next);
  }

  function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    applyFilters({ q: query });
  }

  return (
    <>
      <SiteHeader />
      <div className="browse-page">
        <h1>Browse Travel</h1>

        <form className="filter-bar" onSubmit={handleSearch}>
          <input
            placeholder="Search pages..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <select value={category} onChange={(e) => applyFilters({ category: e.target.value, subcategory: '' })}>
            <option value="">All categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
          {subcategories.length > 0 && (
            <select
              value={subcategory}
              onChange={(e) => applyFilters({ subcategory: e.target.value })}
            >
              <option value="">All subcategories</option>
              {subcategories.map((c) => (
                <option key={c.id} value={c.slug}>
                  {c.name}
                </option>
              ))}
            </select>
          )}
          <button type="submit">Search</button>
        </form>

        {isLoading && <p>Loading results...</p>}

        <div className="results-grid">
          {results?.content.map((item) => (
            <Link key={item.id} to={`/${item.slug}`} className="result-card">
              <h3>{item.title}</h3>
              <p>{item.seoDescription || `View ${item.title}`}</p>
              <span className="result-meta">
                {item.publishedAt ? new Date(item.publishedAt).toLocaleDateString() : ''}
              </span>
            </Link>
          ))}
        </div>

        {results && results.content.length === 0 && (
          <p className="empty-state">No published pages found.</p>
        )}

        {results && results.totalPages > 1 && (
          <div className="pagination">
            <button
              disabled={page <= 0}
              onClick={() => {
                const next = new URLSearchParams(searchParams);
                next.set('page', String(page - 1));
                setSearchParams(next);
              }}
            >
              Previous
            </button>
            <span>
              Page {page + 1} of {results.totalPages}
            </span>
            <button
              disabled={page >= results.totalPages - 1}
              onClick={() => {
                const next = new URLSearchParams(searchParams);
                next.set('page', String(page + 1));
                setSearchParams(next);
              }}
            >
              Next
            </button>
          </div>
        )}
      </div>
    </>
  );
}

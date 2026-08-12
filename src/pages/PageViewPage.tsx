import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { publicApi } from '../lib/api';
import { PageRenderer } from '../components/PageRenderer';
import { SiteHeader } from '../components/SiteHeader';

export function PageViewPage() {
  const { slug } = useParams<{ slug: string }>();

  const { data: page, isLoading, error } = useQuery({
    queryKey: ['page', slug],
    queryFn: () => publicApi.getPageBySlug(slug!),
    enabled: !!slug,
  });

  useEffect(() => {
    if (page) {
      document.title = page.seoTitle || page.title;
    }
  }, [page]);

  return (
    <>
      <SiteHeader />
      {isLoading && <div className="page-message">Loading...</div>}
      {error && (
        <div className="page-message">
          <h1>Page not found</h1>
          <p>The page you are looking for does not exist.</p>
          <Link to="/">Go home</Link>
        </div>
      )}
      {page && <PageRenderer page={page} />}
    </>
  );
}

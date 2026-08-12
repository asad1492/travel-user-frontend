import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { publicApi } from '../lib/api';
import { PageRenderer } from '../components/PageRenderer';
import { SiteHeader } from '../components/SiteHeader';

export function HomePage() {
  const { data: page, isLoading, error } = useQuery({
    queryKey: ['rootPage'],
    queryFn: () => publicApi.getRootPage(),
    retry: false,
  });

  useEffect(() => {
    if (page) {
      document.title = page.seoTitle || page.title;
      const meta = document.querySelector('meta[name="description"]');
      if (meta && page.seoDescription) {
        meta.setAttribute('content', page.seoDescription);
      }
    }
  }, [page]);

  return (
    <>
      <SiteHeader />
      {isLoading && <div className="page-message">Loading...</div>}
      {error && (
        <div className="page-message">
          <h1>Welcome to Travel</h1>
          <p>No landing page published yet. Create and publish a root page in the CMS.</p>
        </div>
      )}
      {page && <PageRenderer page={page} />}
    </>
  );
}

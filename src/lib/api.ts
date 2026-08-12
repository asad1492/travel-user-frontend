const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

async function request<T>(path: string): Promise<T> {
  const response = await fetch(`${API_URL}${path}`);
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: response.statusText }));
    throw new Error(error.message || 'Request failed');
  }
  return response.json();
}

export const publicApi = {
  getRootPage: () => request<PublicPage>('/api/public/pages/root'),
  getPageBySlug: (slug: string) => request<PublicPage>(`/api/public/pages/slug/${slug}`),
  searchPages: (params: Record<string, string | number>) => {
    const query = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value !== '' && value !== undefined && value !== null) {
        query.set(key, String(value));
      }
    });
    return request<PageSearchResult>(`/api/public/pages?${query.toString()}`);
  },
  getCategories: () => request<Category[]>('/api/public/categories'),
  healthCheck: () => request<{ status: string }>('/actuator/health'),
};

export type Category = {
  id: number;
  name: string;
  slug: string;
  parentId: number | null;
  aliases: string[] | null;
  sortOrder: number;
  isActive: boolean;
  children?: Category[];
};

export type PublicPage = {
  id: number;
  title: string;
  slug: string;
  categoryId: number | null;
  subcategoryId: number | null;
  isRoot: boolean;
  status: string;
  puckData: Record<string, unknown>;
  seoTitle: string | null;
  seoDescription: string | null;
  publishedAt: string | null;
};

export type PageSearchResult = {
  content: PublicPage[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
};

import { useInfiniteQuery, keepPreviousData } from '@tanstack/react-query';
import { getFeedPage } from '../../di/feedContainer';

export function useFeedViewModel(search: string) {
  const q = useInfiniteQuery({
    queryKey: ['feed-clean', search],
    queryFn: ({ pageParam }) => getFeedPage.execute(pageParam, search), // ← use-case, НЕ feedApi
    initialPageParam: 1,
    getNextPageParam: p => (p.hasMore ? p.page + 1 : undefined),
    placeholderData: keepPreviousData,
  });
  return {
    items: q.data?.pages.flatMap(p => p.items) ?? [],
    isLoading: q.isLoading,
    loadMore: q.fetchNextPage,
    hasNextPage: q.hasNextPage,
  };
}

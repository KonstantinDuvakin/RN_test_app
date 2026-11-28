export interface FeedPageDto {
  items: { id: string; title: string }[];
  page: number;
  hasMore: boolean;
  total: number;
}

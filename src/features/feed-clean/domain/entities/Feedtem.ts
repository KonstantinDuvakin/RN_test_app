export interface FeedItem {
  id: string;
  title: string;
}
export interface FeedPage {
  items: FeedItem[];
  page: number;
  hasMore: boolean;
  total: number;
}

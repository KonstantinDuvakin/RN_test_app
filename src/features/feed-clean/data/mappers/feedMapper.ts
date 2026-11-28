import { FeedPageDto } from '../dto/FeedPageDto';
import { FeedPage } from '../../domain/entities/Feedtem.ts';
export const toFeedPage = (dto: FeedPageDto): FeedPage => ({
  items: dto.items.map(i => ({ id: i.id, title: i.title })),
  page: dto.page,
  hasMore: dto.hasMore,
  total: dto.total,
});

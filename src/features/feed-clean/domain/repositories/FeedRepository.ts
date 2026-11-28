import { FeedPage } from '../entities/Feedtem.ts';

export interface FeedRepository {
  getFeed(page: number, search: string): Promise<FeedPage>; // КОНТРАКТ, без реализации
}

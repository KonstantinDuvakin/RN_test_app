import { FeedRepository } from '../../domain/repositories/FeedRepository';
import { feedRemoteDataSource } from '../datasources/FeedRemoteDataSource';
import { toFeedPage } from '../mappers/feedMapper';
export class FeedRepositoryImpl implements FeedRepository {
  async getFeed(page: number, search: string) {
    const dto = await feedRemoteDataSource.getFeed(page, search);
    return toFeedPage(dto); // DTO → entity
  }
}

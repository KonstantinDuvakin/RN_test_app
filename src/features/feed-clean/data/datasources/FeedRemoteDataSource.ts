import { mockServer } from '../../../../shared/mock/mockServer';
import { FeedPageDto } from '../dto/FeedPageDto';
export const feedRemoteDataSource = {
  getFeed: (page: number, search: string): Promise<FeedPageDto> =>
    mockServer.getFeed({ page, search }),
};

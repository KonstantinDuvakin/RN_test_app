import { FeedRepositoryImpl } from '../data/repositories/FeedRepositoryImpl';
import { GetFeedPage } from '../domain/usecases/GetFeedPage';

const feedRepository = new FeedRepositoryImpl(); // выбор реализации — ЗДЕСЬ
export const getFeedPage = new GetFeedPage(feedRepository);

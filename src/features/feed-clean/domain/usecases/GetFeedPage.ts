import { FeedRepository } from '../repositories/FeedRepository';
export class GetFeedPage {
  constructor(private readonly repo: FeedRepository) {}
  execute(page: number, search: string) {
    // здесь живёт бизнес-логика: нормализация запроса, правила
    return this.repo.getFeed(page, search.trim());
  }
}

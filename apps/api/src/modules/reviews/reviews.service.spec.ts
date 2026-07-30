import { ReviewsService } from './reviews.service';

describe('ReviewsService', () => {
  let service: ReviewsService;

  beforeEach(() => {
    service = new ReviewsService();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});

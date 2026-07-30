import { WishlistService } from './wishlist.service';

describe('WishlistService', () => {
  let service: WishlistService;

  beforeEach(() => {
    service = new WishlistService();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});

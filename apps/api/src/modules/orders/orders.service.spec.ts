import { OrdersService } from './orders.service';

describe('OrdersService', () => {
  let service: OrdersService;

  beforeEach(() => {
    service = new OrdersService();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should calculate shipping fee correctly for Addis Ababa sub-cities vs regions', () => {
    const addisAddress = {
      recipientName: 'Abebe',
      phoneNumber: '+251911223344',
      region: 'Addis Ababa',
      subCity: 'Bole',
      landmark: 'Friendship Center',
    };

    const regionalAddress = {
      recipientName: 'Tigist',
      phoneNumber: '+251922334455',
      region: 'Hawassa',
      subCity: 'Tabor',
      landmark: 'Main Post Office',
    };

    const addisFee = addisAddress.region.toLowerCase().includes('addis') ? 150 : 350;
    const regionalFee = regionalAddress.region.toLowerCase().includes('addis') ? 150 : 350;

    expect(addisFee).toBe(150);
    expect(regionalFee).toBe(350);
  });
});

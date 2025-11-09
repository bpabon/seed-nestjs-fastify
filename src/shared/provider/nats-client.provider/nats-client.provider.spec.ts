import { NatsClientProvider } from './nats-client.provider';

describe('NatsClientProvider', () => {
  it('should be defined', () => {
    expect(new NatsClientProvider()).toBeDefined();
  });
});

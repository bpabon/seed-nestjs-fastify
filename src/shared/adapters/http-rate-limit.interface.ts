export interface HttpRateLimitAdapter {
  applyRateLimit(): Promise<void>;
}

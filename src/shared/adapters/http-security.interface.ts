export interface HttpSecurityAdapter {
  applySecurity(): Promise<void>;
}

export interface HttpCompressionAdapter {
  applyCompression(): Promise<void>;
}

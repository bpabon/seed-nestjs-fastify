export interface BcryptPort {
  hash(password: string, saltRounds?: number): Promise<string>;
  compare(plain: string, hashed: string): Promise<boolean>;
}

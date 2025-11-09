import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
@Injectable()
export class BcryptAdapter {
  async hash(password: string, saltRounds = 12): Promise<string> {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
    const hashed: string = await bcrypt.hash(password, saltRounds);
    return hashed;
  }

  async compare(plain: string, hashed: string): Promise<boolean> {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment, @typescript-eslint/no-unsafe-call, @typescript-eslint/no-unsafe-member-access
    const isMatch: boolean = await bcrypt.compare(plain, hashed);
    return isMatch;
  }
}

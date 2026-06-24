import { Injectable } from '@nestjs/common';
import { randomInt } from 'crypto';

@Injectable()
export class GeopositionService {
  async calcDistance(departurePoint: string, destinationPoint: string) {
    return randomInt(1, 30);
  }
}

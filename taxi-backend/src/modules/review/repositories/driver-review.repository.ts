import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { DriverReview } from '../entities/driver-review.entity';

@Injectable()
export class DriverReviewRepository extends Repository<DriverReview> {
  constructor(private dataSource: DataSource) {
    super(DriverReview, dataSource.createEntityManager());
  }

  async calcAvgRating(idDriver: number) {
    const query = `
    SELECT AVG(dr.rating) as avg_rating
    FROM driver_review dr
    JOIN "order" ord ON dr.id_order=ord.id_order
    WHERE ord.id_client=$1
    `
    const params = [idDriver]

    const result = await this.query(query, params);

    const rawAvg = result[0]?.avg_rating;
    
    return rawAvg ? parseFloat(rawAvg) : 5.0;
  }
}

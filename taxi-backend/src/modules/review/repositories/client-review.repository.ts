import { Injectable } from '@nestjs/common';
import { DataSource, Repository } from 'typeorm';
import { ClientReview } from '../entities/client-review.entity';

@Injectable()
export class ClientReviewRepository extends Repository<ClientReview> {
  constructor(private dataSource: DataSource) {
    super(ClientReview, dataSource.createEntityManager());
  }

  async calcAvgRating(idClient: number) {
    const query = `
    SELECT AVG(cr.rating) as avg_rating
    FROM client_review cr
    JOIN "order" ord ON cr.id_order=ord.id_order
    WHERE ord.id_client=$1
    `
    const params = [idClient]

    const result = await this.query(query, params);

    const rawAvg = result[0]?.avg_rating;
    
    return rawAvg ? parseFloat(rawAvg) : 5.0;
  }
}

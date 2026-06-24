import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class User {
  @PrimaryGeneratedColumn({
    name: 'id_user',
  })
  idUser: number;

  @Column({
    type: 'varchar',
  })
  password: string;

  @Column({
    type: 'varchar',
  })
  email: string;

  @Column({
    length: 20,
    type: 'varchar',
    name: 'phone_number',
  })
  phoneNumber: string;

  @Column({
    length: 100,
    type: 'varchar',
  })
  name: string;
}

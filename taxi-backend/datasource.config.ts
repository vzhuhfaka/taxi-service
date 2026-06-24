import "reflect-metadata";
import "dotenv/config";
import { DataSource } from "typeorm";

export default new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: 5432,
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  entities: ["src/**/*.entity{.ts,.js}"],
  migrations: ["src/migrations/*{.ts,.js}"],
  synchronize: false,
  logging: true,
  extra: {
    options: '-c lc_messages=en_US.UTF-8',
  },
});
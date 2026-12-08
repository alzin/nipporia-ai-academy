import { DataSource } from 'typeorm';
import { ENV_CONFIG } from '../../config/env.config';

export const AppDataSource = new DataSource({
  type: 'postgres',
  url: ENV_CONFIG.DATABASE_URL,
  synchronize: false,
  logging: ENV_CONFIG.NODE_ENV === 'development',
  entities: [__dirname + '/../entities/*.entity{.ts,.js}'],
  migrations: [__dirname + '/../migrations/*{.ts,.js}'],
  subscribers: [],
  // pg drops an idle connection after 10 s by default, so after any pause the next request
  // paid for a fresh TLS connection to the database (300-500 ms on top of the query). Keep
  // connections 4 minutes, so they are closed before Neon's 5-minute scale-to-zero.
  extra: {
    max: 10,
    idleTimeoutMillis: 4 * 60 * 1000,
    keepAlive: true,
  },
  // ssl: {
  //   rejectUnauthorized: false,
  // },
});

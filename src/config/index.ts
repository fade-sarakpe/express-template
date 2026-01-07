import dotenv from 'dotenv';

dotenv.config();
// dotenv.config({ path: `.env.${process.env.NODE_ENV || 'development'}` });

function required(key: string): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing env variable: ${key}`);
  }
  return value;
}

export const config = {
  env: required('NODE_ENV'),
  port: Number(required('PORT')),
  database_url: required('DATABASE_URL'),
};

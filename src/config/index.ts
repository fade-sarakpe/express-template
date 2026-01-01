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

  db: {
    host: required('DB_HOST'),
    port: Number(required('DB_PORT')),
    user: required('DB_USER'),
    password: required('DB_PASSWORD'),
    name: required('DB_NAME'),
  },
};

import 'dotenv/config';

export const {
  PORT = 3000,
  SALT_ROUNDS = 10,
  SECRETKEY,
  ACCEPTED_ORIGINS,
  RESEND_API_KEY,
  EMAIL_ADDRESS,
  SUPABASE_URL,
  SUPABASE_SECRET_KEY,
  NODE_ENV,
  DATABASE_URL,
  FRONTEND_ORIGIN,
  GOOGLE_CLIENT_ID,
  GOOGLE_CLIENT_SECRET,
} = process.env;

export const BASE_URL = '/pinterest-clon-api';

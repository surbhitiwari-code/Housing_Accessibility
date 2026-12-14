import dotenv from 'dotenv';

dotenv.config();

export const baseUrl = process.env.BASE_URL;
export const username = process.env.LOGIN_USERNAME;
export const password = process.env.LOGIN_PASSWORD;

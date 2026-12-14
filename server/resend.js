import { Resend } from 'resend';
import { RESEND_API_KEY } from './config.js';

export const resend = RESEND_API_KEY ? new Resend(RESEND_API_KEY) : null;

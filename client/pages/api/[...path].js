import app from '../../backend/app.js';

export const config = {
  api: {
    bodyParser: false,
    externalResolver: true,
  },
};

export default function handler(req, res) {
  const url = new URL(req.url || '/', 'http://localhost');

  if (url.pathname === '/api/auth/callback/google') {
    url.pathname = '/pinterest-clon-api/auth/google/callback';
  } else if (url.pathname.startsWith('/api/pinterest-clon-api/')) {
    url.pathname = url.pathname.slice(4);
  }

  req.url = `${url.pathname}${url.search}`;
  return app(req, res);
}

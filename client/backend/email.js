import { EMAIL_ADDRESS, FRONTEND_ORIGIN } from './config.js';

export const createEmail = ({ to, subject, html }) => {
  const fromEmailAddress = 'Pinterest Clon ' + '<' + `${EMAIL_ADDRESS}` + '>';

  const email = {
    from: fromEmailAddress,
    to,
    subject,
    html,
  };

  return email;
};

export const recoverAccountEmail = async ({ emailAddress, token }) => {
  const resetUrl = new URL('/recover-password', FRONTEND_ORIGIN || 'http://localhost:3000');
  resetUrl.searchParams.set('token', token);
  const recoverAccountEmailHTML = `
  <main>
  <section>
  <header>
    <img style="width: 50px;" src="https://pngimg.es/d/pinterest_PNG63.png" alt="Pinterest logo"/>
    <h1> We receive your request </h1>
    <strong> Now you can reset your password. </strong>
  </header>
  <br />
    <a href="${resetUrl.toString()}" target="_blank"
      rel="noreferrer">
      Reset password
    </a>
      <p> Didn't you ask to change the password? You can ignore this email. </p>
    <footer>
      <aside>Created By: Agustín Gil, Santino Steckler | Pinterest Clon</aside>
      <small>Unofficial Pinterest account</small>
    </footer>
</section>
</main>
  `;

  try {
    const recoverAccountEmail = createEmail({
      to: [`${emailAddress}`],
      subject: 'Reset password on Pinterest Clon',
      html: recoverAccountEmailHTML,
    });

    return recoverAccountEmail;
  } catch (err) {
    throw new Error('Internal error!');
  }
};

export const twoFactorAuthenticationEmail = async ({ emailAddress }) => {
  try {
    const twoFactorAuthenticationEmail = createEmail({
      to: [emailAddress],
      subject: '',
      html: '',
    });

    return twoFactorAuthenticationEmail;
  } catch (err) {
    throw new Error('Internal error!');
  }
};

/**
 * Contact & Delivery Configuration for my.web_space
 * -------------------------------------------------
 * Replace the placeholders below with your real details.
 *
 * 1. Instant mode (works immediately, zero backend):
 *    - Set `telegramUsername` (without the @) -> opens https://t.me/<username>?text=...
 *    - Set `email` -> opens mailto:<email>?subject=...&body=...
 *
 * 2. Direct Telegram Photo Delivery (optional):
 *    - Create a bot via @BotFather on Telegram to get `telegramBotToken`.
 *    - Get your chat ID (e.g., via @userinfobot) and set `telegramChatId`.
 *    - When both are filled in, the form automatically sends the visual order
 *      card image (and any customer inspiration photo) directly to your Telegram!
 */
export const CONTACT_CONFIG = {
  brandName: 'my.web_space',
  slogan: 'Your Idea, My Code.',
  tagline: 'Code • Create • Innovate',

  // --- Replace these placeholders with your real contact details ---
  telegramUsername: 'my_webspace', // https://t.me/my_webspace (Telegram Channel)
  email: 'myweb.space.2623@gmail.com',
  instagramHandle: '@my.web_space',
  instagramUrl: 'https://www.instagram.com/my.web_space',
  instagramDmUrl: 'https://ig.me/m/my.web_space',
  location: 'Working Worldwide • Remote',
  responseTime: 'Usually replies within a few hours',

  // --- Optional: Direct Telegram Bot API for sending images automatically ---
  // Leave empty to use direct https://t.me/<username> chat links + downloadable order card image.
  telegramBotToken: '',
  telegramChatId: '',
};

export const isTelegramBotConfigured = () =>
  Boolean(
    CONTACT_CONFIG.telegramBotToken &&
      CONTACT_CONFIG.telegramChatId &&
      !CONTACT_CONFIG.telegramBotToken.includes('YOUR_')
  );

// Coffee shop loyalty program on five tickets. Worked example: Corner Espresso (a made-up cafe).
export const EXAMPLE = { shop: 'Corner Espresso', reward: 'Free latte', punches: 10 };
export const SIGNS = [
  { v: 'menu', l: 'Menu board, at eye level where the line waits', on: true },
  { v: 'register', l: 'By the register', on: true },
  { v: 'pickup', l: 'On the pickup counter', on: false },
  { v: 'window', l: 'In the window', on: false },
];
const ord = (n: number) => { const s = ['th', 'st', 'nd', 'rd'], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); };
export function lines(o: { shop: string; reward: string; punches: number }) {
  const shop = o.shop.trim() || 'your cafe';
  const reward = o.reward.trim() || 'your reward';
  const n = Math.min(20, Math.max(2, Math.round(o.punches) || 10));
  const item = /^free\s+/i.test(reward) ? reward.replace(/^free\s+/i, '') : '';
  const say = item
    ? `“Want a punch? Every coffee earns one, and your ${ord(n)} punch gets you ${/^[aeiou]/i.test(item) ? 'an' : 'a'} ${item}, on us.”`
    : `“Want a punch? Every coffee earns one, and at ${n} punches you get: ${reward}.”`;
  const msg = item ? `“Two punches to go: your free ${item} is waiting at ${shop}. See you tomorrow.”` : `“Two punches to go at ${shop}, and you get: ${reward}. See you tomorrow.”`;
  const sign = `${n} punches = ${reward}. Ask for your card.`;
  return { n, say, msg, sign };
}

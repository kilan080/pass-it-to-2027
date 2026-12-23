const BLOCKED = /\b(fuck\w*|shit|bitch\w*|idiot|stupid|mumu|ode|werey)\b/i;
const CONTACT = /(https?:|www\.|\.com\b|\.ng\b|@\w|\d[\d\s-]{6,}\d)/i;
const DISTRESS = /(suicid|kill (myself|my self)|end (my life|it all)|want to die|self.?harm)/i;

export const isDistress = (t: string) => DISTRESS.test(t);

export function problemWith(t: string) {
  if (t.length < 10) return "Write at least 10 characters.";
  if (t.length > 140) return "Keep it to 140 characters.";
  if (CONTACT.test(t)) return "Remove links, handles and phone numbers.";
  if (BLOCKED.test(t)) return "Keep it kind. Try different words.";
  return null;
}

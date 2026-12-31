/* HOW AUTHOR LISTS WORK (every paper, including new ones)

   In each paper's file (src/content/papers/<paper>/paper.md), `authors:` holds EVERY author:
     1. In the paper's own order, with names as the paper prints them. Full first names, no initials.
     2. Separated by commas. Never type "..." or "et al." there: the code below shortens long lists.
     3. Symbols go right after the name, only for a special role in the work: equal contribution,
        first, primary or core author, equal advising. Leave out affiliations, corresponding authors
        and internships.
     4. Use * for the first kind of role, † for the second, ‡ for the third, and explain each one in
        `marks:`, like "* Equal contribution. † Core contributor".

   On the site:
     - Up to MAX_FULL authors: everyone is shown.
     - More than that: the first FIRST authors, then "et al."
     - If you come later than that: the first FIRST authors, "...", you, then "et al."
     - FIRST is 8 so that everyone with a special role on Enterprise Atlas is shown. If a new paper has
       more people than that with a special role, raise it.
     - Your name is always shown, in bold. */

const ME = 'Tu Trinh';
const MAX_FULL = 12;
const FIRST = 8;

export interface Shown { text: string; me: boolean }

export function shownAuthors(authors: string): Shown[] {
  const names = authors.split(',').map((n) => n.trim());
  const isMe = (n: string) => n.replace(/[*†‡]+$/, '') === ME;
  if (names.some((n) => /\.\.\.|…|et al/.test(n))) throw new Error(`List every author, without "..." or "et al.": ${authors}`);
  if (!names.some(isMe)) throw new Error(`"${ME}" is missing from: ${authors}`);
  const all = names.map((text) => ({ text, me: isMe(text) }));
  if (all.length <= MAX_FULL) return all;
  const out: Shown[] = all.slice(0, FIRST);
  const mine = all.findIndex((n) => n.me);
  if (mine > FIRST) out.push({ text: '...', me: false });
  if (mine >= FIRST) out.push(all[mine]);
  if (Math.max(mine + 1, FIRST) < all.length) out.push({ text: 'et al.', me: false });
  return out;
}

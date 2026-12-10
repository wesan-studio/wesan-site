/** Sentence-cases labels that arrive in all caps from content. */
export function sentence(label: string) {
  const s = label.toLowerCase();
  return s.charAt(0).toUpperCase() + s.slice(1);
}

/* Names that stay as they are when a label is put in sentence case. */
const NAMES = ['Levios AI', 'Dante', 'Meltir', 'wesanjs', 'Wesan', 'SOC 2', 'ISO 27001', 'HIPAA', 'BAA', 'TestFlight', 'iPhone', 'Android', 'London', 'January', 'April', 'May', 'June', 'October', 'November', 'December', 'AI', 'Jan', 'Mar', 'Jun', 'Nov', 'Dec', 'Q3', 'GitHub', 'LinkedIn', 'Instagram'];
const NAME = new RegExp(`\\b(${NAMES.join('|')})\\b`, 'gi');

/** Sentence case that keeps the names in it. */
export function label(text: string) {
  return sentence(text).replace(NAME, (m) => NAMES.find((n) => n.toLowerCase() === m.toLowerCase()) ?? m);
}

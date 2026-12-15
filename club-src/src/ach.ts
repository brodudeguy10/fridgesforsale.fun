/* THE FRIDGE DOOR: the site's achievements live on the page that opened the club (top.ACH).
   opened on its own, none of this does anything */
export function ach(id: string) { try { (window.top as unknown as { ACH?: { hit(id: string): void } }).ACH?.hit(id); } catch { /* on its own */ } }

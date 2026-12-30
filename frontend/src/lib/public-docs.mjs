// Remove personal attribution/contact sections before documentation reaches HTML/RSC.
export function publicProjectDocumentation(markdown) {
  const lines = markdown.replace(/\r/g, '').split('\n');
  const output = [];
  let hiddenLevel = 0;
  let fenced = false;
  for (const line of lines) {
    const heading = /^(#{1,6})\s+(.+)/.exec(line);
    if (!fenced && heading) {
      if (hiddenLevel && heading[1].length <= hiddenLevel) hiddenLevel = 0;
      if (/\bauthors?\b|\bcontributors?\b|student (?:information|details)|team members?|group information|individual contributions|contact(?: information| details)?|acknowledg|personal (?:information|details)/i.test(heading[2])) hiddenLevel = heading[1].length;
    }
    if (/^\s*(```|~~~)/.test(line)) fenced = !fenced;
    if (hiddenLevel) continue;
    if (/\b(?:student\s*(?:id|name|number)|institution|faculty|research module)\s*[:|]/i.test(line.replace(/\*\*/g, ''))) continue;
    output.push(line
      .replace(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi, '[contact omitted]')
      .replace(/\b[A-Z]{2,8}[-_ ]\d{4}[-_ ]\d{3,}\b/gi, '[student ID omitted]')
      .replace(/(?:\+94|\b0)[\s-]*[1-9](?:[\s()-]*\d){8}\b/g, '[phone omitted]'));
  }
  return output.join('\n');
}

/**
 * Mask anything that looks like personal data before text is sent to an AI tool.
 * Demo emails ending in .test are kept because they are fake by design.
 */
export function mask(text) {
  return text
    .replace(/\b[\w.+-]+@[\w-]+\.(?!test\b)[a-z]{2,}\b/gi, '[EMAIL]')
    .replace(/\b\d{6}-?\d{4}\b/g, '[CPR]') // Danish CPR number pattern
    .replace(/\b\d(?:[ -]?\d){12,18}\b/g, '[CARD]');
}

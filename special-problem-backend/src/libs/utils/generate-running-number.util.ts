export function generateRunningNumber(
  prefix: string,
  lastIdNo?: string | null,
): string {
  const safe = typeof lastIdNo === 'string' ? lastIdNo : '';

  const m = safe.match(/(\d+)$/);
  const prevNum = m ? parseInt(m[1], 10) : 0;

  const width = m ? m[1].length : 6;

  const next = prevNum + 1;
  return `${prefix}${next.toString().padStart(width, '0')}`;
}

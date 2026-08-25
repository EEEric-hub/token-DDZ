export function advanceSecretTap(previous = { count: 0, lastAt: 0 }, now = Date.now(), { required = 7, maxGap = 900 } = {}) {
  const count = now - Number(previous.lastAt || 0) <= maxGap ? Number(previous.count || 0) + 1 : 1;
  if (count < required) return { triggered: false, state: { count, lastAt: now } };
  return { triggered: true, state: { count: 0, lastAt: 0 } };
}

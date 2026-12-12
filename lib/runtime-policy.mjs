export function isPublicDemo(env = {}) { return env.VERCEL === '1' || env.SIGNALDESK_PUBLIC_DEMO === '1'; }
export function canUseAi(env = {}) { return Boolean(env.OPENAI_API_KEY) && !isPublicDemo(env); }

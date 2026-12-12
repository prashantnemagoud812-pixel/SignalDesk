import {isPublicDemo,canUseAi} from '../../../lib/runtime-policy.mjs';
export const dynamic = 'force-dynamic';
export function GET(){return Response.json({ai:canUseAi(process.env),crossref:true,publicDemo:isPublicDemo(process.env)},{headers:{'Cache-Control':'no-store'}})}

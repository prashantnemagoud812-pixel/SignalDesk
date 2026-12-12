import {env} from 'cloudflare:workers';
export function GET(){return Response.json({ai:Boolean((env as unknown as Record<string,string>).OPENAI_API_KEY),crossref:true},{headers:{'Cache-Control':'no-store'}})}

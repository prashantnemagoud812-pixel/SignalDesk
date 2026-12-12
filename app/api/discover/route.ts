import {env} from 'cloudflare:workers';
import {getChatGPTUser} from '../../chatgpt-auth';
import {discover,discoveryInput} from '../../../lib/research';
const limits=new Map<string,{count:number;reset:number}>();
export async function POST(request:Request){
 const user=await getChatGPTUser();
 if(!user)return Response.json({error:'Sign in to run live research.'},{status:401});
 const origin=request.headers.get('origin');
 if(origin&&origin!==new URL(request.url).origin)return Response.json({error:'Cross-origin requests are not allowed.'},{status:403});
 if(Number(request.headers.get('content-length')||0)>8192)return Response.json({error:'Research brief is too large.'},{status:413});
 const now=Date.now();for(const [key,val]of limits)if(val.reset<now)limits.delete(key);
 const limit=limits.get(user.userId)||{count:0,reset:now+60000};
 if(limit.count>=10)return Response.json({error:'Please wait a minute before running more research.'},{status:429,headers:{'Retry-After':'60'}});
 limit.count++;limits.set(user.userId,limit);
 try{
  const text=await request.text();if(text.length>8192)return Response.json({error:'Research brief is too large.'},{status:413});
  let body;try{body=JSON.parse(text)}catch{return Response.json({error:'Expected a JSON research brief.'},{status:400})}
  const input=discoveryInput.safeParse(body);
  if(!input.success)return Response.json({error:'Use a valid engine, provider and a research brief between 8 and 2,000 characters.'},{status:400});
  const config=env as unknown as {OPENAI_API_KEY?:string;OPENAI_MODEL?:string};
  if(input.data.provider==='ai'&&!config.OPENAI_API_KEY)return Response.json({error:'AI web research needs a server API key. Use live paper search or configure OPENAI_API_KEY.'},{status:503});
  const result=await discover(input.data,config);
  return Response.json(result,{headers:{'Cache-Control':'no-store'}});
 }catch(error){
  const message=error instanceof Error?error.message:'Research could not be completed.';
  return Response.json({error:message.includes('timeout')||message.includes('aborted')?'Research timed out. Try a narrower brief.':message},{status:502});
 }
}

interface Env {
  GEMINI_API_KEY: string;
  ASSETS: { fetch(request: Request): Promise<Response> };
}

const JSON_HEADERS = { "content-type": "application/json; charset=utf-8", "access-control-allow-origin": "*", "access-control-allow-methods": "GET,POST,OPTIONS", "access-control-allow-headers": "Content-Type" };
const json = (data: unknown, status = 200) => new Response(JSON.stringify(data), { status, headers: JSON_HEADERS });
const schemaChat = { type:"object", properties:{ reply:{type:"string"}, romanianTranslation:{type:"string"}, emotion:{type:"string",enum:["calm","teaching","annoyed","proud","laughing","thinking"]}, audioText:{type:"string"}, corrections:{type:"array",items:{type:"object",properties:{original:{type:"string"},corrected:{type:"string"},explanation:{type:"string"},type:{type:"string",enum:["grammar","vocab","castellano_nuance","spelling"]}},required:["original","corrected","explanation","type"]}}, peninsularTip:{type:"string"}, cefrFeedback:{type:"object",properties:{estimatedLevel:{type:"string",enum:["A1","A2","B1","B2","C1","C2"]},score:{type:"integer"},encouragement:{type:"string"}},required:["estimatedLevel","score","encouragement"]}},required:["reply","romanianTranslation","emotion","audioText","corrections","peninsularTip","cefrFeedback"] };
const schemaVerb = { type:"object",properties:{infinitive:{type:"string"},translation:{type:"string"},isIrregular:{type:"boolean"},irregularityType:{type:"string"},group:{type:"string",enum:["-ar","-er","-ir"]},gerund:{type:"string"},participle:{type:"string"},tenses:{type:"object"},peninsularIdioms:{type:"array",items:{type:"object",properties:{phrase:{type:"string"},meaning:{type:"string"}},required:["phrase","meaning"]}},commonMistakesToAvoid:{type:"string"}},required:["infinitive","translation","isIrregular","irregularityType","group","gerund","participle","tenses","peninsularIdioms","commonMistakesToAvoid"] };
const schemaLearn = {type:"object",properties:{explanation:{type:"string"},memoryTrick:{type:"string"},peninsularExample:{type:"string"},quickQuiz:{type:"object",properties:{question:{type:"string"},options:{type:"array",items:{type:"string"}},correctIndex:{type:"integer"},feedback:{type:"string"}},required:["question","options","correctIndex","feedback"]}},required:["explanation","memoryTrick","peninsularExample","quickQuiz"]};

async function interact(env: Env, body: Record<string, unknown>) {
  if (!env.GEMINI_API_KEY) throw new Error("GEMINI_API_KEY is not configured");
  const response = await fetch("https://generativelanguage.googleapis.com/v1beta/interactions", {
    method:"POST", headers:{"content-type":"application/json","x-goog-api-key":env.GEMINI_API_KEY}, body:JSON.stringify({...body,store:false})
  });
  const result:any = await response.json().catch(()=>({}));
  if (!response.ok) throw new Error(result?.error?.message || `Gemini request failed (${response.status})`);
  const text = result.output_text || (result.steps || []).filter((s:any)=>s.type==="model_output").flatMap((s:any)=>s.content||[]).filter((c:any)=>c.type==="text").map((c:any)=>c.text).join("\n");
  return {result,text};
}
const cleanJson = (s:string) => s.trim().replace(/^```json\s*/i,"").replace(/^```\s*/,"").replace(/\s*```$/,"").trim();
async function bodyOf(request:Request) { try { return await request.json() as any; } catch { return {}; } }
function systemPrompt(path:string, b:any) {
  const level=b.userLevel||"A2";
  if(path==="/api/practice/chat") return `You are Oso el Maestro, a friendly bear teaching authentic Peninsular Spanish to a Romanian learner. Always use vosotros and Spain vocabulary (coche, ordenador, móvil, patata, zumo, piso). Reply/audioText in Spanish; all explanations in natural Romanian with diacritics. Adapt to CEFR ${level}. Correct real grammar and vocabulary mistakes. Return JSON with reply, romanianTranslation, emotion (calm/teaching/annoyed/proud/laughing/thinking), audioText, corrections [{original,corrected,explanation,type:grammar|vocab|castellano_nuance|spelling}], peninsularTip, cefrFeedback {estimatedLevel,score integer 0-100,encouragement}. No emojis.`;
  if(path==="/api/translate/breakdown") return `Translate accurately ${b.sourceLang==="ro"?"from Romanian to Peninsular Spanish":"from Spanish to Romanian"}. Return only JSON with sourceText, translatedText, sourceLanguage ("es"|"ro"), targetLanguage ("es"|"ro"), alignmentPairs [{id,sourceToken,targetToken,color,role,lemma,explanation}], tensesDetected (array), tenseDetails [{tenseName,verbForm,explanation,timeMarkers,whyInSpain}], castellanoAdvice. Map every meaningful source word to its exact translated equivalent. Explanations in Romanian. Use valid colors #2563eb #059669 #d97706 #db2777 #7c3aed #0891b2 #dc2626 #4f46e5 #0d9488 #ea580c. Input: ${b.text}`;
  if(path==="/api/verbs/conjugate") return `You are the Spanish Verbs Authority. Analyze the Peninsular Spanish verb "${b.verb}". Return accurate conjugations for present, pretérito perfecto, indefinido, imperfecto, futuro, condicional, presente de subjuntivo, imperfecto de subjuntivo, and affirmative imperative including vosotros. Return JSON with infinitive, translation (Romanian), isIrregular, irregularityType, group (-ar/-er/-ir), gerund, participle, tenses object containing those 9 tenses each with name, whenToUse (Romanian), conjugation {yo,tú,él,nosotros,vosotros,ellos}; peninsularIdioms [{phrase,meaning}], commonMistakesToAvoid (Romanian). For imperative use yo "—", él=usted, ellos=ustedes.`;
  if(path==="/api/learn/explain") return `You are Oso el Maestro, tutor of Peninsular Spanish for a Romanian learner at CEFR ${level}. Explain topic "${b.topic}" and question "${b.question||"Give key rules and a memory trick"}". All explanations, quiz and feedback in Romanian; examples in authentic Spanish from Spain with Romanian translations. Return JSON: explanation, memoryTrick, peninsularExample, quickQuiz {question,options (4),correctIndex,feedback}.`;
  return "";
}

async function handleApi(request:Request, env:Env) {
  const url=new URL(request.url), path=url.pathname;
  if(request.method==="OPTIONS") return new Response(null,{status:204,headers:JSON_HEADERS});
  if(path==="/api/health") return json({ok:true,service:"spanishtime-cloudflare-worker"});
  if(request.method!=="POST") return json({error:"Method not allowed"},405);
  const b=await bodyOf(request);
  if(path==="/api/practice/tts") {
    const text=String(b.text||"").replace(/[*_#`~()[\]]/g,"").replace(/\s+/g," ").trim();
    if(!text) return json({error:"Textul pentru voce lipsește."},400);
    try {
      const {result}=await interact(env,{model:"gemini-3.8-flash-tts",input:[{type:"user_input",content:[{type:"text",text,annotations:[{type:"speech_metadata",style:b.rate==="slow"?"Warm calm male Spanish teacher speaking slowly and clearly":"Warm calm male Spanish teacher speaking natural Castellano"}]}]}],response_format:{type:"audio"},generation_config:{speech_config:[{language:"es-ES",voice:"Charon"}]}});
      const audio=result.output_audio || (result.steps||[]).flatMap((s:any)=>s.content||[]).find((c:any)=>c.type==="audio");
      if(!audio?.data) throw new Error("Gemini did not return audio");
      return json({audioBase64:audio.data,mimeType:audio.mime_type||"audio/wav"});
    } catch { return json({error:"Generarea vocii nu este disponibilă momentan.",code:"all_tts_quota_exceeded"},503); }
  }
  if(path==="/api/practice/transcribe") {
    if(typeof b.audioBase64!=="string") return json({error:"Datele audio lipsesc."},400);
    const data=b.audioBase64.includes(",")?b.audioBase64.split(",")[1]:b.audioBase64;
    if(data.length<200) return json({transcript:""});
    try {
      const {text}=await interact(env,{model:"gemini-3.5-transcribe",input:[{type:"user_input",content:[{type:"audio",data,mime_type:b.mimeType||"audio/webm"},{type:"text",text:`Transcribe exactly what a Romanian student says in Peninsular Spanish (Castellano), level ${b.userLevel||"A2"}. Preserve mistakes and output only the transcript.`}]}]});
      return json({transcript:text.trim()});
    } catch { return json({error:"Transcrierea audio nu a putut fi procesată. Reîncearcă."},502); }
  }
  const prompt=systemPrompt(path,b);
  if(!prompt) return json({error:"Endpoint not found"},404);
  const input = path==="/api/practice/chat" ? `History: ${JSON.stringify((b.chatHistory||[]).slice(-6))}\nStudent: ${b.message||""}` : path==="/api/verbs/conjugate" ? `Conjugate and explain: ${b.verb}` : path==="/api/learn/explain" ? `Topic: ${b.topic}. Question: ${b.question||""}` : String(b.text||"");
  if(!input.trim()) return json({error:"Input is required"},400);
  const schema=path==="/api/practice/chat"?schemaChat:path==="/api/verbs/conjugate"?schemaVerb:path==="/api/learn/explain"?schemaLearn:undefined;
  try {
    const {text}=await interact(env,{model:"gemini-3.5-flash-lite",input,system_instruction:prompt,generation_config:{thinking_level:"minimal"},response_format:{type:"text",mime_type:"application/json",...(schema?{schema}:{})}});
    const data=JSON.parse(cleanJson(text));
    if(path==="/api/translate/breakdown") data.sourceText=b.text;
    return json(data);
  } catch {
    return json({error:path==="/api/translate/breakdown"?"Serviciul de traducere nu a putut procesa cererea acum.":path==="/api/verbs/conjugate"?"Nu am putut conjuga acest verb momentan.":"Serviciul AI nu este disponibil momentan."},503);
  }
}

export default {
  async fetch(request:Request, env:Env):Promise<Response> {
    const url=new URL(request.url);
    if(url.pathname.startsWith("/api/")) return handleApi(request,env);
    return env.ASSETS.fetch(request);
  }
};

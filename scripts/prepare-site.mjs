import { cp, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const output = join(root, ".deploy");
const studio = join(root, "studios/content");
const content = join(output, "content");
const contentOrigin = "https://codenword.net";
const routes = [
  "/",
  "/studio/illustration",
  "/studio/meditation",
  "/studio/infographic",
  "/studio/poster",
  "/studio/slides",
];

const { default: renderer } = await import("../studios/content/dist/server/index.js");

await rm(output, { recursive: true, force: true });
await cp(join(root, "public"), output, { recursive: true });
await cp(join(studio, "dist/client"), content, {
  recursive: true,
  filter: (entry) => !/(^|[\\/])(?:\.assetsignore|\.vite|_headers)(?:[\\/]|$)/.test(entry),
});

function prefixAssets(text) {
  return text
    .replace(/url\((['"]?)\/(?!\/)/g, "url($1/content/")
    .replace(/(["'`])\/(?=mirrors\/|fonts\/|poster\/|illustration-style-library\/|code-word-lab-[a-z-]+\.png)/g, "$1/content/");
}

// The studio shells use plain navigation; interactive tools run in their own pages.
// Export the shell markup without the server renderer's hydration bootstrap.
for (const route of routes) {
  const response = await renderer.fetch(
    new Request(new URL(route, contentOrigin), { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response(null, { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
  if (!response.ok) throw new Error(`Cannot render content route ${route}: ${response.status}`);
  const body = (await response.text())
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "")
    .replace(/<link\b(?=[^>]*\brel="(?:modulepreload|preload)")(?=[^>]*(?:\bas="font"|\brel="modulepreload"))[^>]*>/gi, "")
    .replace(/\b(href|src)="\/(?!\/)([^"]*)"/g, (_, attr, path) => `${attr}="/content/${path}"`);
  const file = resolve(content, `.${route}`, "index.html");
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, body);
}

for (const entry of await readdir(content, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile()) continue;
  const file = join(entry.parentPath, entry.name);
  const relative = file.slice(content.length + 1);
  if (relative === "poster/index.html") {
    const html = await readFile(file, "utf8");
    await writeFile(file, html.replace(/\b(src|href)="\/poster\//g, '$1="/content/poster/'));
  } else if (relative === "mirrors/slides/renewal.html") {
    const html = await readFile(file, "utf8");
    await writeFile(file, prefixAssets(html));
  } else if (relative === "mirrors/slides/index.html") {
    const html = await readFile(file, "utf8");
    const patched = html.replaceAll("https://slide-prompt-maker.leewha1207.chatgpt.site/fonts/", "/content/fonts/");
    await writeFile(file, patched);
  } else if (/\.css$/.test(relative) || /^(?:mirrors\/|poster\/|illustration-style-library\/).*\.js$/.test(relative)) {
    const text = await readFile(file, "utf8");
    const patched = prefixAssets(text);
    if (patched !== text) await writeFile(file, patched);
  }
}

// Supply profile defaults before editor initialization, including the inner
// documents of the content studio. No changes to the independent quiz app.
const {replaceOnce}=await import('../studios/content/scripts/profile-tools.mjs')
async function edit(relative, change) {
  const path=join(output,relative)
  await writeFile(path,change(await readFile(path,'utf8')))
}
for(const file of ['sermon/index.html', ...['geography','overview','character','prayer','motion'].map(x=>'agents/'+x+'/index.html'),
  ...['meditation/index','poster/index','mirrors/illustration/index','mirrors/infographic/index','mirrors/slides/index','mirrors/slides/renewal'].map(x=>'content/'+x+'.html')]){
  await edit(file,html=>{
    const marked=html.replace(/<head(\s[^>]*)?>/i,'$&<script src="/ministry-profile.js?v=22"></script>')
    if(marked===html)throw new Error('Missing head in '+file)
    return marked
  })
}
async function patch(file,pairs){
  await edit(file,s=>pairs.reduce((source,[before,after])=>replaceOnce(source,before,after),s))
}
await patch('agents/geography/app.js',[
  ['render(false);','CWProfile.fill();render(false);'],
  ['const text=window.applyPrint','let text=window.applyPrint'],
  ["$('output').value=text;","text=CWProfile.agent(text);$('output').value=text;"],
  ['JSON.stringify({...s,audienceSelect:', 'JSON.stringify(CWProfile.cache({...s,audienceSelect:'],
  ["customAudience:$('custom-audience').value}))","customAudience:$('custom-audience').value})))"]
])
await patch('agents/overview/app.js',[
  ["$('output').value=output;","if(canGenerate)output=CWProfile.agent(output);$('output').value=output;"],
  ['JSON.stringify(raw)','JSON.stringify(CWProfile.cache(raw))'],
  ['apply(saved);else apply(defaults);','apply(saved);else apply(defaults);CWProfile.fill();render();']
])
await patch('agents/character/app.js',[
  ["$('prompt').value=window.applyPrint","$('prompt').value=CWProfile.agent(window.applyPrint"],
  ["outputs.includes('오프라인 HTML 웹 슬라이드')));$('status')","outputs.includes('오프라인 HTML 웹 슬라이드'))));$('status')"],
  ['values:Object.fromEntries(fields.map(id=>[id,$(id).value]))','values:CWProfile.cache(Object.fromEntries(fields.map(id=>[id,$(id).value])))'],
  ['});build(false);updateLive();','});CWProfile.fill();build(false);updateLive();']
])
await patch('agents/prayer/app.js',[
  ["$('output').value=result;", "result=CWProfile.prompt(result,{audience:audience==='기타'?$('custom').value:audience});$('output').value=result;"]
])
await edit('agents/prayer/app.js',s=>s+"\nif(CWProfile.data.audience){const choice=CWProfile.audience(audiences,'기타');pick(choice);if(choice==='기타')$('custom').value=CWProfile.data.audience;}\n")
await patch('agents/motion/studio.js',[
  ['result.value = input.mode === "series" ? buildSeriesPrompt(input) : buildPrompt(input);','result.value = CWProfile.prompt(input.mode === "series" ? buildSeriesPrompt(input) : buildPrompt(input));']
])
await patch('content/mirrors/slides/renewal.js',[
  ['$("result").value=makePrompt();','$("result").value=CWProfile.prompt(makePrompt(),{audience:get("audience")==="원본 자료에 맞춤"?CWProfile.data.audience:get("audience")});']
])
// The mirrored tools are prebuilt. Wrap their shared preview/copy/download
// value, never global clipboard or download APIs.
for(const [tool,binding] of [['slides','$'],['illustration','Y'],['infographic','Z']]){
  const dir='content/mirrors/'+tool+'/assets'
  const files=(await readdir(join(output,dir))).filter(n=>/^page-.*\.js$/.test(n))
  if(files.length!==1)throw new Error('Check '+tool+' bundle')
  await edit('content/mirrors/'+tool+'/index.html',html=>html.replace(/(?<![.a-zA-Z0-9_-])\/assets\//g,'/content/mirrors/'+tool+'/assets/'))
  const prefix=','+binding+'=(0,r.useMemo)(()=>{'
  const args=tool==='slides'?',{audience:_}':''
  // Server-rendered mirrors must hydrate with their original values first.
  const effect=tool==='slides'?'if(window.CWProfile.data.audience)v(window.CWProfile.audience(l,"장년"));':''
  const pairs=[[prefix,',[cwReady,setCwReady]=r.useState(false),cwInit=r.useEffect(()=>{'+effect+'setCwReady(true)},[]),'+binding+'=((factory,deps)=>r.useMemo(()=>cwReady?window.CWProfile.prompt(factory()'+args+'):factory(),[cwReady,...deps]))(()=>{']]
  await patch(dir+'/'+files[0],pairs)
}

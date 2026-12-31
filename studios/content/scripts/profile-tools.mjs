// Transform only editor entry points. Fail the build if a source change invalidates a hook.
import {readFile} from 'node:fs/promises'
export function replaceOnce(s,token,replacement){
  if(s.split(token).length!==2) throw new Error('Unknown editor version at '+token)
  return s.replace(token,()=>replacement)
}
export const profilePlugin = {
  name:'ministry-profile',
  setup(build){
    build.onLoad({filter:/[\\/](sermon[\\/]application\.mjs|poster[\\/]editor\.tsx|meditation[\\/]page\.tsx)$/},async ({path})=>{
      let s=await readFile(path,'utf8')
      if (path.endsWith('.mjs')){
        for (const id of ['e.prompt','b','c','w']){
          const args=id==='b'||id==='c'?', {audience:e.audience}':id==='w'?', {audience:e === "smallgroup" ? c.audience : u.audience}':''
          const output='window.CWProfile.prompt('+id+args+')'
          s=replaceOnce(s,'(`pre`, { children: '+id+' })','(`pre`, { children: '+output+' })')
          s=replaceOnce(s,'text: '+id+(id==='w'?',':' }'),'text: '+output+(id==='w'?',':' }'))
        }
        s=replaceOnce(s,'(o(`# 본문 중심 맞춤','(o(window.CWProfile.prompt(`# 본문 중심 맞춤')
        s=replaceOnce(s,'부터 시작하십시오.`),','부터 시작하십시오.`, {audience:t.audience})),')
        s=replaceOnce(s,'audience: `40–60대 장년 성도`','audience: window.CWProfile.data.audience || `40–60대 장년 성도`')
        s=replaceOnce(s,'audience: `AI 자동 추천`','audience: window.CWProfile.audience(y,"AI 자동 추천")')
        s=s.replaceAll('audience: `장년`','audience: window.CWProfile.audience(h,"장년")')
      }else if(path.endsWith('editor.tsx')){
        s=replaceOnce(s,'const prompt = useMemo','const rawPrompt = useMemo')
        s=replaceOnce(s,'const copyPrompt = async','const prompt = window.CWProfile.prompt(rawPrompt,{audience:selected===8?hanjiAudience:data.audience}); const copyPrompt = async')
        s=replaceOnce(s,'[hanjiAudience, setHanjiAudience] = useState("")','[hanjiAudience, setHanjiAudience] = useState(window.CWProfile.data.audience||"")')
        s=replaceOnce(s,'audience: "대학·청년", mood: "감성적이고 깊이 있는", ratio: "A3 세로형", sky:', 'audience: window.CWProfile.audience(Object.keys(audienceGuides),"대학·청년"), mood: "감성적이고 깊이 있는", ratio: "A3 세로형", sky:')
      }else{
        s=replaceOnce(s,'setResult(exactPrompt(data, active))','setResult(window.CWProfile.prompt(exactPrompt(data, active)))')
      }
      return {contents:s,loader:path.endsWith('.tsx')?'tsx':'js'}
    })
  }
}

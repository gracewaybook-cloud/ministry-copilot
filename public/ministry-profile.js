/* Shared same-origin defaults. No network requests, no text in URLs. */
(() => {
  let saved
  try { saved = JSON.parse(localStorage.getItem('cw.weekly.v1')) } catch {}
  const data = {}
  const labels = {place:'사역지',audience:'사역 대상',bible:'성경 번역본',hymnal:'찬송가',faith:'신학적 기준',notes:'반드시 참고해야 할 사항'}
  if (saved && saved.pause !== 'yes') {
    for (const k of Object.keys(labels)) {
      if (typeof saved[k] === 'string' && saved[k].trim()) data[k]=saved[k].trim()
    }
  }
  const active=Object.keys(data).length>0
  function audience(options, fallback) {
    const a=data.audience
    if(!a)return fallback
    if(options.includes(a))return a
    const groups=[
      /교사|리더|인도자/, /새가족|새신자/, /청소년|중등|고등|중학생|고등학생/,
      /대학|청년/, /장년|성인/, /노년|시니어|어르신/, /전교인|전 세대|전 연령|온세대/,
      /유치|영아|유아/, /어린이|초등|유년|소년부/
    ]
    const re=groups.find(re=>re.test(a))
    return (re && options.find(v=>re.test(v))) || (/유치|유아|영아/.test(a)&&options.find(v=>v.includes('어린이'))) || fallback
  }
  function prompt(text, overrides={}) {
    if(!active||!text||text.includes('[나의 목회 정보 · 작업 기본값]'))return text
    const values={...data,...overrides}
    const fields=Object.entries(labels).filter(([k])=>values[k]).map(([k,name])=>'- '+name+': '+values[k])
    return text+'\n\n[나의 목회 정보 · 작업 기본값]\n'+fields.join('\n')+
      '\n이 정보는 관련된 작업에만 활용합니다. 제작기의 필수 지침과 원본 보호 조건을 우선하고, 이번 작업에서 지정한 값은 위 기본값보다 우선합니다. 사역지와 개인 지침은 별도 요청 없이 결과물에 표시하지 마세요.'
  }
  function fill(){
    if(!active)return
    for(const [id,key] of [['bible','bible'],['translation','bible'],['theology','faith']]){
      const input=document.getElementById(id)
      if(input && data[key])input.value=data[key]
    }
    const sel=document.getElementById('audience')
    if(sel && data.audience){
      const opts=Array.from(sel.options,o=>o.value)
      sel.value=audience(opts,opts.includes('custom')?'custom':sel.value)
      if(sel.value==='custom')document.getElementById('custom-audience').value=data.audience
    }
  }
  function agent(text){
    const val=id=>document.getElementById(id)?.value
    const a=val('audience')
    return prompt(text,{audience:a==='custom'?val('custom-audience'):a,bible:val('bible')||val('translation'),faith:val('theology')})
  }
  function cache(record){
    if(!active)return record
    const copy={...record}
    for (const key of ['audience','audienceSelect','customAudience','custom-audience','bible','translation','theology'])delete copy[key]
    return copy
  }
  window.CWProfile={data,active,audience,prompt,fill,agent,cache}
})()

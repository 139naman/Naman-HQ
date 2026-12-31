(() => {
  const data = window.hqContent
  const page = location.pathname.split('/').pop().split('.')[0] || 'index'
  const links = {
    education:['Education','software.html#education'], experience:['Internships','software.html#experience'],
    projects:['Projects','software.html#projects'], skills:['Skills','software.html#skills'],
    apps:['Apps','software.html#apps'], samples:['Sample edits','editing.html#work'],
    packages:['Packages','editing.html#packages'], tools:['Toolkit','editing.html#tools'],
    notes:['All notes','writing.html#all'], resume:['Download résumé','Naman-Sharma-Resume.pdf'],
    email:['Email Naman','mailto:139naman@gmail.com'], github:['GitHub','https://github.com/139naman'],
    linkedin:['LinkedIn','https://www.linkedin.com/in/139naman/'], home:['Visit HQ','index.html']
  }
  const clean = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f'’]/g,'').replace(/[^a-z0-9+]+/g,' ').trim()
  // Allow one insertion, omission, substitution or adjacent swap in longer words.
  function closeWord(a,b) {
    if (a === b) return true
    if (Math.min(a.length,b.length)<4 || Math.abs(a.length-b.length)>1) return false
    if (a.length<b.length) return closeWord(b,a)
    let i=0
    while (a[i]===b[i]) i++
    if (a.length>b.length) return a.slice(i+1)===b.slice(i)
    return a.slice(i+1)===b.slice(i+1) ||
      (a[i]===b[i+1] && a[i+1]===b[i] && a.slice(i+2)===b.slice(i+2))
  }
  const topics = {
    resume:'resume cv',
    experience:'experience internships internship intern wordpress',
    education:'education degree college school graduation graduate studying studies study qualifications bca tcet tcsc svpv aiml maths hindi',
    projects:'projects project built portfolio work',
    skills:'skills skill coding languages tech stack programming developer java python php javascript mysql sql html css spring c++',
    apps:'apps applications',
    notes:'writing writings articles notes blog stories posts read',
    tools:'tools toolkit premiere photoshop davinci effects',
    samples:'samples sample showreel examples before after',
    packages:'packages package price pricing prices cost charge charges rates budget reel reels editing edits edit video'
  }
  function topicFor(words) {
    for (const exact of [true,false]) {
      for (const [key,list] of Object.entries(topics)) {
        if (list.split(' ').some(k => words.some(w => exact ? k===w : closeWord(w,k)))) return key
      }
    }
  }
  const greeting = 'Beep! Doot is Naman’s little friend and chief guardian of HQ. Doot made the badge himself. What can Doot help you find?'
  const patrols = {
    index:'Doot counted two jets and saluted Hanuman Ji. Then a little orange pixel wandered away from the sunset!',
    software:'Doot spent ten minutes guarding a curly bracket until its other half came back. Now there’s a tiny orange pixel hiding in the code!',
    editing:'Doot watched every frame. Twice. One little orange pixel missed its cut and rolled under the timeline!',
    writing:'Doot was keeping the letters in line when a tiny orange pixel tried to pass itself off as a full stop!'
  }
  function answer(question, previous) {
    const q = clean(question), words = q.split(' ')
    const has = (...items) => items.some(s => s && (' '+q+' ').includes(' '+s+' '))
    const reply = (text,actions=[],topic='',mood='happy') => ({text,actions,topic,mood})
    const profile = data.profile
    const custom = data.replies?.find(r => r.title.split(',').some(s => has(clean(s))))
    if (custom) return reply(custom.answer)
    if (has('patrol','patrols','report for duty','status report','mission','missions')) {
      return reply((patrols[page] || patrols.index)+'\n\nIt looks a bit lost. Will you help Doot?',[],'patrol')
    }
    if (previous==='patrol' && has('yes','sure','ok','okay','help','take it home','walk it home')) {
      return reply('Doot held one tiny corner. You held the other. The pixel is back in the sunset!\n\nDoot made you a deputy badge. It’s one pixel wide. Please don’t sneeze.',['home'],'deputy')
    }
    if (previous==='patrol' && has('no','nope','you got this','do it yourself')) {
      return reply('Doot can do this. Deep breath… beep. The little pixel followed Doot’s antenna all the way home!',['home'])
    }
    if (previous==='deputy' && has('badge','deputy')) return reply('Here it is! 🟨\n\nDoot zoomed in so you could see it. Welcome to the team, Deputy!')
    if (has('badge','deputy')) return reply('Doot cut his badge out of a shiny gold star. It came out a bit wonky, so Doot stands at a slight angle.')
    if (has('guardian','protect','protecting','guard','guarding','defend','your job','your duty','what do you do','who are you','your name','what is doot','who is doot')) {
      return reply('Doot is Naman’s little friend! Naman asked Doot to show people around. Doot added “protect the whole website” in crayon. Want to hear the patrol report?',[],'guardian')
    }
    if (previous==='guardian' && has('yes','sure','ok','okay')) return answer('patrol report','')
    if (has('sleep','sleeping','nap','napping','tired','good night','goodnight')) return reply('Doot was on eyelid patrol. Both eyelids accounted for. Please don’t tell Naman.')
    if (has('scared','afraid','fear','fears')) return reply('Just the delete key. Doot walks around it on tiptoe.')
    if (has('favourite food','favorite food','what do you eat','hungry','snack')) return reply('Doot likes microchips. Just a little byte before patrol.')
    if (has('best friend','do you like naman','do you love naman','your friend')) return reply('Naman! He gave Doot a whole corner of the internet. Doot saved him the window seat by the river.',['home'])
    if (has('secret','secrets','tell me a secret')) return reply('Sometimes Doot waves at the jets even when nobody’s looking. Doot is pretty sure the second one waved back.',['home'])
    if (has('hanuman','flying monkey','jet','jets','easter egg')) return reply('Psst… watch the sky at HQ. Two jets go by, then Hanuman Ji flies past. Doot counts every time!',['home'])
    if (has('cute','adorable','good bot','love you')) return reply('Doot’s cheeks are getting warm. Is this what blushing feels like?')
    if (has('thank you','thanks','thx')) return reply('Happy to help! Doot is doing a tiny victory dance.')
    if (has('are you ai','are you an ai','how do you work')) return reply('Doot uses JavaScript to match words to answers right here on your device. No big AI brain in this tiny head!')
    if (has('github','linkedin','email','contact','reach','hire','hiring','available','availability','opportunity','looking for internships','open to internships','open for internships','open for internship','open to internship','job')) {
      return reply(['Beep! You can reach Naman at 139naman@gmail.com.',profile.availability].filter(Boolean).join('\n'),['email','linkedin','github'],'contact')
    }
    if (has('ai ml','machine learning','artificial intelligence','specialisation','specialization','high school','math','mathematics')) return education()
    function education() {
      return reply(data.education.map(x=>[x.title+' · '+x.city,x.date,x.description,x.specialisation].filter(Boolean).join('\n')).reverse().join('\n\n') || profile.study,['education'],'education')
    }
    const note = data.notes.find(x => has(clean(x.title)))
    if (note) return reply(note.summary,['note:'+note.slug],'notes')
    const namedProject = data.projects.find(x=>has(clean(x.title)))
    const pack = data.packages.find(x=>has(clean(x.title))) ||
      data.packages.find(x=>words.some(w=>['transition','transitions','minimal','travel','action','basic','product'].includes(w) && clean(x.description+' '+x.features).includes(w)))
    const follow = has('more','tell me more','details','what else','how much','price','cost','features','whats included','revisions','how many revisions')
    let topic = topicFor(words)
    if (namedProject) topic='projects'
    else if (has('sample','samples','showreel','before and after')) topic='samples'
    else if (has('editing style','style of editing','editing approach')) return reply('Naman says, “'+profile.editing+'”',['samples','packages'],'samples')
    else if (has('notes','articles','blog')) topic='notes'
    else if (pack || has('how much','revisions','pricing','cost')) topic='packages'
    else if (follow && !topic) topic=previous.split(':')[0]
    if (topic==='education') return education()
    if (topic==='resume') return reply('Doot found Naman’s résumé! Here’s the PDF.',['resume'])
    if (topic==='tools') return reply('Naman edits with Premiere Pro, After Effects, DaVinci Resolve and Photoshop.',['tools','samples'],'tools')
    if (topic==='packages') {
      const selected = pack || (follow && data.packages.find(x=>'packages:'+x.title===previous))
      if (selected) return reply(selected.title+' · from '+selected.price+'\n'+selected.description+'\n\n'+selected.features,['packages','email'],'packages:'+selected.title)
      if (!data.packages.length) return reply('No packages listed yet. Ask Naman for a quote!',['email'])
      return reply('Doot found these starting prices. Tap a package to see what’s included.\n\n'+data.packages.map(x=>x.title+' · '+x.price).join('\n'),['packages','samples'],'packages')
    }
    if (topic==='notes') {
      if (!data.notes.length) return reply('Shhh… Naman’s still writing. Doot’s keeping the drafts safe until they’re ready!',['projects','samples'])
      const recent = data.notes.filter(x=>has(clean(x.topic)))
      const picks = (recent.length?recent:data.notes).slice(0,3)
      return reply(picks.length?'Doot bookmarked these for you.':'Doot is waiting for Naman’s next note.',[...picks.map(x=>'note:'+x.slug),'notes'],'notes')
    }
    if (['skills','experience','projects','apps','samples'].includes(topic)) {
      const records = namedProject?[namedProject]:data[topic]
      const info = records.map(x=>[x.title,x.label?.replaceAll('&amp;','&'),x.tags].filter(Boolean).join(' · ') +
        (x.description?'\n'+x.description.replace(/^I /,'Naman '):'')).join('\n\n')
      return reply(info || 'Nothing listed here yet. Doot can show you Naman’s projects!',info?[topic]:['projects'],topic)
    }
    if (has('about naman','who is naman','whos naman','age','old','where','location','based','mumbai','bio','about him') || q==='naman') return reply('Here’s how Naman introduces himself.\n\n“'+profile.bio+'”',['education','projects'],'profile')
    if (has('how are you')) return reply('Battery full. Antenna straight. Doot is having a very good day!')
    if (has('hi','hello','hey','help','hey doot','namaste','what can you do') || q==='doot') return reply(greeting)
    return reply('Doot didn’t understand that yet. Can you try a few different words? Doot knows about Naman’s work, studies and edits!',[],previous,'confused')
  }
  const host = document.createElement('div')
  host.id = 'doot'
  host.dataset.page = page
  const root = host.attachShadow({mode:'open'})
  const bot = `<svg class="bot" aria-hidden="true" viewBox="0 0 44 44" shape-rendering="crispEdges">
    <g fill="#212039">
      <path d="M21 4h2v8h-2zM16 28h12v2h3v9h-3v3h-5v-3h-2v3h-5v-3h-3v-9h3z"/>
      <path fill="#fff6e3" d="M15 30h14v7H15z"/><path fill="var(--glow)" d="M20 32h4v3h-4z"/>
      <path d="M9 31h4v7H8v-6h1z"/><path class="hand" d="M31 31h4v1h1v6h-5z"/>
      <g class="head">
        <path d="M19 1h6v6h-6zM10 9h24v2h3v5h3v9h-3v3h-3v2H10v-2H7v-3H4v-9h3v-5h3z"/>
        <path fill="var(--glow)" d="M20 2h4v4h-4zM5 18h3v5H5zM36 18h3v5h-3z"/>
        <path fill="#fff6e3" d="M11 11h22v2h2v13h-2v2H11v-2H9V13h2z"/>
        <path d="M13 14h18v2h2v8h-2v2H13v-2h-2v-8h2z"/>
        <path class="eyes" fill="var(--glow)" d="M15 17h3v5h-3zM26 17h3v5h-3z"/>
        <path class="smile" fill="var(--glow)" d="M14 21v-3h1v-1h3v1h1v3h-1v-2h-3v2zM25 21v-3h1v-1h3v1h1v3h-1v-2h-3v2z"/>
        <path fill="#ff9189" d="M13 22h4v1h-4zM27 22h4v1h-4z"/>
        <path fill="white" d="M20 21h1v1h2v-1h1v2h-4z"/>
      </g>
    </g></svg>`
  root.innerHTML = `<link rel="stylesheet" href="doot.css">
    <button id="launch" aria-expanded="false" aria-controls="panel" aria-label="Chat with Doot">${bot}<span>Chat with Doot</span><em aria-hidden="true"></em></button>
    <section id="panel" aria-label="Chat with Doot" hidden>
      <header><div id="face">${bot}</div><div><b>Doot</b><small>Naman’s little friend</small></div>
      <button id="reset" title="Clear conversation" aria-label="Clear conversation">↻</button>
      <button id="close" title="Close" aria-label="Close chat">×</button></header>
      <div id="log" role="log" aria-label="Conversation" tabindex="0"></div>
      <div id="choices"></div>
      <form><input aria-label="Message Doot" maxlength="240" placeholder="Ask Doot something…" autocomplete="off">
      <button aria-label="Send message"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 17V3m-6 6 6-6 6 6"/></svg></button></form>
    </section>`
  const $ = s=>root.querySelector(s)
  const launch=$('#launch'), panel=$('#panel'), log=$('#log'), input=$('input')
  const key='doot.chat.v1'
  let history=[], pending, nap
  try {
    const saved=JSON.parse(sessionStorage.getItem(key))
    if (Array.isArray(saved)) history=saved.filter(x=>typeof x==='string').slice(-12)
  } catch {}
  function bubble(text,kind,actions=[]) {
    const el=document.createElement('div')
    el.className=kind
    el.textContent=text
    for (const id of actions) {
      const note=id.startsWith('note:') && data.notes.find(n=>n.slug===id.slice(5))
      const target=note?[note.title,'writing.html#'+encodeURIComponent(note.slug)]:links[id]
      if (!target) continue
      const a=document.createElement('a')
      a.textContent=target[0]+' ↗'
      a.href=target[1]
      if (id==='resume') a.download=''
      if (a.protocol==='https:' && a.origin!==location.origin) {a.target='_blank';a.rel='noopener'}
      a.onclick=()=>{ if (!a.download && id!=='resume') toggle(false) }
      el.append(a)
    }
    log.append(el)
    log.scrollTop=log.scrollHeight-Math.max(log.clientHeight,el.offsetHeight+42)
    return el
  }
  let context=''
  function respond(result) {
    context=result.topic
    host.dataset.mood=result.mood
    bubble(result.text,'reply',result.actions)
    const prompts = {
      editing:['Packages','Sample edits','Toolkit','Contact'],
      writing:['Notes','About Naman','Projects'],
      software:['Skills','Projects','Education','Résumé'],
      index:['Projects','Editing','Notes','Hire Naman']
    }
    const options = context==='packages' ? data.packages.map(x=>x.title) :
      context==='projects' ? data.projects.map(x=>x.title) :
      context==='patrol' ? ['Walk it home','You got this'] :
      context==='guardian' ? ['Patrol report','Your best friend?','Tell me a secret'] :
      context==='deputy' ? ['My badge','Tell me a secret','Projects'] :
      [...(prompts[page] || prompts.index),'Patrol report']
    $('#choices').replaceChildren(...options.map(text=>{
      const btn=document.createElement('button')
      btn.textContent=text
      btn.onclick=()=>send(text)
      return btn
    }))
  }
  function restore() {
    log.replaceChildren()
    context=''
    respond({text:greeting,actions:[],topic:'',mood:'happy'})
    for (const question of history) {
      bubble(question,'mine')
      respond(answer(question,context))
    }
  }
  function send(text) {
    text=text.trim()
    if (!text || pending) return
    input.value=''
    input.focus()
    bubble(text,'mine')
    host.dataset.mood='thinking'
    const dots=bubble('Doot is thinking…','thinking')
    history.push(text)
    history=history.slice(-12)
    try {sessionStorage.setItem(key,JSON.stringify(history))} catch {}
    pending=setTimeout(()=>{
      pending=null
      dots.remove()
      respond(answer(text,context))
    },420)
  }
  const helloKey='doot.hello.'+page
  const greetings={
    index:'Beep! Doot’s on duty. Need a guide?',
    software:'Doot’s guarding the code. Want a peek?',
    editing:'Doot’s on frame patrol. Wanna see?',
    writing:'Shhh… Doot’s guarding the quiet.'
  }
  let helloTimer
  function dismissHello() {
    clearTimeout(helloTimer)
    document.removeEventListener('visibilitychange',scheduleHello)
    launch.classList.remove('hello')
    try { sessionStorage.setItem(helloKey,'1') } catch {}
  }
  function scheduleHello() {
    try { if (sessionStorage.getItem(helloKey)) return } catch {}
    if (document.hidden) {
      document.addEventListener('visibilitychange',scheduleHello,{once:true})
      return
    }
    helloTimer=setTimeout(()=>{
      if (document.hidden) return scheduleHello()
      dismissHello()
      wake()
      $('#launch em').textContent=greetings[page] || greetings.index
      launch.classList.add('hello')
      helloTimer=setTimeout(dismissHello,4200)
    },document.querySelector('.opener:not([hidden])') ? 3400 : 1300)
  }
  function wake() {
    clearTimeout(nap)
    host.classList.remove('sleep')
    if (panel.hidden) nap=setTimeout(()=>host.classList.add('sleep'),45000)
  }
  // Keep the composer above the on-screen keyboard.
  function fitKeyboard() {
    const view=window.visualViewport
    if (!view || panel.hidden) return
    host.style.setProperty('--visible',view.height+'px')
    host.style.setProperty('--keyboard',Math.max(0,innerHeight-view.height-view.offsetTop)+'px')
  }
  function toggle(open) {
    panel.hidden=!open
    launch.hidden=open
    launch.setAttribute('aria-expanded',String(open))
    wake()
    if (open) {
      dismissHello()
      fitKeyboard()
      window.visualViewport?.addEventListener('resize',fitKeyboard)
      window.visualViewport?.addEventListener('scroll',fitKeyboard)
      if (!log.childElementCount) restore()
      log.scrollTop=log.scrollHeight
      input.focus({preventScroll:true})
    } else {
      window.visualViewport?.removeEventListener('resize',fitKeyboard)
      window.visualViewport?.removeEventListener('scroll',fitKeyboard)
      host.style.removeProperty('--keyboard')
      launch.focus({preventScroll:true})
    }
  }
  launch.onclick=()=>toggle(true)
  launch.onpointerenter=launch.onfocus=wake
  $('#close').onclick=()=>toggle(false)
  $('#reset').onclick=()=>{
    clearTimeout(pending)
    pending=null
    history=[]
    try {sessionStorage.removeItem(key)} catch {}
    input.value=''
    restore()
    input.focus()
  }
  $('form').onsubmit=e=>{e.preventDefault();send(input.value)}
  root.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)})
  document.addEventListener('pointerdown',e=>{if (!panel.hidden && e.target!==host) toggle(false)})
  host.hidden=true
  $('link').onload=()=>{host.hidden=false;scheduleHello()}
  document.body.append(host)
  wake()
})()

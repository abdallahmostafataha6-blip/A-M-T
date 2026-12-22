(() => {
  const ar = document.documentElement.lang === 'ar'
  const t = (en, arabic) => ar ? arabic : en
  const el = (tag, text, cls) => {
    const node = document.createElement(tag)
    if (text !== undefined) node.textContent = text
    if (cls) node.className = cls
    return node
  }
  document.addEventListener('click', async e => {
    if (!e.target.matches('.ref-copy')) return
    const button = e.target, value = button.previousElementSibling.textContent
    try {
      await navigator.clipboard.writeText(value)
      button.textContent = t('Copied', 'تم النسخ')
      setTimeout(() => button.textContent = t('Copy','نسخ'),1800)
    } catch {
      const range = document.createRange()
      range.selectNodeContents(button.previousElementSibling)
      window.getSelection().removeAllRanges()
      window.getSelection().addRange(range)
      button.textContent = t('Press Ctrl+C','اضغط Ctrl+C')
    }
  })
  const root = document.querySelector('[data-reference]')
  if (!root) return
  const rules = root.dataset.reference === 'rules'
  const file = '/reference-' + root.dataset.reference + '.json'
  fetch(file).then(r => { if (!r.ok) throw Error(); return r.json() }).then(build).catch(() => {
    root.replaceChildren(el('p',t('Could not load the catalog. Reload the page or open the data file.','تعذر تحميل الفهرس. أعد تحميل الصفحة أو افتح ملف البيانات.')))
    const a = el('a','JSON')
    a.href = file
    root.append(a)
  })
  function build(data) {
    const groups = ar ? ['قراءة الموديل','نمذجة وتعديل','توثيق','أكواد وأدوات','السجل والتراجع','مراجعة','إنشائي','ذاكرة وسير العمل'] :
      ['Model data','Model changes','Documentation','Scripts and tools','History and undo','Review','Structure','Project workflow']
    const sheets = ['Parking','Stairs','Guards and handrails','Rooms','Lighting and ventilation','Corridors','Doors','Accessibility','Safety','Structure','Electrical','Education','HVAC','Plumbing','Structural editions']
    const sheetNames = ['الباركينج','السلالم','الدرابزين والهاندريل','الغرف','الإضاءة والتهوية','الطرقات واللوبي','الأبواب','ذوي الهمم','السلامة','الإنشائي','الكهرباء','المباني التعليمية','التكييف','الصحي','Structural']
    const sheet = s => ar ? (s==='Structural'?'الإصدارات الإنشائية':s) : sheets[sheetNames.indexOf(s)] || s
    const rows = rules ? data : [...data.tools.map(x=>({...x,app:'Revit'})),
      ...Object.entries(data.apps).flatMap(([app,list]) => list.map(([name,read,description,ar])=>({app,name,read,description,ar})))]
    const controls = el('div',undefined,'ref-filters'), search = el('input'), count = el('p'), results = el('div'), more = el('button',t('Show more','عرض المزيد'),'ref-copymore')
    search.type = 'search'
    search.placeholder = rules ? t('Search ID, check or source','ابحث بالرقم أو البند أو المرجع') : t('Search tools or parameters','ابحث باسم الأداة أو المدخل')
    search.setAttribute('aria-label',search.placeholder)
    count.setAttribute('role','status')
    controls.append(search)
    function select(label, choices, first=true) {
      const s = el('select')
      s.setAttribute('aria-label',label)
      if (first) s.add(new Option(label,''))
      for (const [key,value] of choices) s.add(new Option(value,key))
      controls.append(s)
      return s
    }
    const unique = k => [...new Set(rows.map(x=>x[k]))]
    const app = rules ? select(t('All codes','كل الأكواد'),unique('code').map(x=>[x,x])) :
      select(t('Application','البرنامج'),unique('app').map(x=>[x,x]),false)
    const category = rules ? select(t('All topics','كل البنود'),unique('sheet').map(x=>[x,sheet(x)])) :
      select(t('All groups','كل المجموعات'),groups.map((x,i)=>[i,x]))
    const labels = rules ? [t('Pending review','قيد المراجعة'),t('Internally approved','اعتماد داخلي')] : [t('Can make changes','قد تُجري تعديلات'),t('Read flag','مصنفة قراءة')]
    const state = select(t('All states','كل الحالات'),labels.map((x,i)=>[i,x]))
    root.replaceChildren(controls,count,results,more)
    let matches, shown
    function render() {
      category.hidden = !rules && app.value !== 'Revit'
      const q = search.value.trim().toLowerCase()
      matches = rows.filter(x => (!app.value || app.value === (rules?x.code:x.app)) &&
        (category.hidden || !category.value || category.value === String(rules?x.sheet:x.group)) &&
        (!state.value || state.value === String(Number(rules?x.approved:x.read))) &&
        (!q || (JSON.stringify(x)+' '+(rules?sheet(x.sheet):groups[x.group])).toLowerCase().includes(q)))
      shown = 0
      results.replaceChildren()
      count.textContent = matches.length ? matches.length+t(' results',' نتيجة') : t('No matches. Try removing a filter.','لا توجد نتائج. جرّب إلغاء أحد الفلاتر.')
      next()
    }
    function next() {
      for (const x of matches.slice(shown,shown+15)) {
        const card = el('details'), title = el('summary'), badge = el('small',labels[Number(rules?x.approved:x.read)])
        const name = el('bdi',rules?x.id:x.name)
        name.dir = 'ltr'
        title.append(name,badge,el('span',rules?sheet(x.sheet)+' · '+(ar?x.item:x.key):ar&&x.ar?x.ar:x.description.split('. ')[0]))
        card.append(title)
        card.addEventListener('toggle',()=>{if(card.open && card.childElementCount===1) expand(card,x)})
        results.append(card)
        shown++
      }
      more.hidden = shown >= matches.length
    }
    function expand(card,x) {
      function line(value,dir='auto') {
        const p = el('p',value)
        p.dir = dir
        card.append(p)
      }
      if (rules) {
        line(x.item+' · '+x.key)
        line([x.code,x.use,x.doc,x.clause].filter(Boolean).join(' · '))
        line(Object.entries(x.values||{}).map(([k,v])=>k+' = '+JSON.stringify(v)).join('   ·   ') || t('No fixed numeric threshold in this record.','لا توجد قيمة رقمية ثابتة في السجل.'))
        if (x.source_status) line(x.source_status)
        if (/^https?:\/\//i.test(x.url)) {
          const a=el('a',t('Open listed source ↗','افتح المرجع المسجّل ↗'))
          a.href=x.url
          a.target='_blank'
          a.rel='noopener noreferrer'
          card.append(a)
        } else line(t('No direct source URL recorded.','لا يوجد رابط مباشر مسجّل.'))
        return
      }
      line(x.description,'ltr')
      if (!x.inputSchema) return
      const params = Object.entries(x.inputSchema.properties||{})
      for (const [k,v] of params) {
        const p=el('p',undefined,'ref-param')
        p.dir='ltr'
        p.append(el('strong',k+(x.inputSchema.required?.includes(k)?' *':' ')), ' · '+(v.enum?.join(' / ')||v.type||'value')+' '+(v.description||''))
        card.append(p)
      }
      const schema = el('details')
      schema.append(el('summary',t('Full input schema','تعريف المدخلات بالكامل')),el('pre',JSON.stringify(x.inputSchema,null,2)))
      card.append(schema)
      line(t('Example arguments · replace sample IDs and names before use','مثال للمدخلات · استبدل الأسماء والمعرّفات بأخرى من مشروعك'))
      card.append(el('pre',JSON.stringify(x.example,null,2)),el('button',t('Copy','نسخ'),'ref-copy'))
    }
    controls.addEventListener('input',render)
    more.onclick = next
    render()
  }
})()
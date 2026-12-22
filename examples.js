(() => {
  const lab = document.querySelector('.lab')
  if (!lab) return
  const links = [...lab.querySelectorAll('.lab-menu a')]
  const panels = links.map(a => document.getElementById(a.hash.slice(1)))
  if (panels.some(p => !p)) return
  lab.classList.add('enhanced')
  for (const panel of panels) {
    const back = document.createElement('a')
    back.href = '#examples'
    back.className = 'lab-back'
    back.textContent = document.documentElement.lang === 'ar' ? 'كل الأمثلة ↑' : 'All examples ↑'
    panel.append(back)
  }
  const switcher = document.querySelector('.language-switch a:not(.active)')
  function show(index, scroll) {
    if (switcher) switcher.hash = scroll ? links[index].hash : ''
    panels.forEach((panel,i) => {
      panel.hidden = index !== i
      if (i === index) links[i].setAttribute('aria-current','true')
      else links[i].removeAttribute('aria-current')
    })
    if (scroll) {
      panels[index].focus({preventScroll:true})
      panels[index].scrollIntoView({block:'start',behavior:'instant'})
    }
  }
  function restore() {
    const i = links.findIndex(a => a.hash === location.hash)
    if (i !== -1) show(i,true)
    else {
      if (!lab.querySelector('[aria-current]')) show(0,false)
      if (switcher) switcher.hash = location.hash === '#examples' ? '#examples' : ''
    }
  }
  links.forEach((link,i) => link.addEventListener('click',e => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return
    e.preventDefault()
    if (location.hash !== link.hash) history.pushState(null,'',link.hash)
    show(i,true)
  }))
  window.addEventListener('hashchange', restore)
  restore()
})()
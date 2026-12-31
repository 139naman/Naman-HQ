// Build each public page from the same data saved by the local editor.
(() => {
  const data = window.hqContent
  const profile = data.profile
  const find = selector => document.querySelector(selector)
  function node(tag, text, className) {
    const item = document.createElement(tag)
    if (text) item.textContent = text
    if (className) item.className = className
    return item
  }
  function link(text, url) {
    const a = node('a', text)
    if (/^https?:\/\//i.test(url)) {
      a.href = url
      a.target = '_blank'
      a.rel = 'noopener noreferrer'
    } else if (['index.html','writing.html','editing.html','software.html'].includes(url)) {
      a.href = url
    }
    return a
  }

  if (find('.cohort')) {
    find('.role').textContent = profile.role
    find('.cohort').textContent = profile.cohort
    const bio = find('.intro p:not(.role)')
    const pos = profile.bio.indexOf(profile.college)
    if (pos >= 0 && profile.college && profile.collegeUrl) {
      bio.replaceChildren(profile.bio.slice(0,pos),link(profile.college, profile.collegeUrl),
        profile.bio.slice(pos + profile.college.length))
    } else bio.textContent = profile.bio
  }

  if (find('#education')) {
    find('.copy p').textContent = profile.software
    find('.study').replaceChildren(profile.study + ' ',node('span',profile.graduation))
    if (profile.availability) find('.availability').textContent = profile.availability + ' ↗'
    else find('.availability').remove()
    for (const item of data.education) {
      const li = node('li')
      const date = node('div', item.date + ' ')
      date.append(node('small', item.status))
      const heading = node('h3')
      heading.append(item.url ? link(item.title + ' ↗', item.url) : item.title, ' ', node('span', item.city))
      const detail = node('div')
      detail.append(heading, node('p',item.description))
      if (item.specialisation?.trim()) {
        const box = node('div', null, 'specialisation')
        box.append(node('strong','Specialisation'), item.specialisation)
        detail.append(box)
      }
      li.append(date,detail)
      find('#education ol').append(li)
    }
    for (const key of ['experience','projects','skills','apps']) {
      const section = find('#' + key)
      if (key === 'apps' && data.apps.length) section.querySelector('.empty').remove()
      const list = section.querySelector('.grid') || section
      data[key].forEach((item,index) => {
        const card = node('article')
        if (key === 'skills' && index === 0) card.className = 'java'
        if (key === 'projects' && index === 0) card.className = 'feature'
        else if (key === 'projects' || key === 'apps') card.className = 'portfolio'
        if (item.label) card.append(node('small',item.label))
        card.append(node('h3',item.title), node('p',item.description))
        if (item.tags) {
          const tags = node('div',null,'tags')
          for (const tag of item.tags.split(',').filter(t => t.trim())) tags.append(node('span',tag.trim()))
          card.append(tags)
        }
        if (item.icon && card.className === 'feature') card.append(find('#weights').content.cloneNode(true))
        if (item.url) card.append(link((item.link || 'View project') + ' →',item.url))
        list.append(card)
      })
    }
    for (const key of ['education','experience','projects','skills']) {
      if (data[key].length) continue
      find('#' + key).remove()
      find('nav a[href="#' + key + '"]').remove()
    }
  }

  if (find('#reader')) {
    find('.cover p').textContent = profile.journal
    const start = find('.start')
    if (data.notes.length) start.href = '#' + data.notes[0].slug
    else {
      start.remove()
      find('#empty').textContent = 'New notes coming soon.'
      find('.toolbar').hidden = true
    }
    find('#next').hidden = data.notes.length < 2
    for (const {slug,topic,summary,title,body} of data.notes) {
      const article = node('article')
      Object.assign(article.dataset, {slug,topic,summary})
      article.append(node('h1',title))
      for (const block of body.trim().split(/\n\s*\n/)) {
        const quote = block.startsWith('> ')
        article.append(node(quote ? 'blockquote' : 'p',quote ? block.slice(2) : block))
      }
      find('.reading-end').before(article)
    }
  }

  if (find('#comparison')) {
    find('.intro p').textContent = profile.editing
    for (const sample of data.samples) {
      const card = node('article',null,'example')
      card.dataset.styleName = sample.style
      card.append(node('h3',sample.title),node('p',sample.description),node('div',null,'mount'))
      find('#work .pair').append(card)
    }
    const icons = find('#plan-icons').content.children
    data.packages.forEach((plan,index) => {
      const card = node('article',null,'plan')
      const price = node('div','From ','price')
      price.append(node('strong',plan.price))
      const list = node('ul')
      for (const text of plan.features.split('\n')) if (text.trim()) list.append(node('li',text))
      const enquiry = node('a','Enquire about ' + plan.title + ' ','pill')
      enquiry.href = 'mailto:139naman@gmail.com?subject=' + encodeURIComponent(plan.title + ' reel enquiry')
      enquiry.append(find('header .pill svg').cloneNode(true))
      card.append(icons[index % icons.length].cloneNode(true),node('h3',plan.title),node('p',plan.description),price,list,enquiry)
      find('.rates').append(card)
    })
    if (!data.samples.length) find('#work .heading p').textContent = 'New edits coming soon.'
    if (!data.packages.length) find('#packages .heading p').textContent = 'Get in touch for a custom quote.'
  }
})()

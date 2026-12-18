const modal = document.querySelector('dialog')
const stage = modal.querySelector('.stage')
const photo = stage.querySelector('img')
const [minus, fit, plus, closeButton] = modal.querySelectorAll('button')
let scale = 1
function zoom(value) {
  if (!photo.complete || !photo.naturalWidth) return
  const {clientWidth:w, clientHeight:h} = stage
  const x = (stage.scrollLeft + w/2) / Math.max(photo.width,w)
  const y = (stage.scrollTop + h/2) / Math.max(photo.height,h)
  scale = Math.max(1, Math.min(12,value))
  photo.width = Math.round(scale*Math.min(w,h*photo.naturalWidth/photo.naturalHeight))
  stage.scrollTo(x*photo.width-w/2,y*photo.height-h/2)
  minus.disabled = scale === 1
  plus.disabled = scale === 12
}
document.querySelectorAll('figure a').forEach(link => {
  link.onclick = event => {
    if(event.ctrlKey || event.metaKey) return
    event.preventDefault()
    photo.alt = link.querySelector('img').alt
    modal.querySelector('strong').textContent = link.parentElement.querySelector('figcaption')?.textContent || photo.alt
    minus.disabled = plus.disabled = fit.disabled = true
    photo.onload = () => { fit.disabled = false; zoom(1) }
    photo.src = link.href
    modal.showModal()
    closeButton.focus()
  }
})
minus.onclick = () => zoom(scale/1.5)
plus.onclick = () => zoom(scale*1.5)
fit.onclick = () => zoom(1)
closeButton.onclick = () => modal.close()
modal.onkeydown = e => {
  if(e.key === '+' || e.key === '=') plus.click()
  if(e.key === '-') minus.click()
}
photo.ondragstart = () => false
photo.onpointerdown = e => {
  if(e.pointerType !== 'mouse') return
  photo.setPointerCapture(e.pointerId)
  photo.onpointermove = m => stage.scrollBy(-m.movementX,-m.movementY)
}
photo.onlostpointercapture = () => photo.onpointermove = null
window.onresize = () => { if(modal.open) zoom(scale) }
const links = [...document.querySelectorAll('nav a')]
function highlight(){
  const current = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2 ? links.at(-1) : links.filter(a => document.querySelector(a.hash).getBoundingClientRect().top <= 80).pop() || links[0]
  links.forEach(a => a === current ? a.setAttribute('aria-current','location') : a.removeAttribute('aria-current'))
}
window.addEventListener('scroll',highlight)
highlight()

/** A box in document pixels, measured from the top left of the page. */
export interface Box {
  x: number
  y: number
  w: number
  h: number
}

export interface Anchors {
  portrait: Box
  cards: Box[]
  experience: Box
  bio: Box
  form: Box
  viewport: { w: number; h: number }
  maxScroll: number
}

/** Uses layout offsets, which ignore the transforms of reveal and hover animations. */
function measure(element: HTMLElement): Box {
  let x = 0
  let y = 0
  let node: HTMLElement | null = element
  while (node) {
    x += node.offsetLeft
    y += node.offsetTop
    node = node.offsetParent as HTMLElement | null
  }
  return { x, y, w: element.offsetWidth, h: element.offsetHeight }
}

function find(name: string): HTMLElement[] {
  return [...document.querySelectorAll<HTMLElement>(`[data-scene-anchor="${name}"]`)]
}

/** Returns null while any anchor is missing, in which case nothing is drawn. */
export function measureAnchors(viewport: { w: number; h: number }): Anchors | null {
  const [portrait] = find('portrait')
  const [experience] = find('experience')
  const [bio] = find('bio')
  const [form] = find('form')
  const cards = find('project')
  if (!portrait || !experience || !bio || !form || cards.length === 0) return null
  return {
    portrait: measure(portrait),
    cards: cards.map(measure),
    experience: measure(experience),
    bio: measure(bio),
    form: measure(form),
    viewport,
    maxScroll: Math.max(0, document.documentElement.scrollHeight - window.innerHeight),
  }
}

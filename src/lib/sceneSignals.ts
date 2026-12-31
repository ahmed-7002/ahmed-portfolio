/** Lets UI code notify the 3D scene without importing any of it. */
const listeners = new Set<() => void>()

export function emitMessageSent(): void {
  listeners.forEach((listener) => listener())
}

export function onMessageSent(listener: () => void): () => void {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

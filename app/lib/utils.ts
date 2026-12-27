export { cn } from "cn"

// Sets color of favicon
export async function setFaviconColor(color: string) {
  if (typeof window === "undefined") return

  const response = await fetch("/favicon.svg")
  let svg = await response.text()

  // Stroke-Farbe ersetzen
  svg = svg.replace(/stroke="[^"]*"/g, `stroke="${color}"`)

  const blob = new Blob([svg], {
    type: "image/svg+xml",
  })

  const url = URL.createObjectURL(blob)

  let link = document.querySelector<HTMLLinkElement>("link[rel='icon']")

  if (!link) {
    link = document.createElement("link")
    link.rel = "icon"
    document.head.appendChild(link)
  }

  const oldUrl = link.dataset.blobUrl

  if (oldUrl) URL.revokeObjectURL(oldUrl)

  link.type = "image/svg+xml"
  link.href = url
  link.dataset.blobUrl = url
}

// Gets value of a meta
export function getMetaValue(name: string): string | null | undefined {
  return document
    .querySelector(`meta[${name}]`)
    ?.getAttribute(name);
}

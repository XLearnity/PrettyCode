export interface UnsplashPhoto {
  urls: { regular: string; small: string; thumb: string }
  user: { name: string; links: { html: string } }
}

export async function getRandomPhoto(accessKey: string): Promise<UnsplashPhoto> {
  const res = await fetch(
    `https://api.unsplash.com/photos/random?orientation=landscape&query=abstract`,
    { headers: { Authorization: `Client-ID ${accessKey}` } }
  )
  if (!res.ok) throw new Error('Unsplash API error')
  return res.json()
}

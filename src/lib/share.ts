export function buildTweetUrl(): string {
  const text = encodeURIComponent('Check out my beautiful code snippet! Created with PrettyCode')
  return `https://twitter.com/intent/tweet?text=${text}`
}

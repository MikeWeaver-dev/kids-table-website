import { forwardRef } from 'react'

// TikTok creator feed.
//
// This is the same iframe TikTok's embed.js would create. We build it ourselves
// because embed.js broke in December 2026: it loads its helper files from a
// TikTok server that returns 404, so the feed never appeared.
// The page inside reports its height through postMessage; TikTokFeed.jsx
// listens for that and passes it back in.
const TikTokEmbed = forwardRef(function TikTokEmbed({ username, height, onLoad }, ref) {
  const params = new URLSearchParams({
    lang: navigator.language || 'en-US',
    // Origin only: if this changed with the route, the iframe would reload.
    referrer: window.location.origin,
  })
  return (
    <iframe
      ref={ref}
      // TikTok's page echoes this name back in every message it sends.
      name={`__tt_embed__v${username}`}
      title={`@${username} on TikTok`}
      src={`https://www.tiktok.com/embed/@${username}?${params}`}
      sandbox="allow-popups allow-popups-to-escape-sandbox allow-scripts allow-top-navigation allow-same-origin"
      onLoad={onLoad}
      style={{
        display: 'block',
        width: '100%',
        maxWidth: 780,
        minWidth: 288,
        height: height || 600,
        margin: '0 auto',
        border: 0,
      }}
    />
  )
})

export default TikTokEmbed

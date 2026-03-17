import { Twitter } from 'lucide-react'
import { buildTweetUrl } from '../../lib/share'
import { IconButton } from '../ui/IconButton'

export function TweetButton() {
  return (
    <IconButton
      onClick={() => window.open(buildTweetUrl(), '_blank')}
      title="Share on X/Twitter"
    >
      <Twitter className="w-4 h-4" />
    </IconButton>
  )
}

// Edit these as needed. Keep tone conversational — the band is writing to fans.
// The first post is the big featured one (3AM Club for now). The rest show in the order listed here.

export const posts = [
  {
    id: '3am-club-release',
    kind: 'Release',
    date: '2026-09-04',
    title: '3AM Club is out everywhere',
    excerpt:
      'Nine songs. Three years in the making. A debut record about the hours between going to bed and giving up on sleeping.',
    image: '/images/3am-club.jpg',
    imageAlt: '3AM Club album cover',
    body: [
      "It's finally real. 3AM Club, our debut album, is out everywhere today.",
      "Nine songs about the late nights that keep showing up uninvited. White Flags, Where You Shouldn't Be, Us and the Moon, Two Step!, Play Pretend, Done, Ready Steady Wait, The Glow, and Killing Time. We tracked most of it over winter and spent the spring second-guessing ourselves until we couldn't anymore.",
      "If you've been with us from the cover days, or the first bar sets, or you just stumbled in here from a TikTok, thanks. Really. Making records is a weirdly vulnerable thing and we're grateful anyone's listening.",
      "Pick a streaming platform below. Tell a friend. See you at the next show.",
    ],
    links: [
      { label: 'Apple Music', href: 'https://music.apple.com/us/artist/kids-table/1777719657' },
      { label: 'Spotify', href: 'https://open.spotify.com/artist/32kfAfuvBPUU3VIRgwS8o5' },
      { label: 'YouTube', href: 'https://youtube.com/@kidstabletheband' },
    ],
  },
  {
    id: 'life-on-jupiter-review',
    kind: 'Press',
    date: '2026-12-09',
    title: 'Life on Jupiter reviewed 3AM Club',
    excerpt:
      "They wrote about all nine songs and said our musical chemistry is 'off the charts.'",
    image: '/images/band-wide.jpg',
    imageAlt: 'All six members of Kids Table in a narrow hallway',
    body: [
      "Del Hendrick at Life on Jupiter Magazine spent some real time with 3AM Club and went through the whole record, song by song.",
      "The review says we 'possess a musical chemistry that is off the charts' and calls 3AM Club 'an eternally relevant album.' It also says 'The Glow' is one 'you will feel in your chest.'",
      "There are a few of our favorite tour memories in there too, plus a little news from BT: 'We are getting back in the studio and starting the songwriting process again.'",
    ],
    links: [
      { label: 'Life on Jupiter: 3AM Club review', href: 'https://www.lifeonjupitermag.com/articles/review-kids-table-3am-club' },
    ],
  },
  {
    id: 'southeast-tour-recap',
    kind: 'Tour',
    date: '2026-10-01',
    title: 'The Southeast tour was something else',
    excerpt:
      'Seven markets throughout the Southeast, one absolute blast. Thank you to everyone who came out.',
    image: '/images/band-live.jpg',
    imageAlt: 'Kids Table performing live',
    body: [
      "We wrapped up our first big tour in September after travelling to seven markets throughout the Southeast. We had an absolute blast! We never thought we would come this far or draw in fans from other markets, but everyone really showed up to make this part magical.",
      "If you came to one of our shows, thank you! It really means a lot and is something we will remember forever. If you didn't make it, don't worry because we plan to tour again in 2027!",
      "If you're reading this far down into this random section of our website you're actually a superfan and I love you. You belong at the kids table :)",
    ],
    links: [
      { label: 'See upcoming shows', href: '/shows', internal: true },
    ],
  },
  {
    id: 'pleaser-magazine-feature',
    kind: 'Press',
    date: '2026-06-19',
    title: 'We sat down with Pleaser Magazine',
    excerpt:
      "Pleaser caught up with us right before our first New York City show and called us 'your next favorite indie band.'",
    image: '/images/band-live-crowd.jpg',
    imageAlt: 'Kids Table on stage in front of a packed crowd',
    body: [
      "Right before our first ever New York City show, at Berlin on the Lower East Side, we sat down with Katie Cerulle from Pleaser Magazine.",
      "We talked about how the band came together, Amy's first go at songwriting, and why playing live is still our favorite part of all this.",
      "Amy summed it up best: 'We started as a group of friends who wanted to play music together, and that's what we still are at the end of the day.'",
    ],
    links: [
      { label: 'Pleaser Magazine: Feature', href: 'https://www.pleasermagazine.com/features/gather-round-for-a-sit-down-with-kids-table' },
    ],
  },
  {
    id: 'press-roundup',
    kind: 'Press',
    date: '2026-09-23',
    title: 'A few other people have been writing about us',
    excerpt:
      'A quick roundup of interviews and reviews from Off the Record Press, DC Music Review, Dork Magazine, and more.',
    image: '/images/band-studio.jpg',
    imageAlt: 'Kids Table in the studio',
    body: [
      "A bunch of nice words have been written about 3AM Club in the past couple weeks, so we figured we'd put them in one place.",
      "Off the Record Press called the record 'quintessential light indie rock, jazz, and pop' with 'sophisticated playfulness.' Read the full interview and album review for how it came together.",
      "DC Music Review wrote that it 'nails the oddly specific experiences and anxieties of love,' which was honestly the goal. Dork Magazine covered our single 'Where You Shouldn't Be' and clocked the trumpet, which Ryan appreciated.",
      "The Daily Tar Heel also ran a feature on how all of us made our way from Chapel Hill to DC, if that part of the story interests you.",
    ],
    links: [
      { label: 'Off the Record Press: Interview', href: 'https://offtherecordpress.com/interviews/kids-table' },
      { label: 'Off the Record Press: 3AM Club review', href: 'https://offtherecordpress.com/album-reviews/kids-table-invites-listeners-to-the-3am-club-with-indie-pop-charm' },
      { label: 'DC Music Review', href: 'https://www.dcmusicreview.com/album-review-3-am-club-by-kids-table/' },
      { label: 'Dork Magazine', href: 'https://readdork.com/news/kids-table-where-you-shouldnt-be-3am-club-d37b3e3ef0' },
      { label: 'Daily Tar Heel feature', href: 'https://dailytarheel.com/article/lifestyle-kids-table-band-feature-20251111' },
      { label: 'WVAU interview', href: 'https://wvau.org/in-the-press/interview-kids-table/' },
    ],
  },
]

export const systemsSection = {
  title: "systems",
  kicker: "data, code, and tools built to understand how things work.",
  modules: [
    {
      type: "systems-project-grid",

      // thumbArt picks a built-in animated picture for a card (js/renderers/systems-thumbs.js):
      // "waveform", "heatmap", "reels", "parlay" or "events". glyph is the fallback if it's missing.
      // cardEyebrow, if set, replaces eyebrow on the card only (the detail view keeps eyebrow).
      // Cards are shown in these groups, in this order. A group with series: true
      // gets the .o look: numbered cards, and previous / next inside a project.
      groups: [
        {
          key: "o-series",
          series: true,
          label: ".o series",
          note: "a running series of things I built for myself and kept using."
        },
        {
          key: "studies",
          label: "case studies",
          note: "questions I chased with data until they had an answer."
        }
      ],

      entries: [
        // ── .o series ──────────────────────────────────────────────────────────
        {
          id: "music-library-pipeline",
          group: "o-series",
          variant: "featured",
          eyebrow: "tool / music · python + powershell",
          title: ".oPipeline",
          tagline: "The DJ Library That Sorts Itself",
          glyph: "♪",
          thumbArt: "waveform",
          status: { label: "v1.0.0", tone: "live" },
          image: null,
          cardHook: "PowerShell + Python tooling for keeping a big Serato DJ library clean: download, tag in Serato, and the pipeline sorts every file on disk to match.",
          hook: "PowerShell + Python tooling I built for large DJ library maintenance and usage. A one-stop shop: download new tracks from SoundCloud, YouTube, or Bandcamp, clean up the filenames, then tag and crate in Serato and the pipeline sorts every file on disk to match, builds a full metadata sheet, and keeps the library clean.",
          writeupLink: {
            label: "download v1.0.0",
            href: "https://github.com/kritiquekapital/.oPipeline/releases/tag/v1.0.0"
          },
          links: [
            { label: "source", href: "https://github.com/kritiquekapital/.oPipeline" }
          ],
          stats: [
            { value: "SC · YT · BC", label: "SoundCloud, YouTube + Bandcamp downloads" },
            { value: "Serato",       label: "crates, colors + genres read straight from file tags" },
            { value: "Excel",        label: "builds the full library sheet + merges Serato changes into your own master" },
            { value: "SQLite",       label: "library database for instant search + stats" }
          ],
          takeaways: [
            "I'd recommend tagging in Serato or a program like mp3tag and then running the export and sort programs in the pipeline.",
            "Both ytdl + scdl integration.",
            "One-click Refresh + Move: rescans Serato crates, syncs colors/genres via TagLib-Sharp, moves files to match.",
            "Undo last move reverses everything from the last apply, no manual cleanup.",
            "Built-in duplicate finder (filename or Artist+Title) and a read-only library health check."
          ]
        },
        {
          id: "rotation",
          group: "o-series",
          variant: "featured",
          eyebrow: "data / finance · duckdb sql + js",
          title: ".oRotation",
          tagline: "What If Your Playlist Had a Market Cap?",
          glyph: "↗",
          thumbArt: "heatmap",
          status: { label: "live", tone: "live" },
          image: null,
          cardHook: "Spotify listening history, run like a stock exchange. Every artist is a ticker, plays are volume, minutes set the price, and genres trade as index funds.",
          hook: "Spotify listening history as a stock market. Every artist is a ticker, every play is volume, and a 7-day moving average of minutes listened is the price. Genres trade as index funds, everything together is the total market, and the page is laid out like a trading platform. Load your own Spotify export, or explore the sample market. It ties my finance and supply chain studies to something everyone does every day.",
          writeupLink: {
            label: "open .oRotation",
            href: "https://rotation.ideo.cam/"
          },
          links: [
            { label: "source", href: "https://github.com/kritiquekapital/.oRotation" }
          ],
          stats: [
            { value: "7-day EMA", label: "price: minutes listened per day, smoothed" },
            { value: "ETFs",      label: "every genre is an index fund, plus a total-market index" },
            { value: "9",         label: "modules on the board: chart, news, heatmap, world, network + more" },
            { value: "daily",     label: "Last.fm sync + rebuild through GitHub Actions" }
          ],
          codeSnippet: {
            label: "the market rules live in SQL",
            code:
`-- Fiery run: price at least 2x its 90-day VWAP for 5 days in a row
MIN(w.price / NULLIF(w.vwap_90, 0)) OVER (PARTITION BY w.artist ORDER BY w.day
    ROWS BETWEEN 4 PRECEDING AND CURRENT ROW) >= 2 AS fiery,
CASE
    WHEN w.plays_90 = 0 AND w.rn > 90                        THEN 'delisted'
    WHEN w.minutes_90 >= 60 AND COALESCE(k.weeks_90, 0) >= 3 THEN 'listed'
    ELSE 'otc'
END AS tier`,
            caption: "The whole market is one DuckDB SQL file: plays, volume, price, VWAP, volatility, market share, listing tiers, genre indexes and co-listening links between artists."
          },
          takeaways: [
            "A play counts at 30 seconds or more, and an artist lists once they pass 60 minutes over at least 3 weeks.",
            "Skips count as short interest, and album release days show up as earnings days.",
            "Alpha is an artist's 30-day return minus its genre index's.",
            "A news feed writes dated headlines from the data: listings, delistings, fiery runs, all-time highs and record months.",
            "The board works like a trading platform: drag, resize, pop out and maximize modules, and every module follows the ticker you open.",
            "The sample market is 187 widely streamed artists across 21 genres and 34 countries, with real release days and made-up listening. Your own export stays in your browser."
          ]
        },
        {
          id: "what-to-eat-app",
          group: "o-series",
          variant: "featured",
          eyebrow: "1-hour vibe code · html / css / js",
          cardEyebrow: "class assignment · html / css / js",
          title: ".oCamEats",
          tagline: "What Do You Want To Eat?",
          glyph: "🎰",
          thumbArt: "reels",
          status: { label: "live", tone: "live" },
          image: null,
          cardHook: "A group decision app built in one hour: add spots, pick a mood, and a weighted slot machine settles the argument.",
          hook: "A group decision app built in one hour for a computer management class. Add spots, pick what you're in the mood for, and a weighted slot machine settles the argument. One file, no internet, no frameworks.",
          writeupLink: {
            label: "open the app",
            href: "https://kritiquekapital.github.io/.oCamEats/"
          },
          links: [
            { label: "source", href: "https://github.com/kritiquekapital/.oCamEats" }
          ],
          stats: [
            { value: "60 min", label: "blank file to working app" },
            { value: "1 file", label: "html, css + js, no build step" },
            { value: "0",      label: "frameworks, APIs, or wifi needed" },
            { value: "🎰",     label: "the house always wins, and the house is hungry" }
          ],
          takeaways: [
            "Mood boost is a weighted draw: checked food types get 3 tickets in the hat, everything else gets 1, so nothing is ever fully ruled out.",
            "The live odds panel shows each spot's % and how much the boost shifts your chance of landing on your mood.",
            "The slot machine picks the winner first, then animates toward it, and respects reduced-motion settings.",
            "Veto removes a spot for the round; Reroll spins again with it still in play.",
            "Spots, mood, last pick and dark mode persist in localStorage, so it remembers your list between visits."
          ]
        },

        // ── case studies ──────────────────────────────────────────────────────
        {
          id: "chandler-simpson-parlay",
          group: "studies",
          variant: "featured",
          eyebrow: "baseball analytics · sql / python · statcast",
          title: ".oSimpson.sql",
          tagline: "The Defense's Parlay",
          glyph: "⚾",
          thumbArt: "parlay",
          status: { label: "in progress", tone: "wip" },
          image: null,
          cardHook: "Chandler Simpson barely hits the ball hard, so contact-quality stats read his results as luck. I tested whether his speed turns every ground ball into a three-leg bet the defense keeps losing.",
          hook: "How much is a ground ball worth when the fastest player in baseball hits it? Simpson almost never walks and rarely hits the ball hard, so wOBA and xBA rate his contact as weak. My idea was that his contact forces the defense into a parlay: field it, throw it, catch it, and his speed shortens the odds on every leg. A walk caps him at first base. A ball in play has no ceiling. I tested it with every regular-season pitch from 2025 and 2026, in SQL and Python.",
          stats: [
            { value: "+8.4 pts", label: "fewer outs than the league on the same bases-empty grounders (z = 4.0)" },
            { value: "≈21 runs", label: "above expected over two seasons, 15.7 of them in 2026" },
            { value: "13",       label: "SQL modules, one question each" },
            { value: "5 of 544", label: "hitter-seasons with his mix of speed, weak contact + few strikeouts" }
          ],
          codeSnippet: {
            label: "speed-blind expected outs",
            code:
`-- League out rate per bucket, built without Simpson
-- so he can't grade himself.
CREATE TABLE gb_bucket_fine AS
SELECT season, ev_bin, la_bin, spray_bin,
       COUNT(*) AS n, AVG(is_out) AS out_rate
FROM gb
WHERE batter <> (SELECT CAST(value AS INTEGER)
                 FROM settings WHERE key = 'simpson_id')
GROUP BY season, ev_bin, la_bin, spray_bin;`,
            caption: "Every grounder is graded against league grounders hit the same way (exit velocity, launch angle, direction), with Simpson left out. Statcast's own xBA already counts speed on some weak contact, so I built a rate that ignores it."
          },
          takeaways: [
            "He wins most on the \"sure\" outs: on grounders the league turns into outs 90%+ of the time, his gap is +.110, more than double the speed group's +.045.",
            "2026 was the breakout: from 67th of 294 hitters to 3rd of 301, with the same sprint speed, at home and on the road.",
            "He avoids double plays and takes extra bases: first to third on 50% of singles against 37% expected, thrown out 0 times in 46 tries.",
            "Expect some of it to stick, not all: the grounder edge barely repeats year to year (r = .16), so my 2027 estimate is about a third of his 2026 level.",
            "Bat him leadoff: leadoff hitters start 65% of their trips with the bases empty, worth about 4.5 runs a season over batting ninth.",
            "What didn't hold up: a carryover effect on the next hitter, and bunts setting up his swings. Both washed out with a bigger sample."
          ]
        },
        {
          id: "ideocam-pipeline",
          group: "studies",
          variant: "featured",
          eyebrow: "self-built · sql / data analytics",
          title: "ideo.cam Analytics SQL",
          thumbArt: "events",
          image: null,
          hook: "ideo.cam is a site I designed, coded, and host myself–so when I wanted to understand how people actually interact with it, I built a SQL analytics stack too.",
            writeupLink: {
              label: "read the full technical write-up",
              href: "#"
          },
          stats: [
            { label: "visits",  value: "247 / 10 weeks" },
            { value: "439",     label: "kisses clicked" },
            { value: "292",     label: "photos clicked" },
            { value: "30",      label: "Spotify goals scored" },
            { value: "116",     label: "outbound links clicked" }
          ],
          takeaways: [
            "The Kiss Button is the most-used feature on the site: 71.7% of engaged visits clicked it.",
            "The Photo Gallery isn't far behind: 56.5% of engaged visits browsed the respective camera rolls.",
            "Mobile is the best-engaging device on the site, ahead of desktop–70.9% of mobile visits took a real action.",
            "Instagram drives over a third of total traffic (86 of 247 visits)",
            "Bot, dev testing and spam-referral traffic isn't deleted from the model; it's identified and labeled."
          ],
            download: {
            label: "download write-up (.zip)",
            href: "#"
          }
        }
      ]
    }
  ]
};

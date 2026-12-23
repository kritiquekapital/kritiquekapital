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
          label: ".oSeries",
          note: "a running series of things I built for myself and kept using."
        },
        {
          key: "studies",
          label: "Case Studies",
          note: "deep dives into one question each, from raw data to a clear answer."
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
          eyebrow: "class assignment · 1-hour vibe code",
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
          links: [
            { label: "code on github", href: "https://github.com/kritiquekapital/.oSimpson.sql" }
          ],
          image: null,
          cardHook: "Chandler Simpson barely hits the ball hard, so contact-quality stats read his results as luck. I tested whether his speed turns every ground ball into a three-leg bet the defense keeps losing.",
          hook: "How much is a ground ball worth when the fastest player in baseball hits it? Simpson almost never walks and rarely hits the ball hard, so wOBA and xBA rate his contact as weak. My idea was that his contact forces the defense into a parlay: field it, throw it, catch it, and his speed shortens the odds on every leg. A walk caps him at first base. A ball in play has no ceiling. I tested it with every regular-season pitch from 2025 and 2026, in SQL and Python.",
          stats: [
            { value: "+8.4 pts", label: "fewer outs than the league on the same bases-empty grounders (z = 4.0)" },
            { value: "≈21 runs", label: "above expected over two seasons, 15.7 of them in 2026" },
            { value: "16",       label: "SQL modules, one question each" },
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
            "The expected stats can't see him: exit velocity, xBA and xwOBA read his results as luck, but most of his edge over his contact quality is speed.",
            "He wins most on the sure outs: on grounders the league turns into outs 90%+ of the time, his gap is +.110, more than double the speed group's +.045.",
            "He beat 27.4 expected outs on bases-empty grounders over two seasons, the most in baseball.",
            "2026 was the breakout: from 67th of 294 hitters to 3rd of 301, at the same sprint speed, at home and on the road.",
            "About 21 runs above expected over two seasons, 15.7 of them in 2026. WAR already counts them; the contact-quality view misses them.",
            "Lead him off, right in front of Díaz: across all 144 real 2026 Rays lineups he started, leadoff was his best slot against righties, and slots 3 and 4 were his dead spots.",
            "My cautious 2027 estimate keeps about a third of his 2026 edge. I read it as a floor, since his 2026 jump came with real changes in how he played.",
            "What didn't hold up: a carryover effect on the next hitter, and bunts setting up his swings. Both washed out with a bigger sample."
          ],
          // Tabs in the detail view. The first one opens by default.
          views: [
            {
              id: "case",
              label: "the case",
              type: "deck",
              slides: [
                {
                  kicker: "the thesis",
                  statement: "Every ground ball Simpson hits is a three-leg parlay for the defense: field it, throw it, catch it. His speed shortens the odds on every leg. A walk caps him at first. A ball in play has no ceiling.",
                  text: [
                    "The standard models grade him on how hard he hits the ball, and he's in the 1st percentile for exit velocity. So wOBA, xBA and xwOBA read his results as luck. I think they're asking the wrong question. The real one is how often the defense wins all three legs.",
                    "I tested it with every regular-season pitch from 2025 and 2026, in SQL and Python, against four control groups: the top 5% in sprint speed with Simpson left out, slow elite-contact hitters (the Arraez type), slow runners who still steal (the Naylor type) and average runners."
                  ]
                },
                {
                  kicker: "the parlay",
                  src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/systems/simpson/01_parlay_by_band.png",
                  alt: "Bar chart: on sure-out grounders the league is out 94% of the time and Simpson 83%; likely outs 82% vs 74%; toss-ups 59% vs 54%.",
                  title: "A sure out is still a three-leg bet.",
                  text: [
                    "On grounders the league turns into outs 90% of the time or more, he's out only 83% of the time. The surer the out, the bigger his edge, which is the parlay at its purest: the defense does everything right and still has to beat his legs.",
                    "Across every bases-empty grounder, he was out 8.4 points less often than the league on balls hit the same way (z = 4.0). The rest of the top 5% of sprinters beat that line by 4.1 points, and average runners by zero."
                  ]
                },
                {
                  kicker: "where it pays",
                  interactive: "parlay-spray",
                  src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/systems/simpson/03_spray.png",
                  alt: "Fan chart of every bases-empty grounder by direction and exit velocity, with 55 likely outs he beat out highlighted across the whole infield.",
                  title: "55 likely outs he beat out anyway.",
                  text: [
                    "Each dot is one of his bases-empty grounders, placed by direction and by how hard it left the bat. The highlighted ones are balls the league turns into outs at least 70% of the time, and he was safe on 55 of them.",
                    "They come from both sides of the infield and from soft rollers to hard shots. That's the parlay: the defense gets the ball where it wants it and still has to win the throw and the catch against his legs."
                  ]
                },
                {
                  kicker: "speed and the parlay",
                  interactive: "parlay-scatter",
                  src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/systems/simpson/04_speed_vs_parlay.png",
                  alt: "Scatter of sprint speed against grounder gap for the fastest hitters; Simpson's dot is the largest and sits near the top.",
                  title: "Speed predicts the edge. He doubles it.",
                  text: [
                    "Across the league, sprint speed predicts how often a hitter beats out grounders (r = .40), so the fastest runners mostly sit highest on this chart.",
                    "His two-season gap, +.084, is about double the rest of the top 5% of sprinters (+.041). He isn't the fastest player on the chart, so speed alone doesn't explain him."
                  ]
                },
                {
                  kicker: "the leaderboard",
                  src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/systems/simpson/05_leaderboard.png",
                  alt: "Bar chart of expected outs beaten on bases-empty grounders, 2025-26: Simpson first at 27.4, Chourio 21.6, Witt Jr. 20.2.",
                  title: "Nobody beat out more expected outs.",
                  text: [
                    "He beat 27.4 expected outs on bases-empty grounders over 2025-26, the most in baseball. Jackson Chourio was next at 21.6 and Bobby Witt Jr. at 20.2.",
                    "His rate ranks 5th of 239, and on sure outs he's first among hitters with 40 or more. A few hitters post a higher rate on fewer chances. Nobody else puts this many grounders in play and wins this often."
                  ]
                },
                {
                  kicker: "the breakout",
                  src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/systems/simpson/02_breakout.png",
                  alt: "Slope chart: Simpson's grounder gap rose from +.033 in 2025 to +.128 in 2026 while the speed group stayed near +.04.",
                  title: "Same speed, triple the edge.",
                  text: [
                    "His sprint speed held at 29.5 ft/s, and his edge jumped from +.033 (67th of 294 hitters) to +.128 (3rd of 301). It held at home and on the road.",
                    "The speed group stayed near +.04 both years. His legs didn't change, so the jump points to how he used them: what he did at the plate changed, not how fast he ran."
                  ]
                },
                {
                  kicker: "month by month",
                  src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/systems/simpson/07_month_by_month.png",
                  alt: "Line chart of Simpson's monthly grounder gap, peaking at +.170 in July and +.218 in August 2026.",
                  title: "It built through the season.",
                  text: [
                    "The 2026 edge grew as the year went on and peaked in July (+.170) and August (+.218), the opposite of a hot April that fades.",
                    "It came with real changes in how he played: more than twice as many bunts and more chopped grounders. That's why I don't read the breakout as one lucky stretch."
                  ]
                },
                {
                  kicker: "the profile",
                  src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/systems/simpson/06_percentiles.png",
                  alt: "Percentile bars: speed 95, strikeout avoidance 99, ground-ball rate 100; exit velocity 1, launch angle 0, walk rate 4.",
                  title: "Elite at the parlay, last at what the models watch.",
                  text: [
                    "He's near the bottom of the league in exit velocity, launch angle and walk rate, and near the top in speed, strikeout avoidance and ground-ball rate. The models watch the first group. The parlay runs on the second.",
                    "Only 5 of 544 hitter-seasons pair top-10% speed with bottom-10% exit velocity and rare strikeouts, and two of them are his. There's almost no one to compare him to, which is part of why the usual tools misread him."
                  ]
                },
                {
                  kicker: "on the bases",
                  src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/systems/simpson/12_on_the_bases.png",
                  alt: "Bars: first to third on a single 50% vs 37% expected; double plays 21% vs 31% expected; steal success 78% vs 72% break-even.",
                  title: "The parlay keeps paying once he's on.",
                  text: [
                    "He went first to third on half his chances against 37% expected and was never thrown out in 46 tries. He hit into a double play on 21% of his chances against 31% expected, and stole 90 bases in 116 tries, above the 72% break-even.",
                    "With a runner on, though, the defense turns the bet down. When it can't get him at first, it takes the sure out at another base, so his outs cost his team a little more than expected."
                  ]
                },
                {
                  kicker: "the runs",
                  src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/systems/simpson/08_runs_line_score.png",
                  alt: "Scoreboard of runs above expected: Simpson 2025 +5.1, Simpson 2026 +15.7, speed group average +3.1.",
                  title: "15.7 runs in 2026.",
                  text: [
                    "About 21 runs above expected over two seasons, 15.7 of them in 2026. That's roughly 1.5 wins by the usual 10-runs-per-win rule, and about five times the average speed-group season.",
                    "WAR already counts these runs, because it uses what actually happened. What misses them is the contact-quality view (exit velocity, xBA, xwOBA), which reads his results as luck. This study says most of it is speed."
                  ]
                },
                {
                  kicker: "the lineup",
                  src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/systems/simpson/10_lineup_card.png",
                  alt: "Lineup card heat map: Simpson's runs by lineup slot against righties, against lefties and in 2027; slots 3 and 4 marked as dead spots.",
                  title: "Lead him off. Keep him out of 3 and 4.",
                  text: [
                    "His edge lives with the bases empty, when the defense has no lead runner to take and has to win every leg against him. Leadoff hitters start 65% of their plate appearances that way, the most of any slot, and they bat the most, about 4.6 times a game.",
                    "Slots 3 and 4 come up with the bases empty the least (53% and 51%), so the parlay has the least room to work. Across all 144 real Rays lineups he started in 2026, they were his worst slots in every version I ran."
                  ]
                },
                {
                  kicker: "simpson vs díaz",
                  src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/systems/simpson/11_swap_test.png",
                  alt: "Bars: Simpson 1st and Díaz 2nd beats Díaz 1st by 2.7 runs per 162 games overall, and in every split.",
                  title: "Simpson leading off wins in every split.",
                  text: [
                    "In the Rays' usual lineup, Simpson 1st and Díaz 2nd beats Díaz 1st and Simpson 2nd by 2.7 runs per 162 games. It wins at home and on the road, against both hands, and in 81% of 200 resamples.",
                    "Both hitters gain from the swap. Simpson gets more bases-empty trips to the plate, and Díaz reaches base more often with runners on, so the two splits point the same way."
                  ]
                },
                {
                  kicker: "2027",
                  src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/systems/simpson/09_2027_range.png",
                  alt: "Range: 4.5 runs at the cautious floor, 9.3 at his two-season level and 14.1 at his 2026 level.",
                  title: "A floor, not a forecast.",
                  text: [
                    "Across the league, a grounder edge barely repeats from one year to the next (r = .16, against .95 for sprint speed). So my cautious estimate keeps about a third of his 2026 edge, worth about 4.5 runs a season.",
                    "I read that as a floor. His edge pointed the same way both seasons, built through 2026 and came with changes in his approach, which a method that pulls everyone back toward average can't see. At his two-season level it's about 9 runs, and at his 2026 level about 14. With a lockout looming over 2027, the test may take longer to settle."
                  ]
                },
                {
                  kicker: "the verdict",
                  statement: "Lead him off, every day, until he proves otherwise. He's a slap hitter slapping like no one else, and the data says the defense keeps losing the parlay.",
                  text: [
                    "That's my take from watching him and from the data. Against lefties the model slightly prefers him lower, but that split rests on 40 starts, and leading him off costs about a run a season, inside the model's margin of error.",
                    "Even at the cautious 2027 estimate, leadoff and 9th come out about even, and batting 9th costs him about 140 plate appearances a season. Keep him at the top and let the parlay run."
                  ]
                }
              ]
            },
            {
              id: "findings",
              label: "findings",
              type: "overview",
              blocks: [
                {
                  heading: "the question",
                  paragraphs: [
                    "Chandler Simpson almost never walks and rarely hits the ball hard, so contact-quality stats grade him as a weak hitter who got lucky. My question was whether that luck is really speed: whether a ground ball from the fastest player in baseball is worth more than the same ground ball from anyone else.",
                    "To answer it, I graded every ball in play against league balls hit the same way, with Simpson left out, then priced the difference in runs. Each of the 16 SQL modules asks one question, from \"does he beat out more grounders?\" to \"where should the Rays bat him?\""
                  ]
                },
                {
                  heading: "what didn't hold up",
                  bullets: [
                    "Carryover to the next hitter: hitters did better after his infield singles at first (+.133 wOBA), but the interval crossed zero, and over about 400 plate appearances with him on first the effect disappeared. Pitchers did throw the next hitter more fastballs, but it didn't turn into runs.",
                    "Bunting as a setup: his swinging grounders beat expectations by the same amount (about .08) whether or not he had bunted recently."
                  ]
                },
                {
                  heading: "limits",
                  bullets: [
                    "Two seasons, and most of the value comes from 2026. 2027 is the real test, and a lockout looms over it at the time of writing (December 2026).",
                    "The expected rates don't account for fielder quality or how far in the infield was playing.",
                    "The one-player samples are small (326 bases-empty grounders, 77 double-play chances, 68 extra-base chances), so the intervals are wide.",
                    "The lineup model uses the starting pitcher's hand for the whole game and doesn't model pinch hitters or other in-game changes."
                  ]
                }
              ]
            },
            {
              id: "lineup",
              label: "the lineup",
              type: "text",
              blocks: [
                {
                  heading: "where to bat him",
                  paragraphs: [
                    "The Rays lead off with Yandy Díaz, the modern choice: the best on-base hitter goes first. I built an exact model of a nine-inning game, steals included, and ran it on all 144 real lineups Simpson started in 2026, with each Ray's own results split by the starting pitcher's hand.",
                    "Against righties, leadoff was his best slot. In the usual lineup, Simpson 1st and Díaz 2nd beat Díaz 1st by 2.7 runs per 162 games, at home and on the road, against both hands, and in 81% of 200 resamples (90% range -2.0 to +7.1). Díaz gains too: he reaches base more often with runners on."
                  ],
                  image: { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/systems/simpson/10_lineup_card.png", alt: "Lineup card heat map of Simpson's runs by slot." }
                },
                {
                  heading: "why the middle of the order is a dead spot",
                  paragraphs: [
                    "This is the parlay applied to the lineup. His power is the havoc he causes on a ground ball with the bases empty, when the defense has no lead runner to take and has to win every leg against him. In 2026 his edge was worth +.030 runs per plate appearance with the bases empty and almost nothing with runners on.",
                    "Slots 3 and 4 come up with the bases empty the least of any slot (53% and 51%, against 65% leading off), so that's where his edge has the least room to work, and they were his worst slots in every version. Leadoff does the opposite: the most bases-empty turns and the most turns. Ninth works for the same reason on a smaller scale, with the top of the order behind him."
                  ]
                },
                {
                  heading: "the best order, by pitcher hand",
                  paragraphs: [
                    "Searching for the best order of the Rays' usual nine puts Simpson first against righties and over all games, about 6 runs a season better than the order they used, with Aranda and Díaz behind him. Against lefties the search leads off with Caminero and bats Simpson 7th.",
                    "If his edge shrinks to my cautious 2027 estimate, the swap gain falls to about a run and 9th, right in front of Aranda and Díaz, becomes his best slot. The search can miss the very best order, so I treat these as strong candidates rather than the final word."
                  ]
                },
                {
                  heading: "why lead off against lefties too",
                  paragraphs: [
                    "The model's preference for batting him lower against lefties comes from his split against left-handed pitching, which rests on 40 of his 144 starts. The parlay doesn't care who's pitching: a ground ball with the bases empty is the same three-leg bet against anyone.",
                    "I'd trust the parlay over the split and let him learn lefties by facing them at the top of the order. If the split is real, it will show, and finding out costs about a run a season, which is inside the model's margin of error."
                  ]
                },
                {
                  heading: "my verdict",
                  paragraphs: [
                    "Lead him off, every day, until he proves otherwise. That's my take from watching him and from the data. Even at the cautious 2027 estimate, leadoff and 9th come out about even, and 9th costs him about 140 plate appearances a season."
                  ]
                }
              ]
            },
            {
              id: "method",
              label: "method + code",
              type: "method",
              blocks: [
                {
                  heading: "the data",
                  paragraphs: [
                    "Every regular-season pitch from 2025 and 2026 from Baseball Savant (Statcast), pulled with pybaseball, plus steals and other game data from MLB's public stats API. It all loads into one SQLite database, and each module is a SQL file that builds its tables from the ones before it. Python handles the downloads, the statistics and the lineup model."
                  ]
                },
                {
                  heading: "how i measured it",
                  bullets: [
                    "A speed-blind expected rate: every ball in play is graded against the league average for balls hit the same way (exit velocity, launch angle, direction, and the base-out state where it matters), with Simpson left out. Statcast's own xBA already counts speed on some weak contact, so I built a rate that ignores it.",
                    "Control groups: the top 5% in sprint speed, elite-contact slow hitters (the Arraez type), slow runners who still steal (the Naylor type) and average runners.",
                    "Runs from run expectancy (RE24). Statcast's per-pitch run values scored a double play the same as a single out, so I priced every play from RE24 instead, where a double play costs about twice as much.",
                    "Checks on everything: 95% intervals, permutation tests against the speed group, his rank among all hitters, and a league-wide test that sprint speed predicts each result (r = .40 for grounders, .54 for double plays, .60 for extra bases).",
                    "Lineups: an exact Markov model of a nine-inning game, with steals, each runner's extra-base odds and double plays by speed, run on every real 2026 Rays lineup and split by pitcher hand, home and road."
                  ]
                },
                {
                  heading: "what i'd do next",
                  bullets: [
                    "Rerun everything on 2027 to see how much of the 2026 jump was skill, lockout permitting.",
                    "Add infield defense to the expected rates, so a ball to an elite shortstop is expected to be an out more often.",
                    "Test whether defenses play him shallower, using fielder starting positions, and whether that opens up line drives over the infield.",
                    "Test Luis Durango, the Yankees prospect and lefty slap hitter, once he has enough Triple-A ground balls in public Statcast data.",
                    "Make the lineup model more complete, with pinch hitters and the actual pitcher for each plate appearance."
                  ]
                }
              ],
              links: [
                { label: "source", href: "https://github.com/kritiquekapital/.oSimpson.sql" }
              ]
            }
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
          hook: "ideo.cam is a site I designed, coded, and host myself -- so when I wanted to understand how people actually interact with it, I built a SQL analytics stack too.",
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
            "Mobile is the best-engaging device on the site, ahead of desktop -- 70.9% of mobile visits took a real action.",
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

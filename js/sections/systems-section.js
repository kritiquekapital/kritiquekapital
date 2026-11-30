export const systemsSection = {
  title: "systems",
  kicker: "data, code, and tools built to understand how things work.",
  modules: [
    {
      type: "systems-project-grid",
      entries: [
        {
          id: "what-to-eat-app",
          variant: "featured",
          eyebrow: "1-hour vibe code · html / css / js",
          title: "What Do You Want To Eat?",
          image: null,
          hook: "A group decision app built in one hour for a computer management class. Add spots, pick what you're in the mood for, and a weighted slot machine settles the argument. One file, no internet, no frameworks.",
          writeupLink: {
            label: "open the app",
            href: "https://kritiquekapital.github.io/.oCamEats/"
          },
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
        {
          id: "music-library-pipeline",
          variant: "mini",
          eyebrow: "tool / music",
          title: "The ♪ Pipeline ♪",
          hook: "PowerShell + Python tooling I built for large DJ library maintence and usage.",
          expandBullets: [
            "I'd recommend tagging in serato or a program like mp3tag and then running the export and sort programs in the pipeline.",
            "Both ytdl + scdl integration.",
            "One-click Refresh + Move: rescans Serato crates, syncs colors/genres via TagLib-Sharp, moves files to match.",
            "Undo last move reverses everything from the last apply, no manual cleanup.",
            "Built-in duplicate finder (filename or Artist+Title) and a read-only library health check."
          ]
        },
        {
          id: "ideocam-pipeline",
          variant: "featured",
          eyebrow: "self-built · sql / data analytics",
          title: "ideo.cam Analytics SQL",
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

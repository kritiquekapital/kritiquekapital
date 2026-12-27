// Hairpin Circus: my scene analysis (Japanese New Wave, Kiyoshi Nishimura, 1972).
// One group for the film section's reel, kept in its own file so it can grow on its own.
// Stills and clips live on r2 under film/hairpin/ (small copies under thumbs/film/hairpin/).

const HAIRPIN_BASE = "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/film/hairpin";
// the stills from my scene analysis slides, one folder (small copies under thumbs/film/hairpin/deck/)
const HAIRPIN_DECK = `${HAIRPIN_BASE}/deck`;
const shot = (name, alt) => ({ src: `${HAIRPIN_DECK}/${name}.jpg`, alt });

export const hairpinCircus = {
    id: "hairpin-circus",
    label: "hairpin circus",
    project: true,
    eyebrow: "scene analysis",
    title: "the illusion of motive from the motion.",
    dek: "Hairpin Circus (ヘアピン・サーカス) debuted in Japanese theaters sometime in 1972 (exact date unknown), largely overlooked due to its niche genre status and lack of western distribution.",
    pieces: [
      {
        id: "opening-race",
        title: "The Opening Race",
        movement: "a taster",
        clip: {
          src: `${HAIRPIN_BASE}/clips/hairpin-prix.mp4`,
          poster: `${HAIRPIN_BASE}/posters/hairpin-poster-1.jpg`,
          alt: "The opening race of Hairpin Circus, two race cars, engines roaring"
        },
        thesis: "An overlooked showcase of how sound and engineering can tell a story.",
        body: [
          { text: [
            "A 15 second clip from the beginning, back before it all happens: two race cars racing, the camera shaking hard, and all you can hear is the engines roaring. It showcases the movie in one go."
          ] }
        ]
      },
      {
        id: "hairpin-film",
        title: "Hairpin Circus",
        director: "Kiyoshi Nishimura",
        country: "Japan",
        year: 1972,
        movement: "Japanese New Wave",
        line: "car sex",
        still: { src: `${HAIRPIN_BASE}/posters/hairpin-poster-1.jpg`, alt: "Hairpin Circus theatrical poster" },
        more: [
          { src: `${HAIRPIN_BASE}/posters/hairpin-poster-2.jpg`, alt: "Hairpin Circus theatrical poster, second design" },
          { src: `${HAIRPIN_BASE}/posters/hairpin-poster-3.jpg`, alt: "Hairpin Circus theatrical poster, third design" }
        ],
        thesis: "These racers do not chase escape from tradition or modernity; they chase something more elusive: the illusion of motive from the motion.",
        body: [
          { label: "synopsis", text: [
            "Shimao, a former racing champion, carries the weight of hollow victory: his triumph at the Macau Grand Prix overshadowed by the death of his only Japanese rival and friend, in the very same race. Since having retired to the pit he’s been shackled to a rigid domestic routine as a driving instructor in Tokyo, his glory days reduced to dusty trophies and memories. A stable life, a wife, a newborn, yet under the hood, something still stirs.",
            "It finds ignition when a gang of hedonistic joyriders, heirs to the rebellious spirit of the Japanese Sun Tribe, crosses his path. Led by a fearless young woman driving a car as sharp as her smirk, her Toyota 2000GT, a stunning relic of Japan’s automotive ambition and legacy, becomes both a taunt and a siren call. Shimao peers under the hood into the racing underworld where these inheritors relegate their expression to.",
            "Becoming a student of these desires, old tragedies appear in the rearview, culminating in the death of an innocent. Desperate to outpace his guilt, Shimao returns to the only language he has ever truly known. Dialogue fades into the backseat. Engines roar, rubber screeches, neon bleeds, battling a rival jazz score by Masaaki Kikuchi for pole position. Yet these racers do not chase escape from tradition or modernity; they chase something more elusive: the illusion of motive from the motion."
          ] },
          { label: "cultural context", text: [
            "Nishimura is a lesser known figure in the Japanese New Wave movement. His works often explored marginalized perspectives, drifters, rebels, and restless youth, without the exoticized tropes. Here he uses Hairpin Circus to tackle Japan’s postwar identity crisis, as the country, unbeknownst to itself, faces a looming oil crisis while struggling between tradition and modernity."
          ] }
        ]
      },
      {
        id: "the-drive",
        title: "The Drive",
        movement: "camera strapped to a car",
        clip: {
          src: `${HAIRPIN_BASE}/clips/drive.mp4`,
          alt: "Clip from Hairpin Circus: a group of cars speeding down the road at night, filmed from a camera strapped to a car"
        },
        body: [
          { text: [
            "A 30 second clip of a group of cars speeding down the road. The camera is strapped to a car, very shaky, very cool."
          ] }
        ]
      },
      {
        id: "two-lives",
        title: "Lives for Subversion",
        movement: "the conversation in the car",
        still: shot("car-collage", "My collage of the car conversation, with arrows from the pillow shots to tradition, culture and export"),
        more: [
          shot("car-01", "In the car at night: You trust your skills too much. Pull your seat forward a little."),
          shot("car-02", "She answers: I know. But this looks cooler."),
          shot("car-03", "Shimao: Driving is not about looking cool."),
          shot("car-04", "Pillow shot: graves at night, tradition and lost culture"),
          shot("car-05", "Pillow shot: rows of new cars, culture, conformity, cars"),
          shot("car-06", "Pillow shot: a ship lit up at the docks, exporting culture"),
          shot("car-07", "Shimao: Is this what you live for?"),
          shot("car-08", "She answers: Yes, it is."),
          shot("car-09", "She asks: But do you have something you live for?")
        ],
        thesis: "Pillow shots, interspersed, speaking both to Japan and to what their conversation is actually saying to each other.",
        body: [
          { text: [
            "The scenes I used are their conversation in the car. In the collage I trace, with arrows, how the pillow shots interspersed through it connect the conversation to the past, the cars, the export, all speaking both to Japan and to what their conversation is actually saying to each other."
          ] },
          { label: "the slide", text: [
            "Culture. Conformity. Cars. Lives for subversion.",
            "Tradition. Lost culture. Lives in service to that past.",
            "Exporting culture."
          ] }
        ]
      },
      {
        id: "breaking-point",
        title: "Shimao’s Breaking Point",
        movement: "the scene",
        clip: {
          src: `${HAIRPIN_BASE}/clips/cracked.mp4`,
          poster: `${HAIRPIN_DECK}/break-01.jpg`,
          alt: "Clip from Hairpin Circus: Shimao learns his student died in a crash the night before"
        },
        still: shot("break-01", "A coworker: Remember I taught pro baseball player Sawatari? He crashed his car last night."),
        more: [
          shot("break-02", "He is a professional baseball player, so he has good reflexes."),
          shot("break-03", "Shimao's face: It's the well-known T junction in Yokohama."),
          shot("break-04", "Flash of the crash, a car burning on the road"),
          shot("break-05", "Flash of his past: a wrecked race car, number 18"),
          shot("break-06", "Shimao at home, the teapot boiling over")
        ],
        thesis: "This scene is Shimao’s breaking point.",
        body: [
          { text: [
            "Shimao finds out about the death of a student from his own racing, just like his friend when he did race. A coworker reveals the student died in a car accident the night before, and it was Shimao’s fault. His mouth drops in a rapid zoom into an extreme close-up, and you can see his past trauma flash in his head.",
            "The crack in the window over his shoulder is a call back to his past. You can see the flashback even without it, and the over-the-shoulder extreme close-up shows the same feeling.",
            "The use of focus is beautiful and intentional, following his night out all the way to this breaking point. The cracked window and the teapot boiling over are both symbolic."
          ] }
        ]
      },
      {
        id: "peak-velocity",
        title: "Peak Velocity",
        movement: "the closing sequence",
        clip: {
          src: `${HAIRPIN_BASE}/clips/ending.mp4`,
          poster: `${HAIRPIN_DECK}/closing-01.jpg`,
          alt: "Clip from Hairpin Circus: the ending, the yellow Toyota 2000GT and the white car racing in the snow"
        },
        still: shot("closing-01", "The yellow Toyota 2000GT sliding across snow"),
        more: [
          shot("closing-02", "Shimao's eyes over the wheel"),
          shot("closing-03", "Her face in the 2000GT, smiling"),
          shot("closing-04", "Both cars in the snow"),
          shot("closing-05", "The two cars side by side in the snow"),
          shot("closing-06", "Red tinted road, headlights far off"),
          shot("closing-07", "Red tinted road, the 2000GT coming close"),
          shot("closing-08", "Red tinted haze, one light"),
          shot("closing-09", "Red tinted close pass of the white car"),
          shot("closing-10", "Red tinted, the 2000GT following"),
          shot("closing-11", "Night tunnel, headlights coming on"),
          shot("closing-12", "Night tunnel, lights streaking"),
          shot("closing-13", "The 2000GT tilted through the lights"),
          shot("closing-14", "Tunnel lights smeared by speed")
        ],
        thesis: "Pure motion, engineering, and engine roaring, telling more than a plot of dialogue ever could.",
        body: [
          { text: [
            "The whole closing psychedelic part of the film. The film reaches peak velocity, and both drivers ascend into bliss. Both are finding motives.",
            "It shows the feeling the movie revolves around: pure motion, engineering, and engine roaring, telling more than a plot of dialogue ever could."
          ] }
        ]
      }
    ],
    sources: {
      label: "sources",
      groups: [
        { items: [
          { text: "Japanese Nostalgic Car: Friday video, Hairpin Circus", href: "https://japanesenostalgiccar.com/friday-video-hairpin-circus/" },
          { text: "Midnight Eye: Hairpin Circus review", href: "http://www.midnighteye.com/reviews/hairpin-circus/" },
          { text: "Tokyo Cowboy: the Sun Tribe", href: "https://www.tokyocowboy.co/articles/sun-tribe/" },
          { text: "Movements in Film: Japanese New Wave films, 1956 to 1976", href: "https://www.movementsinfilm.com/blog/japanese-new-wave-films-1956-1976/" },
          { text: "Sketches of Cinema: Hairpin Circus (1972)", href: "https://sketchesofcinema.wordpress.com/2010/04/23/hairpin-circus-1972/" },
          { text: "Hagerty: Hairpin Circus is Japan’s first street racing movie", href: "https://www.hagerty.com/media/entertainment/hairpin-circus-is-japans-first-street-racing-movie-but-dont-expect-tokyo-drift/" },
          { text: "JMDB: Kiyoshi Nishimura", href: "http://www.jmdb.ne.jp/person/p0219560.htm" }
        ] }
      ]
    }
  };

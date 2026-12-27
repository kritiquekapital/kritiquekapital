// Film: Cam's own writing on cinema, one film per piece, each built around a still he chose.
// Text is his, from his World Cinema coursework, with small typo fixes only.
// Stills for the world cinema group live on r2 at film/world-cinema/ (small copies under thumbs/film/world-cinema/).

import { hairpinCircus } from "../data/hairpin-circus.js";

const THREE_NATIONS_BASE = "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/film/three-nations";
const WC = "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/film/world-cinema";
const STILLS = "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/film/stills";
const UKRAINE_BASE = "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/film/ukraine";
// the stills from my Ukraine deck, one folder (small copies under thumbs/film/ukraine/deck/)
const UKRAINE_DECK = `${UKRAINE_BASE}/deck`;
// small posters for the world cinema list, made by make-posters.py; one per film, named by slug
const FILM_POSTERS = "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/film/posters";

export const filmSection = {
  title: "film",
  kicker: "cinema, scene analysis, sound, motion, and visual argument",
  modules: [
    {
      type: "film-reel",
      groups: [
        {
          id: "three-nations",
          label: "three nations",
          eyebrow: "comparative work",
          title: "three nations. three stills. three cinemas.",
          dek: "A comparative framing exercise that uses three curated grabs to show how different national cinemas project different pressures, values, and historical tendencies.",
          pieces: [
            {
              id: "seven-samurai",
              title: "Seven Samurai",
              director: "Akira Kurosawa",
              country: "Japan",
              year: 1954,
              movement: "Japanese Post War",
              line: "squad up",
              still: { src: `${THREE_NATIONS_BASE}/seven-samurai.png`, alt: "Seven Samurai still by Akira Kurosawa" },
              thesis: "A cinema shaped by duty, loss, and the strain between purpose and historical obsolescence.",
              body: [
                { text: [
                  "Taken from the closing moments of Kurosawa’s masterpiece, as the remaining peasants return to their lands and livelihoods, the surviving samurai stand in silence facing the burial markers. A rising shot settles on this frame, showcasing the graves of the fallen samurai – swords serving as gravestones, ribbons as flags. The Japanese warriors now causeless, with only the remnants of their losses left to serve as reminders. This iconic shot captures the central themes of nearly all films from this great nation; the cost of duty, the clashing of tradition and modernity, and purpose. Kurosawa places the samurai – both living and dead – as relics of a past Japan, left with no identity, mirroring post-WWII anxieties."
                ] }
              ]
            },
            {
              id: "city-of-god",
              title: "City of God",
              director: "Fernando Meirelles & Kátia Lund",
              country: "Brazil",
              year: 2002,
              movement: "Brazilian Realism",
              line: "kids with guns",
              still: { src: `${THREE_NATIONS_BASE}/city-of-god.png`, alt: "City of God still by Fernando Meirelles and Kátia Lund" },
              thesis: "A cinema of social violence, survival, and the repeated abandonment of youth.",
              body: [
                { text: [
                  "This single frame wholly encapsulates the Brazilian peoples socio-economic struggles and political criticisms – and it’s cinema’s more contemporary revival. The first sequence to follow flashbacks of Li’l Dice’s tumultuous early life, now known as Li’l Zé and a kingpin of the favelas. The coloring – absolutely beautiful, sunkissed, its golden hour in the colorful slums of Rio de Janeiro. The subject – haunting, desanitizing, and tense. Zé forces a gun into the hands of a small child and tells him, “pick one”. The boy closes his eyes, waving between both children on the barrel end of his gun, closes his eyes, and repeats the cycle. Filled with contradictions: innocence and violence, youth and death, choice and coercion. The boy is not just the sight of a “malandro” – but of how a nation fails its youth, again and again."
                ] }
              ]
            },
            {
              id: "shadows-of-forgotten-ancestors",
              title: "Shadows of Forgotten Ancestors",
              director: "Sergei Parajanov",
              country: "Ukraine (Soviet era)",
              year: 1965,
              movement: "Soviet-Ukrainian Avant-Garde",
              line: "folklore on fire",
              still: { src: `${THREE_NATIONS_BASE}/shadows-of-forgotten-ancestors.png`, alt: "Shadows of Forgotten Ancestors still by Sergei Parajanov" },
              thesis: "A cinema of identity, land, ritual, and cultural persistence under historical pressure.",
              body: [
                { text: [
                  "This still covers not only the rich folk traditions and history of Ukrainian culture – but it’s soviet, and post soviet eras. The Hutsuls – extremely representative of later “kulaks” – have deep cultural and spiritual ties to the carpathian landscape. The protagonist, Ivan, wanders the barren landscape, seemingly entranced in his grief over the loss of his love through bitter blood feuds. This agrarian society has a long history of cycles of death and rebirth, just as their russian counterparts – or other parts. The fields for which the lifeblood of these people are ingrained, lie scorched, embers glowing red and orange. A shared identity of not only the Ukrainian peoples – but all the russian expanses have held."
                ] }
              ]
            }
          ]
        },

        {
          id: "world-cinema",
          label: "world cinema",
          eyebrow: "world cinema",
          posters: FILM_POSTERS,
          title: "take a trip.",
          dek: "The course in the order it felt right to watch, plus films I added and some from cinemas that get left out. The ones I wrote on open up in full.",
          timeline: true,
          // the full watch list, in my order; films I wrote on open up in full
          list: [
            { slug: "a-trip-to-the-moon-1902", title: "A Trip to the Moon", year: 1902, label: "The First Sci-Fi" },
            { slug: "the-cabinet-of-dr-caligari-1920", piece: "caligari" },
            { slug: "strike-1925", title: "Strike", year: 1925, label: "Soviet Montage", line: "class crashout",
              reading: [
                { label: "Eisenstein, Film Form", url: "https://archive.org/details/filmformessaysin00eise" }
              ] },
            { slug: "battleship-potemkin-1925", title: "Battleship Potemkin", year: 1925, label: "Soviet Montage", line: "revolution by editing",
              reading: [
                { label: "Eisenstein, Film Form", url: "https://archive.org/details/filmformessaysin00eise" }
              ] },
            { slug: "bed-and-sofa-1927", title: "Bed and Sofa", year: 1927, label: "LGTQommunist+" },
            { slug: "berlin-symphony-of-a-great-city-1927", title: "Berlin: Symphony of a Great City", year: 1927, label: "German City Symphony", line: "the city wakes up",
              reading: [
                { label: "Anton Kaes, Leaving Home: Film, Migration, and the Urban Experience, New German Critique", url: "https://psi416.cankaya.edu.tr/uploads/files/Kaes%2C%20Leaving%20Home--Film%2C%20Migration%20and%20the%20Urban%20Experience.pdf" }
              ] },
            { slug: "the-passion-of-joan-of-arc-1928", piece: "joan-of-arc" },
            { slug: "man-with-a-movie-camera-1929", piece: "man-with-a-movie-camera" },
            { slug: "melody-of-the-world-1929", title: "Melody of the World", year: 1929, label: "German City Symphony", line: "it’s loud",
              reading: [
                { label: "A Statement on the Sound-Film, in Eisenstein’s Film Form", url: "https://archive.org/details/filmformessaysin00eise" }
              ] },
            { slug: "m-1931", title: "M", year: 1931, label: "German Expressionism", line: "whistling evil",
              reading: [
                { label: "Fritz Lang, My Film M", url: "https://www.criterion.com/current/posts/1457-my-film-m-a-factual-report" }
              ] },
            { slug: "triumph-of-the-will-1935", piece: "triumph-of-the-will" },
            { slug: "the-rules-of-the-game-1939", piece: "rules-of-the-game" },
            { slug: "bicycle-thieves-1948", piece: "bicycle-thieves" },
            { slug: "tokyo-story-1953", piece: "tokyo-story" },
            { slug: "seven-samurai-1954", title: "Seven Samurai", year: 1954, label: "Japanese Post War", line: "squad up", see: { group: "three-nations", piece: "seven-samurai" } },
            { slug: "pather-panchali-1955", title: "Pather Panchali", year: 1955, label: "Indian Humanism", line: "childhood in the dust",
              reading: [
                { label: "Satyajit Ray, Our Films, Their Films", url: "https://www.librarything.com/work/598614" },
                { label: "Every Common Sight, Criterion", url: "https://www.criterion.com/current/posts/3798-the-apu-trilogy-every-common-sight" },
                { label: "Uma Das Gupta’s performance, Criterion", url: "https://www.criterion.com/current/posts/4535-constant-compass-uma-das-gupta-in-pather-panchali" }
              ] },
            { slug: "ballad-of-a-soldier-1959", title: "Ballad of a Soldier", year: 1959, label: "Soviet Post War", line: "war, briefly human",
              reading: [
                { label: "Julia Levin on the Thaw, Senses of Cinema", url: "https://www.sensesofcinema.com/2017/soviet-cinema/ballad-of-a-soldier/" },
                { label: "Ballad of a Soldier, Criterion", url: "https://www.criterion.com/current/posts/201-ballad-of-a-soldier" }
              ] },
            { slug: "breathless-1960", title: "Breathless", year: 1960, label: "French New Wave", line: "hot, dumb, and me",
              reading: [
                { label: "Jonathan Rosenbaum, Breathless as Film Criticism", url: "https://jonathanrosenbaum.net/2024/09/breathless-as-film-criticism/" }
              ] },
            { slug: "the-turning-wind-1962", title: "The Turning Wind", year: 1962, label: "Brazilian Cinema Novo", line: "labor by the sea",
              reading: [
                { label: "Glauber Rocha, The Aesthetics of Hunger", url: "https://internationaleonline.org/site/assets/files/73931/glauber-hunger.pdf" }
              ] },
            { slug: "8-half-1963", title: "8½", year: 1963, label: "Italian Metafilm", line: "one big crash out",
              reading: [
                { label: "Wheeler Winston Dixon, “A Fantastic, Enchanted Ballet”: Federico Fellini’s 8½, Senses of Cinema", url: "https://www.sensesofcinema.com/2017/cteq/8-%C2%BD-federico-fellini/" }
              ] },
            { slug: "i-am-cuba-1964", title: "I Am Cuba", year: 1964, label: "Soviet-Cuban Neorealism", line: "the og pulp fiction",
              reading: [
                { label: "George E. Turner, The Astonishing Images of I Am Cuba, American Cinematographer", url: "https://theasc.com/articles/flashback-soy-cuba" },
                { label: "Blake Scott, I Am Cuba, for Sale, Not Even Past", url: "https://notevenpast.org/i-am-cuba-sale/" },
                { label: "The Siberian Mammoth, a documentary on the making of it, Criterion Channel", url: "https://www.criterionchannel.com/i-am-cuba/videos/the-siberian-mammoth" },
                { label: "Fidel Castro, History Will Absolve Me", url: "https://www.marxists.org/history/cuba/archive/castro/1953/10/16.htm" },
                { label: "The Filmmakers Who Came In from the Cold, Criterion", url: "https://www.criterion.com/current/posts/8451-i-am-cuba-the-filmmakers-who-came-in-from-the-cold" }
              ] },
            { slug: "shadows-of-forgotten-ancestors-1965", title: "Shadows of Forgotten Ancestors", year: 1965, label: "Soviet-Ukrainian Avant-Garde", line: "folklore on fire", see: { group: "three-nations", piece: "shadows-of-forgotten-ancestors" },
              reading: [
                { label: "A national Ukrainian cinema, AV Club", url: "https://www.avclub.com/cult-of-criterion-shadows-of-forgotten-ancestors-sergei-parajanov-anti-soviet-ukrainian-cinema" }
              ] },
            { slug: "persona-1966", piece: "persona" },
            { slug: "the-battle-of-algiers-1966", title: "The Battle of Algiers", year: 1966, label: "Italian-Algerian-Argentinian Neorealism", line: "decolonize or die",
              reading: [
                { label: "Spencer Grayson, Unveiled Yet Obscured", url: "https://journals.library.columbia.edu/index.php/TMR/article/view/891" },
                { label: "Who dressed the urban bombers?, Oxford", url: "https://www.history.ox.ac.uk/articles/who-dressed-urban-bombers" }
              ] },
            { slug: "daisies-1966", title: "Daisies", year: 1966, label: "Czech New Wave", line: "girls gone dialectical",
              reading: [
                { label: "Feminism, Destruction and Joy in Daisies, EEFB", url: "https://eefb.org/retrospectives/feminism-destruction-and-joy-in-daisies/" },
                { label: "Giggling Generals; One and Two, Criterion", url: "https://www.criterion.com/current/posts/7979-daisies-giggling-generals-one-and-two" },
                { label: "Ester Krumbachová’s unsung legacy, Criterion", url: "https://www.criterion.com/current/posts/8090-the-velvet-and-the-worms-ester-krumbachova-s-unsung-legacy" }
              ] },
            { slug: "playtime-1967", title: "PlayTime", year: 1967, label: "French New Wave", line: "the stage is a world",
              reading: [
                { label: "Jonathan Rosenbaum, Tati’s Democracy", url: "https://jonathanrosenbaum.net/2025/04/tatis-democracy/" },
                { label: "Style of Comic Democracy, Senses of Cinema", url: "https://www.sensesofcinema.com/2017/1967/playtime/" }
              ] },
            { slug: "weekend-1967", piece: "weekend" },
            { slug: "memories-of-underdevelopment-1968", title: "Memories of Underdevelopment", year: 1968, label: "Cuban Modernism", line: "revolution, alienated",
              reading: [
                { label: "Julio García Espinosa, For an Imperfect Cinema", url: "https://www.ejumpcut.org/archive/onlinessays/JC20folder/ImperfectCinema.html" },
                { label: "Politics and subjectivity, Observations on Film Art", url: "https://www.davidbordwell.net/blog/2019/05/19/politics-and-subjectivity-memories-of-underdevelopment-on-the-criterion-channel/" },
                { label: "Neither for the Revolution nor Against It?, Photogénie", url: "https://photogenie.be/neither-for-the-revolution-nor-against-it-the-subtle-radicalism-of-memories-of-underdevelopment/" }
              ] },
            { slug: "hairpin-circus-1972", title: "Hairpin Circus", year: 1972, label: "Japanese New Wave", line: "car sex", see: { group: "hairpin-circus", piece: "hairpin-film" } },
            { slug: "touki-bouki-1973", title: "Touki Bouki", year: 1973, label: "Senegalese Modernism", line: "escape fantasy",
              reading: [
                { label: "N. Frank Ukadike, A Conversation with Djibril Diop Mambéty, Transition", url: "https://www.newsreel.org/articles/mambety.htm" },
                { label: "Postcolonial Re-imaginings, PopMatters", url: "https://www.popmatters.com/djibril-diop-mambty-touki-boukihayden-church-2648621797.html" },
                { label: "Word, Sound, and Power, Criterion", url: "https://www.criterion.com/current/posts/7309-touki-bouki-word-sound-and-power" },
                { label: "Mambéty and Modernity, Criterion", url: "https://www.criterion.com/current/posts/2988-touki-bouki-mambety-and-modernity" }
              ] },
            { slug: "xala-1975", title: "Xala", year: 1975, label: "African Postcolonialism", line: "dick don’t work, empire did",
              reading: [
                { label: "Ousmane Sembène: Interviews", url: "https://www.upress.state.ms.us/Books/O/Ousmane-Sembene" }
              ] },
            { slug: "here-and-elsewhere-1976", title: "Here and Elsewhere", year: 1976, label: "Soviet-French-Palestinian Neorealism", line: "images can lie",
              essay: { section: "writing", id: "people-are-people-essay", label: "read my essay" },
              reading: [
                { label: "Daney & de Baecque, Diagonal Thoughts", url: "https://www.diagonalthoughts.com/?p=1715" },
                { label: "The Backstory, Senses of Cinema", url: "https://www.sensesofcinema.com/2022/forms-that-think-jean-luc-godard/ici-et-ailleurs-the-backstory/" },
                { label: "Revolution and Cinema, Senses of Cinema", url: "https://www.sensesofcinema.com/2025/enduring-frames-cinema-solidarity-palestinian-resistance/the-impossible-temporality-of-revolution-and-cinema-in-jean-luc-godard-and-anne-marie-mievilles-ici-et-ailleurs-here-and-elsewhere-1976/" }
              ] },
            { slug: "moscow-does-not-believe-in-tears-1980", title: "Moscow Does Not Believe in Tears", year: 1980, label: "Soviet-Russian", line: "romcom with history",
              reading: [
                { label: "James von Geldern, Moscow Doesn’t Believe in Tears, Seventeen Moments in Soviet History", url: "https://soviethistory.msu.edu/1980/moscow-doesnt-believe-in-tears/" }
              ] },
            { slug: "sans-soleil-1983", title: "Sans Soleil", year: 1983, label: "Essay Film", line: "memory remix",
              reading: [
                { label: "Chris Marker, the full narration", url: "https://www.markertext.com/sans_soleil.htm" }
              ] },
            { slug: "come-and-see-1985", title: "Come and See", year: 1985, label: "Soviet Surreal/Hyper-Realism Anti-War", line: "there goes childhood",
              reading: [
                { label: "Ales Adamovich, Khatyn", url: "https://www.goodreads.com/book/show/19188130" },
                { label: "Ales Adamovich and literature out of fire, Criterion", url: "https://criterion.com/current/posts/7006-read-and-see-ales-adamovich-and-literature-out-of-fire" }
              ] },
            { slug: "close-up-1990", title: "Close-Up", year: 1990, label: "Iranian Meta-Realism", line: "pretending as truth",
              reading: [
                { label: "Hassan Farazmand, Bogus Makhmalbaf Arrested, Sorush", url: "https://sabzian.be/text/bogus-makhmalbaf-arrested" },
                { label: "A Close-Up Look at Close-Up, UW Cinematheque", url: "https://cinema.wisc.edu/2014/07/16/close-look-close/" },
                { label: "Prison and Escape, Criterion", url: "https://www.criterion.com/current/posts/1492-close-up-prison-and-escape" }
              ] },
            { slug: "sonatine-1993", title: "Sonatine", year: 1993, label: "Japanese Crime", line: "beach episode for killers",
              reading: [
                { label: "Kalling Heck, A Day at Kitano’s Beach: Sonatine Makes a Fresh Start, Senses of Cinema", url: "https://www.sensesofcinema.com/2019/feature-articles/a-day-at-kitanos-beach-sonatine-makes-a-fresh-start/" }
              ] },
            { slug: "burnt-by-the-sun-1994", title: "Burnt by the Sun", year: 1994, label: "Russian Historical Drama", line: "terror comes home",
              reading: [
                { label: "Andrea Grunert, Burnt by the Sun: From Screen to Stage, Jump Cut", url: "https://www.ejumpcut.org/archive/jc52.2010/GrunertBurntBySun/text.html" }
              ] },
            { slug: "chungking-express-1994", title: "Chungking Express", year: 1994, label: "Hong Kong New Wave", line: "urban yearning hours",
              reading: [
                { label: "Eriko Ong and David Christopher, Hong Kong in Transition, Jump Cut", url: "https://ejumpcut.org/currentissue/Ong-Christopher/index.html" },
                { label: "How Its Music Comments on the Handover, Cinema Escapist", url: "https://www.cinemaescapist.com/2018/02/music-chungking-express-hong-kong-handover/" },
                { label: "Electric Youth, Criterion", url: "https://www.criterion.com/current/posts/766-chungking-express-electric-youth" },
                { label: "A Cantopop Dream Girl’s First Film Reverie, Criterion", url: "https://www.criterion.com/current/posts/6640-a-cantopop-dream-girl-s-first-film-reverie" }
              ] },
            { slug: "three-kings-1999", title: "Three Kings", year: 1999, label: "American Gulf War Satire", line: "heist movie grows a conscience",
              reading: [
                { label: "John Carlos Rowe, Culture, US Imperialism, and Globalization, American Literary History", url: "https://muse.jhu.edu/article/173068/pdf" }
              ] },
            { slug: "zapatista-1999", title: "Zapatista", year: 1999, label: "American Documentary", line: "all my homies hate nafta",
              reading: [
                { label: "Subcomandante Marcos and the EZLN, Shadows of Tender Fury", url: "https://monthlyreview.org/books/pb9185" }
              ] },
            { slug: "amores-perros-2000", title: "Amores Perros", year: 2000, label: "Mexican", line: "pulp fiction but bleeding",
              reading: [
                { label: "Violent excess and vague liberalism, WSWS", url: "https://www.wsws.org/en/articles/2001/07/amor-j11.html" },
                { label: "The Dogs That Heralded the Millennium, Criterion", url: "https://www.criterion.com/current/posts/7226-amores-perros-the-dogs-that-heralded-the-millennium" },
                { label: "Iñárritu on his note cards, Criterion", url: "https://www.criterion.com/current/posts/7598-making-a-scene-reflections-on-my-note-card-method" }
              ] },
            { slug: "yi-yi-2000", title: "Yi Yi", year: 2000, label: "Taiwanese Modernism", line: "LIFE",
              reading: [
                { label: "Leo Chanjen Chen, The Frustrated Architect: The Cinema of Edward Yang, New Left Review", url: "https://newleftreview.org/issues/ii11/articles/leo-chanjen-chen-the-frustrated-architect-the-cinema-of-edward-yang" },
                { label: "Yi Yi, or Y2K, Little White Lies", url: "https://lwlies.com/articles/yi-yi-edward-yang-millennium/" },
                { label: "Time and Space, Criterion", url: "https://www.criterion.com/current/posts/429-yi-yi-time-and-space" },
                { label: "Yi Yi Around the World, Criterion", url: "https://www.criterion.com/current/posts/7405-yi-yi-around-the-world" }
              ] },
            { slug: "in-the-mood-for-love-2000", title: "In the Mood for Love", year: 2000, label: "Hong Kong Modernism", line: "skill issue",
              reading: [
                { label: "Liu Yichang, Intersection", url: "https://digital.lib.hkbu.edu.hk/hkkh/routes/detail/ids/DOL-000260" }
              ] },
            { slug: "city-of-god-2002", title: "City of God", year: 2002, label: "Brazilian Realism", line: "kids with guns", see: { group: "three-nations", piece: "city-of-god" },
              reading: [
                { label: "Paulo Lins, City of God", url: "https://groveatlantic.com/book/city-of-god/" }
              ] },
            { slug: "moolaade-2004", title: "Moolaadé", year: 2004, label: "African Postcolonialism", line: "no means barricade",
              reading: [
                { label: "Ousmane Sembène: Interviews", url: "https://www.upress.state.ms.us/Books/O/Ousmane-Sembene" }
              ] },
            { slug: "gomorrah-2008", piece: "gomorrah" },
            { slug: "women-without-men-2009", title: "Women Without Men", year: 2009, label: "Iranian Surrealism", line: "nails",
              reading: [
                { label: "Shahrnush Parsipur, Women Without Men", url: "https://feministpress.org/books-n-z/women-without-men" },
                { label: "Neshat interviews Parsipur, ArtReview", url: "https://artreview.com/the-interview-shirin-neshat-shahrnush-parsipur/" }
              ] },
            { slug: "logistics-2011", title: "Logistics", year: 2011, label: "Swedish Postmodernism", line: "watch it, i dare you",
              reading: [
                { label: "Marc Levinson, The Box", url: "https://press.princeton.edu/books/paperback/9780691170817/the-box" }
              ] },
            { slug: "a-separation-2011", title: "A Separation", year: 2011, label: "Iranian Moral Drama", line: "everyone’s right, everyone’s fucked",
              reading: [
                { label: "Michael Sicinski, A Separation, Cinema Scope", url: "https://cinema-scope.com/currency/currency-a-separation-asghar-farhadi-iran/" }
              ] },
            { slug: "leviathan-2014", title: "Leviathan", year: 2014, label: "Russian Crime-Drama", line: "state vs. man",
              reading: [
                { label: "Sean Griffin, The Dark Double: Russian Orthodoxy in Andrei Zviagintsev’s Leviathan, Slavic Review", url: "https://www.cambridge.org/core/product/A095AE0897DEB1F8B43BBC7262F6D6F1/core-reader" }
              ] },
            { slug: "the-wailing-2016", title: "The Wailing", year: 2016, label: "Korean Horror", line: "you ain’t ready",
              reading: [
                { label: "Pierce Conran, Interview with Na Hong-jin, ScreenAnarchy", url: "https://screenanarchy.com/2016/06/interview-the-wailings-na-hong-jin-questions-for-a-mastermind-of-evil.html" }
              ] },
            { slug: "state-funeral-2019", title: "State Funeral", year: 2019, label: "Death of Stalin", line: "funeralcore", see: { group: "ukraine", piece: "war-trauma-satire" } },
            { slug: "israelism-2023", title: "Israelism", year: 2023, label: "American-Israeli", line: "unlearning zionism",
              reading: [
                { label: "Ryan Grim, The Jewish Community Rupture Over Israel–Palestine, The Intercept", url: "https://theintercept.com/2024/01/19/deconstructed-israelism-jewish-documentary-film/" }
              ] },
            { slug: "no-other-land-2024", title: "No Other Land", year: 2024, label: "Palestinian-Israeli", line: "🇵🇸",
              reading: [
                { label: "Interview with Adra and Abraham, Documentary", url: "https://documentary.org/node/40577" },
                { label: "“No Other Land” for Whom?, MUBI Notebook", url: "https://mubi.com/en/notebook/posts/no-other-land-for-whom" }
              ] },
            { slug: "louis-theroux-the-settlers-2025", title: "Louis Theroux: The Settlers", year: 2025, label: "British Documentary", essay: { section: "writing", id: "people-are-people-essay", label: "read my essay" } },   // label is a placeholder, and a line is yours to add
            { slug: "favela-government-2025", title: "Favela Government", year: 2025, label: "British Documentary",
              reading: [
                { label: "Watch it, Away Days, YouTube", url: "https://www.youtube.com/watch?v=M7kVBXlEax4" }
              ] },
            { slug: "you-can-see-everything-2026", title: "You Can See Everything", year: 2026, label: "American Documentary" },
          ],
          pieces: [
            {
              id: "caligari",
              title: "The Cabinet of Dr. Caligari",
              short: "Caligari",
              director: "Robert Wiene",
              country: "Germany",
              year: 1920,
              movement: "German Expressionism",
              line: "painted psychosis",
              still: { src: `${STILLS}/dr-caligari-2.jpg`, alt: "Jane peers toward Dr. Caligari at his tent in The Cabinet of Dr. Caligari" },
              more: [{ src: `${STILLS}/dr-caligari-1.jpg`, alt: "Jane shakes hands with a man in a cape under a crooked street lamp in The Cabinet of Dr. Caligari" }],
              thesis: "All elements combine to create a feeling of unease, uncertainty, and madness.",
              reading: [
                { label: "Siegfried Kracauer, From Caligari to Hitler", url: "https://press.princeton.edu/isbn/9780691191348" },
                { label: "Kracauer’s Caligari chapter, Partisan Review, 1947", url: "https://www.bu.edu/partisanreview/books/PR1947V14N2/HTML/files/assets/basic-html/page48.html" }
              ],
              body: [
                { label: "the still", text: [
                  "Truthfully, picking a favorite frame from this film was challenging. The entire film is a playground visually, the hand-painted, winding, and twisting houses are oft repeated stylistically throughout the film. Every piece of the stage resembles a bizarre representation of German Expressionism of the time which today could be said to give way to all of Tim Burton’s mountain of work.",
                  "The frame holds most of Jane, peering towards Caligari into the tent, and Dr. Caligari, hunched, enticing her towards him. Behind the doctor stands an icon of the somnambulist, with the appearance of being cast as a shadow of the creepy Dr. Caligari. All elements combine to create a feeling of unease, uncertainty, and madness; a feeling of not entirely having belief in anything being presented to you, even if you can’t quite place why."
                ] }
              ]
            },
            {
              id: "joan-of-arc",
              title: "The Passion of Joan of Arc",
              short: "Joan of Arc",
              director: "Carl Theodor Dreyer",
              country: "France",
              year: 1928,
              movement: "French Avant-Garde",
              line: "suffering, sanctified",
              still: { src: `${STILLS}/jean-shave.png`, alt: "Joan's head is shaved in a close-up from The Passion of Joan of Arc" },
              more: [{ src: `${STILLS}/jean-priest.jpg`, alt: "Joan looks up as a priest leans over her in The Passion of Joan of Arc" }],
              thesis: "You are presented with many different faces of anger and disgust throughout the film but you are only presented with one face of despair; Joan’s.",
              reading: [
                { label: "Paul Schrader, Transcendental Style in Film", url: "https://www.ucpress.edu/books/transcendental-style-in-film/paper" }
              ],
              body: [
                { label: "close-ups", text: [
                  "The use of close-ups conveys more than enough information than a full frame shot of say the court would do. The focus on solely Joan’s face doesn’t let the rest of the scene distract from what she is feeling, in comparison to the case of Dr. Caligari the set does not detract from the film but it does distract. Being left alone with solely Joan’s facial expressions allows the viewer to be more intimate and feel with her rather than say for her. This intimacy created by these shots fully throws the viewer into the emotional state of every character presented. Rather than viewing from the perspective of a full shot and feeling like one is on the jury.",
                  "The focus on facial expressions during something such as a trial allows the viewer to empathize deeply with the person being put into question. Rather than the all too familiar device of a jury being convinced of a certain side and attempting to snuff out which way they are leaning. In this case, the overwhelming majority leaned one way, which would not make for a very compelling telling of the trial. This unusual take on the process she is being put through no longer makes the story feel like a trial, but a long drawn-out sentencing and execution. You are presented with many different faces of anger and disgust throughout the film but you are only presented with one face of despair; Joan’s."
                ] },
                { label: "stylistic choices", text: [
                  "The constant use of close-up shots strips away the rest of the fat from the film. The emotion is put to the forefront, with nothing at all occupying the background, as it is unnecessary. This is combined with the almost barren sets, whether it be the entirely white torture room or the lack of any intricate designs bearing any of the walls. The frame of the skull and the cross only has 3 major elements occupying it, the skull, the cross, and the bed of dirt. This simple shot still conveys a wide message, the cross adorning the tower of the church doubles as a gravestone from this point of view. Foreshadowing Joan’s holy death, no scene in the film ever contains more than this at once.",
                  "Riots over Joan’s persecution speak to the calamity and feelings of rage and chaos that engulf the followers of Joan who see her as martyr. The creative choices made in the film mirror her supposed trial, a lack of detail. This is an intentional choice by Dreyer speaking to the senselessness of her persecution and a very similar theme is explored, although in a very different way, in The Cabinet of Dr. Caligari. The authority being asserted seems senseless, to Joan she is being tested by her faith by a senseless authority who questions her sanity, though based on faith."
                ] },
                { label: "the still", text: [
                  "This still encapsulates Joan’s struggle, all through an extremely oddly framed close-up where she is barely a third of the frame. The saying “eyes tell all” is very fitting as one feels every emotion Joan is feeling at this moment; the defeat, the helplessness, the true sadness. The tears run down her face as her hair is forcefully shaved off her head, symbolic of her beliefs, which she is being forced to do all the same."
                ] }
              ]
            },
            {
              id: "man-with-a-movie-camera",
              title: "Man with a Movie Camera",
              short: "Movie Camera",
              director: "Dziga Vertov",
              country: "Soviet Union",
              year: 1929,
              movement: "Soviet City Symphony",
              line: "kino-eye moment",
              still: { src: `${STILLS}/movie-camera.jpg`, alt: "A movie camera on its tripod stands on its own beside a wall in Man with a Movie Camera" },
              thesis: "The true main character is faceless or better put, the faces of millions.",
              reading: [
                { label: "Dziga Vertov, Kinoks: A Revolution", url: "https://publish.iupress.indiana.edu/read/film-makers-on-film-making/section/c57519e7-43ba-4c87-bb49-ccb3c3caa7a3" },
                { label: "From the notebooks of Dziga Vertov, Artforum", url: "https://www.artforum.com/features/from-the-notebooks-of-dziga-vertov-213181/" }
              ],
              body: [
                { label: "the city symphony", text: [
                  "City Symphony films could be considered a precursor to the modern documentary. These types of films, largely spawning in the 20s and 30s, captured fairly infantile sprawling cityscapes and the everyday machinations that made up those machines. Films such as “Berlin: Symphony of a Great City” by Walter Ruttmann showcase all the flavors of the German cityscape & life during these times whether it be school children playing in a park or pedestrians navigating the street, weaving between the new motor vehicles polluting the streetways. A certain sequence in Berlin begins with a policeman directing traffic, followed by a horse buggy, shortly followed by an automobile, quickly cutting to a fleet of buses, then a street tram before lastly a seemingly endless horde of cars begin populating the frames around the tram. This rhythmic flow of scenes and ideas is employed intentionally, showcasing the development of transportation in these cities and how each means overtook each other.",
                  "The collections of shots populating these films were often chosen very deliberately like the previously mentioned but sometimes they seemed unrelated at first glance, juxtaposed next to another seemingly unrelated frame. One of Ruttmann’s later works “Melody of the World” showcases this tactic in exemplary fashion, this time in an age of sound. The film features scenes of a train, spurting steam, and chugging down the railway before a hard cut to a foreign man banging on a drum, perfectly on beat to the chugging of the train cars. Immediately following this juxtaposition follows a chorus of various bells found in the cityscape ringing in synchronicity. Most first-age City Symphonies would be accompanied by an orchestral piece but with sound available to filmmakers by this time Ruttmann allows the city itself to provide the orchestral service. This arrangement ends with a woman almost being run over by an automobile, the car’s bell ringing as it barrels towards her, ending with a cut to a church and its bell continuing with the melody but denoting a very different meaning. One of the dangers is indicated by the first bell, the second of the peace and worldliness of the mass making its service known."
                ] },
                { label: "what kind of documentary", text: [
                  "This primarily fits into three forms of documentary in my humble opinion. Firstly the film fits largely into the observational documentary category. A complete lack of set plot or main characters (although Dziga takes the form of one himself but we will cover that later) allows the story of the soviet culture to flourish and take center stage. In more current terms the “Day in the Life” style of sequencing allows the viewer to sit back and take in the everyday routines of soviet society like many other City Symphonies do.",
                  "This culmination of montage is poetic to a degree, allowing the poem to be the culmination of the interworking parts of the great soviet machine. Many non-barebone observational shots are employed such as a palace being a kaleidoscope and rotated into a mirror of itself. The sequence, while being day to night, is not entirely in perfect order either. Many times Dziga jumps into a sort of categorization of soviet life whether it be work, leisure, travel, or the arts. Many times he intersperses these sequences with scenes of travel and extremely inventive shots for their time where a giant Dziga sets up on the roof of a building for a shot. This leads to the last category that the film wholly fits into but is playing around with and embodies what the Soviets made of their cinema. At times the film becomes a reflexive one, showing the cameraman himself, even at times the camera becoming sentient and up and walking away."
                ] },
                { label: "propaganda by montage", text: [
                  "“Man with a Movie Camera” is deeply filled with political messaging as tame as they might be. Following Russia’s Great Reforms and Industrialization came a revolution creating what became known as the Soviet Union. Russia for most of its history lagged behind most developed countries in terms of industry, with such an expanse of territory and a lack of unification in the many portions of Russia for much of its history. The film makes a point to showcase the blossoming industry and unification of Russian labor in this film with shots of various machines functioning or the mass transport options now filling Russia, a factor that made the advancement of Russian society so difficult before this period.",
                  "Old Russia was signified by tsarist monarchies and agriculture, the modernization was put to the forefront of this exposure of the new soviet society. A central point of the soviet order was collectivization, something Russian society lacked for much of its history. The lack of a central main character is intentional as the true main character is faceless or better put, the faces of millions. Every character throughout the film is nameless, no more important than another, a key element of Soviet society. Every cog in the machine is just as important as another as without one the machine stops functioning. This is diametrically opposed to the old regimes of Russia which were single-willed and built on tradition, the avant-garde nature which was new and built on breaking all norms of the time, speaks to the revolutionary times Russia was going through. Cuts between workers working on machines and them smiling and talking to a coworker highlight the disdain the soviet culture held for the non-worker class, showing the fulfillment the work provides to the citizen, based on Marxist-Leninist Thought."
                ] },
                { label: "the still", text: [
                  "This still encapsulates the montage of the camera becoming sentient, or in a dialectical approach, the Kino-Eye. This is a double meaning though, as while the camera is providing the “true vision” of the workers of the soviet union, this scene also showcases how said Dziga himself constructs vision, and as with it, every other scene in the film. The camera being sentient itself isn’t so sentient when examined further as every movement is captured frame by frame by the crew resetting and replacing the camera. The words on the box near the camera from what can be made out translate to “continuation of adjusting”, a very fitting motto that encapsulates not only this scene but the entire film and school of thought.",
                  "All of this reinforces the idea that film was a revolutionary tool to be employed as realized by soviet films and in a much more sinister fashion by the Third Reich’s film administration led by Goebbels. These films shaped what their citizens felt and built their identities on, hoping to instill a sense of uniform thought in their respective societies."
                ] }
              ]
            },
            {
              id: "triumph-of-the-will",
              noPoster: true,               // its poster is Nazi imagery too, so the plain title card stays
              title: "Triumph of the Will",
              director: "Leni Riefenstahl",
              country: "Germany",
              year: 1935,
              movement: "German (Nazi) Propaganda",
              line: "power as aesthetics",
              still: null,
              thesis: "It is asserted that the people have demanded, this is the will of the people, and the will of the people will triumph.",
              reading: [
                { label: "Susan Sontag, Fascinating Fascism", url: "https://www.nybooks.com/articles/1975/02/06/fascinating-fascism/" }
              ],
              body: [
                { label: "how it works as propaganda", text: [
                  "A deeply important tactic of “Triumph of the Will” is the invocation of a deep history behind the Nazi party. Combinations of Germanic folk traditions such as Bavarian garb and art with the party's messaging created a sense of belonging to the ideology of Germans. Tying the traditions of Germanic peoples to the party induces the population to feel at home with the party, to feel like this is the continuation of all the ideals and history of their lineages. To belong is to be desirable and being undesirable was deadly at this time, but to be one with the Nazi party and Hitler was to be German.",
                  "To be one with the Nazi party required a sort of uniform thought and look. This is displayed throughout the film, perfectly exemplified by the massive and rigid rows of soldiers at the war memorial, suggesting a congregation of worshipers sitting in their pews. Tomasulo’s article compares this scene to pagan ritualism and draws comparisons to the founding of a church similar to Christianity. Religion often requires obedience to the church's laws and a uniformity that if broken results in being outcast from the group. As Tomasulo recounts, a military officer proclaims, “We comrades know only to obey.” designate all in attendance as followers of the mythical figure being built up, Hitler, in the image of the Germanic mythos.",
                  "Lastly, a line in Hitler’s speech at the evening rally truly conveys an overarching strategy of fascist media; “The State does not order us [to attend]! We order the State! We created the state!”. The proclamation that we, the Germanic people, have ordered and created the Nazi state. The manufacturing of consent for the people bypasses any claim of a rogue state or unjust rule. It is asserted that the people have demanded, this is the will of the people, and the will of the people will triumph."
                ] },
                { label: "the frame I left out", text: [
                  "Triumph of the Will is a pure display of German power and might. The still I had in mind conveys the depths to which nazi ideology reached during this period. The party's constituents fill the streets, leaving not a single piece of street visible to the eye. Some members even hang from windows or near street level to view the parade. Nazi paraphernalia adorns every single conceivable crevice and flagstaff. It seems as if every single participant has their own flag, waving their own support for the ideology. The angle of the still shooting down a long view of the street gives an eternal feel to the street and the Nazis adorning it.",
                  "I chose a frame that did not include the leader or high-ranking officials because while they were central to the party and this film's messaging, the grander message being conveyed is the masses becoming so enamored with the idea being pitched about their future. A wholly encapsulating ideology revering the rebirth of a nation, waiting with great anticipation on the sermons of the almost biblical figure that would lead them. I’d compare this scene to giving the same feeling as seeing the Pope peer over his balcony into a sea of believers, ready to accept the will of the church they all hold so dearly."
                ] }
              ]
            },
            {
              id: "rules-of-the-game",
              title: "The Rules of the Game",
              short: "Rules of the Game",
              director: "Jean Renoir",
              country: "France",
              year: 1939,
              movement: "French Humanism",
              line: "everyone is rotten (elegantly)",
              still: { src: `${STILLS}/rules-mirror.jpg`, alt: "Lisette the maid stands over Christine at her dressing table, reflected in the mirror, in The Rules of the Game" },
              more: [
                { src: `${STILLS}/rules-field.jpg`, alt: "The poacher and the marquis talk closely in a field as the gamekeepers walk off in The Rules of the Game" },
                { src: `${STILLS}/rules-kitchen.jpg`, alt: "Two cooks at work over steaming pots in the chateau kitchen in The Rules of the Game" },
                { src: `${STILLS}/rules-hunt.jpg`, alt: "Two women wait behind a blind with a shotgun during the hunt in The Rules of the Game" },
                { src: `${STILLS}/rules-party.jpg`, alt: "Servants and guests in evening dress tangle together in the salon in The Rules of the Game" },
                { src: `${STILLS}/rules-terrace.jpg`, alt: "Christine and Octave outside in the dark in The Rules of the Game" }
              ],
              thesis: "Everyone has their motives and when examined, it does not matter the class, they ultimately look identical and just as frivolous as others.",
              reading: [
                { label: "André Bazin, Jean Renoir", url: "https://www.dacapopress.com/titles/andre-bazin/jean-renoir/9780306804656/" }
              ],
              body: [
                { label: "the ruling and working classes", text: [
                  "Renoir does not use this film as an opportunity to smear the bourgeois and glaze the proletariat. Instead, while he makes the distinction between who is part of which class clear, their actions are nearly identical. Scenes such as the ghouls dancing, while the guests enjoy a dinner party, show the sort of directionless death march the French people were partaking in as a whole. All masquerading as grander characters than they truly were, wrapping around immoral and brutal individuals. The common folk masquerade during their stay or work mirroring the grand follies the elites have the leisure to partake in their daily lives, secret affairs, or brutal killing in the name of fun.",
                  "The elites barely pay attention to the encroaching problems these individual desires will bring as they are all too occupied by their own, such as the commoners. In a societal sense, this leads to the needs of the workers being neglected and without the privileges the rulers enjoy, leads to death and poverty. In the face of an aggressive regime focused on reshaping the world in their image, this would later lead to the near death of France as it was known. Every participant too distracted by their own needs leads to the bigger issue encroaching on both classes to be ignored. This is not a message of the meaningless, on the contrary, the subjects are the ones pursuing meaningless goals. Renoir asserts with this work that everyone has their motives and when examined, it does not matter the class, they ultimately look identical and just as frivolous as others."
                ] },
                { label: "the war to come", text: [
                  "Everything in The Rules of the Game mirrors not only the impending war in Europe but also all wars that have taken place before it. The film crafts a world similar to French society at the time and not too far off from today's; but not exactly heroes, villains, and an obstacle to overcome. Every character from the commoners such as the gamekeeper or the poacher to the bourgeois in the aviator and the rich estate owner frill over immoral desires and exhibit fatal character flaws. In the midst of this gathering, every player of the game takes the time to corner in some hideaway to scheme & cheat in long-encompassing scenes capturing a grander scene but minute players partaking in their frivolous desires.",
                  "When the players finally take the time to participate in the game this segment of the film is designed in a wholly differentiated fashion from the rest of the film every cut is rapid, barely leaving the viewer time to absorb the killing that just occurred. Similar to warfare in all times the upper classes and even those common folk who aren’t the ones being slaughtered dilly dally over insignificant qualms and desires while insurmountable death consumes those who are not so privileged regardless of monetary or class privilege. The elites only take notice when death is no longer that of a lowly animal, a designated target of the game, but a participant. Even then their reactions are tame, barely amounting to the reaction required when any deaths happen, never mind one of the privileged.",
                  "Mirroring the Nazis’ targeting of ethnicities, disabilities or orientations the game of war does not care for class but the second world war emphatically did not. It did not matter that Renoir himself was a filmmaker, a work that required a fair amount of capital, he too felt this when the film premiered (the reactions were almost entirely the one warned in the work itself) and later when the Nazis occupied his country and banned the work in its entirety. No character in the film and the world at the time took the warning signs seriously, instead using them to act out their frivolous desires, in both cases showing the death and destruction that follow."
                ] }
              ]
            },
            {
              id: "bicycle-thieves",
              title: "Bicycle Thieves",
              director: "Vittorio De Sica",
              country: "Italy",
              year: 1948,
              movement: "Italian Neorealism",
              line: "one bad day",
              still: { src: `${STILLS}/bicycle-bike.jpg`, alt: "Antonio paces an empty street near an unattended bicycle in Bicycle Thieves" },
              more: [
                { src: `${STILLS}/bicycle-pawnshop.jpg`, alt: "Maria and Antonio at the pawnshop window, her hand on the money, in Bicycle Thieves" },
                { src: `${STILLS}/bicycle-poster.jpg`, alt: "Antonio smooths a movie poster onto a wall in Bicycle Thieves" },
                { src: `${STILLS}/bicycle-crowd.jpg`, alt: "Men crowd around Antonio in the street in Bicycle Thieves" },
                { src: `${STILLS}/bicycle-curb.jpg`, alt: "Bruno looks up at his father as they sit on the curb in Bicycle Thieves" }
              ],
              thesis: "Where a fascist film shows the culmination of a nation's work in a great monument, the neo-realistic one makes a monument of the culmination of a nation's failings.",
              reading: [
                { label: "André Bazin, “Bicycle Thief,” in What Is Cinema? Volume II", url: "https://www.ucpress.edu/books/what-is-cinema-volume-ii/paper" }
              ],
              body: [
                { label: "against fascist cinema", text: [
                  "Fascist cinema is a monument of the best a nation has to offer, showcasing all its greatest achievements. It is enforcing the image of whatever the state proclaims being a good citizen entails and what those great citizens have built and how they act. This is put quite sufficiently in a paper by Brent Piepergerdes where it is stated, “Although films bearing the imprint of stracittà and strapaese presented idealized and ultimately unrealistic versions of the complexities of the Italian working classes, their existence definitely expanded the formal cinematic boundaries for addressing contemporary social issues.” (Piepergerdes, 236). Italian Neorealism challenged this new boundary, offering the raw underbelly, showcasing the true living conditions and realities that the citizens that are being preached to endure in their everyday life. Rather than the enticing cityscapes shown in city symphonies, the symphony being played here is a live and uncut one.",
                  "The film “Bicycle Thieves” showcases a struggling family, having to pawn off their personal belongings just to afford to eat that week, unable to find consistent work to avoid having to repeat the self-emaciation. This was not an uncommon occurrence in the Italian countryside, city centers or even other nations. Neorealist films choose to put these real people at the center of their stories, opting out of the portrayal of what they should aspire to be but rather a portrayal of the very conditions they face on a daily basis. Where a fascist film shows the culmination of a nation's work in a great monument, the neo-realistic one makes a monument of the culmination of a nation's failings, rejecting the grandiose narratives presented by nationalistic regimes.",
                  "When Antonio finally catches sight of his suspected bicycle thief, the ensuing mass of commoners question his claim, making an appeal to authority; “Bring it to the police” they say. The authority does not help Antonio; they do not bring this story to a place of Italian ideals but a rather unjust one. Antonio ends up committing the very same crime that was committed unto him showing the cycle of crime that occurs in these failing communities not out of recreation but of necessity."
                ] }
              ]
            },
            {
              id: "tokyo-story",
              title: "Tokyo Story",
              director: "Yasujirō Ozu",
              country: "Japan",
              year: 1953,
              movement: "Japanese Neorealism",
              line: "your parents will die",
              still: { src: `${STILLS}/tokyo-funeral.jpg`, alt: "The family kneels in a row at the funeral, one woman set apart by a post, in Tokyo Story" },
              more: [
                { src: `${STILLS}/tokyo-harbor.jpg`, alt: "A ferry crosses the harbor beyond the tiled rooftops of Onomichi in Tokyo Story" },
                { src: `${STILLS}/tokyo-window.jpg`, alt: "Clouds, sea and a dark cliff framed by the open paper screens of a window in Tokyo Story" },
                { src: `${STILLS}/tokyo-inn.jpg`, alt: "The old couple seen from behind through a doorway at the inn, their slippers outside, in Tokyo Story" },
                { src: `${STILLS}/tokyo-story-room.jpg`, alt: "An empty room with a low table, cups and a teapot in Tokyo Story" },
                { src: `${STILLS}/tokyo-lanterns.jpg`, alt: "Stone lanterns under a pine branch with the hills behind in Tokyo Story" },
                { src: `${STILLS}/tokyo-graves.jpg`, alt: "Rows of gravestones climbing a hill in Tokyo Story" }
              ],
              thesis: "The very passage of time throughout the film, life and these pillow shots are the story.",
              reading: [
                { label: "Paul Schrader, Transcendental Style in Film", url: "https://www.ucpress.edu/books/transcendental-style-in-film/paper" },
                { label: "Cinematography of Tokyo Story, Zigxmar on YouTube", url: "https://www.youtube.com/watch?v=Kv-lO8aPOK8" }
              ],
              body: [
                { label: "why the pillow shots", text: [
                  "Ozu interspersed many pillow shots throughout the film with the intention of refocusing the viewers interpretation of the story away from the literal plot. “Tokyo Story” is a film that is mundane, following the eventual breakdown of the family unit must go through as they age or loved ones die. The main plot covers the stages of life one goes through as they lose that shiny veneer of adolescence, you lose people, people become distanced whether intentional or not, time itself becomes more unkind. These stories are humanist, they are the very essence of what makes life meaningful and using pillow shots to include sentimental flashbacks of Tomi in all of her heartfelt precious moments would step away from that.",
                  "The process of living, the simplistic shots of everyday scenery littered with common things such as a clothesline or pot on a stove relay a much more human experience. It speaks to the beauty of absorbing the mundane things in life as they are most often the most beautiful. Just as the above cannot be stopped these shots are not stills, time still passes and the above mentioned still happens. The very passage of time throughout the film, life and these pillow shots are the story. Humans often keep photographs of precious moments in time, forever freezing a beloved person or place in time to reminisce on. While these are often lovely and I too keep my own, one mustn't forget that the story is still ongoing."
                ] },
                { label: "the still", text: [
                  "Like many Japanese families and the rest of the world, this film is a multi-generational story. The collection of the many offshoots of this particular family show the progression of generations in the family. Noriko, the daughter-in-law is separated from the rest of the blood related family, having lost the love that connected her. This shows the difference in blood relation and familial relation. This is not any less real as the movie shows. By the end of the film Shūkichi has formed a great bond with her, even gifting her a sentimental watch and giving her his blessing to find a new husband, wishing her nothing but finding a new happiness.",
                  "Speaking on the fragility of life and the bonds formed in one, the film shows how throughout the passage of time these bonds evolve, additionally, they may not even arise from the bonds you are born with. Experiencing a lot of loss in my life and seeing how the passage of time affects you really left this movie resonating with me. Those beautiful pillow shots that occupy so many of Ozu’s films are some of the sweetest treats in life. Even his iconic low framed shots from foot level speak to the grounded nature of his works and the way in which one should approach life."
                ] }
              ]
            },
            {
              id: "persona",
              title: "Persona",
              director: "Ingmar Bergman",
              country: "Sweden",
              year: 1966,
              movement: "Swedish Surrealism",
              line: "also me",
              still: { src: `${STILLS}/persona-face.jpg`, alt: "Two half faces, Alma's and Elisabet's, joined into one in Persona" },
              more: [
                { src: `${STILLS}/persona-table.jpg`, alt: "Elisabet and Alma across a table by a window over the sea in Persona" },
                { src: `${STILLS}/persona-doorway.jpg`, alt: "Elisabet stands in the doorway at night while Alma lies in bed in Persona" },
                { src: `${STILLS}/persona-two-faces.jpg`, alt: "Alma and Elisabet close together in the dark, facing us, in Persona" },
                { src: `${STILLS}/persona-camera.jpg`, alt: "Elisabet points a camera straight at us on the rocky shore in Persona" },
                { src: `${STILLS}/persona-profiles.jpg`, alt: "Two faces in silhouette, foreheads almost touching, in Persona" }
              ],
              thesis: "When the film embraces its ambiguity it reaches near brilliance.",
              reading: [
                { label: "Susan Sontag on Persona, Sight and Sound", url: "https://www.bfi.org.uk/sight-and-sound/features/original-triumphant-susan-sontag-persona" }
              ],
              essay: { section: "writing", id: "persona-essay", kicker: "my psychology essay on it", title: "The Self in Another’s Silence" },
              body: [
                { text: [
                  "I truthfully loved this film and took it as one of the best psychological-horror films I’ve ever seen. I do think it falters a bit where it is trying to expand on its meaning with its opening sequence being the perfect example of this. While the messages of motherly love, identity, and the whole are portrayed through the scenes of the child in the sterile room or the one played near the close of the film, I largely find these to be unnecessary. These imposed meaning suggesters attempt to command meaning too heavily in a film that is already constructing so much with so little. Whether or not it is Bergman bearing his own Jungian mask by placing these they almost undermine his own creation. A film about the fluidity of meaning – where two characters' roles, meaning, and very lives become almost indistinguishable from one another – ironically attempts to set its own meaning in stone.",
                  "When the film embraces its ambiguity it reaches near brilliance. The masterful blending of the two leads’ faces, the beach scene where a ponytail is the only distinguishing feature, or the scene between Alma and the husband all thrive on subtlety. The latter scene is almost throwing it in the face of the viewer, barely acknowledging the reality that is being fractured before you, only with vague representations of other possibilities in Elisabet’s mere presence. Bergman through these moments – rather than the attempted suggestions – admits the film hasn’t even figured out its own meaning, leaving us as mere spectators and interpreters of it. While he is the creator and believes he may propose his theory, I don’t believe that he is allowed to in a story entirely constructed by his own hand, as he has already spoken."
                ] }
              ]
            },
            {
              id: "weekend",
              title: "Weekend",
              director: "Jean-Luc Godard",
              country: "France",
              year: 1967,
              movement: "French New Wave",
              line: "dead is life",
              still: { src: `${STILLS}/weekend-chess.jpg`, alt: "An elderly couple plays chess in the road beside stalled cars and a flipped one in Godard's Weekend" },
              more: [
                { src: `${STILLS}/weekend-crash.jpg`, alt: "Overturned cars burn while a bloodied man crawls away in Weekend" },
                { src: `${STILLS}/weekend-posters.jpg`, alt: "Three working men stare into the camera in front of a wall of advertisements in Weekend" },
                { src: `${STILLS}/weekend-fire.jpg`, alt: "Roland sets fire to Emily Brontë's dress while Corinne holds her in Weekend" },
                { src: `${STILLS}/weekend-woods.jpg`, alt: "Corinne and Roland look on right after the burning, his shirt stained with blood, in Weekend" }
              ],
              thesis: "The entire sequence embodies the French New Wave’s anarchic and confrontational spirit while also burying it.",
              reading: [
                { label: "Peter Wollen on Godard and counter cinema, BFI notes", url: "https://bfi-prog-notes.github.io/laura%20mulvey%3Cbr%3Ethinking%20through%20film/2025/11/24/vent-est" }
              ],
              body: [
                { label: "the traffic jam", text: [
                  "A movement built on the tradition of defying and razing all existing ones is brought on its final movement by one of its pallbearers, Jean-Luc Godard. Bearing many similarities to the films that came before it while appearing almost unrecognizable to films that began the movement, Weekend (1967), brings the movement to its resting place with the proclamation; cinema is dead. One of the first trials of this apocalyptic road trip takes the form of a nearly 8-minute continuous-tracking long shot. This impossibly long, chaotic traffic jam devolves further into insanity as the roadblocks become more and more absurd. The smooth slide along the road with our vehicles of devoid meaning makes the viewer feel trapped as one of these travelers. A simple delay quickly spirals into absurdity as an elderly couple playing chess on the road appears next to a flipped car.",
                  "At the end of this road is a horrific scene of dismembered and scattered bodies littering the road, which seem to be of no concern to any party in the world. All meaning of the horror has been scraped away by the events that led to it. What would usually invoke absolute horror and command the absolute attention of all inhabitants of this world, mean little, a mere obstruction akin to the breathing pedestrians in the road. Later, Roland encounters a French rebel group who gun down a mother and her children with an MP40, carried out in the same emotionless manner as passing the traffic jam earlier. This moment does not serve any greater purpose – only as another obstacle to an undefined goal in a world where either a setback or progress is equally meaningless. The entire sequence embodies the French New Wave’s anarchic and confrontational spirit while also burying it, declaring that the movement, much like its characters, has reached an end."
                ] },
                { label: "existentialism", text: [
                  "Existentialism remained one of the core principles of the French New Wave and throughout its legacy. In Weekend (1967), Godard presents a world devoid of meaning, choosing to barely inject any into itself or the characters placed in these worlds. Existentialism, a post-mortem term applied to a largely anti-philosophy, holds few concrete beliefs outside that personal freedom, personal responsibility, and deliberate choice are required in a world devoid of any of the above. What begins as a simple road trip devolves into apocalyptic absurdity with violent car crashes resulting in untold deaths that are not even a daily occurrence but a barely escapable inconvenience. Characters' actions, or rather reactions, do not belong to any overarching sensical goal or belief. With death shrugged off or indiscriminate gunfire breaking out on a whim, nonsensical violence is perpetrated without care to consequence or reason.",
                  "Our main two travelers, Corinne and Roland, encounter 2 theatrical figures while walking through the woods following a failed carjacking. One of these two caricatures, a rendition of 19th century novelist Emily Brontë, delivers a monologue based upon the sentience of a rock while then Roland and Corinne approach them violently, immediately shaking and demanding they tell them which way is their destination. While barely acknowledging the inherent dangers they present, the two caricatures carry on lackadaisically asking philosophical questions from a book while Roland circles her, commandeering a stick presumably to club her with. She goes on to proclaim poetic lines of, “Be he black or white, I demand the death of the crocodile, murderer.” which is met with a retort from Corinne, “This isn’t a novel, it’s film. A film is life.” They proceed to burn her alive. The rock monologue mocks the very search for meaning throughout the medium while Corinne's retort suggests life itself is no more meaningful than the film’s chaotic, senseless violence."
                ] }
              ]
            },
            {
              id: "gomorrah",
              title: "Gomorrah",
              director: "Matteo Garrone",
              country: "Italy",
              year: 2008,
              movement: "Italian Neorealism",
              line: "italians with guns",
              still: { src: `${STILLS}/gomorrah-beach.jpg`, alt: "Two young men in their underwear fire rifles on a beach in Gomorrah" },
              more: [
                { src: `${STILLS}/gomorrah-blue.jpg`, alt: "A man in blue light aims a pistol in Gomorrah" },
                { src: `${STILLS}/gomorrah-factory.jpg`, alt: "Workers sew bright green fabric at long tables in Gomorrah" },
                { src: `${STILLS}/gomorrah-gas-station.jpg`, alt: "An abandoned gas station under a cloudy sky in Gomorrah" },
                { src: `${STILLS}/gomorrah-smoking.jpg`, alt: "A man with a mustache smokes, a younger man out of focus behind him, in Gomorrah" }
              ],
              thesis: "Fictionalized but based on real struggles of real people.",
              reading: [
                { label: "Roberto Saviano, Gomorrah", url: "https://us.macmillan.com/books/9781250145031/gomorrah" }
              ],
              body: [
                { label: "the still", text: [
                  "I wanted to use a film that finds its roots in these movements spawning a half a century after the original neorealism movement. The 2008 Italian film “Gomorrah” is based around the organized crime existing in present day southern Italy. These organizations take forms of authoritarian regimes to many rural towns to this day. While these structures can provide positives to a community where another is not providing, to be frank the film does not list many from the plus column. The film does not do the classic hollywood-ification of the mafia and instead presents it in a truer, grittier way.",
                  "The filmmaker even takes this the next step by shooting the entire movie with handheld cameras leaving shakiness and reactive shots throughout. One could say he took the realism a bit too far as multiple cast members have been linked to the very crime families that still plague southern Italy to this day. The use of real people (albeit with some real actors) give a more authentic feel to a genre that is often packed with glitz and glam. Following multiple plot lines that all find a way to be impacted by the organized crime present in these regions shows the real effects that hit the everyday citizens living there just as “Bicycle Thieves” does, fictionalized but based on real struggles of real people. The vicious cycle of poverty or lack of options available leads people to choose paths they might not have under other circumstances and give realistic, human feelings to a genre that is often far from it."
                ] }
              ]
            }
          ]
        },

        {
          id: "ukraine",
          label: "ukrainian cinema",
          project: true,
          eyebrow: "українське національне кіно · national cinema project",
          title: "from soviet shadows emerge forgotten histories.",
          dek: "A project covering the expansive history of Ukrainian cinema, its shared roots in Russian and Soviet culture, and the culture this has produced through repression.",
          epigraph: { text: "Of all the arts, cinema is the most important.", by: "Vladimir Lenin" },
          pieces: [
            {
              id: "soviet-era",
              title: "The Soviet Era and National Expression",
              director: "Sergei Eisenstein & Dziga Vertov",
              country: "Soviet Union",
              year: "1925–1929",
              movement: "molded by soviet constraints",
              still: { src: `${UKRAINE_BASE}/man-w-a-cam.jpg`, alt: "Still from Man with a Movie Camera" },
              thesis: "While Soviet cinema sought to glorify the state, Dovzhenko blended revolutionary ideals with Ukrainian national identity.",
              body: [
                { text: [
                  "During the Soviet era, filmmakers like Sergei Eisenstein and Dziga Vertov explored revolutionary themes through dynamic montage and experimental techniques, focusing on state progress and collective struggle. These works, such as Strike (1925) and Man with a Movie Camera (1929), defined early Soviet cinema.",
                  "However, while Soviet cinema sought to glorify the state, films like Dovzhenko’s Zvenygora and Earth blended revolutionary ideals with Ukrainian national identity, offering a more complex and multifaceted portrayal of Ukraine’s role within the Soviet system."
                ] }
              ],
              related: [
                { slug: "strike-1925", title: "Strike", year: 1925 },
                { slug: "battleship-potemkin-1925", title: "Battleship Potemkin", year: 1925 },
                { slug: "bed-and-sofa-1927", title: "Bed and Sofa", year: 1927 },
                { piece: "man-with-a-movie-camera", title: "Man with a Movie Camera", year: 1929 }
              ]
            },
            {
              id: "ukrainian-trilogy",
              layout: "panels",
              title: "The Ukraine Trilogy",
              director: "Oleksandr Dovzhenko",
              country: "Ukraine (Soviet era)",
              year: "1928–1930",
              movement: "bound to a proud history",
              intro: [
                "Dovzhenko’s Ukraine Trilogy, Zvenygora (1928), Arsenal (1929), and Earth (1930), explores Ukraine’s mythical roots, revolutionary spirit, and connection to the land. These films blend Soviet-approved themes with Ukrainian historical narratives, offering a nuanced critique of revolution, identity, and cultural struggle. Dovzhenko’s work left an indelible mark on Ukrainian cinema, influencing the filmmakers who followed him and continued his exploration of identity and resistance."
              ],
              panels: [
                {
                  title: "Zvenygora", year: 1928, director: "Dovzhenko",
                  shots: [{ src: `${UKRAINE_DECK}/zvenygora.jpg`, alt: "Still from Zvenygora (1928)" }],
                  points: ["Mythical roots", "Ukrainian identity", "Blends folklore with history; dreamlike"],
                  text: ["Blends Ukrainian folklore and history in a surreal, dreamlike narrative to convey the deep connection between the nation’s past and its identity."]
                },
                {
                  title: "Arsenal", year: 1929, director: "Dovzhenko",
                  shots: [{ src: `${UKRAINE_DECK}/arsenal.jpg`, alt: "Still from Arsenal (1929)" }],
                  points: ["Revolutionary spirit", "Ukrainian struggle", "Challenges the morality of conflict"],
                  text: ["Challenges the glorification of revolution, presenting the human cost and the moral complexities of violent conflict."]
                },
                {
                  title: "Earth", year: 1930, director: "Dovzhenko",
                  shots: [
                    { src: `${UKRAINE_DECK}/earth.jpg`, alt: "Still from Earth (1930)" },
                    { src: `${UKRAINE_BASE}/stills/blue-earth-01.jpg`, alt: "Blue-toned still from Earth (1930)" }
                  ],
                  points: ["Life, hope, renewal", "Stark contrast", "Individual identity vs. political ideology"],
                  text: ["Explores the contrast between the ideal of Soviet collectivization and the deeply personal connection the Ukrainian peasant has with the land, emphasizing the tension between individual identity and political ideology."]
                }
              ]
            },
            {
              id: "collective-identity",
              layout: "panels",
              title: "The Soviet Era and Collective Identity",
              country: "Soviet Union",
              year: "1950–2017",
              movement: "shared roots",
              panels: [
                {
                  title: "Well, Just You Wait!", year: "1969–2017", director: "Soyuzmultfilm",
                  shots: [{ src: `${UKRAINE_DECK}/well-just-you-wait.jpg`, alt: "Still from Well, Just You Wait!" }],
                  points: ["Folk archetypes", "Culture through humor", "Soviet framework"]
                },
                {
                  title: "Neznayka (Dunno)", year: "1954–2004", director: "Nosov",
                  shots: [{ src: `${UKRAINE_DECK}/dunno.jpg`, alt: "Still from Neznayka (Dunno)" }],
                  points: ["Soviet childhood", "Whimsical storytelling meets state ideology and values"]
                },
                {
                  title: "Cossacks of the Kuban", year: 1950, director: "Pyryev",
                  shots: [1, 2, 3, 4].map(n => ({ src: `${UKRAINE_DECK}/cossacks-of-the-kuban-${n}.jpg`, alt: "Still from Cossacks of the Kuban" })),
                  points: ["Cossack identity reshaped by Soviets", "Musical propaganda", "Recontextualizes"]
                }
              ]
            },
            {
              id: "shadows",
              title: "Shadows of Forgotten Ancestors",
              director: "Sergei Parajanov",
              country: "Ukraine (Soviet era)",
              year: 1965,
              movement: "ukrainian chaos",
              clip: {
                src: `${UKRAINE_BASE}/clips/ukranian-chaos.mp4`,
                frame: 9,
                alt: "Clip from Shadows of Forgotten Ancestors: the camera races through the snowy village",
                caption: "the snowy village"
              },
              thesis: "Tradition and emotional intensity collide.",
              body: [
                { text: [
                  "The clip I chose zooms manically through the snowy village, practically speedrunning the rich history of the Hutsuls in the lead-up to the wedding. In a few frantic minutes, Parajanov lays out the people, the place, and the traditions the rest of the film is built on."
                ] },
                { label: "the ritual", text: [
                  "In this scene from Shadows of Forgotten Ancestors, we see a chaotic ritual outside the church, a striking example of how Parajanov immerses the viewer in the heart of Ukrainian folklore and spiritual tradition. The frantic dance and communal celebration are imbued with a sense of internal conflict, foreshadowing Ivanko’s future struggles.",
                  "This blend of personal turmoil with ritualistic celebration is a style often seen in Ukrainian cinema, where tradition and emotional intensity collide. The scene is not only a reflection of Ukrainian cultural identity but also a visual manifestation of the characters’ connection to the land, their ancestors, and the broader spiritual world."
                ] }
              ],
              relatedLabel: "more on this film",
              related: [
                { group: "three-nations", piece: "shadows-of-forgotten-ancestors", title: "my still, in three nations" },
                { slug: "shadows-of-forgotten-ancestors-1965", title: "in world cinema", year: 1965 }
              ]
            },
            {
              id: "wedding",
              title: "The Wedding",
              director: "Sergei Parajanov",
              country: "Ukraine (Soviet era)",
              year: 1965,
              movement: "formal tradition",
              clip: {
                src: `${UKRAINE_BASE}/clips/ukranian-wedding.mp4`,
                frame: 6,
                alt: "Clip from Shadows of Forgotten Ancestors: the wedding ceremony",
                caption: "the wedding ceremony"
              },
              thesis: "Where the village races, the wedding slows down.",
              body: [
                { text: [
                  "The second clip is the wedding ceremony itself. Where the snowy village rushes through Hutsul life, the ceremony showcases the formal side of the tradition, every step carried out as it has been for generations."
                ] }
              ]
            },
            {
              id: "folklore",
              layout: "split",
              title: "Folklore and National Identity",
              director: "Sergei Parajanov",
              year: "1965–1969",
              movement: "the great split",
              thesis: "One director, two histories, two passions.",
              left: {
                title: "Shadows of Forgotten Ancestors", year: 1965, director: "Parajanov (Ukrainian)",
                text: ["On the surface: the Hutsuls’ Romeo + Juliet. Hidden: a love letter to Ukrainian culture and history."],
                shots: [
                  { src: `${UKRAINE_DECK}/shadows-ritual.jpg`, alt: "Still from Shadows of Forgotten Ancestors" },
                  { src: `${UKRAINE_DECK}/shadows-church.jpg`, alt: "Still from Shadows of Forgotten Ancestors" }
                ]
              },
              body: [
                { text: [
                  "Folklore and identity is the great split of Sergei Parajanov. Parajanov was Armenian, but he worked in Ukraine under Soviet control, and he came to embody the Ukrainian story as fully as any Soviet citizen.",
                  "Parajanov uses symbolism and non-linear storytelling to subtly preserve Ukrainian culture within Soviet constraints, asserting national identity hidden within the Soviet narrative.",
                  "He continues this approach in The Color of Pomegranates, using symbolism to explore Armenian identity, another culture in the Soviet grasp, preserving it through artistic subtlety. Side by side, the two films hold the duality of his two histories and his two passions."
                ] }
              ],
              coda: "refusal to assimilate",
              right: {
                title: "The Color of Pomegranates", year: 1969, director: "Parajanov (Armenian)",
                text: ["A biopic without a narrative, told entirely through symbolism and abstract quotes."],
                shots: [
                  { src: `${UKRAINE_DECK}/pomegranates-1.jpg`, alt: "Still from The Color of Pomegranates" },
                  { src: `${UKRAINE_DECK}/pomegranates-2.jpg`, alt: "Still from The Color of Pomegranates" }
                ]
              }
            },
            {
              id: "war-trauma-satire",
              layout: "panels",
              title: "War, Trauma, Satire",
              year: "1977–2019",
              movement: "shared trauma",
              panels: [
                {
                  title: "The Ascent", year: 1977, director: "Shepitko",
                  shots: [
                    { src: `${UKRAINE_DECK}/ascent-1.jpg`, alt: "Still from The Ascent" },
                    { src: `${UKRAINE_DECK}/ascent-2.jpg`, alt: "Still from The Ascent" }
                  ],
                  points: ["Moral collapse", "Inner cost of conflict and survival", "Shared trauma"]
                },
                {
                  title: "State Funeral", year: 2019, director: "Loznitsa",
                  shots: [{ src: `${UKRAINE_DECK}/state-funeral.jpg`, alt: "Still from State Funeral" }],
                  points: ["State controls grief, even in death", "Collective trauma"]
                },
                {
                  title: "Donbass", year: 2018, director: "Loznitsa",
                  shots: [{ src: `${UKRAINE_DECK}/donbass-1.jpg`, alt: "Still from Donbass: a Ukrainian man tied to a pole" }],
                  points: ["Numbing effect of constant violence", "Bureaucratic rot and its absurdity"]
                }
              ],
              related: [
                { slug: "ballad-of-a-soldier-1959", title: "Ballad of a Soldier", year: 1959 },
                { slug: "come-and-see-1985", title: "Come and See", year: 1985 },
                { slug: "burnt-by-the-sun-1994", title: "Burnt by the Sun", year: 1994 },
                { slug: "leviathan-2014", title: "Leviathan", year: 2014 },
                { slug: "state-funeral-2019", title: "State Funeral", year: 2019 }
              ]
            },
            {
              id: "donbass-clinic",
              title: "Donbass: The Clinic",
              director: "Sergei Loznitsa",
              country: "Ukraine",
              year: 2018,
              movement: "bureaucratic rot",
              still: { src: `${UKRAINE_DECK}/donbass-2.jpg`, alt: "Donbass: the clinic director shows off the sausages in the fridge" },
              more: [
                { src: `${UKRAINE_DECK}/donbass-3.jpg`, alt: "Donbass: more meat and sausage" },
                { src: `${UKRAINE_DECK}/donbass-4.jpg`, alt: "Donbass: the clinic director with a visitor" },
                { src: `${UKRAINE_DECK}/donbass-5.jpg`, alt: "Donbass: the director takes a phone call" },
                { src: `${UKRAINE_DECK}/donbass-6.jpg`, alt: "Donbass: the back room" }
              ],
              thesis: "It shows the corruption.",
              body: [
                { text: [
                  "This sequence follows the director of a health clinic as he shows off the sausages and the fridges, takes a phone call, and slips off to the back room, where a sexy lady appears. In a few minutes it lays the corruption bare."
                ] }
              ]
            },
            {
              id: "winter-on-fire",
              title: "Ukraine’s Revolution",
              director: "Evgeny Afineevsky",
              country: "Ukraine",
              year: 2015,
              movement: "winter on fire",
              clip: {
                src: `${UKRAINE_BASE}/clips/ukraines-revolution.mp4`,
                frame: 22,
                alt: "Clip from Winter on Fire: Ukraine’s Fight for Freedom, fighting in the streets",
                caption: "winter on fire: ukraine’s fight for freedom"
              },
              thesis: "Struggle for sovereignty. Moral resistance. Spiritual defiance.",
              body: [
                { text: [
                  "A much shorter clip, cut in on a black slide: fighting in the streets, and a Ukrainian man saying he loves it, all for a free Ukraine.",
                  "It marks the jump from film made under the Soviets to the fight for a free Ukraine as it is now."
                ] }
              ]
            },
            {
              id: "contemporary",
              layout: "panels",
              title: "Post-Independence & Contemporary Cinema",
              country: "Ukraine",
              year: "2015–2023",
              movement: "art as survival",
              intro: [
                "Post-independence cinema carries both sides of the story: the rich folk and animation history that Mavka brings into the modern age, and the war that Winter on Fire and The Earth Is Blue as an Orange put on screen."
              ],
              panels: [
                {
                  title: "Winter on Fire: Ukraine’s Fight for Freedom", year: 2015, director: "Afineevsky",
                  shots: [{ src: `${UKRAINE_DECK}/winter-on-fire.jpg`, alt: "Still from Winter on Fire" }],
                  points: ["Struggle for sovereignty", "Moral resistance", "Spiritual defiance"]
                },
                {
                  title: "Mavka: The Forest Song", year: 2023, director: "Ruban & Malamuzh",
                  shots: [{ src: `${UKRAINE_DECK}/mavka.jpg`, alt: "Still from Mavka: The Forest Song" }],
                  points: ["Preserving culture in the modern age", "Hopeful vision", "Midst of war"]
                },
                {
                  title: "The Earth Is Blue as an Orange", year: 2020, director: "Tsilyk",
                  shots: [
                    { src: `${UKRAINE_DECK}/earth-is-blue-1.jpg`, alt: "Still from The Earth Is Blue as an Orange" },
                    { src: `${UKRAINE_DECK}/earth-is-blue-2.jpg`, alt: "Still from The Earth Is Blue as an Orange" }
                  ],
                  points: ["Art as survival", "Resilience", "Preserving identity through cinema"]
                }
              ]
            },
            {
              id: "donbass",
              title: "Donbass",
              director: "Sergei Loznitsa",
              country: "Ukraine",
              year: 2018,
              movement: "ukraine speaks",
              still: { src: `${UKRAINE_DECK}/donbass-outro.jpg`, alt: "Still from the closing shot of Donbass" },
              thesis: "From silence to satire, from montage to memory, Ukraine speaks.",
              body: [
                { label: "the outro", text: [
                  "The ending clip is the long, droning still shot of a framed cover-up that closes Donbass. My monologue runs over it and alongside it, using the silence Donbass leaves behind to carry the overall message.",
                  "This closing sequence echoes all the way back to Soviet City Symphonies. Films once crafted to glorify progress, union and spectacle of Soviet achievement. But here, that visual language is repurposed to a choreography of unease, satire and unresolved trauma.",
                  "This war did not begin in 2014, not in the 1900s, not in the 1800s. It is older. Older than Czars. Older than Empires. It stretches back to the Kyivan Rus’, to the deep roots of a people who have always been Ukrainian, even when they were not allowed to be.",
                  "And still, Ukraine lives in the shadow of those who try to define it, override it, erase it. But here it is, reclaiming its own story. Reclaiming the right to name its pain and imagine its future. And so, from silence to satire, from montage to memory, Ukraine speaks."
                ] }
              ]
            }
          ],
          sources: {
            label: "works cited",
            groups: [
              { label: "the film list", items: [
                { text: "кіно: my Soviet and Ukrainian film list on Letterboxd", href: "https://letterboxd.com/marjork/list/filmlist:62237864/" }
              ] },
              { label: "films", items: [
                "Dovzhenko, Oleksandr, director. Zvenygora. 1928.",
                "Dovzhenko, Oleksandr, director. Arsenal. 1929.",
                "Dovzhenko, Oleksandr, director. Earth. 1930.",
                "Kovalyov, Vyacheslav, creator. Well, Just You Wait! 1969–2006.",
                "Nosov, Nikolay, author. Dunno on the Moon.",
                "Tsekhanovsky, Mstislav, director. The Cossacks. 1949.",
                "Parajanov, Sergei, director. Shadows of Forgotten Ancestors. 1965.",
                "Parajanov, Sergei, director. The Color of Pomegranates. 1969.",
                "Shepitko, Larisa, director. The Ascent. 1977.",
                "Loznitsa, Sergei, director. State Funeral. 2019.",
                "Loznitsa, Sergei, director. Donbass. 2018.",
                "Afineevsky, Evgeny, director. Winter on Fire: Ukraine’s Fight for Freedom. 2015.",
                "Malamuzh, Oleh, and Oleksandra Ruban, directors. Mavka: The Forest Song. 2023.",
                "Tsilyk, Iryna, director. The Earth Is Blue as an Orange. 2020."
              ] },
              { label: "reading", items: [
                "Thompson, John M. Russia and the Soviet Union: A Historical Introduction from the Kievan State to the Present. 7th ed., Westview Press, 2013.",
                "First, Joshua. Ukrainian Cinema: Belonging and Identity during the Soviet Thaw. Bloomsbury, 2015.",
                "Bahry, Romana M. “Subversions in Dovzhenko’s Earth.” Harvard Ukrainian Studies, vol. 28, no. 1/2, 2006, pp. 1–18.",
                "Harvard Ukrainian Research Institute. “Ukraïnica and Other Teaching Resources.” Harvard University.",
                "Interviews and informal conversations with Ukrainian-born individuals who lived in the Soviet Union."
              ] }
            ]
          }
        },

        hairpinCircus
      ]
    }
  ]
};

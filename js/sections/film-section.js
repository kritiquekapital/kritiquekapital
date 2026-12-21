// Film: Cam's own writing on cinema, one film per piece, each built around a still he chose.
// Text is his, from his World Cinema coursework, with small typo fixes only.
// Stills for the world cinema group live on r2 at film/world-cinema/ (small copies under thumbs/film/world-cinema/).

const THREE_NATIONS_BASE = "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/film/three-nations";
const WC = "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/film/world-cinema";
const HAIRPIN_BASE = "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/film/hairpin";
const UKRAINE_BASE = "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/film/ukraine";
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
                  "Taken from the closing moments of Kurosawa’s masterpiece, as the remaining peasants return to their lands and livelihoods, the surviving samurai stand in silence facing the burial markers. A rising shot settles on this frame, showcasing the graves of the fallen samurai–swords serving as gravestones, ribbons as flags. The Japanese warriors now causeless, with only the remnants of their losses left to serve as reminders. This iconic shot captures the central themes of nearly all films from this great nation; the cost of duty, the clashing of tradition and modernity, and purpose. Kurosawa places the samurai–both living and dead–as relics of a past Japan, left with no identity, mirroring post-WWII anxieties."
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
                  "This single frame wholly encapsulates the Brazilian peoples socio-economic struggles and political criticisms–and it’s cinema’s more contemporary revival. The first sequence to follow flashbacks of Li’l Dice’s tumultuous early life, now known as Li’l Zé and a kingpin of the favelas. The coloring–absolutely beautiful, sunkissed, its golden hour in the colorful slums of Rio de Janeiro. The subject–haunting, desanitizing, and tense. Zé forces a gun into the hands of a small child and tells him, “pick one”. The boy closes his eyes, waving between both children on the barrel end of his gun, closes his eyes, and repeats the cycle. Filled with contradictions: innocence and violence, youth and death, choice and coercion. The boy is not just the sight of a “malandro”–but of how a nation fails its youth, again and again."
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
                  "This still covers not only the rich folk traditions and history of Ukrainian culture—but it’s soviet, and post soviet eras. The Hutsuls—extremely representative of later “kulaks”—have deep cultural and spiritual ties to the carpathian landscape. The protagonist, Ivan, wanders the barren landscape, seemingly entranced in his grief over the loss of his love through bitter blood feuds. This agrarian society has a long history of cycles of death and rebirth, just as their russian counterparts—or other parts. The fields for which the lifeblood of these people are ingrained, lie scorched, embers glowing red and orange. A shared identity of not only the Ukrainian peoples—but all the russian expanses have held."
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
            { slug: "strike-1925", title: "Strike", year: 1925, label: "Soviet Montage", line: "class crashout" },
            { slug: "battleship-potemkin-1925", title: "Battleship Potemkin", year: 1925, label: "Soviet Montage", line: "revolution by editing" },
            { slug: "bed-and-sofa-1927", title: "Bed and Sofa", year: 1927, label: "LGTQommunist+" },
            { slug: "berlin-symphony-of-a-great-city-1927", title: "Berlin: Symphony of a Great City", year: 1927, label: "German City Symphony", line: "the city wakes up" },
            { slug: "the-passion-of-joan-of-arc-1928", piece: "joan-of-arc" },
            { slug: "man-with-a-movie-camera-1929", piece: "man-with-a-movie-camera" },
            { slug: "melody-of-the-world-1929", title: "Melody of the World", year: 1929, label: "German City Symphony", line: "it’s loud" },
            { slug: "m-1931", title: "M", year: 1931, label: "German Expressionism", line: "whistling evil" },
            { slug: "triumph-of-the-will-1935", piece: "triumph-of-the-will" },
            { slug: "the-rules-of-the-game-1939", piece: "rules-of-the-game" },
            { slug: "bicycle-thieves-1948", piece: "bicycle-thieves" },
            { slug: "tokyo-story-1953", piece: "tokyo-story" },
            { slug: "seven-samurai-1954", title: "Seven Samurai", year: 1954, label: "Japanese Post War", line: "squad up", see: { group: "three-nations", piece: "seven-samurai" } },
            { slug: "pather-panchali-1955", title: "Pather Panchali", year: 1955, label: "Indian Humanism", line: "childhood in the dust" },
            { slug: "ballad-of-a-soldier-1959", title: "Ballad of a Soldier", year: 1959, label: "Soviet Post War", line: "war, briefly human" },
            { slug: "breathless-1960", title: "Breathless", year: 1960, label: "French New Wave", line: "hot, dumb, and me" },
            { slug: "the-turning-wind-1962", title: "The Turning Wind", year: 1962, label: "Brazilian Cinema Novo", line: "labor by the sea" },
            { slug: "8-half-1963", title: "8½", year: 1963, label: "Italian Metafilm", line: "one big crash out" },
            { slug: "i-am-cuba-1964", title: "I Am Cuba", year: 1964, label: "Soviet-Cuban Neorealism", line: "the og pulp fiction" },
            { slug: "shadows-of-forgotten-ancestors-1965", title: "Shadows of Forgotten Ancestors", year: 1965, label: "Soviet-Ukrainian Avant-Garde", line: "folklore on fire", see: { group: "three-nations", piece: "shadows-of-forgotten-ancestors" } },
            { slug: "persona-1966", piece: "persona" },
            { slug: "the-battle-of-algiers-1966", title: "The Battle of Algiers", year: 1966, label: "Italian-Algerian-Argentinian Neorealism", line: "decolonize or die" },
            { slug: "daisies-1966", title: "Daisies", year: 1966, label: "Czech New Wave", line: "girls gone dialectical" },
            { slug: "playtime-1967", title: "PlayTime", year: 1967, label: "French New Wave", line: "the stage is a world" },
            { slug: "weekend-1967", piece: "weekend" },
            { slug: "memories-of-underdevelopment-1968", title: "Memories of Underdevelopment", year: 1968, label: "Cuban Modernism", line: "revolution, alienated" },
            { slug: "hairpin-circus-1972", title: "Hairpin Circus", year: 1972, label: "Japanese New Wave", line: "car sex", see: { group: "projects", piece: "hairpin-circus" } },
            { slug: "touki-bouki-1973", title: "Touki Bouki", year: 1973, label: "Senegalese Modernism", line: "escape fantasy" },
            { slug: "xala-1975", title: "Xala", year: 1975, label: "African Postcolonialism", line: "dick don’t work, empire did" },
            { slug: "here-and-elsewhere-1976", title: "Here and Elsewhere", year: 1976, label: "Soviet-French-Palestinian Neorealism", line: "images can lie" },
            { slug: "moscow-does-not-believe-in-tears-1980", title: "Moscow Does Not Believe in Tears", year: 1980, label: "Soviet-Russian", line: "romcom with history" },
            { slug: "sans-soleil-1983", title: "Sans Soleil", year: 1983, label: "Essay Film", line: "memory remix" },
            { slug: "come-and-see-1985", title: "Come and See", year: 1985, label: "Soviet Surreal/Hyper-Realism Anti-War", line: "there goes childhood" },
            { slug: "close-up-1990", title: "Close-Up", year: 1990, label: "Iranian Meta-Realism", line: "pretending as truth" },
            { slug: "sonatine-1993", title: "Sonatine", year: 1993, label: "Japanese Crime", line: "beach episode for killers" },
            { slug: "burnt-by-the-sun-1994", title: "Burnt by the Sun", year: 1994, label: "Russian Historical Drama", line: "terror comes home" },
            { slug: "chungking-express-1994", title: "Chungking Express", year: 1994, label: "Hong Kong New Wave", line: "urban yearning hours" },
            { slug: "amores-perros-2000", title: "Amores Perros", year: 2000, label: "Mexican", line: "pulp fiction but bleeding" },
            { slug: "yi-yi-2000", title: "Yi Yi", year: 2000, label: "Taiwanese Modernism", line: "LIFE" },
            { slug: "in-the-mood-for-love-2000", title: "In the Mood for Love", year: 2000, label: "Hong Kong Modernism", line: "skill issue" },
            { slug: "city-of-god-2002", title: "City of God", year: 2002, label: "Brazilian Realism", line: "kids with guns", see: { group: "three-nations", piece: "city-of-god" } },
            { slug: "moolaade-2004", title: "Moolaadé", year: 2004, label: "African Postcolonialism", line: "no means barricade" },
            { slug: "gomorrah-2008", piece: "gomorrah" },
            { slug: "women-without-men-2009", title: "Women Without Men", year: 2009, label: "Iranian Surrealism", line: "nails" },
            { slug: "logistics-2011", title: "Logistics", year: 2011, label: "Swedish Postmodernism", line: "watch it, i dare you" },
            { slug: "a-separation-2011", title: "A Separation", year: 2011, label: "Iranian Moral Drama", line: "everyone’s right, everyone’s fucked" },
            { slug: "leviathan-2014", title: "Leviathan", year: 2014, label: "Russian Crime-Drama", line: "state vs. man" },
            { slug: "the-wailing-2016", title: "The Wailing", year: 2016, label: "Korean Horror", line: "you ain’t ready" },
            { slug: "state-funeral-2019", title: "State Funeral", year: 2019, label: "Death of Stalin", line: "funeralcore" },
            { slug: "israelism-2023", title: "Israelism", year: 2023, label: "American-Israeli", line: "unlearning zionism" },
            { slug: "no-other-land-2024", title: "No Other Land", year: 2024, label: "Palestinian-Israeli", line: "🇵🇸" },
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
              still: { src: `${WC}/caligari.jpg`, alt: "Jane peers toward Dr. Caligari at his tent in The Cabinet of Dr. Caligari" },
              thesis: "All elements combine to create a feeling of unease, uncertainty, and madness.",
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
              still: { src: `${WC}/joan-of-arc.jpg`, alt: "Joan's head is shaved in a close-up from The Passion of Joan of Arc" },
              more: [{ src: `${WC}/joan-of-arc-cross.jpg`, alt: "A skull and a cross on a bare mound of dirt in The Passion of Joan of Arc" }],
              thesis: "You are presented with many different faces of anger and disgust throughout the film but you are only presented with one face of despair; Joan’s.",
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
              still: { src: `${WC}/man-with-a-movie-camera.jpg`, alt: "A movie camera on its tripod stands on its own beside a wall in Man with a Movie Camera" },
              thesis: "The true main character is faceless or better put, the faces of millions.",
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
              body: [
                { label: "how it works as propaganda", text: [
                  "A deeply important tactic of “Triumph of the Will” is the invocation of a deep history behind the Nazi party. Combinations of Germanic folk traditions such as Bavarian garb and art with the party's messaging created a sense of belonging to the ideology of Germans. Tying the traditions of Germanic peoples to the party induces the population to feel at home with the party, to feel like this is the continuation of all the ideals and history of their lineages. To belong is to be desirable and being undesirable was deadly at this time, but to be one with the Nazi party and Hitler was to be German.",
                  "To be one with the Nazi party required a sort of uniform thought and look. This is displayed throughout the film, perfectly exemplified by the massive and rigid rows of soldiers at the war memorial, suggesting a congregation of worshipers sitting in their pews. Tomasulo’s article compares this scene to pagan ritualism and draws comparisons to the founding of a church similar to Christianity. Religion often requires obedience to the church's laws and a uniformity that if broken results in being outcast from the group. As Tomasulo recounts, a military officer proclaims, “We comrades know only to obey.” designate all in attendance as followers of the mythical figure being built up, Hitler, in the image of the Germanic mythos.",
                  "Lastly, a line in Hitler’s speech at the evening rally truly conveys an overarching strategy of fascist media; “The State does not order us [to attend]! We order the State! We created the state!”. The proclamation that we, the Germanic people, have ordered and created the Nazi state. The manufacturing of consent for the people bypasses any claim of a rogue state or unjust rule. It is asserted that the people have demanded, this is the will of the people, and the will of the people will triumph."
                ] },
                { label: "the still", text: [
                  "Triumph of the Will is a pure display of German power and might. This still conveys the depths to which nazi ideology reached during this period. The party's constituents fill the streets, leaving not a single piece of street visible to the eye. Some members even hang from windows or near street level to view the parade. Nazi paraphernalia adorns every single conceivable crevice and flagstaff. It seems as if every single participant has their own flag, waving their own support for the ideology. The angle of the still shooting down a long view of the street gives an eternal feel to the street and the Nazis adorning it.",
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
              still: null,
              thesis: "Everyone has their motives and when examined, it does not matter the class, they ultimately look identical and just as frivolous as others.",
              body: [
                { label: "the ruling and working classes", text: [
                  "Renoir does not use this film as an opportunity to smear the bourgeois and glaze the proletariat. Instead, while he makes the distinction between who is part of which class clear, their actions are nearly identical. Scenes such as the ghouls dancing, while the guests enjoy a dinner party, show the sort of directionless death march the French people were partaking in as a whole. All masquerading as grander characters than they truly were, wrapping around immoral and brutal individuals. The common folk masquerade during their stay or work mirroring the grand follies the elites have the leisure to partake in in their daily lives, secret affairs, or brutal killing in the name of fun.",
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
              still: null,
              thesis: "Where a fascist film shows the culmination of a nation's work in a great monument, the neo-realistic one makes a monument of the culmination of a nation's failings.",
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
              still: { src: `${WC}/tokyo-story.jpg`, alt: "The family kneels in a row at the funeral in Tokyo Story, Noriko set apart in front" },
              thesis: "The very passage of time throughout the film, life and these pillow shots are the story.",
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
              still: null,
              thesis: "When the film embraces its ambiguity it reaches near brilliance.",
              essay: { section: "writing", id: "persona-essay", kicker: "my psychology essay on it", title: "The Self in Another’s Silence" },
              body: [
                { text: [
                  "I truthfully loved this film and took it as one of the best psychological-horror films I’ve ever seen. I do think it falters a bit where it is trying to expand on its meaning with its opening sequence being the perfect example of this. While the messages of motherly love, identity, and the whole are portrayed through the scenes of the child in the sterile room or the one played near the close of the film, I largely find these to be unnecessary. These imposed meaning suggesters attempt to command meaning too heavily in a film that is already constructing so much with so little. Whether or not it is Bergman bearing his own Jungian mask by placing these they almost undermine his own creation. A film about the fluidity of meaning—where two characters' roles, meaning, and very lives become almost indistinguishable from one another—ironically attempts to set its own meaning in stone.",
                  "When the film embraces its ambiguity it reaches near brilliance. The masterful blending of the two leads’ faces, the beach scene where a ponytail is the only distinguishing feature, or the scene between Alma and the husband all thrive on subtlety. The latter scene is almost throwing it in the face of the viewer, barely acknowledging the reality that is being fractured before you, only with vague representations of other possibilities in Elisabet’s mere presence. Bergman through these moments—rather than the attempted suggestions—admits the film hasn’t even figured out its own meaning, leaving us as mere spectators and interpreters of it. While he is the creator and believes he may propose his theory, I don’t believe that he is allowed to in a story entirely constructed by his own hand, as he has already spoken."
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
              still: { src: `${WC}/weekend.jpg`, alt: "An elderly couple plays chess in the road beside stalled cars in Godard's Weekend" },
              thesis: "The entire sequence embodies the French New Wave’s anarchic and confrontational spirit while also burying it.",
              body: [
                { label: "the traffic jam", text: [
                  "A movement built on the tradition of defying and razing all existing ones is brought on its final movement by one of its pallbearers, Jean-Luc Godard. Bearing many similarities to the films that came before it while appearing almost unrecognizable to films that began the movement, Weekend (1967), brings the movement to its resting place with the proclamation; cinema is dead. One of the first trials of this apocalyptic road trip takes the form of a nearly 8-minute continuous-tracking long shot. This impossibly long, chaotic traffic jam devolves further into insanity as the roadblocks become more and more absurd. The smooth slide along the road with our vehicles of devoid meaning makes the viewer feel trapped as one of these travelers. A simple delay quickly spirals into absurdity as an elderly couple playing chess on the road appears next to a flipped car.",
                  "At the end of this road is a horrific scene of dismembered and scattered bodies littering the road, which seem to be of no concern to any party in the world. All meaning of the horror has been scraped away by the events that led to it. What would usually invoke absolute horror and command the absolute attention of all inhabitants of this world, mean little, a mere obstruction akin to the breathing pedestrians in the road. Later, Roland encounters a French rebel group who gun down a mother and her children with an MP40, carried out in the same emotionless manner as passing the traffic jam earlier. This moment does not serve any greater purpose–only as another obstacle to an undefined goal in a world where either a setback or progress is equally meaningless. The entire sequence embodies the French New Wave’s anarchic and confrontational spirit while also burying it, declaring that the movement, much like its characters, has reached an end."
                ] },
                { label: "existentialism", text: [
                  "Existentialism remained one of the core principles of the French New Wave and throughout its legacy. In Weekend (1967), Godard presents a world devoid of meaning, choosing to barely inject any into itself or the characters placed in these worlds. Existentialism, a post-mortem term applied to a largely anti-philosophy, holds few concrete beliefs outside that personal freedom, personal responsibility, and deliberate choice are required in a world devoid of any of the above. What begins as a simple road trip devolves into apocalyptic absurdity with violent car crashes resulting in untolled deaths that are not even a daily occurrence but a barely escapable inconvenience. Characters' actions, or rather reactions, do not belong to any overarching sensical goal or belief. With death shrugged off or indiscriminate gunfire breaking out on a whim, nonsensical violence is perpetrated without care to consequence or reason.",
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
              still: { src: `${WC}/gomorrah.jpg`, alt: "Two young men talk in a neon-lit arcade in Gomorrah" },
              thesis: "Fictionalized but based on real struggles of real people.",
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
          id: "projects",
          label: "projects",
          eyebrow: "longer projects",
          title: "two bigger projects.",
          dek: "A national cinema project on Ukraine and a scene analysis of Hairpin Circus, shown as they were while I rework them.",
          legacy: {
            type: "film-collection-browser",
            title: "projects",
            description: "",
            collections: [
    {
              id: "hairpin-circus",
              label: "hairpin circus",
              eyebrow: "featured film study",
              title: "Hairpin Circus (ヘアピン・サーカス)",
              dek:
                "Speed isn’t freedom–glare, velocity, and machine pressure say more than exposition ever could.",
              layout: [
                ["poster-study", "stills"]
              ],
              modules: [
                {
                  id: "poster-study",
                  type: "poster-study",
                  title: "ヘアピン・サーカス",
                  kicker: "poster study",
                  slides: [
                    {
                      src: `${HAIRPIN_BASE}/posters/hairpin-poster-1.jpg`,
                      alt: "Hairpin Circus poster one",
                      pieceTitle: "projection through speed",
                      background:
                        "Hairpin Circus sits at the intersection of youth drift, machine fixation, and postwar restlessness, where driving stops reading as pastime and starts reading as compulsion. The film treats speed less as escape than as a way characters press against guilt, desire, and the limits of control.",
                      thesis:
                        "The first poster is the clearest statement of the film’s logic: face, roadway, machine, and distance collapse into the same image. The car is no longer just an object inside the frame–it becomes the surface onto which feeling, memory, and pressure are projected.",
                      facts: [
                        { label: "country", value: "Japan" },
                        { label: "studio", value: "Toho Co., Ltd." },
                        { label: "year", value: "1972" },
                        { label: "format", value: "theatrical poster" }
                      ]
                    },
                    {
                      src: `${HAIRPIN_BASE}/posters/hairpin-poster-2.jpg`,
                      alt: "Hairpin Circus poster two",
                      pieceTitle: "tunnel enclosure",
                      background:
                        "Again and again, the film turns the road into a corridor rather than an opening. Lanes, tunnel walls, headlights, and barriers compress motion into something directed and claustrophobic, making speed feel less like liberation than like confinement under force.",
                      thesis:
                        "This poster foregrounds that enclosure. Its tunnel glare and compressed roadway reduce romance and danger to the same visual channel, making forward motion feel controlled, luminous, and trapped all at once. The thrill is real, but freedom never is.",
                      facts: [
                        { label: "country", value: "Japan" },
                        { label: "studio", value: "Toho Co., Ltd." },
                        { label: "year", value: "1972" },
                        { label: "format", value: "theatrical poster" }
                      ]
                    },
                    {
                      src: `${HAIRPIN_BASE}/posters/hairpin-poster-3.jpg`,
                      alt: "Hairpin Circus poster three",
                      pieceTitle: "collision logic",
                      background:
                        "At its strongest, Hairpin Circus is not just about racing but about unstable desire pushed through machinery. Its cars carry attraction, rivalry, guilt, and fatal drift, so that movement itself begins to look like a form of damage already in progress.",
                      thesis:
                        "The third poster is the harshest of the set because it abandons atmosphere for rupture. Blown contrast, impact energy, and near-crash force turn the automobile from seductive icon into unstable body–something already tipping from velocity into failure.",
                      facts: [
                        { label: "country", value: "Japan" },
                        { label: "studio", value: "Toho Co., Ltd." },
                        { label: "year", value: "1972" },
                        { label: "format", value: "theatrical poster" }
                      ]
                    }
                  ]
                },
                {
                  id: "stills",
                  type: "slideshow",
                  title: "image groups",
                  description: "",
                  series: [
                    {
                      id: "flash",
                      label: "flash",
                      cover: `${HAIRPIN_BASE}/stills/flash-01.jpg`,
                      slides: [
                        {
                          src: `${HAIRPIN_BASE}/stills/flash-01.jpg`,
                          alt: "Hairpin Circus flash still 01",
                          pieceTitle: "glare threshold",
                          fullDescription:
                            "Placeholder description for this frame. This note can later be replaced with a more specific reading of glare, motion, and visual pressure in the shot."
                        },
                        {
                          src: `${HAIRPIN_BASE}/stills/flash-02.jpg`,
                          alt: "Hairpin Circus flash still 02",
                          pieceTitle: "visibility as pressure",
                          fullDescription:
                            "Placeholder description for this frame. This note can later be replaced with a closer explanation of reflections, distortion, and roadway intensity."
                        },
                        {
                          src: `${HAIRPIN_BASE}/stills/flash-03.jpg`,
                          alt: "Hairpin Circus flash still 03",
                          pieceTitle: "corridor of glare",
                          fullDescription:
                            "Placeholder description for this frame. This note can later be replaced with a reading of compressed space and the tunnel-like logic of speed."
                        },
                        {
                          src: `${HAIRPIN_BASE}/stills/flash-04.jpg`,
                          alt: "Hairpin Circus flash still 04",
                          pieceTitle: "machine body",
                          fullDescription:
                            "Placeholder description for this frame. This note can later be replaced with a reading of the car as the film’s expressive body."
                        },
                        {
                          src: `${HAIRPIN_BASE}/stills/flash-05.jpg`,
                          alt: "Hairpin Circus flash still 05",
                          pieceTitle: "light bleed",
                          fullDescription:
                            "Placeholder description for this frame. This note can later be replaced with a reading of smeared light and unstable navigation."
                        }
                      ]
                    },
                    {
                      id: "tide",
                      label: "tide",
                      cover: `${HAIRPIN_BASE}/stills/tide-01.jpg`,
                      slides: [
                        {
                          src: `${HAIRPIN_BASE}/stills/tide-01.jpg`,
                          alt: "Hairpin Circus tide still 01",
                          pieceTitle: "composure inside speed",
                          fullDescription:
                            "Placeholder description for this frame. This note can later be replaced with a reading of face, control, and interior tension."
                        },
                        {
                          src: `${HAIRPIN_BASE}/stills/tide-02.jpg`,
                          alt: "Hairpin Circus tide still 02",
                          pieceTitle: "attention held in profile",
                          fullDescription:
                            "Placeholder description for this frame. This note can later be replaced with a reading of profile framing and withheld intimacy."
                        },
                        {
                          src: `${HAIRPIN_BASE}/stills/tide-03.jpg`,
                          alt: "Hairpin Circus tide still 03",
                          pieceTitle: "interiority through glass",
                          fullDescription:
                            "Placeholder description for this frame. This note can later be replaced with a reading of reflection, enclosure, and filtered emotion."
                        },
                        {
                          src: `${HAIRPIN_BASE}/stills/tide-04.jpg`,
                          alt: "Hairpin Circus tide still 04",
                          pieceTitle: "drift toward impact",
                          fullDescription:
                            "Placeholder description for this frame. This note can later be replaced with a reading of diagonal movement and unresolved danger."
                        },
                        {
                          src: `${HAIRPIN_BASE}/stills/tide-05.jpg`,
                          alt: "Hairpin Circus tide still 05",
                          pieceTitle: "shared acceleration",
                          fullDescription:
                            "Placeholder description for this frame. This note can later be replaced with a reading of speed as proximity and emotional exchange."
                        }
                      ]
                    },
                    {
                      id: "snow",
                      label: "snow",
                      cover: `${HAIRPIN_BASE}/stills/snow-01.jpg`,
                      slides: [
                        {
                          src: `${HAIRPIN_BASE}/stills/snow-01.jpg`,
                          alt: "Hairpin Circus snow still 01",
                          pieceTitle: "engineering in climate",
                          fullDescription:
                            "Placeholder description for this frame. This note can later be replaced with a reading of traction, terrain, and machine control."
                        },
                        {
                          src: `${HAIRPIN_BASE}/stills/snow-02.jpg`,
                          alt: "Hairpin Circus snow still 02",
                          pieceTitle: "motion against blankness",
                          fullDescription:
                            "Placeholder description for this frame. This note can later be replaced with a reading of motion set against open, stripped-down land."
                        }
                      ]
                    },
                    {
                      id: "crash",
                      label: "crash",
                      cover: `${HAIRPIN_BASE}/stills/crash-01.jpg`,
                      slides: [
                        {
                          src: `${HAIRPIN_BASE}/stills/crash-01.jpg`,
                          alt: "Hairpin Circus crash still 01",
                          pieceTitle: "threshold of rupture",
                          fullDescription:
                            "Placeholder description for this frame. This note can later be replaced with a reading of collision pressure, glare, and the edge of failure."
                        },
                        {
                          src: `${HAIRPIN_BASE}/posters/hairpin-poster-1.jpg`,
                          alt: "Hairpin Circus racing clip poster frame",
                          pieceTitle: "anchor fragment",
                          mediaType: "video",
                          videoSrc: `${HAIRPIN_BASE}/clips/hairpin-prix.mp4`,
                          poster: `${HAIRPIN_BASE}/posters/hairpin-poster-1.jpg`,
                          fullDescription:
                            "Placeholder description for this video frame. This slot can later describe how the moving sequence confirms the film’s rhythm, sound, and roadway pressure."
                        }
                      ]
                    },
                    {
                      id: "ready",
                      label: "ready",
                      cover: `${HAIRPIN_BASE}/stills/ready-01.jpg`,
                      slides: [
                        {
                          src: `${HAIRPIN_BASE}/stills/ready-01.jpg`,
                          alt: "Hairpin Circus ready still 01",
                          pieceTitle: "aftermath enters the room",
                          fullDescription:
                            "Placeholder description for this frame. This note can later be replaced with a reading of restraint, aftermath, and consequence."
                        },
                        {
                          src: `${HAIRPIN_BASE}/stills/ready-02.jpg`,
                          alt: "Hairpin Circus ready still 02",
                          pieceTitle: "shock held inward",
                          fullDescription:
                            "Placeholder description for this frame. This note can later be replaced with a reading of inward reaction and emotional containment."
                        },
                        {
                          src: `${HAIRPIN_BASE}/stills/ready-03.jpg`,
                          alt: "Hairpin Circus ready still 03",
                          pieceTitle: "calm delivery, violent content",
                          fullDescription:
                            "Placeholder description for this frame. This note can later be replaced with a reading of composure colliding with catastrophe."
                        }
                      ]
                    }
                  ]
                }
              ]
            },
    
            {
              id: "ukraine-national-cinema",
              label: "ukrainian cinema",
              eyebrow: "national cinema project",
              title: "Ukraine. A National Cinema Project.",
              dek:
                "A deeper project body tracing Ukrainian cinema through early image-worlds, Soviet entanglement, folklore, rupture, and reassertion.",
              layout: [
                ["overview", "deck"],
                ["historical-line", "historical-line"],
                ["clip-foundations", "clip-entanglement"],
                ["ending-clip", "ending-clip"]
              ],
              modules: [
                {
                  id: "overview",
                  type: "film-analysis",
                  title: "project frame",
                  subtitle: "history, pressure, and reassertion",
                  media: {
                    type: "image",
                    src: `${UKRAINE_BASE}/man-w-a-cam.jpg`,
                    ariaLabel: "Camera and figure image for the Ukrainian cinema project"
                  },
                  claim:
                    "This project follows Ukrainian cinema as a layered national formation rather than a thin resistance summary. It moves from Dovzhenko’s early image-world through Soviet structures of production and pressure, into folklore, overlapping identities, rupture, satire, memory, and later forms of reassertion.",
                  bullets: [
                    "Soviet connection is treated as both condition and constraint -- a shared cinema space structured by uneven power, not a neutral inheritance.",
                    "The project refuses to collapse Ukrainian cinema into Russian cinema or a generic Soviet category even when institutions, circulation, and visual languages overlap.",
                    "Land, ritual, memory, and collective image-life persist across domination and historical upheaval, giving the cinema a continuity deeper than any one period label.",
                    "Later work is approached as recovery and reassertion -- not as a cinema appearing from nowhere after collapse, but as one reworking what endured beneath pressure."
                  ],
                  footer:
                    "The deck’s own movement -- The Ukraine Trilogy, the Soviet era and collective identity, and folklore and national identity -- supplies the spine for the whole section."
                },
                {
                  id: "deck",
                  type: "slideshow",
                  title: "project line",
                  description: "A deck-like image line built from the project material itself rather than an embedded slideshow.",
                  series: [
                    {
                      id: "foundations",
                      label: "foundations",
                      slides: [
                        {
                          src: `${UKRAINE_BASE}/stills/zvenygora-01.jpg`,
                          alt: "Still from Zvenygora",
                          pieceTitle: "myth, land, and origin",
                          fullDescription:
                            "The project opens with early Ukrainian cinema as an image-world of land, labor, myth, and collective life. Dovzhenko matters here not just as a canonical director, but as a way of seeing: the earth carries memory, bodies move within seasonal rhythm, and national cinema begins as visual relation before it becomes program or slogan."
                        },
                        {
                          src: `${UKRAINE_BASE}/stills/arsenal-01.jpg`,
                          alt: "Still from Arsenal",
                          pieceTitle: "collective life under historical force",
                          fullDescription:
                            "Even at the level of the early frame, private feeling and public crisis are fused. The image does not isolate national identity from upheaval; it shows identity being formed inside conflict, labor, and the pressure of modern history."
                        },
                        {
                          src: `${UKRAINE_BASE}/stills/earth-01.jpg`,
                          alt: "Still from Earth",
                          pieceTitle: "agrarian poetics",
                          fullDescription:
                            "Land is not backdrop here. It is inheritance, cosmology, and social ground. This is one of the key reasons the project keeps returning to Dovzhenko: later Ukrainian cinema repeatedly reactivates this bond between image, earth, collective life, and loss."
                        },
                        {
                          src: `${UKRAINE_BASE}/stills/blue-earth-01.jpg`,
                          alt: "Blue-toned Earth still",
                          pieceTitle: "the image after memory",
                          fullDescription:
                            "Even when recolored, reframed, or encountered later, the early image keeps functioning as a source. The point is not purity of origin but durability -- the survival of a visual grammar that later periods inherit under very different political names."
                        }
                      ]
                    },
                    {
                      id: "entanglement",
                      label: "soviet entanglement",
                      slides: [
                        {
                          src: `${UKRAINE_BASE}/stills/state-funeral-01.jpg`,
                          alt: "State Funeral still",
                          pieceTitle: "spectacle and collective identity",
                          fullDescription:
                            "The Soviet era expands scale, circulation, and institutional force while tightening ideological legibility. Collective identity becomes something staged as mass image, and cinema is pulled toward spectacle, pedagogy, and the managed visibility of belonging."
                        },
                        {
                          src: `${UKRAINE_BASE}/stills/well-just-you-wait.jpg`,
                          alt: "Well, Just You Wait still",
                          pieceTitle: "shared space, uneven control",
                          fullDescription:
                            "Shared animation and popular culture matter here because they complicate the map. Ukrainian cinema is not sealed off from Soviet forms; it is entangled with them. But entanglement is not equality. The cultural field is shared while authority over naming, prestige, and historical centrality remains uneven."
                        },
                        {
                          src: `${UKRAINE_BASE}/stills/neznayka-01.jpg`,
                          alt: "Neznayka still",
                          pieceTitle: "side stories and overlapping identities",
                          fullDescription:
                            "This is where the project widens beyond a single heroic line. Side stories, animation, and cross-regional production histories show how identity survives in lateral forms as well -- not only in major auteur work, but in the strange, popular, and half-overlooked edges of the archive."
                        },
                        {
                          src: `${UKRAINE_BASE}/stills/poma-01.jpg`,
                          alt: "Still associated with Sergei Parajanov's visual field",
                          pieceTitle: "ritual excess against flattening",
                          fullDescription:
                            "Figures like Parajanov belong at the hinge of this section because they reveal the instability of Soviet classification itself. Folklore, costume, ornament, and ritual image-life push against ideological simplification while still moving through the institutions of the period."
                        }
                      ]
                    },
                    {
                      id: "reassertion",
                      label: "reassertion / rupture",
                      slides: [
                        {
                          src: `${UKRAINE_BASE}/stills/ukrainian-costume.jpg`,
                          alt: "Ukrainian costume still",
                          pieceTitle: "folklore as persistence",
                          fullDescription:
                            "Folklore is not decorative in this project. It is one of the ways national cinema remembers itself across rupture -- through costume, ritual pattern, oral inheritance, and symbolic excess that keeps reappearing when official narratives shift."
                        },
                        {
                          src: `${UKRAINE_BASE}/stills/ukrainian-wedding.jpg`,
                          alt: "Ukrainian wedding still",
                          pieceTitle: "ritual, continuity, survival",
                          fullDescription:
                            "Wedding imagery matters because it binds private ceremony to collective continuity. The frame becomes a site where culture is performed, remembered, and handed forward -- not outside history, but stubbornly within it."
                        },
                        {
                          src: `${UKRAINE_BASE}/stills/mavka-01.jpg`,
                          alt: "Mavka still",
                          pieceTitle: "myth returns in new form",
                          fullDescription:
                            "Later Ukrainian cinema and animation do not simply abandon the old symbolic archive. They repurpose it. Myth, folklore, and land return under altered conditions, showing reassertion as development rather than nostalgic retreat."
                        },
                        {
                          src: `${UKRAINE_BASE}/stills/donbass-sausage-06.jpg`,
                          alt: "Donbass still",
                          pieceTitle: "satire after inheritance",
                          fullDescription:
                            "By the time the project reaches contemporary work, the tone can turn satirical, fractured, and brutal without severing itself from the earlier line. The cinema remembers what came before even while exposing the absurdity, violence, and residue of the present."
                        }
                      ]
                    }
                  ]
                },
                {
                  id: "historical-line",
                  type: "film-analysis-grid",
                  title: "historical line",
                  items: [
                    {
                      heading: "foundations",
                      copy:
                        "Dovzhenko anchors the earliest layer: agrarian space, collective life, and land as more than backdrop. Ukrainian cinema begins here as a poetic image-world in which earth, labor, myth, and social being are already fused."
                    },
                    {
                      heading: "soviet entanglement",
                      copy:
                        "The Soviet period expands resources and circulation while tightening ideological control. Cinema becomes a shared institutional field, but never an evenly governed one. Collective identity, censorship, and political pressure shape what can be seen, who can define it, and how it is remembered."
                    },
                    {
                      heading: "reassertion / rupture",
                      copy:
                        "Later Ukrainian cinema returns with fracture, memory, folklore, satire, and refusal. National cinema here is not simple aftermath. It is reassertion: a recovery of image, language, ritual, and historical continuity against erasure and flattening."
                    }
                  ]
                },
                {
                  id: "clip-foundations",
                  type: "film-analysis",
                  title: "clip study I",
                  subtitle: "ritual continuity",
                  media: {
                    type: "video",
                    src: `${UKRAINE_BASE}/clips/ukranian-wedding.mp4`,
                    poster: `${UKRAINE_BASE}/stills/ukrainian-wedding.jpg`,
                    ariaLabel: "Ukrainian wedding clip study"
                  },
                  claim:
                    "This supporting clip keeps the project close to ritual, land, and inherited symbolic life. Instead of treating culture as background, the sequence shows ceremony as a way cinema stores continuity -- bodily, visually, and collectively.",
                  bullets: [
                    "The force of the clip is in repetition, costume, and gesture: culture survives by being performed, not merely referenced.",
                    "It helps tie folklore to national identity without turning either into museum material or empty authenticity.",
                    "Placed after the historical line, it lets the earlier foundational grammar return as living practice rather than distant origin."
                  ],
                  footer:
                    "This card should read as support, not climax -- a reminder that continuity often survives through ritual form."
                },
                {
                  id: "clip-entanglement",
                  type: "film-analysis",
                  title: "clip study II",
                  subtitle: "rupture, street energy, and reassertion",
                  media: {
                    type: "video",
                    src: `${UKRAINE_BASE}/clips/ukraines-revolution.mp4`,
                    poster: `${UKRAINE_BASE}/stills/winter-fire-01.jpg`,
                    ariaLabel: "Ukraine's revolution clip study"
                  },
                  claim:
                    "This second support clip shifts the project into rupture. The frame becomes crowded with movement, collective force, and historical urgency, showing national cinema not as stable essence but as something reasserted in the midst of conflict.",
                  bullets: [
                    "It connects earlier collective image-life to a later, more exposed political moment without pretending the terms are identical.",
                    "The value of the clip is in pressure: bodies, public space, and national visibility all become unstable at once.",
                    "Seen beside the ritual card, it makes clear that continuity and rupture are not opposites here -- they are part of the same historical cinema line."
                  ],
                  footer:
                    "This is the sharper support card, where inherited identity has to pass through modern crisis and public confrontation."
                },
                {
                  id: "ending-clip",
                  type: "film-analysis",
                  title: "featured ending clip",
                  subtitle: "closing argument",
                  media: {
                    type: "image",
                    src: `${UKRAINE_BASE}/stills/donbass-sausage-03.jpg`,
                    ariaLabel: "Placeholder still for featured ending clip"
                  },
                  claim:
                    "The ending clip is where the whole project folds back through itself. What began with land, collective life, and visual inheritance returns under pressure as satire, memory, spectacle, and survival. Earlier histories are not left behind; they are repurposed inside a harsher present.",
                  bullets: [
                    "This final sequence should land as culmination, not example -- the project’s entire argument compressed into one late image-event.",
                    "Memory matters here because the frame carries earlier Soviet and Ukrainian image logics at once, then bends them into critique rather than obedience.",
                    "Satire and inheritance should coexist in the ending: the image can mock, wound, remember, and refuse without resolving into purity.",
                    "What survives at the close is not innocence, but persistence -- a national cinema still bearing historical weight while refusing disappearance."
                  ],
                  footer:
                    "Swap the final clip URL here when ready. For now, the card is built to hold the project’s strongest script and function as the closing thesis in motion."
                }
              ]
            }
            ]
          }
        }
      ]
    }
  ]
};

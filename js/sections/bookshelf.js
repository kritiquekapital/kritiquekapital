// ── The shelf: what the writing and film pages stand on ──────────────────────
// Its own tab in writing, under "shelf". Books and textbooks get cover cards like
// the world cinema ones; readings (essays, excerpts, articles, short stories,
// poems) get smaller paper cards. A row of filters picks a kind, and where it's
// cited. Drift can land on any single item.
//
// item: { id, kind, slug?, title, by, year?, form?, where?, line?, link?, cited }
//   kind   "book", "textbook" or "reading" (the filter uses it)
//   slug   books and textbooks only: names the cover, <covers>/<slug>.jpg
//          (make-covers.py makes them); with no cover yet, a blank cover shows
//          the title instead
//   form   what kind of reading it is ("excerpt", "essay", "poem"), or a
//          textbook's edition
//   where  where a reading ran ("Criterion", "in Film Form")
//   line   one line from you, shown under the item (empty hides it)
//   link   a free copy or the page itself (empty hides it)
//   cited  where it's cited: writing/<essay or take id>, film/<group>/<piece or
//          card>, or film/<group> for a whole film section
//
// To add one, copy a line in the right block. Keep ids stable once shared.

const SHELF_COVERS = "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/covers";

export const bookshelf = {
  group: "shelf",
  id: "bookshelf",
  label: "bookshelf",
  aim: "what the work stands on",
  type: "writing-shelf",
  title: "The Shelf",
  author: ".oCam",
  form: "reading",
  note: "The books, textbooks and readings my essays and film pages lean on, each linked to the pieces that cite it, plus a few others.",
  covers: SHELF_COVERS,
  books: [
    // books the essays cite
    { id: "book-huckleberry-finn", kind: "book", slug: "huckleberry-finn", title: "Adventures of Huckleberry Finn", by: "Mark Twain", year: "1884", line: "", link: "https://www.gutenberg.org/ebooks/76", cited: ["writing/real-pint-down-deeper-essay", "writing/take-it-dont-seem-natural"] },
    { id: "book-winesburg-ohio", kind: "book", slug: "winesburg-ohio", title: "Winesburg, Ohio", by: "Sherwood Anderson", year: "1919", line: "", link: "https://www.gutenberg.org/ebooks/416", cited: ["writing/take-hands", "writing/take-book-of-the-grotesque"] },
    { id: "book-things-they-carried", kind: "book", slug: "things-they-carried", title: "The Things They Carried", by: "Tim O’Brien", year: "1990", line: "", link: "", cited: ["writing/confronting-myth-essay"] },
    { id: "book-bloodlands", kind: "book", slug: "bloodlands", title: "Bloodlands", by: "Timothy Snyder", year: "2010", line: "", link: "", cited: ["writing/grown-in-blood-erased-from-earth-essay"] },
    { id: "book-technofeudalism", kind: "book", slug: "technofeudalism", title: "Technofeudalism", by: "Yanis Varoufakis", year: "2023", line: "", link: "", cited: ["writing/turk-in-the-machine-essay"] },
    { id: "book-planet-of-slums", kind: "book", slug: "planet-of-slums", title: "Planet of Slums", by: "Mike Davis", year: "2006", line: "", link: "", cited: ["writing/dont-you-want-to-leave-yet-essay", "writing/people-are-people-essay"] },
    { id: "book-golden-gulag", kind: "book", slug: "golden-gulag", title: "Golden Gulag", by: "Ruth Wilson Gilmore", year: "2007", line: "", link: "", cited: ["writing/people-are-people-essay"] },
    { id: "book-condition-of-the-working-class", kind: "book", slug: "condition-of-the-working-class", title: "The Condition of the Working Class in England", by: "Friedrich Engels", year: "1845", line: "", link: "https://www.marxists.org/archive/marx/works/1845/condition-working-class/", cited: ["writing/dont-you-want-to-leave-yet-essay", "writing/people-are-people-essay"] },
    { id: "book-capitalism-age-of-globalization", kind: "book", slug: "capitalism-age-of-globalization", title: "Capitalism in the Age of Globalization", by: "Samir Amin", year: "1997", line: "", link: "", cited: ["writing/turk-in-the-machine-essay", "writing/dont-you-want-to-leave-yet-essay"] },
    { id: "book-presentation-of-self", kind: "book", slug: "presentation-of-self", title: "The Presentation of Self in Everyday Life", by: "Erving Goffman", year: "1959", line: "", link: "", cited: ["writing/persona-essay"] },

    // books the film pages read
    { id: "book-from-caligari-to-hitler", kind: "book", slug: "from-caligari-to-hitler", title: "From Caligari to Hitler", by: "Siegfried Kracauer", year: "1947", line: "", link: "", cited: ["film/world-cinema/caligari"] },
    { id: "book-transcendental-style-in-film", kind: "book", slug: "transcendental-style-in-film", title: "Transcendental Style in Film", by: "Paul Schrader", year: "1972", line: "", link: "", cited: ["film/world-cinema/joan-of-arc", "film/world-cinema/tokyo-story"] },
    { id: "book-bazin-jean-renoir", kind: "book", slug: "bazin-jean-renoir", title: "Jean Renoir", by: "André Bazin", year: "1973", line: "", link: "", cited: ["film/world-cinema/rules-of-the-game"] },
    { id: "book-film-form", kind: "book", slug: "film-form", title: "Film Form", by: "Sergei Eisenstein", year: "1949", line: "", link: "https://archive.org/details/filmformessaysin00eise", cited: ["film/world-cinema/strike-1925", "film/world-cinema/battleship-potemkin-1925"] },
    { id: "book-our-films-their-films", kind: "book", slug: "our-films-their-films", title: "Our Films, Their Films", by: "Satyajit Ray", year: "1976", line: "", link: "", cited: ["film/world-cinema/pather-panchali-1955"] },
    { id: "book-sembene-interviews", kind: "book", slug: "sembene-interviews", title: "Ousmane Sembène: Interviews", by: "Annett Busch and Max Annas, eds.", year: "2008", line: "", link: "", cited: ["film/world-cinema/xala-1975", "film/world-cinema/moolaade-2004"] },
    { id: "book-khatyn", kind: "book", slug: "khatyn", title: "Khatyn", by: "Ales Adamovich", year: "1971", line: "", link: "", cited: ["film/world-cinema/come-and-see-1985"] },
    { id: "book-gomorrah", kind: "book", slug: "gomorrah", title: "Gomorrah", by: "Roberto Saviano", year: "2006", line: "", link: "", cited: ["film/world-cinema/gomorrah"] },
    { id: "book-city-of-god", kind: "book", slug: "city-of-god", title: "City of God", by: "Paulo Lins", year: "1997", line: "", link: "", cited: ["film/world-cinema/city-of-god-2002"] },
    { id: "book-women-without-men", kind: "book", slug: "women-without-men", title: "Women Without Men", by: "Shahrnush Parsipur", year: "1989", line: "", link: "", cited: ["film/world-cinema/women-without-men-2009"] },
    { id: "book-intersection", kind: "book", slug: "intersection", title: "Intersection", by: "Liu Yichang", year: "1972", line: "", link: "", cited: ["film/world-cinema/in-the-mood-for-love-2000"] },
    { id: "book-the-box", kind: "book", slug: "the-box", title: "The Box", by: "Marc Levinson", year: "2006", line: "", link: "", cited: ["film/world-cinema/logistics-2011"] },
    { id: "book-ukrainian-cinema", kind: "book", slug: "ukrainian-cinema", title: "Ukrainian Cinema: Belonging and Identity during the Soviet Thaw", by: "Joshua First", year: "2015", line: "", link: "", cited: ["film/ukraine"] },

    // on the shelf, not cited yet
    { id: "book-on-anarchism", kind: "book", slug: "on-anarchism", title: "On Anarchism", by: "Noam Chomsky", year: "2013", line: "", link: "", cited: [] },
    { id: "book-profit-over-people", kind: "book", slug: "profit-over-people", title: "Profit Over People", by: "Noam Chomsky", year: "1999", line: "", link: "", cited: [] },
    { id: "book-manufacturing-consent", kind: "book", slug: "manufacturing-consent", title: "Manufacturing Consent", by: "Edward S. Herman and Noam Chomsky", year: "1988", line: "", link: "", cited: [] },
    { id: "book-uprising", kind: "book", slug: "uprising", title: "Uprising", by: "Margaret Peterson Haddix", year: "2007", line: "", link: "", cited: [] },
    { id: "book-narrow-corridor", kind: "book", slug: "narrow-corridor", title: "The Narrow Corridor", by: "Daron Acemoglu and James A. Robinson", year: "2019", line: "", link: "", cited: [] },

    // textbooks
    { id: "text-thompson-russia-and-the-soviet-union", kind: "textbook", slug: "thompson-russia-and-the-soviet-union", title: "Russia and the Soviet Union: A Historical Introduction", by: "John M. Thompson", year: "2013", form: "7th edition", line: "", link: "", cited: ["writing/seeds-of-uprising-essay", "writing/all-power-to-whom-essay", "writing/grown-in-blood-erased-from-earth-essay", "writing/crying-at-technocracy-essay", "writing/on-clearance-essay", "film/ukraine"] },
    { id: "text-riasanovsky-history-of-russia", kind: "textbook", slug: "riasanovsky-history-of-russia", title: "A History of Russia", by: "Nicholas V. Riasanovsky and Mark D. Steinberg", year: "2011", form: "8th edition", line: "", link: "", cited: ["writing/crying-at-technocracy-essay"] },
    { id: "text-myers-social-psychology", kind: "textbook", slug: "myers-social-psychology", title: "Social Psychology", by: "David G. Myers", year: "2010", form: "10th edition", line: "", link: "", cited: ["writing/persona-essay"] },

    // readings in the essays and takes
    { id: "read-how-to-tell-a-true-war-story", kind: "reading", title: "How to Tell a True War Story", by: "Tim O’Brien", year: "1990", form: "short story", line: "", link: "https://www.ndsu.edu/pubweb/~cinichol/CreativeWriting/323/OBrienWarStory.pdf", cited: ["writing/confronting-myth-essay"] },
    { id: "read-where-are-you-going-where-have-you-been", kind: "reading", title: "Where Are You Going, Where Have You Been?", by: "Joyce Carol Oates", year: "1966", form: "short story", line: "", link: "https://www.ndsu.edu/pubweb/~cinichol/CreativeWriting/323/WhereAreYouGoing.htm", cited: ["writing/dressed-for-the-devil-essay"] },
    { id: "read-sanctuary", kind: "reading", title: "Sanctuary", by: "Nella Larsen", year: "1930", form: "short story", line: "", link: "https://standardebooks.org/ebooks/nella-larsen/short-fiction/text/sanctuary", cited: ["writing/take-sanctuary"] },
    { id: "read-bloodchild", kind: "reading", title: "Bloodchild", by: "Octavia E. Butler", year: "1984", form: "short story", line: "", link: "", cited: ["writing/take-bloodchild"] },
    { id: "read-the-story-of-an-hour", kind: "reading", title: "The Story of an Hour", by: "Kate Chopin", year: "1894", form: "short story", line: "", link: "https://www.katechopin.org/story-hour/", cited: ["writing/take-sympathy-story-of-an-hour"] },
    { id: "read-sympathy", kind: "reading", title: "Sympathy", by: "Paul Laurence Dunbar", year: "1899", form: "poem", line: "", link: "https://www.poetryfoundation.org/poems/46459/sympathy-56d22658afbc0", cited: ["writing/take-sympathy-story-of-an-hour"] },
    { id: "read-the-harlem-dancer", kind: "reading", title: "The Harlem Dancer", by: "Claude McKay", year: "1917", form: "sonnet", line: "", link: "https://poets.org/poem/harlem-dancer", cited: ["writing/take-harlem-dancer"] },
    { id: "read-the-lynching", kind: "reading", title: "The Lynching", by: "Claude McKay", year: "1920", form: "sonnet", line: "", link: "https://www.poetryfoundation.org/poems/56983/the-lynching", cited: ["writing/take-the-lynching"] },
    { id: "read-how-to-date-a-browngirl-blackgirl-whiteg", kind: "reading", title: "How to Date a Browngirl, Blackgirl, Whitegirl, or Halfie", by: "Junot Díaz", year: "1995", form: "short story", line: "", link: "", cited: ["writing/take-how-to-date"] },
    { id: "read-to-build-a-fire", kind: "reading", title: "To Build a Fire", by: "Jack London", year: "1908", form: "short story", line: "", link: "https://standardebooks.org/ebooks/jack-london/lost-face/text/to-build-a-fire", cited: ["writing/take-to-build-a-fire"] },
    { id: "read-mowing", kind: "reading", title: "Mowing", by: "Robert Frost", year: "1913", form: "poem", line: "", link: "https://poets.org/poem/mowing", cited: ["writing/take-frost-lowell"] },
    { id: "read-the-road-not-taken", kind: "reading", title: "The Road Not Taken", by: "Robert Frost", year: "1916", form: "poem", line: "", link: "https://poets.org/poem/road-not-taken", cited: ["writing/take-frost-lowell"] },
    { id: "read-the-captured-goddess", kind: "reading", title: "The Captured Goddess", by: "Amy Lowell", year: "1914", form: "poem", line: "", link: "https://poets.org/poem/captured-goddess", cited: ["writing/take-frost-lowell"] },
    { id: "read-the-lake", kind: "reading", title: "The Lake", by: "Edgar Allan Poe", year: "1827", form: "poem", line: "", link: "https://poets.org/poem/lake", cited: ["writing/take-the-lake"] },
    { id: "read-precarious-migrants", kind: "reading", title: "Precarious Migrants", by: "Susan Ferguson and David McNally", year: "2015", form: "article", where: "Socialist Register", line: "", link: "", cited: ["writing/turk-in-the-machine-essay", "writing/people-are-people-essay"] },
    { id: "read-to-make-live-or-let-die", kind: "reading", title: "To Make Live or Let Die?", by: "Tania Murray Li", year: "2009", form: "article", where: "Antipode", line: "", link: "", cited: ["writing/people-are-people-essay"] },
    { id: "read-palestinian-labor-flows-to-the-israeli-e", kind: "reading", title: "Palestinian Labor Flows to the Israeli Economy", by: "Leila Farsakh", year: "2002", form: "article", where: "Journal of Palestine Studies", line: "", link: "", cited: ["writing/people-are-people-essay"] },
    { id: "read-the-homestead-strike-and-the-weakening-o", kind: "reading", title: "The Homestead Strike and the Weakening of the First US National Paramilitary System", by: "Elaine S. Frantz", year: "2018", form: "article", where: "The Global South", line: "", link: "", cited: ["writing/people-are-people-essay"] },
    { id: "read-the-intuitive-psychologist-and-his-short", kind: "reading", title: "The Intuitive Psychologist and His Shortcomings", by: "Lee Ross", year: "1977", form: "article", where: "Advances in Experimental Social Psychology", line: "", link: "", cited: ["writing/persona-essay"] },
    { id: "read-the-home-owners-loan-corporation-and-the", kind: "reading", title: "The Home Owners Loan Corporation and the Redlining of Boyle Heights", by: "Caroline Luce", form: "article", where: "Jewish Histories in Multiethnic Boyle Heights", line: "", link: "", cited: ["writing/dont-you-want-to-leave-yet-essay", "writing/people-are-people-essay"] },
    { id: "read-mikhail-gorbachev-1931-2022-magnificent", kind: "reading", title: "Mikhail Gorbachev (1931–2022): Magnificent Achievements, Monumental Failures", by: "Mark Kramer", year: "2022", form: "essay", where: "Davis Center, Harvard", line: "", link: "https://daviscenter.fas.harvard.edu/insights/mikhail-gorbachev-1931-2022-magnificent-achievements-monumental-failures", cited: ["writing/on-clearance-essay"] },
    { id: "read-what-is-to-be-done", kind: "reading", title: "What Is to Be Done?", by: "Vladimir Lenin", year: "1902", form: "pamphlet", line: "", link: "", cited: ["writing/all-power-to-whom-essay"] },
    { id: "read-our-political-tasks", kind: "reading", title: "Our Political Tasks", by: "Leon Trotsky", year: "1904", form: "pamphlet", line: "", link: "", cited: ["writing/all-power-to-whom-essay"] },
    { id: "read-the-russian-revolution-luxemburg", kind: "reading", title: "The Russian Revolution", by: "Rosa Luxemburg", year: "1918", form: "pamphlet", line: "", link: "", cited: ["writing/all-power-to-whom-essay"] },
    { id: "read-the-workers-opposition", kind: "reading", title: "The Workers’ Opposition", by: "Alexandra Kollontai", year: "1921", form: "pamphlet", line: "", link: "", cited: ["writing/all-power-to-whom-essay"] },
    { id: "read-the-bolshevik-myth", kind: "reading", title: "The Bolshevik Myth", by: "Alexander Berkman", year: "1925", form: "excerpt", line: "", link: "", cited: ["writing/all-power-to-whom-essay"] },
    { id: "read-the-civil-war-in-france", kind: "reading", title: "The Civil War in France", by: "Karl Marx", year: "1871", form: "excerpt", line: "", link: "", cited: ["writing/all-power-to-whom-essay"] },

    // readings on the film pages
    { id: "read-a-statement-on-the-sound-film", kind: "reading", title: "A Statement on the Sound-Film", by: "Eisenstein, Pudovkin and Alexandrov", year: "1928", form: "manifesto", where: "in Film Form", line: "", link: "https://archive.org/details/filmformessaysin00eise", cited: ["film/world-cinema/melody-of-the-world-1929"] },
    { id: "read-kinoks-a-revolution", kind: "reading", title: "Kinoks: A Revolution", by: "Dziga Vertov", year: "1923", form: "manifesto", line: "", link: "https://publish.iupress.indiana.edu/read/film-makers-on-film-making/section/c57519e7-43ba-4c87-bb49-ccb3c3caa7a3", cited: ["film/world-cinema/man-with-a-movie-camera"] },
    { id: "read-from-the-notebooks-of-dziga-vertov", kind: "reading", title: "From the Notebooks of Dziga Vertov", by: "Dziga Vertov", form: "notebooks", where: "Artforum", line: "", link: "https://www.artforum.com/features/from-the-notebooks-of-dziga-vertov-213181/", cited: ["film/world-cinema/man-with-a-movie-camera"] },
    { id: "read-fascinating-fascism", kind: "reading", title: "Fascinating Fascism", by: "Susan Sontag", year: "1975", form: "essay", where: "The New York Review of Books", line: "", link: "https://www.nybooks.com/articles/1975/02/06/fascinating-fascism/", cited: ["film/world-cinema/triumph-of-the-will"] },
    { id: "read-bergmans-persona", kind: "reading", title: "Bergman’s Persona", by: "Susan Sontag", year: "1967", form: "essay", where: "Sight and Sound", line: "", link: "https://www.bfi.org.uk/sight-and-sound/features/original-triumphant-susan-sontag-persona", cited: ["film/world-cinema/persona"] },
    { id: "read-godard-and-counter-cinema-vent-dest", kind: "reading", title: "Godard and Counter Cinema: Vent d’Est", by: "Peter Wollen", year: "1972", form: "essay", line: "", link: "https://bfi-prog-notes.github.io/laura%20mulvey%3Cbr%3Ethinking%20through%20film/2025/11/24/vent-est", cited: ["film/world-cinema/weekend"] },
    { id: "read-bicycle-thief", kind: "reading", title: "Bicycle Thief", by: "André Bazin", year: "1949", form: "chapter", where: "in What Is Cinema? Volume II", line: "", link: "", cited: ["film/world-cinema/bicycle-thieves"] },
    { id: "read-the-caligari-chapter", kind: "reading", title: "The Caligari chapter", by: "Siegfried Kracauer", year: "1947", form: "chapter", where: "Partisan Review", line: "", link: "https://www.bu.edu/partisanreview/books/PR1947V14N2/HTML/files/assets/basic-html/page48.html", cited: ["film/world-cinema/caligari"] },
    { id: "read-my-film-m-a-factual-report", kind: "reading", title: "My Film M: A Factual Report", by: "Fritz Lang", year: "1931", form: "essay", where: "Criterion", line: "", link: "https://www.criterion.com/current/posts/1457-my-film-m-a-factual-report", cited: ["film/world-cinema/m-1931"] },
    { id: "read-the-aesthetics-of-hunger", kind: "reading", title: "The Aesthetics of Hunger", by: "Glauber Rocha", year: "1965", form: "manifesto", line: "", link: "https://internationaleonline.org/site/assets/files/73931/glauber-hunger.pdf", cited: ["film/world-cinema/the-turning-wind-1962"] },
    { id: "read-for-an-imperfect-cinema", kind: "reading", title: "For an Imperfect Cinema", by: "Julio García Espinosa", year: "1969", form: "manifesto", where: "Jump Cut", line: "", link: "https://www.ejumpcut.org/archive/onlinessays/JC20folder/ImperfectCinema.html", cited: ["film/world-cinema/memories-of-underdevelopment-1968"] },
    { id: "read-daney-de-baecque-ici-et-ailleurs", kind: "reading", title: "Daney and de Baecque on Ici et ailleurs", by: "Serge Daney and Antoine de Baecque", form: "excerpt", where: "Diagonal Thoughts", line: "", link: "https://www.diagonalthoughts.com/?p=1715", cited: ["film/world-cinema/here-and-elsewhere-1976"] },
    { id: "read-ici-et-ailleurs-the-backstory", kind: "reading", title: "Ici et ailleurs: The Backstory", by: "", form: "essay", where: "Senses of Cinema", line: "", link: "https://www.sensesofcinema.com/2022/forms-that-think-jean-luc-godard/ici-et-ailleurs-the-backstory/", cited: ["film/world-cinema/here-and-elsewhere-1976"] },
    { id: "read-the-impossible-temporality-of-revolution", kind: "reading", title: "The Impossible Temporality of Revolution and Cinema", by: "", form: "essay", where: "Senses of Cinema", line: "", link: "https://www.sensesofcinema.com/2025/enduring-frames-cinema-solidarity-palestinian-resistance/the-impossible-temporality-of-revolution-and-cinema-in-jean-luc-godard-and-anne", cited: ["film/world-cinema/here-and-elsewhere-1976"] },
    { id: "read-sans-soleil-the-full-narration", kind: "reading", title: "Sans Soleil, the full narration", by: "Chris Marker", year: "1983", form: "narration", line: "", link: "https://www.markertext.com/sans_soleil.htm", cited: ["film/world-cinema/sans-soleil-1983"] },
    { id: "read-every-common-sight", kind: "reading", title: "Every Common Sight", by: "", form: "essay", where: "Criterion", line: "", link: "https://www.criterion.com/current/posts/3798-the-apu-trilogy-every-common-sight", cited: ["film/world-cinema/pather-panchali-1955"] },
    { id: "read-constant-compass-uma-das-gupta-in-pather", kind: "reading", title: "Constant Compass: Uma Das Gupta in Pather Panchali", by: "", form: "essay", where: "Criterion", line: "", link: "https://www.criterion.com/current/posts/4535-constant-compass-uma-das-gupta-in-pather-panchali", cited: ["film/world-cinema/pather-panchali-1955"] },
    { id: "read-ballad-of-a-soldier", kind: "reading", title: "Ballad of a Soldier", by: "", form: "essay", where: "Criterion", line: "", link: "https://www.criterion.com/current/posts/201-ballad-of-a-soldier", cited: ["film/world-cinema/ballad-of-a-soldier-1959"] },
    { id: "read-i-am-cuba-the-filmmakers-who-came-in-fro", kind: "reading", title: "I Am Cuba: The Filmmakers Who Came In from the Cold", by: "", form: "essay", where: "Criterion", line: "", link: "https://www.criterion.com/current/posts/8451-i-am-cuba-the-filmmakers-who-came-in-from-the-cold", cited: ["film/world-cinema/i-am-cuba-1964"] },
    { id: "read-a-national-ukrainian-cinema", kind: "reading", title: "A national Ukrainian cinema", by: "", form: "essay", where: "AV Club", line: "", link: "https://www.avclub.com/cult-of-criterion-shadows-of-forgotten-ancestors-sergei-parajanov-anti-soviet-ukrainian-cinema", cited: ["film/world-cinema/shadows-of-forgotten-ancestors-1965"] },
    { id: "read-subversions-in-dovzhenkos-earth", kind: "reading", title: "Subversions in Dovzhenko’s Earth", by: "Romana M. Bahry", year: "2006", form: "article", where: "Harvard Ukrainian Studies", line: "", link: "", cited: ["film/ukraine"] },
    { id: "read-unveiled-yet-obscured", kind: "reading", title: "Unveiled Yet Obscured", by: "Spencer Grayson", form: "article", line: "", link: "https://journals.library.columbia.edu/index.php/TMR/article/view/891", cited: ["film/world-cinema/the-battle-of-algiers-1966"] },
    { id: "read-who-dressed-the-urban-bombers", kind: "reading", title: "Who Dressed the Urban Bombers?", by: "", form: "article", where: "Oxford History", line: "", link: "https://www.history.ox.ac.uk/articles/who-dressed-urban-bombers", cited: ["film/world-cinema/the-battle-of-algiers-1966"] },
    { id: "read-daisies-giggling-generals-one-and-two", kind: "reading", title: "Daisies: Giggling Generals, One and Two", by: "", form: "essay", where: "Criterion", line: "", link: "https://www.criterion.com/current/posts/7979-daisies-giggling-generals-one-and-two", cited: ["film/world-cinema/daisies-1966"] },
    { id: "read-the-velvet-and-the-worms-ester-krumbacho", kind: "reading", title: "The Velvet and the Worms: Ester Krumbachová’s Unsung Legacy", by: "", form: "essay", where: "Criterion", line: "", link: "https://www.criterion.com/current/posts/8090-the-velvet-and-the-worms-ester-krumbachova-s-unsung-legacy", cited: ["film/world-cinema/daisies-1966"] },
    { id: "read-tatis-democracy", kind: "reading", title: "Tati’s Democracy", by: "Jonathan Rosenbaum", form: "essay", line: "", link: "https://jonathanrosenbaum.net/2025/04/tatis-democracy/", cited: ["film/world-cinema/playtime-1967"] },
    { id: "read-playtime-style-of-comic-democracy", kind: "reading", title: "Playtime: Style of Comic Democracy", by: "", year: "2017", form: "essay", where: "Senses of Cinema", line: "", link: "https://www.sensesofcinema.com/2017/1967/playtime/", cited: ["film/world-cinema/playtime-1967"] },
    { id: "read-politics-and-subjectivity-memories-of-un", kind: "reading", title: "Politics and Subjectivity: Memories of Underdevelopment", by: "David Bordwell", year: "2019", form: "essay", where: "Observations on Film Art", line: "", link: "https://www.davidbordwell.net/blog/2019/05/19/politics-and-subjectivity-memories-of-underdevelopment-on-the-criterion-channel/", cited: ["film/world-cinema/memories-of-underdevelopment-1968"] },
    { id: "read-neither-for-the-revolution-nor-against-i", kind: "reading", title: "Neither for the Revolution nor Against It?", by: "", form: "essay", where: "Photogénie", line: "", link: "https://photogenie.be/neither-for-the-revolution-nor-against-it-the-subtle-radicalism-of-memories-of-underdevelopment/", cited: ["film/world-cinema/memories-of-underdevelopment-1968"] },
    { id: "read-touki-bouki-word-sound-and-power", kind: "reading", title: "Touki Bouki: Word, Sound, and Power", by: "", form: "essay", where: "Criterion", line: "", link: "https://www.criterion.com/current/posts/7309-touki-bouki-word-sound-and-power", cited: ["film/world-cinema/touki-bouki-1973"] },
    { id: "read-touki-bouki-mamb-ty-and-modernity", kind: "reading", title: "Touki Bouki: Mambéty and Modernity", by: "", form: "essay", where: "Criterion", line: "", link: "https://www.criterion.com/current/posts/2988-touki-bouki-mambety-and-modernity", cited: ["film/world-cinema/touki-bouki-1973"] },
    { id: "read-read-and-see-ales-adamovich-and-literatu", kind: "reading", title: "Read and See: Ales Adamovich and Literature Out of Fire", by: "", form: "essay", where: "Criterion", line: "", link: "https://criterion.com/current/posts/7006-read-and-see-ales-adamovich-and-literature-out-of-fire", cited: ["film/world-cinema/come-and-see-1985"] },
    { id: "read-close-up-prison-and-escape", kind: "reading", title: "Close-Up: Prison and Escape", by: "", form: "essay", where: "Criterion", line: "", link: "https://www.criterion.com/current/posts/1492-close-up-prison-and-escape", cited: ["film/world-cinema/close-up-1990"] },
    { id: "read-chungking-express-electric-youth", kind: "reading", title: "Chungking Express: Electric Youth", by: "", form: "essay", where: "Criterion", line: "", link: "https://www.criterion.com/current/posts/766-chungking-express-electric-youth", cited: ["film/world-cinema/chungking-express-1994"] },
    { id: "read-a-cantopop-dream-girls-first-film-reveri", kind: "reading", title: "A Cantopop Dream Girl’s First Film Reverie", by: "", form: "essay", where: "Criterion", line: "", link: "https://www.criterion.com/current/posts/6640-a-cantopop-dream-girl-s-first-film-reverie", cited: ["film/world-cinema/chungking-express-1994"] },
    { id: "read-amores-perros-the-dogs-that-heralded-the", kind: "reading", title: "Amores Perros: The Dogs That Heralded the Millennium", by: "", form: "essay", where: "Criterion", line: "", link: "https://www.criterion.com/current/posts/7226-amores-perros-the-dogs-that-heralded-the-millennium", cited: ["film/world-cinema/amores-perros-2000"] },
    { id: "read-making-a-scene-reflections-on-my-note-ca", kind: "reading", title: "Making a Scene: Reflections on My Note Card Method", by: "Alejandro G. Iñárritu", form: "essay", where: "Criterion", line: "", link: "https://www.criterion.com/current/posts/7598-making-a-scene-reflections-on-my-note-card-method", cited: ["film/world-cinema/amores-perros-2000"] },
    { id: "read-yi-yi-time-and-space", kind: "reading", title: "Yi Yi: Time and Space", by: "", form: "essay", where: "Criterion", line: "", link: "https://www.criterion.com/current/posts/429-yi-yi-time-and-space", cited: ["film/world-cinema/yi-yi-2000"] },
    { id: "read-yi-yi-around-the-world", kind: "reading", title: "Yi Yi Around the World", by: "", form: "essay", where: "Criterion", line: "", link: "https://www.criterion.com/current/posts/7405-yi-yi-around-the-world", cited: ["film/world-cinema/yi-yi-2000"] },
    { id: "read-shirin-neshat-interviews-shahrnush-parsi", kind: "reading", title: "Shirin Neshat interviews Shahrnush Parsipur", by: "", form: "interview", where: "ArtReview", line: "", link: "https://artreview.com/the-interview-shirin-neshat-shahrnush-parsipur/", cited: ["film/world-cinema/women-without-men-2009"] },
    { id: "read-interview-with-adra-and-abraham", kind: "reading", title: "Interview with Adra and Abraham", by: "", form: "interview", where: "Documentary", line: "", link: "https://documentary.org/node/40577", cited: ["film/world-cinema/no-other-land-2024"] },
    { id: "read-no-other-land-for-whom", kind: "reading", title: "“No Other Land” for Whom?", by: "", form: "essay", where: "MUBI Notebook", line: "", link: "https://mubi.com/en/notebook/posts/no-other-land-for-whom", cited: ["film/world-cinema/no-other-land-2024"] }
  ]
};

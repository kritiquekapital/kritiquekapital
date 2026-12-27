import { bookshelf } from "./bookshelf.js";


const imdaCapstone = {
  id: "imda-nonprofit-redesign",
  label: "neighbors in need",
  aim: "make trust intuitive",
  type: "writing-presentation",
  eyebrow: "integrated media design",
  title: "Neighbors In Need",
  dek: "Local Food. Local Help. Local Impact.",
  links: [
    { label: "project site", url: "https://sites.google.com/northshore.edu/non-profit-project/home" },
    { label: "gantt chart", url: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/imda-capstone/gantt-tasks.png" },
    { label: "slides", url: "https://docs.google.com/presentation/d/e/2PACX-1vTy_z4Kj8KrgTiU7m6rU1l5YCMgFlcQtSlHCJS_U1uWDLM34hYiUXFFTobyetQ-2fMqwi-jAiMD9351/pub" },
  ],
  author: ".oCam",
  form: "group project",
  subject: "A rebrand and outreach campaign for Neighbors In Need, a mobile food market serving Greater Lawrence",
  year: "2026",
  tags: ["design", "nonprofit", "branding", "web design", "project management", "gantt"],
  note: "The year-long group capstone for Integrated Media Design, with Adriana, Colin, and Terrence: research, branding, a style guide, prototypes, and a production schedule.",
  slides: [
    { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/imda-capstone/slide-01.png", alt: "Title – Neighbors In Need, Serving Greater Lawrence" },
    { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/imda-capstone/slide-02.png", alt: "Organization Mission & Vision" },
    { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/imda-capstone/slide-03.png", alt: "Statement – a change towards the consequences of poverty" },
    { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/imda-capstone/slide-04.png", alt: "Current Audience & Demographics" },
    { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/imda-capstone/slide-05.png", alt: "Current Marketing & Design Tools" },
    { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/imda-capstone/slide-06.png", alt: "Our Consistent Message" },
    { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/imda-capstone/slide-07.png", alt: "Messaging Style & Theme" },
    { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/imda-capstone/slide-08.png", alt: "SWOT on Marketing Tools" },
    { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/imda-capstone/slide-09.png", alt: "New Target Audience & Demographics" },
    { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/imda-capstone/slide-10.png", alt: "Message To Reach New Target Audience" },
    { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/imda-capstone/slide-11.png", alt: "Strategic Messaging Recommendations" },
    { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/imda-capstone/slide-12.png", alt: "Message Voice & Tone" },
    { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/imda-capstone/slide-13.png", alt: "Visual Identity Guide" },
    { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/imda-capstone/slide-14.png", alt: "Crafted Message" },
    { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/imda-capstone/slide-15.png", alt: "Call To Action – Volunteer. Donate. Deliver Hope." },
    { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/imda-capstone/slide-16.png", alt: "How Will We Measure Success" },
    { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/imda-capstone/slide-18.png", alt: "Design Concepts" },
    { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/imda-capstone/slide-19.png", alt: "Brochure Design – concept sketches" },
    { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/imda-capstone/slide-20.png", alt: "Web Design – concept sketches" },
    { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/imda-capstone/slide-21.png", alt: "App Design – concept sketches" },
    { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/imda-capstone/slide-22.png", alt: "Social Media Design – concept sketches" },
    { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/imda-capstone/slide-23.png", alt: "PSA – storyboard sketches" },
    { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/imda-capstone/slide-24.png", alt: "Team Members & Roles" },
    { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/imda-capstone/slide-25.png", alt: "Production Schedule & Task Timeline" },
    { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/imda-capstone/gantt-overview.png", alt: "Production Schedule at a Glance – six deliverables, Feb to May" },
    { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/imda-capstone/gantt-tasks.png", alt: "Production Schedule – every task by deliverable and team member" },
    { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/imda-capstone/slide-26.png", alt: "Production Considerations and Risk" },
    { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/imda-capstone/slide-27.png", alt: "Vendors & Social Media Marketing Strategy" },
    { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/imda-capstone/slide-28.png", alt: "Web Design Prototypes – Home" },
    { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/imda-capstone/slide-29.png", alt: "Web Design Prototypes – Services" },
    { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/imda-capstone/slide-30.png", alt: "Web Design Prototypes – Get Involved" },
    { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/imda-capstone/slide-31.png", alt: "Web Design Prototypes – Donate" },
    { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/imda-capstone/slide-32.png", alt: "App Design Prototypes – Home + Maps" },
    { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/imda-capstone/slide-33.png", alt: "App Design Prototypes – Donate + Services" },
    { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/imda-capstone/slide-34.png", alt: "Works Cited" }
  ]
};


export const writingSection = {
  title: "writing",
  kicker: "close reading, applied to anything worth arguing about.",
  modules: [
    {
      type: "writing-feature",
      entries: [
        {
          group: "arguments",
          label: "Globalization & Labor",
          aim: "build one argument from many sources",
          type: "writing-series",
          entries: [
            {
              id: "turk-in-the-machine-essay",
              label: "i.",
              fullLabel: "the turk in the machine",
              eyebrow: "globalization & labor",
              title: "The Turk in the Machine",
              dek: "On how capital's control over labor moved away from the worker's body, from the postwar migrant to the deportable migrant to the Kenyan data labeler who never leaves Nairobi.",
              author: ".oCam",
              form: "essay",
              subject: "Outsourced AI data labeling, migrant labor, and the border as an instrument of capital",
              year: "2026",
              tags: ["globalization",  "labor",  "artificial intelligence",  "migration",  "samir amin",  "political economy"],
              companion: {
                title: "Ha-He",
                by: "Just a Band",
                year: "2010",
                why: "A Nairobi band whose video became Kenya’s first viral hit. The machine in this essay works by keeping Nairobi out of sight; here is the city being seen.",
                src: "https://www.youtube.com/embed/_mG1vIeETHc",
                aspectRatio: "16 / 9"
              },
              note: "Part I of a series on globalization and labor, tracing how postwar capital took the whole person, neoliberal capital rented the worker, and the digital economy rents only the work.",
              sources: [
                { text: "Amin, Samir. “The Future of Global Polarization.” Capitalism in the Age of Globalization: The Management of Contemporary Society, Zed Books, 1997, pp. 1–11." },
                { text: "Ferguson, Susan, and David McNally. “Precarious Migrants: Gender, Race and the Social Reproduction of a Global Working Class.” Socialist Register 2015: Transforming Classes, edited by Leo Panitch and Greg Albo, vol. 51, Merlin Press, 2014, pp. 1–23." },
                { text: "Keogh, Olive. “Digital Economy: Low Pay, Long Hours, No Security.” The Irish Times, 28 Apr. 2017.", url: "https://www.irishtimes.com/business/work/digital-economy-low-pay-long-hours-no-security-1.3061867" },
                { text: "Perrigo, Billy. “Exclusive: OpenAI Used Kenyan Workers on Less Than $2 Per Hour to Make ChatGPT Less Toxic.” Time, 18 Jan. 2023.", url: "https://time.com/6247678/openai-chatgpt-kenya-workers/" },
                { text: "Pontin, Jason. “Artificial Intelligence, With Help From the Humans.” The New York Times, 25 Mar. 2007. Wayback Machine, 8 Jan. 2026.", url: "https://web.archive.org/web/20260108023839/https://www.nytimes.com/2007/03/25/business/yourmoney/25Stream.html" },
                { text: "Varoufakis, Yanis. Technofeudalism: What Killed Capitalism. Melville House, 2024." }
              ],
              body: [
                `More than 9,000 miles separate Nairobi from San Francisco, and that was the distance a strange question about Batman’s sidekick Robin had to travel: a Sama worker in Kenya, labeling an explicit story for OpenAI, asked OpenAI researchers whether its ambiguous consent should be classified as sexual violence (Perrigo). OpenAI’s reply, Perrigo notes, [[“if it ever came, is not logged.”]] That silence was no accident – it reveals how responsibility is designed to move down the chain of outsourcing. According to Time, OpenAI maintained that "Sama was responsible for managing the payment and mental health provisions for employees" (Perrigo). Yet no one in the chain answered for the work itself, leaving the responsibility of judgment with the worker who had no one left to ask. Value, meanwhile, moved in the opposite direction – OpenAI paid Sama $12.50 an hour for the project, while most of the labelers took home between $1.32 and $1.44, less than the $1.52 minimum wage for a Nairobi receptionist at the time (Perrigo). The Sama case is a late-stage symptom of what Samir Amin calls the "five monopolies" of the core: technology, finance, natural resources, media, and weapons of mass destruction (4-5). Technology and finance weigh heaviest here: as Western tech giants and AI firms lead technological innovation, they end up "subordinating the industries of the peripheries and reducing them to the role of subcontracting" (Amin 5). Susan Ferguson and David McNally show what that subordination costs workers: migrant precarity [[“is deliberate social policy”]] (5), and border enforcement exists "not principally to deport undocumented workers, but to deepen their condition of deportability" (6). Both describe what Amin calls "the disappearance of the link between the arena of reproduction and accumulation" (3). From the postwar migrant who had to cross a border, to the NAFTA-era migrant kept deportable, to the Kenyan labeler who never leaves Nairobi, capital’s control over labor has moved steadily away from the worker’s body, until the border no longer has to stop the worker at all – disposability that once required a deportation regime now requires only a cancelled contract.`,
                `In the postwar order, capital still needed the worker to physically arrive. Between 1945 and 1990, Amin describes both the "industrialization of the peripheries" and the "progressive dismantling of autocentric national production systems" (2). Ferguson and McNally describe how, after World War II, the major industrial economies became "systematic importers of labour-power," with migration following "in reverse" the routes of earlier colonization (5). Algerians went to France, Indians to Britain, and Mexicans to the United States, where immigrants made up five percent of the workforce by 1970 (Ferguson and McNally 5). This system still required the worker to cross the border and enter the receiving economy as a physical person – one who had to work, socialize, participate, and be governed somewhere. That presence cut both ways – making the worker controllable, but also visible: a neighbor, a coworker, a community member, a union member, someone who has rights and needs – schooling, housing, health – that the host state could not ignore without political backlash or lost output. In Amin’s terms, reproduction and accumulation still shared the same arena, and "political and social control" was still "defined precisely by the frontiers of this autocentred nation-state" (3). The border remained the primary point of control over labor – and, for the same reason, the place where workers could be seen, heard, and organized.`,
                `Neoliberalism changed that relationship by making capital increasingly mobile while making labor increasingly constrained. Amin names the architects of this order directly, calling for "the liquidation of the institutions presently running the global market (the so-called World Bank, the IMF, the World Trade Organization etc.)" (6). The border did not fade as globalization accelerated through the markets – it was repurposed to define who counts as a worker and who counts as a person. Whether a worker hoped to settle or planned to earn and return home, the system was built so capital paid only for the worker, never the person: remittances "doubly benefit capital," since the next generation was raised in Mexico, where U.S. and Canadian capital paid nothing (Ferguson and McNally 11). Those who did cross were kept removable. The H-2 program supplied "over 100,000 migrant labourers" each year under conditions "tantamount to bonded labour." In 2012 alone, the United States spent almost $12 billion on Customs and Border Protection, not "principally to deport undocumented workers," but to deepen their "condition of deportability" (Ferguson and McNally 6). The worker still arrived, but the ties that once made presence a source of power were cut short. A worker who can be deported tomorrow cannot easily organize today, and one who must leave when the contract ends never fully becomes a neighbor at all. As Ferguson and McNally put it, [[“with transiency, secondary citizenship status and labour immobility built into their contracts, all migrants have little leverage”]] (13). The border still let workers in, but only as workers – never fully as people. Postwar capital had to take the whole person; neoliberal capital learned to rent the worker.`,
                `Where neoliberal capital rented the worker, the digital economy learned to rent only the work – reaching labor without the worker ever arriving. Amazon announced this future years before AI made it ordinary. Its Mechanical Turk, launched in 2005, took its name from an eighteenth-century chess "automaton" that "concealed a human chess master," was marketed as "artificial artificial intelligence" (Pontin), and was summed up by Bezos himself as [[“humans as a service”]] (Keogh). None of this was concealed; the concealment was the product. The Sama workers labeling data for OpenAI show what that pitch looks like at scale. Workers in Kenya reported reading between 150 and 250 passages per nine-hour shift for a base salary of $170 a month, plus a $70 monthly bonus "due to the explicit nature of their work" (Perrigo) – a price placed on psychological harm, and exactly the system Amin describes, one that "devalues their productive work" (5). The United States spent nearly $12 billion in a single year to maintain deportability (Ferguson and McNally 6), while OpenAI's contracts with Sama, worth about $200,000, were wound down by a single Slack message from Sama's CEO (Perrigo). When the work ended, workers "were moved onto other lower-paying workstreams… others lost their jobs" (Perrigo). The worker no longer crosses the border; the labor does. And a worker who never arrives cannot be seen, heard, or organized – at most, they surface as a headline scrolling past on someone's feed, which is how this paper found them. Even that visibility cut against them: the Slack message came three days after Time exposed Sama's work for Facebook, and workers say they were told the story prompted the decision (Perrigo). Being seen did not protect them; it got them dropped. Ferguson and McNally describe capital's drive [[“to deny the (costly) humanity of real people”]] (17); here, distance is how that denial happens.`,
                `Across three eras, the same logic has only grown more efficient: postwar capital had to take the whole person, neoliberal capital rented the worker, and the digital economy rents only the work. Yanis Varoufakis argues that profit itself has given way to "cloud rent" (xi). For workers, though, he writes that cloud capital does [[“that which traditional, terrestrial, capital always did – perhaps a little more efficiently”]] (86). This is not a new system but the old one, unmasked; its border has simply been repurposed again – no longer holding workers in place, but keeping them out of sight. The original Turk concealed one chess master; artificial intelligence conceals the Global South – and, in time, the global workforce.`
              ]
            },
            {
              id: "dont-you-want-to-leave-yet-essay",
              label: "ii.",
              fullLabel: "don't you want to leave yet?",
              films: [{ slug: "here-and-elsewhere-1976", title: "Here and Elsewhere", year: "1976" }],
              eyebrow: "globalization & labor",
              title: "Don’t You Want to Leave Yet?",
              dek: "On how structural violence renders working-class communities expendable, read across slum fires in Manila, expulsions in Area C, and industrial zoning in Boyle Heights.",
              author: ".oCam",
              form: "essay",
              subject: "Displacement in Manila, the West Bank's Area C, and Boyle Heights, Los Angeles",
              year: "2026",
              tags: ["globalization",  "labor",  "displacement",  "social murder",  "mike davis",  "political economy"],
              companion: {
                title: "Intro to Shamstep",
                by: "47SOUL",
                year: "2015",
                why: "Named for 1947, the last year people could cross the Levant freely. A Palestinian-Jordanian band playing dabke on synths: arms linked, feet stomping the ground. Still there.",
                src: "https://www.youtube.com/embed/jgEiIXay4rY",
                aspectRatio: "16 / 9"
              },
              note: "Part II of a series on globalization and labor, on the names that make violence look like choice: accident, law, and zoning.",
              sources: [
                { text: "Amin, Samir. “The Future of Global Polarization.” Capitalism in the Age of Globalization: The Management of Contemporary Society, Zed Books, 1997, pp. 1–11." },
                { text: "Associated Press. “Israeli Government Quietly Sends More than $20 Million to Unauthorized West Bank Settler Outposts.” PBS NewsHour, 23 July 2024.", url: "https://www.pbs.org/newshour/world/israeli-government-quietly-sends-more-than-20-million-to-unauthorized-west-bank-settler-outposts" },
                { text: "Craige, Iris. “What the Lineage Fire Reveals about Land Use in Boyle Heights.” SAJE, 12 Aug. 2026.", url: "https://www.saje.net/what-the-lineage-fire-reveals-about-land-use-in-boyle-heights/" },
                { text: "Davis, Mike. “Slum Ecology.” Planet of Slums, Verso, 2006, pp. 121–50." },
                { text: "Engels, Friedrich. The Condition of the Working Class in England. 1845. Marxists Internet Archive.", url: "https://www.marxists.org/archive/marx/works/1845/condition-working-class/ch07.htm" },
                { text: "European Union. EU Annual Demolitions Report: 1 January – 31 December 2024. Office of the European Union Representative, 2025.", url: "https://www.eeas.europa.eu/sites/default/files/2025/documents/PALESTINE%20EU_annual%20demolitions%20report%201%20January%20%E2%80%93%2031%20December%202024%20-%20Ares%282025%2911345216.pdf" },
                { text: "González, Silvia R., et al. The Lineage Logistics Fire in Boyle Heights: Who Lives and Works in the Smoke Zone? UCLA Latino Policy and Politics Institute, 24 June 2026.", url: "https://latino.ucla.edu/research/lineage-logistics-fire-2026/" },
                { text: "Luce, Caroline. “The Home Owners Loan Corporation and the Redlining of Boyle Heights.” Jewish Histories in Multiethnic Boyle Heights, University of Southern California, 3 May 2018.", url: "https://scalar.usc.edu/hc/jewish-histories-boyle-heights/the-home-owners-loan-corporation-and-the-redlining-of-boyle-heights.5" },
                { text: "Molina, Alejandra. “Eastside Residents Are Feeling Sick from the Warehouse Fire Smoke, Even Though Officials Say It’s Not Dangerous.” The LA Local, 24 June 2026.", url: "https://thelalocal.org/?p=78095" },
                { text: "Norwegian Refugee Council. “West Bank: Settler Violence Forces Palestinians from Their Homes into Worsening Conditions.” NRC, 29 June 2026.", url: "https://www.nrc.no/news/2026/west-bank-settler-violence-forces-palestinians-from-their-homes-into-worsening-conditions" },
                { text: "Peace Now. “The Government Seeks to Transfer Hundreds of Millions of Shekels to Settlements, Including an Apparent NIS 50 Million for Violent Outposts and Farms.” Peace Now, 23 July 2026.", url: "https://peacenow.org.il/en?p=58376" },
                { text: "Pech, Chhandara, et al. The Lineage Logistics Fire in Boyle Heights: What Community Vulnerabilities Should an Equitable Emergency Response Account For? UCLA Latino Policy and Politics Institute, 30 June 2026.", url: "https://latino.ucla.edu/research/lineage-logistics-fire-2-2026/" },
                { text: "“Record Number of Illegal Palestinian Structures Demolished in Judea and Samaria.” Israel National News, 10 Aug. 2026.", url: "https://www.israelnationalnews.com/news/431496" },
                { text: "Tahhan, Zena. “Israeli Settlers, Military Accelerate Violent Expulsion of Palestinians Off Their Land in the West Bank.” Drop Site News, 7 Feb. 2026.", url: "https://www.dropsitenews.com/p/israel-west-bank-palestinian-displacement-settlers-bedouins-jordan-valley" },
                { text: "Urevich, Robin, and Aaron Cantú. “As Cold Storage Company Became Global Titan, Boyle Heights Fire Risks Piled Up.” LAist, 1 July 2026.", url: "https://laist.com/news/climate-environment/lineage-cold-storage-company-warehouse-boyle-heights-fire-risks" }
              ],
              body: [
                [
                  `Fidda Naasan’s family once lived off a water spring and open grazing land in the Jordan Valley of the occupied West Bank, raising the livestock their income depended on. In four years, Israeli settlers have driven them from their land twice, once after a settler drove an ATV over fifteen of their sheep. In December 2025, five masked settlers broke into Naasan’s room at 1:30 a.m. and beat her with pipes until she lost consciousness, shouting,`,
                  { quote: `“Don’t you want to leave?”`, by: `One of the settlers (Tahhan)` },
                  `She has refused to be displaced a third time.`
                ],
                `Her story is not an exception but a method. Across the West Bank, the clearing of Palestinians from Area C relies on violence that looks private but is backed by the state, another version of the pairing Mike Davis finds in the slum fires of Manila (127). Look closer to home, to Boyle Heights in Los Angeles, and a familiar system emerges. The tools differ – a kerosene-soaked cat loosed into a Manila slum (Berner qtd. in Davis 127), a bulldozer in Area C, a zoning map placing family homes next to warehouses in Boyle Heights (Craige) – but each makes visible what Friedrich Engels called "social murder," a killing that [[“does not seem what it is, because no man sees the murderer”]] (Engels, ch. 7). Structural violence renders working-class communities expendable; state violence, or state neglect, then clears or exposes them on the land global capital needs, and leaves them as labor it can use.`,
                `For Davis, the dangers of the slum are not natural; they are the price of admission. Squatters, he writes, "trade physical safety and public health for a few square meters of land," settling the swamps, floodplains, chemical dumps, and railroad sidings that no one else will claim, so that hazardous ground becomes "poverty’s niche in the ecology of the city" (121-22). Jeremy Seabrook finds the logic at its starkest in a Dhaka slum wedged between a toxic factory and a poisoned lake, where the site’s very danger offers [[“protection from rising land values”]] (qtd. in Davis 121). The poor are safe from eviction only where the land is worthless, and that safety lasts only as long as the land stays worthless. Davis files these conditions under "Unnatural Hazards" (122), and nowhere is this label more fitting than in his account of these fires. Slums, he argues, are "the world's premier fire ecology": flammable shacks, extreme density, and narrow lanes that fire trucks cannot enter make catastrophe nearly inevitable (127). Yet the fires [[“are often anything but accidents.”]] Rather than wait on courts or demolition orders, landlords and developers "prefer the simplicity of arson," and in Manila the most threatened slum sits "close to the docks where the container terminal is to be extended" (127). The structural hazard provides the cover; the deliberate act clears the land; and what replaces the slum is the infrastructure of global trade. In Manila, the fire is called an accident.`,
                `If Davis’s slum dwellers are safe only where the land is worthless, Palestinians in Area C have no such refuge, because the land there is anything but worthless. The Oslo Accords left Area C, more than 60 percent of the West Bank and nearly all of its farmland, grazing land, and water, under full Israeli control, while most of the West Bank’s three million Palestinians were confined to the crowded cities and villages of Areas A and B (Tahhan). The structural work was done by treaty; the state does the rest by permit. Israel rejects 99.3 percent of Palestinian building applications in Area C (European Union), forcing families to build without permission and then demolishing what they rebuild – a record 1,536 structures in 2025 alone (Norwegian Refugee Council). Bezalel Smotrich, the minister responsible for the Settlement Administration, boasts of establishing "104 new communities and 160 farms" for settlers while [[“declaring an uncompromising war against [the illegal] Arab takeover”]] ("Record Number"). Where Manila has fire, Area C has law, and its enforcer calls it war. Even the violence that looks private is not. In Manila the state merely looks away; here it pays, budgeting 75 million shekels for unauthorized settler outposts (Associated Press) under the heading of "security components" (Peace Now). When settlers drove the last residents out of Ras Ain al-Auja, they moved in with their own flocks almost immediately (Tahhan), and the beneficiary appeared as plainly as Manila’s container terminal. For Bedouin herders like the Naasans, the loss is not only a home but a livelihood: without land and water, self-sufficient producers become displaced workers, dependent on whatever livelihood remains in an ever-shrinking Palestinian state. In Area C, the expulsion is called law.`,
                `Closer to home, the same logic needs no bulldozer; a zoning map does the work. In 1939, federal appraisers gave Boyle Heights their lowest "red" rating, describing the neighborhood as [[“literally honeycombed with diverse and subversive racial elements,”]] and between 1943 and 1960, the freeways and housing projects built in and around it removed almost 3,000 dwellings and displaced some 10,000 residents (Luce). The map set the pattern that zoning would make permanent: existing warehouses and factories were allowed to remain beside homes and new ones kept arriving, until 26 percent of Boyle Heights was designated for industrial use, compared with eight percent of Los Angeles overall (Craige). On June 17, 2026, one of those warehouses – a 500,000-square-foot cold-storage facility owned by Lineage – caught fire and burned for eight days (Craige). Lineage is no neighborhood bodega; it operates 42 warehouses across California alone, part of a global cold chain that moves food around the world (Urevich and Cantú). The risk is local; the profits are not. The neighborhood breathing its smoke is 96 percent Latino, double the county’s share (Pech et al.), and the smoke zone is also a workplace: nearly 13,600 jobs sit inside it, two-thirds of them held by Latino workers (González et al.). As the fire smoldered, Mayor Karen Bass assured residents that [[“the air is not dangerous”]] (Molina). Now SAJE warns that rebuilding the warehouse as it was would simply reaffirm the old decision about who must live beside industrial risk (Craige). No landlord lit this fire, and no minister declared war; the decision was made on paper long ago, and it is being made again. This is Engels’s social murder in one of its purest forms, a harm that "does not seem what it is" because the murderer is a land-use designation. Davis’s poor settle on hazardous land because it is all they can afford; Palestinians in Area C are being driven from land they already call home; and in Boyle Heights, where redlining and freeways long ago did their work, those who remain live beside a hazard that is zoned onto them. In Boyle Heights, the hazard is called zoning.`,
                `In Manila, the fire is called an accident; in Area C, the expulsion is called law; in Boyle Heights, the hazard is called zoning. Each name answers the same question before it can be asked: why don’t they just leave? Davis’s squatters "chose" their hazard. The settler who beat Fidda Naasan asked the question outright. In Boyle Heights, no one needs to ask at all; the hazard arrives as a land-use designation, and living beside it looks like the residents’ decision. The more developed the system, the less force it needs, and the more easily its violence passes as its victims’ own choice. Read through Samir Amin’s division of core and periphery, the three cases trace a single geography: Manila is periphery cleared to serve the core’s trade, Area C is periphery being absorbed into an expanding core, and Boyle Heights is periphery the core keeps within itself (Amin 5). Leaving does not offer escape. Where the poor are pushed, they arrive as labor. Staying alone, as Boyle Heights shows, does not break the system; refusing its terms is where breaking it begins. When the settler demanded an answer, Naasan lied and promised to leave, just to make the beating stop (Tahhan). Her real answer is that she is still there.`
              ]
            },
            {
              id: "people-are-people-essay",
              label: "iii.",
              fullLabel: "people are people",
              films: [
                { slug: "louis-theroux-the-settlers-2025", title: "Louis Theroux: The Settlers", year: "2025" },
                { slug: "here-and-elsewhere-1976", title: "Here and Elsewhere", year: "1976" }
              ],
              eyebrow: "globalization & labor",
              title: "People Are People",
              dek: "On how a system sorts people by what they are worth to it, renaming them illegal, subversive, permitted, or terrorist, and, when it has no use for them, not people at all.",
              author: ".oCam",
              form: "essay",
              subject: "Reclassification, surplus labor, and dispossession in the West Bank, Gaza, and Boyle Heights",
              year: "2026",
              tags: ["globalization",  "labor",  "surplus population",  "dispossession",  "palestine",  "political economy"],
              companion: {
                title: "People Are People",
                by: "Depeche Mode",
                year: "1984",
                why: "Martin Gore wrote this song and hates it. Too plain, he says. People are people. Every name in this essay was invented to get around something that plain.",
                src: "https://www.youtube.com/embed/MzGnX-MbYE4",
                aspectRatio: "4 / 3",
 
                cue: [
                  {
                    paragraph: 6,
                    title: "مين إرهابي؟ (Who’s the Terrorist?)",
                    by: "DAM",
                    year: "2001",
                    why: "The first Palestinian rap crew, out of Lyd. Every name in this essay is handed down by a system. This one gets handed back, as a question.",
                    src: "https://www.youtube.com/embed/TcHRW14K2SM",
                    aspectRatio: "16 / 9"
                  },
                  {
                    paragraph: 7,
                    title: "أناديكم (I Call Out to You)",
                    by: "Ahmad Kaabour",
                    year: "1976",
                    why: "Kaabour was 19, with Lebanon's civil war just beginning, when he put music to this Tawfiq Ziad poem. A call to anybody who will answer.",
                    src: "https://www.youtube.com/embed/330BrIDDMPQ",
                    aspectRatio: "4 / 3"
                  },

                  { paragraph: -1, opener: true }
                ]
              },
              note: "Part III of a series on globalization and labor, on the names a system gives the people it needs and the people it does not. The title is borrowed from Depeche Mode.",
              sources: [
                { text: "Al-Labadi, Taher. “Palestinian Labor Mobility in the Colonial Context: The Economic Exploitation of Palestinian Workers by Israel.” Progressive International, 9 July 2024.", url: "https://progressive.international/wire/2024-07-09-palestinian-labor-mobility-in-the-colonial-context/en/" },
                { text: "Bureau of Labor Statistics. “Concepts and Definitions (CPS).” U.S. Bureau of Labor Statistics. Accessed 14 Dec. 2026.", url: "https://www.bls.gov/cps/definitions.htm" },
                { text: "Craige, Iris. “What the Lineage Fire Reveals about Land Use in Boyle Heights.” SAJE, 12 Aug. 2026.", url: "https://www.saje.net/what-the-lineage-fire-reveals-about-land-use-in-boyle-heights/" },
                { text: "Davis, Mike. “Slum Ecology.” Planet of Slums, Verso, 2006, pp. 121–50." },
                { text: "Engels, Friedrich. The Condition of the Working Class in England. 1845. Marxists Internet Archive.", url: "https://www.marxists.org/archive/marx/works/1845/condition-working-class/ch07.htm" },
                { text: "European Union. EU Annual Demolitions Report: 1 January – 31 December 2024. Office of the European Union Representative, 2025.", url: "https://www.eeas.europa.eu/sites/default/files/2025/documents/PALESTINE%20EU_annual%20demolitions%20report%201%20January%20%E2%80%93%2031%20December%202024%20-%20Ares%282025%2911345216.pdf" },
                { text: "“Europeans Reject Israeli Charges against Palestinian NGOs.” Associated Press, 12 July 2022.", url: "https://news.yahoo.com/europeans-reject-israeli-charges-against-175856152.html" },
                { text: "Farsakh, Leila. “Palestinian Labor Flows to the Israeli Economy: A Finished Story?” Journal of Palestine Studies, vol. 32, no. 1, 2002, pp. 13–27." },
                { text: "Ferguson, Susan, and David McNally. “Precarious Migrants: Gender, Race and the Social Reproduction of a Global Working Class.” Socialist Register 2015, vol. 51, 2015, pp. 1–23." },
                { text: "Frankel, Julia. “Israel’s Ben Gvir Advocates Killing ‘30 to 40’ People in Gaza Nightly While Speaking to Ex-Hostage.” Associated Press, 16 Aug. 2026.", url: "https://abcnews.com/International/wireStory/israels-ben-gvir-advocates-killing-30-40-people-135687845" },
                { text: "Frantz, Elaine S. “The Homestead Strike and the Weakening of the First US National Paramilitary System.” The Global South, vol. 12, no. 2, 2018, pp. 45–63." },
                { text: "Gilmore, Ruth Wilson. Golden Gulag: Prisons, Surplus, Crisis, and Opposition in Globalizing California. U of California P, 2007." },
                { text: "González, Silvia R., et al. The Lineage Logistics Fire in Boyle Heights: Who Lives and Works in the Smoke Zone? UCLA Latino Policy and Politics Institute, 24 June 2026.", url: "https://latino.ucla.edu/research/lineage-logistics-fire-2026/" },
                { text: "Institute on Taxation and Economic Policy. “Tax Payments by Undocumented Immigrants.” ITEP, 30 July 2024.", url: "https://itep.org/undocumented-immigrants-taxes-2024/" },
                { text: "“Israel Warns Hizbullah War Would Invite Destruction.” Ynetnews, Reuters, 3 Oct. 2008.", url: "https://www.ynetnews.com/articles/0,7340,L-3604893,00.html" },
                { text: "“Israeli Government Quietly Sends More than $20 Million to Unauthorized West Bank Settler Outposts.” PBS NewsHour, Associated Press, 23 July 2024.", url: "https://www.pbs.org/newshour/world/israeli-government-quietly-sends-more-than-20-million-to-unauthorized-west-bank-settler-outposts" },
                { text: "Juravich, Tom, et al. The Social and Economic Costs of Illegal Misclassification, Wage Theft and Tax Fraud in Residential Construction in Massachusetts. Labor Center Working Paper Series, U of Massachusetts Amherst, 28 June 2021." },
                { text: "Leyva, Yolanda C. Review of Decade of Betrayal: Mexican Repatriation in the 1930s, by Francisco E. Balderrama and Raymond Rodriguez. H-LatAm, H-Net Reviews, June 1996.", url: "https://www.h-net.org/reviews/showrev.php?id=463" },
                { text: "Li, Tania Murray. “To Make Live or Let Die? Rural Dispossession and the Protection of Surplus Populations.” Antipode, vol. 41, no. S1, 2009, pp. 66–93." },
                { text: "“Longer Run FOMC Summary of Economic Projections for the Civilian Unemployment Rate, Central Tendency, Midpoint.” FRED, Federal Reserve Bank of St. Louis, 9 Dec. 2026.", url: "https://fred.stlouisfed.org/series/UNRATECTMLR" },
                { text: "Louis Theroux: The Settlers. Presented by Louis Theroux, directed by Josh Baker, BBC, 2025." },
                { text: "Luce, Caroline. “The Home Owners Loan Corporation and the Redlining of Boyle Heights.” Jewish Histories in Multiethnic Boyle Heights, University of Southern California, 3 May 2018.", url: "https://scalar.usc.edu/hc/jewish-histories-boyle-heights/the-home-owners-loan-corporation-and-the-redlining-of-boyle-heights.5" },
                { text: "“Main Thing Stopping Gaza Emigration Is Host Countries, Netanyahu Says.” The Jerusalem Post, May 2025.", url: "https://www.jpost.com/israel-news/politics-and-diplomacy/article-853568" },
                { text: "“Meetings with The Settlers and Those They Impact.” BBC. Accessed 14 Dec. 2026.", url: "https://www.bbc.co.uk/programmes/articles/5GDgjkgSs3X8B4mJFTK6S4r/meetings-with-the-settlers-and-those-they-impact" },
                { text: "Mellor, Sophie. “5 Years at 6% Unemployment or 1 Year at 10%: That’s What Larry Summers Says We’ll Need to Defeat Inflation.” Fortune, 21 June 2022.", url: "https://fortune.com/2022/06/21/larry-summers-calls-for-high-unemployment-to-curb-inflation/" },
                { text: "“Nine EU States Reject Israeli Ban on 6 Palestinian NGOs for Terror Ties.” The Jerusalem Post, 12 July 2022.", url: "https://www.jpost.com/international/article-711900" },
                { text: "Norwegian Refugee Council. “West Bank: Settler Violence Forces Palestinians from Their Homes into Worsening Conditions.” NRC, 29 June 2026.", url: "https://www.nrc.no/news/2026/west-bank-settler-violence-forces-palestinians-from-their-homes-into-worsening-conditions" },
                { text: "Powell, Jerome H. “Monetary Policy and Price Stability.” Board of Governors of the Federal Reserve System, 26 Aug. 2022.", url: "https://www.federalreserve.gov/newsevents/speech/powell20220826a.htm" },
                { text: "“Record Number of Illegal Palestinian Structures Demolished in Judea and Samaria.” Israel National News, 10 Aug. 2026.", url: "https://www.israelnationalnews.com/news/431496" },
                { text: "Sharon, Jeremy. “Ben Gvir Says 10,000 Assault Rifles Purchased for Civilian Security Teams.” The Times of Israel, 10 Oct. 2023.", url: "https://www.timesofisrael.com/ben-gvir-says-10000-assault-rifles-purchased-for-civilian-security-teams/" },
                { text: "Tahhan, Zena. “Israeli Settlers, Military Accelerate Violent Expulsion of Palestinians Off Their Land in the West Bank.” Drop Site News, 7 Feb. 2026.", url: "https://www.dropsitenews.com/p/israel-west-bank-palestinian-displacement-settlers-bedouins-jordan-valley" }
              ],
              body: [
                [
                  { quote: `“Not just those who pose an immediate threat – there are people there who are not worthy of life. They shouldn’t live. They’re not even people.”`, lead: true },
                  `The speaker was not some anonymous extremist but Itamar Ben-Gvir, Israel’s National Security Minister and a member of its security cabinet, explaining on a former hostage’s podcast in August 2026 why Israel should kill “30 to 40” people in Gaza every night (Frankel). What is striking is not the violence he proposes but that he hides nothing. When Friedrich Engels called the slow killing of the working class “social murder,” the crime was hidden by a lie told about the killing: it [[“does not seem what it is, because no man sees the murderer”]] (Engels, ch. 7). In Ben-Gvir’s sentence, the lie is told about the killed. The murderer no longer hides, because the victim has been reassigned: no longer a person, and so no longer murdered. The lie has not disappeared; it has changed who bears it. The same decision is usually made in a gentler voice. In 2022, then-Fed chair Jerome Powell told an audience of economists that bringing inflation down would require “softer labor market conditions,” which would [[“bring some pain to households and businesses”]] (Powell). Softer conditions meant people losing their jobs; the pain was theirs. Ben-Gvir names a nightly quota of the dead; the Federal Reserve names a rate of the jobless. No one calls the second one violence. The two men speak in different registers and to very different ends, but both describe the same managerial act: sorting people by what they are worth to a system. Before a system can discard people, it must decide what they are for.`
                ],
                `Two voices from the West Bank show how that decision is carried out: who takes the land, who is left to work it, and who must carry the lie. In Louis Theroux: The Settlers, Ari Abramowitz, a Texas-born settler and founder of Arugot Farm, explains that in “the Arab way of thinking,” a war is won by taking territory; when Theroux suggests that this is what Abramowitz himself is doing, he answers, [[“That’s what I aspire to do”]] (00:00:30). Fidda Naasan, a Bedouin herder whose family lived from a spring and open grazing land until settlers drove them off twice in four years, faced that aspiration from the other side. When masked settlers beat her in her home, demanding “Don’t you want to leave?”, she [[“lied and told him I would leave just so he would stop beating me”]] (Tahhan). The lie the system needs is spoken by its victim. The question, then, is how dispossession produces and disciplines labor, and what becomes of those it cannot use. In this essay, I argue that the system these voices reveal manages people as a pool of labor and grants their humanity according to use. Reclassification is the hinge between structural and state violence: it renames people as illegal, subversive, permitted, or terrorist to assign each a place on the land it has taken and in the labor it needs, and it renames the surplus – not the unable, but the unneeded – as not human at all. That the settler needed her to say she would leave shows what the system wants most from those it dispossesses: not only their land, but their silence, their compliance, their acceptance of the names it gives them.`,
                `The reclassification this essay traces rests on an older division: between the labor a system needs and the surplus it can spare. Marx called that surplus the “reserve army of labor,” a population kept outside work so it can be drawn in or released as capital requires (qtd. in Gilmore 71). The system does not throw its surplus in the bin; it keeps it on file, under different names. In the United States it is filed as a statistic. The Fed treats a long-run unemployment rate of about four percent, roughly seven million people, as “normal” (“Longer Run”), and the Bureau of Labor Statistics stops counting “discouraged workers,” those who want work but have given up looking, as unemployed at all. The people remain; only their drawer changes. Across the Global South it is filed as a place: Mike Davis shows the poor made to “trade physical safety and public health for a few square meters of land” (121–22), on floodplains and dumps whose dangers come not from nature but from who is permitted to live where (122). And when the land beneath it is wanted, the file is burned: slum fires, Davis writes, are often “anything but accidents,” and in Manila, landlords prefer to call the practice [[“hot demolition”]] (127). In the occupied West Bank it is filed under a permit, in what Leila Farsakh calls “de facto labor reserves” (14), where entry is set “not on the basis of supply and demand but according to unilaterally defined Israeli security considerations” (19). A market reserve answers to demand; this one answers to the gate, and it still does: after October 7, 2023, Israel revoked roughly 160,000 West Bank permits at once, nearly a fifth of the workforce (Al-Labadi). A number, a neighborhood, a permit: three drawers of the same filing cabinet. Before anyone is renamed “illegal,” “terrorist,” or “not even people,” they have already been counted as surplus; the names that follow decide only what will be done with them.`,
                `The first renaming converts land into labor: by declaring Palestinian homes illegal, the system separates producers from the land and turns them into a workforce for the settlements built on it. Israel rejects 99.3 percent of Palestinian building applications in Area C (European Union), forcing families to build without permission and then demolishing what they rebuild – a record 1,536 structures in 2025 alone (Norwegian Refugee Council). The demolition removes the home, not the worker. Meanwhile Bezalel Smotrich, the minister responsible for the Settlement Administration, boasts of establishing [[“104 new communities and 160 farms”]] for settlers while “declaring an uncompromising war against [the illegal] Arab takeover” (“Record Number”). One people’s homes are illegal; the other’s farms are communities. The word decides who keeps the land and who is left to work it. The method is older than the state that uses it. Under British rule, Taher Al-Labadi writes, the confiscation of property and the means of production “turned the Palestinian producers into cheap available labor,” a path that “continued after 1948, as well as 1967.” What sets the West Bank apart is where that labor goes. Tania Murray Li finds that in colonial Asia, the plantations that seized land “seldom employed the same people they displaced,” importing workers from afar instead, a pattern that continues today (71, 73–74). In the West Bank, the dispossessed are kept close: settlement “growth has long depended on the supply of cheap Palestinian labor” (Farsakh 16), and the same construction that “maintained a demand for West Bank workers” also “maximized Israel’s appropriation of Palestinian land” (24). The Naasans once lived from a spring and their own flocks; stripped of both, families like theirs are left to sell their labor to the settlements that took the land. What looks like a choice to work is the only choice left. Dispossession does not discard the dispossessed; it converts them.`,
                `The second renaming sorts a neighborhood. In 1939, federal appraisers gave Boyle Heights their lowest rating, describing it as [[“literally honeycombed with diverse and subversive racial elements,”]] and the freeways and housing projects that followed removed almost 3,000 dwellings and displaced some 10,000 residents (Luce). In the same decade, those “subversive elements” learned how quickly conversion could be revoked. After years of recruiting Mexicans as cheap, temporary labor, employers and governments redefined even Mexican Americans as “foreigners” and pushed out roughly a million people during the Depression, then recruited Mexican workers again when World War II brought a labor shortage (Leyva 1–2, 4). In the 1930s, citizenship was no protection; today the sorting is done by status. Citizens are converted; the undocumented work in the same zone and remain removable, part of a reserve that, as Gilmore writes of California, voters wanted “contained, if not deported,” while employers profited from “undocumented workers’ political powerlessness” (77). The converted, meanwhile, never leave the zone. Twenty-six percent of Boyle Heights is zoned for industry, against eight percent of Los Angeles (Craige), and when a 500,000-square-foot cold-storage warehouse burned there for eight days in June 2026, two-thirds of the 13,600 jobs inside its smoke zone were held by Latino workers (Craige; González et al.). Davis’s poor “trade” safety for land; in Boyle Heights, the map made the trade before anyone arrived. Gilmore identifies this as racism: “the state-sanctioned or extralegal production and exploitation of group-differentiated vulnerability to premature death” (28), carried out through “locally unwanted land uses” that “accelerate the mortality” of working people (247). Here, too, the system has its alibi. Boyle Heights offers what the American Dream promises immigrants: work, a home, a foothold. It simply offers them inside the zone the appraisers once called “subversive.” Conversion and hazard come from the same building: the warehouse that hires them is the warehouse that fills their lungs with smoke. If the West Bank’s conversion has a future, Boyle Heights may already show it.`,
                `Status sorts Boyle Heights; in the West Bank, status is a paper, and the paper is only as good as the stamp on it. The third renaming is “permitted,” and the permit is the system’s paper in both senses: the document that admits the worker and the cover that makes the arrangement look like ordinary employment. Israel made settlement permits easier to obtain than permits for Israel, open to men over eighteen whether married or not, and cheaper for employers, who owed no social security benefits worth 25 to 30 percent of gross wages (Farsakh 19). The discount persists: by Al-Labadi’s estimate, a Palestinian worker today is paid 50 to 75 percent of what an Israeli worker earns for the same job. Each permit waits on a security check and an “approval” that the security service or employer “can cancel… at any time” (Al-Labadi). Conversion here is revocable by design: the stamp can be withdrawn at will, as October 7 showed when 160,000 permits disappeared at once. A worker who can lose the stamp tomorrow does not refuse the shift today: a supervision that is “always temporary,” Al-Labadi argues, keeps the workforce “more available and ready for work.” Those denied the stamp buy it from brokers at up to a third of a salary, or work without it and are renamed once more, from “permitted” back to “illegal.” Ferguson and McNally find the same instrument in Canada, where temporary work permits leave migrants “meant to be fully disposable” (7). But the comparison has a limit. A Canadian guest worker can be sent home; a Palestinian worker is already home. The workforce, Al-Labadi insists, [[“is neither migrant nor expatriate, but rather colonized”]]: the permit makes people migrants on their own land. And here the lie returns. Without the stamp, the worker is illegal to Israel; with it, after 1996, the worker was illegal to the Palestinian Authority, which declared settlement work unlawful, and “many workers began to conceal their employment” (Farsakh 18). Like Naasan, the worker speaks the lie the system needs, not a promise to leave but a denial of having worked at all. The system tells the opposite lie, citing Palestinian employment as proof of the occupation’s “positive impact on the Arab economy” (Al-Labadi). The worker hides the work; the occupation advertises it. Between the two lies, the labor is taken and the person disappears.`,
                `When silence is purchased with permits, speech is punished with a name: the fourth renaming, “terrorist.” Before the name comes the warning. The permit system, Al-Labadi notes, allows “sanctions on any worker participating in a union or any political activity,” leaving whole villages wary of a “security ban.” In 2021, the warning became the name: Israel designated six Palestinian groups as terrorist organizations, among them the Union of Agricultural Work Committees, a farmers’ union, citing ties to the Popular Front for the Liberation of Palestine. Israel pointed to the indictment of the union’s finance director over a deadly 2019 attack (“Nine EU States”), but nine European governments saw “no substantial evidence” against the groups themselves (“Europeans Reject”). Whatever one employee did, the name fell on the farmers, Palestinians who still work their own land, the very people the first renaming is meant to convert. Applied to a union, “terrorist” replaces labor’s own vocabulary: a strike becomes an attack, a union a cell, a sympathizer a supporter, and the strikebreaker becomes security. The label does not describe the conflict; it moves it from the workplace to the security cabinet. The label, once again, is older than the state that uses it. In 1878, Allan Pinkerton cast strikers as carrying “a penchant for foreign terrorism,” so that “the only voice the striking worker was capable of was an irrational and dangerous one” (Frantz 49, 48). Pinkerton had to persuade his readers; a designation needs no readers. In the West Bank, joining a union is not a risk but evidence. The name makes the threat; the gun exists to neutralize it. In 1892, Carnegie Steel brought three hundred armed Pinkertons to Homestead to break a strike, hiring an agency “fast on its way to becoming the paramilitary equivalent to Standard Oil or Carnegie Steel” (Frantz 46), whose detectives [[“were armed narrators: making meaning at gunpoint”]] (51). The Pinkerton carried both. Afterward, Congress barred the federal government from hiring any Pinkerton “or similar agency” (60). Israel runs the reverse, budgeting 75 million shekels for “security equipment” for what it called “young settlements,” unauthorized outposts under a gentler name (“Israeli Government”). At Homestead the Pinkertons came for the workers; in the West Bank the homesteaders do the Pinkertons’ work, the private army no longer hired but democratized and armed by Itamar Ben-Gvir himself, whose ministry bought ten thousand rifles for civilian security teams, West Bank settlements among them (Sharon). The minister who wants thirty to forty Gazans killed each night is also the one handing out the guns. Security names the settler’s farm; terror names the farmers’ union. Naasan’s “yes” was the only answer the system would accept. Refusal would have been given a different name.`,
                [
                  `Those the system has no use for are not made illegal, subversive, permitted, or terrorist; they are made nobody. Gaza was severed first: by 2000, Farsakh found, its labor links with Israel had been cut, leaving “a de facto labor reserve without access to the Israeli economy” (24). A reserve no one draws on is no longer a reserve; it is a surplus waiting to be named. Tania Murray Li describes this condition, in which places [[“are useful, but the people are not”]] (69), and calls what follows letting die: “a stealthy violence,” “not a media event, like a massacre” (67), the quiet fate of people with little relevance to capital. Here Li’s account reaches its limit, because Gaza is not stealthy. Li’s surplus can be ignored because no one wants the ground it stands on; Gaza’s cannot, because the ground is wanted. Farsakh is right that Israel’s interest is “mainly territorial, not economic” (15), but the territorial and the economic meet in the name: labor decides that the people are unneeded, territory decides that they are in the way, and reclassification turns the two into a threat. In 2008, Gadi Eisenkot, then head of Israel’s Northern Command, said of the Lebanese villages his forces would strike: [[“From our standpoint, these are not civilian villages, they are military bases”]] (“Israel Warns”). Once a village is a base, let die becomes make die (Li 88n1). Israel presents such force as deterrence and, since the Hamas attack of October 7, as self-defense. Whatever its stated aim, its effect is to unbuild a place’s means of living, and a people stripped of livelihood is pushed to leave. In 2025, Prime Minister Netanyahu told lawmakers behind closed doors,`,
                  { quote: `“We are destroying more and more homes, they have nowhere to return to. The only inevitable outcome will be the desire of Gazans to emigrate.”`, by: `Benjamin Netanyahu, 2025 (“Main Thing”)` },
                  `The destruction is his; the desire is assigned to them. Like Naasan’s “yes,” the departure is scripted as the victim’s own choice, the same accounting the Bureau of Labor Statistics applies to the discouraged worker: one who stops looking is not counted as failed but as gone, and every such exit improves the rate. Here too, the leaving is recorded and the reason is not. The land is wanted, the people are not, and Ben-Gvir, who sees “all of Gaza as ours,” gives the surplus its final name: [[“not even people”]] (Frankel). Humanity, granted according to use, is withdrawn when the use runs out.`
                ],
                `Behind every name sits the same menu: two items, no substitutions. The first is conversion into labor, slow and polite, carried out through structural violence; the second is removal, fast and blunt, carried out through state violence. Reclassification decides who is offered which, and it decides by two questions: whether the labor is wanted, and whether the land is. The names, then, do not describe; they prescribe. When a people is renamed, ask not what they have done but what of theirs is wanted – their labor, their land, both, or neither. Yet what the names prescribe arrives dressed as choice: Davis’s poor “trade” safety for land, the herder accepts the only work left, the immigrant takes the American Dream beside the warehouse, the worker buys the stamp or works without it, Naasan says yes, and Gazans “desire” to emigrate. The polite register keeps a menu too. In 2022, former Treasury Secretary Lawrence Summers told an audience in London that controlling inflation would take [[“two years of 7.5% unemployment or five years of 6% unemployment or one year of 10% unemployment”]] (Mellor); those who order are never those who pay. The menu is held up from above by consent and from below by compliance. Ben-Gvir needs a cabinet and an army that agree, and Powell needs markets that agree; from the dispossessed, the system needs only silence: a lie told to stop a beating, a job hidden from the Palestinian Authority, a village careful not to earn a “security ban.” The same terms follow the Global South’s workers into the United States, where labor brokers supply largely undocumented crews paid in cash and left without benefits (Juravich et al.), and where undocumented workers paid $25.7 billion into a Social Security system they cannot draw on (Institute on Taxation). In both places the worker’s contribution is cited as proof that the arrangement works, and in neither does it buy the worker a claim. On the land the system takes, it opens two doors: Abramowitz’s Arugot Farm, an outpost once illegal even under Israeli law, now hosts weddings and corporate events (“Meetings”), while the Palestinians who stay are shown the workers’ entrance. Refusal is the one item the menu does not list. At Homestead, workers lost their strike but broke the Pinkertons, and in doing so, Frantz argues, “tacked the course of US history away from some more authoritarian trajectories” (61). Naasan refused both doors. She gave the settler the lie he demanded and then proved it one by staying (Tahhan). Every name in this essay was assigned by a system deciding what people are for. Her refusal keeps the one name the system could neither give nor take.`
              ]
            }
          ]
        },
  {
    label: "History of Russia and the Soviet Union",        
    aim: "separate the causes from the symptoms",
    type: "writing-series",  
    entries: [        
        {
          id: "seeds-of-uprising-essay",
          label: "i.",
          fullLabel: "seeds of rebellion, sown over centuries",
          eyebrow: "russian history",
          title: "Семена восстания, посеянные веками",
          dek: "On how serfdom, half-kept reforms, and a rigged Duma wore out three centuries of Romanov rule before any party could claim the credit.",
          author: ".oCam",
          form: "essay",
          subject: "Serfdom, the Great Reforms, 1905, and the fall of the Romanovs",
          year: "2025",
          tags: ["history", "russian empire", "serfdom", "great reforms", "1905", "february revolution"],
          companion: {
            title: "Приди, весна (Come, Spring)",
            by: "Kola Beldy",
            year: "1986",
            why: "The singer is Nanai and the song is Chukchi: two of the many peoples an empire took in and a union bound together. Revolution and five-year plans each promised a spring. The one they sing for is older than either.",
            src: "https://www.youtube.com/embed/xsmdcFBcXZU",
            aspectRatio: "4 / 3",

            cue: {
              paragraph: -1,
              title: "Вы жертвою пали (You Fell Victim)",
              by: "revolutionary funeral march",
              year: "1878",
              why: "The funeral march of the Russian revolutionaries, written in 1878 and sung over their dead for decades. Spring arrives, and so does the cost.",
              src: "https://www.youtube.com/embed/Pr7XU_x1Vy8",
              aspectRatio: "4 / 3"
            }
          },
          note: "A historical analysis tracing the long arc from tsarist serfdom and partial reform to revolution, civil war, and early Soviet consolidation.",
          sources: [
            { text: "Davis, Lawrence H. “Russia Before the Revolution.” HIS-110: History of Russia, North Shore Community College, 2025. PowerPoint presentation." },
            { text: "Eisenstein, Sergei, director. Battleship Potemkin. 1925." },
            { text: "Siegelbaum, Lewis. “February Revolution.” Seventeen Moments in Soviet History." },
            { text: "Thompson, John M. Russia and the Soviet Union: A Historical Introduction from the Kievan State to the Present. 7th ed., Westview Press, 2013." },
            { text: "“Witte, Sergei.” Encyclopedia.com." }
          ],
          body: [
            `For over three centuries, the Romanov dynasty maintained an iron-clad grip on an empire spanning countless ethnicities, religions, and vast territories. Its collapse was not the culmination of a single action or individual, but of inter-generational tensions and failed incremental reform. A last-ditch attempt to salvage what was left of the bloodline’s hand over an empire ended in exile, and then in execution in the basement of a requisitioned house. The Bolsheviks would claim that ending as their own. The ground had been worked long before them.`,
            `It began with the land. The crown granted estates to its servitors and bound the peasants to them, gradually abolishing even the yearly fortnight around St. George’s Day when a peasant could leave for another lord (Thompson 83). Flight had once been a way out: a serf who was not recaptured within a set time went free. The state stretched that window to three years, then five, then forever (Thompson 83). Thompson describes serfdom as [[“the price paid by Russians for the sake of survival”]] (84), the cost of keeping a poor empire fed and armed among powerful enemies. The peasants were the ones who paid it, and with each generation came more of them, working smaller divisions of roughly the same land.`,
            [
              `The tsars were not oblivious to their plight. In 1856, Alexander II put it to the Moscow nobility:`,
              { quote: `“It is better to begin to abolish serfdom from above than to wait until it begins to abolish itself from below.”`, by: `Alexander II, 1856 (Thompson 162)` },
              `The peasants had their own position, and it fit in a proverb:`,
              { quote: `“O lord, we are yours but the land is ours.”`, by: `Peasant proverb (Thompson 163)` },
              `The terms of 1861 answered the first half and ignored the second. The lords kept most of their land. In central Russia, where it was worth the most, the peasants received some 10 to 25 percent less than they had been farming. The government compensated the lords for the labor they had lost and billed the peasants for it, in redemption dues spread over forty-nine years (Thompson 163). Freedom came with a payment plan.`
            ],
            `The rest of the Great Reforms followed the same pattern, generous on paper and careful about power. In 1864 came independent judges, trial by jury, and public proceedings (Thompson 175). Military service, once a twenty-five-year sentence for the lower classes, became six years of active duty owed by every class (Thompson 182). The zemstvo assemblies gave the uyezd (district) and guberniya (province) their own elected councils to run schools, public health, and roads, with nobles, townspeople, and peasants sitting in the same room (Thompson 164). The nobility kept control of them, and the crown kept control of the nobility. But a country that had been told for centuries to obey was being taught, one district at a time, to expect a say.`,
            `Then the peasants moved to the city. Under Sergei Witte, a railway man who rose to run the empire’s finances (“Witte”), Russia laid track across a continent and built factories fast enough to be taken seriously by its rivals. Those factories “drew heavily on peasant labor” (Thompson 169), and the laborers brought their grievances with them. Two answers were waiting. The Marxists told them that capitalism would have to come first, and that the workers it created would bring it down. The Socialist Revolutionaries, the SRs, believed Russia could skip that step and build socialism straight from the village (Thompson 174–76). They disagreed on nearly everything except that reform from above had run its course.`,
            [
              `In January 1905, with Russia losing a war to Japan, Father Gapon led a crowd of working people to the Winter Palace. They carried icons and portraits of the tsar, and a petition:`,
              { quote: `“If thou wilt not respond to our plea, we shall die here on the square before thy palace.”`, by: `The petitioners, Bloody Sunday, 1905` },
              `The tsar was not home. His soldiers fired anyway, killing over a hundred people (Thompson 186). Bloody Sunday ended the old belief that the tsar would help if only he knew. That spring the Baltic fleet, sent around the world to rescue the war, was destroyed at Tsushima (Thompson 184), and by October a general strike had stopped the country (“Witte”). What came next was the first bargaining agreement between the workers and the Russian state. A side that had lost its leverage came to the table, Witte arbitrated, and Nicholas II reluctantly signed. The October Manifesto promised an elected Duma and freedom of press, assembly, and speech (Thompson 187). Twenty years later, the Bolsheviks would have Eisenstein film that year as their own opening act: Battleship Potemkin (1925), revolution by editing.`
            ],
            `The state spent the next decade taking the agreement back. By the Third Duma, one elector stood for 250 landowners, or for 60,000 peasants, or for 125,000 workers, and the government got the comfortable majority it had arranged (Thompson 191). The economy grew at about 6 percent a year (Thompson 192) and none of it bought any trust. The war to begin all wars then took what was left. Russia mobilized over fifteen million men and lost six to eight million of them killed, wounded, or captured (Thompson 198). At home the trains failed, the food and fuel stopped arriving, and people decided they were finished putting up with it (Thompson 201).`,
            `And with the much-welcomed spring of 1917 finally came the revolution. No party planned it. It began with working women marching for bread, grew into a city on strike, and was won when the soldiers sent to stop it changed sides (Siegelbaum). Nicholas II abdicated without a protest (Thompson 205). Across the empire, tsarist authorities gave way to public committees, and soviets formed in the cities, then slowly in the towns and villages (Thompson 205). The people the Duma had counted by the hundred thousand were now electing councils of their own. A month later, a train pulled into the capital carrying a man who meant to rule it.`
          ]
        },
        {
          id: "all-power-to-whom-essay",
          label: "1.",
          fullLabel: "all power to whom?",
          eyebrow: "soviet history",
          title: "Вся власть кому?",
          dek: "On how power passed from the soviets to the party that spoke in their name, and from the party to one man.",
          author: ".oCam",
          form: "essay",
          subject: "The Bolsheviks, the soviets, and vanguardism from the 1903 split to Lenin’s death",
          year: "2026",
          tags: ["history", "russian revolution", "bolsheviks", "soviets", "kronstadt", "vanguardism"],
          companion: {
            title: "Яблочко (Little Apple)",
            by: "sailors’ song of the civil war",
            why: "The song the Red sailors danced to in the civil war, Kronstadt’s among them. It was dance music for the men who took up all power to the soviets, twice.",
            src: "https://www.youtube.com/embed/c1quLek9vCA",
            aspectRatio: "16 / 9",

            cue: [
              {
                paragraph: 13,
                title: "Интернационал (The Internationale)",
                by: "Russian version",
                why: "Written in Paris after the Commune fell, and the Soviet anthem until 1944.",
                src: "https://www.youtube.com/embed/t8EMx7Y16Vo",
                aspectRatio: "16 / 9"
              },
              {
                paragraph: 20,
                title: "Symphony No. 12, The Year 1917",
                by: "Dmitri Shostakovich",
                year: "1961",
                why: "Shostakovich joined the party in 1960 and gave it this a year later: a symphony for Lenin with a finale called Dawn of Humanity. It sounds like what he was asked to say.",
                src: "https://www.youtube.com/embed/srh97TbXN8A",
                aspectRatio: "16 / 9"
              }
            ]
          },
          note: "Part I of a series on the Russian revolutionary tradition, tracing how the slogan “all power to the soviets” became the rule of one party, then of one man.",
          sources: [
            { text: "“Arsenal.” Dovzhenko Centre." },
            { text: "Berkman, Alexander. The Bolshevik Myth, ch. 38. Boni and Liveright, 1925." },
            { text: "“Central Committee Rejects Socialist Coalition.” Nov. 1917. Seventeen Moments in Soviet History." },
            { text: "Davis, Lawrence H. “The Russian Revolution of 1917.” HIS-110: History of Russia, North Shore Community College, 2025. PowerPoint presentation." },
            { text: "“Decree on the Hours of Labor.” 29 Oct. 1917. Marxists Internet Archive." },
            { text: "Dovzhenko, Oleksandr, director. Arsenal. 1929." },
            { text: "“General Rules.” International Workingmen’s Association, 1864. Marxists Internet Archive." },
            { text: "“July Days,” “Kronstadt Uprising,” “Lenin’s Succession,” and “The New Woman.” Seventeen Moments in Soviet History." },
            { text: "Kollontai, Alexandra. The Workers’ Opposition. 1921. Marxists Internet Archive." },
            { text: "Kropotkin, Pyotr. Letter to Lenin. 4 Mar. 1920. The Anarchist Library." },
            { text: "Lenin, Vladimir. What Is to Be Done? 1902. Marxists Internet Archive." },
            { text: "Lenin, Vladimir. “Letter to the Congress.” 1922–23. Marxists Internet Archive." },
            { text: "Lenin, Vladimir. “The Tasks of the Proletariat in the Present Revolution” (April Theses). 1917. Marxists Internet Archive." },
            { text: "Loznitsa, Sergei, director. State Funeral. 2019." },
            { text: "Luxemburg, Rosa. The Russian Revolution. 1918. Marxists Internet Archive." },
            { text: "Marx, Karl. The Civil War in France, ch. 5. 1871. Marxists Internet Archive." },
            { text: "“Monument to Lenin.” Evening Post, 1 Feb. 1924. Papers Past." },
            { text: "“On Party Unity.” 16 Mar. 1921. Marxists Internet Archive." },
            { text: "“The Petropavlovsk Resolution.” 28 Feb. 1921. Marxists Internet Archive." },
            { text: "Russian Social-Democratic Labour Party. “Second Congress: Foreword.” 1903. Marxists Internet Archive." },
            { text: "Siegelbaum, Lewis. “Constituent Assembly,” “February Revolution,” “First Bolshevik Decrees,” “Kornilov Affair,” “The October Revolution,” “State Security,” and “Tenth Party Congress.” Seventeen Moments in Soviet History." },
            { text: "Siegelbaum, Lewis. “Destruction of the Non-Bolshevik Left.” Seventeen Moments in Soviet History." },
            { text: "Stalin, Joseph. The Foundations of Leninism, ch. 8. 1924. Marxists Internet Archive." },
            { text: "Thompson, John M. Russia and the Soviet Union. 7th ed., Westview Press, 2013." },
            { text: "“Today in History: Oct. 31.” The Moscow Times, 31 Oct. 2013." },
            { text: "Trotsky, Leon. Our Political Tasks. 1904. Marxists Internet Archive." },
            { text: "Trotsky, Leon. The History of the Russian Revolution, ch. 47. 1930. Marxists Internet Archive." }
          ],
          body: [
            { quote: `“…and finally the dictator substituting himself for the Central Committee.”`, by: `Leon Trotsky, 1904`, lead: true },
            `In 1904, a twenty-four-year-old Leon Trotsky read Lenin’s plan for a party and described how it would end. The organization would stand in for the party, the Central Committee would stand in for the organization, and one man would stand in for them all (Trotsky, Tasks). The idea he was attacking is known as vanguardism: a revolution led by the few who understood it best, on behalf of the many who did not yet. The movement had not started there. The First International, in rules drafted by Karl Marx in 1864, opened by declaring that [[“the emancipation of the working classes must be conquered by the working classes themselves”]] (“General Rules”). Trotsky later disowned his pamphlet, joined the Bolsheviks, and helped lead them to power. The prediction outlived the change of heart.`,
            `The Bolsheviks took that power in October 1917 under a slogan that was not about them: all power to the soviets. The soviets were councils elected by workers, soldiers, and peasants, and nothing in Russian history had come closer to a government its people had chosen. Over the next four years, power passed through their hands and into the party’s. The island fortress of Kronstadt, which had taken up the slogan in the first spring of the revolution, was shelled in 1921 for taking it up again.`,
            [
              `The man in exile built the party before he had a revolution to give it. In What Is to Be Done? (1902), Lenin argued that workers left to themselves would bargain for better wages and stop there. Revolution needed people who did nothing else:`,
              { quote: `“Give us an organisation of revolutionaries, and we will overturn Russia.”`, by: `Vladimir Lenin, What Is to Be Done?, 1902` },
              `The argument fit its moment. Russia had no legal parties to join and a secret police for anyone who tried – a small, disciplined underground could survive where an open one could not. But it carried a second claim inside the first: that the party understood the working class better than the working class understood itself. What began as a way to survive the tsar would become, within two decades, a way to govern.`
            ],
            `The Russian Social Democrats split over it at their Second Congress in 1903. Julius Martov wanted membership open to anyone who gave the party regular help; Lenin wanted it kept to those working inside one of its organizations. Martov won that vote, 28 to 23. Then seven of the delegates who had backed him walked out, Lenin carried the votes that came after, and he named his side for the occasion: bolsheviki (those of the majority) (“Second Congress”). Martov’s side got mensheviki (those of the minority), and wore it from then on. The Bolsheviks took their name from a majority they held because others had left the room.`,
            `When Lenin stepped off the train in April 1917, the revolution had already happened without him. Working women, strikers, and mutinous soldiers had brought down the tsar in a week, with no party at their head (Siegelbaum, “February Revolution”). The Provisional Government held the offices, the Petrograd Soviet held the streets, and most socialists expected a long stretch of liberal rule before their own turn came, as Marx’s stages seemed to require. Lenin’s April Theses refused the wait: “No support for the Provisional Government,” and all power to the soviets. The same document admits that in most of those soviets the Bolsheviks were a minority, and a small one, whose task was to explain themselves patiently until that changed (Lenin, “April Theses”).`,
            `It changed in five months. The Provisional Government had granted equal rights, freedom of speech, legal unions, and shorter workweeks (“Revolution of 1917” 7), but it kept Russia in the war and told the peasants to wait for their land. In July, armed workers, soldiers, and sailors filled the streets of Petrograd demanding that the soviets take power, and the soviets’ own leaders refused it (“July Days”). The government blamed the Bolsheviks, and Lenin fled to Finland. In August, General Kornilov marched on the capital, and the same government needed the left it had just jailed to help stop him (Siegelbaum, “Kornilov Affair”). By September, on the promise of peace, land, and bread, the party held majorities in both the Petrograd and Moscow soviets (Siegelbaum, “October Revolution”). The workers and soldiers of both capitals had been asked, and they had answered.`,
            `A national Congress of Soviets was due in late October, and much of the party expected it to form a coalition of all the socialist parties. Lenin wanted the government overthrown before it could meet, and on October 10 the Central Committee voted with him, 10 to 2. The takeover ran through the Military Revolutionary Committee, a body of the Petrograd Soviet, so when the delegates gathered on October 25, they were told that power had already been taken in their name (Siegelbaum, “October Revolution”). They voted for a settlement anyway. Martov proposed negotiations toward a government that all the socialist parties could recognize, and by Trotsky’s own account it passed unanimously (Trotsky, History). Then the Mensheviks and Right SRs walked out in protest at the insurrection, and Trotsky sent them off to [[“the rubbish heap of history”]] (Siegelbaum, “October Revolution”). As in 1903, the others had left the room. The government announced the next night was entirely Bolshevik.`,
            `The coalition took a little longer to die. Left SRs, internationalist Mensheviks, and several of the Bolsheviks’ own leaders kept pressing for it, and five members of the Central Committee resigned when it was refused (Siegelbaum, “Destruction”). The refusal, drafted by Lenin, held that a purely Bolshevik government could not be given up “without betraying the slogan of Soviet power” (“Central Committee Rejects”). Eight days after the insurrection, the slogan and the party had become the same thing.`,
            `The new government’s first decrees were ones the country had been writing for itself. Within days it had called for peace, given the land to those who worked it, and limited the working day to eight hours (Siegelbaum, “First Bolshevik Decrees”; “Hours of Labor”). The land decree was drawn from the SRs’ program and from mandates that peasant delegates had submitted that May, half a century after the proverb. By the end of December, a woman could divorce her husband without his permission or anyone else’s (“New Woman”).`,
            `The rest of the country was asked in November. The Bolsheviks let the elections to the Constituent Assembly go ahead, and around 42 million people voted. The SRs, the party of the village, took roughly half. The Bolsheviks took about 24 percent (Siegelbaum, “Constituent Assembly”). They had the big cities and about half the soldiers, but Russia was still a country of peasants, and the peasants chose the party whose land program Lenin had borrowed. Nearly three in four ballots went to a socialist party. Fewer than one in four went to the Bolsheviks.`,
            `Lenin replied in nineteen theses. The ballot, he noted, could not separate the Left SRs who backed October from the rest of their party. A soviet republic was in any case a higher form of democracy than an assembly, because it stood for the true interests of the working masses (Siegelbaum, “Constituent Assembly”). It was the claim of 1902 again, now with Red Guards behind it. The Assembly met once, on January 5, 1918. The guards told the delegates to go home, and the next day they kept them from coming back. A decade earlier, the tsar had weighted the vote until the Duma agreed with him. The Bolsheviks let the vote stand and locked the building.`,
            `Ten days later, the same question was fought over in Kyiv. Workers at the Arsenal munitions factory rose for the Bolsheviks against the Central Rada, Ukraine’s own government, and the Rada’s troops put them down. Soviet history made them martyrs. The Dovzhenko Centre in Kyiv remembers it differently, as Russian workers stirred up by a party competing for power there, and not as a city in revolt (“Arsenal”). Oleksandr Dovzhenko was given the martyrdom to film, and in Arsenal (1929) he gave the state almost everything it asked for. His film opens on what the war has already taken: a mother in an empty house, a one-armed man beating his horse. It ends with Tymish, the worker hero, in front of the rifles. He says that he is a Ukrainian worker, and the bullets do not bring him down. The state only needed the second word. Dovzhenko kept both.`,
            `The soviets themselves came next. In the spring of 1918, Mensheviks and Right SRs won elections to provincial soviets, and higher soviet bodies annulled the results. On June 14, the central executive resolved to expel both parties from the soviets altogether (Siegelbaum, “Destruction”). The Cheka, founded the previous December to fight counter-revolution and sabotage, had a charge wide enough to hold a White general and a rival socialist alike, and it shut down the other parties’ newspapers. After the head of its Petrograd branch was murdered and Lenin was shot that summer, it was let loose. More than 500 people were executed in Petrograd alone; official figures count 6,300 across twenty provinces that year, which is probably too low (Siegelbaum, “State Security”). The revolution had opened the tsar’s prisons, and within two years it was filling its own.`,
            [
              `The sharpest warning came from the revolution’s own side. Rosa Luxemburg, writing from a German prison in 1918, praised the Bolsheviks for daring what no other socialists had, and then turned to what they were doing with it:`,
              { quote: `“Freedom is always and exclusively freedom for the one who thinks differently.”`, by: `Rosa Luxemburg, The Russian Revolution, 1918` },
              `She agreed that the Constituent Assembly had been elected too early to speak for October. Her remedy was to elect another one. Right-wing paramilitaries murdered her in January 1919, before the pamphlet was ever published.`
            ],
            [
              `The civil war closed over the argument. The Whites were a loose alliance of monarchists, officers, liberals, and some socialists, funded by competing foreign interests (Thompson 217). Under War Communism, the state seized grain to feed Trotsky’s Red Army, banned private trade, and ran the economy by command (Thompson 220, 222). The peasants had finally been given the land. The harvest was another matter. In March 1920, the old anarchist Pyotr Kropotkin wrote to Lenin on behalf of postal workers who could no longer feed themselves, and told him what had become of the slogan:`,
              { quote: `“At present, it is the party committees, not the soviets, who rule in Russia.”`, by: `Pyotr Kropotkin to Lenin, March 4, 1920` },
              `If it went on, he warned, the word socialism itself would turn into a curse, as equality had in France for forty years after the Jacobins (Kropotkin).`
            ],
            `By the end of 1920 the Reds had all but won, and the question came back from inside the party. Alexandra Kollontai, who had sat in the first Soviet government, wrote for a faction called the Workers’ Opposition that the whole controversy came down to [[“whether we shall realize communism through workers or over their heads”]] (Kollontai). Her side wanted the economy run by the producers themselves, through their unions.`,
            [
              `Weeks later, Kronstadt asked it too. The sailors of the fortress outside Petrograd had declared for all power to the soviets in May 1917 and marched for it in July (“July Days”). In the hungry winter of 1921, they met on the battleship Petropavlovsk and wrote down fifteen demands. The first began with a finding:`,
              { quote: `“…the present soviets do not express the will of the workers and peasants…”`, by: `The Petropavlovsk Resolution, February 28, 1921` },
              `They wanted new elections by secret ballot, free speech for workers, peasants, and the left parties, and the release of socialist prisoners. On March 1, a crowd of over 16,000 adopted the list. Their slogan was the Bolsheviks’ own from 1917 with four words added: [[“All power to the Soviets, and not the parties”]] (“Kronstadt Uprising”).`
            ],
            `The government called them puppets of the White Army. On March 16, the final assault went in across the ice, with hundreds of delegates from the party’s Tenth Congress among the 45,000 troops (“Kronstadt Uprising”). The same day in Moscow, that Congress ordered the “immediate dissolution, without exception, of all groups” inside the party with a platform of their own, on pain of expulsion (“On Party Unity”), and Kollontai’s pamphlet was banned along with her faction. The American anarchist Alexander Berkman, deported to Russia in 1919, kept a diary in Petrograd through the shelling. On the 17th he recorded thousands of dead in the streets of Kronstadt and prisoners still being shot. On the 18th he recorded the victors celebrating the Paris Commune, fifty years to the day, and Trotsky and Zinoviev denouncing the men who had slaughtered it (Berkman). Marx had written the Commune’s defense within days of its fall, and praised a government whose councillors were elected by universal suffrage and could be recalled at short notice (Marx). The sailors’ first demand had been new elections.`,
            `The party gave ground on everything else. Grain seizures were replaced with a tax in kind while the fighting was still going on, and the New Economic Policy followed: peasants could sell their surplus, and small private enterprise came back (Thompson 222; “Revolution of 1917” 18). The sailors had asked for bread and a ballot. The country got the bread. Alexander II had made the same trade sixty years earlier, giving from above so that nothing could be taken from below.`,
            `In April 1922, the party gave the job of General Secretary, the man who assigned the staff, to Joseph Stalin. The next month Lenin had the first of three strokes (“Lenin’s Succession”). By December he was dictating notes from bed. On the 24th, he warned that Stalin now had “unlimited authority concentrated in his hands.” Eleven days later, he added that the man was too coarse for the post and should be moved out of it (Lenin, “Letter to the Congress”). In between, on December 30, the Soviet Union was founded. The letter asked for a larger Central Committee, fifty or a hundred members with more workers among them, and a more patient secretary. It did not ask for an election, a second party, or a soviet that could say no. Lenin died in January 1924. That May the letter was read to a closed circle of the party, Stalin and his allies buried the matter, and he kept his post (“Lenin’s Succession”).`,
            `The month before, Stalin had given a series of lectures on what Lenin left behind. The party, he told his students, [[“must see farther than the working class”]] (Stalin). It was the claim of 1902, now in the mouth of the General Secretary. The single party, the police above the courts, the seizure of grain, and the rule against factions had all been in place before he had an office. He turned the rule on the party’s old leaders (Siegelbaum, “Tenth Party Congress”), and Trotsky, who had backed it in 1921, was expelled in 1927. The organization had stood in for the party, and the Central Committee for the organization. One line of the old pamphlet was left.`,
            `Lenin’s widow asked that no monuments be built to him (“Monument to Lenin”). The party embalmed him and put him in a mausoleum on Red Square. Twenty-nine years later the country lined up again, and Sergei Loznitsa’s State Funeral (2019) is cut from the footage: faces filing past, loudspeakers explaining the loss, the state in control of grief even in death. That one was Stalin’s. They laid him down beside Lenin, as if one had simply followed from the other. He stayed for eight years, until the party came at night and moved him out (“Today in History”).`
          ]
        },
        {
          id: "grown-in-blood-erased-from-earth-essay",
          label: "2.",
          fullLabel: "grown in blood, erased from the land",
          eyebrow: "soviet history",
          title: "Выросшие в крови, стертые с земли",
          dek: "On collectivization, famine, purge, and propaganda under Stalin as instruments of domination rather than socialist fulfillment.",
          author: ".oCam",
          form: "essay",
          subject: "Stalinism, collectivization, the Great Purge, and the political logic of Soviet terror",
          year: "2025",
          tags: ["history", "soviet union", "stalin", "collectivization", "purges", "ukraine"],
          companion: {
            title: "Symphony No. 10, II. Allegro",
            by: "Dmitri Shostakovich",
            year: "1953",
            why: "First performed in 1953, months after Stalin died. Some call it his portrait. It could as easily be everyone who had to stay quiet until he was gone.",
            src: "https://www.youtube.com/embed/NxfDSBusHvM",
            aspectRatio: "16 / 9",

            cue: {
              paragraph: -1,
              title: "Одинокая гармонь (Lonely Accordion)",
              by: "Sergei Lemeshev",
              year: "1946",
              why: "Lemeshev's peasant father wanted a cobbler. He became a star of the Bolshoi with a Stalin Prize. Here he sings of one accordion wandering a village at night, for a state that had broken villages like his.",
              src: "https://www.youtube.com/embed/Y2BCJ6FeXak",
              aspectRatio: "4 / 3"
            }
          },
          note: "Part II of a series on the Russian revolutionary tradition, tracing how Stalinist modernization turned socialist rhetoric into coercion, famine, and erasure.",
          sources: [
            { text: "Davis, Lawrence H. “Stalinism.” HIS-110: History of Russia, North Shore Community College, 2025. PowerPoint presentation." },
            { text: "Snyder, Timothy. Bloodlands: Europe Between Hitler and Stalin. Basic Books, 2010." },
            { text: "Thompson, John M. Russia and the Soviet Union: A Historical Introduction from the Kievan State to the Present. 7th ed., Westview Press, 2013." }
          ],
            body: [
              { quote: `“To slacken the tempo would mean falling behind. And those who fall behind will get beaten. But we do not want to be beaten.”`, by: `Joseph Stalin`, lead: true },
              `With these words, Stalin framed his revolution not as a choice, but as the culmination of every failure the Russian people had ever endured – an emphatic triumph through the sheer willpower and endurance of the Soviet State. This warning of urgency masked the darker truth of these events: his [[“revolution from above”]] was less about uplifting the masses than it was breaking them down.`,
              `The peasantry, bound to the land by centuries of tradition and communal ties (obshchina), became the primary target of Stalin’s brutal modernization. He weaponized their social hierarchies, vilifying the кулаки – literally “fists,” labeled greedy class enemies – as greedy parasites and a threat to homogeneity to justify their extermination. The kulak designation was often arbitrary, applied not just to wealthy farmers but to any peasant who opposed state grain requisitions or collectivization (Snyder 25; “Stalinism” 4, 6, 13). Over a million were shot or deported, not for their wealth, but for their refusal to surrender grain – or autonomy – to the state (Snyder 47–48; “Stalinism”).`,
              `Marx envisioned socialism as a worker-led utopia of shared plenty; Lenin imagined a vanguard party guiding the proletariat. Stalin perverted both into a dictatorship where the state, not the people, owned the future. The gulags, the famines, the cult, all were antithetical to Marx’s “withering away of the state,” yet justified as steps towards a “true communist state” (Snyder 84; “Stalinism” 2, 6, 8, 24). This purge was less about Marxist ideals of equality than it was about centralizing control over the collective through the NKVD, Stalin’s secret police. Under Order No. 00447, the state enforcers executed state violence through arrest quotas and labeled even minor dissenters as “counter-revolutionaries” or kulaks under the flimsiest pretenses (Snyder 89; “Stalinism” 19). Survival itself became criminalized: the “Five Stalks Law” (1932) mandated 10 years in the Gulags, or even execution, for peasants caught stealing grain – turning desperation into a death sentence (Snyder 39; “Stalinism” 17). The NKVD’s power was not solely that of a state enforcer but of an all-knowing and controlling state apparatus, functioning as a “state within a state,” rewarding loyalty with privileges like high pay and alternative housing as a reward for their service to the party (“Stalinism” 19).`,
              `With survival criminalized and dissent silenced, Stalin’s regime turned its focus to the countryside, extracting every resource possible from these communities. Collectivization destroyed the peasantry’s communal farming and social practices, replacing them with state-controlled kolkhozes – колхо́з, meaning “collective farm” – that prioritized grain extraction for urban factories over rural survival. The result was catastrophic: disrupted harvests, state-seized crops, and engineered famines like the Holodomor (1932–33) in Soviet Ukraine, where Stalin’s regime sealed borders and watched millions starve (Thompson 235–37; Snyder 48; “Stalinism” 17). By 1940, the USSR was the world’s second-largest industrial power, second to the United States dominance and Japan's growth, but the propellants of this growth came from Gulag labor projects like the White Sea Canal, mines and factories, accomplished at the cost of the starving masses (Thompson 235; Snyder 27). Stalinist propaganda posed this suffering as a [[“necessary sacrifice”]] for modernity, framing resistance as treason. But the true message was clear: Stalin’s revolution was a war on the peasantry, waged not for progress, but for absolute domination. To fall behind was to be beaten, but to resist was to be eradicated.`,
              `So erasure followed. Sergei Kirov, a once popular member of the party – more moderate in his policy advocacy – became a casualty of this logic. His 1934 assassination, likely orchestrated by Stalin, can be seen as the beginning of the Great Purge (1930s) – a wave of terror that targeted any possible alternative schools of thought, solidifying Stalin’s grip on power (Thompson 240–41; “Stalinism” 15, 18). Rivals like Leon Trotsky disappeared from photographs and textbooks, erasing his role in the Bolshevik lineage and positioning Stalin as Lenin’s sole heir; discarding the greater global communist thought with a one-country, one-system rule (“Stalinism” 13, 17). Even Kirov was posthumously recast as a martyr – his murder exploited to justify further repression and arrests of the more moderate members, implicating them in the blight to be cleansed (Thompson 241; “Stalinism” 15). The rewriting of history, akin to airbrushing the very participants that got them there from existence, cemented Stalin’s cult of infallibility. These were not merely acts of historical revisionism – they were the foundation of a cult of personality that transformed Stalin into a divine, [[“father of nations”]] figure, sanitized of any truths of revolution or ideology. The show trials and kulak purges became rituals of this cult, their forced confessions and executions sanctified as “cleansing” the USSR of “traitors” (Snyder 83–85; “Stalinism” 19). The elimination of opposition from history or participation (like Bukharin, Kirov, the Bolsheviks, and kulaks) transformed his political vulnerabilities into ideological triumphs. These Great Purges allowed him to retroactively write scripture, justifying policy as prophecy, erasing any trace of dialogue or dissent from the Soviet narrative (“Stalinism” 1, 13, 15, 19; Snyder 85).`,
              `Stalin’s purge and ideological rigidity, enforced by the NKVD and the state’s propaganda, did more than eliminate dissent – it eliminated any chance of the state's capability to reform. A narrative crafted where terror became prophecy and dissent heresy. The Great Purge decimated the Red Army’s leadership, with nearly seventy to eighty percent of high-ranking officers – generals, colonels, and commanders from the generation that borne the revolutionary state – executed or imprisoned, leaving it unprepared for Hitler’s eventual invasion in 1941, a blunder masked with myths of his own strategic genius (Thompson 242, 248). The Holodomor’s scars left in Ukraine festered resentment within the Ukrainian nationalists, later capitalized with the liberation of the Ukrainian state and with it, the Donbas – ironically, the very region Stalin’s Five-Year Plans had developed (Snyder 404–05). Later leaders, like Brezhnev and Khrushchev, kept rhetoric like Stalin's but lacked the cult and following to enforce it, leaving a toothless state with no bite (“Stalinism” 24). The USSR’s eventual collapse echoed Stalin’s fatal flaw: a state built on fear cannot outlive its tyrant. The purges meant to eternalize his power fell the first domino of collapse – trauma, distrust, and nationalist ties no longer unified – beginning a rot of the Soviet State from within.`
            ]
          },
          {
            id: "crying-at-technocracy-essay",
            label: "3.",
            fullLabel: "crying at techno(cracy)",
            eyebrow: "soviet history",
            title: "Плачу на техно(кратии)",
            dek: "On Khrushchev’s failed thaw and Brezhnev’s stagnation as the slow collapse of a state that could preserve power but no longer renew belief.",
            author: ".oCam",
            form: "essay",
            subject: "Khrushchev, Brezhnev, de-Stalinization, stagnation, and the slow erosion of Soviet legitimacy",
            year: "2025",
            tags: ["history", "soviet union", "khrushchev", "brezhnev", "de-stalinization", "stagnation"],
            companion: {
              title: "Плачу на техно",
              by: "CREAM SODA & Хлеб",
              year: "2020",
              why: "When public life belongs to the state, the spirit goes where the state can’t follow: a kitchen, a basement, a dance floor. This one is for crying at the techno, and at the technocracy.",
              src: "https://www.youtube.com/embed/L1Snj1Pt-Hs",
              aspectRatio: "16 / 9",

              cue: {
                paragraph: -1,
                title: "На заре (At Dawn)",
                by: "Альянс",
                year: "1987",
                why: "Recorded underground in Moscow. They shot this video for it in 1987, and it went unreleased for 32 years. Some freedoms only ever belonged to the room they happened in.",
                src: "https://www.youtube.com/embed/WW2shYgG848",
                aspectRatio: "16 / 9"
              }
            },
            note: "Part III of a series on Soviet political development, tracing the movement from post-Stalin reform rhetoric to bureaucratic stagnation and ideological decay.",
            sources: [
              { text: "Davis, Lawrence H. “Brezhnev in Power.” HIS-110: History of Russia, North Shore Community College, 2025. PowerPoint presentation." },
              { text: "Davis, Lawrence H. “The Khrushchev Era.” HIS-110: History of Russia, North Shore Community College, 2025. PowerPoint presentation." },
              { text: "Riasanovsky, Nicholas V., and Mark D. Steinberg. A History of Russia. 8th ed., Oxford University Press, 2011." },
              { text: "Thompson, John M. Russia and the Soviet Union: A Historical Introduction from the Kievan State to the Present. 7th ed., Westview Press, 2013." }
            ],
            body: [
              `When Joseph Stalin died, so did the Soviet Union and the socialistic corpse it occupied. What began as a Marxist revolutionary project devolved into utter totalitarian rule and terror. His policies were not solely based on control, with measures like state-run healthcare, childcare, and education key tenets in enforcing the state's – and the father's – image. His successors were asked to perform nearly impossible tasks: the rehabilitation of a state built upon complete submission to the Party; one so far removed from the ideals that had borne it that the very people it once claimed to uplift were now bound to it by fear, surveillance, and force. The machinery of the revolution had long since rusted into a regime of preservation – preservation of power, not principle. Two leaders – Nikita Khrushchev and Leonid Brezhnev – headed this effort in a post-WWII world.`,
              { quote: `“his broad face, his double chins, his enormous bald head, his large turned-up nose, and protruding ears could belong to any peasant from a central Russian village. . . . a thoroughly political man who had gone through fire and water and was capable of making the most abrupt changes.”`, by: `One of Khrushchev’s personal secretaries (Thompson 260)` },
              `When Nikita Khrushchev assumed leadership of the Union in 1953, the mastermind of the totalitarian regime was gone, but the machinations of it were not. The mechanisms of centralized control, repression, and surveillance remained as alive as ever. While, in his famous "Secret Speech" at the Twentieth Party Congress in 1956, he denounced Stalin’s cult of personality and the atrocities committed during the Great Purge (Thompson 266–69; “Khrushchev Era” 2, 7, 8), Khrushchev quickly found – or perhaps always knew – that the state he inherited could not be feasibly reformed. In this sense, Khrushchev’s era mirrored, in a lesser but apparent way, the contradictions of Stalinist rule: promises of reform – or revolutions – from above, but enacted within the suffocating boundaries of the very political system they purported to transform.`,
              `Despite his rhetorical break from Stalinism, Khrushchev’s de-Stalinization campaign was notably limited and carefully avoided anything that would threaten the Party’s grip on power. Millions of those imprisoned under Stalin’s purges were released from the Gulag system, censorship was modestly relaxed, and a cautious revival of cultural expression began (“Khrushchev Era” 16; Thompson 270). In contrast to Stalin’s rule of secrecy and terror, Khrushchev adopted a far more visible and personal leadership style, frequently traveling across the Soviet Union and abroad, presenting himself with an open, if at times crude, demeanor (“Khrushchev Era” 13, 16). His physical appearance and informal mannerisms – his broad face, turned-up nose, and rough peasant speech – symbolized a deliberate break from Stalinist formality (Thompson 266).`,
              `Like Lenin, Khrushchev stressed persuasion over coercion. In contrast to Stalin’s sporadic and secretive rule, Party Congresses resumed regular meetings, reestablishing a practice of more collective governance that had been abandoned during the height of Stalin’s terror (“Khrushchev Era” 16, 18). This emphasis on persuasion and public engagement rather than pure fear characterized not only Khrushchev’s domestic politics but also became a defining style of leadership recognizable in broader historical patterns. Leaders such as Ronald Reagan, Richard Nixon, and John F. Kennedy – or even today’s Donald J. Trump – though emerging from vastly different ideological contexts, reflect this Leninist ideal of direct persuasion, personal connection, and continuous mass engagement over purely technocratic rule. However, as Riasanovsky notes, while Khrushchev’s reforms altered the tone of Soviet governance, they never challenged the fundamental structures of Party domination, and political pluralism remained unthinkable (576).`,
              `This new song and dance came from the same old instruments, becoming clear in his economic and foreign policy changes. His attempt to decentralize industrial management through the creation of the regional economic councils (sovnarkhozy) fragmented administrative authority but bore little to no effective improvements, fostering bureaucratic complacency (Thompson 278; “Khrushchev Era” 11), a recurring theme – superficial reform without systemic transformation would recur as a hallmark of the Soviet state’s gradual decay and remains a cautionary feature of bureaucratic governance even today. Agricultural initiatives such as the Virgin Lands Campaign initially bolstered outputs but quickly faltered due to environmental mismanagement and unrealistic logistical expectations (Thompson 277–78; “Khrushchev Era” 22, 23). Beginning with his public espousal of achieving true communism within a generation, Khrushchev’s economic efforts consistently fell short, delivering only temporary gains in quality of life and failing to provide sustainable, long-term development beyond traditional profit-driven incentives. This inability to realize the promised economic transformation led to a steady erosion of his credibility among Party officials, ordinary citizens, and ultimately the ideological cause to which the Soviet state still publicly espoused.`,
              `Khrushchev’s failures were not confined to the domestic sphere. Abroad, his leadership exposed the Soviet Union’s rotted state, where promises of reform slowly dissolved under the pressure of revolt and rivalry. The first and clearest example came from the Hungarian Revolution of 1956. Despite initial signs of liberalization, when Hungarian leaders demanded independence from the Soviets, Khrushchev retorted with an overwhelming military response – sending tanks into Budapest to crush the uprising and reaffirm the Kremlin’s dominance in Eastern Europe (Thompson 276; “Khrushchev Era” 13, 19). The brutal suppression revealed that while the rhetoric of de-Stalinization had changed, it was only removed of Stalin in its figurehead; the underlying methods of Stalinist control remained – obedience, control, and fear – remained fully intact.`,
              `International humiliation followed six years later with the Cuban Missile Crisis. In the heat of the Cold War, Khrushchev authorized the secret deployment of nuclear missiles to their comrades in Cuba (Thompson 277; “Khrushchev Era” 21). Other than the near-Soviet nuking of China’s capital due to the Sino-Soviet split’s ideological debates, this was one of the closest the world had ever gotten to all-out mutually assured destruction. While the US publicly won the stand-off, they did silently remove their nuclear arms from Turkey, but this did not matter. The resulting metaphorical bending of the knee to US dominance was a humiliation on the global stage that elevated Khrushchev to an unserious failure to the West and a traitor to the East, betraying the eternal revolutionary struggle of the proletariat against the capitalists.`,
              `By 1964, fervor for the jolly Russian had waned among the Party’s upper ranks. His erratic policies, administrative reorganizations, economic disappointments, and foreign policy blunders combined to portray a leader increasingly out of touch with the system’s real limits – or necessities. In October 1964, he was quietly forced to resign, citing [[“health reasons,”]] but it was widely understood to be a response to his failures. Unlike the violent purges, terror, and arrests that had defined the Stalinist era, Khrushchev’s fall from power occurred without bloodshed. It marked the first peaceful and bureaucratic transfer of established power in Soviet history – a quiet ouster orchestrated by Party elites, signaling a return to collective leadership and a reversal of the tentative political openness that had briefly emerged (Thompson 279–81; “Khrushchev Era” 22, 24).`,
              `Khrushchev retired to a state-provided apartment and pension – a modest fate that stood in sharp contrast to earlier send-offs, such as Leon Trotsky’s assassination in exile by NKVD agents two decades earlier (“Khrushchev Era” 23). The material conditions of the Union now demanded something very different from any era before: not a reformer, not a revolutionary, but a stabilizer – someone who would promise neither upheaval nor transformation, but order. That man was Leonid Brezhnev.`,
              `New management offered no new direction. With Brezhnev’s rise, the Soviet Union shifted from uneasy reform to rigid preservation, carrying the quiet expectation that change would cease. Leonid Brezhnev, who rose to power in 1964, was not a visionary but a manager; a man selected not for innovation, but for predictability. His ascent reflected the Party’s desire to halt the reform distributions and reinforce collective control (Thompson 280). What followed was the Era of Stagnation, a period not of crisis or collapse, but of slow decay. Economically, state planning grew increasingly inert. Productivity lagged, innovation faltered, and instead of reforming, Brezhnev's administration doubled down – propping up heavy industry, expanding subsidies, and fueling military budgets that strained the system further (Thompson 280–83; “Brezhnev in Power” 5, 7).`,
              `This strain locked the Soviet Union into a trajectory of terminal stagnation. His regime expanded social welfare programs and guaranteed employment, but without any corresponding increases in productivity or efficiency. The central planning system grew increasingly hardened; innovation stalling as bureaucratic quota fulfillment took precedence over technological advancement (Thompson 280–81, 291; “Brezhnev in Power” 5, 7). What few technological advancements that came of the era came from the ideological and proxy battles with the capitalists in the West. Defense, space, and nuclear programs consumed nearly 30 to 40 percent of Gross National Product (“Brezhnev in Power” 9). Truthfully, the only thing that consistently rose during Brezhnev’s reign was the rockets – both lunar and military – and the public’s growing awareness of the system’s deepening rot.`,
              `Despite the regime's outward stability, daily life in the Soviet Union under Brezhnev grew increasingly strained. Consumer goods were often scarce, housing remained overcrowded, and the quality of services deteriorated even as state propaganda insisted otherwise (Thompson 287–90; “Brezhnev in Power” 14). The contrast between official media and the lived reality became increasingly obvious to a generation that was not only more educated than its predecessors, but also increasingly removed from the Stalin era. Some had even experienced the fleeting openness of Khrushchev’s thaw – a period that, however brief, had raised expectations for reform and truth (Riasanovsky 606–14). The seeming passover of this promise fostered a sense of betrayal from a party that was already seen as imperfect and always fighting off deterioration. The return of censorship, bureaucratic rot, and ideological policing didn’t just suppress dissent – it came with an admission that the state no longer believed in its own future (“Brezhnev in Power” 15).`,
              `In the end, the Soviet Union did not fall to invasion or insurrection, but to a deeper collapse of belief (Thompson 291). What had begun as a revolutionary project to liberate humanity calcified into a bureaucracy whose only remaining goal was its own preservation. Khrushchev’s attempts at revival – both genuine and limited – failed to restructure a system that was built for control, not renewal. Brezhnev’s regime embalmed that corpse, offering stability in exchange for decay, predictability in exchange for progress. As daily life worsened, citizens no longer expected reform; they adjusted to shortages, to censorship, to corruption. Cultural expressions like the emerging Soviet disco scenes and the Berlin underground did not openly challenge the state – they existed in spite of it, offering fleeting private freedoms while public life remained stagnant. It is here, in the quiet adaptation to decline, that the most striking parallels to contemporary Western societies emerge: movements fueled less by utopian demands than by a growing recognition that the structures surrounding them are hollow. Like the Soviet citizens of Brezhnev’s era, many today are not preparing for revolution; they are simply withdrawing their faith. The dissident movement was not the beginning of a new world – it was a mirror held up to a dying one.`
            ]
          },
          {
            id: "on-clearance-essay",
            label: "4.",
            fullLabel: "On Clearance: One Superpower, Some Assembly Required",
            eyebrow: "soviet history",
            title: "On Clearance: One Superpower, Some Assembly Required",
            dek: "On how glasnost, perestroika, and demokratizatsiya exposed the Soviet Union’s moral, economic, and political exhaustion rather than renewing it.",
            author: ".oCam",
            form: "essay",
            subject: "Gorbachev, late Soviet reform, and the collapse of the Soviet Union",
            year: "2025",
            tags: ["history", "soviet union", "gorbachev", "glasnost", "perestroika", "collapse"],
            companion: {
              title: "Перемен! (Changes!)",
              by: "Кино",
              year: "1986",
              why: "'We want changes,' first sung in Leningrad in 1986. The country heard a demand on the state. Tsoi meant a change inside the person.",
              src: "https://www.youtube.com/embed/RtAkbc5HMjI",
              aspectRatio: "4 / 3",
  
              cue: {
                paragraph: -1,
                title: "Pizza Hut commercial",
                by: "starring Mikhail Gorbachev",
                year: "1997",
                why: "The last Soviet leader, selling pizza for the ideological opponent of the project he led into the grave, only six years after it ended. He wouldn’t eat the pizza on camera, and the ad never aired in Russia.",
                src: "https://www.youtube.com/embed/uNjLzzfQ-2o",
                aspectRatio: "4 / 3"
              }
            },
            note: "Part IV of a series on Soviet political development, tracing how reform in the late USSR functioned less as renewal than as the final unraveling of a system already hollowed out by stagnation.",
            sources: [
              { text: "Kramer, Mark. “Mikhail Gorbachev (1931–2022): Magnificent Achievements, Monumental Failures.” Davis Center for Russian and Eurasian Studies, Harvard University, 2 Sept. 2022.", url: "https://daviscenter.fas.harvard.edu/insights/mikhail-gorbachev-1931-2022-magnificent-achievements-monumental-failures" },
              { text: "Thompson, John M. Russia and the Soviet Union: A Historical Introduction from the Kievan State to the Present. 7th ed., Westview Press, 2013." }
            ],
            body: [
              `The devolution was televised. From the choreographed declarations of the Party Congress to the protests in the streets of fracturing republics, the Soviet Union’s final chapter unfolded on the screens of the world. When Mikhail Gorbachev took power in 1985, the Cold War was already simmering to an unsatisfying and undefined conclusion, but the Soviet Union itself had long since succumbed to systemic rot. His three reforms – glasnost (openness), perestroika (restructuring), and demokratizatsiya (democratization) – borrowed the language of Leninist revival, invoking the spirit of socialist reform without its revolutionary foundation. Framed as renewal, they instead dismantled the very forces still holding together the rotted corpse. Free speech revealed buried atrocities and long-suppressed resentments; democratization undermined the foundations of centralized control; and economic restructuring deepened crises that were already entrenched. The Soviet Union did not collapse because of Gorbachev’s reforms – his reforms merely untied the final knots keeping the system of institutional stagnation from unraveling entirely.`,
              `This tension between transformation and cohesion defined the Gorbachev era. His core dilemma was never resolved: how to reshape a tightly controlled state without shattering the union it governed. That dilemma became violently visible in January 1991, when Soviet troops opened fire on Lithuanian protesters in Vilnius, killing fourteen people in an assault on the city’s main television tower. As Thompson writes, “many observers concluded that the bloody January night in Vilnius symbolized the basic dilemma of the Gorbachev era: how to transform Soviet socialism without breaking up the Union of Soviet Socialist Republics (USSR) or precipitating civil conflict between reformers and conservatives” (293–94). The reforms had unleashed forces – nationalist, democratic, and moral – that no longer answered to the Party center.`,
              `Nowhere was this paradox clearer than in glasnost. The path toward collapse began not with tanks, but with typewriters. Of Gorbachev’s three reforms, none had a more immediate or destabilizing effect. Intended to rebuild public trust through transparency, glasnost instead opened the floodgates of memory and resentment. What had long been suppressed – famines, purges, gulags – was now headline material. The archives were opened, censored authors were republished, and journalists investigated state failures that had once been unspeakable. As Thompson explains, glasnost made it possible to examine topics that had long been taboo in Soviet discourse, such as the Stalinist purges and the Chernobyl disaster (295–96). Rather than healing the past, this exposure hollowed out the Soviet mythos. Faith in the state – already brittle, collapsed under the weight of its revealed history.`,
              `The paradox of glasnost was that it succeeded too well. Allowing the public to speak, it also forced them to remember – and what they remembered was betrayal, repression, and hunger disguised as sacrifice. For the first time in Soviet history, citizens were not only aware of their government’s failures – they were permitted to say them aloud. The Communist Party could no longer claim ideological purity or historical inevitability, and the moral foundation it had used to justify rule since 1917 began to disintegrate in real time. The state had spent decades presenting a “problem-free” reality, but as Gorbachev himself admitted, [[“a breach had formed between word and deed,”]] and decay had set in (Thompson 297). Glasnost did not simply destabilize public faith – it stripped the Party of its final pretense to moral authority.`,
              [
                `Unlike the tsarist regime it replaced, the Soviet state developed no vocabulary for self-critique. Even the Romanovs, for all their brutality, had conceded to reform – Alexander II acknowledged as much:`,
                { quote: `“It is better to abolish serfdom from above than to wait until it begins to abolish itself from below.”`, by: `Alexander II (Thompson 161)` },
                `But in the decades after 1917, the Soviet system cast itself as the final chapter of history: infallible, triumphant, eternal. To admit failure was to admit illegitimacy. For generations, this meant silence – not just about Stalin’s crimes, but about the very idea that the state could do wrong. Glasnost shattered that illusion. In lifting the veil, it did not merely confront the past – it destroyed the regime’s claim to moral continuity. History, once frozen, began to move again – and it did not move in the Party’s favor.`,
              ],
              `As the past was being unearthed by glasnost, the present was buckling under the weight of perestroika. Gorbachev had hoped that economic restructuring would revive a faltering system and restore material legitimacy where ideological claims had already collapsed. But the reforms, like the state itself, were riddled with contradictions. From the outset, Gorbachev insisted he was not abandoning socialism. He envisioned a “better-off, more efficient, but still socialist society” (Thompson 295). Yet what followed was neither coherent socialism nor functional central planning. The system had long since ceased to resemble anything doctrinal – what remained was a hollow bureaucratic machine, incapable of delivering goods or direction, now further destabilized by halfway reforms. By the late 1980s, the Soviet economy looked less like a workers’ state than a prime candidate for a hostile takeover: bloated with inefficiency, hollowed out by corruption, and teetering on the edge of collapse. Central ministries issued plans no one followed, while local managers were told to act independently, without the tools, freedom, or prices that made sense (Thompson 300). What emerged was a chaotic hybrid: doomed by design, defended by inertia.`,
              [
                `Gorbachev’s attempt to restructure the Soviet economy materialized through a wave of reforms – each promising efficiency, each unraveling into confusion. The most sweeping, the Law on the State Enterprise (1988), gave local managers nominal control over production, wages, and hiring, with the expectation that enterprises would become profitable and self-sustaining. But the prices they worked with were still centrally fixed and wildly unrealistic. [[“Sink or swim”]] was the mandate, but the state still held the pool (Thompson 298). A second measure introduced limited market contracts between economic units, which were meant to create competition and rational allocation. In practice, it simply meant hoarding and black-market side deals. A third reform legalized cooperative businesses in services and light industry, such as repair shops and restaurants. These co-ops were taxed heavily and charged uncontrolled prices far above the state norm, fueling inflation and inequality. Even basic goods remained scarce – by 1989, detergents and soap had vanished from shelves in Moscow and Leningrad (Thompson 299). A fourth initiative broke the state monopoly on trade and encouraged foreign investment and joint ventures, opening the Soviet economy to the outside world while providing little internal structure to manage or absorb that contact. Finally, Gorbachev attempted modest reform in agriculture, allowing families to lease state land and “arrange their agricultural work on a contract basis,” selling only a portion of their goods to the state and the rest at free market prices (Thompson 299).`,
                `These efforts bore a clear resemblance to Lenin’s New Economic Policy, which had introduced market incentives into the early Soviet system under a strategic retreat from ideological rigidity. But where Lenin had the force of revolution and central control behind him, Gorbachev faced a fragmented system already eroded by bureaucratic drift and exposed to market forces without safeguards. The agricultural sector, like the rest of the economy, was still overmanaged, underproductive, and structurally incapable of self-correction. Thompson summarizes the fallout succinctly:`,
                { quote: `“The tangible and quick benefits they had expected had not materialized, and many citizens felt they were in fact worse off than before.”`, by: `Thompson 299`, plain: true },
                `Perestroika did not energize the economy – it merely shifted the burden of failure down the chain, to workers, managers, and consumers who were given new responsibilities without new tools – a familiar arrangement under capitalist structures.`
              ],
              `Ultimately, perestroika failed not just because the reforms were flawed, but because they were incomplete. Gorbachev introduced market logic without market mechanisms, decentralization without real autonomy. The result was paralysis. Central planners resisted change, local managers lacked authority, and workers saw no reason to adapt when prices rose and goods disappeared. As the economy faltered, so too did the public’s patience. In hindsight, the reforms looked less like a renewal of socialism and more like a soft dismantling of whatever was in its shadow – a laying of groundwork for the oligarchic seizure of the 1990s (Thompson 299–300).`,
              `Whether intended or not, perestroika stripped the system of its ideological and structural defenses, priming it for absorption into global capital. With trust in both production and Party evaporating, Gorbachev turned to political reform – not to democratize power from below, but to salvage control from above. Demokratizatsiya, his final reform, would open the system further – but it would also expose how little legitimacy the center still held. The very process meant to legitimize the regime through participation instead highlighted how little there was left to participate in.`,
              `In retrospect, demokratizatsiya exposed the deeper fragility of any system that builds political participation around loyalty to a single party. Once the Party lost its grip – ideologically through glasnost, materially through perestroika – its institutions collapsed like scaffolding with nothing to support. The system had conditioned obedience, not civic engagement. It had outlawed alternatives, not out-argued them. In theory, demokratizatsiya was meant to widen political inclusion, introduce competitive elections, and stimulate popular engagement. In practice, it destabilized the hierarchy without replacing it. Elections were held, but the Party's legitimacy had already evaporated. New bodies appeared, but their power was uncertain and their authority questioned. As Thompson explains, the reforms “paved the way for adoption of a multiparty system,” but they did so in a landscape stripped of ideological coherence or shared civic infrastructure (307).`,
              `As Andrei Arvidus writes in the Davis Center's reflection on Gorbachev’s legacy, his moral vision [[“collided with a political culture that rewarded compliance, not conviction”]] (“Mikhail Gorbachev: Magnificent Achievements, Monumental Failures,” Davis Center for Russian and Eurasian Studies, Harvard University, 2022). So when those alternatives finally emerged – whether nationalist, capitalist, or opportunist – they didn’t need to offer solutions. They just had to be not-Communist. The result wasn’t democratization; it was a scramble for power. And in that vacuum, the ones best positioned to seize control weren’t the people, but the profiteers: well-connected apparatchiks and emerging oligarchs poised to privatize the wreckage. Russia, in that moment, wasn’t the exception – it was a prototype. What collapsed in 1991 wasn’t just a regime, but a structure now eerily familiar: power shifting not through vision, but through whoever speaks the loudest in the void – and has the capital to make it echo.`,
              `By the time the August 1991 coup was staged against Gorbachev, the outcome barely mattered. His authority had eroded so completely – politically, economically, symbolically – that removing him felt less like a revolution and more like a boardroom ousting. He returned to office days later, but it was ceremonial. The real power had already moved elsewhere: into the hands of nationalist leaders, rising oligarchs, and opportunists ready to carve up the remains. The Soviet Union would dissolve within months, not with a bang, but with a press conference. The remaining republics were left to chart their own futures – some with hope, others with unease – all still deeply entangled in the wreckage of a superpower whose reach had collapsed but whose consequences endured.`,
              `In the end, the collapse of the Soviet Union wasn’t televised as tragedy or triumph. It was rendered into spectacle – bite-sized, branded, and broadcast. The devolution was televised – as liquidation: the face of communism in the West, rebranded as the smiling mascot for the very system he once stood against – available for delivery.`
              ]
            }
          ]
        },
        {
          group: "business",
          id: "munchables-napkin-to-node",
          label: "napkin to node",
          aim: "trace it from the farm to the register",
          type: "writing-presentation",
          eyebrow: "supply chain",
          title: "Munchables: Napkin to Node",
          dek: "A grab-and-go lunch kit traced from the farm to the register: who supplies what, how goods and information move, and the systems that keep a product with a few-day shelf life from going to waste.",
          author: ".oCam",
          form: "group project",
          subject: "Supply chain node map, supplier table, and ERP + DBMS plan for Munchables by Munch Time",
          year: "2026",
          tags: ["supply chain", "node map", "suppliers", "cold chain", "erp", "dbms"],
          note: "The Napkin to Node assignment for Computer Management, with Ana, Carla, Malaya, and Yug.",
          slides: [
            { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/munchables/slide-01.png", alt: "Title – Munchables, Napkin to Node, by Munch Time" },
            { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/munchables/slide-02.png", alt: "Product Description – a grown-up grab-and-go lunch kit" },
            { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/munchables/slide-03.png", alt: "The Node Map – every tier from raw materials to the customer, goods one way and information both ways" },
            { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/munchables/slide-04.png", alt: "The Supplier Table – goods and services, why each is critical, and sourcing" },
            { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/munchables/slide-05.png", alt: "The Systems – ERP and DBMS for a product that spoils in days" },
          ]
        },
        imdaCapstone,
        {
          id: "gorongosa-elephant-action-plan",
          label: "elephants = jobs",
          aim: "improve human conditions first",
          type: "writing-takes",
          eyebrow: "conservation economics",
          title: "Stabilizing and Increasing Elephant Populations in Gorongosa by Caring About the Humans Who Live There",
          dek: "Gorongosa’s elephant crisis isn’t just about conservation; it’s a socioeconomic imbalance where short-term survival undermines long-term stability for both humans and wildlife.",
          author: ".oCam",
          form: "action plan",
          subject: "A community-first plan against elephant poaching in Gorongosa National Park, Mozambique",
          tags: ["conservation", "economics", "poaching", "eco-tourism", "drones", "mozambique"],
          year: "2025",
          companion: {
            title: "Our Gorongosa",
            by: "James Byrne",
            year: "2019",
            why: "The full documentary, an hour long. Dominique Gonçalves runs the park’s elephant ecology project, and most of what she shows you is people: health care, farming, girls in school.",
            src: "https://www.youtube.com/embed/BrsgYqn_v1o",
            aspectRatio: "16 / 9"
          },
          note: "A think tank action plan for Biology, 2025, with Cole. Revised after feedback.",
          sources: [
            { text: "Economic data: Did approved ivory trade spur illegal activity? (NBER Digest)", url: "https://www.nber.org/digest/sep16/did-legal-ivory-sale-increase-smuggling-and-poaching" },
            { text: "Conservation data: comparable conservation study, open border, plane survey (WWF, KAZA elephant survey)", url: "https://files.worldwildlife.org/wwfcmsprod/files/Publication/file/1mo57uy5sd_KAZA_Elephant_Survey_Fact_Sheet.pdf" },
            { text: "Ex-poacher administrator opinion piece", url: "https://www.mahohboh.org/the-great-elephant-census-gec/" },
            { text: "Poaching correlation to poverty rates (Nature Communications)", url: "https://www.nature.com/articles/s41467-019-09993-2" },
            { text: "Ivory price inelasticity: price change ≠ poaching change (2020 study)", url: "https://alevchenko.com/Do_et_al.pdf" },
            { text: "Elephant and tourism loss correlation (2016 study)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5097124/" },
            { text: "Enforcement effectiveness: enforcement ≠ less poaching (Conservation Letters)", url: "https://conbio.onlinelibrary.wiley.com/doi/10.1111/conl.12618" },
            { text: "Human behaviors: rat trial of choices as related to options and outcomes", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7386559/" },
            { text: "Poverty and poaching: where poverty is, poaching is", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6538616/" },
            { text: "EarthRanger: free data management for conservation groups", url: "https://www.earthranger.com/" }
          ],
          groups: [
            {
              label: "the problem",
              takes: [
                {
                  id: "elephant-the-problem-1",
                  era: "1 · overview of the problem",
                  title: "The Short",
                  body: [
                    `The elephant population in Gorongosa National Park has declined severely due to poaching and habitat loss, both driven largely by poverty and the illegal ivory trade. Elephants are keystone species that are vital for maintaining ecosystems through seed dispersal, water access creation, and vegetation control. Losing them leads to ecosystem collapse, carbon loss, and decreased biodiversity.`
                  ]
                },
                {
                  id: "elephant-the-problem-2",
                  era: "1 · overview of the problem",
                  title: "The Long",
                  body: [
                    `The elephant population in Gorongosa National Park continues to decline at an alarming rate, driven mainly by poaching and poverty-related pressures. Research shows that even with nearly $600 million spent annually on enforcement, poaching rates have remained largely unchanged, suggesting that militarized protection alone doesn’t work. A 2014 study found that reducing poverty and corruption near protected areas has a far greater impact on lowering poaching rates than traditional law enforcement.`,
                    `Economically, each elephant killed represents a loss of roughly $10,000 in annual tourism revenue, weakening local economies and discouraging sustainable development. Studies on ivory price inelasticity show that poaching doesn’t even decline when ivory prices fall, meaning the problem is systemic, not just market-driven. It mirrors addiction studies, which consistently show that people and even rats turn to drugs or other types of illegal or illicit activity, like poaching, because of a lack of alternatives, not a desire for destruction. This reflects an underlying economic trap: survival depends on exploiting the very resources that could sustain the community long-term. In short, Gorongosa’s elephant crisis isn’t just about conservation; it’s a socioeconomic imbalance where short-term survival undermines long-term stability for both humans and wildlife.`
                  ]
                }
              ]
            },
            {
              label: "the plan",
              takes: [
                {
                  id: "elephant-the-plan-1",
                  era: "2 · our approach",
                  body: [
                    `Our think tank believes that protecting elephants requires improving human conditions first. Reducing poverty and creating sustainable job opportunities will make poaching less appealing and conservation more profitable. Instead of relying on law enforcement, which has proven expensive and ineffective, we will develop economic and educational programs centered around conservation, surveillance technology, and eco-tourism initiatives that generate income for local communities while safeguarding wildlife.`
                  ]
                },
                {
                  id: "elephant-the-plan-2",
                  era: "3 · direct action plan",
                  body: [
                    `We will begin with a pilot program in Gorongosa National Park, targeting a specific region to test and refine our approach. The program will focus on economic empowerment, providing local communities with sustainable job opportunities tied directly to elephant conservation, such as drone surveillance, ecological monitoring, and eco-tourism operations. Alongside employment, we will implement educational programs to raise awareness about the ecological and economic importance of elephants. By combining technology, training, and community-led initiatives, the pilot aims to reduce poaching, strengthen local economies, and create a scalable model that can be expanded to other regions once proven effective.`,
                    [
                      `1. Select pilot site. Identify one community bordering Gorongosa with high poaching rates. Conduct baseline surveys to understand local income, attitudes toward elephants, and existing poaching pressures.`,
                      `2. Engage stakeholders. Meet with local chiefs, elders, and community leaders to build trust and local support. Coordinate with Gorongosa park officials, wildlife authorities, and international conservation NGOs.`,
                      `3. Education and awareness campaign. Run a grassroots campaign to show that “elephants = jobs,” emphasizing how elephant survival drives tourism and local income. Use local radio, schools, and village meetings to spread awareness. Present data showing that each elephant brings in ~$10,000 in tourism revenue, far more than one-time ivory income.`,
                      `4. Recruitment and training. Recruit unemployed youth and former poachers to train as “rangers without guns.” Provide technical training from drone specialists and ecologists to operate drones for elephant surveillance, log and report sightings using platforms like EarthRanger, and learn ecological basics and why elephant protection benefits the land.`,
                      `5. Procure equipment. Purchase low-cost conservation drones (e.g., DJI Mavic 3 at ~$1,000). If grants allow, upgrade to fixed-wing long-range drones (~$20,000) for extended patrols and night operations.`,
                      `6. Launch surveillance program. Begin drone patrols over key elephant corridors. Collect population and movement data, and track possible poaching activity. Implement a community whistleblowing system offering small rewards for tip-offs about illegal activity.`,
                      `7. Tourism development and revenue loop. As elephant populations and safety improve, develop partnerships with local lodges, food shops, guides, and artisans. Market eco-tourism and “adopt-an-elephant” campaigns internationally. Ensure a percentage of profits cycles directly back into community wages and drone program upkeep. Offer whistleblower rewards to deter activity and encourage reporting.`,
                      `8. Monitoring and evaluation. Conduct quarterly reports on elephant sightings and population stability, the number of poaching incidents, and local employment data. Adjust or expand the program based on success metrics.`
                    ]
                  ]
                }
              ]
            },
            {
              label: "who's involved",
              takes: [
                {
                  id: "elephant-whos-involved-1",
                  era: "4 · affected and interested groups",
                  body: [
                    [
                      `Directly affected: elephants, local communities, and Gorongosa park staff.`,
                      `Interested parties: government officials and international conservation groups, tourism companies, and ivory consumers.`
                    ]
                  ]
                },
                {
                  id: "elephant-whos-involved-2",
                  era: "5 · experts and non-experts consulted",
                  body: [
                    [
                      `Conservation economists (local universities, NGOs): quantify economic losses from poaching and gains from tourism.`,
                      `Ecologists and biologists (E.O. Wilson Laboratory): teach elephant ecology and ecosystem roles.`,
                      `Data and drone specialists (EarthRanger, Center for Wildlife Studies): train and maintain surveillance and data collection programs.`,
                      `Community leaders (chiefs, elders, teachers): gain legitimacy and communicate with locals.`,
                      `Former poachers (recruited locally, Ron Thomson): share insight and promote conversion to conservation.`
                    ]
                  ]
                }
              ]
            },
            {
              label: "outcomes and risks",
              takes: [
                {
                  id: "elephant-outcomes-and-risks-1",
                  era: "6 · expected outcomes",
                  body: [
                    [
                      `For elephants: lower poaching rates due to active monitoring and economic shifts, better health outcomes for elephants in the region, improved safety and population recovery, and healthier, more balanced ecosystems.`,
                      `For local communities: new employment in conservation, tourism, and data management, increased economic stability through sustainable revenue streams, and a stronger connection between local livelihoods and elephant protection.`
                    ]
                  ]
                },
                {
                  id: "elephant-outcomes-and-risks-2",
                  era: "7 · potential constraints",
                  body: [
                    [
                      `Economic: high upfront costs for training and technology; dependence on grant funding.`,
                      `Political: need for local and national government approval.`,
                      `Cultural: resistance to outside intervention or skepticism of long-term benefits.`,
                      `Technological: drone operation limits in poor weather; maintenance and replacement costs.`,
                      `Time: results (tourism growth, population rise) will take years to measure.`
                    ]
                  ]
                },
                {
                  id: "elephant-outcomes-and-risks-3",
                  era: "8 · risks and tradeoffs",
                  body: [
                    [
                      `Carrying out the plan: high short-term costs, possible resistance or corruption, a long implementation timeline, and increased surveillance costs.`,
                      `Not carrying out the plan: continued poaching, total elephant collapse, economic stagnation, and a decline in biodiversity and tourism potential.`
                    ]
                  ]
                },
                {
                  id: "elephant-outcomes-and-risks-4",
                  era: "9 · long-term vision",
                  body: [
                    `After successful piloting, the program will expand across Mozambique, using data gathered from the Gorongosa model. The ultimate goal is to hand control to local communities, ensuring self-sustaining protection and stewardship over elephant populations without foreign dependence.`
                  ]
                }
              ]
            },
            {
              label: "revisions",
              takes: [
                {
                  id: "elephant-revisions-1",
                  era: "10 · revisions, adjustments, and additional proposals",
                  title: "Addressing the Drone Range Issue",
                  body: [
                    `Current problem: low-tier drones like the DJI Mavic 3 Enterprise (and the Mavic 2) are shorter-range and battery-grade drones (about 15 km max flight distance and ~45-minute battery life). For a large park like Gorongosa and the aim to scale to the entire continent, this is a real constraint.`,
                    `Proposed adjustment: multi-tier deployment is a feature, not a bug. Smaller quadcopters such as the Mavic 3 will serve for training and close-range patrols, either near local communities or to assist foot patrols and outposts. Long-range drones like the Quantum-Systems Trinity F90 or WingtraOne will cover large-area surveys, with both integrated into the EarthRanger data network. Attempts to find partnerships that showcase the ability of newer drone developments, or the addition of individuals or backers like the original issue prompter, would provide an opportunity for mutual benefit in the resolution of this issue or the proposal of more comprehensive solutions.`,
                    [
                      `The local-to-nationwide scalable model: we are not looking to monitor the entire continent in one day; this pilot is aimed at seeking the feasibility, effectiveness, and scalability of such a model.`,
                      `Even if the Mavic 3 does not end up being the main surveying and surveillance tool, it will serve as a valuable introductory training tool, a quick and efficient reconnaissance assistant, and visible proof of developments in the program to the communities who may benefit from, learn from, or use it.`,
                      `NGOs and companies like Air Shepherd provide examples of existing use cases and solutions already being employed in Africa.`
                    ],
                    [
                      `Opportunities for refinement and better ground solutions: the installation of small outposts throughout the savannah could provide useful resting stations for both the humans and drones partaking in this program. Outfitting these stations with solar panels to charge batteries to be swapped in and out of drones would help with the range and battery concerns.`,
                      `Water and food rations could replenish ground patrols that use these stations when necessary.`,
                      `These would have to be as minimally intrusive as possible to the wildlife being protected. Conversations and research would have to happen to determine the impact these would have on local populations.`
                    ]
                  ]
                },
                {
                  id: "elephant-revisions-2",
                  era: "10 · revisions, adjustments, and additional proposals",
                  title: "Expanding on Economic Sustainability",
                  body: [
                    `Current problem: the reliance on grants and external support provides an opportunity for expansion on the funding-feedback loop we hope to establish as part of this pilot.`,
                    `Proposed adjustment: we aim to lean into the locally managed cooperative model. Local business partnerships with lodging, eateries, or tourism spots all provide opportunities for highly beneficial partnerships.`,
                    [
                      `Community shared-profit model: a collection of small fees on partnered businesses using program benefits, data, or services could be reinvested into the model to further propagate success.`,
                      `Park entry fees, safari licensing or programs, and merchandising all provide opportunities to directly put the data and surveillance being performed and collected into a monetary output.`,
                      `This aims to make the plan less dependent on local acceptance and more focused on offering a mutually beneficial hand to take. In line with the original thesis that lack of options leads to the outcomes we see today, we aim to offer a new option that, in time, will be one supplied and run by the community itself.`
                    ]
                  ]
                },
                {
                  id: "elephant-revisions-3",
                  era: "10 · revisions, adjustments, and additional proposals",
                  title: "Training and Technology Scope Expansion",
                  body: [
                    `Current problem: the plan currently focuses on one type of technology and presents many technology-based solutions and employment opportunities for locals. Not all locals will be willing or able to partake in this immediately.`,
                    `Proposed adjustment: expand the technological scope to include sensors, camera traps, and AI-based software, making the program not only future-focused but more versatile and robust in surveillance and surveying capabilities.`,
                    [
                      `Reducing reliance on one tool type and preparing for the future: the overreliance on drones alone would be a mistake, and it would be foolish to consider them the sole technological advancement that could assist in the field.`,
                      `Autonomous surveillance tools, and tools that don’t require foot patrols to be closely positioned to possibly dangerous situations where they may encounter poachers or elephants, help to increase sustainability, safety, and future technological preparedness.`
                    ],
                    [
                      `Wide-ranging transferable skills: include maintenance technicians, data analysts, eco-tourism guides, mechanics, drivers, and more blue-collar opportunities within the program.`,
                      `Providing a greater range of skill sets increases the probability of greater economic prospects for the region and employability in the population.`,
                      `More roles, more jobs. More diverse jobs, more diverse employable persons.`,
                      `Less tech-focused roles allow for more immediate opportunities for locals and a starting point to grasp in the pursuit of more advanced roles, if they choose to do so.`
                    ]
                  ]
                },
                {
                  id: "elephant-revisions-4",
                  era: "10 · revisions, adjustments, and additional proposals",
                  title: "Closing Notes",
                  body: [
                    `These proposed refinements hope to reinforce the program’s technological range and future-proofing, strive for local inclusivity, and support long-term sustainability. We hope this creates a model that evolves alongside both environmental and social needs, while being the spark needed to create a better path forward for the people and elephants of Gorongosa.`
                  ]
                }
              ]
            }
          ]
        },
        {
          id: "myth-of-the-hero",
          type: "writing-presentation",
          group: "film & media",
          aim: "uncomplicate the obfuscated",
          eyebrow: "media criticism",
          title: "The Myth of the Hero",
          dek: "How Invincible uses violence not for shock, but to excavate the ideological foundations hidden beneath superhero mythology.",
          author: ".oCam",
          form: "presentation",
          subject: "Invincible (2021)",
          year: "2026",
          tags: ["media criticism", "animation", "ideology", "superhero", "violence", "invincible"],
          companion: {
            title: "No More Heroes",
            by: "The Stranglers",
            year: "1977",
            why: "In 1977 the Stranglers asked where the heroes went, the same year Spider-Man got his first live-action series. Pull a hero myth apart and you find power, asking to be called righteous.",
            src: "https://www.youtube.com/embed/2B4bsqYxwo0",
            aspectRatio: "4 / 3"
          },
          note: "A slide-based critical reading built on Foster's framework for literary violence.",
          sources: [
            { text: "Foster, Thomas C. “…More Than It’s Gonna Hurt You: Concerning Violence.” How to Read Literature Like a Professor, ch. 11." },
            { text: "Invincible. Created by Robert Kirkman, season 1, Amazon Prime Video, 2021." },
            { text: "“Omni-Man vs. The Guardians of the Globe.” YouTube, uploaded by Prime Video.", url: "https://www.youtube.com/watch?v=o0TlCQC_ljw" },
            { text: "“The Train Scene (Invincible).” YouTube, uploaded by Everything Super.", url: "https://www.youtube.com/watch?v=QtboCS9BvtA" },
            { text: "“‘Think Mark THINK’ | Invincible Season 1.” YouTube, uploaded by K⁷.", url: "https://www.youtube.com/watch?v=DYzd71fUkMo" }
          ],
          slides: [
            { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/the-myth-of-the-hero/myth-01.png?v=3", alt: "Title – The Myth of the Hero" },
            { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/the-myth-of-the-hero/myth-02.png", alt: "Background – Omni-Man, Mark, Viltrumites" },
            { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/the-myth-of-the-hero/myth-03.png", alt: "Foster's Framework – violence is never meaningless" },
            { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/the-myth-of-the-hero/myth-04.png", alt: "The Traditional Myth vs. what Invincible delivers" },
            { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/the-myth-of-the-hero/myth-05.png", alt: "Violence as Revelation" },
            { type: "video", videoId: "o0TlCQC_ljw",  alt: "Omni-Man vs. The Guardians of the Globe" },
            { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/the-myth-of-the-hero/myth-06.png?v=3", alt: "Earth's Greatest Hero – the massacre as revelation" },
            { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/the-myth-of-the-hero/myth-07.png", alt: "Violence as Dehumanization" },
            { type: "video", videoId: "QtboCS9BvtA",  alt: "The Train Scene" },
            { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/the-myth-of-the-hero/myth-08.png?v=3", alt: "Maybe This Time You'll Learn – civilians as collateral" },
            { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/the-myth-of-the-hero/myth-09.png", alt: "Violence as Inheritance" },
            { type: "video", videoId: "DYzd71fUkMo",  alt: "Think Mark THINK" },
            { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/the-myth-of-the-hero/myth-10.png?v=2", alt: "Think Mark – ideological violence as the real climax" },
            { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/the-myth-of-the-hero/myth-11.png", alt: "Violence Was Always the Point" },
          ]
        },
        {
          id: "persona-essay",
          label: "another’s silence",
          aim: "read a film through a theory",
          films: [{ slug: "persona-1966", title: "Persona", year: "1966", piece: "persona" }],
          eyebrow: "psychology & film",
          title: "The Self in Another’s Silence",
          dek: "A social psychology reading of Bergman’s Persona through self-concept, self-presentation, and attribution, where identity only holds as long as other people keep confirming it.",
          author: ".oCam",
          form: "essay",
          subject: "Ingmar Bergman’s Persona (1966), read through self-concept, self-presentation, and attribution",
          year: "2025",
          tags: ["psychology", "film", "ingmar bergman", "persona", "attribution", "goffman"],
          companion: {
            title: "I’ll Be Your Mirror",
            by: "The Velvet Underground & Nico",
            year: "1967",
            why: "After a show, Nico told Lou Reed, “I’ll be your mirror,” so he wrote her the line back as a song. She only got it right after crying through take after take, then singing it once more, quietly. A self handed back by someone else.",
            src: "https://www.youtube.com/embed/KGZWb1SIiR4",
            aspectRatio: "16 / 9"
          },
          note: "Written for Personal Psychology. The film itself sits in the film section, in world cinema.",
          sources: [
            { text: "Bergman, Ingmar, director. Persona. Svensk Filmindustri, 1966. Kanopy." },
            { text: "Goffman, Erving. The Presentation of Self in Everyday Life. 1959." },
            { text: "Myers, David G. Social Psychology. 10th ed., McGraw-Hill, 2010." },
            { text: "Ross, Lee. “The Intuitive Psychologist and His Shortcomings: Distortions in the Attribution Process.” Advances in Experimental Social Psychology, vol. 10, 1977, pp. 173–220." }
          ],
          body: [
            "Ingmar Bergman's Persona (1966) follows two women whose identities progressively dissolve into one another over a single summer. Elisabet Vogler (Liv Ullmann) is a celebrated stage actress who, in the middle of a performance, goes silent. She is not physically ill – the silence is chosen, and she offers no explanation for it. She is eventually released from psychiatric care into the custody of Alma (Bibi Andersson), a young nurse assigned to accompany her to a remote seaside cottage. What follows is a prolonged and deeply unequal relationship: Alma talks constantly – confessing, performing, reflecting – while Elisabet says nothing. Over weeks of isolation, Alma begins attributing enormous depth and meaning to Elisabet's silence, and the boundary between the two women slowly collapses (Bergman).",
            "The collapse is not only internal. In one of the film's most unsettling scenes, Elisabet's husband arrives at the cottage and, without apparent confusion or hesitation, addresses Alma as his wife. He speaks to her with the intimacy of a marriage, touches her, and eventually kisses her – while Elisabet stands nearby and watches. Alma neither corrects him nor fully resists. The scene is not played as farce or accident. Bergman treats it as revelation: the husband, who has known Elisabet for years, cannot tell the two women apart, or perhaps no longer cares to. What had been a psychological blurring becomes, in this scene, something confirmed from the outside. By the film's end, Bergman renders the women cinematically indistinguishable, most strikingly in a composite close-up that merges half of each face into a single image (Bergman). Persona is less a conventional narrative than a meditation on selfhood, performance, and attribution: how people construct explanations for others when behavior is ambiguous.",
            "This paper analyzes Persona through three social psychological principles: self-concept, self-presentation, and attribution. Through these concepts, the film shows that identity is not fixed or entirely private. Instead, Bergman presents the self as something shaped through social interaction, performed through roles and appearances, and distorted when people interpret another person’s behavior through their own assumptions.",
            "The first principle that helps explain Persona is self-concept, or the way people understand and define who they are. In social psychology, self-concept is not treated as something completely isolated inside the individual. It is shaped by roles, relationships, social comparison, and the feedback people receive from others (Myers 39-41). This matters in Persona because Alma’s identity begins the film as relatively stable, but becomes increasingly unstable as her relationship with Elisabet removes ordinary social boundaries.",
            "The research on self-concept supports this interpretation by emphasizing that identity is shaped through social interaction rather than formed in isolation. Social psychologists argue that people develop their sense of self through reflected appraisal, or the way they believe others see and evaluate them, as well as through the roles they occupy and the comparisons they make with others. As discussed in Social Psychology (Myers 10th Edition), the self is constructed through ongoing interaction and feedback, not simply discovered internally. In Persona, this process is disrupted because Elisabet refuses to provide normal feedback. Her silence removes the usual social cues that would help stabilize Alma’s identity, forcing Alma to rely on her own interpretations instead. Rather than withdrawing from social interaction, Elisabet reorganizes it, using silence to control what can be known, said, or confirmed, forcing others to generate meaning in her place. This is especially visible in scenes where Alma begins confessing deeply personal experiences, such as her sexual encounter on the beach. Rather than simply recounting an event, Alma appears to be constructing her identity in real time, shaping how she sees herself through how she imagines Elisabet perceives her. In this way, the film reflects social psychological research by showing that the self depends on interaction, but it also intensifies that idea by presenting a situation where the absence of response becomes just as powerful as direct feedback (Bergman; Myers 39-41).",
            "The second principle that helps explain Persona is self-presentation, or the way individuals attempt to control how they are perceived by others. Social psychologist Erving Goffman describes social interaction as a kind of performance in which people manage impressions by presenting certain traits while concealing others (Goffman 17-18). According to this view, individuals do not simply express a stable inner self; they actively construct an identity that fits the situation and influences how others respond (Goffman 17-18). This distinction between what a person intentionally communicates and what they unintentionally reveal shows that identity is both performed and interpreted, rather than fixed.",
            "This concept is central to Persona, especially through Elisabet, whose identity is already tied to performance as an actress. Her decision to stop speaking can be understood not as the absence of self-presentation, but as a more extreme form of it. By refusing verbal communication, Elisabet removes one layer of performance while still controlling how she is perceived through silence, expression, and observation. At the same time, Alma initially presents herself through clear social roles: she is professional, talkative, and emotionally open in a way that aligns with expectations of a nurse and a “normal” young woman. However, as the film progresses, Alma’s ability to maintain this presentation breaks down. Her confessions become more intense, her behavior more unstable, and the gap between her outward role and inner experience becomes increasingly visible (Bergman; Goffman 17-18).",
            "The third principle that helps explain Persona is attribution, or the process of explaining why people behave the way they do. Lee Ross describes attribution theory as the way ordinary people act like “naive psychologists,” trying to understand the causes and meanings of the events they witness (Ross 174–75). However, Ross also argues that this process is often distorted through the fundamental attribution error, where people overestimate internal causes and underestimate situational ones (Ross 183–84). Alma’s interpretation of Elisabet’s silence is a clear example of this. Rather than reading Elisabet’s muteness mainly as the result of circumstance, trauma, or psychological crisis, Alma increasingly treats it as evidence of Elisabet’s character. She attributes the silence to depth, superiority, judgment, or hidden wisdom, even though the situational explanation is visible from the beginning: Elisabet is a woman in the middle of a breakdown. Alma turns an ambiguous behavior into a dispositional truth.",
            "The husband scene makes this attributional confusion even more concrete. When Elisabet’s husband arrives and addresses Alma as his wife, he treats Alma’s presence and behavior as evidence that she is Elisabet, rather than recognizing the situational reality that Alma is a different woman standing in a psychologically unstable role. Identity ceases to function as a stable or internal property and instead becomes dependent on recognition; once Alma is treated as Elisabet, the distinction between them loses its social force. Alma’s failure to fully correct him deepens the confusion, because she begins acting inside the mistaken attribution instead of resisting it. The film also reflects actor-observer bias. Alma, as the actor, explains her own unraveling through the situation: Elisabet’s silence, the isolation, and the pressure of the relationship. Elisabet, as observer, reduces Alma to a type in her letter, treating Alma’s behavior as something revealing about her personality rather than as a response to the situation. In this way, Persona does not simply mention attribution; it dramatizes how attribution works from multiple angles. Alma, Elisabet, the husband, and the audience all try to explain what they are seeing, but those explanations reveal the instability of perception itself. The film conforms to attribution research by showing how people construct meaning from ambiguous behavior, but it pushes the principle further by making attribution so unstable that identity itself begins to collapse (Bergman; Ross 174–84).",
            "Persona demonstrates that identity is not something stable or self-contained, but something that emerges through interaction, performance, and interpretation. Through self-concept, the film shows how Alma’s sense of self becomes unstable when it is no longer grounded in clear social roles or feedback. Through self-presentation, Elisabet’s silence reveals that identity can be controlled and performed even in the absence of speech, while Alma’s unraveling shows how fragile those performances can be. Most powerfully, through attribution, the film exposes how individuals attempt to impose meaning on ambiguous behavior, often attributing their own assumptions to others' character. This process extends beyond the characters themselves to include Elisabet’s husband and even the audience, all of whom are forced to interpret without certainty. In doing so, Persona not only reflects social psychological theory, but pushes it to its limit, suggesting that when interaction, performance, and interpretation lose stability, the boundary between individuals can collapse entirely. Bergman ultimately presents the self not as something possessed, but as something constructed – not something that simply dissolves under pressure, but something whose apparent stability depends on ongoing social reinforcement, and which disappears once that reinforcement breaks down."
          ]
        },
        {
          group: "journals",
          label: "Architecture Journals",
          aim: "stand inside it, then ask why it was built",
          type: "writing-series",
          entries: [
            {
              id: "isbcc-site-visit",
              label: "i.",
              fullLabel: "islamic forms in boston brick",
              type: "writing-presentation",
              eyebrow: "architecture",
              title: "Islamic Forms in Boston Brick",
              dek: "A site visit to Roxbury's Islamic Society of Boston Cultural Center, where minaret, dome, and pointed arch are rebuilt in Boston brick.",
              author: ".oCam",
              form: "presentation",
              subject: "Islamic Society of Boston Cultural Center (Steffian Bradley Associates, 2009)",
              year: "2026",
              tags: ["architecture", "islamic architecture", "boston", "roxbury", "site visit", "sketch"],
              companion: {
                title: "Disco Maghreb",
                by: "DJ Snake",
                year: "2022",
                why: "A Franco-Algerian kid from outside Paris sets the gasba, a traditional Algerian flute, over a club beat. He named it for an Oran record shop shut since 2005, and the shop came back to life. Old forms, new city.",
                src: "https://www.youtube.com/embed/M7xQEdKHtv0",
                aspectRatio: "16 / 9"
              },
              note: "Site Visit Journal #1 for ART 230, built from on-site photographs and labeled sketches.",
              sources: [
                { text: "Greenleaf, Cameron. Site visit photographs, sketches, and class notes. ART 230, University of Massachusetts Boston, 2026." }
              ],
              slides: [
                { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/isbcc-site-visit/isbcc-01.png", alt: "Title – Islamic Society of Boston Cultural Center" },
                { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/isbcc-site-visit/isbcc-02.png", alt: "Overview – Islamic Forms in Boston Brick, labeled front sketch" },
                { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/isbcc-site-visit/isbcc-03.png", alt: "Locational Context – A Welcoming Corner" },
                { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/isbcc-site-visit/isbcc-04.png", alt: "Scale & Structure – Stacked Brick Masses" },
                { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/isbcc-site-visit/isbcc-05.png", alt: "Materials – A Dressed Front, a Plain Back" },
                { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/isbcc-site-visit/isbcc-06.png", alt: "Arches & Light – Framed by the Arch" },
                { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/isbcc-site-visit/isbcc-07.png", alt: "Arcade – Into the Arcade" },
                { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/isbcc-site-visit/isbcc-08.png", alt: "Courtyard – The Courtyard and Iwan" },
                { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/isbcc-site-visit/isbcc-09.png", alt: "Fenestration – The Arched Windows, labeled window sketch" },
                { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/isbcc-site-visit/isbcc-10.png", alt: "Ornamentation & Landscape – The Fence and Garden" },
                { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/isbcc-site-visit/isbcc-11.png", alt: "Minaret – The Main Attraction" },
                { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/isbcc-site-visit/isbcc-12.png", alt: "Minaret – Shaft and Corbelled Bands" },
                { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/isbcc-site-visit/isbcc-13.png", alt: "Ornamentation – The Lantern and Finial" },
                { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/isbcc-site-visit/isbcc-14.png", alt: "Dome – The Hidden Dome" },
                { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/isbcc-site-visit/isbcc-15.png", alt: "Dome Detail – Clerestory and Crescent" },
              ]
            },
            {
              id: "carpenter-center-site-visit",
              label: "ii.",
              fullLabel: "brutal in the best way",
              type: "writing-presentation",
              eyebrow: "architecture",
              title: "Brutal in the Best Way",
              dek: "Le Corbusier's only North American building, where the ideas of International Modernism are cast in raw concrete and opened to anyone walking through.",
              author: ".oCam",
              form: "presentation",
              subject: "Carpenter Center for the Visual Arts (Le Corbusier, 1963)",
              year: "2026",
              tags: ["architecture", "brutalism", "le corbusier", "modernism", "cambridge", "site visit", "sketch"],
              companion: {
                title: "Concret PH",
                by: "Iannis Xenakis",
                year: "1958",
                why: "Burning charcoal, cut into one-second pieces and layered until it sounds like crystal. Xenakis made it while designing buildings for Le Corbusier. One raw material, left raw.",
                src: "https://www.youtube.com/embed/XsOyxFybxPY",
                aspectRatio: "4 / 3"
              },
              note: "Site Visit Journal #2 for ART 230, built from on-site photographs and labeled sketches.",
              sources: [
                { text: "Greenleaf, Cameron. Site visit photographs, sketches, and class notes. ART 230, University of Massachusetts Boston, 2026." }
              ],
              slides: [
                { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/carpenter-center-site-visit/carpenter-01.png", alt: "Title – The Carpenter Center for the Visual Arts" },
                { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/carpenter-center-site-visit/carpenter-02.png", alt: "Overview – International Brutal Modernism, labeled sketch" },
                { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/carpenter-center-site-visit/carpenter-03.png", alt: "Locational Context – Out of Place, On Purpose" },
                { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/carpenter-center-site-visit/carpenter-04.png", alt: "Scale & Structure – Lungs and a Spine" },
                { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/carpenter-center-site-visit/carpenter-05.png", alt: "Materials – Béton Brut" },
                { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/carpenter-center-site-visit/carpenter-06.png", alt: "Landscape – Concrete in the Garden" },
                { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/carpenter-center-site-visit/carpenter-07.png", alt: "Natural Light – Sculpted by the Sun" },
                { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/carpenter-center-site-visit/carpenter-08.png", alt: "Color – Echoes of De Stijl" },
                { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/carpenter-center-site-visit/carpenter-09.png", alt: "Pilotis – Concrete That Floats" },
                { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/carpenter-center-site-visit/carpenter-10.png", alt: "Public Spaces – The Terrace & Galleries" },
                { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/carpenter-center-site-visit/carpenter-11.png", alt: "The Walkway – Through the Block" },
                { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/carpenter-center-site-visit/carpenter-12.png", alt: "Function – A Building That Shows Its Work" },
                { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/carpenter-center-site-visit/carpenter-13.png", alt: "Five Points – Le Corbusier's Checklist, labeled sketch" },
                { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/carpenter-center-site-visit/carpenter-14.png", alt: "Final Thoughts – A Long Exhale" },
              ]
            },
          ]
        },
        {
          label: "Visual Design Theory",   // tab name, rename freely
          type: "writing-series",
          entries: [
            {
              id: "vdt-surrealism-nus",
              label: "i.",
              fullLabel: "surrealism",             // placeholder tab name
              type: "writing-takes",
              eyebrow: "visual design theory",
              title: "Surrealism",                // placeholder, shown at the top of the tab
              author: ".oCam",
              form: "journal",
              subject: "Samir Rafi‘, Nus (Nudes), 1945, read element by element",
              year: "2026",
              tags: ["design", "surrealism", "samir rafi", "egyptian art", "painting"],
              note: "Written for Visual Design Theory, 2026.",
              groups: [
                {
                  label: "",
                  takes: [
                      {
                        id: "vdt-nus-line",
                        era: "line",
                        title: "How did the artist use the element of line in the piece?",
                        works: [{ work: "Nus (Nudes)", by: "Samir Rafi‘", form: "oil on canvas", year: "1945" }],
                        figure: { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/visual-design-theory/samir-rafi-nus.webp", alt: "Nus (Nudes) by Samir Rafi‘", caption: "Samir Rafi‘, Nus (Nudes), 1945", after: 0 },
                        body: [
                          `Samir uses line to create a persistent directional conflict that keeps the composition visually restless. The dominant lines of the central figure’s cascading hair pull the eye sharply downward, a heavy, gravitational force that anchors the foreground. But the bare, skeletal tree in the mid ground stabilizes this to a degree – but not fully. Then the water, flowing hills, and brushed sky all create a sense of encircling unease – the landscape itself in motion, wrapping the chaos in something equally unsettled. Even the figures all surrounding the center nest all twist, raise, and generate and amplify the tension outward, so that no edge of the canvas offers stillness or resolution.`
                        ]
                      },
                      {
                        id: "vdt-nus-shape",
                        era: "shape",
                        title: "How is shape used?",
                        body: [
                          `Samir's use of shape hinges on a tension between the familiar and the grotesque. Every form is technically organic – bodies, hair, roots, water – shapes drawn from the natural world. But pushed just far enough that recognition curdles into unease. Limbs are too long, figures merge where they shouldn't, masses grow too dense. The shapes borrow the language of nature and then distort it, making the composition feel less like fantasy and more like something corrupted – almost right, which is far more unsettling than anything fully foreign could be.`
                        ]
                      },
                      {
                        id: "vdt-nus-space",
                        era: "space",
                        title: "How is space used?",
                        body: [
                          `Space in the composition mirrors that same unease. The foreground is claustrophobic with all its forms compressed into the same plane with almost no room to exist separately. But the background opens into a calm, flat landscape that feels like a different world entirely. The contrast doesn't offer relief so much as it deepens the entrapment – order and openness exist, just unreachably far away. Space here isn't neutral; it's used to make the foreground feel suffocating by reminding you that stillness is possible. Just not here.`,
                          `Through shape and space, Samir constructs a world that feels perpetually wrong; restless, corrupted, and inescapable.`
                        ]
                      },
                      {
                        id: "vdt-nus-emphasis",
                        era: "emphasis",
                        title: "Did the artist emphasize anything?",
                        body: [
                          `Yes. The central figure is the undeniable focal point. The sheer mass of the cascading auburn hair dominates the composition by scale alone, positioned dead center and occupying more visual real estate than anything else. The warm, saturated orange-red of the hair pops against the cooler, darker tones of the water, sky, and surrounding figures, creating a color contrast that pulls the eye there first and holds it. Everything else – the background figures, the trees, the sky – reads as secondary, all existing to serve the center, framing and amplifying it rather than competing with it.`
                        ]
                      },
                      {
                        id: "vdt-nus-repetition",
                        era: "repetition",
                        title: "Is there repetition, pattern or rhythm in the piece?",
                        body: [
                          `The repetition of grasping, upward-reaching forms reinforces the directional conflict already established through line – the same desperate gesture echoed in limbs, roots, and branches keeps tension from feeling isolated to any one area. The recurring organic line and dark-light-dark rhythm front to back mirror both the grotesque familiarity of the shapes and the spatial compression of the foreground – the same corrupted language operating at every level. When something unsettling appears once, it reads as a detail. But when it repeats across line, shape, space, and gesture, it stops being a moment and becomes the entire atmosphere. Repetition is used to ensure the viewer can't find a neutral corner to stand in. The wrongness isn't just the central figure – it's the roots, the sky, the distant figures, the rhythm of light and dark. It is the whole world of the painting.`
                        ]
                      },
                      {
                        id: "vdt-nus-surrealism",
                        era: "surrealism",
                        title: "What aspects of Surrealism are shown in the piece?",
                        body: [
                          `The piece operates squarely within Surrealist logic – not Surrealism as aesthetic, but as worldview. The imagery feels pulled from somewhere subconscious rather than consciously designed; horns, cascading hair, grasping figures, dead water, bodies that won't stay separate from the landscape. These are archetypal rather than invented, drawing on the Freudian idea that the subconscious speaks in symbols the conscious mind didn't choose. The scene follows dream logic – internally consistent, emotionally coherent, but resistant to rational explanation. And the uncanny runs through every formal decision: forms familiar enough to recognize, distorted just enough to feel wrong. Surrealism's central move is collapsing the boundary between the known and the threatening, and Samir does exactly that – not through shock or abstraction, but through quiet corruption of the natural world until it no longer feels safe to inhabit.`
                        ]
                      },
                      {
                        id: "vdt-nus-meaning",
                        era: "meaning",
                        title: "What is the content or meaning of the piece in your opinion?",
                        body: [
                          `The painting reads as a vision of a world mid-collapse. Life and death not as opposites but tangled in the same moment. The background makes this explicit: figures fighting, bodies laid out, a cannon, a landscape simultaneously fertile and decaying. The central figure is neither fully alive nor fully dead – ancient, overwhelming, something that predates the violence and will outlast it. The war isn't the subject so much as the context – less about the event of violence and more about what a world looks like after it becomes normal, when the living and the dead share the same plane and the landscape has absorbed the trauma. The title, Nudes, carries this further – stripped of clothing, of culture, of identity, what remains isn't humanity in any dignified sense but something more primitive and exposed. Forms that twist and grasp without will or individuality, reduced to bare existence. And yet in the lower corner, almost hidden, the owl sits as the only patch of living green in the entire composition. Everything else uses Surrealism to distort and unnerve. This corner is the one detail that suggests something persists, that life continues beyond the collapse surrounding it.`
                        ]
                      }
                  ]
                }
              ]
            },
            {
              id: "vdt-balance",
              label: "ii.",
              fullLabel: "balance",             // placeholder tab name
              type: "writing-takes",
              eyebrow: "visual design theory",
              title: "Balance",                // placeholder, shown at the top of the tab
              author: ".oCam",
              form: "journal",
              subject: "Symmetrical, radial and asymmetrical balance in three works",
              year: "2026",
              tags: ["design", "balance", "symmetry", "photography", "sugimoto", "moholy-nagy"],
              note: "Written for Visual Design Theory, 2026. My own symmetry photographs are in creative, under class work.",
              groups: [
                {
                  label: "",
                  takes: [
                      {
                        id: "vdt-balance-symmetrical",
                        era: "symmetrical",
                        works: [{ work: "Ionian Sea, Santa Cesarea I", by: "Hiroshi Sugimoto", form: "photograph, gelatin silver print", year: "1990" }],
                        figure: { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/visual-design-theory/sugimoto-ionian-sea.jpg", alt: "Ionian Sea, Santa Cesarea I by Hiroshi Sugimoto", caption: "Hiroshi Sugimoto, Ionian Sea, Santa Cesarea I, 1990", after: 0 },
                        body: [
                          `Sugimoto divides the frame with the ocean and sky perfectly along the horizon, creating a symmetrical balance between the two halves. By removing color and reducing the scene to tonal differences, the photograph emphasizes the natural equilibrium between sea and sky.`
                        ]
                      },
                      {
                        id: "vdt-balance-radial",
                        era: "radial",
                        works: [{ work: "Pentagon", by: "Monir Shahroudy Farmanfarmaian", form: "mirror, glass, paint, glitter, wood, plastic laminate, white Plexiglass, tile adhesive", year: "2011" }],
                        figure: { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/visual-design-theory/farmanfarmaian-pentagon.jpg", alt: "Pentagon by Monir Shahroudy Farmanfarmaian", caption: "Monir Shahroudy Farmanfarmaian, Pentagon, 2011", after: 0 },
                        body: [
                          `Monir creates a dazzling geometric pattern that radiates outward from a central point. The mirrored panels and angular shapes direct the viewer’s eye toward the center while expanding outward, reinforcing the radial structure of the composition, a visual approach frequently seen in traditional Islamic geometric art.`
                        ]
                      },
                      {
                        id: "vdt-balance-asymmetrical",
                        era: "asymmetrical",
                        works: [{ work: "Untitled", by: "László Moholy-Nagy", form: "photograph, photogram, vintage gelatin silver print", year: "1939" }],
                        figure: { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/visual-design-theory/moholy-nagy-untitled-01.jpg", alt: "Untitled by László Moholy-Nagy", caption: "László Moholy-Nagy, Untitled, 1939", after: 0 },
                        body: [
                          `Moholy-Nagy layers many shapes and lines into the composition, creating an image that resembles an abstract painting. Although the elements are not symmetrical, the arrangement of light and dark forms creates a sense of balance through contrast and visual weight.`
                        ]
                      }
                  ]
                }
              ]
            },
            {
              id: "vdt-contrast",
              label: "iii.",
              fullLabel: "contrast",             // placeholder tab name
              type: "writing-takes",
              eyebrow: "visual design theory",
              title: "Contrast",                // placeholder, shown at the top of the tab
              author: ".oCam",
              form: "journal",
              subject: "Six kinds of contrast, each in one work",
              year: "2026",
              tags: ["design", "contrast", "picasso", "degas", "photography", "printmaking"],
              note: "Written for Visual Design Theory, 2026. My own contrast pieces are in creative, in failure to hold.",
              groups: [
                {
                  label: "",
                  takes: [
                      {
                        id: "vdt-contrast-color",
                        era: "color",
                        works: [{ work: "Bacchanal with Black Bull", by: "Pablo Picasso", form: "color linocut", year: "1959" }],
                        figure: { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/visual-design-theory/picasso-bacchanal-black-bull.webp", alt: "Bacchanal with Black Bull by Pablo Picasso", caption: "Pablo Picasso, Bacchanal with Black Bull, 1959", after: 0 },
                        body: [
                          `This artwork demonstrates contrast in color through a palette so reduced it reads as almost childlike – until the deliberate exceptions surface. One figure's color schema is entirely inverted from the others, the pond stops where logic would continue it, a single loop breaks the cloud. The simplicity is a framework for precision, and the small choices carry more weight for how little surrounds them.`
                        ]
                      },
                      {
                        id: "vdt-contrast-value",
                        era: "value",
                        works: [{ work: "Chair in Janacek's House", by: "Josef Sudek", form: "photograph, gelatin silver print", year: "1948" }],
                        figure: { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/visual-design-theory/sudek-chair-janaceks-house.webp", alt: "Chair in Janacek's House by Josef Sudek", caption: "Josef Sudek, Chair in Janacek's House, 1948", after: 0 },
                        body: [
                          `This photograph demonstrates contrast in value through entirely natural light – sunlight through a lace curtain layering shadow and texture across the interior, from the brightest window passages to the deepest recesses of the room. Nothing is constructed; the value range arrives on its own.`
                        ]
                      },
                      {
                        id: "vdt-contrast-size",
                        era: "size",
                        works: [{ work: "Battleship Potemkin", by: "Anton Lavinsky", form: "lithograph poster", year: "1926" }],
                        figure: { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/visual-design-theory/lavinsky-battleship-potemkin.webp", alt: "Battleship Potemkin by Anton Lavinsky", caption: "Anton Lavinsky, Battleship Potemkin, 1926", after: 0 },
                        body: [
                          `This classic Soviet Poster demonstrates contrast in size through the exaggerated scale of the sailor compared to the battleship behind him. His head alone outsizes the gun turret, and the two barrels frame him and push him forward. The ship that should dominate becomes the backdrop, placing the power in the man rather than the machine in a way that reflects the visual language of Soviet propaganda.`
                        ]
                      },
                      {
                        id: "vdt-contrast-space",
                        era: "space",
                        works: [{ work: "The Ballet Master", by: "Edgar Degas", form: "monotype in black ink heightened and corrected with white chalk or wash on laid paper", year: "1876" }],
                        figure: { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/visual-design-theory/degas-ballet-master.webp", alt: "The Ballet Master by Edgar Degas", caption: "Edgar Degas, The Ballet Master, 1876", after: 0 },
                        body: [
                          `This artwork demonstrates contrast in space through the tension between what is rendered and what is withheld. The dark background doesn't recede – it participates, leaving enough of the figures for the eye to complete them. Where intricate detail would close the image down, the negative space opens it, generating expressiveness that precision rarely achieves.`
                        ]
                      },
                      {
                        id: "vdt-contrast-subject-matter",
                        era: "subject matter",
                        works: [{ work: "Elixir", by: "Yousuf Karsh", form: "photograph, gelatin silver print", year: "1938" }],
                        figure: { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/visual-design-theory/karsh-elixir.webp", alt: "Elixir by Yousuf Karsh", caption: "Yousuf Karsh, Elixir, 1938", after: 0 },
                        body: [
                          `This photograph demonstrates contrast in subject matter through the pairing of human figures and a glass vessel that would not naturally coexist. It contrasts the animate with the inanimate, yet photography grants both equal presence and credibility. The result feels closer to animation or movie magic than documentation, as though the medium is being used against its own nature.`
                        ]
                      },
                      {
                        id: "vdt-contrast-2d-vs-3d",
                        era: "2D vs 3D",
                        works: [{ work: "Trompe-l'Oeil Still Life with a Flower Garland and a Curtain", by: "Adriaen van der Spelt", form: "oil on panel", year: "1658" }],
                        figure: { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/visual-design-theory/van-der-spelt-trompe-loeil.webp", alt: "Trompe-l'Oeil Still Life with a Flower Garland and a Curtain by Adriaen van der Spelt", caption: "Adriaen van der Spelt, Trompe-l'Oeil Still Life with a Flower Garland and a Curtain, 1658", after: 0 },
                        body: [
                          `This painting demonstrates contrast between two and three dimensions through a curtain that appears to hang in front of it. The rod, the fabric weight, the satin sheen – all rendered flat, yet convincing enough to reach for. What looks like a window into three-dimensional space is pretending to have depth, and the curtain meant to reveal it is no more real than what it hides.`
                        ]
                      }
                  ]
                }
              ]
            }
          ]
        },
        {
          label: "Integrated Media Design",
          aim: "design is never neutral",
          type: "writing-series",
          entries: [
            {
              id: "imda-design-journals",
              label: "i.",
              fullLabel: "design journals",
              type: "writing-takes",
              eyebrow: "integrated media design",
              title: "Design Journals",
              dek: "Weekly reflections from Integrated Media Design on what design carries, who it serves, and why print still matters.",
              author: ".oCam",
              form: "journals",
              subject: "Neutral design, nonprofit branding, and print in a digital-first world",
              year: "2026",
              tags: ["design", "visual culture", "nonprofit", "branding", "print", "sergei parajanov"],
              note: "Journals 3 to 5 from Integrated Media Design, spring 2026. The pictures come from the course's group capstone, next tab over.",
              groups: [
                {
                  label: "",
                  takes: [
                    {
                      id: "imda-journal-neutral-design",
                      era: "journal 3",
                      title: "It Remembers Everything",
                      figure: { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/film/three-nations/shadows-of-forgotten-ancestors.png", alt: "Still from Shadows of Forgotten Ancestors by Sergei Parajanov", caption: "Shadows of Forgotten Ancestors (Sergei Parajanov, 1965)", after: 1 },
                      body: [
                        `I usually wouldn’t work for a company that does not align with my values – nor cosign something that does not as well. When I have found myself inside structures that don’t fully reflect what I believe, I try to work from within, instilling my values where I can, within what is acceptable. I find filmmakers like Sergei Parajanov a great inspiration. Working within the Soviet state’s controls, he created masterpieces that evoked layered meanings – acceptable to the rigorous, yet loosened censors of the Khrushchev thaw, yet daringly stepping away from the dominant style of socialist realism, bringing about the poetic cinema in films like “Shadows of Forgotten Ancestors” – daringly writing a love letter to the Hutsuls (Native Ukrainians), one of many cultures dating back to Kievan Rus’, long before the Soviets or Tsarist Russia. Parajanov was labeled bisexual and traitorous, imprisoned and silenced for refusing aesthetic conformity – and this is a cost I take notice of too, because integrity in art has never been without consequence – it is nothing without it.`,
                        `There is no such thing as neutral design. Neutral often means inoffensive, vapid, or simply popular. Yet even among these descriptions I choose, none are neutral. Neutral often means normative – and normative, to most of the world, means Western. Even the Bauhaus school, which brought about the neutral design that dominated many cultures in the 20th century, emerged from European context and thought.`,
                        `Both historical and modern stigmas attach themselves to visual language in ways we often can’t help or erase. Brutalist, blocky forms can carry the ideological burden of Soviet rigidity. Gothic fonts – particularly in German contexts – heavily recall their use in Nazi propaganda. Even when detached from their origins or once-used meanings, the prior intent can echo strongly. Design – like all art – is one continuous memory, forever being reshaped – never reinvented – by the human consciousness.`,
                        `And then there’s what I find the most hollow: the aesthetic of the modern corporate capitalist – exaggerated minimalism, approachability that somehow inspires zero intrigue, ideology requiring inoffensiveness – resulting in a neutral design, chock-full of ideology.`,
                        `In Chinese tradition, red envelopes – known as hongbao – are given during Lunar New Year and other major life events as symbols of luck and prosperity. When I, as an American, envision red, many things come to mind, and they couldn’t be more different: -1000 points on the DOW, some lush red lipstick, a slasher film. Nothing in the hue has changed – only the mental cues.`,
                        `Cultural assumptions shape meaning long before conscious interpretation begins. That alone alters layout, translation, and hierarchy – all before the viewer has formed an opinion. Some cultures read right-to-left, others top-to-bottom; that alone transforms flow and emphasis. Take it from a lefty: my own culture forced me to translate half the world into my own handedness. Every art piece I’ve ever made was half imprinted into my own hand, every stroke begins differently than any 10 of my peers’, every meaning begins fundamentally different. Design operates similarly: what feels intuitive to one can feel imposed to another. Design is never empty. It remembers everything. It carries everything. And whether we resist, conform to, or transform it is the only illusion of neutrality we are ever offered.`
                      ]
                    },
                    {
                      id: "imda-journal-nonprofit-design",
                      era: "journal 4",
                      title: "Where Is This Going?",
                      figure: { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/imda-journals/donate-page-prototype.png", alt: "Donate page prototype with preset amounts and a one-time or monthly toggle", caption: "The donate page from our Neighbors In Need redesign", after: 3 },
                      body: [
                        `There’s a different weight to nonprofit visual design. With a product or service, design often showcases utility; it entices – if the thing works well enough or fills a real gap in the market, people might tolerate mediocre branding or even a flawed user experience. With a nonprofit, the “product” is often something much more intangible – trust, credibility, moral clarity, urgency – that powerful brands attempt to cultivate. The design isn’t just persuasive; it is integral. It communicates legitimacy. It showcases a clear path and vision. It assures people who may choose to live by it, involve themselves in it, or fund it, that their time, money, or pledges of support will be handled responsibly and continuously align with those it serves. The margin for error is minuscule; the visual layer is inseparable from the organization’s perceived integrity.`,
                        `A corporation like Coca-Cola can tailor campaigns to different demographics, seasons, or cultural moments while still selling the same product; its messaging can shift in tone and aesthetic as long as the core offering remains intact. A nonprofit organization, however, cannot afford that kind of elasticity in its moral positioning. While it may adjust language for donors, volunteers, or policymakers, it cannot filter or fragment what it stands for depending on the audience. All brands must maintain cohesiveness – a motive and purpose – but the nonprofit must maintain moral coherence above all. Any aesthetic dissonance between its visual identity and its mission risks eroding the very trust it depends on. Its design cannot simply persuade; it must consistently reflect its values, communicate legitimacy, and reinforce a clear path and vision.`,
                        `With that in mind, my responsibility as a designer for a nonprofit becomes entangled with the propagation of its ethos. Successfully designing is not about making a cause look noble; it is about making participation seamless and trust intuitive. That shifts the focus from aesthetic indulgence to structural cohesion. A donation page must never slow a user at the moment they feel compelled to act. It should never cause them to ask, “Where is this going?” or “How is this helping?” Financial transparency should be visible rather than buried; hierarchy should guide the eye with clarity rather than ornament. Every structural decision either reinforces the mission and the organization’s credibility or quietly undermines both. When friction arises in the interaction, doubt arises about the mission itself.`,
                        `Working with organizations committed to social impact would likely be some of the most meaningful work I could take on as a designer. That being said, meaningful work requires time, effort, and dedication and does not negate the need for compensation, just as a compelling slogan does not replace operating funds. I, however, recognize that nonprofit organizations often have to operate under constrained budgets, and I would be open to adjusting my rate when the mission genuinely aligns with my values and the scope of work is clearly outlined. In these cases, the experience gained and the tangible impact on the world can hold a different kind of value than traditional commercial projects. Lower costs should never translate to lower quality; if anything, work tied to real change deserves even greater care and precision.`
                      ]
                    },
                    {
                      id: "imda-journal-print-media",
                      era: "journal 5",
                      title: "A Bank You Can’t Walk Into",
                      figure: { src: "https://pub-4df4e35c254c4f02b20a98409b10c2df.r2.dev/writing/imda-journals/print-flyer-qr.png", alt: "Neighbors In Need flyer with volunteer and donate links and a QR code", caption: "A print piece from our Neighbors In Need redesign, with the QR code doing the bridging", after: 2 },
                      body: [
                        [
                          `“Print is the sharpest and strongest weapon of our party.” Joseph Stalin’s predecessor had a differing opinion at the time, in a quote I actually love from Lenin:`,
                          { quote: `“Of all the arts, film is the most important.”`, by: `Vladimir Lenin` },
                          `The point is, media has evolved rapidly over the past century – thanks in large part to the printing press – with each medium evolving and adapting to every opposing form. So when digital mail started rolling off of the proverbial printing press, many believers proclaimed the physical age was over. To this day, those claims have never truly disappeared, and neither has print media’s necessity to adapt.`,
                        ],
                        `The QR code is the latest great adaptation. Just like film crossing over into the more casual realm of television – or into anyone’s hands on YouTube or Twitch – print needed to bridge into what was impossible for hard print: rapidly changing information and markets, constant feedback and revision, and most importantly, instant access. By linking printed materials directly to digital resources, organizations preserve the emotional and physical presence of print while still accessing the speed, analytics, and adaptability of online platforms.`,
                        `Nonprofit organizations in particular rely heavily on print. Older demographics still respond particularly well to printed media, as it's what they're comfortable with. And even the younger generations still yearn for that, even if they didn’t grow up with it; just look at the Pokémon card crazes and comic books. But the reason these hit all demographics so close to home is that they're literally close to home. A call to action that will affect someone a state, or even a nation away, is a large task in today’s world, where many don’t even know their neighbor’s name.`,
                        `That same distance that is ingrained in society today is also what drives that level of distrust and "question everything” mentality we all must carry in the age of the democratized printing press. So when you can feel the message, touch the message, talk about the message outside of the digital bubbles we all happen into – it hits in such a way that you believe it. Fintech apps such as Acorns and Robinhood offer debit card programs that act as full-fledged banks. This is a precarious selling point, “Hey, we’re a bank you can't walk into. Let us hold your money!” But it’s amazing what intentional physical media can do. If you ever sign up for one of these apps’ cards, they'll send you a small box with your card that is an unboxing experience on its own. Acorns even sends you a metal card; it’s weighty; it feels like value.`,
                        `That same principle is what nonprofits have been doing for ages. A well designed postcard, brochure, or mailer does so much more than simply communicate information – it creates a tangible moment that makes you feel; that makes you believe. When the QR code on that print bridges the gap between physical and digital, it extends that same ethos and the moment it created. In a world where feelings or moments of absolute belief in something is so hard to come by, print serves as that anchor – grounding those digital efforts that spread like wildfire but can go out like a candle, in something real that instills a feeling or belief in you that lasts longer than your next swipe up.`
                      ]
                    }
                  ]
                }
              ]
            },
          {
            id: "good-ideas-fail-essay",
            label: "ii.",
            fullLabel: "good ideas fail",
            aim: "make the idea believable",
            eyebrow: "media & business",
            title: "Good Ideas Fail",
            dek: "Success depends not only on the strength of an idea, but on the ability to make others believe in it.",
            author: ".oCam",
            form: "essay",
            subject: "The Pitch (AMC, 2012–2013), read as a performance on both sides of the table",
            year: "2026",
            tags: ["business", "pitching", "the pitch", "performance", "startups", "ux"],
            note: "Written for Integrated Media Design, April 2026.",
            sources: [
              { text: "“The Pitch Season 1 Episode 5.” YouTube, uploaded by Observer, 10 June 2015.", url: "https://www.youtube.com/watch?v=KdTKyNqxRfM" },
              { text: "“The Pitch Season 1 Episode 6.” YouTube, uploaded by Observer, 10 June 2015.", url: "https://www.youtube.com/watch?v=4RaaHjXMeMc" },
              { text: "“The Pitch Season 2 Episode 5.” YouTube, uploaded by Observer, 10 June 2015.", url: "https://www.youtube.com/watch?v=Gqs_VJQhgVw" }
            ],
            body: [
              `Businesses aren’t just profit models – they’re performances. Not in the sense that they’re fake, but in the sense that they have to be presented, staged, and believed in to function at all. A pitch isn’t just explaining what a company does; it’s constructing a version of reality where that company matters. The television show The Pitch demonstrates that success depends not only on the strength of an idea, but on the ability to make others believe in it.`,
              `Both sides in The Pitch are performing. The agencies present creativity, confidence, and vision, but the businesses are also performing – projecting authority, openness, and a clear sense of identity. The pitch becomes less of a one-sided presentation and more of a staged interaction in which each side is trying to convince the other of something. Agencies attempt to prove they understand the brand and can elevate it, while companies signal what kind of partner they are and what kind of vision they are willing to accept – [[“95% of what we do is investing in people”]] (The Pitch, Season 1, Episode 5).`,
              `The structure of a successful pitch in the show becomes especially clear in moments where presenters lay out not just an idea, but a complete narrative of identity and intent. In one episode, a founder introduces his company by explaining, “1UPPlayer is a platform that turns your smartphone…into a game controller” (The Pitch, Season 1, Episode 6), before immediately grounding the idea in personal experience: “I was born and grew up mostly in Nigeria and come from a family of entrepreneurs” (The Pitch, Season 1, Episode 6). The pitch moves beyond a product description into a story – who he is, where he comes from, and why it matters. This is followed by a statement of purpose and need, emphasizing both commitment and direction: “The next step really is building out the team…” and [[“This is my life”]] (The Pitch, Season 1, Episode 6). By the end, it expands into vision, imagining a future where “the phone that’s in your pocket is the way you control everything” (The Pitch, Season 1, Episode 6). What emerges is not just an explanation of a company, but a layered performance that establishes credibility, identity, urgency, and possibility all at once. The effectiveness of the pitch lies in how these elements are sequenced, guiding the audience from understanding to belief – from observer to partner.`,
              [
                `Even when a pitch is structured, clear, and creatively executed, The Pitch shows that success ultimately depends on whether the audience accepts the vision being presented. In the same sequence, the response is immediate:`,
                { quote: `“I just don’t really understand what the business is… it was cool, it was pretty elegant, it was nicely designed, but I’m just not sure what the business is.”`, by: `The Pitch, Season 1, Episode 6` },
                `This reaction follows directly from that pitch – not because the idea lacks structure, but because the performance fails to fully translate that structure into something the investors can inhabit. The concept is there, the design is there, but the belief does not take hold. What this reveals is that pitching is not simply about presenting information clearly – it is about making that information feel real and convincing enough that others can see themselves inside it, rather than merely being able to see others within it.`,
              ],
              `Moments of direct questioning further reveal how pitching functions as an interactive performance rather than a one-sided presentation. In one exchange, a presenter argues that accessing friends’ music is overly complicated, explaining that “you have to be very active,” while a client immediately responds, “or follow them on Spotify” (The Pitch, Season 2, Episode 5). The presenter continues by describing the process – “go to their profile, see what they’re listening to, pick the songs out…it’s a really tedious process” (The Pitch, Season 2, Episode 5). While the objection is partially correct, it functions less as a contradiction and more as a test. The client is not simply offering an alternative solution, but asking the presenter to justify why their idea needs to exist in the first place. Here, momentum shifts from explanation to defense, forcing the presenter to clarify the value of their concept beyond what already exists. What this reveals is that a successful pitch must anticipate resistance and respond to it convincingly. It is not enough to identify a problem; the presenter must demonstrate that their solution meaningfully improves upon current options in a way the audience can accept.`,
              `Even when the investors disagree on the viability of an idea, The Pitch often reveals more important underlying constraints. In this case, the discussion shifts toward whether social music platforms truly do not exist, a claim the investors challenge. While the objection is valid on the surface, it overlooks the more significant issue raised in the exchange: the difficulty is not the idea itself, but its execution. As the conversation suggests, [[“it needs to be a seamless experience”]] (The Pitch, Season 2, Episode 5). This reframes the problem entirely. Social music sharing does exist in various forms, but many of these startup platforms fail because they introduce friction rather than removing it. The concept is not new; what is missing is an experience that integrates naturally into existing user behavior. The idea is not being rejected because it is incorrect, but because it has not yet demonstrated how it overcomes the true barrier – ease of use, even if it is functionally superior. The success of later features such as Spotify’s “Blend” reflects this same principle in practice, even if quite ineffectively, showing that ideas only become viable when they align with how people already move through digital spaces. More than a decade later, the problem remains largely unresolved, not because the idea lacks validity, but because functional constraints continue to prevent it from operating seamlessly at scale.`,
              `Ultimately, The Pitch reveals that success in business is not determined solely by the strength of an idea, but by the conditions that allow that idea to be believed in and sustained. A pitch may be structured, compelling, and even correct, yet still fail if it cannot translate into a reality that others can inhabit or support. What emerges is a distinction between ideas that are conceptually valid and those that are functionally viable. The most effective pitches do not simply present solutions – they align those solutions with human behavior, institutional constraints, and the expectations of the people evaluating them. The idea may be right – but if it cannot be believed and lived in, it will never exist.`
            ]
          }
          ]
        },
        {
          group: "literature",
          id: "short-takes",
          label: "marginalia",
          aim: "in passing",
          type: "writing-takes",
          title: "Marginalia",
          author: ".oCam",
          form: "short takes",
          subject: "American Literature II",
          year: "2026",
          note: "Short weekly responses from American Literature II, spring 2026, grouped by theme, plus a few trimmed from earlier essays.",
          groups: [
            {
              label: "language and authority",
              takes: [
                {
                  id: "take-it-dont-seem-natural",
                  era: "Realism · 1884",
                  works: [
                    { work: "Adventures of Huckleberry Finn", by: "Mark Twain", form: "novel", year: "1884", link: "https://www.gutenberg.org/ebooks/76" },
                  ],
                  body: [
                    [
                      `After Jim speaks about missing his wife and children, Huck reflects:`,
                      { quote: `“…I do believe he cared just as much for his people as white folks does for their'n. It don't seem natural, but I reckon it's so.”`, by: `Huck, chapter 23` },
                      `As Huck recognizes Jim’s parental love and human desires, he still describes it as “unnatural.” The very phrase “It don’t seem natural” portrays how thoroughly racism has shaped what he believes to be normal. Jim’s humanity does not fit into the linguistic framework Huck has inherited, nor the power structure that framework supports. Twain excels here not by exaggerating the prejudice, but by allowing language itself to expose the distortion. The speaker here does not intend irony – he speaks sincerely – and that sincerity is precisely what makes the satire so effective.`,
                    ],
                    `What makes this especially striking is how visible that mechanism becomes when detached from real historical trauma. In contemporary meme culture, playful labels such as “clanker” for robots or AI involve no system of oppression, yet they still follow the same pattern of categorization and distance. The absence of structural harm makes the linguistic process easier to observe in isolation. Language does not merely describe difference; it organizes it, assigns moral weight to it, and stabilizes it within social hierarchies. Twain’s satire demonstrates how repeated vocabulary can normalize inequality until it feels natural. Even in low-stakes contexts, labeling quietly reinforces who has the authority to define and who is defined. Whether harmless or harmful, language remains one of the primary tools through which societies construct insiders and outsiders and distribute power.`,
                  ]
                },
                {
                  id: "take-sanctuary",
                  era: "Harlem Renaissance · 1930",
                  works: [
                    { work: "Sanctuary", by: "Nella Larsen", form: "short story", year: "1930", link: "https://standardebooks.org/ebooks/nella-larsen/short-fiction/text/sanctuary" },
                  ],
                  body: [
                    `When Annie Poole tells Jim Hammer to “thank yo’ Jesus he done gib you dat black face,” it reframes race not as identity, but as a condition that determines who is protected and why. This comes immediately after she learns that Jim has killed her son, yet instead of turning him over, she allows him to leave. That decision is not rooted in forgiveness or sympathy as a whole, but in a shared racial identity that overrides personal loss.`,
                    `As a symbol, the “black face” represents how race can operate less as something someone is and more as something that can dictate being. If Jim was another race, the outcome here may have been different – not simply because of personal bias, but because the social structures surrounding race impose a sense of loyalty and obligation that individuals are compelled to act within. Larsen is complicating the idea of justice, rather than just from the usual point of view as injustice done onto a group, but instead showing how identity itself can shape and even override moral judgement. Justice here is no longer neutral, universal, or something enacted onto one group, but something shaped by context – filtered through social identity, where who a person is determines how justice is applied, withheld, or redefined altogether. The story, through this symbolism, expands beyond justice itself to focus on who holds the power to interpret and define it altogether.`,
                  ]
                },
                {
                  id: "take-bloodchild",
                  era: "Science Fiction · 1984",
                  works: [
                    { work: "Bloodchild", by: "Octavia E. Butler", form: "short story", year: "1984", link: "" },
                  ],
                  body: [
                    `In “Bloodchild,” Octavia E. Butler flips the expected idea of power and care into something deeply uncomfortable. At first, the relationship between Gan and T’Gatoi is framed as intimate, almost protective – he rests against her, she feeds him, she is part of the family. But that illusion collapses when Gan witnesses the birth scene. The moment where “she opened him” becomes the turning point, because it forces Gan (and the reader) to see the relationship not as mutual care, but as something structured around dependency and bodily exploitation. Even though T’Gatoi insists this is “a kind of birth,” the reality is violent, invasive, and one-sided. Gan’s reaction – vomiting, crying, and ultimately picking up the rifle – shows that understanding replaces innocence. The line “I don’t want to be a host animal… Not even yours” is crucial because it marks the shift from passive acceptance to conscious resistance. Butler isn’t just showing fear of physical pain; she’s exposing how systems can normalize exploitation so thoroughly that people accept them until they are forced to truly see them.`,
                    [
                      `What makes this even stronger is how deliberate Butler was about constructing that discomfort. In his essay “Making America Great Again with Octavia Butler,” Gerry Canavan draws on Butler’s private notebooks at the Huntington Library to show that her political observations directly shaped her fiction – including her 1990 observation:`,
                      { quote: `“People will pay any price for praise, reassurance, and an illusion of security.”`, by: `Octavia E. Butler, 1990 (Canavan)` },
                      `That insight becomes the architecture of Bloodchild. The eggs prolong life. T’Gatoi offers warmth, protection, status. Gan is raised inside that system of praise and reassurance so completely that he never has to confront what it costs – until Lomas. The birth scene doesn’t introduce something new – it reveals what was always there, stripped of the illusion that made it bearable. That is why Gan’s final choice carries weight. When he says “Do it to me,” it is no longer the compliance of someone who hasn’t looked directly at the thing. It is a negotiated decision made with full knowledge – he demands to be asked, to be treated as a partner rather than property. Butler isn’t depicting victimization. She’s showing what it looks like when someone finally sees the system clearly and chooses anyway – but only after forcing the system to acknowledge him as a participant rather than an object.`,
                    ],
                  ]
                }
              ]
            },
            {
              label: "confinement and freedom",
              takes: [
                {
                  id: "take-sympathy-story-of-an-hour",
                  era: "Realism · 1894 & 1899",
                  works: [
                    { work: "The Story of an Hour", by: "Kate Chopin", form: "short story", year: "1894", link: "https://www.katechopin.org/story-hour/" },
                    { work: "Sympathy", by: "Paul Laurence Dunbar", form: "poem", year: "1899", link: "https://www.poetryfoundation.org/poems/46459/sympathy-56d22658afbc0" },
                  ],
                  body: [
                    `Chopin’s “Desiree’s Baby” is an excellent critique of the one-drop rule, but another of her works felt like a more natural fit for comparison with Dunbar’s poem. Both Paul Laurence Dunbar’s poem “Sympathy” and Kate Chopin’s short story “The Story of an Hour” explore themes of freedom through imagery drawn from nature, particularly birds. In Dunbar’s poem, the caged bird becomes a direct symbol of confinement, beating its wings “till its blood is red on the cruel bars.” While birdsong usually invokes joy, Dunbar explicitly reveals that he knows the song is a “prayer that he sends from his heart’s deep core,” a plea for freedom rather than an expression of happiness. The bird’s song can be read as echoing the role of spirituals and field songs sung by enslaved people – music that often sounds joyful to outside listeners but carries deeper expressions of suffering and longing for freedom. Chopin employs similar imagery in a more indirect way. When Mrs. Mallard retreats to her room after hearing of her husband’s supposed death, she peers out an open window – hearing birds sing songs of freedom, noticing signs of spring, new beginnings, and life. These images mirror her private realization that she may have finally broken out of her cage.`,
                    `Comparing these works highlights how both authors use bird imagery and natural symbolism to critique social constraints. Dunbar’s caged bird represents individuals trapped by oppressive social conditions, while Chopin's imagery suggests that the institution of marriage can function as a form of confinement for women. In both texts, expressions that appear joyful to society – the bird’s song or Mrs. Mallard’s shocking revelation – actually arise from a sense of confinement rather than genuine joy.`,
                    `In Dunbar’s poem the bird’s song appears cheerful to outside observers but is actually a desperate plea for freedom. Chopin’s story presents an ironic reversal of this misunderstanding. Mrs. Mallard privately experiences a moment of liberation when she believes her husband is dead, yet when the knock on her door is Mr. Mallard – she drops dead, and her death is taken as “the joy that kills.” Both works pose outward happiness as a mask, hiding the deeper emotional reality that is shaped by social confinement, revealing how easily society misreads the inner experiences of those living within oppressive systems.`,
                  ]
                },
                {
                  id: "take-hands",
                  era: "Modernism · 1919",
                  works: [
                    { work: "Hands", by: "Sherwood Anderson", form: "short story, Winesburg, Ohio", year: "1919", link: "https://standardebooks.org/ebooks/sherwood-anderson/winesburg-ohio" },
                  ],
                  body: [
                    [
                      { quote: `“The slender expressive fingers, forever active, forever striving to conceal themselves in his pockets or behind his back, came forth and became the piston rods of his machinery of expression.”`, by: `Sherwood Anderson, “Hands”`, lead: true },
                      `This moment turns something deeply human into something mechanical. His hands – what should represent touch, emotion, and connection – are reduced to machinery, something cold, repetitive, and lifeless. It strips away the very humanity within him. Our sense of touch connects us to the world and to other people through feeling, but for Wing, his hands become something he hides – something he fears. He understands they long to be used, yet he suppresses that desire. This reflects early modernism’s focus on alienation and fragmentation, as Wing becomes disconnected not only from society, but from a fundamental part of his own humanity. Instead, they become something with a purpose he can no longer comprehend, nor allow himself to fulfill. Anderson wrote Wing over a century ago, yet the machinery he wrestles with has only grown.`,
                    ],
                    `We live in a postmodern environment, constantly using artificial systems like AI and algorithms yet we increasingly feel a modernist sense of anxiety toward them. Much like the dissatisfaction seen in earlier modernist works, there is a growing discomfort with systems that feel impersonal and uncontrollable. This is similar to late 20th-century critiques of corporate and mechanical life, but amplified. Now, the systems we rely on are not only dehumanizing, but also increasingly beyond our control – even as they begin to replace it. Like Wing’s hands, they serve a purpose we recognize, perhaps more than ever, yet they feel detached from genuine meaning, or perhaps we are the ones losing the ability to recognize it. But maybe that’s just me.`,
                  ]
                },
                {
                  id: "take-harlem-dancer",
                  era: "Harlem Renaissance · 1917",
                  works: [
                    { work: "The Harlem Dancer", by: "Claude McKay", form: "sonnet", year: "1917", link: "https://poets.org/poem/harlem-dancer" },
                  ],
                  body: [
                    [
                      `“The Harlem Dancer” works especially well for the intersection of race with gender and class. The poem’s effect comes from how the dancer is seen from every angle at once: as a Black performer, as a woman, and as someone whose body is being consumed for entertainment. The opening sets that up with “Applauding youths laughed with young prostitutes / And watched her perfect, half-clothed body sway,” because the crowd is not really seeing her as a full person so much as a spectacle. The class dynamic comes through in “tossing coins in praise,” which reduces the performance into something bought, while “Devoured her with their eager, passionate gaze” makes that consumption feel even more aggressive. The real turn comes at the end:`,
                      { quote: [`“But, looking at her falsely-smiling face`, `I knew her self was not in that strange place.”`], by: `Claude McKay, “The Harlem Dancer”` },
                      `That moment is what gives the poem its weight, because it shows the split between the public image being consumed and the private self being alienated from it. McKay develops the theme by showing how a Black woman can be admired in public while her actual self is erased within that same gaze.`,
                    ],
                  ]
                }
              ]
            },
            {
              label: "race and identity",
              takes: [
                {
                  id: "take-the-lynching",
                  era: "Harlem Renaissance · 1920",
                  works: [
                    { work: "The Lynching", by: "Claude McKay", form: "sonnet", year: "1920", link: "https://www.poetryfoundation.org/poems/56983/the-lynching" },
                  ],
                  body: [
                    `“Perchance the one that ever guided him” turns the star in “The Lynching” into a symbol of failed guidance and cruel distance. Instead of offering protection or hope, the “bright and solitary star” hangs above the burned and hanging body as a silent witness, making the victim seem even more abandoned. McKay takes an image usually tied to direction, faith, or divine order and makes it painfully passive. That same effect appears earlier when he writes, “His spirit in smoke ascended to high heaven,” using religious imagery to elevate the victim even as the world below remains brutal and unchanged. The real horror of the poem is not only the murder itself, but the way the society around it has absorbed that violence so completely. By the end, when children “danced round the dreadful thing in fiendish glee,” the poem shows that the corruption has already passed into the next generation. The star, then, becomes a symbol of how distant any moral order feels from the reality of racial terror.`,
                  ]
                },
                {
                  id: "take-black-and-tan",
                  era: "Harlem Renaissance · 1929",
                  works: [
                    { work: "Black and Tan", by: "Dudley Murphy, with Duke Ellington", form: "short film", year: "1929", link: "https://blackfilmarchive.com/Black-and-Tan" },
                  ],
                  body: [
                    `In Black and Tan (1929), jazz shapes not only the music but the way the film builds meaning through image and movement. Around 10:20, the kaleidoscopic visuals fragment and repeat the performers, creating a rhythmic, almost psychedelic effect that mirrors how jazz constructs feeling through variation rather than linear storytelling. The performers become inseparable from the music, their identities dissolving into rhythm. The plot directly emphasizes the contrast here, where the dancer’s failing health contrasts with the vitality of her performance, making the moment feel like an extension of life even as it slips away. She is shown to be deeply in love with the music and with Ellington himself, even knowing that her heart condition puts her at risk. When she dances to “Cotton Club Stomp,” it is not ignorance or accident – it is a choice to continue, to give herself fully to the performance despite the cost. The earlier sequence feels so charged because its fragmentation reflects how completely she is absorbed into the music. Later, around 14:38, the focus shifts to shadows cast by performers singing and playing while she lies in bed, emphasizing presence through absence. The shadows move across the space as if the performance continues beyond her physical body, carrying what she gave into something communal and ongoing. Jazz, in both moments, becomes the force that allows the film to express what cannot be shown directly, holding together life, loss, and collective memory – it is not just present in the film, but what the film becomes.`,
                  ]
                },
                {
                  id: "take-how-to-date",
                  era: "Contemporary · 1995",
                  works: [
                    { work: "How to Date a Browngirl, Blackgirl, Whitegirl, or Halfie", by: "Junot Díaz", form: "short story", year: "1995", link: "" },
                  ],
                  body: [
                    `Junot Díaz's How to Date a Browngirl (Blackgirl, Whitegirl, or Halfie) reveals how identity under racial pressure becomes something scripted rather than something owned. The narrator's step-by-step instructions shift depending on the race of the girl, revealing that behavior, language, and self-presentation are not expressions of a stable self but adaptations to racial expectation. Hiding Dominican food, removing family photos, adjusting his speech – these are not acts of deception so much as acts of survival within a social landscape that assigns different values to different identities. Race here functions as a script, and the narrator has learned how to move between its versions.`,
                    `What makes this more than a story about code-switching is how thoroughly those scripts have been internalized. The narrator doesn't simply perform for others – he has absorbed the hierarchies himself. His assumption that different girls require different versions of him reflects a racial logic he didn't invent but now operates within automatically. The suggestion to act "like the whiteboys do" isn't presented as a betrayal of self; it’s presented as strategy, which makes it more unsettling. Díaz is showing that racial identity under these conditions doesn't just shape how others see you – it shapes how you see yourself, and what you believe you're worth in any given room you enter.`,
                    `The story's final image makes the critique explicit. After all the calculation, the narrator is alone. Nothing is gained from the performance. Díaz suggests that when identity is constructed entirely around external racial expectations, it produces not connection but isolation – the self disappears into the script, leaving something hollow in its place. Racial identity in this story is not a source of belonging or grounding; it is a system of pressure that extracts performance and returns nothing.`,
                  ]
                }
              ]
            },
            {
              label: "meaning and truth",
              takes: [
                {
                  id: "take-to-build-a-fire",
                  era: "Naturalism · 1908",
                  works: [
                    { work: "To Build a Fire", by: "Jack London", form: "short story", year: "1908", link: "https://standardebooks.org/ebooks/jack-london/lost-face/text/to-build-a-fire" },
                  ],
                  body: [
                    [
                      { quote: `“It did not lead him to meditate upon his frailty as a creature of temperature.”`, by: `Jack London, “To Build a Fire”`, lead: true },
                      `The line presents man not as a moral being, but as a biological one. The Yukon is not symbolic or dramatic; it is process-driven, governed by natural law. His failure is not emotional but perceptual. He does not reflect. He attempts to calculate something that cannot be theorized away. The setting operates with indifference, and his inability to recognize that places this story directly in literary Naturalism.`,
                    ],
                    `In this environment, confidence becomes self-harming. He believes himself rational and capable, yet the landscape does not recognize these things. His calculations fail not because they are illogical, but because they assume nature is negotiable. The cold does not respond to reason or will. It simply remains.`,
                    `In To Build a Fire, that permanence defines the story’s meaning. The wilderness strips away illusion and exposes the fragile existence humans maintain. The man’s collapse does not come from corrupted morals, a more just hero, or anything defined by reason. It comes from scale and indifference. The Yukon does not oppose him; it simply exists beyond him. Through this setting, London suggests that human will is not sovereign but conditional, permitted only within the limits imposed by forces that neither recognize nor accommodate it.`,
                    `The Yukon does not solely provide the danger; it is the governing principle of the narrative. In literary Naturalism, characters are shaped and often defeated by forces beyond their control, and London’s setting embodies that principle without casting nature as either villain or savior. There is no moral lesson being taught by the landscape, no symbolic redemption awaiting in a snowbank. Instead the environment simply enforces what is. By removing society, comfort, and any semblance of false human dominance, London reduces the story to a confrontation between human limitation and natural law. The setting thus defines the genre and delivers meaning simultaneously: man is not master of this world, but subject to it.`,
                  ]
                },
                {
                  id: "take-book-of-the-grotesque",
                  era: "Modernism · 1919",
                  works: [
                    { work: "The Book of the Grotesque", by: "Sherwood Anderson", form: "short story, Winesburg, Ohio", year: "1919", link: "https://standardebooks.org/ebooks/sherwood-anderson/winesburg-ohio" },
                  ],
                  body: [
                    [
                      { quote: `“Convictions are more dangerous enemies of truth than lies.”`, by: `Friedrich Nietzsche`, lead: true },
                      `Nietzsche's words reflect the instability at the center of Sherwood Anderson’s grotesques, where truth becomes distorted the moment it is treated as fixed and complete. Yet Anderson’s own attempt to define this distortion risks the same reduction, as he claims that “All of the men and women the writer had ever known had become grotesques.”`,
                    ],
                    `This claim reduces an entire range of human experience into a single category – a single truth – that mirrors the very process Anderson critiques. If the grotesque emerges when a person clings to one truth and allows it to define them completely, then this statement functions in the same way, transforming complexity into something singular and fixed. Rather than acting as an extension of a fluid human identity, it imposes a rigid framework that flattens difference and limits understanding. What was once a condition of distortion within individuals becomes a universal label, where variation collapses into sameness. The grotesque is not only a condition within the characters, but something that emerges through the act of defining them, where the attempt to explain distortion begins to reproduce it.`,
                    [
                      `This same reduction reflects a broader modernist condition, where identity and meaning no longer exist as stable or unified forms. Anderson’s grotesques are not simply isolated individuals, but early expressions of a world in which truth itself has fractured. Rather than existing within a shared reality, each person constructs a version of truth that completes them – even if knowingly left partial. This produces a kind of fractured individualism, where identity becomes self-defined yet increasingly disconnected from others. In a world without a single, stable truth, the effort to create one does not resolve uncertainty, but compounds it, stacking partial versions of truth on top of each other. Yet this raises a deeper question: whether this distortion is a failure, or simply the nature of truth itself. If every attempt to define reality produces only another version of it, then the grotesque may not be an exception, but the rule. As Nietzsche suggests:`,
                      { quote: `“There are no facts, only interpretations.”`, by: `Friedrich Nietzsche` },
                    ],
                  ]
                },
                {
                  id: "take-frost-lowell",
                  era: "Modernism · 1913–1916",
                  works: [
                    { work: "Mowing", by: "Robert Frost", form: "poem", year: "1913", link: "https://poets.org/poem/mowing" },
                    { work: "The Road Not Taken", by: "Robert Frost", form: "poem", year: "1916", link: "https://poets.org/poem/road-not-taken" },
                    { work: "The Captured Goddess", by: "Amy Lowell", form: "poem", year: "1914", link: "https://poets.org/poem/captured-goddess" },
                  ],
                  body: [
                    `If Frost suggests the path is relatively straightforward, that it may not matter as much as we think, Lowell suggests that meaning itself may not be as stable as we think – a style that resists clarity rather than attempts to portray it cleanly. Frost reinforces this through controlled structure and grounded imagery, as seen in “Mowing,” where he claims that “the fact is the sweetest dream that labor knows,” rooting meaning in physical experience rather than abstraction. Similarly, in “The Road Not Taken,” the diverging paths are ultimately “really about the same,” suggesting that meaning is not inherent in the choice itself, but something constructed afterward. While this highlights Frost’s clarity, Lowell differs not only in clarity but in how meaning itself is experienced.`,
                    `Lowell’s “The Captured Goddess,” moves away from this clarity. The image of something “captured” suggests meaning as something momentary – almost contained, but never fully held. The goddess itself is not fixed in a single form, but appears through shifting, almost fluid imagery, never settling into something concrete. She is first encountered through flashes of color and motion – “a shiver of amethyst,” “rainbow feathers,” “spirals of vermilion” – something followed but never fully grasped. Yet when she is finally captured, she becomes “bound and trembling,” her wings fastened, no longer something pursued, but something reduced – stripped of the very motion and color that once defined her. What was once fluid becomes fixed, but in that fixation it loses coherence rather than gaining it. The act of capturing does not clarify meaning, but diminishes it, suggesting that once something is forced into form, it ceases to hold what made it meaningful in the first place.`,
                    `The difference lies in how each treats meaning itself: Frost constructs it into something that can be held, while Lowell presents it as something fleeting, something that resists being fully contained.`,
                  ]
                },
                {
                  id: "take-the-lake",
                  era: "Romanticism · 1827",
                  works: [
                    { work: "The Lake", by: "Edgar Allan Poe", form: "poem", year: "1827", link: "https://poets.org/poem/lake" },
                  ],
                  body: [
                    [
                      { quote: [`“Yet that terror was not fright,`, `But a tremulous delight –”`], by: `Edgar Allan Poe, “The Lake”` },
                      `Unlike many of Poe’s works, “The Lake” is all about crafting a serene landscape through natural delight and otherworldly fright. This fright is not found through murder or the macabre, but rather through the unknown and the introspection brought on by one’s surroundings.`,
                    ],
                    `Keeping the usual gothic tone, Poe uses the word pall to describe the darkness that eventually envelops the lake. The word choice links the night to death, as a pall is a cloth used to cover a coffin. His presence at the lake is reduced to that of a specter.`,
                    `Like the archetypal tortured poet, Poe does not reject life’s unsettling emotions; rather, he fully embraces them. He likens fear and beauty to a yin-yang relationship, not opposites but necessary for coexistence. Rather than fear destroying the serenity found in the light at the lake, the darkness transforms it into something just as beautiful and profound.`,
                    `The French call it l’appel du vide, the call of the void: not suicidal, but “What if I jumped from this window?” It is not the end point of death that calls someone to it, but the uncertainty on the way to death and beyond that intrigues the soul.`,
                  ]
                }
              ]
            }
          ]
        },
        {
        id: "real-pint-down-deeper-essay",
        label: "down deeper",
        aim: "hear the argument under the accent",
        eyebrow: "literary criticism",
        title: "The REAL Pint Is Down Deeper: Jim, Dialect, and Misplaced Authority in Huckleberry Finn",
        dek: "A reading of Twain’s Solomon exchange as more than comic vernacular: Jim’s reasoning exposes how biblical authority, racial hierarchy, and ‘proper’ language are mistaken for wisdom.",
        author: ".oCam",
        form: "essay",
        subject: "The Adventures of Huckleberry Finn, Chapter 14",
        year: "2026",
        tags: ["literature", "mark twain", "american literature", "dialect", "race", "close reading"],
        companion: {
          title: "Paradise Lost",
          by: "Upheaval",
          year: "1970s",
          why: "Made by inmates. Nine men in a Wisconsin prison, several with no training before they went in. Only 25 copies were pressed. It would be a masterpiece no matter the origin. The origin only explains the ache.",
          src: "https://www.youtube.com/embed/E0SPR3fzknM",
          aspectRatio: "4 / 3"
        },
        note: "On Jim’s critique of Solomon, the politics of dialect, and the exposure of authority as something protected rather than earned.",
        sources: [
          { text: "Twain, Mark. Adventures of Huckleberry Finn. 1884. LoudLit.org.", url: "http://www.loudlit.org/works/hfinn.htm" }
        ],
          body: [
            { quote: [
              { speaker: `Jim`, text: `“...De ’spute warn’t ’bout a half a chile, de ’spute was ’bout a whole chile; en de man dat think he kin settle a ’spute ’bout a whole chile wid a half a chile doan’ know enough to come in out’n de rain. Doan’ talk to me ’bout Sollermun, Huck, I knows him by de back.”` },
              { speaker: `Huck`, text: `“But I tell you you don’t get the point.”` },
              { speaker: `Jim`, text: `“Blame de point! I reck’n I knows what I knows. En mine you, de REAL pint is down furder – it’s down deeper. It lays in de way Sollermun was raised. You take a man dat’s got on’y one or two chillen; is dat man gwyne to be waseful o’ chillen? No, he ain’t; he can’t ’ford it. HE know how to value ’em. But you take a man dat’s got ’bout five million chillen runnin’ roun’ de house, en it’s diffunt. HE as soon chop a chile in two as a cat. Dey’s plenty mo’. A chile er two, mo’ er less, warn’t no consekens to Sollermun, dad fatch him!”` }
            ], by: `Mark Twain, The Adventures of Huckleberry Finn, Chapter 14 (1884)` },
            `In The Adventures of Huckleberry Finn (1884), Mark Twain uses this exchange not as comic relief, but as a quiet exposure of misplaced authority. Jim’s reasoning does not become morally insightful over the course of the dialogue – it already is. What shifts is the reader’s understanding. While Huck assumes biblical and cultural authority to be inherently wise, Jim evaluates Solomon through lived consequence and material conditions. No reversal is created; one is revealed. The supposed wisdom of institutional power – religious, monarchical, and Western – is shown to be abstract and detached, appearing rational only within the structures that uphold it, while the enslaved man dismissed as uneducated demonstrates greater logical consistency. Twain weaponizes dialect here, not to diminish Jim’s intellect, but to show how easily speech patterns are mistaken for moral authority. Through the strategic use of dialect, the satire of inherited biblical authority, and the quiet inversion of racial hierarchy, Twain exposes that what society calls “wisdom” survives not because it is sound, but because it is protected.`,
            `Jim’s dialect initially invites dismissal. Twain renders his speech in vernacular form, and its phonetic spelling and nonstandard patterns prime both Huck and the reader to assume intellectual inferiority. That assumption is laid out explicitly in the passage when Huck insists, “But I tell you you don’t get the point” (Twain ch. 14), framing Jim’s perspective as confusion rather than independent reasoning. Jim is not demonstrating confusion, but complete clarity – he does not misinterpret Solomon’s judgment; he rejects its authority completely. When he argues that a man with “five million chillen runnin’ roun’ de house” would “as soon chop a chile in two as a cat,” (Twain ch. 14) Jim reduces the biblical mythos to its material implications. His reasoning follows a consistent logic of scarcity and value: what is abundant is expendable; what is scarce is precious. Solomon’s proposed wisdom, when stripped of its symbolic framing, becomes irrational. Even Huck operates within this same logic when he gives away his stash of money without hesitation; abundance diminishes value. Jim’s repetition – [[“de REAL pint is down furder – it’s down deeper,”]] (Twain ch. 14) signals not ignorance but insistence that moral evaluation must consider consequence and material conditions. Twain’s phonetic rendering of Jim’s speech does not obscure thought; it forces the reader to confront how easily sound or properness is mistaken for substance. The dialect becomes a test; those who dismiss Jim because of how he speaks risk overlooking the sharper logic embedded in what he says – and the truth in how they act themselves.`,
            `If Jim’s reasoning destabilizes assumptions about intellect, it also destabilizes the authority Solomon represents. Huck defends Solomon not because he has evaluated the story critically, but because Scripture has already enshrined it as truth. Biblical authority, in Huck’s mind, requires no further scrutiny; it stands true simply because it has been inherited. Jim, however, stands outside the framework that sanctifies such inheritance. The same institutional wisdom Huck reveres is embedded in a cultural structure that subjugates Jim rather than protects him. As a result, he does not approach Solomon with automatic deference. He does not challenge Solomon’s status as king – this much is true – he challenges the logic of the act itself. To Jim, threatening to divide a child is not evidence of divine wisdom but proof of moral detachment. By reframing the story in terms of consequence rather than symbolism, Jim exposes how institutional authority depends on abstraction. When he argues that a man with “five million chillen runnin’ roun’ de house” would [[“as soon chop a chile in two as a cat,”]] (Twain ch. 14) he strips the narrative of its sanctity and reduces it to material reality. The reverence surrounding Solomon collapses once the story is measured against lived human cost. In doing so, Twain reveals that inherited authority survives not because it withstands scrutiny, but because it rarely submits itself to it.`,
            `The erosion of Solomon’s authority within the conversation produces a much subtler but more consequential shift: the racial hierarchy underpinning the exchange begins to destabilize as well. Throughout the scene, Huck occupies the assumed position of cultural legitimacy. He cites ancient scripture, defers to inherited authority, and adopts a tone of declarative certainty. His language sharpens into short, declarative assertions that mirror the authority he is defending – as though the matter were already settled. When he insists, [[“But I tell you you don’t get the point,”]] (Twain ch. 14) he attempts to close the discussion rather than engage in it; asserting a conclusion rather than responding to the point. The enslaved man elaborates and evaluates; the white boy repeats and defends. The hierarchy remains socially intact, but intellectually it falters. The reasoning required to challenge it is now plainly visible – though Huck himself cannot see it yet.`,
            `The tendency to standardize vernacular voices reflects the same discomfort Twain identifies: an impulse to translate lived language into something more “proper,” more Western, before granting it authority. Twain refuses to participate in that translation. He leaves Jim’s voice intact, and in doing so forces readers to confront how often power is preserved not through superior intellect, but through control over whose language is allowed to count as wisdom.`,
          ]
        },
        {
          id: "everyone-but-him-essay",
          label: "everyone but him",
          aim: "find the thread between unlikely things",
          eyebrow: "comparative criticism",
          title: "Everyone But Him: \"This Charming Man\" and the Completion of Self-Erasure",
          dek: "A comparative reading of The Smiths and T. S. Eliot in which Prufrock appears as a self still conscious of its own disappearance, while \"This Charming Man\" reveals what that erasure looks like once completed.",
          author: ".oCam",
          form: "essay",
          subject: "\"This Charming Man\" and \"The Love Song of J. Alfred Prufrock\"",
          year: "2026",
          tags: ["literature", "music", "comparative reading", "modernism", "the smiths", "t. s. eliot"],
          companion: {
            title: "This Charming Man",
            by: "The Smiths",
            year: "1983",
            why: "A guitar line this bright is the perfect cover. Johnny Marr’s usual setting was “Manchester in the rain.” He wrote this one sunny on purpose, jealous that another band was getting on the radio. Even the song is putting on a face.",
            src: "https://www.youtube.com/embed/cJRP3LRcUFg",
            aspectRatio: "16 / 9"
          },
          note: "A comparative essay on repetition, divided selfhood, and self-erasure across pop song and modernist poetry.",
          sources: [
            { text: "Eliot, T. S. “The Love Song of J. Alfred Prufrock.” Prufrock and Other Observations, The Egoist Ltd., 1917.", url: "https://www.poetryfoundation.org/poetrymagazine/poems/44212/the-love-song-of-j-alfred-prufrock" },
            { text: "The Smiths. “This Charming Man.” Written by Morrissey and Johnny Marr, 1983. Genius.", url: "https://genius.com/The-smiths-this-charming-man-lyrics" }
          ],
          body: [
            `The Smiths’ 1983 song “This Charming Man” and T. S. Eliot’s 1917 poem “The Love Song of J. Alfred Prufrock” are two culturally distant works that explore the erasure of the self differently. What distinguishes them is not subject matter but depth of completion. Prufrock is a man in the middle of disappearing, still conscious enough to document it. The charming man has finished. Reading these two texts comparatively makes that distinction legible in a way neither work can achieve alone – the song illuminates what the poem is still on its way to becoming, and the poem reveals what the song has already lost.`,
            `"This Charming Man" presents itself as a seduction and ends as something far darker – the complete portrait of a self that elected its own erasure one small choice at a time. The charming man and the boy on the hillside are not two people. They are one person at different distances from the same vanishing point, and they function like the "you and I" in Prufrock: two positions within the same divided self. The boy still has a bicycle, a ring, a body particular enough to be stranded – [[“punctured bicycle on a hillside desolate.”]] (Morrissey and Marr line 1) He asks [[“will nature make a man of me yet?”]] (Morrissey and Marr lines 2) and in doing so reveals he is still oriented toward becoming. The charming man has stopped asking. He has shed the particularity, the weight, the prior commitments, returned the ring along with everything that made genuine contact possible, until what remains is pure function. The encounter between them isn't seduction. It's a person meeting their own future and recognizing it. The desire that moves between them isn't external. It's the self being drawn toward what it is already becoming.`,
            `The hillside encounter is not the origin of that process. It is one iteration of a loop with no beginning and no end, the charming man himself having once been the boy, now passing the pattern forward through the only thing he has left – the gravity of the blank center dressed in leather and ease. The song's genius is structural. The repetition enacts the thesis. The charm that deadens its own meaning, the words that drain across each pass until they flatten into sound, the smoothness that leaves no friction for anything real to catch on – The Smiths don't explain any of this. The song does what the man does: consumes itself into flatness and keeps going. The emptiness is not a gap in the text. It is the text.`,
            `Prufrock has not reached that point. Eliot's poem is precise and devastating, but Prufrock is still narrating. He knows he has [[“measured out my life with coffee spoons”]] (Eliot line 51), naming his own condition with literary precision. He declares [[“I am not Prince Hamlet, nor was meant to be”]] (Eliot line 111) – recognizing his diminished role and articulating it. This self-awareness is the evidence. A consciousness that can still formulate itself this clearly has not yet gone dark. Prufrock is too present to his own erasure to have completed it. He remains divided, experiencing the split as tension and hesitation. The charming man has resolved that division by eliminating one of the terms. There is no longer a self watching the mechanism run. There is only the mechanism.`,
            [
              `Read through "This Charming Man," Prufrock becomes more than a portrait of paralysis. He becomes a document of the transition – the self still lit, still present enough to register what it is losing.`,
              { quote: [`“I have heard the mermaids singing, each to each.`, `I do not think that they will sing to me.”`], by: `Eliot, lines 124–25` },
              `That is still longing, still a self capable of wanting something outside itself. The charming man is past that. He does not think about the mermaids at all. He is already in the next car, moving toward the next hillside, the next briefly luminous thing to draw close and leave a little darker.`
            ],
            `That's what the repetition says is lost. Not named, not grieved. Just demonstrated, from outside, to everyone but him.`
          ]
        },
        {
          id: "confronting-myth-essay",
          label: "confronting myth",
          aim: "say what the legend leaves out",
          eyebrow: "literary criticism",
          title: "Confronting Myth",
          dek: "In love and war, the most honest stories are often lies.",
          author: ".oCam",
          form: "essay",
          subject: "Tim O’Brien’s “How to Tell a True War Story,” read beside My Lai, Chris Kyle, and Pat Tillman",
          year: "2025",
          tags: ["literature", "tim o'brien", "war", "myth", "propaganda", "close reading"],
          companion: {
            title: "The Ballad of Ira Hayes",
            by: "Johnny Cash",
            year: "1964",
            why: "Hayes was one of the Marines in the Iwo Jima photograph. The country kept the picture and lost track of the man. When country radio wouldn’t play this, Cash bought a full page in Billboard to ask where their guts were.",
            src: "https://www.youtube.com/embed/oEwSwQtSmDQ",
            aspectRatio: "4 / 3"
          },
          note: "Written for Composition 101, April 2025.",
          sources: [
            { text: "Lavandera, Ed. “‘Legend’ of American Sniper Chris Kyle Looms over Murder Trial.” CNN, 25 Feb. 2015.", url: "https://www.cnn.com/2015/02/09/us/chris-kyle-american-sniper/index.html" },
            { text: "McGreal, Chris. “New Book Describes US Football Player-Turned-Soldier Pat Tillman as Disillusioned with Iraq War.” The Guardian, 15 Sept. 2009.", url: "https://www.theguardian.com/world/2009/sep/15/pat-tillman-iraq-book" },
            { text: "Mendoza, Martha. “AP: New Details on Tillman’s Death.” USA Today, 27 July 2007.", url: "https://web.archive.org/web/20090525150300/www.usatoday.com/news/nation/2007-07-26-tillman-friendly-fire_N.htm" },
            { text: "“Nation: My Lai: An American Tragedy.” Time, 5 Dec. 1969.", url: "https://time.com/archive/6637704/nation-my-lai-an-american-tragedy/" },
            { text: "O’Brien, Tim. “How to Tell a True War Story.” 1990.", url: "https://www.ndsu.edu/pubweb/~cinichol/CreativeWriting/323/OBrienWarStory.pdf" },
            { text: "O’Brien, Tim. The Things They Carried. Spark Publishing, 2003." }
          ],
          body: [
            [
              { quote: `“Can the foot soldier teach anything important about war, merely for having been there? I think not. He can tell war stories.”`, by: `Tim O’Brien, If I Die in a Combat Zone (1973)`, lead: true },
              `In love and war, the most honest stories are often lies. In “How to Tell a True War Story,” Tim O’Brien juxtaposes mythologized heroism – narratives that sanitize war to uphold cultural ideals of glory – with visceral, fragmented accounts that confront those ideals, arguing that authentic war storytelling must dismantle societal delusions to properly confront war’s irreconcilable trauma and moral chaos.`
            ],
            [
              `The first delusion O’Brien attempts to confront is the myth of heroic sacrifice, often painted over proposed gladiators, through his narrative choices. O’Brien compresses the life and death of Curt Lemon into less than a page, opening with a blunt introduction of a lost soul, “The dead guy’s name was Curt Lemon” (O’Brien 2), and ending with an emphatic description of his death where all he can quite recall is the beauty of it all:`,
              { quote: `Sharp grey eyes, lean and narrow-waisted, and when he died it was almost beautiful, the way the sunlight came around him and lifted him up and sucked him high into a tree full of moss and vines and white blossoms`, by: `O’Brien 2` },
              `It is a structural decision that mirrors the real, sudden, arbitrary nature of death and destruction in war, attributing a glorified sense of beauty and meaning to an accidental death arising from a game of chicken with smoke grenades. O’Brien gives the account a biblical feeling, painting a heavenly ascent of warriors gunned down under heavy fire over a largely comical, senseless demise parodying the archetypal heroic downfall.`
            ],
            `The tension created between O’Brien’s gaudy framing of Lemon’s death and the underlying reality reflects the broader cultural implications – one that becomes apparent through Rat Kiley’s letter to Lemon’s sister: “Rat pours his heart out. He says he loved the guy. He says the guy was his best friend in the world. They were like soul mates…” (O’Brien 1). Rather than finding consolation for his outpouring of love for the man he fought alongside, “…his friend is dead, and because it’s so incredibly sad and true: she never wrote back” (O’Brien 3). Lemon’s sister takes the role of the audience of all war stories; the stories of humanity and senselessness falling on deaf ears that crave stories painted like the one O’Brien plasters over Lemon’s unfortunate death – ethereal, biblical in scale, for a purpose greater than comprehension. Rat’s letter attempts to bridge the gap between myth and ethos but even this does not suffice, lacking a cementing sacrifice or myth of greatness to point to as a reward for the prices paid by her brother. Her refusal to respond mirrors society’s demand for mythic narratives over uncomfortable truths. Just as the sunlight sucked Curt’s body to the heavens, audiences lift war stories to Valhalla, scrubbing them of ambiguity. The sister’s – and greater nation’s – silence is not passive but rather complicity in preserving legends over truth.`,
            [
              `This systematic sanitation is ever present in modernity. Real world parallels to O’Brien’s quasi-fiction – though from the state departments – exist in the form of the My Lai Massacre, which directly shaped his experience in Vietnam. In a massacre of nearly 500 civilians – nearly all women, children and elderly – the Army’s Stars and Stripes magazine reported “U.S. infantrymen had killed 128 Communists in a bloody day-long battle [22 civilian deaths alongside]” (Time 1969). Rather than face the reality of gang rapes and intentional slaughters devoid of meaning, just as the village was devoid of true combatants as claimed, the propaganda machine echoes a story of bravery and conquest over the communist animals. Even later examples of continuations and indoctrinated believers in the form of Chris Kyle – The American Sniper – perpetuated this myth making not only abroad but back home. A remarkable marksman having 160 confirmed kills by the Navy still sees need to double his kill count in his own book to 320, needing to elevate his grandiose stories of slaughter to even greater lengths (Lavandera 2015). Being a believer of the mythos itself, he carried this grandeur past his service into his own deployment of the political and racial motives as part of a greater conservative-nationalistic identity:`,
              { quote: `“Kyle bragged about traveling into New Orleans in the days after Hurricane Katrina with a fellow sniper and shooting at least 30 looters from the roof of the Superdome. There’s no evidence anything of the sort ever occurred”`, by: `Lavandera 2015` },
              `Exemplifying the byproduct of building a national identity off of these war stories, the claim asserts the righteous actions of killing evil combatants. Transforming theoretical looters into unnamed Islamic rebels that he was so skilled at dispatching. To be opposed to these actions would be un-American; a non-believer of the church. Perhaps the most egregious of cases in modern times is the tragic story of American poster boy Pat Tillman. An achiever of the American dream – drafted into the NFL and smitten with his high school sweetheart – threw it all to the wayside after falling victim to the myth. He and his brother enlisted in 2002 following the Islamophobic nationalism on full display in a post-9/11 world, later being lauded as the poster boy for what a real American should be by President Bush (McGreal 2009). Little did Bush – or the American mythos – understand the reality under this war story. Tillman regarded Bush as a “cowboy” who led the nation into an occupation aptly put as “fucking illegal” (McGreal 2009). Tillman’s initial patriotism borne out of grandiose American war stories dissipated over time into disdain and contempt for the lies he was sold. This transformation of belief mirrors the one O’Brien tells in his war stories and own experiences, though a more entrenched version of the propaganda. He would keep a journal detailing his evolving thoughts on the subject, even planning a meeting with renowned linguist and political philosopher Noam Chomsky once out of service. Neither his journal nor his meeting with Chomsky ever came to fruition. The public and the Tillman family both were alerted in 2004 that he had been killed while heroically charging towards enemy fire (Mendoza 2007). In the weeks to follow the neatly wrapped war story would unravel with evidence of the truth surfacing, revealing Tillman was slain by friendly fire in the cross-fire (Mendoza 2007). Systematic myth preservation would follow with subsequent investigations gradually, if at all, acknowledging the reality. His journal and gear burned by his crewmates, the killing blows delivered execution style by an M-16 from a mere 10 yards away and yet no evidence of enemy fire or damage to government equipment being struck by fire; only the man, the myth, himself (Mendoza 2007). Just as Rat’s letter and the water buffalo scene reject moral binaries, Tillman’s stories dismantle the notion of “noble soldiers”. His entire story exemplifies O’Brien’s warning: societal delusions don’t just distort war stories; they manufacture them (O’Brien, 2003). These gross acts of misdirection, cover-up and delusion, parallel Lemon’s beautiful death, revealing how institutions (whether governments or audiences) conspire to replace trauma with myth, ensuring war’s horrors remain legible as heroism.`
            ],
            `O’Brien’s work is a call to ethically disseminate war trauma. By dismantling the war theatre, he reveals the inconceivable loss and trauma caused here. Real-world parallels – My Lai’s cover-ups, Tillman’s politicized martyrdom, Kyle’s fabricated heroism – demonstrate the dangers of clinging to these sanitized narratives; they are inevitable byproducts of a culture that prizes legible heroism over illegible trauma. To Tim O’Brien war stories are not about acts of great glory and valor in battle but acts of resistance within them; they reject societal delusions, implicate audiences in violence, and honor trauma by refusing to make it legible. These stories demand that we confront war’s horrors not as exceptional creations but as inevitable consequences of myth-making.`
          ]
        },
        {
          id: "dressed-for-the-devil-essay",
          label: "dressed for the devil",
          aim: "ask who wrote the script",
          eyebrow: "literary criticism",
          title: "Dressed for the Devil",
          dek: "The true violence, Oates suggests, is not what Arnold does – it’s what the world has already done to make Connie ready for him.",
          author: ".oCam",
          form: "essay",
          subject: "Joyce Carol Oates’s “Where Are You Going, Where Have You Been?”",
          year: "2025",
          tags: ["literature", "joyce carol oates", "coming of age", "gender", "pop culture", "close reading"],
          companion: {
            title: "I Can Never Go Home Anymore",
            by: "The Shangri-Las",
            year: "1965",
            why: "A top ten hit the year before Oates’s story was printed. A girl walks out on her mother over a boy, and she’s telling it from the other side, where she can’t take it back. This is what was on the radio.",
            src: "https://www.youtube.com/embed/dYdr-MslXkw",
            aspectRatio: "4 / 3",
            cue: [
              {
                paragraph: 3,
                title: "(You’re the) Devil in Disguise",
                by: "Elvis Presley",
                year: "1963",
                why: "Elvis sings it about a girl. Arnold Friend is the one in costume.",
                src: "https://www.youtube.com/embed/OhW6t4rEJwU",
                aspectRatio: "16 / 9"
              },
              {
                paragraph: 4,
                title: "Sympathy for the Devil",
                by: "The Rolling Stones",
                year: "1968",
                why: "The devil gets the microphone, and he has perfect manners. He introduces himself. So did Arnold.",
                src: "https://www.youtube.com/embed/Jwtyn-L-2gQ",
                aspectRatio: "16 / 9"
              }
            ]
          },
          note: "Written for Composition 102, May 2025.",
          sources: [
            { text: "Oates, Joyce Carol. “Where Are You Going, Where Have You Been?” 1966.", url: "https://www.ndsu.edu/pubweb/~cinichol/CreativeWriting/323/WhereAreYouGoing.htm" },
            { text: "Presley, Elvis. “(You’re the) Devil in Disguise.” 1963.", url: "https://www.youtube.com/watch?v=OhW6t4rEJwU" },
            { text: "The Rolling Stones. “Sympathy for the Devil.” 1968.", url: "https://www.youtube.com/watch?v=Jwtyn-L-2gQ" }
          ],
          body: [
            `Connie dreams of adulthood as freedom – flirting, music, and late nights out – but when it suddenly arrives, it looks and sounds nothing like the silver screens or vinyl scratches. Joyce Carol Oates’s story turns the ever-repeating teenage fantasy into a nightmare, revealing the harsh reality of growing up in a world where innocence is merely a performance. Through the character of Arnold Friend, Oates critiques not only one girl’s vulnerability but a broader cultural failure to protect its youth. Connie’s descent from dreamy rebellion into paralyzed horror reflects the confusion and fear that often accompany the transition into adulthood – especially for young women thrust into roles they don’t fully understand. In “Where Are You Going, Where Have You Been?”, Oates explores how manipulation – both personal and cultural – along with gender dynamics and seductive illusions, converge to make coming of age a truly traumatic rite of passage.`,
            `Connie is introduced as a fifteen-year-old caught between two selves: the confident flirt she is learning to perform in public and the insecure, unloved daughter she lives as at home – two deeply related dynamics. The duality is largely representative of how much identities are shaped by external validation – especially so for girls and women in today’s society. At home, Connie quite plainly states that her sense of worth does not derive from anything other than how she's seen, a belief that manifests in the domestic sphere: “...she knew she was pretty and that was everything. Her mother had been pretty once too…but now her looks were gone and that was why she was always after Connie” (Oates 1966). In this dynamic, Oates sketches not just a Freudian generational rivalry, but an inheritance of a deeply gendered insecurity, where a woman’s value fades with her desirability. This belief is reinforced not only by the fractured intimacy of her family, but also by the media of the time – songs crooning about young love, freedom, and liberating sexualization, often tailored to girls like Connie, who are taught to seek attention but not protection. For Connie, music becomes both a fantasy and a scripture: a seductive mythology that shapes her expectations of romance, danger, and power without ever teaching her how to navigate them.`,
            `This mythology of romance as danger and attention as worth follows Connie beyond her home and into the night. At the drive-in, she is fully immersed in her constructed persona – laughing with boys, walking “in a childlike way” (Oates 1966), and playing at freedom under the soft glow of neon and music. When she returns to her girlfriend after sneaking off with Eddie, the other girl teases, “How was the movie?” to which Connie responds, “You should know” (Oates 1966) – a reply that, on its surface, sounds playful, but in hindsight becomes chilling. The “movie” isn’t just the one playing in the theater – it’s the scene Connie has just acted out, part seduction, part escape, all performance. And Arnold, parked outside watching, is the audience she never knew was there. Oates uses this moment to blur the line between staged desire and surveillance, between fantasy and danger. From the very beginning, Arnold doesn’t just find Connie – he reads her, as if he’s studied the same cultural script but rehearsed the corresponding role. When he returns the next day, the fiction turns literal: Arnold speaks like a DJ, dresses like a greaser idol, but moves like something not quite human. The persona Connie has projected now stands at her door, not to flirt – but to claim her.`,
            `Arnold Friend is not merely a man – he is a symbol made flesh: the devil, the patriarch, and the seductive lie of culture all rolled into one. Loosely based on Charles Schmid, the “Pied Piper of Tucson,” a serial killer who lured teenage girls with charisma, music, and a carefully crafted image, Arnold is Oates’s answer to the question: what happens when cultural fantasy turns predatory? Like Schmid, Arnold fits himself to the scripture of coolness to disarm – he shows up in a gold convertible, mimics the slang of teenage boys, and speaks in half-lyrics: “‘I’m your lover. You don’t know what that is but you will’” (Oates 1966). His entire aesthetic – “tight faded jeans stuffed into black, scuffed boots, a belt that pulled his waist in... and a white pull-over shirt that was a little soiled and showed the hard small muscles of his arms and shoulders” (Oates 1966) – feels pulled straight from rock’n’roll posters and teen magazines, as Connie notes, “which was the way all of them dressed” (Oates 1966). But the illusion soon fractures. His boots are stuffed: “Evidently his feet did not go all the way down” (Oates 1966). His knowledge of Connie is impossibly specific, almost omniscient. In these details, Arnold echoes not only folkloric images of the devil, but the version embedded in American pop culture – where music and masculinity blur into something dangerous. In songs like Elvis Presley’s “Devil in Disguise” (1963), the line between lover and predator collapses: “You look like an angel... but I got wise.” Arnold is that lyric made literal – sweet-talking, alluring, and deadly. Freud’s influence lingers as well: Arnold functions as both fantasy and threat, a distorted father-lover figure that returns Connie’s desire in the most terrifying, literal form. He doesn’t just mirror her performance – he completes it. In this way, Arnold Friend is not an aberration, but the dark consequence of a culture that teaches girls how to be wanted without ever teaching them what it means to be seen.`,
            `Connie’s surrender at the end of the story is not simply a moment of fear – it is a devastating submission to the roles she has been rehearsing all along. As she steps “out to him,” the language of the story turns dreamlike, suggesting a loss not just of control, but of self (Oates 1966). In that moment, she is no longer the girl at the drive-in, nor the daughter sparring with her mother – she becomes what the world has prepared her to be: a silent, compliant object of desire. Through Arnold Friend, Oates shows how seductive myths – of love, freedom, and feminine power – are often traps, laid by a culture that disguises danger as attention and compliance as maturity. The horror of “Where Are You Going, Where Have You Been?” lies not in Arnold’s arrival, but in how easily he fits into the fantasy. The true violence, Oates suggests, is not what Arnold does – it’s what the world has already done to make Connie ready for him. And perhaps worst of all, that same world still dares to ask for sympathy – for the devil.`
          ]
        },
        bookshelf
      ]
    }    
  ]
};

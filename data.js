/* =====================================================================
   SITE CONTENT: edit this file to update news, results, schedule and
   gallery. Every page reads from here, so you never need to edit the
   page files for day-to-day updates.
   ===================================================================== */

/* ---------- CONTACT ----------
   Shown on the Contact page, in the "Get in touch" band on every page,
   and in the footer.
*/
const CONTACT_EMAIL = "ben.stewart.bsr@gmail.com";

/* ---------- SCROLLING BANNER (home page) ---------- */
const TICKER = [
  "2026 GR Cup runner-up",
  "GT4 Australia 2027 with Method Motorsport",
  "Race winner at Bathurst",
  "6 podiums in 2026",
  "Follow @benstewartracing"
];

/* ---------- HOME PAGE HEADER PHOTOS ----------
   These fade from one to the next every few seconds, in this order.
   Use landscape photos (wider than tall), at least 2000px wide.
*/
const HERO_PHOTOS = [
  { src: "images/2026/hero-sandown.jpg",        alt: "Ben Stewart's #99 car at speed at Sandown" },
  { src: "images/2026/bathurst-grandstand.jpg", alt: "Ben Stewart's #99 car in front of the Bathurst grandstand" },
  { src: "images/2026/townsville-2.jpg",        alt: "Ben Stewart at speed in Townsville" },
  { src: "images/2026/queensland-track.jpg",    alt: "Ben Stewart racing at Queensland Raceway" },
  { src: "images/2026/bathurst-podium.jpg",     alt: "Ben Stewart on the top step of the podium at Bathurst" },
  { src: "images/2026/bathurst-bridge.jpg",     alt: "Ben Stewart leading the field at Bathurst" }
];

/* ---------- NEWS ----------
   Newest first. The first three also appear on the home page.

   Two kinds of item:
   1) Press release (own page on this site):
      id:     short unique name used in the web address (lowercase, dashes)
      title, date, image, body (paragraphs separated by a blank line)
      photos: optional extra photos shown inside the release
   2) Media coverage (links to another site):
      title, date, image, source: "Velocity News NZ", url: "https://..."
*/
const NEWS = [
  {
    id: "stewart-joins-method-motorsport-gt4-australia",
    title: "Stewart steps up to GT4 Australia with Method Motorsport",
    date: "Dec 16, 2026",
    image: "images/2026/gt4-announcement.jpg",
    photos: [],
    body: `Ben Stewart will step up to Monochrome GT4 Australia in 2027, joining Method Motorsport to race the #24 McLaren Artura GT4.

The move follows a breakout 2026 season in which the 21-year-old New Zealander finished runner-up in the TOYOTA GAZOO Racing Australia GR Cup. Stewart claimed a race win at Bathurst, six podiums and a pole position, and went into the final round at Sandown as championship leader.

Method Motorsport is co-owned by two-time Bathurst winner Chaz Mostert and has won the GT4 Australia championship for the past three seasons.

"I'm pretty excited to be going racing in GT4 Australia," said Stewart. "I feel like I've almost served my time in 86s now, so I'm really keen to move up to a proper race car and compete against some seriously talented drivers."

"To be joining such a professional team like Method Motorsport, and having Chaz Mostert involved, is a massive opportunity for progressing my career. I think it's definitely the right time to move up."

The step to GT4 is the next stage in a rapid rise for Stewart. He made his car racing debut in New Zealand's Mazda Racing Series in 2022, winning the championship in his first season. He then moved to Australia with 99Motorsport, where he won the inaugural Toyota Scholarship, finished third in the TGRA86 Scholarship Series and contended for the GR Cup title.

GT4 Australia, run by SRO, brings together manufacturers including McLaren, Porsche, Mercedes-AMG, BMW and Aston Martin, with a grid featuring former Supercars and Carrera Cup drivers.

"There are ex-Supercars drivers and Carrera Cup drivers taking part, so it's exciting to be competing in such a high-profile category," said Stewart. "With SRO running it and getting to race at the same event as the 12 Hour, I'm looking forward to being in front of all those big GT teams and getting that experience."

Stewart will share the McLaren with 16-year-old Ruben Dan, who has raced in the UK's Ginetta Junior Championship and claimed titles in Legend Car Australia.

"He's a bit like me, just driving whatever I can and gaining experience, so I'm really looking forward to working with him," said Stewart. "I've managed to get all the backing around me for next year, so I'm looking forward to having a good crack at it."

The 2027 Monochrome GT4 Australia season begins with a standalone round in support of the Meguiar's Bathurst 12 Hour at Mount Panorama on February 11–14.`
  },
  {
    id: "stewart-reflects-on-breakout-gr-cup-season",
    title: "Stewart reflects on breakout GR Cup season",
    date: "November 2026",
    image: "images/2026/sandown-smile.jpg",
    photos: [],
    body: `Ben Stewart has reflected on a breakout 2026 TOYOTA GAZOO Racing Australia GR Cup season, which saw the 21-year-old New Zealander finish runner-up in the championship with 99Motorsport.

The result marks a significant turnaround from 2025, when Stewart managed just two top-10 finishes in his first season in the category. In 2026 he claimed a race win, a round win, a pole position and six podiums, and finished all 15 races.

"After my toughest season in racing last year, finishing with only two top 10s, to bounce back with a round win, six podiums, a race win, pole position and 2nd overall is something I'm incredibly proud of," said Stewart.

"Coming so close to taking out the championship definitely stings, but it doesn't take away from what has been a mega year."

Stewart thanked 99Motorsport team owner Marcus LaDelle, who has supported him since his arrival in Australia three years ago, along with the 99Motorsport crew, his sponsors and partners, and Marc from Llama Engineering for three years of mentoring.

"None of this happens without the amazing people around me," said Stewart. "We've got some exciting plans in the works for next season. Can't wait to share what's next."

Stewart's plans for 2027 will be announced in due course.`
  },
  {
    id: "velocity-sandown-title-fight",
    title: "Stewart pushes to the final race in closest title fight in GR Cup history",
    date: "Nov 10, 2026",
    image: "images/2026/sandown-pack.jpg",
    source: "Velocity News NZ",
    url: "https://www.velocitynews.co.nz/stewart-pushes-to-the-final-race-in-closest-title-fight-in-gr-cup-history/"
  },
  {
    id: "stewart-gr-cup-runner-up-sandown",
    title: "Stewart finishes GR Cup runner-up after Sandown decider",
    date: "Nov 8, 2026",
    image: "images/2026/sandown-pan.jpg",
    photos: ["images/2026/sandown-front.jpg"],
    body: `Ben Stewart has finished runner-up in the 2026 TOYOTA GAZOO Racing Australia GR Cup after a tense three-race finale at Sandown International Motor Raceway.

The 99Motorsport driver arrived in Melbourne as championship leader, eight points clear of Cooper Barnes with 300 points available across the weekend.

Stewart finished eighth in Race 1 and 13th in Race 2 before recovering to sixth in the final race. Barnes claimed the title by 20 points.

"Coming so close to taking out the championship definitely stings, but it doesn't take away from what has been a mega year," said Stewart.

Stewart was the most consistent driver in the 2026 title fight. He finished all 15 races, recorded 14 top-10 finishes and averaged 5.4 per race, ahead of the champion. After sitting ninth following the opening race of the season, he scored more points than any other contender across the final nine races to lead the championship heading into Sandown.`
  },
  {
    id: "stewart-wins-at-bathurst",
    title: "Stewart wins on Bathurst Sunday to take GR Cup championship lead",
    date: "Oct 11, 2026",
    image: "images/2026/bathurst-podium.jpg",
    photos: ["images/2026/bathurst-bridge.jpg", "images/2026/bathurst-leading.jpg"],
    body: `Ben Stewart has claimed his first win of the 2026 TOYOTA GAZOO Racing Australia GR Cup season at Mount Panorama, taking the championship lead with one round remaining.

Racing in support of the Bathurst 1000, the 99Motorsport driver finished third in Race 1 and second in Race 2, before winning the final race on Sunday.

Stewart was the highest points scorer of the weekend with 272 points, moving him to the top of the championship standings, eight points clear, heading into the season finale at Sandown.

"What a weekend! So stoked to take the win," said Stewart. "It's been a dream of mine to stand on that podium, and to now be heading into the final round as the championship leader makes it even more special."

"A massive thanks to Marcus, Shan, Shane and the rest of the 99 crew for all their support over the last few years. Job's not finished, though. Full focus on Sandown next month. Let's see if we can bring home a championship."`
  },
  {
    id: "stewart-pole-and-double-podium-queensland",
    title: "Pole and double podium for Stewart at Queensland Raceway",
    date: "August 2026",
    image: "images/2026/queensland-track.jpg",
    photos: [],
    body: `Ben Stewart has moved to fourth in the TOYOTA GAZOO Racing Australia GR Cup standings after claiming pole position and two podiums at Queensland Raceway.

The 99Motorsport driver finished second in Race 1 and third in Race 2, having led a number of laps in Race 2 before losing pace in the closing stages. Contact on the opening lap of Race 3 compromised his race, and he recovered to finish fifth.

The results placed Stewart third overall for the round and moved him to fourth in the championship, 76 points behind the leader with two rounds remaining.

"Stoked to come away with two podiums, pole position, and third overall for the round," said Stewart. "We led plenty of laps in Race 2 but struggled for pace towards the end."

"A massive thank you to Marcus, Shannon and Shane from 99 for all their hard work and support. Next stop, the Mountain. I can't wait to get back out there and fight for more podiums and wins."`
  },
  {
    id: "velocity-townsville",
    title: "Stewart secures double Townsville podium in strong Toyota GR Cup Australia weekend",
    date: "Jul 14, 2026",
    image: "images/2026/townsville-2.jpg",
    source: "Velocity News NZ",
    url: "https://www.velocitynews.co.nz/stewart-secures-double-townsville-podium-in-strong-toyota-gr-cup-australia-weekend/"
  },
  {
    id: "stewart-first-podium-townsville",
    title: "First podium of the season for Stewart in Townsville",
    date: "Jul 12, 2026",
    image: "images/2026/townsville-1.jpg",
    photos: ["images/2026/townsville-3.jpg"],
    body: `Ben Stewart has claimed his first podium of the 2026 TOYOTA GAZOO Racing Australia GR Cup season on the streets of Townsville.

After qualifying fourth, the 99Motorsport driver finished third in Race 1 and backed it up with fourth in Race 2. Contact early in the final race damaged the car and limited his pace, and he brought it home in seventh.

"It was a positive weekend overall. We showed strong pace throughout, secured my first podium, and proved we have what it takes to run at the front," said Stewart.

"There are plenty of positives to take away. We're building momentum and have the speed to fight for wins when we head to Queensland Raceway for the next round."`
  },
  {
    id: "velocity-sydney-opener",
    title: "Stewart shines as Kiwi trio tackle Toyota GR Cup Australia opener",
    date: "Feb 24, 2026",
    image: "images/2026/bathurst-helmet.jpg",
    source: "Velocity News NZ",
    url: "https://www.velocitynews.co.nz/stewart-shines-as-kiwi-trio-tackle-toyota-gr-cup-australia-opener/"
  },
  {
    id: "stewart-fights-forward-sydney",
    title: "Stewart fights from 19th to the top 10 in GR Cup season opener",
    date: "Feb 22, 2026",
    image: "images/2026/bathurst-leading.jpg",
    photos: [],
    body: `Ben Stewart has opened his 2026 TOYOTA GAZOO Racing Australia GR Cup campaign with three top-10 finishes at Sydney Motorsport Park, despite starting the weekend from 19th on the grid.

A differential issue and deleted lap times left the 99Motorsport driver 19th in qualifying. Stewart fought forward to tenth in Race 1, then took seventh in both Race 2 and Race 3 in extremely hot conditions.

The results left Stewart seventh in the championship after the opening round.

"It was not a perfect weekend, but the team did a mega job giving me a fast car for the races," said Stewart. "We'll look to keep building into the next round in Townsville."`
  }
];

/* ---------- RESULTS ----------
   One block per season, newest first. Use a number for finishing
   positions, or "DNF". The first season also shows on the home page.
*/
const RESULTS = [
  {
    season: "2026 GR Cup",
    team: "99Motorsport · #99",
    position: 2,
    points: 1132,
    rounds: [
      { name: "Sydney",     races: [10, 7, 7], points: 198 },
      { name: "Townsville", races: [3, 4, 7],  points: 226 },
      { name: "Queensland", races: [2, 3, 5],  points: 244 },
      { name: "Bathurst",   races: [3, 2, 1],  points: 272 },
      { name: "Sandown",    races: [8, 13, 6], points: 192 }
    ],
    /* Championship position after each round (for the chart) */
    standings: [7, 6, 4, 1, 2],
    stats: [
      { n: "1",     l: "Win" },
      { n: "6",     l: "Podiums" },
      { n: "14",    l: "Top 10s" },
      { n: "15/15", l: "Finishes" }
    ]
  }
];

/* ---------- SCHEDULE ----------
   Leave empty until the next season is announced (the page shows
   "Coming soon"). Then add one line per event, for example:
   { dates: "11–14 Feb", event: "Round 1", series: "Series name", track: "Mount Panorama, Bathurst", end: "2027-02-14" },
   end (YYYY-MM-DD) lets the page dim finished rounds and highlight the next one.
*/
const SCHEDULE_TITLE = "2027 Schedule";
const SCHEDULE_NOTE = "Monochrome GT4 Australia provisional calendar. Round 1 is subject to final agreement.";
const SCHEDULE = [
  { dates: "11–14 Feb", event: "Round 1", series: "GT4 Australia", track: "Mount Panorama, Bathurst NSW · Bathurst 12 Hour", end: "2027-02-14" },
  { dates: "16–18 Apr", event: "Round 2", series: "GT4 Australia", track: "Phillip Island Grand Prix Circuit, VIC",           end: "2027-04-18" },
  { dates: "28–30 May", event: "Round 3", series: "GT4 Australia", track: "The Bend Motorsport Park, SA",                     end: "2027-05-30" },
  { dates: "23–25 Jul", event: "Round 4", series: "GT4 Australia", track: "Sydney Motorsport Park, NSW",                      end: "2027-07-25" },
  { dates: "17–19 Sep", event: "Round 5", series: "GT4 Australia", track: "Queensland Raceway, QLD",                          end: "2027-09-19" },
  { dates: "29–31 Oct", event: "Round 6", series: "GT4 Australia", track: "Mount Panorama, Bathurst NSW · Endurance finale",  end: "2027-10-31" }
];

/* ---------- CAREER PATH (About page timeline) ----------
   Oldest first. The last step is highlighted.
*/
const HIGHLIGHTS = [
  { year: "Karting", title: "Seven years in karts", text: "Racing across New Zealand" },
  { year: "Age 16",  title: "National RX8 Champion", text: "In my first car season · 14 wins from 18 races" },
  { year: "2023",    title: "Australian debut", text: "Top 5 in both rounds with 99Motorsport · Winner, inaugural Toyota Scholarship" },
  { year: "2024",    title: "3rd, TGRA86 Scholarship Series", text: "2 race wins" },
  { year: "2025",    title: "GR Cup debut", text: "First season in the category" },
  { year: "2026",    title: "GR Cup runner-up", text: "Race win at Bathurst · 6 podiums · pole position" },
  { year: "2027",    title: "GT4 Australia with Method Motorsport", text: "#24 McLaren Artura GT4" }
];

/* ---------- GALLERY ----------
   Newest first. The first four also appear on the home page.
   caption is optional and shows when a photo is opened.
*/
const GALLERY = [
  { src: "images/2026/bathurst-grandstand.jpg", caption: "Bathurst, Round 4" },
  { src: "images/2026/bathurst-podium.jpg", caption: "Race win on Bathurst Sunday" },
  { src: "images/2026/sandown-pan.jpg", caption: "Sandown, Round 5" },
  { src: "images/2026/portrait.jpg", caption: "Sandown, Round 5" },
  { src: "images/2026/bathurst-bridge.jpg", caption: "Leading the field at Bathurst" },
  { src: "images/2026/sandown-front.jpg", caption: "Sandown, Round 5" },
  { src: "images/2026/bathurst-helmet.jpg", caption: "Bathurst, Round 4" },
  { src: "images/2026/queensland-track.jpg", caption: "Queensland Raceway, Round 3" },
  { src: "images/2026/sandown-smile.jpg", caption: "Sandown, Round 5" },
  { src: "images/2026/townsville-1.jpg", caption: "Townsville, Round 2" },
  { src: "images/2026/bathurst-leading.jpg", caption: "Bathurst, Round 4" },
  { src: "images/2026/sandown-pack.jpg", caption: "Sandown, Round 5" },
  { src: "images/2026/townsville-2.jpg", caption: "Townsville, Round 2" },
  { src: "images/2026/townsville-3.jpg", caption: "Townsville, Round 2" }
];

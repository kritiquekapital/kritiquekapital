// ── Threads: pieces that talk to each other ─────────────────────────────────
// Each pair shows a link both ways, so a reader can follow the thread from
// either end. To add one, copy a line and change the two places.
//
// A place is a coordinate, the same as in a share link:
//   writing/<id>, film/<group>/<piece or card>, systems/<id>, creative/<series>
// name: what the link says when it points at that end (optional; otherwise
//       the piece's own name is used)
// why:  a few words under the link (optional)
// oneWay: true shows the link only on the a side
// inline: true means the link is already drawn by the section's own data, so
//         it's listed here for the record (and for drift later) but not drawn twice

export const threads = [
  // already in the section files
  { a: "film/world-cinema/persona", b: "writing/persona-essay", inline: true },
  { a: "film/world-cinema/louis-theroux-the-settlers-2025", b: "writing/people-are-people-essay", inline: true },
  { a: "film/world-cinema/here-and-elsewhere-1976", b: "writing/people-are-people-essay", inline: true },
  { a: "film/world-cinema/here-and-elsewhere-1976", b: "writing/dont-you-want-to-leave-yet-essay", inline: true },

  // new
  { a: "film/ukraine/ukrainian-trilogy", aName: "Earth, 1930", b: "writing/grown-in-blood-erased-from-earth-essay", why: "collectivization" },
  { a: "film/ukraine/war-trauma-satire", aName: "State Funeral, 2019", b: "writing/grown-in-blood-erased-from-earth-essay", why: "Stalin's funeral" },
  { a: "film/world-cinema/state-funeral-2019", b: "writing/grown-in-blood-erased-from-earth-essay", why: "Stalin's funeral", oneWay: true },
  { a: "film/world-cinema/battleship-potemkin-1925", b: "writing/seeds-of-uprising-essay", why: "1905" },
  { a: "film/ukraine/shadows", b: "writing/imda-journal-neutral-design" },
  { a: "writing/myth-of-the-hero", b: "writing/confronting-myth-essay" },

  // waits until music comes out from behind the construction tape
  // { a: "writing/everyone-but-him-essay", b: "music/this-charming-man" },
];

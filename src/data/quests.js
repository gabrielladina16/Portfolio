// Side Quests entries. Photography and Art use the files in src/assets/quests/, named
// <set>-<column>-<position> so the 4-column desktop grid follows the curated layout exactly
// (pixel art stays PNG so its pixels stay crisp).
const curated = (set, category, label, columns) => columns.flatMap((files, column) =>
  files.map((file, row) => ({ id: file.replace(/\.\w+$/, ""), title: "", category, image: `quests/${file}`, alt: label, column, row })));

const range = (set, column, count, ext = () => "jpg") => Array.from({ length: count }, (_, index) => `${set}-${column}-${index + 1}.${ext(index + 1)}`);

const travelPhotos = curated("travel", "Photography", "Travel photograph", [
  range("travel", 1, 7), range("travel", 2, 6), range("travel", 3, 8), range("travel", 4, 6),
]);

const artworks = curated("art", "Art", "Artwork", [
  range("art", 1, 5, (row) => (row >= 3 ? "png" : "jpg")),
  range("art", 2, 5, (row) => (row >= 3 ? "png" : "jpg")),
  range("art", 3, 5, (row) => (row === 1 || row >= 4 ? "png" : "jpg")),
  range("art", 4, 6, (row) => (row >= 5 ? "png" : "jpg")),
]);

// Videos play in the viewer from their own platform; the card shows a saved thumbnail.
const videos = [
  { id: "video-talibeng", title: "Freelance video editing", category: "Video", image: "quests/video-youtube-talibeng.jpg", alt: "Video: Desa Talibeng, Karangasem, Bali", embed: "https://www.youtube-nocookie.com/embed/EkzWPXWKzB4?autoplay=1&rel=0", embedRatio: "16 / 9" },
  { id: "video-flow", title: "Personal project", category: "Video", image: "quests/video-instagram-flow.jpg", alt: "Video: Went with the flow and it paid off", embed: "https://www.instagram.com/reel/Dbk229Zxt-s/embed/", embedRatio: "9 / 17" },
];

// Row-by-row order, so the narrower (masonry) layouts read the same way top to bottom.
const byRow = (items) => [...items].sort((a, b) => a.row - b.row || a.column - b.column);

export const quests = [
  ...byRow(travelPhotos),
  ...byRow(artworks),
  ...videos,
];

export const questCategories = ["Photography", "Art", "Video"];

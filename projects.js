// Add a project by copying one block. The three newest fill the hero; everything shows in the directory.
// cat: used by the filter. private: true shows a "private link" note. focus: which part of the photo to keep (0 left, 1 right); wide: the same, for desktop only.
// color: one of the logo colours (magenta #f437fd, blue #5f78f9, cyan #75f7fc). Print the poster's plain top in the same one.
// room: how much of the poster's height the title may use.
const PROJECTS = [
  {
    id: 'jerai', title: 'Lumba Jerai', lines: ['Lumba', 'Jerai'], kind: 'Racing game', updated: '2026-12-25T17:39',
    text: 'Race a Perodua Bezza up the real road to the top of Gunung Jerai: 12 km, from 21 m to 1,177 m.',
    cat: ['Race', 'Drive'], action: 'Play', url: 'https://lumba-jerai.aidaya.my/', show: 'lumba-jerai.aidaya.my',
    photo: 'img/jerai.jpg', poster: 'img/jerai-poster.jpg', alt: 'A red sedan on a jungle hairpin with yellow and black kerbs', focus: .62, wide: .42,
    color: '#f437fd', room: .215
  },
  {
    id: 'langkawi', title: 'Langkawi Sky Bridge', lines: ['Langkawi', 'Sky Bridge'], kind: '3D scene', updated: '2026-12-25T17:02',
    text: 'Stand on the bridge as the sun goes down over the fog, in the real weather, then ride the cable car.',
    cat: ['Walk', 'Cable car'], action: 'Visit', url: 'https://langkawiskybridge.aidaya.my/', show: 'langkawiskybridge.aidaya.my',
    photo: 'img/langkawi.jpg', poster: 'img/langkawi-poster.jpg', alt: 'The Langkawi Sky Bridge hanging from its pylon above the fog at sunset', focus: .5,
    color: '#5f78f9', room: .24
  },
  {
    id: 'megat', title: 'Free Roam in Megat Dewa', lines: ['Free Roam', 'in Megat', 'Dewa'], kind: 'Open-world game', updated: '2026-12-25T15:55',
    text: 'A hometown in Kedah as it was about 30 years ago: kampung roads, paddy fields, temples and the old house.',
    cat: ['Cycle', 'Walk', 'Drive'], action: 'Play', url: 'https://megatdewa.aidaya.my/', show: 'megatdewa.aidaya.my',
    photo: 'img/megat.jpg', poster: 'img/megat-poster.jpg', alt: 'A yellow zinc shophouse with a white car and a red tractor parked outside', focus: .42,
    color: '#75f7fc', room: .33
  }
];

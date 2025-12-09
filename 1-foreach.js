// ===================================
// DATASET: Music Streaming App
// ===================================
// ForEach invokes the callback function on each element of an array
const songs = [
  { title: "As It Was", artist: "Harry Styles", plays: 1500000, year: 2022 },
  { title: "Anti-Hero", artist: "Taylor Swift", plays: 2000000, year: 2022 },
  { title: "Flowers", artist: "Miley Cyrus", plays: 1800000, year: 2023 },
  { title: "Watermelon Sugar", artist: "Harry Styles", plays: 1200000, year: 2019 },
  { title: "Calm Down", artist: "Rema", plays: 950000, year: 2022 }
];

//console.log(songs[3].plays);
// ===================================
// PART 1: forEach
// ===================================

// Higher order methods take in call back functions
// Example: Log each song title
// songs.forEach(song => {
//   console.log(`${song.title} was released in ${song.year}.`);
// });

// // Example: Log title and artist
// songs.forEach(song => {
//   console.log(`${song.title} by ${song.artist}`);
// });

// Write a normal for loop to loop through the songs and print out
// `[song name] was released in [year]`

// for (let i = 0; i < arr.length; i++){
//   let name = arr[i].title;
//   let year = arr[i].year;
//   console.log(`${name} was released in ${year}.`)
// };
// printYear(songs)
// GUIDED PRACTICE 1
// Task 1: Use forEach to log each song's year
// Format: "As It Was - 2022"



// Task 2: Use forEach to log songs with over 1 million plays
// Only log if plays > 1000000
// Format: "Anti-Hero has 2000000 plays"

HOW TO ADD YOUR REAL PHOTOS TO MEMORY LANE
==========================================

1. Place up to 6 photos in this folder (`public/photos/`), for example:
   - chaotic-1.jpg
   
    - memory-2.jpg
   - memory-3.jpg
   - memory-4.jpg
   - memory-5.jpg
   - memory-6.jpg

2. Open `src/data/birthdayConfig.js` and find `MEMORY_PHOTOS`.

3. Change `imageUrl: null` to `imageUrl: '/photos/memory-1.jpg'` (and so on),
   and customize the `caption` text if you like!

4. Want your own MP3 birthday song too?
   Create `public/audio/birthday.mp3` and set `customAudioPath: '/audio/birthday.mp3'`
   in `src/data/birthdayConfig.js`.

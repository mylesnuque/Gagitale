Gagitale
Extract the ZIP and open index.html in a browser. No installation needed.
Home: choose your real anniversary date. Dates: add or remove plans. Memories: click any image to enlarge it; use arrows or Escape.
All six original PNGs are included. Captions and date ideas are editable examples, not verified events.
Edit HTML for text, css/style.css for appearance, and js/script.js for behavior.
The anniversary date and plans are stored locally in the current browser, not shared between devices. For GitHub Pages, upload the contents of this folder to a repository and enable Pages on the main branch / root. Consider photo privacy before publishing publicly.

Interactive character tour: edit js/guide.js to change dialogue, images and destinations. Four new original character images are in images/. The Oregon and Halloween illustrations are provisional matches based on the car and costume scenes; no specific Bridgerton photo was provided, so that stop uses text only. Character animation uses image swapping, CSS hops, and JS typing, not separate transparent sprites. 

Welcome page: index.html now opens the greeting for Nicole. home.html is the original homepage. Edit index.html to change the greeting; css/welcome.css and js/welcome.js control its animations.

Greeting video: Isabelle Greeting.mp4 is used with its own original embedded audio. Start plays the video; its final frame remains visible until Enter website is pressed. Replay and mute remain available. The black circular transition closes and reopens on the homepage. The audio folder contains an extracted copy of the new soundtrack; playback uses the embedded track.


Updated version: smoother intro transition, brighter welcome-page colors, and new greeting video from Video Project 2.mp4.

Enter website now plays audio/UI_Decide_Title.wav during the circular transition. Navigation waits for the sound to finish (with a fallback timer).

Loading page: loading.html displays the supplied loading video muted, with a five-second heart progress animation before the homepage.

Updated: five-second loading screen runs as a full-screen overlay over the actual homepage, then crossfades directly into it. loading.html remains a compatibility entry point.

Homepage music: uploaded MP3 loops at 35% volume after the loading transition. If autoplay is blocked, use the Play music button.

Continuous music update: Home, Dates and Memories use in-document navigation with one persistent audio player. Direct refreshes/new tabs start a new document; browser autoplay may require Play music.

Page navigation: 650ms cover + 850ms reveal using a pastel horizontal wipe and UI_Interior_Wipe_On.wav. The music player stays mounted.

Page navigation plays Wipe On when covering the page and Wipe Off when revealing the next page. Background music stays active.

Save date: plays audio/Event_Quest_Start.wav after a valid anniversary date is successfully saved.

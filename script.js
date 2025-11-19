/* script.js — optimized player (replace your existing file) */
document.addEventListener("DOMContentLoaded", () => {
  
    //  Song Data (home & queue)

  const homeSongs = [
    {
        title: "Fakira - Love in Vietnam",
        artist: "Varun Jain",
        src: "songs/Fakira_-_Love_In_Vietnam.mp3",
        cover: "pictures/fakira love in vietnam.jpg"
    },
    {
        title: "Jutti Meri",
        artist: "Neha Bhasin",
        src: "songs/Jutti_Meri_Live.mp3",
        cover: "pictures/jutti meri.jpg"
    },
    {
        title: "Sahiba",
        artist: "Aditya Rikhari",
        src: "songs/Sahiba.mp3",
        cover: "pictures/sahiba.jpg"
    },
    {
        title: "Funeral",
        artist: "Justin OH, Jantine",
        src: "songs/Justin OH, Jantine - Funeral [NCS Release].mp3",
        cover: "pictures/funeral.jpg"
    },
    {
        title: "Warrior",
        artist: "Marin Hoxha, Maestro Chieves, Chris Linton",
        src: "songs/Marin Hoxha, Maestro Chives, Chris Linton - Warrior [NCS Release].mp3",
        cover: "pictures/warrior.jpg"
    },
    {
        title: "Thodi Si Daru",
        artist: "AP Dhillon & Shreya Ghoshal",
        src: "songs/Thodi_Si_Daaru.mp3",
        cover: "pictures/Thodi-Si-Daaru.jpg"
    }
];

  const queueSongs = [
    {
        title: "Om Namo Bhagavate Vasudevaya",
        artist: "Mahavtar Narsimha",
        src: "songs/Om_Namo_Bhagavate_Vasudevaya.mp3",
        cover: "pictures/om namo bhagavate vasudevaya.jpg"
    },
    {
        title: "Teen Baan Ke Dhari",
        artist: "Chotu Singh Rawna",
        src: "songs/Teen_Baan_Ke_Dhari.mp3",
        cover: "pictures/teen baan ke dhaari.jpg"
    },
    {
        title: "Mann Mera",
        artist: "Gajendra Verma",
        src: "songs/Mann_Mera_Original_Version.mp3",
        cover: "pictures/mann mera.jpg"
    },
    {
        title: "Mashooqa",
        artist: "Honey Singh and Charmee Zaveri",
        src: "songs/Mashooqa.mp3",
        cover: "pictures/Mashooqa.jpg"
    },
    {
        title: "Yeda Yung",
        artist: "Yung Dsa",
        src: "songs/Yeda_Yung.mp3",
        cover: "pictures/yeda yung.jpg"
    },
    {
        title: "Journey",
        artist: "Sarrb and Rannviir",
        src: "songs/Journey.mp3",
        cover: "pictures/journey.jpg"
    }
  ];


    //  DOM elements 
    
  const musicCards = Array.from(document.querySelectorAll(".music-card"));
  const queueList = document.querySelector(".queue-list");
  const progressFill = document.querySelector(".progress"); // inner progress fill
  const progressBarContainer = document.querySelector(".progress-bar"); // clickable container
  const volumeSlider = document.querySelector(".volume-slider");
  const playBtnEl = document.querySelector(".play-btn"); // button element
  const playIcon = playBtnEl ? playBtnEl.querySelector("i") : null;
  const prevBtn = document.querySelector(".control-btn.prev");
  const nextBtn = document.querySelector(".control-btn.next");
  const footerImg = document.querySelector(".footer-img"); // optional
  const footerTitle = document.querySelector(".song-info h4"); // optional
  const footerArtist = document.querySelector(".song-info p"); // optional

    //  Audio + state
   
  const audio = new Audio();
  let playingFrom = null; 
  let currentHomeIndex = 0;
  let currentQueueIndex = 0;
  let isPlaying = false;

  function safeSetFooter(songObj) {
    const footerImg = document.querySelector(".footer-cover");
    const footerTitle = document.querySelector(".footer-title");
    const footerArtist = document.querySelector(".footer-artist");

    if (footerImg) footerImg.src = songObj.cover;
    if (footerTitle) footerTitle.textContent = songObj.title;
    if (footerArtist) footerArtist.textContent = songObj.artist;
 }

  function loadSongObject(songObj) {  
    if (!songObj) return;
    audio.src = songObj.src;
    safeSetFooter(songObj);
  }

  function playSong() {
    audio.play().then(() => {
      isPlaying = true;
      if (playIcon) {
        playIcon.classList.remove("fa-play");
        playIcon.classList.add("fa-pause");
      }
    }).catch(err => {
      console.warn("Play prevented:", err);
    });
  }

  function pauseSong() {
    audio.pause();
    isPlaying = false;
    if (playIcon) {
      playIcon.classList.remove("fa-pause");
      playIcon.classList.add("fa-play");
    }
  }

  function togglePlayPause() {
    isPlaying ? pauseSong() : playSong();
  }

  
    //  Next / Prev 
     
  function nextTrack() {
    if (playingFrom === "home") {
      currentHomeIndex = (currentHomeIndex + 1) % homeSongs.length;
      loadSongObject(homeSongs[currentHomeIndex]);
      playSong();
    } else if (playingFrom === "queue") {
      currentQueueIndex = (currentQueueIndex + 1) % queueSongs.length;
      loadSongObject(queueSongs[currentQueueIndex]);
      highlightQueue(currentQueueIndex);
      playSong();
    }
  }

  function prevTrack() {
    if (playingFrom === "home") {
      currentHomeIndex = (currentHomeIndex - 1 + homeSongs.length) % homeSongs.length;
      loadSongObject(homeSongs[currentHomeIndex]);
      playSong();
    } else if (playingFrom === "queue") {
      currentQueueIndex = (currentQueueIndex - 1 + queueSongs.length) % queueSongs.length;
      loadSongObject(queueSongs[currentQueueIndex]);
      highlightQueue(currentQueueIndex);
      playSong();
    }
  }

    //  Render home cards
    
  function renderHomeCards() {
    musicCards.forEach((card, idx) => {
      const song = homeSongs[idx];
      if (!song) return;
      const img = card.querySelector("img");
      const titleEl = card.querySelector("h3");
      const artistEl = card.querySelector("p");

      if (img) img.src = song.cover;
      if (titleEl) titleEl.textContent = song.title;
      if (artistEl) artistEl.textContent = song.artist;

      // clicking a home card should play the home song (does not affect queue)

      card.addEventListener("click", () => {
        playingFrom = "home";
        currentHomeIndex = idx;
        loadSongObject(homeSongs[currentHomeIndex]);
        playSong();
      });

      // heart button in card 

      // Heart button inside home cards
        const heartBtn = card.querySelector(".heart-btn");
            if (heartBtn) {
                heartBtn.addEventListener("click", (e) => {
                e.stopPropagation(); // important: stop card click from firing

                const icon = heartBtn.querySelector("i");
                const isLiked = icon.classList.contains("fa-solid");

                if (isLiked) {
                icon.classList.remove("fa-solid");
                icon.classList.add("fa-regular");
                } else {
                icon.classList.remove("fa-regular");
                icon.classList.add("fa-solid");
                }
                });
            }

        });
    }

    //  Queue rendering 

  function renderQueue() {
    if (!queueList) return;
    queueList.innerHTML = ""; 

    queueSongs.forEach((song, idx) => {
      const li = document.createElement("li");
      li.className = "queue-item";

      // icon

      const spanIcon = document.createElement("span");
      spanIcon.className = "song-icon";
      spanIcon.innerHTML = '<i class="fa-solid fa-music"></i>';
      li.appendChild(spanIcon);

      // cover

      const img = document.createElement("img");
      img.className = "song-cover";
      img.src = song.cover;
      img.alt = song.title;
      li.appendChild(img);

      // info

      const info = document.createElement("div");
      info.className = "song-info-queue";
      const name = document.createElement("span");
      name.className = "song-name";
      name.textContent = song.title;
      const artist = document.createElement("span");
      artist.className = "song-artist";
      artist.textContent = song.artist;
      info.appendChild(name);
      info.appendChild(artist);
      li.appendChild(info);

      // heart

      const heart = document.createElement("button");
      heart.className = "heart-btn";
      heart.innerHTML = '<i class="fa-regular fa-heart"></i>';
      attachHeartToggle(heart);
      li.appendChild(heart);

      // click-to-play (queue)

      li.addEventListener("click", () => {
        playingFrom = "queue";
        currentQueueIndex = idx;
        loadSongObject(queueSongs[currentQueueIndex]);
        highlightQueue(currentQueueIndex);
        playSong();
      });

      queueList.appendChild(li);
    });

    // keep highlight if something is active

    if (playingFrom === "queue") highlightQueue(currentQueueIndex);
  }

  function highlightQueue(index) {
    if (!queueList) return;
    const items = Array.from(queueList.querySelectorAll("li"));
    items.forEach((el, i) => el.classList.toggle("active-song", i === index));
    const active = items[index];
    if (active) active.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  
    //  Heart toggle
    
  function attachHeartToggle(btn) {

    // prevent duplicate listeners

    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      btn.classList.toggle("liked");
      const i = btn.querySelector("i");
      if (!i) return;
      if (btn.classList.contains("liked")) {
        i.classList.remove("fa-regular");
        i.classList.add("fa-solid");
      } else {
        i.classList.remove("fa-solid");
        i.classList.add("fa-regular");
      }
    });
  }
  
    //  Progress 

  audio.addEventListener("timeupdate", () => {
    if (!progressFill || !audio.duration || Number.isNaN(audio.duration)) return;
    const p = (audio.currentTime / audio.duration) * 100;
    progressFill.style.width = `${p}%`;
  });

  if (progressBarContainer) {
    progressBarContainer.addEventListener("click", (e) => {
      if (!audio.duration) return;
      const rect = progressBarContainer.getBoundingClientRect();
      const clickX = e.clientX - rect.left;
      const ratio = Math.max(0, Math.min(1, clickX / rect.width));
      audio.currentTime = ratio * audio.duration;
    });
  }

 
    //  Volume control

  if (volumeSlider) {

    // initialize volume UI and audio

    audio.volume = (volumeSlider.value ? volumeSlider.value : 80) / 100;
    volumeSlider.addEventListener("input", () => {
      audio.volume = volumeSlider.value / 100;
    });
  }
  
    //  Button 

  if (playBtnEl) {
    playBtnEl.addEventListener("click", (e) => {
      e.stopPropagation();
      togglePlayPause();
    });
  }

  if (nextBtn) nextBtn.addEventListener("click", (e) => { e.stopPropagation(); nextTrack(); });
  if (prevBtn) prevBtn.addEventListener("click", (e) => { e.stopPropagation(); prevTrack(); });

    //   Shuffle and rewind

  const shuffleBtn = document.querySelector(".control-btn.shuffle");
  const rewindBtn = document.querySelector(".control-btn.rewind");
  if (shuffleBtn) {
    shuffleBtn.addEventListener("click", (e) => {
      e.stopPropagation();

      // quick simple shuffle

      if (playingFrom === "queue") {
        currentQueueIndex = Math.floor(Math.random() * queueSongs.length);
        loadSongObject(queueSongs[currentQueueIndex]);
        highlightQueue(currentQueueIndex);
        playSong();
      } else {
        currentHomeIndex = Math.floor(Math.random() * homeSongs.length);
        loadSongObject(homeSongs[currentHomeIndex]);
        playSong();
      }
    });
  }
  if (rewindBtn) {
    rewindBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      
      audio.currentTime = Math.max(0, audio.currentTime - 10);
    });
  }

  audio.addEventListener("ended", () => {
    if (!playingFrom) playingFrom = queueSongs.length ? "queue" : "home";
    nextTrack();
  });

  renderHomeCards();
  renderQueue();
});

// SIDEBAR TOGGLE

const hamburger = document.getElementById('hamburger');
const sidebar = document.querySelector('.sidebar');
const overlay = document.getElementById('overlay');

hamburger.addEventListener('click', () => {
    sidebar.classList.toggle('active');
    overlay.classList.toggle('active');

    const icon = hamburger.querySelector('i');
    if (sidebar.classList.contains('active')) {
        icon.classList.replace('fa-bars', 'fa-xmark');
        hamburger.style.left = '260px';
    } else {
        icon.classList.replace('fa-xmark', 'fa-bars');
        hamburger.style.left = '25px';
    }
});

overlay.addEventListener('click', () => {
    sidebar.classList.remove('active');
    overlay.classList.remove('active');
    hamburger.querySelector('i').classList.replace('fa-xmark', 'fa-bars');
    hamburger.style.left = '25px';
});

// Toggle like for Font Awesome heart

const heartButtons = document.querySelectorAll(".heart-btn");
heartButtons.forEach(btn => {
    btn.addEventListener("click", (e) => {
        e.stopPropagation(); 
        btn.classList.toggle("liked");

        // toggle icon style between regular and solid
        
        const icon = btn.querySelector("i");
        if (btn.classList.contains("liked")) {
            icon.classList.replace("fa-regular", "fa-solid");
        } else {
            icon.classList.replace("fa-solid", "fa-regular");
        }
    });
});


// AUTH POPUP

const profileIcon = document.querySelector(".profile-icon");
const authPopup = document.getElementById("authPopup");
const authOverlay = document.getElementById("authOverlay");

const loginTab = document.getElementById("loginTab");
const signupTab = document.getElementById("signupTab");

const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

// open popup

profileIcon.addEventListener("click", () => {
    authPopup.classList.add("active");
    authOverlay.classList.add("active");
});

// close popup by clicking overlay

authOverlay.addEventListener("click", () => {
    authPopup.classList.remove("active");
    authOverlay.classList.remove("active");
});

// tabs logic

loginTab.addEventListener("click", () => {
    loginTab.classList.add("active");
    signupTab.classList.remove("active");
    loginForm.classList.remove("hidden");
    signupForm.classList.add("hidden");
});

signupTab.addEventListener("click", () => {
    signupTab.classList.add("active");
    loginTab.classList.remove("active");
    signupForm.classList.remove("hidden");
    loginForm.classList.add("hidden");
});
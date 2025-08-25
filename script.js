let progress = document.getElementById('progress');
let song = document.getElementById('song');
let playPause = document.getElementById('play-pause');
let playPauseIcon = playPause.querySelector('i');

let title = document.querySelectorAll('h4')[1];
let artist = document.querySelector('.middle p');

let controls = document.querySelectorAll('.controls div');
let prevBtn = controls[0];
let nextBtn = document.getElementById('action');

let currentSong = 0;

let playlist = [
    {
        title: " With Me",
        artist: "Ft. TubeBackr",
        src: "./Music-Player/audio/silent-evening-calm-piano-335749.mp3"
    },
    {
        title: "Evening Breeze",
        artist: " LoFi Beats",
        src: "./Music-Player/audio/silent-evening-calm-piano-335749.mp3"
    },
    {
        title: "Dream ",
        artist: " Sleepyhead",
        src: "./Music-Player/audio/silent-evening-calm-piano-335749.mp3"
    }
];

function loadSong(index) {
    let track = playlist[index];
    song.src = track.src;
    title.textContent = track.title;
    artist.textContent = track.artist;
    progress.value = 0;
    song.load();
}

// Ensures play starts only after audio is ready
function playSong() {
    song.play().then(() => {
        updatePlayPauseIcon();
    }).catch((e) => {
        console.log("Autoplay blocked or error:", e);
    });
}

function updatePlayPauseIcon() {
    if (song.paused) {
        playPauseIcon.classList.remove("fa-pause");
        playPauseIcon.classList.add("fa-play");
    } else {
        playPauseIcon.classList.remove("fa-play");
        playPauseIcon.classList.add("fa-pause");
    }
}

playPause.addEventListener("click", () => {
    if (song.paused) {
        playSong();
    } else {
        song.pause();
        updatePlayPauseIcon();
    }
});

song.addEventListener("loadedmetadata", () => {
    progress.max = song.duration;
});

song.addEventListener("timeupdate", () => {
    progress.value = song.currentTime;
});

progress.addEventListener("input", () => {
    song.currentTime = progress.value;
});

prevBtn.addEventListener("click", () => {
    currentSong = (currentSong - 1 + playlist.length) % playlist.length;
    loadSong(currentSong);
    song.addEventListener('canplay', playSong, { once: true });
});

nextBtn.addEventListener("click", () => {
    currentSong = (currentSong + 1) % playlist.length;
    loadSong(currentSong);
    song.addEventListener('canplay', playSong, { once: true });
});

song.addEventListener("ended", () => {
    currentSong = (currentSong + 1) % playlist.length;
    loadSong(currentSong);
    song.addEventListener('canplay', playSong, { once: true });
});

loadSong(currentSong);

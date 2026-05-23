const songs = [
  {
    name: "Song One",
    path: "music/song1.mp3"
  },
  {
    name: "Song Two",
    path: "music/song2.mp3"
  },
  {
    name: "Song Three",
    path: "music/song3.mp3"
  }
];

const audio = document.getElementById("audio");
const play = document.getElementById("play");
const next = document.getElementById("next");
const prev = document.getElementById("prev");
const title = document.getElementById("title");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
const list = document.getElementById("list");

let currentSong = 0;
let playing = false;

function loadSong(index){
    audio.src = songs[index].path;
    title.innerText = songs[index].name;
}

loadSong(currentSong);

function playSong(){
    audio.play();
    playing = true;
    play.innerText = "⏸";
}

function pauseSong(){
    audio.pause();
    playing = false;
    play.innerText = "▶";
}

play.addEventListener("click",()=>{
    if(playing){
        pauseSong();
    }else{
        playSong();
    }
});

next.addEventListener("click",()=>{
    currentSong++;

    if(currentSong >= songs.length){
        currentSong = 0;
    }

    loadSong(currentSong);
    playSong();
});

prev.addEventListener("click",()=>{
    currentSong--;

    if(currentSong < 0){
        currentSong = songs.length - 1;
    }

    loadSong(currentSong);
    playSong();
});

audio.addEventListener("timeupdate",()=>{
    progress.value = (audio.currentTime / audio.duration) * 100;
});

progress.addEventListener("input",()=>{
    audio.currentTime = (progress.value / 100) * audio.duration;
});

volume.addEventListener("input",()=>{
    audio.volume = volume.value;
});

songs.forEach((song,index)=>{

    const li = document.createElement("li");
    li.innerText = song.name;

    li.addEventListener("click",()=>{
        currentSong = index;
        loadSong(currentSong);
        playSong();
    });

    list.appendChild(li);
});

audio.addEventListener("ended",()=>{
    next.click();
});

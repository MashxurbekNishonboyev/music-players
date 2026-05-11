const musicContainer=document.querySelector("#music-container");
const play=document.querySelector("#play");
const prev=document.querySelector("#prev");
const next=document.querySelector("#next");
const cover=document.querySelector("#cover");
const music=document.querySelector("#music");
const progressContainer=document.querySelector("#progress-container");
const progress=document.querySelector("#progress");
const title=document.querySelector("#title");



const songs=["Boney","Maneskin","Whisper"];
let songIndex=1;


loadSong(songs[songIndex]);

function loadSong(song){
    title.innerText=song
    music.src=`${song}.mp3`
    cover.src=`${song}.jpg`

}


play.addEventListener("click",()=>{
    const isPlaying=musicContainer.classList.contains("play");
    if(isPlaying){
        pauseSong()
    }else{
        playSong()
    }
})

function playSong(){
    musicContainer.classList.add("play");
    play.querySelector("i.fas").classList.remove("fa-play");
    play.querySelector("i.fas").classList.add("fa-pause");
    music.play() 
}
function pauseSong(){
    musicContainer.classList.remove("play");
    play.querySelector("i.fas").classList.add("fa-play");
    play.querySelector("i.fas").classList.remove("fa-pause");
    music.pause()
}

prev.addEventListener("click",prevSong)
next.addEventListener("click",nextSong)
function prevSong(){
    songIndex --;
    if(songIndex < 0){
        songIndex=songs.length - 1;
    }
     loadSong(songs[songIndex]);
     playSong()
} 

function nextSong(){
    songIndex++;
    if(songIndex > songs.length -1){
        songIndex=0;
    }
    loadSong(songs[songIndex]);
     playSong()

}


music.addEventListener("timeupdate",updateProgress);
function updateProgress(e){
    const {duration,currentTime}=e.srcElement;
    const progressPercent=(currentTime/duration)*100;
    progress.style.width=`${progressPercent}%`;
}


progressContainer.addEventListener("click",setProgress);
function setProgress(e){
    const width=this.clientWidth;
    const clickX=e.offsetX;
    const duration=music.duration;
    music.currentTime=(clickX/width)*duration;
}


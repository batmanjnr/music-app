const url = "https://musicapi-19wk.onrender.com/music/myAPI"
fetch(url)
    .then((songAlbum) => songAlbum.json())
    .then((songs) => {
        console.log(songs)
        songs.map((users) => {
            display.innerHTML += `<div style="border: 3px solid white; display: flex; flex-direction: column; align-items: center;border-radius: 3%; background-color:black; ">
  <img src="${users.songImage}" alt="" srcset="" style="width: 27vh; height: 25vh; object-fit: cover; border-radius: 2%; margin-top: 0;">
  <button onclick="playSong('${users.songUrl}', this, 'slider-${users.songTitle}')"
        style="margin-top: 10px; padding: 8px 15px; border: none; background: #ddc10ec2; color: white; border-radius: 5px; cursor: pointer;">
  ▶ Play
</button>

<input type="range" id="slider-${users.songTitle}" value="0" min="0" max="100" 
       style="width: 80%; margin-top: 10px; ">


  <p style="color:white;">${users.songTitle}</p>
  <p style="color:white;">${users.artistName}</p>
  <p style="color:white;">${users.releaseDate}</p>

             

          
          </div>`
        })
    })
let currentAudio = null;
let currentButton = null;
let currentSlider = null;

function playSong(url, btn, sliderId) {
  // If already playing something
  if (currentAudio && !currentAudio.paused) {
    currentAudio.pause();
    currentButton.textContent = "▶ Play";

    if (currentAudio.src === url) {
      currentAudio = null;
      currentButton = null;
      currentSlider = null;
      return;
    }
  }

  // Create new audio
  currentAudio = new Audio(url);
  currentAudio.play();

  currentButton = btn;
  currentSlider = document.getElementById(sliderId);
  btn.textContent = "⏸ Pause";

  // Update slider as song plays
  currentAudio.addEventListener("timeupdate", () => {
    if (currentSlider) {
      currentSlider.value = (currentAudio.currentTime / currentAudio.duration) * 100;
    }
  });

  // Allow seeking
  currentSlider.addEventListener("input", () => {
    if (currentAudio) {
      currentAudio.currentTime = (currentSlider.value / 100) * currentAudio.duration;
    }
  });

  // Reset when song ends
  currentAudio.onended = () => {
    btn.textContent = "▶ Play";
    currentSlider.value = 0;
    currentAudio = null;
    currentButton = null;
    currentSlider = null;
  };
}

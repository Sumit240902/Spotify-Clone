// console.log("Let's start writing JavaScript");

// async function getsongs() {
//     let songs = [];
//     try {
//         let response = await fetch("http://127.0.0.1:5500/songs/");
//         let htmlText = await response.text();
//         console.log(htmlText);

//         let div = document.createElement("div");
//         div.innerHTML = htmlText;

//         let links = div.getElementsByTagName("a");

//         for (let i = 0; i < links.length; i++) {
//             const element = links[i];
//             if (element.href.endsWith(".mp3")) {
//                 songs.push(element.href.split("/songs/")[1]);
//                 sessionStorage.setItem(`song${i}`, element.href);
//             }
//         }

//         console.log("Songs found:", songs);
//     } catch (error) {
//         console.error("Error fetching songs:", error);
//     }
//     return songs;
// }
// const playmusic = (track) => {
//     let audio = new Audio(track)
//     audio.play();
// }


// async function main() {
//     let currentSong;
//     // get the list of all songs from the server
//     let songs = await getsongs();
//     console.log(songs);
//     // show all the song in the playlist
//     let songUL = document.querySelector(".songlist").getElementsByTagName("ul")[0]
//     for (const song of songs) {
//         songUL.innerHTML = songUL.innerHTML + `<li><img src="music1.svg" alt="">
//                         <div class="songinfo">
//                             <div> ${song.replaceAll("%20"," ")}</div>
//                             <div>Sumit </div>
//                         </div>
//                            <img src="play_btn.svg" alt="">  


//        </li>`;

//     }
// // play the first song
//     // var audio = new Audio(songs[0]);
//     // audio.play();
//     // attach an event listener to each songs 
//     Array.from(document.querySelector(".songlist").getElementsByTagName("li")).forEach( e => {
//         e.addEventListener("click", element => {
//         console.log(e.querySelector(".songinfo").firstElementChild.innerText);
//         playmusic(e.querySelector(".songinfo").firstElementChild.innerText.trim());
//         })

// })
// }
// main();
console.log("Let's start writing JavaScript");

let currentAudio = null; // Global variable to track currently playing audio

async function getSongs() {
    let songs = [];
    try {
        let response = await fetch("http://127.0.0.1:5500/songs/");
        let htmlText = await response.text();

        let div = document.createElement("div");
        div.innerHTML = htmlText;

        let links = div.getElementsByTagName("a");

        for (let i = 0; i < links.length; i++) {
            const element = links[i];
            if (element.href.endsWith(".mp3")) {
                songs.push(element.href);
                sessionStorage.setItem(`song${i}`, element.href);
            }
        }

        console.log("Songs found:", songs);
    } catch (error) {
        console.error("Error fetching songs:", error);
    }
    return songs;
}

function playMusic(trackUrl) {
    // Stop previous song if playing
    if (currentAudio && !currentAudio.paused) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
    }

    // Play new song
    currentAudio = new Audio(trackUrl);
    currentAudio.play();

    let currentTime = new Date().toLocaleTimeString();
    console.log(`Playing song at ${currentTime}: ${trackUrl}`);
    console.log(currentAudio);
}

async function main() {
    let songs = await getSongs();
    let songUL = document.querySelector(".songlist ul");

    songs.forEach((songUrl, index) => {
        let songName = decodeURIComponent(songUrl.split("/").pop());
        let li = document.createElement("li");
        li.innerHTML = `
            <img src="music1.svg" alt="">
            <div class="songinfo">
                <div>${songName}</div>
                <div>Sumit</div>
            </div>
            <img src="play_btn.svg" alt="">
        `;
        li.addEventListener("click", () => {
            playMusic(songUrl);
            if (play) play.src = "pause.svg"; // Update play button icon
            document.querySelector(".songinfo").innerHTML = songName; // Update currently playing song name
            document.querySelector(".songtime").innerHTML = songtime; // Update currently playing song time 
        });
        songUL.appendChild(li);
        console.log(`Added song to playlist: ${songName}`);
    });


    // attach an event listener to play button,previous button and next button

    if (play) {
        play.addEventListener("click", () => {
            if (currentAudio) {
                if (currentAudio.paused) {
                    currentAudio.play();
                    play.src = "pause.svg";
                }
                else {
                    currentAudio.pause();
                    play.src = "play_button.svg";
                }
            }
        })
    }
}

main();
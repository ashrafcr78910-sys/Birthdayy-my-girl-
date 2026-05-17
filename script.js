const passwordInput = document.getElementById("passwordInput");
const passwordScreen = document.getElementById("passwordScreen");
const countdownScreen = document.getElementById("countdownScreen");
const countdownText = document.getElementById("countdownText");
const dateScreen = document.getElementById("dateScreen");
const dateText = document.getElementById("dateText");
const mainContent = document.getElementById("mainContent");

const bgMusic = document.getElementById("bgMusic");
const bgLaugh = document.getElementById("bgLaugh");
const voiceNote = document.getElementById("voiceNote");

bgMusic.volume = 0.1;
bgLaugh.volume = 0.04;
voiceNote.volume = 0.9;

function startSequence(){

    if(passwordInput.value !== "1952007"){
        alert("غلط 😭");
        return;
    }

    passwordScreen.style.display = "none";

    // العد التنازلي
    countdownScreen.style.display = "flex";

    let count = 3;

    const interval = setInterval(() => {

        count--;

        if(count > 0){
            countdownText.innerText = count;
        }

        if(count === 0){
            clearInterval(interval);

            countdownScreen.style.display = "none";

            showDate();
        }

    }, 1000);
}

function showDate(){

    dateScreen.style.display = "flex";

    const text = "19/5";
    let i = 0;

    const hearts = ["💖","💗","💘","💞"];

    const interval = setInterval(() => {

        if(i < text.length){
            dateText.innerHTML += text[i] + " " + hearts[Math.floor(Math.random()*hearts.length)];
            i++;
        } else {
            clearInterval(interval);

            setTimeout(() => {
                dateScreen.style.display = "none";
                showMain();
            }, 1500);
        }

    }, 500);
}

function showMain(){

    mainContent.style.display = "block";

    bgMusic.play();
    bgLaugh.play();
}

function playVoice(){

    bgMusic.volume = 0.03;
    bgLaugh.volume = 0.01;

    voiceNote.play();

    voiceNote.onended = () => {
        bgMusic.volume = 0.1;
        bgLaugh.volume = 0.04;
    };
}

/* changing text */
const texts = ["ضحكتك ✨","عيونك ❤️","وجودك 💕","أمانك 🥹"];
let index = 0;

setInterval(() => {
    index = (index + 1) % texts.length;
    document.getElementById("changingText").innerText = texts[index];
}, 2500);
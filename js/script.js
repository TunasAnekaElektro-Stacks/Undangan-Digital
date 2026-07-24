initWebsite();

function initWebsite(){

    setupMusic();

    setupCountdown();

}

function setupMusic(){

    const button=document.getElementById("openInvitation");

    const music=document.getElementById("bgMusic");

    if(!button||!music) return;

    button.addEventListener("click",()=>{

        music.play();

        document.body.style.overflow="auto";

        document.querySelector(".content").scrollIntoView({

            behavior:"smooth"

        });

    });

}

function setupCountdown(){
    const weddingDate = new Date("January 1, 2050 10:00:00").getTime();

    setInterval(function(){

    const now = new Date().getTime();

    const distance = weddingDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));

    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));

    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));

    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;

},1000);
}






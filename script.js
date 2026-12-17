const envelope=document.getElementById("envelope");
const openLetter=document.getElementById("openLetter");
const letterContent=document.getElementById("letterContent");
const surpriseBtn=document.getElementById("surpriseBtn");
const surpriseMessage=document.getElementById("surpriseMessage");

openLetter.addEventListener("click",()=>{
  envelope.classList.add("open");
  letterContent.classList.add("show");
  openLetter.textContent="Your little letter is open 💗";
  letterContent.scrollIntoView({behavior:"smooth",block:"center"});
  heartsBurst(12);
});

surpriseBtn.addEventListener("click",()=>{
  surpriseMessage.classList.add("show");
  surpriseBtn.textContent="Your wish is on its way! 💗";
  confettiBurst();
  heartsBurst(25);
});

function heartsBurst(amount){
  for(let i=0;i<amount;i++){
    const heart=document.createElement("span");
    heart.className="floating-heart";
    heart.textContent=["💗","💕","♡","✨","🌸"][Math.floor(Math.random()*5)];
    heart.style.left=Math.random()*100+"vw";
    heart.style.fontSize=(16+Math.random()*25)+"px";
    heart.style.animationDuration=(3+Math.random()*3)+"s";
    document.body.appendChild(heart);
    setTimeout(()=>heart.remove(),6500);
  }
}

function confettiBurst(){
  const colors=["#f5a9c5","#f8d58e","#c9a7db","#ffffff","#e78cae"];
  for(let i=0;i<110;i++){
    const piece=document.createElement("span");
    piece.style.position="fixed";
    piece.style.left=Math.random()*100+"vw";
    piece.style.top="-15px";
    piece.style.width="8px";
    piece.style.height="12px";
    piece.style.background=colors[Math.floor(Math.random()*colors.length)];
    piece.style.borderRadius="3px";
    piece.style.zIndex="999";
    piece.style.pointerEvents="none";
    document.body.appendChild(piece);
    const x=(Math.random()-.5)*400;
    const duration=2000+Math.random()*2000;
    piece.animate([
      {transform:"translate(0,0) rotate(0deg)",opacity:1},
      {transform:`translate(${x}px,100vh) rotate(720deg)`,opacity:0}
    ],{duration,easing:"ease-out"});
    setTimeout(()=>piece.remove(),duration);
  }
}

setInterval(()=>{if(Math.random()>.5)heartsBurst(1)},1800);

document.querySelectorAll(".photo-card").forEach(card=>{
  card.addEventListener("click",()=>{
    card.style.transform="scale(1.06) rotate(0deg)";
    setTimeout(()=>{card.style.transform=""},450);
  });
});

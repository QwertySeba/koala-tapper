document.addEventListener("DOMContentLoaded",()=>{
  Game.init();
  document.querySelectorAll(".tab").forEach(b=>b.onclick=()=>{
    document.querySelectorAll(".tab").forEach(x=>x.classList.toggle("active",x===b));
    document.querySelectorAll(".view").forEach(v=>v.classList.toggle("hidden",v.id!==b.dataset.tab));
  });
  document.querySelectorAll(".mode").forEach(b=>b.onclick=()=>{
    document.querySelectorAll(".mode").forEach(x=>x.classList.toggle("selected",x===b));Game.mode=b.dataset.mode;
  });
  document.getElementById("startFight").onclick=()=>{AudioFX.play(520);Game.start();};
  document.getElementById("skipLoot").onclick=()=>Game.closeLoot();
  document.getElementById("closeFight").onclick=()=>{document.getElementById("fightPanel").classList.add("hidden");};
  document.getElementById("speedBtn").onclick=e=>{Game.speed=Game.speed===2?1:2;e.target.textContent=`Скорость ×${Game.speed}`;};
  document.getElementById("resetGame").onclick=()=>{if(confirm("Удалить весь локальный прогресс?")){localStorage.removeItem(Game.key);location.reload();}};
});

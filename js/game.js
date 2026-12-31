window.Game = {
  key:"koalaTapperMvp01",
  fresh(){return {coins:100,level:1,xp:0,energy:10,lastEnergy:Date.now(),rating:1000,battles:0,wins:0,losses:0,
    inventory:[],equipped:{weapon:null,armor:null,helmet:null,charm:null}};},
  load(){try{return {...this.fresh(),...JSON.parse(localStorage.getItem(this.key)||"{}")};}catch(e){return this.fresh();}},
  save(){localStorage.setItem(this.key,JSON.stringify(this.state));},
  init(){this.state=this.load();this.mode="casual";this.render();this.energyTimer=setInterval(()=>this.regen(),30000);},
  regen(){const s=this.state;const ticks=Math.floor((Date.now()-s.lastEnergy)/1800000);if(ticks>0&&s.energy<10){s.energy=Math.min(10,s.energy+ticks);s.lastEnergy+=ticks*1800000;this.save();this.render();}},
  start(){if(this.state.energy<=0){alert("Энергия закончилась. Один заряд восстанавливается каждые 30 минут.");return;}
    this.state.energy--;this.save();this.render();document.getElementById("fightPanel").classList.remove("hidden");
    document.getElementById("lootPanel").classList.add("hidden");document.getElementById("battleLog").innerHTML="";
    document.getElementById("startFight").disabled=true;
    this.stopFight=Combat.run(this.state,this.mode,u=>this.updateFight(u),r=>this.finish(r),()=>this.speed||1);
  },
  updateFight(u){document.getElementById("playerHpBar").style.width=(u.php/u.pHp*100)+"%";document.getElementById("enemyHpBar").style.width=(u.ehp/u.eHp*100)+"%";
    document.getElementById("playerHpText").textContent=`${u.php} / ${u.pHp}`;document.getElementById("enemyHpText").textContent=`${u.ehp} / ${u.eHp}`;
    document.getElementById("battleLog").innerHTML=u.log.map(x=>`<div>${x}</div>`).join("");},
  finish(r){this.lastResult=r;const reward=Rewards.grant(this.state,r.won,r.mode);this.save();this.render();
    document.getElementById("battleLog").insertAdjacentHTML("afterbegin",`<div><b>${r.won?"ПОБЕДА!":"ПОРАЖЕНИЕ"}</b> · +${reward.coins} монет · +${reward.xp} XP</div>`);
    document.getElementById("startFight").disabled=false;
    const choices=Equipment.rollThree();document.getElementById("lootChoices").innerHTML=choices.map((it,i)=>`<div class="loot-card"><div class="item-icon">${it.icon}</div><b>${it.name}</b><small>${Equipment.labels[it.slot]}<br>${Equipment.describe(it)}</small><button class="secondary" data-loot="${i}">Забрать</button></div>`).join("");
    this.pendingLoot=choices;document.getElementById("lootPanel").classList.remove("hidden");
    document.getElementById("lootChoices").querySelectorAll("button").forEach(b=>b.onclick=()=>{this.state.inventory.push(this.pendingLoot[+b.dataset.loot]);this.save();this.render();this.closeLoot();});
  },
  closeLoot(){document.getElementById("lootPanel").classList.add("hidden");},
  render(){const s=this.state,p=Player.stats(s);document.getElementById("coins").textContent=s.coins;document.getElementById("level").textContent=s.level;document.getElementById("xp").textContent=s.xp;
    document.getElementById("hpStat").textContent=p.hp;document.getElementById("atkStat").textContent=p.atk;document.getElementById("defStat").textContent=p.def;document.getElementById("energy").textContent=`⚡ ${s.energy}/10`;
    document.getElementById("bagCount").textContent=`${s.inventory.length} предметов`;
    document.getElementById("equipped").innerHTML=Equipment.slots.map(slot=>{const it=s.equipped[slot];return `<div class="equip-slot"><small>${Equipment.labels[slot]}</small><b>${it?it.icon+" "+it.name:"Пусто"}</b><small>${it?Equipment.describe(it):"Предмет не экипирован"}</small></div>`}).join("");
    document.getElementById("inventory").innerHTML=s.inventory.length?s.inventory.map(it=>`<div class="inventory-item"><div class="item-icon">${it.icon}</div><div class="item-info"><b>${it.name}</b><small>${Equipment.labels[it.slot]} · ${Equipment.describe(it)}</small></div><button class="secondary" data-equip="${it.id}">Надеть</button></div>`).join(""):"<p class='muted'>Пока пусто. Побеждай в боях, чтобы находить экипировку.</p>";
    document.querySelectorAll("[data-equip]").forEach(b=>b.onclick=()=>{Inventory.equip(s,b.dataset.equip);this.save();this.render();});
    document.getElementById("profileStats").innerHTML=[["Рейтинг",s.rating],["Сражений",s.battles],["Побед",s.wins],["Поражений",s.losses],["Критический шанс",p.crit+"%"],["Уклонение",p.dodge+"%"],["Вампиризм",p.lifesteal+"%"],["Отражение",p.reflect+"%"]].map(([a,b])=>`<div class="stat-row"><span>${a}</span><br><b>${b}</b></div>`).join("");
  }
};

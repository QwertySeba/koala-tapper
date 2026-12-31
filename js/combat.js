window.Combat = {
  run(state,mode,onUpdate,onFinish,getSpeed=()=>1){
    const p=Player.stats(state);
    const enemy={name:mode==="pve"?"Лесной тролль":mode==="ranked"?"Боец арены":"Бродяга",
      maxHp:mode==="pve"?145:110+(state.level-1)*7,hp:0,
      atk:mode==="pve"?15:14+(state.level-1)*2,def:mode==="pve"?7:5,crit:7,dodge:3,lifesteal:0,reflect:0};
    enemy.hp=enemy.maxHp;
    let php=p.hp, round=0, log=[];
    const say=t=>{log.unshift(t);log=log.slice(0,30);onUpdate({php,pHp:p.hp,ehp:enemy.hp,eHp:enemy.maxHp,log});};
    const hit=(attacker,defender,defenderIsPlayer)=>{
      if(Math.random()*100<(defender.dodge||0)){say(defenderIsPlayer?"Ты уклонился!":"Противник уклонился!");return 0;}
      let damage=Math.max(1,attacker.atk-Math.floor((defender.def||0)*.55));
      const critical=Math.random()*100<(attacker.crit||0);
      if(critical)damage=Math.round(damage*1.7);
      if(defenderIsPlayer)php=Math.max(0,php-damage);else enemy.hp=Math.max(0,enemy.hp-damage);
      say(`${defenderIsPlayer?"Противник":"Ты"} наносит ${damage}${critical?" критического":""} урона.`);
      if((attacker.lifesteal||0)>0){const heal=Math.round(damage*attacker.lifesteal/100);if(defenderIsPlayer)enemy.hp=Math.min(enemy.maxHp,enemy.hp+heal);else php=Math.min(p.hp,php+heal);if(heal)say(`Вампиризм: восстановлено ${heal} HP.`);}
      if((defender.reflect||0)>0){const reflected=Math.round(damage*defender.reflect/100);if(defenderIsPlayer)enemy.hp=Math.max(0,enemy.hp-reflected);else php=Math.max(0,php-reflected);if(reflected)say(`Отражение: ${reflected} урона обратно.`);}
      return damage;
    };
    say("Сражение началось!");
    let timer=null;
    const tick=()=>{
      round++;
      if(round%2===1)hit(p,enemy,false);else hit(enemy,p,true);
      if(php<=0||enemy.hp<=0||round>=40){
        clearInterval(timer);
        const won=enemy.hp<=0||(php>0&&enemy.hp<php);
        onFinish({won,mode,rounds:round,playerHp:php,enemyHp:enemy.hp});
      } else { timer=setTimeout(tick,850/getSpeed()); }
    };
    timer=setTimeout(tick,850/getSpeed());
    return ()=>clearTimeout(timer);
  }
};

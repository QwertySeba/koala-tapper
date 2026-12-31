window.Equipment = {
  slots:["weapon","armor","helmet","charm"],
  labels:{weapon:"Оружие",armor:"Броня",helmet:"Шлем",charm:"Аксессуар"},
  pool:[
    {name:"Ржавый клинок",slot:"weapon",icon:"🗡️",stats:{atk:4}},
    {name:"Топор следопыта",slot:"weapon",icon:"🪓",stats:{atk:7,crit:2}},
    {name:"Кожаная броня",slot:"armor",icon:"🥋",stats:{hp:18,def:3}},
    {name:"Стальной нагрудник",slot:"armor",icon:"🦺",stats:{hp:28,def:6}},
    {name:"Шлем дозорного",slot:"helmet",icon:"🪖",stats:{hp:12,def:4,dodge:1}},
    {name:"Маска ловкача",slot:"helmet",icon:"🎭",stats:{dodge:5,crit:2}},
    {name:"Клык вампира",slot:"charm",icon:"🦷",stats:{lifesteal:5,atk:2}},
    {name:"Зеркальный талисман",slot:"charm",icon:"🔮",stats:{reflect:6,hp:8}}
  ],
  rollThree() {
    return Array.from({length:3},()=> {
      const base=this.pool[Math.floor(Math.random()*this.pool.length)];
      const quality=Math.random()<.25?2:1;
      return {...base,id:crypto.randomUUID?crypto.randomUUID():String(Date.now()+Math.random()),quality,
        name:quality===2?"Улучшенный "+base.name:base.name,
        stats:Object.fromEntries(Object.entries(base.stats).map(([k,v])=>[k,v*quality]))};
    });
  },
  describe(item){return Object.entries(item.stats).map(([k,v])=>`${({hp:"HP",atk:"Атака",def:"Защита",crit:"Крит",dodge:"Уклонение",lifesteal:"Вампиризм",reflect:"Отражение"})[k]} +${v}`).join(" · ");}
};

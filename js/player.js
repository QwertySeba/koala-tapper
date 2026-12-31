window.Player = {
  base: { hp:120, atk:18, def:8, crit:8, dodge:5, lifesteal:0, reflect:0 },
  stats(state) {
    const total = {...this.base};
    for (const item of Object.values(state.equipped)) if(item) {
      for (const [k,v] of Object.entries(item.stats)) total[k]=(total[k]||0)+v;
    }
    total.hp += (state.level-1)*8;
    total.atk += (state.level-1)*2;
    return total;
  }
};

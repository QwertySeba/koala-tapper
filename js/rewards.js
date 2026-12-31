window.Rewards = {
  grant(state,won,mode){
    const coins=won?(mode==="ranked"?35:25):8;
    const xp=won?30:12;
    state.coins+=coins; state.xp+=xp; state.battles++;
    if(won)state.wins++; else state.losses++;
    if(mode==="ranked")state.rating=Math.max(0,state.rating+(won?18:-10));
    if(state.xp>=state.level*100){state.xp-=state.level*100;state.level++;}
    return {coins,xp};
  }
};

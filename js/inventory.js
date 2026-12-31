window.Inventory = {
  equip(state,id){
    const item=state.inventory.find(x=>x.id===id); if(!item)return;
    const old=state.equipped[item.slot];
    if(old) state.inventory.push(old);
    state.equipped[item.slot]=item;
    state.inventory=state.inventory.filter(x=>x.id!==id);
  }
};

window.AudioFX = {ctx:null,play(freq=440,duration=.08){
  try{this.ctx=this.ctx||new (window.AudioContext||window.webkitAudioContext)();
    const o=this.ctx.createOscillator(),g=this.ctx.createGain();o.frequency.value=freq;o.type="triangle";
    g.gain.setValueAtTime(.08,this.ctx.currentTime);g.gain.exponentialRampToValueAtTime(.001,this.ctx.currentTime+duration);
    o.connect(g);g.connect(this.ctx.destination);o.start();o.stop(this.ctx.currentTime+duration);
  }catch(e){}
}};

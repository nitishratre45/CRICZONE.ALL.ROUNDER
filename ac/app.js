(() => {
 const cfg=window.CRICZONE_CONFIG||{}, video=document.getElementById('liveVideo'), placeholder=document.getElementById('streamPlaceholder'), state=document.getElementById('liveState'), label=document.getElementById('liveLabel'), errorBox=document.getElementById('playerError'), retry=document.getElementById('retryButton'), sound=document.getElementById('soundButton'), telegram=document.getElementById('telegramLink');
 let hls=null,timer=null,isPlaying=false;
 const validUrl=v=>/^https:\/\//i.test(v||'')&&!/YOUR-STREAM-DOMAIN/i.test(v);
 telegram.href=cfg.telegramUrl||'https://t.me/';
 telegram.addEventListener('click',e=>{if(!cfg.telegramUrl||cfg.telegramUrl==='https://t.me/'){e.preventDefault();alert('Add your Telegram invite URL in config.js');}});
 function status(live,text){state.classList.toggle('is-live',live);label.textContent=text;placeholder.hidden=live;errorBox.hidden=true;isPlaying=live;}
 function cleanup(){if(hls){hls.destroy();hls=null;}video.pause();video.removeAttribute('src');video.load();}
 function schedule(){clearTimeout(timer);timer=setTimeout(connect,Math.max(3000,Number(cfg.retryIntervalMs)||10000));}
 function connect(){
  cleanup();
  if(!validUrl(cfg.hlsUrl)){status(false,'SET HLS URL IN CONFIG');errorBox.hidden=false;errorBox.textContent='Set hlsUrl in config.js after deploying your streaming server.';schedule();return;}
  status(false,'CONNECTING');
  if(window.Hls&&Hls.isSupported()){
   hls=new Hls({enableWorker:true,lowLatencyMode:true,liveSyncDurationCount:3,manifestLoadingTimeOut:10000,manifestLoadingMaxRetry:2});
   hls.loadSource(cfg.hlsUrl);hls.attachMedia(video);hls.on(Hls.Events.MANIFEST_PARSED,()=>video.play().catch(()=>{}));
   hls.on(Hls.Events.ERROR,(_e,d)=>{if(d.fatal){status(false,'STREAM OFFLINE');schedule();}});
  }else if(video.canPlayType('application/vnd.apple.mpegurl')){
   video.src=cfg.hlsUrl;video.addEventListener('loadedmetadata',()=>video.play().catch(()=>{}),{once:true});video.addEventListener('error',()=>{status(false,'STREAM OFFLINE');schedule();},{once:true});
  }else{status(false,'UNSUPPORTED BROWSER');errorBox.hidden=false;errorBox.textContent='This browser cannot play HLS. Try an updated Chrome, Edge or Safari.';}
 }
 video.addEventListener('playing',()=>status(true,'LIVE NOW'));video.addEventListener('waiting',()=>{if(isPlaying)label.textContent='BUFFERING';});video.addEventListener('ended',()=>{status(false,'RECONNECTING');schedule();});
 retry.addEventListener('click',connect);sound.addEventListener('click',()=>{video.muted=!video.muted;sound.textContent=video.muted?'UNMUTE AUDIO':'MUTE AUDIO';if(!video.muted)video.play().catch(()=>{});});
 connect();
})();
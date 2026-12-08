// The bar reports actual model transfer progress. 100% is reserved for the first rendered frame.
export function createLoader(doc=document){
 const el=doc.querySelector('#vehicle-loader'),bar=doc.querySelector('#load-track'),wheel=doc.querySelector('#load-wheel'),num=doc.querySelector('#load-percent'),label=doc.querySelector('#load-label');
 let value=0,finished=false,timer;
 function set(n,text){if(finished)return;value=Math.max(value,Math.min(99,Math.round(n)));bar.style.setProperty('--loaded',value+'%');bar.setAttribute('aria-valuenow',String(value));num.textContent=value+'%';if(text)label.textContent=text;}
 function close(){if(finished)return;finished=true;clearTimeout(timer);el.hidden=true;doc.documentElement.classList.remove('vehicle-loading');}
 doc.documentElement.classList.add('vehicle-loading');
 timer=setTimeout(()=>{close();const status=doc.querySelector('#render-status');if(status){status.hidden=false;status.textContent='Vehicle loading has taken longer than expected. Reload to retry.';}},90000);
 return {set,transfer(e){if(e.lengthComputable&&e.total>0)set(5+88*Math.min(1,e.loaded/e.total),'Loading vehicle');else label.textContent='Loading vehicle';},ready(){if(finished)return;value=100;bar.style.setProperty('--loaded','100%');bar.setAttribute('aria-valuenow','100');num.textContent='100%';label.textContent='Ready';setTimeout(close,450);},fail(){close();},get value(){return value;}};
}

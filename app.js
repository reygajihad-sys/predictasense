// PredictaSense dashboard
// Isi API_URL dengan alamat endpoint HTTPS yang mengembalikan JSON sensor.
// Format JSON yang diharapkan: {"temperature":42.5,"vibration":0.32}
// Kosongkan API_URL untuk menggunakan data simulasi.
const API_URL = "";
const labels=[], tempData=[], vibData=[], records=[];let total=0,paused=false;
const $=id=>document.getElementById(id);
const common={responsive:true,maintainAspectRatio:false,animation:false,plugins:{legend:{display:false}},scales:{x:{ticks:{color:'#8193ad',maxTicksLimit:6},grid:{color:'rgba(129,147,173,.08)' }},y:{ticks:{color:'#8193ad'},grid:{color:'rgba(129,147,173,.12)'}}}};
function makeChart(id,label,data,color,min=0){return new Chart($(id),{type:'line',data:{labels,datasets:[{label,data,borderColor:color,backgroundColor:color+'20',fill:true,tension:.35,pointRadius:0,borderWidth:2}]},options:{...common,scales:{...common.scales,y:{...common.scales.y,min}}}})}
const tempChart=makeChart('tempChart','Suhu',tempData,'#45d6d0',0),vibChart=makeChart('vibChart','Getaran',vibData,'#68a7ff',0);
function statusOf(t,v){if(t>=70||v>=1.2)return'danger';if(t>=60||v>=.8)return'warning';return'normal'}
function addReading(t,v){total++;const now=new Date(),time=now.toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit',second:'2-digit'}),s=statusOf(t,v);labels.push(time);tempData.push(t);vibData.push(v);if(labels.length>12){labels.shift();tempData.shift();vibData.shift()}tempChart.update();vibChart.update();
 $('temp').textContent=t.toFixed(1);$('vib').textContent=v.toFixed(2);$('count').textContent=String(total).padStart(3,'0');$('lastUpdate').textContent=now.toLocaleString('id-ID');
 const status=$('status');status.className='status '+(s==='normal'?'':s);$('statusText').textContent=s==='normal'?'OPERASI NORMAL':s==='warning'?'PERLU DIPERIKSA':'BAHAYA TERDETEKSI';$('machineText').textContent=s==='normal'?'Normal':s==='warning'?'Peringatan':'Bahaya';$('tempNote').textContent=t>=60?'Suhu melewati batas contoh': 'Dalam batas normal';$('vibNote').textContent=v>=.8?'Getaran melebihi baseline contoh':'Mengikuti baseline simulasi';
 records.unshift({time,t,v,s});if(records.length>10)records.pop();$('history').innerHTML=records.map(r=>`<tr><td>${r.time}</td><td>${r.t.toFixed(1)} °C</td><td>${r.v.toFixed(2)} g</td><td><span class="tag ${r.s==='normal'?'':r.s}">${r.s==='normal'?'Normal':r.s==='warning'?'Warning':'Bahaya'}</span></td></tr>`).join('');}
async function update(){if(paused)return;try{if(API_URL){const res=await fetch(API_URL,{cache:'no-store'});if(!res.ok)throw new Error('HTTP '+res.status);const d=await res.json();if(typeof d.temperature!=='number'||typeof d.vibration!=='number')throw new Error('Format JSON tidak sesuai');$('connection').textContent='TERHUBUNG KE API';$('mode').textContent='LIVE';addReading(d.temperature,d.vibration);}else{const t=39+Math.random()*13+(Math.random()>.93?18:0),v=.18+Math.random()*.42+(Math.random()>.94?.55:0);addReading(t,v);}}catch(e){$('connection').textContent='API TIDAK TERHUBUNG';$('mode').textContent='CEK API';console.warn(e)}}
$('toggle').addEventListener('click',()=>{paused=!paused;$('toggle').textContent=paused?'Lanjutkan simulasi':'Jeda simulasi'});
update();setInterval(update,4000);

// This feature is a child of the same dashboard as the existing facility model.
// No code, guest identity, local draft, or private founder data belongs in a link.
(() => {
'use strict';
const dashboard=document.getElementById('investorDashboard');
const root=document.getElementById('camdenRoom');
if(!root || !dashboard) return;
const observer=new MutationObserver(mount);
observer.observe(dashboard,{attributes:true,attributeFilter:['hidden']});
mount();
function mount(){
 if(dashboard.hidden)return;
 observer.disconnect();
 try{
  if(!window.CamdenPitch || window.CamdenPitch.pics.length!==46)throw new Error('Missing edition');
  initialize();
  root.dataset.ready='true';
 }catch(error){
  root.querySelector('#camdenApp').hidden=true;
  const fallback=root.querySelector('#roomIntro');
  fallback.hidden=false;
  fallback.querySelector('p:last-child').innerHTML='The pitch could not load. Reload the page or <a href="#investmentPlan">continue to Charlotte facility research</a>.';
  console.warn('Camden pitch unavailable', error.name);
 }
}
function initialize(){


const $=id=>root.querySelector('#'+id),qa=s=>Array.from(root.querySelectorAll(s)),D=window.CamdenPitch;
const cash=(x,d=0)=>(x<-.00001?'−':'')+'$'+Math.abs(x).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d}),pct=x=>(x*100).toFixed(2)+'%',num=k=>+$(k).value,
esc=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'),
put=(id,html)=>$(id).innerHTML=html,pair=(name,n)=>'<div class="pair"><span>'+name+'</span><b>'+n+'</b></div>',link=(url,txt)=>'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(txt)+' ↗</a>',
score=(title,value,detail='',neg=false)=>'<div class="score"><small>'+title+'</small><div class="num '+(neg?'negative':'')+'">'+value+'</div><div class="note">'+detail+'</div></div>',
warn=txt=>'<div class="warning spaced">'+txt+'</div>';
let current='story',slide=1,selection=0,mode='all',m=null,pins=[],mapStarted=false,caseReport='',fitGroup='';
function goto(id, scroll=true){
 current=id;qa('.ccbody>section').forEach(z=>z.hidden=z.id!==id);
 qa('nav button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.go===id));
 if(id==='maproom'){
  if(!mapStarted)startMap();
  if(m)m.invalidateSize();
  if(fitGroup)fitTo(fitGroup);else focusSite(selection);
 }
 if(scroll)root.scrollIntoView({block:'start'});
 resetLink()
}
const chapters=[[1,'How it began'],[4,'The opportunity'],[7,'Charlotte Polo'],[10,'The experience'],[15,'Property'],[19,'The invitation'],[22,'Operating details'],[37,'Costs and investments']];
const seq=()=>mode==='short'?[1,2,3,6,9,13,14,16,21]:Array.from({length:mode==='core'?21:46},(_,i)=>i+1);
function updateDeck(){
 let ids=seq(),idx=ids.indexOf(slide),pic=$('slideImg'),d=D.txt[slide];
 pic.onerror=()=>{pic.hidden=true;$('slideBackup').hidden=false;};
 pic.onload=()=>{pic.hidden=false;$('slideBackup').hidden=true;};
 pic.alt='Slide '+slide+' • '+d[0];
 put('slideBackup',d.map((p,i)=>i?'<p>'+esc(p)+'</p>':'<h2>'+esc(p)+'</h2>').join(''));
 pic.src=D.pics[slide-1];
 put('selSlide',ids.map(n=>'<option value="'+n+'">'+n+'  ·  '+esc(n===1?'From Charlotte to Camden':D.txt[n][0])+'</option>').join(''));
 $('selSlide').value=slide;
 qa('[data-step]').forEach(el=>el.disabled=idx+(+el.dataset.step)<0||idx+(+el.dataset.step)>=ids.length);
 $('readout').textContent='Slide '+slide+' of 46   ·   '+(mode==='all'?'Main pitch 1–21  /  Appendix 22–46':(idx+1)+' of '+ids.length+' selected')+'   ·   December 2026';
 put('transcript',d.map(p=>'<p>'+esc(p)+'</p>').join(''));
 let menu=mode==='short'?ids.map(n=>[n,n===1?'Opening':n===2?'The regular':n===3?'History':n===6?'The model':n===9?'Retention':n===13?'Weekend':n===14?'Season':n===16?'Lake house':'The invitation']):chapters.filter(c=>ids.includes(c[0]));
 put('chapters',menu.map(([n,t],i)=>'<button class="chapter" data-slide="'+n+'" aria-pressed="'+(slide>=n&&(!menu[i+1]||slide<menu[i+1][0]))+'">'+t+'<span>'+String(n).padStart(2,'0')+'</span></button>').join(''));
 let action=['What if Charlotte fills two lake houses for the weekend?','Test the weekend','weekend'];
 if([2,3].includes(slide))action=['Which details can we trace to the historical record?','Open historical sources','history'];
 if([8,11,14,28,29,31,33,37,38,39].includes(slide))action=['How much does one client host change the season?','Compare sales routes','season'];
 if([15,17,18,40,41,42,43,44,45].includes(slide))action=['Which building deserves a call, and what might rule it out?','Open property map','maproom'];
 if([16,34].includes(slide))action=['Does the house work with zero new polo nights?','Test the property','weekend'];
 if([20,21,22,24,25,26,27,36,46].includes(slide))action=['What still needs a quote, approval or source?','See the research','research'];
 $('prompt').textContent=action[0];$('jumpTo').textContent=action[1]+' →';
 $('jumpTo').onclick=()=>{if(action[2]==='history')research('History');else if(action[2]==='research')research('All');else{if(slide===44){selection=3;fitGroup='';if(m)focusSite(3)}goto(action[2])}}
}
function jump(n){if(!seq().includes(n))mode=$('playlist').value='all';slide=n;updateDeck();if(current!=='story')goto('story')}
function step(n){let ids=seq(),dest=ids[ids.indexOf(slide)+n];if(dest)jump(dest)}
$('selSlide').onchange=e=>jump(+e.target.value);
$('playlist').onchange=e=>{mode=e.target.value;jump(seq().includes(slide)?slide:1)};
root.addEventListener('click',e=>{let b=e.target.closest('button');if(!b)return;let data=b.dataset;
 if(data.go)goto(data.go);if(data.slide)jump(+data.slide);if(data.step)step(+data.step);
 if(data.preset!==undefined)preset(+data.preset);if(data.pin!==undefined){focusSite(+data.pin);if(window.innerWidth<701)$('map').scrollIntoView({block:'start'})}
 if(data.print!==undefined){
  update();put('paper',caseReport);document.body.classList.add('print-camden');
  window.print();
 }
});
$('stage').addEventListener('click',e=>{if((document.fullscreenElement||$('stage').classList.contains('expanded'))&&e.target===$('slideImg'))step(1)});
document.addEventListener('keydown',e=>{if(current!=='story'||/SELECT|INPUT|TEXTAREA/.test(e.target.tagName)||e.altKey||e.metaKey||e.ctrlKey)return;
 if(!root.contains(e.target)&&!(e.target===document.body&&root.getBoundingClientRect().bottom>120))return;
 if(e.key==='Escape'&&$('stage').classList.contains('expanded'))exitStage();if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});
function exitStage(){
 if(document.fullscreenElement)document.exitFullscreen();
 $('stage').classList.remove('expanded');
 $('showFull').focus();
}
$('showFull').onclick=async()=>{
 try{await $('stage').requestFullscreen()}
 catch{ $('stage').classList.add('expanded');$('exitFull').focus() }
};
$('exitFull').onclick=exitStage;
window.addEventListener('afterprint',()=>document.body.classList.remove('print-camden'));
const sliders={};
function range(place,k,label,lo,hi,step,value,fmt=String){
 sliders[k]=fmt;$(place).insertAdjacentHTML('beforeend','<div id="row_'+k+'"><label class="field" for="'+k+'"><span>'+label+'</span><b id="out_'+k+'"></b></label><input type="range" id="'+k+'" min="'+lo+'" max="'+hi+'" step="'+step+'" value="'+value+'"></div>')
}
range('social','inv','Pairs invited',10,100,5,40);
range('social','take','Booking rate',0,50,1,15,n=>n+'%');
range('social','capacity','Rider slots available',0,8,1,6);
range('fees','fee','Host fee per person',0,100,5,0,cash);
range('property','basis','All-in cost',150000,900000,5000,450000,cash);
range('property','adr','Annual average nightly rate',125,550,5,300,cash);
range('property','base','Annual nights without polo',60,300,1,150);
range('property','empty','Otherwise vacant nights',0,2,1,2);
range('pricing','contract','Group contract',18000,30000,250,24500,cash);
range('pricing','premium','Increase per ticket',0,200,5,0,cash);
range('visit','assign','Assignments per player date',0,16,1,12);
range('visit','hour','Founder time per hour',0,100,5,35,cash);
function preset(n){
 $('inv').value=40;$('take').value=15;$('capacity').value=n===3?5:6;
 $('stay').value='lake';$('credit').checked=n===1;$('fee').value=n===2?45:0;
 update()
}
let pinned=null,latest=null;
qa('[data-freeze]').forEach(b=>b.onclick=()=>{pinned={...latest};update()});
qa('[data-thaw]').forEach(b=>b.onclick=()=>{pinned=null;update()});
function compare(){
 qa('[data-freeze]').forEach(b=>b.textContent=pinned?'Replace pinned case':'Pin these numbers for comparison');
 qa('[data-thaw]').forEach(b=>b.hidden=!pinned);
 let rows=pinned?Object.keys(latest).map(k=>'<tr><td>'+k+'</td><td>'+esc(pinned[k])+'</td><td>'+esc(latest[k])+'</td></tr>').join(''):'';
 qa('.comparison').forEach(div=>div.innerHTML=rows?'<table><thead><tr><th>Illustrative</th><th>Pinned</th><th>Current</th></tr></thead><tbody>'+rows+'</tbody></table>':'')
}
function update(){
 for(let k in sliders){let v=sliders[k](num(k));$('out_'+k).textContent=v;$(k).setAttribute('aria-valuetext',v)}
 const wanted=Math.floor(num('inv')*num('take')/100),served=Math.min(6,wanted,num('capacity')),full=served===6,missing=6-served,
 type=$('stay').value,lake=type==='lake',sleep=type!=='day',credit=lake&&$('credit').checked?300:0,
 fee=num('fee'),labor=num('hour'),hours=sleep?18:12,host=1770+fee*12,all=host+1350+(sleep?3240:0),
 cashOut=all-credit,profit=host*.97-1480*1.05-hours*labor-credit,wait=Math.max(0,wanted-served);
 $('creditRow').hidden=!lake;$('row_empty').hidden=!lake;
 let idx=type==='lake'&&num('inv')===40&&num('take')===15?num('capacity')===6?(fee===45&&!credit?2:!fee?credit?1:0:-1):num('capacity')===5&&!fee&&!credit?3:-1:-1;
 qa('[data-preset]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.preset===idx));
 put('response',score('Pairs that fit',served+' of 6',wanted+' interested · '+wait+' waiting')+
 (!full?warn((wanted<6?'Need '+(6-wanted)+' more interested '+(6-wanted===1?'pair. ':'pairs. '):'')+(num('capacity')<6?'Need '+(6-num('capacity'))+' more riding '+(6-num('capacity')===1?'slot.':'slots.'):'')+' Reprice before committing.'):''));
 let lodging=!full?'No group stay assumed':lake?'4 house-nights across two homes':sleep?'12 hotel room-nights':'No overnight stay';
 put('economics',score('Guest price per pair',full?cash(cashOut/6):'On hold',lodging)+
 (full?pair('Total paid by guests',cash(cashOut))+pair('Charlotte sales',cash(host))+pair('After founder time',cash(profit,2)):warn('The full-group price cannot be applied to a smaller booking.')));
 let nights=num('base'),basis=num('basis'),rate=num('adr')*.7,noi=nights*rate-18000,increment=lake&&full?num('empty'):0,
 total=increment*rate+noi,target=Math.ceil((basis*.07+18000)/rate-1e-8),gap=Math.max(0,target-nights-increment);
 put('yields',score('Yield before debt · no polo',pct(noi/basis),cash(noi,2)+' annual cash after reserves',noi<0)+pair('Extra nights at this house',increment)+pair('With this one date',pct(total/basis))+pair('Nights needed for 7%',target)+
 '<div class="supp">'+(gap?gap+' more nights needed after the trip.':'Illustrative 7% threshold met.')+(target>365?' More than one year of nights would be required.':'')+'</div>');
 $('costsubtitle').textContent=full?'All sellers for twelve people, before any credit':'The group is below six pairs.';
 put('split',!full?warn('No sales projected until the capacity and pricing are resolved.'):pair('Charlotte hosting',cash(host))+pair('Polo operator',cash(1350))+(sleep?pair(lake?'House operators':'Hotel',cash(2100))+pair('Dinner',cash(900))+pair('Provisions',cash(240)):'')+pair('Combined seller receipts',cash(all))+(credit?pair('Funded by Charlotte',cash(credit)):'')+pair('Paid by guests',cash(cashOut)));
 put('bridge',!full?warn('The current budget requires six riders and six companions.'):pair('Charlotte sales',cash(host))+pair('Direct cost',cash(-1480))+pair('5% cost reserve',cash(-74))+pair('3% processing',cash(-.03*host,2))+pair('Time · '+hours+' hours',cash(-hours*labor))+(credit?pair('Stay credit',cash(-credit)):'')+pair('Contribution',cash(profit,2)));
 let corp=$('buyer').value==='private',sponsor=$('sponsor').checked?1750:0,receipt=corp?num('contract'):18300+20*num('premium'),
 match=receipt*.97-15740*1.05-32*labor,vis=2*(308.4-12*labor),other=162.9-12*labor,valid=full&&num('assign')>=12,season=match+other+vis+profit-3000+sponsor,
 needed=Math.ceil((3000+15740*1.05+32*labor-other-vis-profit-sponsor)/.97-1e-7);
 $('row_contract').hidden=!corp;$('row_premium').hidden=corp;
 put('match',score('Match sales',cash(receipt),corp?'One client group of 20':'8 × '+cash(795+num('premium'))+' and 12 × '+cash(995+num('premium')))+pair('After match costs and time',cash(match,2)));
 put('check',pair('Discover group',served+' / 6 pairs')+pair('Visiting players per day',Math.min(6,Math.floor(num('assign')/2))+' / 6')+(valid?'<p class="note spaced">Assumes all remaining places sell. No supplier is committed.</p>':warn('Pause the full-season forecast. '+(!full?'Reprice the Discover group. ':'')+(num('assign')<12?'Confirm more riding assignments or reduce Visiting capacity.':''))));
 put('seasonout',!valid?warn('Season estimate on hold. Review the group and supply limits.'):score('Five-date result',cash(season,2),(80+(sleep?6:0))+' combined founder hours · before tax',season<0)+pair('Match day',cash(match,2))+pair(sleep?'Overnight Discover':'Selected Discover',cash(profit,2))+pair('Second Discover',cash(other,2))+pair('Two Visiting dates',cash(vis,2))+pair('Sponsor net',cash(sponsor))+pair('Shared setup',cash(-3000))+pair('Match sales to break even¹',cash(needed))+'<p class="tiny spaced">¹ Whole dollars with other inputs held fixed. No property returns included.</p>');
 latest={'Trip':lake?'Lake houses':sleep?'Hotel':'Day trip','Pairs that fit':served+' / 6','Pair price':full?cash(cashOut/6):'On hold','Date after time':full?cash(profit,2):'On hold','Match sales':cash(receipt),'Season result':valid?cash(season,2):'On hold','House alone':pct(noi/basis),'House with trip':pct(total/basis)};
 compare();
 caseReport='<small>Charlotte Polo Club &nbsp; / &nbsp; Scenario summary</small><h1>From Charlotte to Camden</h1><p>December 2026 assumptions · Illustrative USD · No commitments</p><h2>Weekend</h2>'+
 pair('Invited pairs · conversion · riding slots',num('inv')+' · '+num('take')+'% · '+num('capacity'))+pair('Itinerary',$('stay').selectedOptions[0].textContent)+pair('Host fee per person · group credit',cash(fee)+' · '+cash(credit))+
 (full?pair('Per pair · Charlotte sales · after time',[cash(cashOut/6),cash(host),cash(profit,2)].join('  /  ')):'<p>On hold. Reprice the smaller group.</p>')+
 '<h2>Five-date season</h2>'+pair(corp?'Client contract':'Retail tickets',cash(receipt))+pair('Sponsor net · time per hour · visiting assignments',cash(sponsor)+' · '+cash(labor)+' · '+num('assign'))+pair('Season after time and setup',valid?cash(season,2):'On hold')+
 '<h2>Illustrative operating house</h2>'+pair('Cost · annual rate · existing nights',cash(basis)+' · '+cash(num('adr'))+' · '+nights)+pair('Without polo · extra nights · with polo',pct(noi/basis)+' · '+increment+' · '+pct(total/basis))+
 '<p>30% variable costs, $18,000 fixed and reserves, before debt. No link to a specific property.</p><h2>Selected map point</h2><p>'+esc(D.markers[selection].label)+' · '+esc(D.markers[selection].precision)+'</p><p>'+esc(sites[selection][3])+'</p>'+(selection<5&&$('priceOut')&&$('needed')?pair(configs[selection][0],$('priceOut').textContent)+pair($('needed').querySelector('small').textContent,$('needed').querySelector('.num').textContent)+'<p>'+esc($('needed').querySelector('.note').textContent)+'</p>':'')+
 '<p>Verify terms directly. This is a planning exercise.</p>'+(pinned?'<h2>Pinned comparison</h2><p>'+esc(Object.entries(pinned).map(([a,b])=>a+' '+b).join(' · '))+'</p>':'');
}
qa('.ccbody input,.ccbody select').filter(z=>z.closest('#weekend,#season')).forEach(el=>{el.oninput=update;el.onchange=update});
const sites=[
 ['The Paddock','Event venue · 514 Rutledge Street','$995,000 asking','Quote a private dinner first. Request event margins, current rights, equipment ownership and annual overhead. Verify the planned Haigler Hotel as both a room partner and an event competitor.','Paddock','Venue listing','Paddock',17],
 ['1017 Broad Street','Downtown retail building','$625,000 asking','Request leases, collections and repairs. Check who receives the dealer fees. The operating business and inventory are separate from the building.','Broad','Building listing','1017 Broad',17],
 ['2511 Broad Street','Dusty Bend · 1,650 square feet','Lease lead','Test preordered provisions with an existing merchant first. Confirm tenant status, suite number, additional rent, fit-out and loading access. The $14 rate is an unverified advertisement.','BroadLease','Leasing brochure','2511 Broad',40],
 ['East DeKalb site','31, 37 and 43 E DeKalb Street','$675,000 asking','Request a tenant indication, site-work budget and the environmental file before valuing the assembled land. No named restaurant is tied to the site.','Pad','Land listing','E DeKalb',44],
 ['1249 Screech Owl Road','Lake Wateree · land only','$250,000 asking','Confirm the buildable envelope, septic approval, access, flood and insurance costs, shoreline permissions and legal rental use. No operating income is assumed.','lot','Land listing','Lake lot',16],
 ['Wateree Marina','Lake Wateree · landmark','Visitor stop','Check seasonal hours, parking, weather terms and permissions. A nearby marina does not establish water access for a particular lot.',null,'Map reference','Marina',34],
 ['Springdale Race Course','Camden · landmark','Race calendar','Compare demand with race dates removed. Use the actual event entrance when estimating travel time.',null,'Map reference','Racecourse',5],
 ['National Steeplechase Museum','Camden · landmark','Alternate itinerary','Verify Saturday hours, group capacity and accessibility before offering a rainy-day program.',null,'Map reference','Museum',12],
 ['Beaver Creek access','Lake Wateree · landmark','Public access lead','Verify access rules, parking and current ramp conditions. This is a ramp location, separate from any restaurant or residence.',null,'Map reference','Boat ramp',34]
];
const code=i=>i<5?String(i+1):String.fromCharCode(60+i);
const ll=i=>[D.markers[i].lat,D.markers[i].lon];
const vals=[2000,0,14,0,350000],configs=[
 ['Net margin per event',500,6000,100],['Closing and repairs',0,300000,5000],['Annual rate per sq ft',8,30,1],['Site work allowance',0,750000,10000],['Build and setup allowance',100000,900000,10000]
];
function hurdle(){
 let i=selection;if(i>=5)return;
 let a=+$('testInput').value;vals[i]=a;$('priceOut').textContent=cash(a);
 let y=0,desc='',unit='';
 if(i===0){y=Math.ceil((995000*.07+60000)/a);desc='Annual events needed';unit='Assumes $60,000 annual fixed costs and a 7% return on asking price. No polo bookings counted.'}
 if(i===1){y=cash((625000+a)*.07);desc='Net income needed per year';unit='7% of purchase plus initial costs, before borrowing. Verify building income independently.'}
 if(i===2){y=cash(a*1650);desc='Annual base rent';unit=cash(a*1650/12,2)+' monthly, before other occupancy costs. Verify rate and availability.'}
 if(i===3){y=cash((675000+a)*.08);desc='Net annual rent needed';unit='8% of land plus entered site work, before financing. Utility costs and tenant commitments remain open.'}
 if(i===4){y=cash((250000+a)*.07);desc='Net annual income needed';unit='7% of land plus the build allowance. Illustrative only. No approval, build quote or revenue assumed.'}
 put('needed',score(desc,y,unit))
}
function showSite(){
 const i=selection,pt=D.markers[i],s=sites[i],config=configs[i];
 $('focus').value=i;qa('#quick button').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.pin===i));
 let nearby=D.markers.map((p,j)=>[j,miles(ll(i),ll(j))]).filter(([j])=>i!==j&&($('poi').checked||j<5)).sort((a,b)=>a[1]-b[1]).slice(0,3);
 let extra=i===3?warn('SC DES lists Burndale Gulf at 31 E DeKalb, site 19361. This record covers one address and does not establish present conditions. '+link(pt.url,'Registry, p. 55')):i===0?link(D.u.Haigler,'Hotel project'):i===2?link(D.u.BroadRate,'Rate reference'):i===4?link(D.u.sept,'Septic review'):'';
 put('siteInfo','<small>'+code(i)+' &nbsp;/&nbsp; '+s[1]+'</small><h2>'+s[0]+'</h2><b>'+s[2]+'</b><p class="mapSub">'+s[3]+'</p><div class="row spaced">'+link(D.u[s[4]]||pt.url,s[5])+link('https://www.google.com/maps/search/?api=1&query='+pt.lat+','+pt.lon,'Street map')+'</div>'+extra+
 (config?'<hr><small>Investment test &nbsp; / &nbsp; Assumptions</small><label for="testInput" class="field">'+config[0]+' <b id="priceOut"></b></label><input id="testInput" type="range" min="'+config[1]+'" max="'+config[2]+'" step="'+config[3]+'" value="'+vals[i]+'"><div id="needed"></div>':'')+
 '<hr><small>Nearby · straight-line miles</small>'+nearby.map(([j,d])=>'<button class="nearby" data-pin="'+j+'">'+sites[j][0]+' <span>'+d.toFixed(2)+' mi ›</span></button>').join('')+
 '<p class="tiny spaced">'+esc(pt.precision)+'. '+(i<5?link(pt.url,'Point source'):'')+'</p><button class="textlink" data-slide="'+s[7]+'">Open related slide '+s[7]+' →</button>');
 if(config){$('testInput').oninput=hurdle;hurdle()}
}
// Keep distance comparisons available if the remote map engine is unavailable.
function miles(a,b){
 const rad=Math.PI/180;
 const h=Math.sin((b[0]-a[0])*rad/2)**2+Math.cos(a[0]*rad)*Math.cos(b[0]*rad)*Math.sin((b[1]-a[1])*rad/2)**2;
 return 2*3958.76*Math.asin(Math.min(1,Math.sqrt(h)));
}
function pinPaint(){
 if(!m)return;
 pins.forEach((p,i)=>{
  if(i>=5&&!$('poi').checked){p.remove();return}
  if(!m.hasLayer(p))p.addTo(m);
  p.setIcon(L.divIcon({html:code(i),className:'pin'+(i>=5?' poi':'')+(selection===i?' chosen':''),iconSize:[29,29],iconAnchor:[14,14]}));
  p.getElement().setAttribute('aria-label',sites[i][0]);p.getElement().setAttribute('role','button');
  p.setZIndexOffset(i===selection?900:0);
  p.unbindTooltip();p.bindTooltip(sites[i][6],{permanent:i===selection&&!fitGroup,direction:'top',offset:[0,-17],className:'pinlabel'})
 })
}
function focusSite(i){
 selection=i;fitGroup='';if(i>=5)$('poi').checked=true;
 if(m)m.setView(ll(i),[16,16,14,15,12,16,14,14,16][i],{animate:false});
 pinPaint();showSite()
}
function fitTo(group){
 fitGroup=group;
 const choices=group==='city'?[0,1,2,3,6,7]:group==='lake'?[4,5,8]:D.markers.map((_,i)=>i);
 if(!choices.includes(selection))selection=choices[0];
 pinPaint();if(m)m.fitBounds(choices.map(ll),{padding:[38,38],maxZoom:15,animate:false});showSite()
}
function startMap(){
 mapStarted=true;
 try{
 if(!window.L||typeof window.L.map!=='function')throw new Error('Map library unavailable');
 m=L.map($('map'),{scrollWheelZoom:false,maxZoom:18,minZoom:8,zoomAnimation:false,fadeAnimation:false,markerZoomAnimation:false}).setView(ll(0),16);
 let online=0;const status=()=>{$('mapstatus').textContent=online?'Zoom in to separate nearby pins':'Pins only · street layer needs a connection'};
 status();
 let base=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{minZoom:8,maxNativeZoom:18,maxZoom:18,attribution:'<a target="_blank" rel="noopener" href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors</a>'});
 base.on('loading',()=>{online=0;status()});base.on('tileload',()=>{online++;status()});base.on('tileerror',ev=>{ev.tile.style.visibility='hidden';status()});base.addTo(m);
 L.control.scale({metric:false}).addTo(m);
 pins=D.markers.map((pt,i)=>L.marker(ll(i),{icon:L.divIcon({html:code(i),className:'pin'}),keyboard:true,title:sites[i][0]}).on('click',()=>focusSite(i)).addTo(m));
 }catch{
  m=null;
  $('map').hidden=true;
  for (const id of ['extent','city','lake']) $(id).hidden=true;
  $('mapstatus').textContent='The street layer could not load. Choose a site for nearby places and directions.';
 }
 put('focus',sites.map((s,i)=>'<option value="'+i+'">'+code(i)+' · '+s[0]+'</option>').join(''));
 put('quick',sites.slice(0,5).map((s,i)=>'<button data-pin="'+i+'">'+code(i)+' · '+s[6]+'</button>').join(''));
 $('focus').onchange=e=>focusSite(+e.target.value);$('extent').onclick=()=>fitTo('all');$('city').onclick=()=>fitTo('city');$('lake').onclick=()=>fitTo('lake');
 $('poi').onchange=()=>{if(!$('poi').checked&&selection>=5)focusSite([5,8].includes(selection)?4:0);else{pinPaint();showSite()}};
}
function results(){
 let t=$('q').value.toLowerCase().trim(),cat=$('cat').value,list=D.sources.filter(s=>(cat==='All'||s[0]===cat)&&s.join(' ').toLowerCase().includes(t));
 $('count').textContent=list.length+' of '+D.sources.length+' entries · Research snapshot, not live availability';
 put('evidence',list.map(([c,n,url,txt])=>'<article class="pane"><small>'+esc(c)+'</small>'+link(url,n)+'<p class="note">'+esc(txt)+'</p></article>').join('')||'<p>No matches. Try a broader term.</p>');
}
function research(cat){$('cat').value=cat;$('q').value='';results();goto('research')}
put('cat','<option value="All">All sources</option>'+[...new Set(D.sources.map(s=>s[0]))].map(c=>'<option>'+esc(c)+'</option>').join(''));
$('cat').onchange=results;$('q').oninput=results;$('resetSearch').onclick=()=>research('All');
// The fragment is deliberately limited to bounded public assumptions.
// Pinned comparisons and free-text searches remain in the current browser.
function resetLink(){
 $('shareUrl').hidden=true;
 $('copyStatus').textContent='Share a slide, category or scenario. The recipient needs the portal code.';
}
const views=['story','weekend','season','maproom','research'];
const valueFields=[...Object.keys(sliders),'buyer','stay','playlist','cat'];
const checkFields=['credit','sponsor','poi'];
function currentLink(){
 const link=new URL('/investors/',location.origin);
 const params=new URLSearchParams({view:current,slide:String(slide),site:String(selection)});
 for(const id of valueFields)params.set(id,$(id).value);
 for(const id of checkFields)params.set(id,$(id).checked?'1':'0');
 vals.forEach((n,i)=>params.set('p'+i,String(n)));
 if(fitGroup)params.set('area',fitGroup);
 link.hash='camden?'+params.toString();
 return link.href;
}
function validNumber(raw,min,max,step=1){
 const n=Number(raw);
 return raw!==null&&/^\d{1,7}$/.test(raw)&&Number.isInteger(n)&&n>=min&&n<=max&&(n-min)%step===0;
}
function openLink(){
 if(!location.hash.startsWith('#camden?')||location.hash.length>1300)return false;
 const params=new URLSearchParams(location.hash.slice(8));
 const view=params.get('view');
 if(!views.includes(view))return false;
 for(const id of valueFields){
  const el=$(id),v=params.get(id);
  if(el.type==='range'?validNumber(v,+el.min,+el.max,+el.step):Array.from(el.options).some(o=>o.value===v))el.value=v;
 }
 for(const id of checkFields){
  const v=params.get(id);
  if(v==='1'||v==='0')$(id).checked=v==='1';
 }
 configs.forEach((c,i)=>{
  const raw=params.get('p'+i);
  if(validNumber(raw,c[1],c[2],c[3]))vals[i]=Number(raw);
 });
 mode=$('playlist').value;
 const requested=Number(params.get('slide'));
 slide=seq().includes(requested)?requested:1;
 const index=params.get('site');
 selection=validNumber(index,0,sites.length-1)?Number(index):0;
 fitGroup=['all','city','lake'].includes(params.get('area'))?params.get('area'):'';
 $('q').value='';
 updateDeck();update();results();goto(view,false);
 return true;
}
$('copyCamden').onclick=async()=>{
 const text=currentLink();
 try{
  await navigator.clipboard.writeText(text);
  $('copyStatus').textContent='Link copied. It contains the current inputs and no access code.';
 }catch{
  const field=$('shareUrl');
  field.value=text;field.hidden=false;field.select();
  $('copyStatus').textContent='Copy the selected link below. It contains no access code.';
 }
};
root.addEventListener('input',resetLink);
root.addEventListener('click',e=>{if(!e.target.closest('#copyCamden,#shareUrl'))resetLink()});
window.addEventListener('hashchange',()=>{if(openLink())root.scrollIntoView({block:'start'})});
$('camdenApp').hidden=false;
$('roomIntro').hidden=true;
if(!openLink()){
 results();updateDeck();update();goto('story',false);
}


}
})();

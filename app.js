'use strict';
const {heroes:H,traits:T,items:I,ensembles:G}=DATA;
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const colors=['','#aab3cd','#50d5a5','#5ca8fa','#b482fa','#ffbf5b','','#ff799c'];
const cdn='https://game.gtimg.cn/images/lol/act/img/tft/';
const paths={
 folder:'M3 6a2 2 0 0 1 2-2h5l3 3h7a1 1 0 0 1 1 1v11H3z M3 10h18',
 in:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',share:'M8 11l8-5M8 13l8 5M8 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 5a3 3 0 1 1-6 0 3 3 0 1 1 6 0M22 19a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 plus:'M5 12h14M12 5v14',save:'M4 3h13l4 4v14H3V3z M8 3v6h8V3 M7 21v-8h10v8',
 layers:'m12 3 10 5-10 5L2 8zM2 12l10 5 10-5M2 16l10 5 10-5',
 user:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21v-2a6 5 0 0 1 6-5h4a6 5 0 0 1 6 5v2',
 sword:'m9 12 9-9h3v3l-9 9M5 10l9 9m-6-3-5 5m-1-2 3 3',
 search:'M18 10a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0m-2 6 5 5',
 edit:'M4 16 17 3l4 4L8 20l-5 1zM14 6l4 4',check:'m5 12 5 5L20 7',
 undo:'M9 5 3 11l6 6M3 11h10q7 0 7 8',redo:'m15 5 6 6-6 6M21 11h-10q-7 0-7 8',
 flip:'M12 3v3m0 4v4m0 4v3M8 6 2 18h6zM16 6l6 12h-6z',trash:'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7',
 coin:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 8l3 4-3 4-3-4z',
 music:'M8 17V5l12-2v12M8 17a3 3 0 1 1-6 0 3 3 0 1 1 6 0M20 15a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 close:'M6 6l12 12M18 6 6 18',next:'m9 6 6 6-6 6'
};
function icon(k){return '<svg aria-hidden="true" class="ico" viewBox="0 0 24 24"><path d="'+paths[k]+'"/></svg>'}
$$('[data-i]').forEach(x=>x.outerHTML=icon(x.dataset.i));
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function btn(a,t,cls='',attrs=''){return '<button class="'+cls+'" data-act="'+a+'" '+attrs+'>'+t+'</button>'}
function art(url,name){return '<span class="art">'+esc(name[0])+'<img draggable="false" alt="" loading="lazy" src="'+cdn+url+'"></span>'}
document.addEventListener('error',e=>{if(e.target.tagName==='IMG')e.target.remove()},true);
const short=n=>({'阿卡丽（真实伤害）':'真伤阿卡丽','烈娜塔·戈拉斯克':'烈娜塔','努努和威朗普':'努努','弗拉基米尔':'吸血鬼','厄运小姐':'女枪','蒙多医生':'蒙多'}[n]||n);
const aliases={阿狸:'狐狸',阿利斯塔:'牛头',阿木木:'木木',厄斐琉斯:'月男',艾希:'寒冰',纳什男爵:'大龙',卡蜜尔:'青钢影',伊莉丝:'蜘蛛',伊芙琳:'寡妇',伊泽瑞尔:'ez',古拉加斯:'酒桶',格雷福斯:'男枪',迦娜:'风女',贾克斯:'武器大师',金克丝:'金克斯 萝莉',卡尔萨斯:'死歌',卡特琳娜:'卡特',凯尔:'天使',奎桑提:'黑哥',李青:'盲僧 瞎子',蕾欧娜:'日女 曙光',卢锡安:'奥巴马',拉克丝:'光辉',玛尔扎哈:'蚂蚱',莫德凯撒:'铁男',内瑟斯:'狗头',奈德丽:'豹女',雷克顿:'鳄鱼',萨勒芬妮:'芬妮',瑟提:'腕豪',希瓦娜:'龙女',娑娜:'琴女',斯维因:'乌鸦',辛德拉:'球女',塔莉垭:'岩雀',塔里克:'宝石',崔丝塔娜:'小炮',崔斯特:'卡牌',薇恩:'vn',佛耶戈:'破败王',孙悟空:'猴子',约里克:'掘墓',悠米:'猫咪',吉格斯:'炸弹人',鬼索的狂暴之刃:'羊刀',珠光护手:'法爆',朔极之矛:'青龙刀',莫雷洛秘典:'鬼书',巨人杀手:'巨杀',海克斯科技枪刃:'科技枪',蓝霸符:'蓝buff',棘刺背心:'反甲',巨龙之爪:'龙牙'};
const bands=['心之钢','K/DA','真实伤害','离子火花','五杀乐队'];
const empty=()=>({name:'未命名阵容',board:Array(28).fill(null),group:0,note:''});
const unit=(n,s=1,i=[],b='')=>({n,s,i,b});
function demo(){
 const d=empty();d.name='K/DA 阿狸';d.demo=true;
 [[1,'莉莉娅'],[3,'蕾欧娜',2,['狂徒铠甲','石像鬼石板甲','巨龙之爪']],[5,'古拉加斯',2],[7,'伊芙琳'],[12,'阿卡丽'],[21,'阿狸',2,['蓝霸符','珠光护手','纳什之牙']],[24,'璐璐'],[27,'卡莎',2]].forEach(([p,...args])=>d.board[p]=unit(...args));
 return d
}
function validate(d){
 if(!d || typeof d.name!=='string'||!d.name.trim()||d.name.length>40||typeof d.note!=='string'||d.note.length>500||!Number.isInteger(d.group)||d.group<0||d.group>G.length||!Array.isArray(d.board)||d.board.length!==28)throw Error('阵容信息不完整');
 const board=d.board.map(u=>{
  if(u===null)return null;
  if(!Object.hasOwn(H,u.n)||![1,2,3,4].includes(u.s)||!Array.isArray(u.i)||u.i.length>3||u.i.some(i=>!Object.hasOwn(I,i))||!(u.b===''||u.n==='娑娜'&&bands.includes(u.b)))throw Error('弈子或装备数据不正确');
  return unit(u.n,u.s,[...u.i],u.b)
 });
 return {name:d.name.trim(),note:d.note,group:d.group,board}
}
const KEY='yipu.s19.v1';
let db={saved:[],codes:[],draft:demo(),id:null,dirty:false},blocked=false,lastStored=null;
function normalizeCode(v){
 const raw=v.trim();
 if(raw.length>2048||!/(?:[〖【\[]阵容码[〗】\]].*?#|^#)[a-z\d+/=_-]{12,}/is.test(raw))throw Error('请粘贴完整游戏阵容码或以 # 开头的原码');
 return raw
}
function parseLibrary(raw){
 if(raw?.version!==1||!Array.isArray(raw.saved)||!Array.isArray(raw.codes))throw Error('备份格式不正确');
 return {saved:raw.saved.map(x=>({id:uid(),d:validate(x.d)})),codes:raw.codes.map(x=>({name:String(x.name).slice(0,40),raw:normalizeCode(x.raw)}))}
}
function uid(){return Date.now().toString(36)+Math.random().toString(36).slice(2)}
try{
 lastStored=localStorage.getItem(KEY);
 const raw=JSON.parse(lastStored);
 if(raw){
  const lib=parseLibrary(raw);
  db={...lib,draft:{...validate(raw.draft),demo:!!raw.draft.demo},dirty:!!raw.dirty,id:lib.saved[raw.saved.findIndex(x=>x.id===raw.id)]?.id||null};
 }
}catch{blocked=true}
const modal=$('#modal'),toastEl=$('#toast');
let timer;
function toast(t){
 (modal.open?modal:document.body).append(toastEl);
 toastEl.textContent=t;clearTimeout(timer);timer=setTimeout(()=>toastEl.textContent='',3000);
}
function persist(){
 if(!blocked)try{
  if(localStorage.getItem(KEY)!==lastStored){
   blocked=true;
   toast('其他窗口已修改记录，请先导出本页备份再刷新');return false
  }
  const value=JSON.stringify({version:1,...db});
  localStorage.setItem(KEY,value);lastStored=value;return true
 }catch{blocked=true}
 toast('无法写入本地存储，请导出备份');return false
}
function popup(title,html){
 document.body.append(toastEl);toastEl.textContent='';
 modal.innerHTML='<div class="row"><h2>'+title+'</h2><span class="grow"></span>'+btn('close',icon('close'),'plain','aria-label="关闭"')+'</div>'+html;
 if(!modal.open)modal.showModal()
}
function close(){modal.close();document.body.append(toastEl);toastEl.textContent=''}
function end(html){return '<div class="row end">'+html+'</div>'}
function confirmAction(title,desc,action,label='确定'){
 popup(title,'<p>'+esc(desc)+'</p>'+end(btn('close','取消')+btn('confirm',label,'primary')));
 $('#modal [data-act=confirm]').onclick=()=>{close();action()}
}
let selected=-1,picked='',tab='heroes',cost='',trait='',past=[],future=[],drag=null;
function resetChoice(){selected=-1;picked=''}
function change(fn,keep=false){
 past.push(structuredClone(db.draft));if(past.length>70)past.shift();future=[];
 fn(db.draft);db.draft.demo=false;db.dirty=true;
 if(!keep)resetChoice();persist();render()
}
function historyStep(from,to){
 if(!from.length)return;
 to.push(db.draft);db.draft=from.pop();db.dirty=true;resetChoice();persist();render()
}
function openDraft(d,id=null,dirty=false){
 const run=()=>{db.draft=structuredClone(d);db.id=id;db.dirty=dirty;past=[];future=[];resetChoice();resetPool();persist();render();window.scrollTo(0,0)};
 close();
 if(db.dirty)confirmAction('替换当前草稿？','未保存的修改将丢失。也可以先取消并保存当前阵容。',run,'替换');else run()
}
function traitsFor(u){
 const names=new Set(H[u.n][1]);
 if(G[db.draft.group-1]?.includes(u.n))names.add('合奏');
 if(u.b)names.add(u.b);
 for(const i of u.i)if(I[i][0]==='纹章')names.add(i.slice(0,-2));
 return [...names]
}
function counts(){
 const all=new Map();
 for(const u of db.draft.board.filter(Boolean)){
  for(const t of traitsFor(u)){
   if(!all.has(t))all.set(t,new Map());
   const m=all.get(t);m.set(u.n,Math.max(m.get(u.n)||0,t==='K/DA'?u.s:1))
  }
 }
 return [...all].map(([t,m])=>{
  const value=[...m.values()].reduce((a,b)=>a+b,0),steps=T[t][0],tier=steps.filter(k=>k<=value).length;
  return {t,value,tier,steps}
 }).sort((a,b)=>Number(!!b.tier)-Number(!!a.tier)||b.value-a.value||b.tier-a.tier||a.steps[0]-b.steps[0])
}
function drawTraits(){
 const list=counts();
 $('#active').textContent='已激活 '+list.filter(x=>x.tier).length;
 $('#traits').innerHTML=list.map(({t,value,tier,steps})=>{
 const tone=!tier?'#72778e':steps.length===1?'#c3a4ff':tier===steps.length?'#66e2d4':tier>=3?'#ffcb74':tier===2?'#c3cde5':'#e6ae86';
 const levels=steps.map((k,j)=>'<i class="'+(j<tier?'hit ':'')+(j===tier-1?'now':'')+'">'+k+'</i>').join(' ');
 return btn('trait','<span class="emblem">'+art(T[t][1],t)+'</span><span class="num">'+value+'</span><b>'+t+'</b><span class="grow"></span><span class="steps">'+levels+'</span>','trait '+(tier?'':'off'),'data-name="'+t+'" style="--tone:'+tone+'" title="查看'+t+'成员与激活档位"')
 }).join('')||'<div class="empty">放置弈子后查看羁绊</div>';
 $('#ens').innerHTML=icon('music')+(db.draft.group?'本局合奏 · #'+db.draft.group:'设置本局合奏')+icon('next')
}
function slot(u,p){
 const cls='cell'+(selected===p?' focus':'');
 const title='第'+(Math.floor(p/7)+1)+'排第'+(p%7+1)+'格';
 if(!u)return btn('cell','<span class="mark">+</span>',cls,'data-p="'+p+'" aria-label="'+title+'空位"');
 const info=[title,u.n,u.s+' 星',...traitsFor(u),...u.i].join(' · ');
 const gear=u.i.map(n=>art('equip/'+I[n][1],n)).join('');
 return btn('cell','<span class="face">'+art('champions/'+H[u.n][3],u.n)+'</span><span class="stars">'+'★'.repeat(u.s)+'</span><span class="label">'+(u.n==='阿卡丽（真实伤害）'?'真伤丽':short(u.n))+'</span><span class="gear">'+gear+'</span>',cls+' filled','draggable="true" data-p="'+p+'" title="'+info+'" aria-label="'+info+'" style="--c:'+colors[H[u.n][0]]+'"')
}
function render(){
 const d=db.draft,units=d.board.filter(Boolean);
 $('#libCount').textContent=db.saved.length+db.codes.length;
 $('#title').innerHTML='<span class="cut">'+esc(d.name)+'</span>'+icon('edit');
 $('#status').textContent=blocked?'仅本次有效':d.demo?'示例':db.dirty?'草稿':db.id?'已保存':'';
 $('#status').className=d.demo?'demo':'';
 $('#board').innerHTML=[0,7,14,21].map(start=>'<div class="rank">'+d.board.slice(start,start+7).map((u,j)=>slot(u,start+j)).join('')+'</div>').join('');
 const pop=units.filter(u=>u.n!=='娑娜').length, gold=units.reduce((s,u)=>s+H[u.n][0]*3**(u.s-1),0);
 $('#tools').innerHTML='<span class="stat" title="娑娜不占人口">'+icon('user')+'人口 <b>'+pop+'</b></span><span class="stat gold" title="按星级折算的购卡总价，不含刷新费用">'+icon('coin')+'总价 <b>'+gold+'</b></span><span class="grow"></span>'+
 btn('undo',icon('undo'),'plain','aria-label="撤销" title="撤销 Ctrl+Z" '+(past.length?'':'disabled'))+btn('redo',icon('redo'),'plain','aria-label="重做" title="重做 Ctrl+Y" '+(future.length?'':'disabled'))+'<span class="divider"></span>'+btn('flip',icon('flip')+'镜像','plain')+btn('clear',icon('trash')+'清空','plain');
 drawTraits();drawEditor();drawCards()
}
function drawEditor(){
 const u=db.draft.board[selected];
 let message='<span>点击或拖动弈子上场 · 选中弈子调整星级与装备<span class="wide"> · 右键下场</span></span>';
 if(picked)message='已选 '+picked+'，点击场上弈子穿戴'+btn('cancel','取消','plain');
 else if(selected>=0&&!u)message='已选空位，在弈子库选择弈子'+btn('cancel','取消','plain');
 else if(u){
  message='<strong>'+short(u.n)+'</strong>'+[1,2,3,4].map(i=>btn('star',i+'★',i===u.s?'on':'plain','data-s="'+i+'"')).join('')+btn('gear','装备 '+u.i.length+'/3','accent')+btn('remove','下场','plain danger')+btn('cancel',icon('close'),'plain','aria-label="取消选择"');
  message+='<span class="wide">点击其他格子移动或换位</span>';
  if(u.n==='娑娜')message+='<select id="band" aria-label="娑娜客串乐队"><option value="">客串乐队</option>'+bands.map(t=>'<option '+(u.b===t?'selected':'')+'>'+t+'</option>').join('')+'</select>'
 }
 $('#edit').innerHTML=message
}

function resetPool(newTab='heroes'){
 tab=newTab;cost='';trait='';$('#query').value='';
 const hero=tab==='heroes';
 $('.tabs [data-act=heroes]').classList.toggle('active',hero);
 $('.tabs [data-act=items]').classList.toggle('active',!hero);
 $('#query').placeholder=hero?'搜索弈子、羁绊或别名':'搜索装备或别名';
 $('#filter').style.display=hero?'':'none';
 $('#filter').innerHTML='<option value="">全部羁绊</option>'+Object.keys(T).filter(t=>Object.values(H).some(h=>h[1].includes(t))).sort((a,b)=>a.localeCompare(b,'zh')).map(t=>'<option>'+t+'</option>').join('');
}
function drawCards(){
 const hero=tab==='heroes',q=$('#query').value.trim().toLowerCase(),on=db.draft.board.filter(Boolean).map(u=>u.n);
 $('#costs').innerHTML=(hero?['','1','2','3','4','5','7']:['','成装','纹章','神器','光明','散件','辅助']).map(k=>btn('cost',k?k+(hero?'费':''):'全部',k===cost?'active':'','data-key="'+k+'" '+(k&&hero?'style="--c:'+colors[k]+'"':''))).join('');
 const list=Object.keys(hero?H:I);
 if(hero)list.sort((a,b)=>H[a][0]-H[b][0]);
 $('#cards').innerHTML=list.map(n=>{
  const [type]=hero?H[n]:I[n];
  if(cost&&type!=cost)return '';
  const tags=hero?traitsFor(unit(n)):[type];
  if(trait&&!tags.includes(trait))return '';
  if(q&&![n,short(n),aliases[n]||'',...tags,...(hero?[H[n][3].slice(3,-6),H[n][4]]:[])].join(' ').toLowerCase().includes(q))return '';
  const attrs='draggable="true" data-name="'+n+'" title="'+[n,...tags,...(hero?[H[n][4]]:[])].join(' · ')+'"';
  if(!hero)return btn('item',art('equip/'+I[n][1],n)+n,'card item'+(picked===n?' selected':''),attrs);
  return btn('hero',art('champions/'+H[n][3],n)+'<span class="price">'+type+'</span><span class="label">'+short(n)+'</span>'+(on.includes(n)?'<span class="check">'+icon('check')+'</span>':''),'card',attrs+' style="--c:'+colors[type]+'"')
 }).join('')||'<div class="empty">没有匹配结果 '+btn('reset','重置筛选','accent')+'</div>'
}
function place(n,p=-1){
 const b=db.draft.board;
 if(p<0){
  const row=H[n][2]>=3?[21,14,7,0]:[0,7,14,21];
  p=row.flatMap(r=>[3,2,4,1,5,0,6].map(j=>j+r)).find(x=>!b[x])
 }
 if(p===undefined)return toast('棋盘已满');
 const run=()=>change(d=>d.board[p]=unit(n));
 if(b[p])confirmAction('替换弈子？',b[p].n+' 和携带的装备将被移除。',run,'替换');else run()
}
function equip(n,p){
 const u=db.draft.board[p];
 if(!u)return toast('请先选择一名场上弈子');
 if(u.i.length>=3)return toast('装备已满，请先卸下装备');
 if(I[n][0]==='纹章'&&traitsFor(u).includes(n.slice(0,-2)))return toast('该弈子已有此羁绊');
 picked='';selected=p;change(()=>u.i.push(n),true);
}
function swap(a,b){change(d=>{[d.board[a],d.board[b]]=[d.board[b],d.board[a]]})}
function selectCell(p){
 if(picked)return equip(picked,p);
 if(selected===p)resetChoice();
 else if(db.draft.board[selected])return swap(selected,p);
 else selected=p;
 render()
}
function gearDialog(){
 const u=db.draft.board[selected];
 popup('装备 · '+esc(u.n),'<p>点击卸下装备，或从装备库添加，最多携带 3 件。</p>'+
 u.i.map((name,j)=>'<div class="row entry"><span style="width:38px;height:38px">'+art('equip/'+I[name][1],name)+'</span>'+name+'<span class="grow"></span>'+btn('detach','卸下','plain danger','data-j="'+j+'"')+'</div>').join('')+
 end(btn('close','完成')+btn('browse','选择装备','primary')))
}
function showTrait(t){
 const names=Object.keys(H).filter(n=>traitsFor(unit(n)).includes(t));
 popup(esc(t)+' · '+(counts().find(x=>x.t===t)?.value||0),'<p>激活档位　'+T[t][0].join(' / ')+'</p><p>'+(t==='K/DA'?'按不同弈子各自最高星级求和，21 星还需要完成棱彩任务。':'同名弈子只计一次。')+'</p><div class="row">'+names.map(n=>btn('quick',short(n)+(db.draft.board.some(u=>u?.n===n)?' ✓':' +'),'','data-name="'+n+'"')).join('')+'</div><p>点击名字可再上场一名弈子。</p>')
}
function ensemble(){
 popup('本局合奏','<p>按照开局展示的弈子选组，娑娜自带合奏。</p><label class="search row">'+icon('search')+'<input id="findGroup" placeholder="输入弈子名，多人用空格分隔"></label><div id="groups"></div>');
 function filter(){
 const qs=$('#findGroup').value.trim().split(/\s+/);
 $('#groups').innerHTML=[[],...G].map((g,j)=>j&&!qs.every(q=>g.some(n=>(n+short(n)+(aliases[n]||'')).includes(q)))?'':btn('group',j?'#'+j+'　'+g.map(short).join(' · '):'不指定合奏',db.draft.group===j?'accent':'plain','style="white-space:normal;text-align:left;justify-content:flex-start;width:100%;margin:4px 0;padding:7px" data-j="'+j+'"')).join('')
 }
 $('#findGroup').oninput=filter;filter()
}
const encode=d=>'YP19.'+btoa(Array.from(new TextEncoder().encode(JSON.stringify(validate(d))),c=>String.fromCharCode(c)).join(''));
function decode(raw){
 if(raw.length>32000||!raw.startsWith('YP19.'))throw Error();
 return validate(JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(Uint8Array.from(atob(raw.slice(5)),c=>c.charCodeAt(0)))))
}
function summary(d){
 const lines=[d.name+' · S19'];
 for(let j=0;j<4;j++)lines.push('第'+(j+1)+'排　'+d.board.slice(j*7,j*7+7).map(u=>u?short(u.n)+u.s+'★':'—').join(' / '));
 d.board.filter(Boolean).forEach(u=>{if(u.i.length||u.b)lines.push(u.n+'　'+[u.b,...u.i].filter(Boolean).join('、'))});
 if(d.group)lines.push('合奏 #'+d.group+'　'+G[d.group-1].join('、'));
 if(d.note)lines.push(d.note);
 return lines.join('\n')
}
function exportDialog(asText=false){
 popup('导出阵容','<p>模拟器码可在另一台设备的弈谱中恢复站位、星级、装备和备注。金铲铲客户端无法识别此码。</p><div class="row">'+btn('export','模拟器码',asText?'':'accent')+btn('text','文字站位',asText?'accent':'')+'</div><label>'+esc(db.draft.name)+'</label><textarea readonly id="output" rows="6"></textarea>'+end(btn('codes','游戏原码收藏','plain')+btn('copy',asText?'复制文字':'复制模拟器码','primary')));
 $('#output').value=asText?summary(db.draft):encode(db.draft)
}
async function copy(value){
 try{await navigator.clipboard.writeText(value);toast('已复制到剪贴板')}
 catch{
  popup('手动复制','<p>请复制下方已选内容。</p><textarea readonly id="manual"></textarea>');
  $('#manual').value=value;$('#manual').select();
  if(document.execCommand('copy'))toast('已复制到剪贴板')
 }
}
function importDialog(){
 popup('导入阵容','<label for="raw">弈谱模拟器码或金铲铲游戏原码</label><textarea id="raw" rows="5" placeholder="粘贴 YP19.… 或 〖阵容码〗#名称#…"></textarea><p>模拟器码可恢复棋盘。游戏原码仅按原文收藏，可随时复制回游戏，不会自动解析站位或跟随棋盘修改。</p><input type="text" maxlength="40" id="codeName" placeholder="游戏原码收藏名（可选）">'+end(btn('restore','导入备份','plain')+btn('accept','识别并导入','primary')))
}
function accept(){
 const r=$('#raw').value.trim();
 if(r.startsWith('YP19.')){
  let d;try{d=decode(r)}catch{return toast('模拟器码无效或不完整')}
  return openDraft(d,null,true)
 }
 let raw;try{raw=normalizeCode(r)}catch(e){return toast(e.message)}
 if(db.codes.some(x=>x.raw===raw))return toast('已收藏此原码');
 const name=($('#codeName').value.trim()||raw.match(/#([^#\n]+)#/)?.[1]||'游戏原码 '+(db.codes.length+1)).slice(0,40);
 db.codes.unshift({name,raw});render();library(true);if(persist())toast('已收藏原码，未校验游戏有效性')
}
function saveDialog(rename=false){
 popup(rename?'编辑阵容信息':'保存阵容','<label>阵容名称</label><input type="text" id="name" maxlength="40"><label>运营与装备备注</label><textarea maxlength="500" id="note" placeholder="例如：前期过渡、优先做装、替换弈子…"></textarea>'+(!rename?'<p>保存在当前浏览器，清理浏览数据前请在「我的阵容」导出备份。</p>':'')+end((db.id&&!rename?btn('duplicate','另存为新阵容'):'')+btn(rename?'renameOk':'saveOk',rename?'应用':db.id?'更新当前阵容':'保存到我的阵容','primary')));
 $('#name').value=db.draft.name;$('#note').value=db.draft.note;$('#name').select()
}
function save(a){
 const name=$('#name').value.trim(),note=$('#note').value;
 if(!name)return toast('请填写阵容名称');
 close();
 if(a==='renameOk')return change(d=>Object.assign(d,{name,note}));
 const d=validate({...db.draft,name,note});
 const id=a==='duplicate'||!db.id?uid():db.id;
 db.saved=[{id,d},...db.saved.filter(x=>x.id!==id)];
 db.id=id;db.draft=structuredClone(d);db.dirty=false;if(persist())toast('已保存到我的阵容');render()
}
let showingCodes=false;
function library(codes=false,q=''){
 showingCodes=codes;
 popup('我的阵容','<div class="row" style="margin:16px 0">'+btn('library','本地阵容 '+db.saved.length,codes?'':'accent')+btn('codes','游戏原码 '+db.codes.length,codes?'accent':'')+'</div>'+(codes?'<p>收藏的原码可以复制回金铲铲。游戏是否接受取决于赛季、原码有效期和游戏内规则。</p>':'')+'<input type="text" id="find" placeholder="按名称或弈子搜索"><div id="entries"></div>'+end(btn('backup','导出备份','plain')+btn('restore','导入备份','plain')+btn('import',codes?'收藏原码':'导入阵容','primary')));
 $('#find').value=q;
 function filter(){
 const search=$('#find').value.trim().toLowerCase();
 $('#entries').innerHTML=(codes?db.codes:db.saved).map((x,j)=>{
  const name=codes?x.name:x.d.name,desc=codes?x.raw.slice(0,40)+'…':x.d.board.filter(Boolean).map(u=>short(u.n)).join('、');
  if(!(name+desc).toLowerCase().includes(search))return '';
  return '<div class="entry"><div class="name">'+esc(name)+'</div><div class="hint">'+esc(desc)+'</div><div class="row">'+btn('delete','删除','plain danger','data-j="'+j+'"')+'<div class="grow"></div>'+btn('copyEntry',codes?'复制游戏原码':'复制模拟器码','accent','data-j="'+j+'"')+(codes?'':btn('load','打开','','data-j="'+j+'"'))+'</div></div>'
 }).join('')||'<div class="empty">暂无'+(search?'匹配的':'')+(codes?'游戏原码':'本地阵容')+'</div>'
 }
 filter();$('#find').oninput=filter
}
function backup(){
 const blob=new Blob([JSON.stringify({version:1,saved:db.saved,codes:db.codes})],{type:'application/json'});
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='弈谱-S19-'+new Date().toISOString().slice(0,10)+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);toast('已导出阵容库与原码，不含未保存的草稿')
}
function restore(){
 const input=document.createElement('input');input.type='file';input.accept='.json';
 input.onchange=async()=>{
 try{
 const file=input.files[0];if(!file||file.size>12e6)throw Error();
 const lib=parseLibrary(JSON.parse(await file.text()));
 const keys=new Set(db.saved.map(x=>encode(x.d))),raws=new Set(db.codes.map(x=>x.raw));
 let n=0;
 for(const x of lib.saved){const k=encode(x.d);if(!keys.has(k)){keys.add(k);db.saved.push(x);n++}}
 for(const x of lib.codes)if(!raws.has(x.raw)){raws.add(x.raw);db.codes.push(x);n++}
 render();library();if(persist())toast('已合并 '+n+' 条新记录，重复项已跳过')
 }catch{toast('无法识别备份文件，未导入')}
 };input.click()
}


function help(){
 popup('弈谱 · 金铲铲 S19','<h3>排阵</h3><p>点击弈子自动放到前后排，也可拖到指定格。手机上先选空位再选弈子。选中已上场弈子后，点另一格换位，点原格取消。可重复上场，同名弈子只计一次羁绊。选择装备后点击目标弈子，或将装备拖入棋盘。</p><h3>保存与迁移</h3><p>草稿随修改自动保存在当前浏览器，点击保存加入阵容库。更换设备、浏览器、文件位置前，请导出备份。游戏原码只收藏原文，无账号同步或游戏码生成服务。</p><h3>数据与限制</h3><p>采用腾讯云顶之弈 S19 '+DATA.date+' 中文数据及在线图鉴，金铲铲独有调整以客户端为准。支持手动选择合奏组和娑娜客串。羁绊显示基础档位，不推演解锁、任务、特殊变身或战斗效果，不限制对局人口。</p><p><a target="_blank" rel="noreferrer" href="'+cdn+'js/chess.js">弈子数据</a>　<a target="_blank" rel="noreferrer" href="https://jcc.np5.top/tools/s19-odds?topic=ensemble">合奏分组</a>　<a target="_blank" rel="noreferrer" href="https://www.littlebuddybot.com/zh/set/">羁绊资料</a></p>')
}
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-act]');if(!el)return;
 const {act:a,name:n,key}=el.dataset,p=Number(el.dataset.p),j=Number(el.dataset.j);
 switch(a){
 case 'hero':place(n,selected>=0&&!db.draft.board[selected]?selected:-1);break;
 case 'quick':close();place(n);break;
 case 'item':if(db.draft.board[selected])equip(n,selected);else{picked=picked===n?'':n;selected=-1;render();if(picked)toast('点击场上的弈子穿戴 '+n)}break;
 case 'cell':selectCell(p);break;
 case 'cancel':resetChoice();render();break;
 case 'star':change(d=>d.board[selected].s=Number(el.dataset.s),true);break;
 case 'remove':change(d=>d.board[selected]=null);break;
 case 'gear':gearDialog();break;
 case 'detach':change(d=>d.board[selected].i.splice(j,1),true);gearDialog();break;
 case 'browse':close();resetPool('items');drawCards();$('#edit').scrollIntoView({block:'center'});break;
 case 'trait':showTrait(n);break;
 case 'ensemble':ensemble();break;
 case 'group':close();change(d=>d.group=j);break;
 case 'undo':historyStep(past,future);break;
 case 'redo':historyStep(future,past);break;
 case 'flip':change(d=>d.board=d.board.map((_,k)=>d.board[k+6-2*(k%7)]));break;
 case 'clear':if(db.draft.board.some(Boolean))confirmAction('清空棋盘？','移除场上所有弈子和装备，可通过撤销恢复。',()=>change(d=>d.board=empty().board),'清空');break;
 case 'heroes':case 'items':case 'reset':picked='';resetPool(a==='reset'?tab:a);drawEditor();drawCards();break;
 case 'cost':cost=key;drawCards();break;
 case 'new':openDraft(empty());break;
 case 'save':case 'rename':saveDialog(a==='rename');break;
 case 'saveOk':case 'renameOk':case 'duplicate':save(a);break;
 case 'close':close();break;
 case 'export':case 'text':exportDialog(a==='text');break;
 case 'copy':copy($('#output').value);break;
 case 'import':importDialog();break;
 case 'accept':accept();break;
 case 'library':case 'codes':library(a==='codes');break;
 case 'load':openDraft(db.saved[j].d,db.saved[j].id);break;
 case 'copyEntry':copy(showingCodes?db.codes[j].raw:encode(db.saved[j].d));break;
 case 'delete':{
  const list=showingCodes?db.codes:db.saved;
  confirmAction('删除这条记录？',showingCodes?list[j].name:list[j].d.name,()=>{
   if(!showingCodes&&list[j].id===db.id){db.id=null;db.dirty=true}
   list.splice(j,1);render();library(showingCodes);persist()
  },'删除');break
 }
 case 'backup':backup();break;
 case 'restore':restore();break;
 case 'help':help();break
 }
});
$('#query').oninput=drawCards;
$('#filter').onchange=e=>{trait=e.target.value;drawCards()};
$('#edit').onchange=e=>{if(e.target.id==='band')change(d=>d.board[selected].b=e.target.value,true)};
$('#board').oncontextmenu=e=>{
 const el=e.target.closest('.filled');if(!el)return;
 e.preventDefault();change(d=>d.board[+el.dataset.p]=null)
};
document.addEventListener('dragstart',e=>{
 const el=e.target.closest('[draggable=true]');if(!el)return;
 drag={...el.dataset};e.dataTransfer.setData('text/plain',drag.name||'移动弈子');
 e.dataTransfer.effectAllowed=drag.act==='cell'?'move':'copy'
});
function clearHover(){$$('.over').forEach(x=>x.classList.remove('over'))}
document.addEventListener('dragend',()=>{drag=null;clearHover()});
$('#board').ondragover=e=>{
 const target=e.target.closest('.cell');if(!target||!drag)return;
 e.preventDefault();if(!target.classList.contains('over')){clearHover();target.classList.add('over')}
};
$('#board').ondragleave=e=>{if(!$('#board').contains(e.relatedTarget))clearHover()};
$('#board').ondrop=e=>{
 const target=e.target.closest('.cell');if(!target||!drag)return;
 e.preventDefault();const p=+target.dataset.p,source=drag;drag=null;clearHover();
 if(source.act==='cell'){if(+source.p!==p)swap(+source.p,p)}
 else if(source.act==='item')equip(source.name,p);else place(source.name,p)
};
document.addEventListener('keydown',e=>{
 if(modal.open||e.target.matches('input,textarea,select'))return;
 if(e.key==='Escape'){resetChoice();render()}
 if(e.key==='Delete'&&db.draft.board[selected])change(d=>d.board[selected]=null);
 if(e.ctrlKey||e.metaKey){
 const k=e.key.toLowerCase();if(!['s','z','y'].includes(k))return;
 e.preventDefault();
 if(k==='s')saveDialog();else if(k==='y'||e.shiftKey)historyStep(future,past);else historyStep(past,future)
 }
});
function background(){
 let svg='<defs><linearGradient id="light"><stop stop-color="#8584ff"/><stop offset=".27" stop-color="#5d51cb" stop-opacity="0"/><stop offset=".73" stop-color="#9758ef" stop-opacity="0"/><stop offset="1" stop-color="#ca77ff"/></linearGradient></defs>';
 for(let j=0;j<32;j++)svg+='<path d="M-20 '+(100+j*6)+' C140 '+(360-j*6)+' 300 55 500 210 S820 '+(320-j*8)+' 1020 '+(126+j*5)+'" fill="none" stroke="url(#light)" stroke-width="1" opacity=".29"/>';
 for(let j=1;j<145;j++)svg+='<circle cx="'+((j*697)%1001)+'" cy="'+(j*j*37%401)+'" r="'+(j%3*.5+.45)+'" fill="#c1a5ff" opacity="'+(.1+j%5*.1)+'"/>';
 $('#waves').innerHTML=svg
}
background();resetPool();render();
if(blocked)toast('无法读取存储，当前会话请导出备份');


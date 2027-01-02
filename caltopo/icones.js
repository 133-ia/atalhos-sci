/* Troca a simbologia das camadas "CalTopo - Pontos…" dos mapas do SIG2I pelos ícones do CalTopo.
   Roda na página de um item do ArcGIS, com o dono conectado. Parte sempre do backup; nada é baixado pelo mapa ao abrir. */
window.SIG=(async()=>{
const S='https://ufrgs.maps.arcgis.com/sharing/rest/',DONO='00340920_UFRGS',CAMPO='5c66b3fa2882434d9cf1aebbfd316c64',DESP='c97430cd29404cedab8df16dbace3e60';
const IDS={campo:CAMPO,comando:'5962e453f6e34057b9ca14b340cb524a',despacho:DESP},rq=m=>new Promise((o,n)=>require([m],o,n)),er=await rq('esri/request');
const R=async(u,q={},post)=>(await er(u,{query:{f:'json',...q},responseType:'json',method:post?'post':'auto',timeout:60000})).data;
const js=await fetch('https://raw.githubusercontent.com/133-ia/atalhos-sci/main/caltopo/marcador.js').then(r=>r.text()),M=new Function(js+';return{SIGNIFICADOS,COR_FIXA}')();
const BASE=S+'content/items/'+CAMPO+'/resources/ic/',nomes=Object.keys(M.SIGNIFICADOS),fixos=nomes.filter(n=>M.COR_FIXA.test(n)&&n!=='cp'),rec=nomes.filter(n=>!M.COR_FIXA.test(n)&&!/^flag/.test(n));
const abc=[...'abcdefghijklmnopqrstuvwxyz',1,2,3,4,5,6,7,8,9,10].map(x=>'circle-'+x),pts=['ring','target1','target2','target3','arrow0','arrow1','arrow2','arrow3','arrow4','pin','placemark2','flag-1','flag-2'];
const AZUL=['hut','dogs-offleash','boatlaunch','swimming','personal-watercraft','canoeing-1','river-rafting','lifepreserver','diving','info','fuel','drinking-water','electric-hookup','automobile','4wd','parked-car','drone','bathrooms','photo','binoc','firstaidplus','shelter-empty','camping','rangerstation2','ring','target1','arrow1','arrow2','pin','placemark2','flag-1','circle-h','circle-p'];
const CH=[...fixos,...[...rec,...abc,...pts].flatMap(n=>AZUL.includes(n)?[n+'_2',n+'_6']:[n+'_2'])];   // todos os símbolos; azul só nos usuais
/* PNG com paleta: o mesmo desenho, bem menor */
const T=new Uint32Array(256).map((_,n)=>{for(let k=0;k<8;k++)n=n&1?0xEDB88320^(n>>>1):n>>>1;return n>>>0}),crc=a=>{let c=~0>>>0;for(const b of a)c=T[(c^b)&255]^(c>>>8);return~c>>>0};
const bloco=(t,d)=>{const a=new Uint8Array(12+d.length),v=new DataView(a.buffer);v.setUint32(0,d.length);for(let i=0;i<4;i++)a[4+i]=t.charCodeAt(i);a.set(d,8);v.setUint32(8+d.length,crc(a.subarray(4,8+d.length)));return a};
async function compacta(bm,N){const c=document.createElement('canvas'),W=c.width=bm.width,H=c.height=bm.height,x=c.getContext('2d',{willReadFrequently:true});x.drawImage(bm,0,0);const p=x.getImageData(0,0,W,H).data,px=[],f=new Map();
 for(let i=0;i<p.length;i+=4){const a=Math.round(p[i+3]/17)*17,q=a?[0,1,2].map(k=>Math.round(p[i+k]/17)*17):[0,0,0],k=(q[0]<<24|q[1]<<16|q[2]<<8|a)>>>0;px.push(k);f.set(k,(f.get(k)||0)+1)}
 const pal=[...f].sort((a,b)=>b[1]-a[1]).slice(0,N).map(a=>a[0]),d=(a,b)=>{const u=s=>((a>>>s)&255)-((b>>>s)&255),w=Math.max(a&255,b&255)/255;return w*(u(24)**2+u(16)**2+u(8)**2)+2*((a&255)-(b&255))**2},m=new Map();
 f.forEach((_,k)=>{let j=0,e=1e9;pal.forEach((q,i)=>{const z=d(k,q);if(z<e){e=z;j=i}});m.set(k,j)});
 const L=Math.ceil(W/2)+1,raw=new Uint8Array(L*H);for(let y=0;y<H;y++)for(let i=0;i<W;i++)raw[y*L+1+(i>>1)]|=m.get(px[y*W+i])<<(i&1?0:4);
 const z=new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream('deflate'))).arrayBuffer()),h=new Uint8Array(13),v=new DataView(h.buffer);v.setUint32(0,W);v.setUint32(4,H);h[8]=4;h[9]=3;
 const P=new Uint8Array(pal.length*3),A=new Uint8Array(pal.length);pal.forEach((k,i)=>{P[i*3]=k>>>24;P[i*3+1]=k>>>16;P[i*3+2]=k>>>8;A[i]=k});
 const t=[new Uint8Array([137,80,78,71,13,10,26,10]),bloco('IHDR',h),bloco('PLTE',P),bloco('tRNS',A),bloco('IDAT',z),bloco('IEND',new Uint8Array(0))];let s='';t.forEach(a=>a.forEach(b=>s+=String.fromCharCode(b)));return btoa(s)}
const ANC={pin:[.5,1],placemark2:[.5,1],'flag-1':[.2,1],'flag-2':[.2,1],lookout:[.2,1],spot:[.5,.8],'heatsource-outside':[.4,.6]},IM={};
const fila=[...CH];await Promise.all([...Array(12)].map(async()=>{while(fila.length){const k=fila.shift();for(let t=0;;t++)try{const r=await fetch(BASE+k+'.png',{credentials:'omit'});if(!r.ok)throw new Error(k+' '+r.status);const bm=await createImageBitmap(await r.blob());IM[k]={w:bm.width/2*.75,h:bm.height/2*.75,d:await compacta(bm,/_\d$/.test(k)?8:16)};break}catch(e){if(t>3)throw e;await new Promise(s=>setTimeout(s,800))}}}));
const COR=[[0,0,0],[192,192,192],[255,0,0],[255,170,0],[240,240,0],[0,205,0],[0,0,255],[0,154,255],[162,0,255]];
const infos=ant=>[...COR.map((c,i)=>({value:'point_'+i,label:'',symbol:{type:'esriSMS',style:'esriSMSCircle',color:[...c,255],size:8,angle:0,xoffset:0,yoffset:0,outline:{type:'esriSLS',style:'esriSLSSolid',color:[255,255,255,255],width:.75}}})),
 ...CH.filter(k=>!ant||!/^pre-/.test(k)).map(k=>{const q=IM[k],a=ANC[k.replace(/_\d$/,'')]||[.5,.5];return{value:k,label:'',symbol:{type:'esriPMS',imageData:q.d,contentType:'image/png',width:q.w,height:q.h,angle:0,xoffset:+((.5-a[0])*q.w).toFixed(1),yoffset:+((a[1]-.5)*q.h).toFixed(1)}}})];
const EXPR="if($feature.tipo=='Equipe ao vivo'){ return IIf($feature.minutos<=15,'vivo','parado'); } var i=$feature.icone; if(IsEmpty(i)||i==''){ return 'ponto'; } if(Find('_',i)<0||Left(i,6)=='point_'){ return i; } var b=Replace(Left(i,Count(i)-2),'_p',''); var c=Right(i,1); return b+IIf((c=='6'||c=='7')&&IndexOf(['"+AZUL.join("','")+"'],b)>=0,'_6','_2');";
function muda(l){const ld=l.layerDefinition,di=ld.drawingInfo,re=di.renderer,eq=re.uniqueValueInfos.filter(u=>['vivo','parado','ponto'].includes(u.value));if(eq.length!==3)throw new Error('simbologia inesperada em '+l.title);
 for(const[n,a]of[['icone','Ícone'],['significado','Significado']])if(!ld.fields.some(f=>f.name===n))ld.fields.push({...ld.fields.find(f=>f.name==='simbolo'),name:n,alias:a});
 delete re.uniqueValueGroups;re.valueExpression=EXPR;re.valueExpressionTitle='Símbolo do CalTopo';re.uniqueValueInfos=[...eq,...infos(/anteriores/.test(l.title))];re.defaultSymbol=JSON.parse(JSON.stringify(eq.find(u=>u.value==='ponto').symbol));re.defaultLabel='Outro ponto';l.showLegend=false;
 di.labelingInfo.forEach(x=>{x.labelExpressionInfo.expression="IIf($feature.tipo=='Equipe ao vivo',$feature.nome,'')";x.symbol.font.size=8;x.symbol.haloSize=1});
 const p=l.popupInfo,el=p.popupElements.find(e=>e.type==='expression'&&/var h=aviso\+quando\(/.test(e.expressionInfo?.expression||''));
 if(el){el.expressionInfo.expression=el.expressionInfo.expression.replace('var h=aviso+quando(',"var sg=\"\"; if(!IsEmpty($feature.significado)&&$feature.significado!=\"\"){ sg=\"<p style='margin:0 0 6px 0;font-size:16px'><b>\"+$feature.significado+\"</b></p>\"; }\nvar h=aviso+sg+quando(");p.fieldInfos.push({fieldName:'significado',label:'significado',visible:false,isEditable:false})}
 else{p.expressionInfos=(p.expressionInfos||[]).concat({name:'oque',title:'O que é',expression:"if($feature.tipo=='Equipe ao vivo'){ return 'Equipe ao vivo'; } return IIf(IsEmpty($feature.significado)||$feature.significado=='','Ponto marcado',$feature.significado);",returnType:'string'});
  const tr=a=>(a||[]).forEach(f=>{if(f.fieldName==='tipo'){f.fieldName='expression/oque';f.label='O que é'}});p.popupElements.forEach(e=>tr(e.fieldInfos));tr(p.fieldInfos)}}
const antes=n=>R(S+'content/items/'+DESP+'/resources/backup/antes_icones_caltopo_'+n+'.json'),atual=id=>R(S+'content/items/'+id+'/data',{z:Date.now()});
const novo=async n=>{const d=await antes(n);let q=0;(function w(ls){ls.forEach(l=>{if(/^CalTopo - Pontos/.test(l.title)){muda(l);q++}if(l.layers)w(l.layers)})})(d.operationalLayers);if(q!==2)throw new Error('camadas: '+q);return d};
const grava=async(id,d)=>{const g=await R(S+'content/users/'+DONO+'/items/'+id+'/update',{text:JSON.stringify(d).replace(/[<>&]/g,c=>'\\u00'+c.charCodeAt(0).toString(16))},1);return[g.success,JSON.stringify(await atual(id))===JSON.stringify(d)]};
return{IDS,CH,IM,EXPR,infos,antes,atual,novo,grava,rq,R}})();

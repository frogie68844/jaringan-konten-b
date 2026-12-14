(()=>{const {W,H,layout,drawLines,photo,plain,mk}=RK;const imgs={};
function bg(ctx){if(imgs.latar){const im=imgs.latar,sc=Math.max(W/im.width,H/im.height);ctx.drawImage(im,(W-im.width*sc)/2,(H-im.height*sc)/2,im.width*sc,im.height*sc)}
  else{ctx.fillStyle="#2B2B2E";ctx.fillRect(0,0,W,H)}}
const A={latar:"./assets/kicauonline/latar.jpg",logo:"./assets/kicauonline/logo.png",canva:"./fonts/inter-700.woff2",arial:"./fonts/arial.ttf"};
const LBL='KCanva,"Canva Sans",Montserrat,sans-serif',WM='KArial,Arial,Helvetica,sans-serif';
function titleCase(t){return t.split(/(\s+)/).map(w=>{if(/^\s+$/.test(w))return w;
  const core=w.replace(/[^\p{L}\d]/gu,"");if(core.length>1&&core===core.toUpperCase()&&/\p{L}/u.test(core))return w;
  return w.split("-").map(p=>p.replace(/^([^\p{L}\d]*)(\p{L})/u,(a,b,c)=>b+c.toUpperCase())).join("-")}).join("")}
function render(ctx,s,i){
  s.warn=[];ctx.clearRect(0,0,W,H);bg(ctx);ctx.textBaseline="alphabetic";
  if(s.type==="cover"){
    photo(ctx,s,66,77.4,963,643.9);
    if(imgs.logo)((im,x,y,w,h,al=0.5)=>{const iw=im.naturalWidth||im.width||1,ih=im.naturalHeight||im.height||1,sc=Math.min(w/iw,h/ih),dw=iw*sc,dh=ih*sc;ctx.drawImage(im,x+(w-dw)*al,y+(h-dh)/2,dw,dh)})(imgs.logo,66,746.9,150.6,67.5,0);
    const g=ctx.createLinearGradient(75.8,0,1029,0);g.addColorStop(0,"#FF3131");g.addColorStop(1,"#FF914D");
    ctx.fillStyle=g;ctx.fillRect(75.8,887.8,953.2,331.9);ctx.fillStyle="#fff";ctx.fillRect(66,867,948,336.1);
    const L=layout(ctx,plain(s.text),924,65.3,700);const n=L.lines.length;
    if(n>4)s.warn.push(["x",`Judul ${n} baris, keluar dari kotak putih. Maksimal 4 baris.`]);
    ctx.save();ctx.beginPath();ctx.rect(66,867,948,336.1);ctx.clip();
    drawLines(ctx,L,77.9,881.1,73.2,65.3,{n:"#111111",s:"#111111",r:"#111111"});ctx.restore();
    ctx.font=`30px ${WM}`;ctx.fillStyle="#fff";ctx.textAlign="center";ctx.fillText("kicau.online",949.8,1283.5);ctx.textAlign="left";
    const t=plain(s.text).trim(),c=t.length,wd=t?t.split(/\s+/).length:0;
    s.warn.push([c>90?"x":"",`Judul ${c} karakter (plafon 90)`]);
    s.warn.push([wd<12||wd>15?"w":"",`Judul ${wd} kata (ideal 12 sampai 15)`]);
    if(t&&t.split(/\s+/).some(w=>/^[a-z]/.test(w.replace(/^[^\p{L}\d]+/u,""))))s.warn.push(["w","Ada kata yang belum berawal kapital. Tekan Jadikan Kapital Awal Kata."]);
  }else if(s.type==="isiA"||s.type==="isiB"){
    const A2=s.type==="isiA",tx=108,ty=A2?85:102,minTop=A2?945.4:1023.6,at=[s.nama.trim(),s.jab.trim()].filter(Boolean).join(", ");
    // ukuran huruf mengikuti ruang di atas foto: 40 px, turun bertahap sampai 34 px bila perlu
    let fs=40,lh,L,n,bottom,AL=null;
    for(;;){lh=fs*1.4;L=layout(ctx,s.text,864,fs,400);n=L.lines.length;bottom=ty+n*lh;
      if(at){AL=layout(ctx,"***"+at+"***",864,fs*0.75,700);bottom+=20+AL.lines.length*fs*0.75*1.35}
      if(bottom+56<=minTop||fs<=34)break;fs-=2}
    const top=Math.max(480,Math.min(minTop,bottom+56));
    const px=A2?-30.9:0,pw=A2?1110.9:1080,pb=A2?1406.1:1350;
    photo(ctx,s,px,top,pw,pb-top);
    drawLines(ctx,L,tx,ty,lh,fs,{n:"#FFFFFF",s:"#FFCC00",r:"#FFFFFF"});
    if(AL)drawLines(ctx,AL,tx,ty+n*lh+20,fs*0.75*1.35,fs*0.75,{n:"#FFCC00",s:"#FFCC00",r:"#FFCC00"});
    if(bottom+56>minTop)s.warn.push(["x",`Teks ${n} baris menabrak foto walau huruf sudah 34 px. Pangkas naskahnya.`]);
    else if(fs<40)s.warn.push(["w",`Teks ${n} baris, huruf diperkecil otomatis ke ${fs} px supaya tidak menabrak foto.`]);
    else if(!A2&&n>15)s.warn.push(["w",`Teks ${n} baris, batas aman 16. Sisakan satu baris.`]);
    else s.warn.push(["",`Teks ${n} baris${at?", dengan baris atribusi":""}, foto setinggi ${Math.round(pb-top)} px`]);
  }else{
    const fs=60,lh=84,L=layout(ctx,s.text,864,fs,700),n=L.lines.length,bottom=100+n*lh;
    photo(ctx,s,0,715.4,1080,926);
    drawLines(ctx,L,108,100,lh,fs,{n:"#FFFFFF",s:"#FFCC00",r:"#FFFFFF"});
    if(bottom>715.4)s.warn.push(["x",`Kutipan ${n} baris menabrak foto. Maksimal 7 baris.`]);
    if(s.nama.trim()){
      ctx.font=`700 40px ${LBL}`;const wrap=t=>{const out=[];let l="";for(const w of t.split(/\s+/)){const tt=l?l+" "+w:w;if(ctx.measureText(tt).width>403.3&&l){out.push(l);l=w}else l=tt}if(l)out.push(l);return out};
      const nm=wrap(s.nama.trim()),jb=s.jab.trim()?wrap(s.jab.trim().replace(/:\s*$/,"")):[],all=[...nm.map(t=>[t,"#111111"]),...jb.map(t=>[t,"#E02B2B"])];
      const bh=Math.max(104,24+all.length*48);ctx.fillStyle="#fff";ctx.fillRect(544.7,731.2,451.3,bh);
      ctx.textAlign="center";all.forEach(([t,c],k)=>{ctx.fillStyle=c;ctx.fillText(t,770.35,731.2+12+k*48+38)});ctx.textAlign="left";
      if(nm.length>1)s.warn.push(["w","Nama narasumber melipat dua baris."]);
    }else s.warn.push(["",`Tanpa label narasumber (pesan kunci)`]);
  }
  if(!s.photo)s.warn.push(["x","Foto belum dipasang"]);
  if(!s.text.trim())s.warn.push(["x","Teks masih kosong"]);
}
function mapAll(sl,meta,fotos){
  let isi=0;
  return sl.map((x,i)=>{const p=RK.parseSlide(x,i,sl.length);
    if(i===0){const t=(!p.body||/^\[judul\]$/i.test(p.body))?(meta.JUDUL||""):p.body;return mk("cover",titleCase(plain(t)))}
    const quoteOnly=/^["“]/.test(p.segs[0]||"")&&p.segs.length===1;let type;
    if((p.last&&(p.fld.atribusi||quoteOnly))||/kutip|label/.test(p.note))type="kutip";
    else if(/slide 2/.test(p.note))type="isiA";
    else if(/slide 3/.test(p.note))type="isiB";
    else type=isi%2?"isiB":"isiA";
    if(type!=="kutip")isi++;
    const s=mk(type,p.text);
    if(p.fld.atribusi){const q=p.fld.atribusi.split(/\s*\/\s*/);s.nama=q[0]||"";s.jab=q.slice(1).join(", ")}
    return s})}
RK.register({...{id:"kicauonline",name:"kicauonline",kit:"16d",hashtag:"#kicauonline",format:"A",fam:"Montserrat",metrics:{asc:.968,cont:1.219},
  accent:"#FFCC00",accent2:"#FF3131",
  types:[["cover","Cover"],["isiA","Isi, foto bawah lebar (bentuk slide 2)"],["isiB","Isi, foto bawah rata (bentuk slide 3)"],["kutip","Kutipan atau pesan kunci"]],
  names:{cover:"Cover",isiA:"Isi",isiB:"Isi",kutip:"Kutipan"},defaults:["cover","isiA","isiB","kutip"],closing:["kutip"],newIsi:k=>k%2?"isiB":"isiA",
  markHint:"Apit dengan <b>**dua bintang**</b> untuk sorot kuning tebal, dengan <b>***tiga bintang***</b> untuk tebal miring putih. Baris kosong memisah alinea."},
  assets:A,fontCss:`@font-face{font-family:KCanva;font-weight:700;src:url(${A.canva})}@font-face{font-family:KArial;src:url(${A.arial})}`,fontLoads:["700 40px KCanva","30px KArial"],imgs,render,mapAll,
  ui:s=>({text:s.type==="cover"?"Judul cover":s.type==="kutip"?"Kutipan atau pesan kunci":"Teks isi",lbl:s.type==="kutip"?["Nama narasumber","Jabatan"]:/^isi/.test(s.type)?["Atribusi kutipan, nama (opsional)","Jabatan"]:null,tcase:s.type==="cover"?"Jadikan Kapital Awal Kata":null}),tcase:s=>{s.text=titleCase(s.text)}});
})();

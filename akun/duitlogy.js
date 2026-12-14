(()=>{const {W,H,layout,photo,plain,mk}=RK;const imgs={};
// duitlogy, kit 16o: kertas, toska, serif; kurung di bawah judul, rantai kepemilikan tiga simpul, kotak mode MENAHAN kunyit, penutup tinta
const A={r4:"./fonts/dejavuserif-400.ttf",r7:"./fonts/dejavuserif-700.ttf",r7i:"./fonts/dejavuserif-700i.ttf"};
const F="KDLSerif",BG="#F1F3F0",TX="#14262B",TS="#0E8F87",KY="#E2A03F",ink=a=>`rgba(20,38,43,${a})`,kert=a=>`rgba(241,243,240,${a})`,tos=a=>`rgba(14,143,135,${a})`,kun=a=>`rgba(226,160,63,${a})`;
const MET={};function met(ctx,w){if(MET[w])return MET[w];ctx.save();ctx.font=`${w} 100px ${F}`;const m=ctx.measureText("Hg");ctx.restore();
  return MET[w]=m.fontBoundingBoxAscent?{asc:m.fontBoundingBoxAscent/100,cont:(m.fontBoundingBoxAscent+m.fontBoundingBoxDescent)/100}:{asc:.95,cont:1.2}}
function drawL(ctx,L,x,y,lh,fs,col,w=400){const m=met(ctx,w);L.lines.forEach((ln,i)=>{if(!ln)return;const by=y+i*lh+(lh-m.cont*fs)/2+m.asc*fs;let tx=x;
  for(const sg of ln){ctx.font=L.fonts[sg.s];ctx.fillStyle=col[sg.s];ctx.fillText(sg.t,tx,by);tx+=sg.w}})}
function one(ctx,t,x,y,h,fs,w,col,ls=0,align="left",bw=0){ctx.letterSpacing=ls+"px";ctx.font=`${w} ${fs}px ${F}`;const m=met(ctx,w);ctx.fillStyle=col;ctx.textAlign=align;
  ctx.fillText(t,align==="right"?x+bw:align==="center"?x+bw/2:x,y+(h-m.cont*fs)/2+m.asc*fs);const tw=ctx.measureText(t).width;ctx.textAlign="left";ctx.letterSpacing="0px";return tw}
// wordmark duitlogy dengan kurung di bawah "duit"
function wm(ctx,x,y,width,col){ctx.font=`700 100px ${F}`;const a=ctx.measureText("duit").width,tot=ctx.measureText("duitlogy").width,fs=100*width/tot,m=met(ctx,700),by=y+m.asc*fs;
  ctx.font=`700 ${fs}px ${F}`;ctx.fillStyle=col;ctx.fillText("duitlogy",x,by);const aw=a*fs/100,yb=by+(m.cont-m.asc)*fs*0.55+0.13*fs;
  ctx.strokeStyle=TS;ctx.lineWidth=0.048*fs;ctx.lineJoin="round";ctx.beginPath();ctx.moveTo(x+2,yb-0.11*fs);ctx.lineTo(x+2,yb);ctx.lineTo(x+aw-2,yb);ctx.lineTo(x+aw-2,yb-0.11*fs);ctx.stroke()}
function kurung(ctx,y){ctx.strokeStyle=TS;ctx.lineWidth=10;ctx.lineJoin="round";ctx.lineCap="round";ctx.beginPath();ctx.moveTo(77,y+5);ctx.lineTo(77,y+27);ctx.lineTo(1003,y+27);ctx.lineTo(1003,y+5);ctx.stroke()}
function mark(ctx,x,y,w){const k=w/94;ctx.save();ctx.translate(x-13*k,y-13*k);ctx.scale(k,k);ctx.strokeStyle=TS;ctx.lineWidth=11;ctx.lineCap="round";ctx.beginPath();ctx.moveTo(60,30);ctx.lineTo(60,60);ctx.lineTo(30,90);ctx.moveTo(60,60);ctx.lineTo(90,90);ctx.stroke();
  ctx.fillStyle=BG;[[60,30],[30,90],[90,90]].forEach(([a,b])=>{ctx.beginPath();ctx.arc(a,b,13,0,Math.PI*2);ctx.fill()});ctx.restore()}
function pil(ctx,t,top,bg,fg){if(!t)return;t=t.toUpperCase();ctx.letterSpacing=(0.1*21)+"px";ctx.font=`700 21px ${F}`;const tw=ctx.measureText(t).width;ctx.letterSpacing="0px";
  const w=Math.min(520,tw+44),x=1008-w;ctx.fillStyle=bg;ctx.beginPath();ctx.roundRect(x,top,w,44,22);ctx.fill();one(ctx,t,x+22,top,44,21,700,fg,0.1*21)}
const TXT={n:TX,s:TS,r:TX};
function isi(ctx,s,t,x,y,w,lim,fs0=40,lhr=1.35,col=TXT,label="Teks"){let fs=fs0,L,n,b;for(;;){L=layout(ctx,t,w,fs,400,F);n=L.lines.length;b=y+n*fs*lhr;if(b<=lim||fs<=fs0-6)break;fs-=2}
  drawL(ctx,L,x,y,fs*lhr,fs,col);if(b>lim)s.warn.push(["x",`${label} ${n} baris menabrak elemen di bawahnya. Pangkas naskahnya.`]);else if(fs<fs0)s.warn.push(["w",`${label} ${n} baris, huruf diperkecil otomatis ke ${fs} px.`]);else s.warn.push(["",`${label} ${n} baris`]);return{n,bottom:b}}
function judul(ctx,s,t,y,fs=46){const L=layout(ctx,plain(t),936,fs,700,F);for(const k in L.fonts)L.fonts[k]=`700 ${fs}px ${F}`;drawL(ctx,L,72,y,fs*1.26,fs,{n:TX,s:TX,r:TX},700);if(L.lines.length>2)s.warn.push(["w","Judul kecil lebih dari dua baris."]);return y+L.lines.length*fs*1.26}
const items=s=>s.blok.split(/\n+/).map(v=>v.trim()).filter(Boolean);
const paras=s=>s.text.split(/\n\s*\n/).map(v=>v.trim()).filter(Boolean);
const sp=(t,d)=>{const m=plain(t).match(/^(.+?):\s*(.+)$/);return m?[m[1].trim(),m[2].trim()]:[d,plain(t)]};
const dok=(ctx,s,y,col,need=true)=>{const d=s.srcl.trim();if(d){const L=layout(ctx,d,936,22,400,F);drawL(ctx,L,72,y,30,22,{n:col,s:col,r:col});if(L.lines.length>2)s.warn.push(["w","Baris dokumen atau sumber lebih dari dua baris."])}else if(need)s.warn.push(["x","Baris dokumen kosong: sebut jenis dokumen sumbernya (laporan tahunan, keterbukaan informasi, akta)."])};
const LARANG=s=>{if(/\b(diam-diam|dikuasai|menguasai|konspirasi|cuan|gaskeun|anjay|wkwk)\b|selama ini kita dibohongi/i.test(s.text+" "+s.blok))s.warn.push(["x","Ada kosakata menuduh atau gaya alay yang dilarang untuk duitlogy."])};
function render(ctx,s,i){
  s.warn=[];ctx.clearRect(0,0,W,H);ctx.textBaseline="alphabetic";ctx.letterSpacing="0px";
  if(s.type==="tutup"){
    ctx.fillStyle=TX;ctx.fillRect(0,0,W,H);mark(ctx,72,80,100);pil(ctx,s.text2.trim(),84,TS,BG);const ps=paras(s);
    let fs=64,L,n;for(;;){L=layout(ctx,plain(ps[0]||""),936,fs,700,F);for(const k in L.fonts)L.fonts[k]=`700 ${fs}px ${F}`;n=L.lines.length;if(n*fs*1.25<=540||fs<=50)break;fs-=2}
    drawL(ctx,L,72,880-n*fs*1.25,fs*1.25,fs,{n:BG,s:BG,r:BG},700);kurung(ctx,920);
    if(ps[1]){const AL=layout(ctx,ps.slice(1).join(" "),936,34,400,F);drawL(ctx,AL,72,990,46,34,{n:kert(.88),s:"#5FD0C7",r:kert(.88)});if(990+AL.lines.length*46>1120)s.warn.push(["x","Alinea penutup kedua lebih dari dua baris."])}
    dok(ctx,s,1130,kert(.6),false);wm(ctx,72,1226,230,BG);
    if(n*fs*1.25>540)s.warn.push(["x",`Pernyataan penutup ${n} baris walau sudah 50 px. Pangkas.`]);else if(fs<64)s.warn.push(["w",`Pernyataan penutup ${n} baris, huruf diperkecil otomatis ke ${fs} px.`]);else s.warn.push(["",`Penutup ${n} baris`]);
    if(/boikot/i.test(s.text))s.warn.push(["x","duitlogy tidak mengajak memboikot."]);LARANG(s);return}
  ctx.fillStyle=BG;ctx.fillRect(0,0,W,H);wm(ctx,72,58,230,TX);pil(ctx,s.text2.trim(),54,TS,BG);
  if(s.type==="cover"){
    ctx.letterSpacing="-1px";const t=plain(s.text).trim(),L=layout(ctx,t,936,64,700,F);for(const k in L.fonts)L.fonts[k]=`700 64px ${F}`;const n=L.lines.length;drawL(ctx,L,72,630-n*78,78,64,{n:TX,s:TX,r:TX},700);ctx.letterSpacing="0px";
    kurung(ctx,664);const d=(s.nama||"").trim();if(d){if(one(ctx,d,72,726,30,22,400,ink(.62))>936)s.warn.push(["x","Baris dokumen cover lebih dari satu baris."])}else s.warn.push(["x","Baris dokumen cover kosong (wajib), misalnya Dari laporan tahunan 2025."]);
    photo(ctx,s,0,820,1080,400);if(s.srcl.trim())one(ctx,s.srcl.trim(),72,1248,24,20,400,ink(.5));
    if(630-n*78<150)s.warn.push(["x",`Judul ${n} baris, naik menabrak kop.`]);else s.warn.push(["",`Judul ${n} baris`]);
    const c=t.length,wd=t?t.split(/\s+/).length:0;s.warn.push([c>109?"x":"",`Judul ${c} karakter (plafon 109)`]);s.warn.push([wd<12||wd>15?"w":"",`Judul ${wd} kata (ideal 12 sampai 15)`]);
    if(!s.photo)s.warn.push(["x","Foto belum dipasang"]);
  }else if(s.type==="isi"){
    isi(ctx,s,s.text,72,196,936,770);photo(ctx,s,0,800,1080,420);if(s.srcl.trim())one(ctx,s.srcl.trim(),72,1248,24,20,400,kert(.85));if(!s.photo)s.warn.push(["x","Foto belum dipasang"]);
  }else if(s.type==="rantai"){
    const ps=paras(s),it=items(s);judul(ctx,s,ps[0]||"",196);
    ctx.save();ctx.translate(72,330);ctx.strokeStyle=tos(.55);ctx.lineWidth=8;ctx.lineCap="round";ctx.beginPath();ctx.moveTo(468,130);ctx.lineTo(468,190);ctx.moveTo(168,190);ctx.lineTo(768,190);ctx.moveTo(168,190);ctx.lineTo(168,250);ctx.moveTo(768,190);ctx.lineTo(768,250);ctx.stroke();ctx.restore();
    const node=(x,y,w,t,d,induk)=>{const [r,nm]=sp(t,d);ctx.fillStyle=induk?TS:BG;ctx.beginPath();ctx.roundRect(x,y,w,130,18);ctx.fill();if(!induk){ctx.strokeStyle=tos(.45);ctx.lineWidth=3;ctx.beginPath();ctx.roundRect(x+1.5,y+1.5,w-3,127,16.5);ctx.stroke()}
      one(ctx,r.toUpperCase(),x,y+20,26,19,700,induk?kert(.72):ink(.72),0.1*19,"center",w);let f=38;ctx.font=`700 ${f}px ${F}`;const tw=ctx.measureText(nm).width;if(tw>w-40)f=Math.max(26,Math.floor(38*(w-40)/tw));one(ctx,nm,x,y+56,50,f,700,induk?BG:TX,0,"center",w);
      if(nm.length>20)s.warn.push(["w",`Nama simpul "${nm}" panjang (lebih dari 20 huruf), huruf diperkecil.`])};
    node(300,330,480,it[0]||"",'Induk',true);node(72,580,400,it[1]||"",'Merek');node(608,580,400,it[2]||"",'Merek');
    if(it.length<3)s.warn.push(["x","Rantai butuh tiga baris: induk / merek kiri / merek kanan, masing-masing peran: nama."]);if(it.length>3)s.warn.push(["w","Hanya tiga simpul yang digambar."]);
    let y=756;if(s.nama.trim()){const DL=layout(ctx,plain(s.nama),872,32,700,F);for(const k in DL.fonts)DL.fonts[k]=`700 32px ${F}`;const bh=Math.max(150,32+28+14+DL.lines.length*42+30);
      ctx.fillStyle=tos(.10);ctx.beginPath();ctx.roundRect(72,756,936,bh,16);ctx.fill();one(ctx,"DIBACA DARI",104,788,28,20,700,TS,0.12*20);drawL(ctx,DL,104,830,42,32,{n:TX,s:TX,r:TX},700);y=756+bh}
    if(ps[1]){const RL=layout(ctx,ps.slice(1).join(" "),936,34,400,F);const ry=Math.max(952,y+40);drawL(ctx,RL,72,ry,46,34,TXT);if(ry+RL.lines.length*46>1220)s.warn.push(["x","Riwayat terlalu panjang, menabrak baris dokumen."])}
    dok(ctx,s,1240,ink(.62));s.warn.push(["","Rantai kepemilikan tiga simpul"]);
  }else if(s.type==="menahan"){
    const ps=paras(s),it=items(s).map(v=>plain(v));judul(ctx,s,ps[0]||"",196);if(ps[1]){const TL=layout(ctx,ps[1],936,34,400,F);drawL(ctx,TL,72,340,46,34,TXT);if(340+TL.lines.length*46>540)s.warn.push(["x","Teks di atas kotak lebih dari empat baris."])}
    const NL=layout(ctx,it[1]||"",872,36,700,F);for(const k in NL.fonts)NL.fonts[k]=`700 36px ${F}`;const SL=layout(ctx,it[2]||"",872,28,400,F),bh=Math.max(300,40+28+18+NL.lines.length*48+16+SL.lines.length*38+40);
    ctx.fillStyle=kun(.10);ctx.beginPath();ctx.roundRect(72,560,936,bh,18);ctx.fill();ctx.strokeStyle=kun(.55);ctx.lineWidth=3;ctx.beginPath();ctx.roundRect(73.5,561.5,933,bh-3,16.5);ctx.stroke();
    one(ctx,(it[0]||"Keterangan resmi").toUpperCase(),104,600,28,20,700,"#A9762A",0.1*20);drawL(ctx,NL,104,646,48,36,{n:TX,s:TX,r:TX},700);drawL(ctx,SL,104,646+NL.lines.length*48+16,38,28,{n:ink(.75),s:ink(.75),r:ink(.75)});
    if(560+bh>900)s.warn.push(["x","Kotak mode MENAHAN terlalu tinggi."]);if(it.length<3)s.warn.push(["x","Blok butuh tiga baris: label / apa yang terjadi / sektor atau keterangan resmi."]);
    if(ps[2]){const PL=layout(ctx,ps.slice(2).join(" "),936,34,400,F);drawL(ctx,PL,72,920,46,34,TXT);if(920+PL.lines.length*46>1220)s.warn.push(["x","Kalimat penutup terlalu panjang."])}
    dok(ctx,s,1240,ink(.62),false);if(!s.srcl.trim())s.warn.push(["x","Sumber keterangan resmi kosong. Kabar buruk korporasi wajib bersumber resmi."]);
    if(/\b(ternyata|wkwk|eh)\b|!/i.test(s.text))s.warn.push(["x","Mode MENAHAN: tanpa punchline, tanpa nada eh ternyata, tanpa tanda seru."]);s.warn.push(["","Mode MENAHAN"]);
  }
  LARANG(s);if(!s.text.trim())s.warn.push(["x","Teks masih kosong"]);
}
function mapAll(sl,meta,fotos){
  const tipe=(meta.TIPE||"").replace(/\s*\(.*\)\s*$/,"").trim();
  return sl.map((x,i)=>{const p=RK.parseSlide(x,i,sl.length);let segs=p.segs.slice();
    const take=re=>{const j=segs.findIndex(v=>re.test(v));if(j<0)return"";const v=segs[j].replace(re,"").trim();segs.splice(j,1);return v};
    const pl=take(/^Pil\s*:\s*/i),dk=take(/^Dok(?:umen)?\s*:\s*/i),db=take(/^Dibaca dari\s*:\s*/i);
    if(i===0){const t=(!segs.length||/^\[judul\]$/i.test(segs[0]))?(meta.JUDUL||""):segs.join(" ");const s=mk("cover",plain(t));s.text2=pl||tipe;s.nama=dk||p.fld.sumber||"";return s}
    let type;if(p.blok)type=/menahan|tahan/.test(p.blok)?"menahan":"rantai";else if(p.last&&!p.foto)type="tutup";else type="isi";
    
    if(p.fld.penutup)segs.push(p.fld.penutup);const s=mk(type,segs.join("\n\n"));s.text2=pl;if(type==="rantai")s.nama=db;else if(db)s.text+="\n\n"+db;
    if(p.fld.blok)s.blok=p.fld.blok.split(/\s+\/\s+/).map(v=>v.trim()).filter(Boolean).join("\n");
    s.srcl=dk||(p.fld.sumber?(/^sumber/i.test(p.fld.sumber)?p.fld.sumber:"Sumber: "+p.fld.sumber):"");
    return s})}
RK.register({id:"duitlogy",name:"duitlogy",kit:"16o",hashtag:"#duitlogy",format:"A",fam:F,metrics:{asc:.95,cont:1.2},accent:TS,accent2:KY,
  types:[["cover","Cover dengan kurung dan baris dokumen"],["isi","Isi dengan foto"],["rantai","Rantai kepemilikan (blok)"],["menahan","Mode MENAHAN (blok)"],["tutup","Penutup tinta, pernyataan"]],
  names:{cover:"Cover",isi:"Isi",rantai:"Rantai",menahan:"Menahan",tutup:"Penutup"},defaults:["cover","isi","isi","tutup"],closing:["tutup"],newIsi:()=>"isi",
  markHint:"Apit dengan <b>**dua bintang**</b> untuk kata kunci toska tebal, dengan <b>***tiga bintang***</b> untuk istilah resmi tebal miring. Kata ternyata hanya untuk hal yang ada sumbernya. Baris kosong memisah alinea.",
  assets:{},fontCss:`@font-face{font-family:${F};font-weight:400;src:url(${A.r4})}@font-face{font-family:${F};font-weight:700;src:url(${A.r7})}@font-face{font-family:${F};font-weight:700;font-style:italic;src:url(${A.r7i})}`,
  fontLoads:[`400 40px ${F}`,`700 64px ${F}`,`italic 700 40px ${F}`],imgs,render,mapAll,
  ui:s=>({t2:"Pil kanan atas (opsional)",lbl:s.type==="cover"?["Baris dokumen (wajib)","(tidak dipakai)"]:s.type==="rantai"?["Isi kotak DIBACA DARI","(tidak dipakai)"]:null,
    text:s.type==="cover"?"Judul cover (plafon 109 karakter)":s.type==="rantai"?"Alinea 1 judul, alinea 2 riwayat":s.type==="menahan"?"Alinea 1 judul, alinea 2 teks, alinea 3 apa yang terjadi berikutnya menurut keterangan resmi":s.type==="tutup"?"Alinea 1 pernyataan yang bisa diceritakan ulang, alinea 2 info praktis":"Teks isi",
    blok:s.type==="rantai"?"Tiga baris peran: nama, induk lalu dua merek, misalnya Induk: PT Contoh Tbk":s.type==="menahan"?"Tiga baris: label / apa yang terjadi / sektor atau keterangan resmi":null,
    src:s.type==="cover"||s.type==="isi"?"Kredit foto (opsional)":s.type==="rantai"?"Jenis dokumen sumber (wajib)":"Sumber atau jenis dokumen",file:/^(cover|isi)$/.test(s.type)}),tcase:null});
})();

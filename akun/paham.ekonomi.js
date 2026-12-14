(()=>{const {W,H,layout,photo,plain,mk}=RK;const imgs={};
// paham.ekonomi, kit 16m: hijau tinta, aksen kuning gading hanya untuk angka, bagan batang mulai nol, sandingan dua sumber, penutup bone
const A={r4:"./fonts/freesans-400.ttf",r7:"./fonts/freesans-700.ttf",r7i:"./fonts/freesans-700i.ttf"};
const F="KPESans",BG="#0C1D18",TX="#EDEAE3",AK="#E3B23C",PUD="#7E9A8E",bone=a=>`rgba(237,234,227,${a})`,ink=a=>`rgba(12,29,24,${a})`;
const MET={};function met(ctx,w){const k=w;if(MET[k])return MET[k];ctx.save();ctx.font=`${w} 100px ${F}`;const m=ctx.measureText("Hg");ctx.restore();
  const r=m.fontBoundingBoxAscent?{asc:m.fontBoundingBoxAscent/100,cont:(m.fontBoundingBoxAscent+m.fontBoundingBoxDescent)/100}:{asc:.95,cont:1.2};return MET[k]=r}
function drawL(ctx,L,x,y,lh,fs,col,w=400){const m=met(ctx,w);L.lines.forEach((ln,i)=>{if(!ln)return;const by=y+i*lh+(lh-m.cont*fs)/2+m.asc*fs;let tx=x;
  for(const sg of ln){ctx.font=L.fonts[sg.s];ctx.fillStyle=col[sg.s];ctx.fillText(sg.t,tx,by);tx+=sg.w}})}
function one(ctx,t,x,y,h,fs,w,col,ls=0,align="left",bw=0){ctx.letterSpacing=ls+"px";ctx.font=`${w} ${fs}px ${F}`;const m=met(ctx,w);ctx.fillStyle=col;ctx.textAlign=align;
  ctx.fillText(t,align==="right"?x+bw:align==="center"?x+bw/2:x,y+(h-m.cont*fs)/2+m.asc*fs);const tw=ctx.measureText(t).width;ctx.textAlign="left";ctx.letterSpacing="0px";return tw}
// wordmark paham.ekonomi: titik tengah diganti garis dasar pendek dengan titik kuning di atasnya
function wm(ctx,x,y,width,col,line){ctx.letterSpacing="-2.5px";ctx.font=`700 100px ${F}`;const a=ctx.measureText("paham").width,b=ctx.measureText("ekonomi").width,tot=a+32+b,fs=100*width/tot;
  const m=met(ctx,700),by=y+m.asc*fs;ctx.letterSpacing=(-0.025*fs)+"px";ctx.font=`700 ${fs}px ${F}`;ctx.fillStyle=col;ctx.fillText("paham",x,by);ctx.fillText("ekonomi",x+(a+32)*fs/100,by);ctx.letterSpacing="0px";
  const sx=x+a*fs/100;ctx.strokeStyle=line;ctx.lineWidth=0.055*fs;ctx.lineCap="round";ctx.beginPath();ctx.moveTo(sx+0.02*fs+0.0275*fs,by);ctx.lineTo(sx+0.30*fs-0.0275*fs,by);ctx.stroke();
  ctx.fillStyle=AK;ctx.beginPath();ctx.arc(sx+0.16*fs,by-0.19*fs,0.10*fs,0,Math.PI*2);ctx.fill()}
function mark(ctx,x,y,w,col){const k=w/105;ctx.save();ctx.translate(x-7.5*k,y-27*k);ctx.scale(k,k);ctx.strokeStyle=col;ctx.lineWidth=11;ctx.lineCap="round";ctx.beginPath();ctx.moveTo(13,97);ctx.lineTo(107,97);ctx.stroke();
  ctx.fillStyle=col;[[23,63,27],[50,46,44],[77,27,63]].forEach(([bx,byy,h])=>{ctx.beginPath();ctx.roundRect(bx,byy,20,h,7);ctx.fill()});ctx.restore()}
function pil(ctx,t,top,bg,fg){if(!t)return;t=t.toUpperCase();ctx.letterSpacing=(0.13*21)+"px";ctx.font=`700 21px ${F}`;const tw=ctx.measureText(t).width;ctx.letterSpacing="0px";
  const w=Math.min(560,tw+44),x=1008-w;ctx.fillStyle=bg;ctx.beginPath();ctx.roundRect(x,top,w,44,22);ctx.fill();one(ctx,t,x+22,top,44,21,700,fg,0.13*21)}
function kredit(ctx,s,t,col){if(!t)return;ctx.save();ctx.beginPath();ctx.rect(72,1236,936,40);ctx.clip();if(one(ctx,t,72,1244,26,20,400,col)>936*0.9)s.warn.push(["w","Kredit foto terlalu panjang."]);ctx.restore()}
const TXT={n:TX,s:AK,r:TX};
function isi(ctx,s,t,x,y,w,lim,fs0=40,lhr=1.3,col=TXT,label="Teks"){let fs=fs0,L,n,b;for(;;){L=layout(ctx,t,w,fs,400,F);n=L.lines.length;b=y+n*fs*lhr;if(b<=lim||fs<=fs0-6)break;fs-=2}
  drawL(ctx,L,x,y,fs*lhr,fs,col);if(b>lim)s.warn.push(["x",`${label} ${n} baris menabrak elemen di bawahnya. Pangkas naskahnya.`]);else if(fs<fs0)s.warn.push(["w",`${label} ${n} baris, huruf diperkecil otomatis ke ${fs} px.`]);else s.warn.push(["",`${label} ${n} baris`]);return{n,bottom:b}}
const items=s=>s.blok.split(/\n+|\s*(?:→|->|·)\s*/).map(v=>v.replace(/^\d+[.)]\s+/,"").trim()).filter(Boolean);
const num=t=>{const m=plain(t).replace(/\s/g,"").match(/-?[\d.]*,?\d+/);if(!m)return NaN;return parseFloat(m[0].replace(/\.(?=\d{3}(\D|$))/g,"").replace(",","."))};
const paras=s=>s.text.split(/\n\s*\n/).map(v=>v.trim()).filter(Boolean);
const AKSEN=s=>{if(/!/.test(plain(s.text)))s.warn.push(["w","Ada tanda seru. Nada paham.ekonomi tanpa tanda seru."]);if(/\b(anjlok|meroket|tembus|mencekik|waduh|parah|gila)\b/i.test(s.text))s.warn.push(["x","Ada diksi yang dilarang untuk paham.ekonomi (anjlok, meroket, tembus, mencekik, waduh, parah, gila)."])};
function render(ctx,s,i){
  s.warn=[];ctx.clearRect(0,0,W,H);ctx.textBaseline="alphabetic";ctx.letterSpacing="0px";
  if(s.type==="tutup"){
    ctx.fillStyle=TX;ctx.fillRect(0,0,W,H);mark(ctx,72,84,104,BG);pil(ctx,s.text2.trim(),84,BG,TX);
    let fs=60,L,n;for(;;){ctx.letterSpacing=(-fs/50)+"px";L=layout(ctx,plain(s.text),936,fs,700,F);for(const k in L.fonts)L.fonts[k]=`700 ${fs}px ${F}`;n=L.lines.length;if(n*fs*1.233<=620-46||fs<=48)break;fs-=2}
    const th=n*fs*1.233,top=950-th;ctx.fillStyle=AK;ctx.beginPath();ctx.roundRect(72,top-46,132,12,6);ctx.fill();drawL(ctx,L,72,top,fs*1.233,fs,{n:BG,s:BG,r:BG},700);ctx.letterSpacing="0px";
    ctx.fillStyle=ink(.18);ctx.fillRect(72,1012,936,2);const sb=s.srcl.trim();if(sb){const SL=layout(ctx,/^sumber/i.test(sb)?sb:"Sumber: "+sb,936,26,400,F);drawL(ctx,SL,72,1052,36,26,{n:ink(.72),s:ink(.72),r:ink(.72)});if(SL.lines.length>4)s.warn.push(["w","Baris sumber penutup terlalu panjang."])}
    else s.warn.push(["w","Baris sumber penutup kosong."]);
    wm(ctx,72,1224,300,BG,ink(.45));
    if(th>574)s.warn.push(["x",`Penutup ${n} baris walau huruf sudah 48 px. Pangkas.`]);else if(fs<60)s.warn.push(["w",`Penutup ${n} baris, huruf diperkecil otomatis ke ${fs} px.`]);else s.warn.push(["",`Penutup ${n} baris`]);
    if(/\b(ayo|yuk|segera|sebaiknya|harus)\b/i.test(s.text))s.warn.push(["w","Penutup paham.ekonomi berupa pertanyaan terbuka atau siapa yang menanggung, bukan ajakan atau nasihat."]);
    AKSEN(s);if(!s.text.trim())s.warn.push(["x","Teks masih kosong"]);return}
  ctx.fillStyle=BG;ctx.fillRect(0,0,W,H);wm(ctx,72,58,300,TX,bone(.45));pil(ctx,s.text2.trim(),54,AK,BG);
  if(s.type==="cover"){
    ctx.letterSpacing="-1.6px";const t=plain(s.text).trim(),L=layout(ctx,t,936,76,700,F);for(const k in L.fonts)L.fonts[k]=`700 76px ${F}`;const n=L.lines.length,top=640-n*86;
    drawL(ctx,L,72,top,86,76,{n:TX,s:TX,r:TX},700);ctx.letterSpacing="0px";ctx.fillStyle=AK;ctx.beginPath();ctx.roundRect(72,top-42,132,12,6);ctx.fill();
    photo(ctx,s,0,700,1080,520);kredit(ctx,s,s.srcl.trim(),bone(.45));
    if(n>5)s.warn.push(["x",`Judul ${n} baris, naik menabrak kop. Maksimal 5 baris.`]);else s.warn.push(["",`Judul ${n} baris`]);
    const c=t.length,wd=t?t.split(/\s+/).length:0;s.warn.push([c>140?"x":"",`Judul ${c} karakter (plafon 140)`]);s.warn.push([wd<12||wd>15?"w":"",`Judul ${wd} kata (ideal 12 sampai 15)`]);
    if(!s.photo)s.warn.push(["x","Foto belum dipasang"]);
  }else if(s.type==="isi"){
    isi(ctx,s,s.text,72,190,936,760);photo(ctx,s,0,790,1080,430);kredit(ctx,s,s.srcl.trim(),bone(.45));if(!s.photo)s.warn.push(["x","Foto belum dipasang"]);
  }else if(s.type==="bagan"){ // angka utama, definisi dan periode, lalu bagan batang mulai nol
    const it=items(s),head=plain(it[0]||""),hm=head.match(/^(-?[\d.,]+)\s*(.*)$/),angka=hm?hm[1]:head,sat=hm?hm[2]:"";
    let fs=150;ctx.letterSpacing="-4px";ctx.font=`700 ${fs}px ${F}`;let aw=ctx.measureText(angka).width;if(aw>936-260){fs=110;ctx.font=`700 ${fs}px ${F}`;aw=ctx.measureText(angka).width}ctx.letterSpacing="0px";
    const m=met(ctx,700),by=196+m.asc*fs;ctx.letterSpacing="-4px";ctx.fillStyle=AK;ctx.fillText(angka,72,by);ctx.letterSpacing="0px";if(sat){ctx.font=`400 46px ${F}`;ctx.fillStyle=TX;ctx.fillText(sat,72+aw+20,by-14)}
    if(fs<150)s.warn.push(["w","Angka utama panjang, diturunkan ke 110 px."]);if(!head)s.warn.push(["x","Angka utama kosong: butir pertama Blok berisi angka dan satuan, misalnya 2,49 persen"]);
    const r=isi(ctx,s,s.text,72,400,936,584,34,46/34,{n:bone(.86),s:AK,r:bone(.86)},"Definisi");
    const bars=it.slice(1).map(t=>{const em=/\*\*/.test(t),m=plain(t).match(/^(.+?):\s*(.+)$/);return m?{l:m[1],v:num(m[2]),raw:m[2],em}:{l:"",v:num(t),raw:plain(t),em}}).filter(b=>!isNaN(b.v));
    if(bars.length){ctx.fillStyle=bone(.05);ctx.beginPath();ctx.roundRect(72,592,936,530,18);ctx.fill();
      const k=Math.min(bars.length,4),mx=Math.max(...bars.slice(0,k).map(b=>b.v)),base=592+44+378,slot=840/k;
      ctx.fillStyle=bone(.35);ctx.fillRect(120,base,840,4);
      bars.slice(0,k).forEach((b,j)=>{const h=mx>0?Math.max(2,(b.v/mx)*(378-70)):2,x=120+slot*j+(slot-196)/2;ctx.fillStyle=b.em?AK:PUD;ctx.beginPath();ctx.roundRect(x,base-h,196,h,[10,10,0,0]);ctx.fill();
        one(ctx,b.raw,x,base-h-44,36,28,700,b.em?AK:TX,0,"center",196);one(ctx,b.l,x,base+22,30,24,400,bone(.62),0,"center",196)});
      one(ctx,"Sumbu mulai nol",120,1076,46,22,400,bone(.55));const sb=s.srcl.trim();
      if(sb){ctx.save();ctx.beginPath();ctx.rect(440,1076,520,46);ctx.clip();const tw=one(ctx,/^sumber/i.test(sb)?sb:"Sumber: "+sb,440,1076,46,22,400,bone(.55),0,"right",520);ctx.restore();if(tw>520)s.warn.push(["x","Sumber di kaki bagan terpotong. Singkat nama rilisnya, jangan buang periodenya."])}
      else s.warn.push(["x","Sumber dan periode bagan kosong. Wajib di bawah bagan."]);
      if(bars.length>4)s.warn.push(["w",`${bars.length} batang, hanya 4 yang muat.`]);if(bars.some(b=>b.v<0))s.warn.push(["w","Ada nilai negatif; bagan batang ini hanya untuk nilai positif."]);
      if(!bars.some(b=>b.em))s.warn.push(["","Semua batang hijau pudar (tidak ada batang yang disorot)."]);s.warn.push(["",`Bagan ${k} batang`]);
    }else s.warn.push(["","Kartu angka tanpa bagan"]);
    if(r.bottom>584)s.warn.push(["x","Definisi lebih dari empat baris."]);
  }else{ // sandingan dua sumber
    const ps=paras(s),it=items(s);ctx.letterSpacing="-1px";const JL=layout(ctx,plain(ps[0]||""),936,46,700,F);for(const k in JL.fonts)JL.fonts[k]=`700 46px ${F}`;drawL(ctx,JL,72,196,58,46,{n:TX,s:TX,r:TX},700);ctx.letterSpacing="0px";
    if(JL.lines.length>2)s.warn.push(["w","Judul kecil lebih dari dua baris."]);
    [0,1].forEach(k=>{const x=k?564:72,[lem,ang,per,met_]=it.slice(k*4,k*4+4);ctx.fillStyle=bone(.06);ctx.beginPath();ctx.roundRect(x,322,444,560,18);ctx.fill();ctx.strokeStyle=bone(.16);ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(x+.5,322.5,443,559,17.5);ctx.stroke();
      let y=322+38;ctx.save();ctx.beginPath();ctx.rect(x+36,322,372,560);ctx.clip();one(ctx,(lem||"").toUpperCase(),x+36,y,26,21,700,AK,0.13*21);y+=26+34;
      let fs=82;ctx.letterSpacing="-2px";ctx.font=`700 ${fs}px ${F}`;let tw=ctx.measureText(plain(ang||"")).width;if(tw>372){fs=Math.floor(82*372/tw);}ctx.letterSpacing="0px";one(ctx,plain(ang||""),x+36,y,fs,fs,700,TX,-2);y+=fs+10;
      const PL=layout(ctx,per||"",372,26,400,F);drawL(ctx,PL,x+36,y,34,26,{n:bone(.72),s:AK,r:bone(.72)});y+=PL.lines.length*34+34;ctx.fillStyle=bone(.18);ctx.fillRect(x+36,y,372,1);y+=26;
      one(ctx,"METODE",x+36,y,24,18,700,bone(.55),0.14*18);y+=34;const ML=layout(ctx,met_||"",372,24,400,F);drawL(ctx,ML,x+36,y,34,24,{n:bone(.86),s:AK,r:bone(.86)});ctx.restore();
      if(!met_)s.warn.push(["x",`Metode kartu ${k?"kanan":"kiri"} kosong. Tanpa metode, sandingan tidak dipakai.`]);if(y+ML.lines.length*34>882-38)s.warn.push(["x",`Isi kartu ${k?"kanan":"kiri"} melewati kartu. Pangkas metodenya.`])});
    if(it.length<8)s.warn.push(["x","Sandingan butuh delapan butir: lembaga / angka / periode / metode untuk kiri, lalu kanan."]);
    if(ps.length>1){const CL=layout(ctx,ps.slice(1).join(" "),936,34,400,F);drawL(ctx,CL,72,940,46,34,TXT);if(940+CL.lines.length*46>1170)s.warn.push(["x","Catatan bawah terlalu panjang."])}
    const sb=s.srcl.trim();if(sb)one(ctx,/^sumber/i.test(sb)?sb:"Sumber: "+sb,72,1180,30,22,400,bone(.62));else s.warn.push(["w","Baris sumber kosong."]);
    s.warn.push(["","Sandingan dua sumber"]);
  }
  AKSEN(s);if(!s.text.trim())s.warn.push(["x","Teks masih kosong"]);
}
function mapAll(sl,meta,fotos){
  const tipe=(meta.TIPE||"").replace(/\s*\(.*\)\s*$/,"").trim();
  return sl.map((x,i)=>{const p=RK.parseSlide(x,i,sl.length);let segs=p.segs.slice();
    const take=re=>{const j=segs.findIndex(v=>re.test(v));if(j<0)return"";const v=segs[j].replace(re,"").trim();segs.splice(j,1);return v};
    const pl=take(/^Pil\s*:\s*/i);
    if(i===0){const t=(!segs.length||/^\[judul\]$/i.test(segs[0]))?(meta.JUDUL||""):segs.join(" ");const s=mk("cover",plain(t));s.text2=pl||tipe;if(p.fld.sumber)s.srcl=p.fld.sumber;return s}
    let type;
    if(p.blok)type=/sanding|dua sumber/.test(p.blok)?"sanding":"bagan";
    else if(p.last&&!p.foto)type="tutup";
    else type="isi";
    const s=mk(type,segs.join("\n\n"));s.text2=pl;if(type==="tutup"&&p.fld.penutup)s.text=[s.text,p.fld.penutup].filter(Boolean).join(" ");
    if(p.fld.blok)s.blok=p.fld.blok.split(/\s+\/\s+|\s*(?:→|->|·)\s*/).map(v=>v.trim()).filter(Boolean).join("\n");
    if(p.fld.sumber)s.srcl=p.fld.sumber;
    return s})}
RK.register({id:"paham.ekonomi",name:"paham.ekonomi",kit:"16m",hashtag:"#pahamekonomi",format:"B",fam:F,metrics:{asc:.95,cont:1.2},accent:AK,accent2:"#2E6B5A",
  types:[["cover","Cover"],["isi","Isi dengan foto"],["bagan","Kartu angka dan bagan (blok)"],["sanding","Sandingan dua sumber (blok)"],["tutup","Penutup bone, pertanyaan terbuka"]],
  names:{cover:"Cover",isi:"Isi",bagan:"Bagan",sanding:"Sandingan",tutup:"Penutup"},defaults:["cover","bagan","isi","tutup"],closing:["tutup"],newIsi:()=>"isi",
  markHint:"Apit dengan <b>**dua bintang**</b> untuk angka kunci kuning gading tebal (aksen hanya menyentuh angka), dengan <b>***tiga bintang***</b> untuk istilah resmi tebal miring. Tanpa tanda seru. Baris kosong memisah alinea.",
  assets:{},fontCss:`@font-face{font-family:${F};font-weight:400;src:url(${A.r4})}@font-face{font-family:${F};font-weight:700;src:url(${A.r7})}@font-face{font-family:${F};font-weight:700;font-style:italic;src:url(${A.r7i})}`,
  fontLoads:[`400 40px ${F}`,`700 76px ${F}`,`italic 700 40px ${F}`],imgs,render,mapAll,
  ui:s=>({t2:"Pil kanan atas (opsional, huruf kapital otomatis)",text:s.type==="cover"?"Judul cover (plafon 140 karakter)":s.type==="bagan"?"Definisi dan periode angka, satu kalimat":s.type==="sanding"?"Alinea 1: judul kecil. Alinea 2: catatan bawah":s.type==="tutup"?"Pertanyaan terbuka tanpa alamat, atau siapa yang menanggung":"Teks isi",
    blok:s.type==="bagan"?"Baris 1: angka utama dan satuan (2,49 persen). Baris berikutnya batang: label: nilai, batang yang dibicarakan diapit **dua bintang**. Kosongkan batang kalau tanpa bagan.":s.type==="sanding"?"Delapan baris: lembaga / angka / periode / metode untuk kartu kiri, lalu kartu kanan.":null,
    src:s.type==="cover"||s.type==="isi"?"Kredit foto (opsional)":/^(bagan|sanding|tutup)$/.test(s.type)?"Sumber: lembaga, rilis, periode":null,file:/^(cover|isi)$/.test(s.type)}),tcase:null});
})();

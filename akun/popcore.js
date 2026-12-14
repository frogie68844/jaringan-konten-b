(()=>{const {W,H,layout,photo,plain,mk}=RK;const imgs={};
// popcore, kit 16l: tekstur gelap penuh, lencana heksagon, sorot hijau stabilo, tiga foto berjajar sebagai ciri khas
const A={g7:"./fonts/montserrat-700.woff2",o4:"./fonts/opensauce-400.woff2",o4i:"./fonts/opensauce-400i.woff2",o7:"./fonts/opensauce-700.woff2",o7i:"./fonts/opensauce-700i.woff2",o9:"./fonts/opensauce-900.woff2",bulat:"./assets/popcore/logo-bulat.png",latar:"./assets/popcore/latar.jpg"};
const F="KPopOS",G="KPopGotham",LIME="#D4FF00",HIJ="#82B92B",HIJ2="#70AA16",INK="#0B0B0D",TXT={n:"#FFFFFF",s:LIME,r:"#FFFFFF"},MUT="rgba(255,255,255,.72)";
let bulat=null;{const i=new Image();i.onload=()=>{bulat=i;RK.redraw&&RK.redraw()};i.src=A.bulat}
const MET={};function met(ctx,fam,w){const k=fam+w;if(MET[k])return MET[k];ctx.save();ctx.font=`${w} 100px ${fam}`;const m=ctx.measureText("Hg");ctx.restore();
  const r=m.fontBoundingBoxAscent?{asc:m.fontBoundingBoxAscent/100,cont:(m.fontBoundingBoxAscent+m.fontBoundingBoxDescent)/100}:{asc:.95,cont:1.25};return MET[k]=r}
function drawL(ctx,L,x,y,lh,fs,fam,col,w=400){const m=met(ctx,fam,w);
  L.lines.forEach((ln,i)=>{if(!ln)return;const by=y+i*lh+(lh-m.cont*fs)/2+m.asc*fs;let tx=x;
    for(const sg of ln){ctx.font=L.fonts[sg.s];ctx.fillStyle=col[sg.s];ctx.fillText(sg.t,tx,by);tx+=sg.w}})}
function one(ctx,t,x,y,h,fs,w,col,fam=F,ls=0,align="left",bw=0){ctx.letterSpacing=ls+"px";ctx.font=`${w} ${fs}px ${fam}`;const m=met(ctx,fam,w);ctx.fillStyle=col;ctx.textAlign=align;
  ctx.fillText(t,align==="center"?x+bw/2:x,y+(h-m.cont*fs)/2+m.asc*fs);const tw=ctx.measureText(t).width;ctx.textAlign="left";ctx.letterSpacing="0px";return tw}
function bg(ctx){ctx.fillStyle=INK;ctx.fillRect(0,0,W,H);if(imgs.latar)ctx.drawImage(imgs.latar,-135,0,1350,1350)}
function hex(ctx,x,y,col){const w=69.95,h=65.48,P=[[1,0],[1,.54545],[.55319,1],[0,1],[0,.44545],[.44043,0]];ctx.fillStyle=col;ctx.beginPath();P.forEach(([u,v],k)=>ctx[k?"lineTo":"moveTo"](x+u*w,y+v*h));ctx.closePath();ctx.fill()}
function kop(ctx,x=74.01,y=68.06,tx=167.67,ty=65.02,c1="#FFFFFF",ink="#FFFFFF"){hex(ctx,x,y,c1);hex(ctx,x+16.87,y,HIJ);one(ctx,"POP",tx,ty,33.4,30.36,700,ink,G);one(ctx,"CORE.ID",tx,ty+33.4,33.4,30.36,700,ink,G)}
function scrim(ctx){const g=ctx.createLinearGradient(0,0,0,200);g.addColorStop(0,"rgba(0,0,0,.55)");g.addColorStop(1,"rgba(0,0,0,0)");ctx.fillStyle=g;ctx.fillRect(0,0,W,200)}
// teks isi 38 px rata kiri, turun sampai 32 px bila menabrak
function isi(ctx,s,y,lim){let fs=38,L,n,bottom;
  for(;;){ctx.letterSpacing=(-0.01474*fs)+"px";L=layout(ctx,s.text,968.93,fs,400,F);n=L.lines.length;bottom=y+n*fs*1.26;if(bottom<=lim||fs<=32)break;fs-=2}
  drawL(ctx,L,55.54,y,fs*1.26,fs,F,TXT);ctx.letterSpacing="0px";
  if(bottom>lim)s.warn.push(["x",`Teks ${n} baris menabrak elemen di bawahnya walau huruf sudah 32 px. Pangkas naskahnya.`]);
  else if(fs<38)s.warn.push(["w",`Teks ${n} baris, huruf diperkecil otomatis ke ${fs} px.`]);else s.warn.push(["",`Teks ${n} baris`]);return{n,bottom}}
// label bawah: kredit (nama tebal + keterangan) atau era; mengembalikan tepi atasnya
function bawah(ctx,s){const era=s.text2.trim(),nm=s.nama.trim(),kt=s.jab.trim();
  if(nm||kt){const ln=[nm,kt].filter(Boolean),top=1350-50.77-ln.length*56.93;ctx.letterSpacing="-0.667px";
    ln.forEach((t,k)=>{ctx.font=`${k===0&&nm?700:400} 45.19px ${F}`;const m=met(ctx,F,700);ctx.fillStyle=MUT;ctx.fillText(t,74.01,top+k*56.93+(56.93-m.cont*45.19)/2+m.asc*45.19);
      if(ctx.measureText(t).width>930)s.warn.push(["w",`Baris kredit "${t.slice(0,24)}..." terlalu panjang, jaga sekitar 35 karakter.`])});ctx.letterSpacing="0px";return top}
  if(era){ctx.letterSpacing="-0.72px";const L=layout(ctx,era,356.85,48.31,700,F);for(const k in L.fonts)L.fonts[k]=`700 48.31px ${F}`;const top=1350-69.81-L.lines.length*60.87;
    drawL(ctx,L,74.01,top,60.87,48.31,F,{n:MUT,s:MUT,r:MUT},700);ctx.letterSpacing="0px";if(L.lines.length>2)s.warn.push(["w","Label era tiga baris atau lebih. Pendekkan."]);return top}
  return 1310}
// tiga foto berjajar, tiga kolom 360 px rapat, pita nama di bawah tiap foto
function trio(ctx,s,top,h,names){const ph=[s,...(s.more||[])];let miss=0;
  for(let k=0;k<3;k++){const o=ph[k]||{photo:null,zoom:1,px:0,py:0};photo(ctx,o,k*360,top,360,h);if(!o.photo)miss++;
    const nm=(names[k]||"").trim();if(nm){const g=ctx.createLinearGradient(0,top+h-56,0,top+h);g.addColorStop(0,"rgba(0,0,0,.0)");g.addColorStop(.35,"rgba(0,0,0,.7)");g.addColorStop(1,"rgba(0,0,0,.85)");
      ctx.fillStyle=g;ctx.fillRect(k*360,top+h-56,360,56);ctx.save();ctx.beginPath();ctx.rect(k*360+14,top+h-56,332,56);ctx.clip();
      if(one(ctx,plain(nm),k*360+18,top+h-50,44,26,700,"#fff")>324)s.warn.push(["w",`Nama di foto ke-${k+1} terlalu panjang untuk pitanya.`]);ctx.restore()}}
  if(miss)s.warn.push(["x",`${miss} dari 3 foto belum dipasang. Pilih Foto ke-1, 2, 3 di panel Slide.`])}
const items=s=>s.blok.split(/\n+|\s*(?:→|->|·)\s*/).map(v=>v.replace(/^\d+[.)]\s+/,"").trim()).filter(Boolean);
function render(ctx,s,i){
  s.warn=[];ctx.clearRect(0,0,W,H);ctx.textBaseline="alphabetic";ctx.letterSpacing="0px";bg(ctx);
  if(s.type==="cover"){
    photo(ctx,s,0,0,1080,755.56);ctx.fillStyle="#fff";ctx.fillRect(45.25,805.09,989.5,456.59);
    hex(ctx,774.63,1183.24,"#1F1F1F");hex(ctx,791.5,1183.24,HIJ);one(ctx,"POP",868.29,1179.95,33.4,30.36,700,"#0A0A0A",G);one(ctx,"CORE.ID",868.29,1213.35,33.4,30.36,700,"#0A0A0A",G);
    const [lab,sub]=s.text2.split(/\s*\/\s*/);ctx.fillStyle=HIJ2;ctx.fillRect(83.2,827.79,913.59,74.88);
    ctx.letterSpacing="-0.827px";if(lab)one(ctx,lab,92.47,825.55,70.47,55.93,900,"#fff",F,-0.827);
    const L=layout(ctx,plain(s.text).trim(),900.33,55.93,900,F);for(const k in L.fonts)L.fonts[k]=`900 55.93px ${F}`;drawL(ctx,L,92.47,825.55+70.47,70.47,55.93,F,{n:INK,s:INK,r:INK},900);
    let n=L.lines.length,m=0;if(sub){const SL=layout(ctx,sub,900.33,55.93,400,F);for(const k in SL.fonts)SL.fonts[k]=`400 55.93px ${F}`;m=SL.lines.length;drawL(ctx,SL,92.47,825.55+70.47*(1+n),70.47,55.93,F,{n:INK,s:INK,r:INK});
      if(m>1)s.warn.push(["w","Subjudul lebih dari satu baris, menabrak lencana. Jaga sekitar 33 karakter atau buang subjudulnya."])}
    ctx.letterSpacing="0px";
    if(n+m>4)s.warn.push(["x",`Judul ${n} baris${m?` plus subjudul ${m} baris`:""}, menabrak lencana. Judul dan subjudul paling banyak 4 baris.`]);else s.warn.push(["",`Judul ${n} baris${m?", subjudul "+m:""}`]);
    if(!lab)s.warn.push(["w","Label topik di bilah hijau kosong."]);
    const t=plain(s.text).trim(),c=t.length,wd=t?t.split(/\s+/).length:0;
    s.warn.push([c>90?"w":"",`Judul ${c} karakter (acuan aman 90)`]);s.warn.push([wd<12||wd>15?"w":"",`Judul ${wd} kata (ideal 12 sampai 15)`]);
    if(!s.photo)s.warn.push(["x","Foto belum dipasang"]);
  }else if(s.type==="isiA"){ // foto besar di atas, teks di bawah
    photo(ctx,s,0,0,1080,657.65);scrim(ctx);kop(ctx);const lim=bawah(ctx,s)-24;isi(ctx,s,728.77,lim);
    if(!s.photo)s.warn.push(["x","Foto belum dipasang"]);
  }else if(s.type==="isiB"){ // teks di atas, foto besar di bawah
    kop(ctx);const lab=s.text2.trim()||s.nama.trim();photo(ctx,s,0,675,1080,675);
    if(lab){const g=ctx.createLinearGradient(0,1130,0,1350);g.addColorStop(0,"rgba(0,0,0,0)");g.addColorStop(1,"rgba(0,0,0,.8)");ctx.fillStyle=g;ctx.fillRect(0,1130,W,220);bawah(ctx,s)}
    isi(ctx,s,229.26,640);if(!s.photo)s.warn.push(["x","Foto belum dipasang"]);
  }else if(s.type==="trio"){ // tiga foto berjajar di atas, teks di bawah (bentuk slide 3)
    kop(ctx);if(bulat)ctx.drawImage(bulat,928.22,23.67,127.42,128.65);trio(ctx,s,212.01,483.74,items(s));const lim=bawah(ctx,s)-24;isi(ctx,s,753.76,lim);
  }else if(s.type==="tutup"){ // penutup: tiga foto di atas, rangkuman dan ajakan di bawah
    kop(ctx);trio(ctx,s,183.31,522.68,items(s));isi(ctx,s,753.76,1300);
  }else if(s.type==="blokGaris"){ // garis waktu (referensi slide 3/5 popcore.id)
    kop(ctx);if(bulat)ctx.drawImage(bulat,928.22,23.67,127.42,128.65);
    const r=isi(ctx,s,230,360);
    const it=items(s).slice(0,5),bx=55.54,bw=968.93,top=Math.max(r.bottom+42,355);
    if(!it.length)s.warn.push(["x","Isi garis waktu masih kosong (format: Nov 2025: keterangan)"]);
    // Measure total height first
    const rows=it.map((t,k)=>{const m=t.match(/^([^:]{1,22}):\s*(.*)$/);const dt=m?plain(m[1]):"",kt=m?m[2]:t;const KL=layout(ctx,kt,600,32,400,F);return{dt,KL,h:Math.max(74,KL.lines.length*42+36)}});
    const boxH=Math.min(1260-top,48+rows.reduce((a,b)=>a+b.h,0)+20);
    ctx.fillStyle="rgba(255,255,255,.03)";ctx.fillRect(bx,top,bw,boxH);
    ctx.strokeStyle="rgba(212,255,0,.55)";ctx.lineWidth=2;ctx.strokeRect(bx,top,bw,boxH);
    const lineX=bx+270;
    if(rows.length>1){
      const y0=top+56, yLast=top+56+rows.slice(0,-1).reduce((a,b)=>a+b.h,0);
      ctx.strokeStyle="rgba(212,255,0,.75)";ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(lineX,y0);ctx.lineTo(lineX,yLast);ctx.stroke();
    }
    let cy=top+40;
    rows.forEach((rw,k)=>{
      const isLast=k===rows.length-1;
      one(ctx,rw.dt,bx+24,cy,44,30,700,isLast?LIME:"#FFFFFF",F,-0.4,"right",216);
      ctx.fillStyle=isLast?LIME:"#FFFFFF";ctx.beginPath();ctx.arc(lineX,cy+18,13,0,Math.PI*2);ctx.fill();
      drawL(ctx,rw.KL,lineX+42,cy,42,32,F,TXT);
      cy+=rw.h;
    });
    if(it.length)s.warn.push(["",`${it.length} titik garis waktu`]);
  }else if(s.type==="blokDua"){ // dua kolom perbandingan (referensi slide 4/5 popcore.id)
    kop(ctx);if(bulat)ctx.drawImage(bulat,928.22,23.67,127.42,128.65);
    const r=isi(ctx,s,225,580);
    const cols=(s.blok||"").split(/\n\s*\n/).map(c=>c.split(/\n+/).map(v=>v.trim()).filter(Boolean)).filter(c=>c.length);
    const top=Math.max(r.bottom+54,540),cw=468,gap=32,ch=Math.min(680,1260-top);
    if(!cols.length)s.warn.push(["x","Isi dua kolom kosong (pisah 2 kolom dengan 1 baris kosong; baris 1 = judul kolom)"]);
    [0,1].forEach(ci=>{
      const x=55.54+ci*(cw+gap), lines=cols[ci]||[];
      ctx.fillStyle="rgba(255,255,255,.03)";ctx.fillRect(x,top,cw,ch);
      ctx.strokeStyle=ci===0?"rgba(212,255,0,.6)":"rgba(255,255,255,.28)";ctx.lineWidth=2;ctx.strokeRect(x,top,cw,ch);
      if(!lines.length)return;
      const hdr=lines[0];
      one(ctx,plain(hdr),x+28,top+34,44,31,700,ci===0?LIME:"#FFFFFF",F,-0.4);
      let cy=top+106;
      lines.slice(1).forEach(b=>{
        const cleanB=b.replace(/^[-•▪]\s*/,"");
        ctx.fillStyle=ci===0?LIME:"#FFFFFF";ctx.fillRect(x+28,cy+13,10,10);
        const BL=layout(ctx,cleanB,cw-78,28,400,F);
        drawL(ctx,BL,x+52,cy,38,28,F,TXT);
        cy+=BL.lines.length*38+22;
      });
    });
    if(cols.length)s.warn.push(["",`${cols.length} kolom perbandingan`]);
  }else{ // kartu tanggal dua kolom
    kop(ctx);const r=isi(ctx,s,229.26,760);const it=items(s).slice(0,2),cw=460,top=Math.max(r.bottom+70,640);
    if(!it.length)s.warn.push(["x","Isi kartu tanggal masih kosong"]);
    it.forEach((t,k)=>{const x=55.54+k*(cw+24),m=t.match(/^([^:]{1,24}):\s*(.*)$/),dt=m?plain(m[1]):"",kt=m?m[2]:t,KL=layout(ctx,kt,cw-64,30,400,F),h=40+66+16+KL.lines.length*40+40;
      ctx.fillStyle="rgba(255,255,255,.05)";ctx.beginPath();ctx.roundRect(x,top,cw,h,24);ctx.fill();ctx.strokeStyle="rgba(212,255,0,.6)";ctx.lineWidth=3;ctx.beginPath();ctx.roundRect(x+1.5,top+1.5,cw-3,h-3,22.5);ctx.stroke();
      if(one(ctx,dt,x+32,top+40,66,54,900,LIME,F,-0.8)>cw-64)s.warn.push(["x",`Tanggal di kartu ${k+1} terlalu panjang.`]);drawL(ctx,KL,x+32,top+40+66+16,40,30,F,TXT);
      if(top+h>1300)s.warn.push(["x","Kartu tanggal turun sampai tepi bawah. Pangkas teks."])});
    if(it.length)s.warn.push(["",`${it.length} kartu tanggal`]);
  }
  if(!s.text.trim())s.warn.push(["x","Teks masih kosong"]);
}
function mapAll(sl,meta,fotos){
  let k=0;const tipe=(meta.TIPE||"").replace(/\s*\(.*\)\s*$/,"").trim();
  return sl.map((x,i)=>{const p=RK.parseSlide(x,i,sl.length);let segs=p.segs.slice();
    const take=re=>{const j=segs.findIndex(v=>re.test(v));if(j<0)return"";const v=segs[j].replace(re,"").trim();segs.splice(j,1);return v};
    const era=take(/^Era\s*:\s*/i),lbl=take(/^Topik\s*:\s*/i),sub=take(/^Subjudul\s*:\s*/i);
    if(i===0){const t=(!segs.length||/^\[judul\]$/i.test(segs[0]))?(meta.JUDUL||""):segs.join(" ");const s=mk("cover",plain(t));s.text2=[lbl||tipe,sub].filter(Boolean).join(" / ");return s}
    let type;
    if(p.blok)type=/tiga|trio|berjajar/.test(p.blok)?(p.last?"tutup":"trio"):/garis|waktu|timeline/.test(p.blok)?"blokGaris":/dua|kolom|banding/.test(p.blok)?"blokDua":/tanggal/.test(p.blok)?"blokTgl":"trio";
    else if(/tiga foto/.test(p.note))type=p.last?"tutup":"trio";
    else if(/slide 4|foto bawah/.test(p.note))type="isiB";
    else if(/slide 2|foto atas/.test(p.note))type="isiA";
    else{type=k%2?"isiB":"isiA";k++}
    const s=mk(type,segs.join("\n\n"));s.text2=era;
    if(p.fld.blok)s.blok=p.fld.blok.split(/\s+\/\s+|\s*(?:→|->|·)\s*/).map(v=>v.trim()).filter(Boolean).join("\n");
    if(p.fld.atribusi){const q=p.fld.atribusi.split(/\s*\/\s*/);s.nama=q[0]||"";s.jab=q.slice(1).join(", ")}
    else if(p.fld.sumber)s.jab=p.fld.sumber;
    return s})}
RK.register({id:"popcore",name:"popcore",kit:"16l",hashtag:"#popcore",format:"A",fam:F,metrics:{asc:.95,cont:1.25},accent:LIME,accent2:HIJ2,
  types:[["cover","Cover"],["isiA","Isi, foto besar di atas (bentuk slide 2)"],["isiB","Isi, teks atas foto besar bawah (bentuk slide 4)"],["trio","Isi, tiga foto berjajar (blok)"],["blokGaris","Isi, garis waktu (blok)"],["blokDua","Isi, dua kolom perbandingan (blok)"],["blokTgl","Isi, kartu tanggal dua kolom (blok)"],["tutup","Penutup, tiga foto dan rangkuman"]],
  names:{cover:"Cover",isiA:"Isi",isiB:"Isi",trio:"Tiga foto",blokGaris:"Garis waktu",blokDua:"Dua kolom",blokTgl:"Kartu tanggal",tutup:"Penutup"},defaults:["cover","isiA","trio","isiB","tutup"],closing:["tutup"],newIsi:k=>k%2?"isiB":"isiA",
  markHint:"Apit dengan <b>**dua bintang**</b> untuk sorot hijau stabilo, dengan <b>***tiga bintang***</b> untuk tebal miring putih. Satu sampai dua per alinea. Baris kosong memisah alinea.",
  assets:{latar:A.latar},fontCss:`@font-face{font-family:${F};font-weight:400;src:url(${A.o4}) format('opentype')}@font-face{font-family:${F};font-weight:400;font-style:italic;src:url(${A.o4i}) format('opentype')}@font-face{font-family:${F};font-weight:700;src:url(${A.o7}) format('opentype')}@font-face{font-family:${F};font-weight:700;font-style:italic;src:url(${A.o7i}) format('opentype')}@font-face{font-family:${F};font-weight:900;src:url(${A.o9}) format('opentype')}@font-face{font-family:${G};font-weight:700;src:url(${A.g7})}`,
  fontLoads:[`400 38px ${F}`,`700 38px ${F}`,`italic 700 38px ${F}`,`900 56px ${F}`,`700 30px ${G}`],imgs,render,mapAll,
  ui:s=>({text:s.type==="cover"?"Judul cover":"Teks isi",
    t2:s.type==="cover"?"Label topik di bilah hijau / subjudul (pisah garis miring, subjudul opsional)":/^(isiA|isiB|trio)$/.test(s.type)?"Label era atau babak di kiri bawah (opsional, kalau tidak ada kredit)":null,
    blok:/^(trio|tutup)$/.test(s.type)?"Nama di pita bawah tiap foto, satu per baris, urut kiri ke kanan (opsional)":s.type==="blokGaris"?"Satu titik per baris (tanggal: keterangan), contoh: Nov 2025: Kejadian awal":s.type==="blokDua"?"Dua kolom dipisah baris kosong; baris pertama tiap kolom adalah judul kolom":s.type==="blokTgl"?"Dua baris: tanggal: keterangan, contoh: 12 Des: Tayang di bioskop":null,
    lbl:/^(isiA|isiB|trio)$/.test(s.type)?["Kredit, nama tokoh atau band (opsional)","Keterangan singkat sumbernya"]:null,
    slots:/^(trio|tutup)$/.test(s.type)?3:1,slotNames:["kiri","tengah","kanan"],file:!/^blok/.test(s.type)}),tcase:null});
})();

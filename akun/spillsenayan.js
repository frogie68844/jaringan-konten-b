(()=>{const {W,H,layout,photo,plain,mk}=RK;const imgs={};
// spillsenayan, kit 16h: latar gelap bertekstur, sorot kuning keemasan, label narasumber tiga baris di atas foto, blok tanpa panel bergaris 5 px
const A={osb:"./fonts/opensauce-900.woff2",osi:"./fonts/opensauce-400i.woff2",latar:"./assets/spillsenayan/latar.jpg",logo:"./assets/spillsenayan/logo.png"};
const F="Poppins",OSB="KSpillBlack",OSI="KSpillItalic",YEL="#FEC214",TXT={n:"#FFFFFF",s:YEL,r:"#FFFFFF"};
const MET={};function met(ctx,fam,w){const k=fam+w;if(MET[k])return MET[k];ctx.save();ctx.font=`${w} 100px ${fam}`;const m=ctx.measureText("Hg");ctx.restore();
  const r=m.fontBoundingBoxAscent?{asc:m.fontBoundingBoxAscent/100,cont:(m.fontBoundingBoxAscent+m.fontBoundingBoxDescent)/100}:{asc:1.05,cont:1.4};return MET[k]=r}
function drawL(ctx,L,x,y,lh,fs,fam,col,w=400,align="left",bw=0){const m=met(ctx,fam,w);
  L.lines.forEach((ln,i)=>{if(!ln)return;const by=y+i*lh+(lh-m.cont*fs)/2+m.asc*fs;let tx=x;
    if(align==="center")tx=x+(bw-ln.reduce((a,s)=>a+s.w,0))/2;
    for(const sg of ln){ctx.font=L.fonts[sg.s];ctx.fillStyle=col[sg.s];ctx.fillText(sg.t,tx,by);tx+=sg.w}})}
// teks isi Poppins 40 px, tinggi baris 1,26, jarak huruf -0,587 px; turun sampai 34 px bila menabrak
function isi(ctx,s,x,y,w,lim){let fs=40,L,n,bottom;
  for(;;){ctx.letterSpacing=(-0.01468*fs)+"px";L=layout(ctx,s.text,w,fs,400,F);n=L.lines.length;bottom=y+n*fs*1.26;if(bottom<=lim||fs<=34)break;fs-=2}
  drawL(ctx,L,x,y,fs*1.26,fs,F,TXT);ctx.letterSpacing="0px";
  if(bottom>lim)s.warn.push(["x",`Teks ${n} baris menabrak elemen di bawahnya walau huruf sudah 34 px. Pangkas naskahnya.`]);
  else if(fs<40)s.warn.push(["w",`Teks ${n} baris, huruf diperkecil otomatis ke ${fs} px.`]);else s.warn.push(["",`Teks ${n} baris`]);
  return{fs,n,bottom}}
function bg(ctx){ctx.fillStyle="#161513";ctx.fillRect(0,0,W,H);if(imgs.latar)ctx.drawImage(imgs.latar,0,0,W,H)}
function kop(ctx){if(imgs.logo)ctx.drawImage(imgs.logo,74,36.7,155.1,117.9);
  const m=met(ctx,OSI,"italic 400");ctx.font=`italic 400 23.51px ${OSI}`;ctx.fillStyle="#fff";ctx.textAlign="center";
  ctx.fillText("SpillSenayan",886.9+85.1,33.7+(32.91-m.cont*23.51)/2+m.asc*23.51);ctx.textAlign="left"}
function rrect(ctx,x,y,w,h,r,bw,col){ctx.strokeStyle=col;ctx.lineWidth=bw;ctx.beginPath();ctx.roundRect(x+bw/2,y+bw/2,w-bw,h-bw,Math.max(0,r-bw/2));ctx.stroke()}
const parts=s=>[s.nama.trim(),...s.jab.split(/\s*\/\s*/).map(v=>v.trim())].filter(Boolean);
function label(ctx,s,x,y,band){ // label narasumber: nama kuning, komisi atau jabatan dan fraksi putih, di atas scrim tegak
  const ln=parts(s);if(!s.nama.trim())return;
  const g=ctx.createLinearGradient(0,band,0,band+260);g.addColorStop(0,"rgba(0,0,0,.8)");g.addColorStop(.45,"rgba(0,0,0,.8)");g.addColorStop(1,"rgba(0,0,0,0)");ctx.fillStyle=g;ctx.fillRect(0,band,W,260);
  let fs=40;ctx.letterSpacing="-0.587px";for(;fs>30;fs-=2){ctx.font=`700 ${fs}px ${F}`;if(ln.every(t=>ctx.measureText(t).width<=977.8*0.95))break}
  const m=met(ctx,F,700);ln.forEach((t,k)=>{ctx.font=`700 ${fs}px ${F}`;ctx.fillStyle=k?"#FFFFFF":YEL;ctx.fillText(t,x,y+k*50.39+(50.39-m.cont*fs)/2+m.asc*fs)});ctx.letterSpacing="0px";
  if(fs<40)s.warn.push(["w",`Label narasumber diperkecil ke ${fs} px supaya muat satu baris per bagian.`]);
  if(ln.length>3)s.warn.push(["w",`Label narasumber ${ln.length} baris, kit memakai tiga baris: nama, komisi atau jabatan, fraksi.`]);
  const at=ln.join(" ");if(!/komisi|ketua|wakil|pimpinan|baleg|banggar|pansus|panja|badan|bkd|mkd|bksap|bam/i.test(at)||!/fraksi/i.test(at))
    s.warn.push(["w","Kalau penuturnya anggota DPR, atribusi wajib memuat komisi (atau jabatan alat kelengkapan) dan fraksi dari sumber. Jangan ditebak."])}
const items=s=>s.blok.split(/\n+|\s*(?:→|->|·)\s*/).map(v=>v.replace(/^\d+[.)]\s+/,"").trim()).filter(Boolean);
function ket(ctx,s,y){const t=s.text2.trim();if(!t)return y;const L=layout(ctx,/^sumber/i.test(t)?t:"Sumber: "+t,980,24,400,F);
  drawL(ctx,L,50,y,32,24,F,{n:"rgba(255,255,255,.72)",s:"rgba(255,255,255,.72)",r:"rgba(255,255,255,.72)"});return y+L.lines.length*32}
function render(ctx,s,i){
  s.warn=[];ctx.clearRect(0,0,W,H);ctx.textBaseline="alphabetic";ctx.letterSpacing="0px";bg(ctx);
  if(s.type==="cover"){
    ctx.save();ctx.beginPath();ctx.roundRect(52.5,110.9,975,564.1,43.1);ctx.clip();photo(ctx,s,52.5,110.9,975,564.1);ctx.restore();
    rrect(ctx,50.5,108.9,979,568.1,45.1,4,"#fff");rrect(ctx,50.5,857.5,979,374.3,16,4,"#fff");
    if(imgs.logo)ctx.drawImage(imgs.logo,68.9,714.6,246.1,187.1);
    ctx.letterSpacing="-0.867px";const L=layout(ctx,s.text.trim(),820.2,57.87,900,OSB);for(const k in L.fonts)L.fonts[k]=`900 57.87px ${OSB}`;
    const n=L.lines.length;drawL(ctx,L,129.9,899.8,72.92,57.87,OSB,{n:"#fff",s:YEL,r:YEL},900);ctx.letterSpacing="0px";
    if(899.8+n*72.92>1231.8-4)s.warn.push(["x",`Judul ${n} baris, keluar dari kotak judul. Maksimal 4 baris, padatkan judulnya.`]);else s.warn.push(["",`Judul ${n} baris`]);
    const t=plain(s.text).trim(),c=t.length,wd=t?t.split(/\s+/).length:0;
    s.warn.push([c>90?"w":"",`Judul ${c} karakter (acuan aman 90)`]);s.warn.push([wd<12||wd>15?"w":"",`Judul ${wd} kata (ideal 12 sampai 15)`]);
    if(!/\*\*/.test(s.text))s.warn.push(["w","Belum ada bagian judul yang diberi warna kuning. Apit dengan **dua bintang**."]);
    if(!s.photo)s.warn.push(["x","Foto belum dipasang"]);
  }else if(s.type==="isi1"||s.type==="isi2"){
    const A1=s.type==="isi1",band=A1?814.2:863.1;photo(ctx,s,0,band,W,H-band);kop(ctx);
    isi(ctx,s,A1?51.1:46.6,A1?206.6:181.1,A1?977.8:1010.5,band-50);
    if(s.nama.trim())label(ctx,s,A1?51.1:79.3,A1?839.8:904.9,band);
    if(!s.photo)s.warn.push(["x","Foto belum dipasang"]);
  }else{ // blok rancangan tanpa panel, berdiri di atas tekstur, menggantikan band foto
    kop(ctx);const r=isi(ctx,s,46.6,181.1,1010.5,s.type==="blokP"?813:900);const it=items(s);
    if(!it.length)s.warn.push(["x","Isi blok masih kosong"]);
    else if(s.type==="blokP"){ // kartu penanda: label / judul / keterangan
      const [lab,jud,kt]=it,h=kt?244:196,top=kt?985:1009,x=100,w=880;rrect(ctx,x,top,w,h,28,5,"rgba(254,194,20,.45)");
      const row=(t,y,fam,wt,fs,col,ls=0,hh)=>{ctx.letterSpacing=ls+"px";ctx.font=`${wt} ${fs}px ${fam}`;const m=met(ctx,fam,wt),tw=ctx.measureText(t).width;ctx.fillStyle=col;ctx.textAlign="center";
        ctx.fillText(t,x+w/2,top+y+(hh-m.cont*fs)/2+m.asc*fs);ctx.textAlign="left";ctx.letterSpacing="0px";return tw};
      const over=[];if(row((lab||"").toUpperCase(),44,F,700,22,"rgba(255,255,255,.72)",4,32)>(w-64)*0.9)over.push("label");
      if(jud&&row(plain(jud).toUpperCase(),92,OSB,900,44,YEL,0.5,60)>(w-64)*0.9)over.push("judul");
      if(kt&&row(plain(kt),164,F,400,25,"#fff",0,40)>(w-64)*0.9)over.push("keterangan");
      if(it.length<2)s.warn.push(["x","Kartu penanda butuh minimal label dan judul: Blok: LABEL / JUDUL / keterangan"]);
      if(over.length)s.warn.push(["x",`Kartu penanda: ${over.join(", ")} terlalu panjang (label sekitar 30, judul sekitar 24, keterangan sekitar 45 karakter).`]);
      else s.warn.push(["",`Kartu penanda ${kt?"tiga":"dua"} baris`]);
      if(r.bottom>813)s.warn.push(["x","Teks menabrak kartu penanda."]);
    }else if(s.type==="blokK"){ // kartu angka berjajar, satu kartu disorot emas dengan **...**
      const k=Math.min(it.length,3),cw=k===3?300:480,lefts=k===3?[50,390,730]:k===2?[50,550]:[300],cards=it.slice(0,k).map(t=>{const em=/\*\*/.test(t),u=plain(t).trim(),m=u.match(/^((?:Rp\s?)?[\d.,]+\s*(?:%|persen|tahun|jam|hari|bulan|juta|ribu|miliar|triliun|orang|kursi|suara)?)\s*(.*)$/i);return{em,num:m?m[1].trim():"",lab:m?m[2]:u}});
      let nfs=96;ctx.font=`900 ${nfs}px ${OSB}`;const mw=Math.max(...cards.map(c=>ctx.measureText(c.num).width));if(mw>cw-60)nfs=Math.floor(nfs*(cw-60)/mw);
      const labs=cards.map(c=>layout(ctx,c.lab,cw-60,28,400,F)),ml=Math.max(...labs.map(l=>l.lines.length)),ch=40+nfs*1.1+14+ml*38+40;
      const top=Math.max(r.bottom+70,Math.min(880,1290-ch-(s.text2.trim()?56:0)));
      cards.forEach((c,j)=>{const x=lefts[j];rrect(ctx,x,top,cw,ch,28,5,c.em?"rgba(254,194,20,.9)":"rgba(255,255,255,.45)");
        ctx.font=`900 ${nfs}px ${OSB}`;ctx.fillStyle=c.em?YEL:"#fff";ctx.textAlign="center";ctx.fillText(c.num,x+cw/2,top+40+nfs*0.92);ctx.textAlign="left";
        drawL(ctx,labs[j],x+30,top+40+nfs*1.1+14,38,28,F,TXT,400,"center",cw-60)});
      const end=ket(ctx,s,top+ch+24);
      if(it.length>3)s.warn.push(["w",`${it.length} kartu, hanya 3 yang muat`]);
      if(!cards.some(c=>c.em)&&k>1)s.warn.push(["w","Belum ada kartu yang disorot emas. Apit satu butir dengan **dua bintang** (biasanya posisi DPR)."]);
      if(end>1320)s.warn.push(["x","Kartu angka keluar dari tepi bawah. Pangkas teks di atasnya."]);else s.warn.push(["",`${k} kartu angka`]);
    }else{ // tahapan bernomor, tahap yang sedang berjalan disorot emas dengan **...**
      ctx.letterSpacing="-0.4px";const rows=it.map(t=>{const em=/^\*\*[^*]+\*\*$/.test(t.trim()),u=em?t.trim().slice(2,-2):t,m=u.match(/^([^:]{1,32}):\s*(.*)$/),L=layout(ctx,m?`**${m[1].trim()}:** ${m[2]}`:u,980-130-36,32,400,F);return{em,L,h:Math.max(118,L.lines.length*42+48)}});
      let y=Math.max(r.bottom+60,Math.min(880,1300-rows.reduce((a,b)=>a+b.h+18,-18)));
      rows.forEach((rw,j)=>{rrect(ctx,50,y,980,rw.h,24,5,rw.em?"rgba(254,194,20,.9)":"rgba(255,255,255,.45)");
        ctx.font=`900 52px ${OSB}`;ctx.fillStyle=YEL;ctx.textAlign="center";ctx.fillText(String(j+1),50+68,y+rw.h/2+19);ctx.textAlign="left";
        drawL(ctx,rw.L,50+130,y+(rw.h-rw.L.lines.length*42)/2,42,32,F,TXT);y+=rw.h+18});ctx.letterSpacing="0px";
      const end=ket(ctx,s,y+6);
      if(end>1320)s.warn.push(["x","Tahapan turun sampai tepi bawah. Kurangi tahap atau pangkas teks."]);else s.warn.push(["",`${rows.length} tahap`]);
    }
  }
  if(!s.text.trim())s.warn.push(["x","Teks masih kosong"]);
}
function mapAll(sl,meta,fotos){
  let isi=0;
  return sl.map((x,i)=>{const p=RK.parseSlide(x,i,sl.length);
    if(i===0){const t=(!p.body||/^\[judul\]$/i.test(p.body))?(meta.JUDUL||""):p.body;return mk("cover",t.replace(/\*\*\*(.+?)\*\*\*/g,"**$1**"))}
    let type;
    if(p.blok)type=/penanda|status|sekarang/.test(p.blok)?"blokP":/angka|banding/.test(p.blok)?"blokK":"blokT";
    else if(/slide 2|814/.test(p.note))type="isi1";
    else if(/slide 3|863/.test(p.note))type="isi2";
    else type=isi%2?"isi2":"isi1";
    if(/^isi/.test(type))isi++;
    const s=mk(type,p.text);
    if(p.fld.blok)s.blok=p.fld.blok.split(/\s+\/\s+|\s*(?:→|->|·)\s*/).map(v=>v.trim()).filter(Boolean).join("\n");
    if(p.fld.atribusi){const q=p.fld.atribusi.split(/\s*\/\s*/);s.nama=q[0]||"";s.jab=q.slice(1).join(" / ")}
    if(p.fld.sumber)s.text2=p.fld.sumber;
    return s})}
RK.register({id:"spillsenayan",name:"spillsenayan",kit:"16h",hashtag:"#spillsenayan",format:"A",fam:F,metrics:{asc:1.05,cont:1.4},accent:YEL,accent2:"#B8860B",
  types:[["cover","Cover"],["isi1","Isi, band foto 536 px (bentuk slide 2)"],["isi2","Isi, band foto 487 px (bentuk slide 3)"],["blokP","Isi, kartu penanda (blok)"],["blokK","Isi, kartu angka berjajar (blok)"],["blokT","Isi, tahapan bernomor (blok)"]],
  names:{cover:"Cover",isi1:"Isi",isi2:"Isi",blokP:"Kartu penanda",blokK:"Kartu angka",blokT:"Tahapan"},defaults:["cover","isi1","isi2"],closing:[],newIsi:k=>k%2?"isi2":"isi1",
  markHint:"Apit dengan <b>**dua bintang**</b> untuk sorot kuning tebal (temuan dan istilah kunci), dengan <b>***tiga bintang***</b> untuk tebal miring (kalimat yang dikutip tidak langsung). Di judul cover, <b>**dua bintang**</b> jadi bagian berwarna kuning. Baris kosong memisah alinea.",
  assets:{latar:A.latar,logo:A.logo},fontCss:`@font-face{font-family:${OSB};font-weight:900;src:url(${A.osb}) format('opentype')}@font-face{font-family:${OSI};font-style:italic;font-weight:400;src:url(${A.osi}) format('opentype')}`,
  fontLoads:[`900 58px ${OSB}`,`italic 400 24px ${OSI}`],imgs,render,mapAll,
  ui:s=>({text:s.type==="cover"?"Judul cover (bagian kuning diapit **dua bintang**)":"Teks isi",
    t2:/^blok[KT]/.test(s.type)?"Baris sumber atau keterangan di bawah blok (opsional)":null,
    blok:s.type==="blokP"?"Tiga baris: label, judul, keterangan. Contoh: TAHAPNYA SEKARANG / USUL INISIATIF DPR RI / Menunggu pembahasan bersama pemerintah":s.type==="blokK"?"Satu kartu per baris, angka di depan. Satu kartu yang disorot diapit **dua bintang**.":s.type==="blokT"?"Satu tahap per baris, kata sebelum titik dua jadi label kuning. Tahap yang sedang berjalan diapit **dua bintang**.":null,
    lbl:/^isi/.test(s.type)?["Nama penutur (kosongkan bila tidak ada kutipan)","Komisi atau jabatan / Fraksi (pisah garis miring)"]:null,file:!/^blok/.test(s.type)}),tcase:null});
})();

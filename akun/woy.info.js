(()=>{const {W,H,layout,photo,plain,mk}=RK;const imgs={};
// woy.info, kit 16i: krem kekuningan, teks isi 50 px biru kehijauan, sorot oranye, slide penutup gelap tanpa foto
const A={logo:"./assets/woy.info/logo.png"};
const F="Poppins",TEAL="#245A6B",ORA="#F0A030",KREM="#F5E9D0",COK="#776745",KAKI="@woyinfo  ·  informasi santay";
const TXT={n:TEAL,s:ORA,r:TEAL};
const MET={};function met(ctx,fam,w){const k=fam+w;if(MET[k])return MET[k];ctx.save();ctx.font=`${w} 100px ${fam}`;const m=ctx.measureText("Hg");ctx.restore();
  const r=m.fontBoundingBoxAscent?{asc:m.fontBoundingBoxAscent/100,cont:(m.fontBoundingBoxAscent+m.fontBoundingBoxDescent)/100}:{asc:1.05,cont:1.4};return MET[k]=r}
// rincian woy.info miring biasa (bukan tebal miring): ukur ulang segmen rincian dengan bobot 400
function lay(ctx,t,w,fs,base=400){const L=layout(ctx,t,w,fs,base,F);L.fonts.r=`italic 400 ${fs}px ${F}`;
  L.lines.forEach(ln=>ln&&ln.forEach(sg=>{if(sg.s==="r"){ctx.font=L.fonts.r;sg.w=ctx.measureText(sg.t).width}}));return L}
function drawL(ctx,L,x,y,lh,fs,col,w=400){const m=met(ctx,F,w);
  L.lines.forEach((ln,i)=>{if(!ln)return;const by=y+i*lh+(lh-m.cont*fs)/2+m.asc*fs;let tx=x;
    for(const sg of ln){ctx.font=L.fonts[sg.s];ctx.fillStyle=col[sg.s];ctx.fillText(sg.t,tx,by);tx+=sg.w}})}
function one(ctx,t,x,y,h,fs,w,col,ls=0){ctx.letterSpacing=ls+"px";ctx.font=`${w} ${fs}px ${F}`;const m=met(ctx,F,w);ctx.fillStyle=col;ctx.fillText(t,x,y+(h-m.cont*fs)/2+m.asc*fs);const tw=ctx.measureText(t).width;ctx.letterSpacing="0px";return tw}
// teks isi 50 px, dipusatkan menegak di kotaknya seperti template, turun sampai 42 px bila kotaknya tidak cukup
function isi(ctx,s,x,y,w,h,label="Teks"){let fs=50,L,n,th;
  for(;;){L=lay(ctx,s.text,w,fs);n=L.lines.length;th=n*fs*1.38;if(th<=h||fs<=42)break;fs-=2}
  const top=y+Math.max(0,(h-th)/2);drawL(ctx,L,x,top,fs*1.38,fs,TXT);
  if(th>h)s.warn.push(["x",`${label} ${n} baris menabrak foto walau huruf sudah 42 px. Pangkas naskahnya.`]);
  else if(fs<50)s.warn.push(["w",`${label} ${n} baris, huruf diperkecil otomatis ke ${fs} px.`]);else s.warn.push(["",`${label} ${n} baris`]);
  return{top,bottom:top+th,n,fs}}
function kaki(ctx,col){one(ctx,KAKI,102,1259,48.88,20,700,col)}
function logo(ctx,x=873,y=0){if(imgs.logo)ctx.drawImage(imgs.logo,x,y,138,138)}
function label(ctx,s,band,bottom){ // pita fade krem di dasar foto, nama dan jabatan narasumber satu baris
  if(!s.nama.trim())return;const yb=Math.min(bottom,H),g=ctx.createLinearGradient(0,yb-160,0,yb);g.addColorStop(0,"rgba(245,233,208,0)");g.addColorStop(1,"rgba(245,233,208,.96)");
  ctx.fillStyle=g;ctx.fillRect(0,yb-160,W,160);const t=[s.nama.trim(),s.jab.trim()].filter(Boolean).join(", ");
  if(one(ctx,t,66.5,yb-78,40,26,700,TEAL)>947*0.95)s.warn.push(["w","Label narasumber lebih panjang dari satu baris. Singkat jabatannya."])}
const items=s=>s.blok.split(/\n+|\s*(?:→|->|·)\s*/).map(v=>v.replace(/^\d+[.)]\s+/,"").trim()).filter(Boolean);
function render(ctx,s,i){
  s.warn=[];ctx.clearRect(0,0,W,H);ctx.textBaseline="alphabetic";ctx.letterSpacing="0px";
  if(s.type==="cover"){
    ctx.fillStyle="#fff";ctx.fillRect(0,0,W,H);photo(ctx,s,0,608.38,1080,642.5);logo(ctx,102,77.38);
    const [rb,sub]=s.text2.split(/\s*\/\s*/);
    if(rb){ctx.letterSpacing="4.98px";ctx.font=`700 26.65px ${F}`;const w=ctx.measureText(rb.toUpperCase()).width;ctx.letterSpacing="0px";one(ctx,rb.toUpperCase(),282,114.5+(61.88-31.98)/2,31.98,26.65,700,ORA,4.98);
      if(w>328*0.9)s.warn.push(["w","Label rubrik terlalu panjang untuk kotaknya (sekitar 14 karakter)."])}
    if(sub){ctx.letterSpacing="4.98px";const SL=layout(ctx,sub,328,26.65,400,F);drawL(ctx,SL,282,153.5+(84.75-SL.lines.length*31.98)/2,31.98,26.65,{n:ORA,s:ORA,r:ORA});ctx.letterSpacing="0px";
      if(SL.lines.length>2)s.warn.push(["w","Sub rubrik lebih dari dua baris."])}
    const t=plain(s.text).trim(),L=layout(ctx,t,951.75,66.65,700,F),n=L.lines.length;drawL(ctx,L,68.62,237.38,83.98,66.65,{n:COK,s:COK,r:COK},700);
    kaki(ctx,COK);
    if(n>4)s.warn.push(["x",`Judul ${n} baris, menabrak foto. Maksimal 4 baris, padatkan judulnya.`]);else s.warn.push(["",`Judul ${n} baris`]);
    const c=t.length,wd=t?t.split(/\s+/).length:0;
    s.warn.push([c>90?"w":"",`Judul ${c} karakter (acuan aman 90)`]);s.warn.push([wd<12||wd>15?"w":"",`Judul ${wd} kata (ideal 12 sampai 15)`]);
    if(!s.photo)s.warn.push(["x","Foto belum dipasang"]);
  }else if(s.type==="tutup"){
    ctx.fillStyle="#231F20";ctx.fillRect(0,0,W,H);
    const kk=s.text2.trim();if(kk)one(ctx,kk,102,166.12+(97.88-43.98)/2,43.98,36.65,700,ORA);
    let fs=56.65,L,n;for(;;){L=layout(ctx,plain(s.text),876,fs,700,F);n=L.lines.length;if(n*fs*1.32<=338.88||fs<=44)break;fs-=2}
    const ph=n*fs*1.32;drawL(ctx,L,102,268.5+Math.max(0,(338.88-ph)/2),fs*1.32,fs,{n:KREM,s:ORA,r:KREM},700);
    ctx.fillStyle=ORA;ctx.beginPath();ctx.roundRect(97.62,Math.max(595.62,268.5+ph+20),284.13,3.75,2);ctx.fill();
    if(s.blok.trim()){const PL=layout(ctx,s.blok.trim().replace(/\n+/g," "),876,35,400,F);drawL(ctx,PL,102,641.38+Math.max(0,(270.5-PL.lines.length*50.4)/2),50.4,35,{n:"#EBD9B4",s:ORA,r:"#EBD9B4"});
      if(PL.lines.length*50.4>270.5)s.warn.push(["x","Kalimat penutup terlalu panjang. Dua baris cukup."])}
    else s.warn.push(["w","Kalimat penutup kosong. Kit memakai satu kalimat yang memberdayakan di bawah garis."]);
    one(ctx,"Suka konten kayak gini?",102,1064.25+10.65,39.6,30,700,ORA);one(ctx,"Follow @woyinfo, simpan & bagikan",102,1064.25+10.65+39.6,39.6,30,700,ORA);
    logo(ctx,888,1158);
    if(ph>338.88)s.warn.push(["x",`Pesan kunci ${n} baris walau huruf sudah 44 px. Satu kalimat saja.`]);
    else if(fs<56.65)s.warn.push(["w",`Pesan kunci ${n} baris, huruf diperkecil otomatis ke ${fs} px.`]);else s.warn.push(["",`Pesan kunci ${n} baris`]);
    if(!kk)s.warn.push(["w","Kicker penutup kosong (3 sampai 4 kata)."]);
  }else{
    ctx.fillStyle=KREM;ctx.fillRect(0,0,W,H);
    if(s.type==="isi1"){
      photo(ctx,s,0,1009.38,1080,340.62);if(s.text2.trim())one(ctx,s.text2.trim(),86.75,83.5+(74.88-40)/2,40,33.33,700,ORA);
      isi(ctx,s,86.75,147.75,924.25,1009.38-147.75-24);label(ctx,s,1009.38,1350);
    }else if(s.type==="isi2"){
      isi(ctx,s,66.5,130.5,947.12,1003.5-130.5-24);photo(ctx,s,-24.62,1003.5,1104.62,383.25);label(ctx,s,1003.5,1350);
    }else if(s.type==="isi3"){
      isi(ctx,s,66.5,100.5,947.12,840.88-100.5-24);photo(ctx,s,0,840.88,1080,509.12);label(ctx,s,840.88,1350);kaki(ctx,"#EBD9B4");
    }else{ // blok di slide tanpa foto: teks di atas, kartu sekitar 100 px di bawah alinea terakhir
      let fs=50,L,n;for(;;){L=lay(ctx,s.text,947.12,fs);n=L.lines.length;if(100.5+n*fs*1.38<=640||fs<=42)break;fs-=2}
      drawL(ctx,L,66.5,100.5,fs*1.38,fs,TXT);const tb=100.5+n*fs*1.38;let top=tb+90;const it=items(s);
      if(tb>640)s.warn.push(["x","Teks di atas kartu terlalu panjang. Pangkas naskahnya."]);
      if(!it.length)s.warn.push(["x","Isi blok masih kosong"]);
      else if(s.type==="blokP"){ // kartu pasal: label aturan / nomor pasal / ringkasan
        const [lab,no,rk]=it,RL=rk?lay(ctx,`***${plain(rk)}***`,947-80,34):null;if(RL)RL.fonts.r=`italic 400 34px ${F}`;
        const h=40+32+14+(no?70:0)+(RL?10+RL.lines.length*46:0)+40;ctx.fillStyle="#FBF4E3";ctx.beginPath();ctx.roundRect(66.5,top,947,h,28);ctx.fill();
        ctx.strokeStyle=ORA;ctx.lineWidth=5;ctx.beginPath();ctx.roundRect(69,top+2.5,942,h-5,25.5);ctx.stroke();
        let y=top+40;if(one(ctx,(lab||"").toUpperCase(),106.5,y,32,26.65,700,ORA,4.98)>867*0.9)s.warn.push(["w","Label aturan terlalu panjang."]);y+=46;
        if(no){if(one(ctx,plain(no),106.5,y,70,56,700,TEAL)>867)s.warn.push(["x","Nomor pasal terlalu panjang untuk satu baris."]);y+=80}
        if(RL)drawL(ctx,RL,106.5,y,46,34,{n:TEAL,s:TEAL,r:TEAL});
        if(top+h>1240)s.warn.push(["x","Kartu pasal turun terlalu jauh. Pangkas teks di atasnya."]);else s.warn.push(["","Kartu pasal"]);
        kaki(ctx,COK);
      }else{ // dua kolom status: kiri sudah pasti (garis penuh), kanan masih dugaan (garis putus)
        const cols=it.slice(0,2).map(t=>{const m=t.match(/^([^:]{1,30}):\s*(.*)$/);return m?{j:plain(m[1]),t:m[2]}:{j:"",t}});
        const LS=cols.map(c=>lay(ctx,c.t,455-64,30)),h=Math.max(...LS.map(l=>l.lines.length*42))+40+46+40;
        cols.forEach((c,k)=>{const x=k?558.5:66.5;ctx.fillStyle="#FBF4E3";ctx.beginPath();ctx.roundRect(x,top,455,h,24);ctx.fill();
          ctx.strokeStyle=k?ORA:TEAL;ctx.lineWidth=5;ctx.setLineDash(k?[18,12]:[]);ctx.beginPath();ctx.roundRect(x+2.5,top+2.5,450,h-5,21.5);ctx.stroke();ctx.setLineDash([]);
          one(ctx,c.j.toUpperCase(),x+32,top+40,36,28,700,k?ORA:TEAL,2);drawL(ctx,LS[k],x+32,top+40+46,42,30,TXT)});
        if(it.length!==2)s.warn.push(["w",`Kartu dua kolom memakai tepat dua butir, sekarang ${it.length}.`]);
        if(top+h>1240)s.warn.push(["x","Kartu dua kolom turun terlalu jauh. Pangkas teks."]);else s.warn.push(["","Kartu dua kolom"]);
        kaki(ctx,COK);
      }
    }
    logo(ctx);
    if(!/^blok/.test(s.type)&&!s.photo)s.warn.push(["x","Foto belum dipasang"]);
  }
  if(!s.text.trim())s.warn.push(["x","Teks masih kosong"]);
}
function mapAll(sl,meta,fotos){
  let k=0;const tipe=(meta.TIPE||"").replace(/\s*\(.*\)\s*$/,"").trim();
  return sl.map((x,i)=>{const p=RK.parseSlide(x,i,sl.length);let segs=p.segs.slice();
    const take=re=>{const j=segs.findIndex(v=>re.test(v));if(j<0)return"";const v=segs[j].replace(re,"").trim();segs.splice(j,1);return v};
    const rb=take(/^Rubrik\s*:\s*/i),pb=take(/^Pembuka\s*:\s*/i),kk=take(/^Kicker\s*:\s*/i);
    if(i===0){const t=(!segs.length||/^\[judul\]$/i.test(segs[0]))?(meta.JUDUL||""):segs.join(" ");const s=mk("cover",plain(t));s.text2=rb||[tipe,meta.TANGGAL].filter(Boolean).join(" / ");return s}
    let type;
    if(p.blok)type=/penutup/.test(p.blok)?"tutup":/pasal|aturan/.test(p.blok)?"blokP":"blokS";
    else if(/penutup|slide 5/.test(p.note)||(p.last&&!p.foto))type="tutup";
    else if(/slide 2/.test(p.note))type="isi1";
    else if(/slide 3/.test(p.note))type="isi2";
    else if(/slide 4/.test(p.note))type="isi3";
    else{type=k===0?"isi1":k%2?"isi2":"isi3";k++}
    const s=mk(type,"");
    if(type==="tutup"){let kc=kk;if(!kc&&segs.length>=2&&segs[0].length<=32&&!/[.!?]$/.test(segs[0]))kc=segs.shift();s.text2=kc;s.text=segs.shift()||"";s.blok=[p.fld.penutup,...segs].filter(Boolean).join(" ");return s}
    if(type==="isi1"){let pp=pb;if(!pp&&segs.length>=2&&segs[0].length<=40&&/(\.\.\.|…|:|!)$/.test(segs[0]))pp=segs.shift();s.text2=pp}
    s.text=segs.join("\n\n");
    if(p.fld.blok)s.blok=p.fld.blok.split(/\s+\/\s+|\s*(?:→|->|·)\s*/).map(v=>v.trim()).filter(Boolean).join("\n");
    if(p.fld.atribusi){const q=p.fld.atribusi.split(/\s*\/\s*/);s.nama=q[0]||"";s.jab=q.slice(1).join(", ")}
    return s})}
RK.register({id:"woy.info",name:"woy.info",kit:"16i",hashtag:"#woyinfo",format:"A",fam:F,metrics:{asc:1.05,cont:1.4},accent:ORA,accent2:TEAL,
  types:[["cover","Cover"],["isi1","Isi dengan baris pembuka, foto bawah (bentuk slide 2)"],["isi2","Isi, foto bawah lebar (bentuk slide 3)"],["isi3","Isi, foto bawah tinggi (bentuk slide 4)"],["blokP","Isi, kartu pasal (blok)"],["blokS","Isi, kartu dua kolom status (blok)"],["tutup","Penutup gelap: kicker, pesan kunci, kalimat penutup"]],
  names:{cover:"Cover",isi1:"Isi",isi2:"Isi",isi3:"Isi",blokP:"Kartu pasal",blokS:"Dua kolom",tutup:"Penutup"},defaults:["cover","isi1","isi2","isi3","tutup"],closing:["tutup"],newIsi:k=>k%2?"isi3":"isi2",
  markHint:"Apit dengan <b>**dua bintang**</b> untuk sorot oranye tebal (angka dan frasa kunci), dengan <b>***tiga bintang***</b> untuk miring (penekanan pelan). Baris kosong memisah alinea.",
  assets:{logo:A.logo},fontCss:"",fontLoads:[`italic 400 50px ${F}`],imgs,render,mapAll,
  ui:s=>({text:s.type==="cover"?"Judul cover (sebut nama orangnya)":s.type==="tutup"?"Pesan kunci, satu kalimat":/^blok/.test(s.type)?"Teks di atas kartu":"Teks isi",
    t2:s.type==="cover"?"Label rubrik / sub rubrik (pisah garis miring)":s.type==="isi1"?"Baris pembuka santai, misalnya Jadi gini...":s.type==="tutup"?"Kicker penutup, 3 sampai 4 kata":null,
    blok:s.type==="tutup"?"Kalimat penutup yang memberdayakan, dua baris cukup":s.type==="blokP"?"Tiga baris: label aturan, nomor pasal, ringkasan. Contoh: PERKAP 2/2022 / Pasal 13 ayat 1 / Anggota dilarang ...":s.type==="blokS"?"Dua baris: Sudah diputus: isi / Masih dugaan: isi":null,
    lbl:/^isi/.test(s.type)?["Nama narasumber di dasar foto (opsional)","Jabatan"]:null,file:/^isi|cover/.test(s.type)}),tcase:null});
})();

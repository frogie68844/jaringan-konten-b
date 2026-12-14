(()=>{const {W,H,layout,photo,plain,mk}=RK;const imgs={};
// BahasNegeri, kit 16e: latar kertas krem, kop tengah, cover kotak maroon berbayang emas, kutipan satu kali di penutup
const A={kop:"./assets/BahasNegeri/kop.png",latar:"./assets/BahasNegeri/latar.jpg",logo:"./assets/BahasNegeri/logo.png"};
const F="Poppins",MAR="#852B35",EMAS="#DDBF76",KREM="#F6EFE9",TXT={n:"#000000",s:MAR,r:"#000000"};
let kop=null;{const i=new Image();i.onload=()=>{kop=i;RK.redraw&&RK.redraw()};i.src=A.kop}
const MET={};function met(ctx,fam,w){const k=fam+w;if(MET[k])return MET[k];ctx.save();ctx.font=`${w} 100px ${fam}`;const m=ctx.measureText("Hg");ctx.restore();
  const r=m.fontBoundingBoxAscent?{asc:m.fontBoundingBoxAscent/100,cont:(m.fontBoundingBoxAscent+m.fontBoundingBoxDescent)/100}:{asc:1.05,cont:1.4};return MET[k]=r}
function drawL(ctx,L,x,y,lh,fs,fam,col,w=400){const m=met(ctx,fam,w);
  L.lines.forEach((ln,i)=>{if(!ln)return;const by=y+i*lh+(lh-m.cont*fs)/2+m.asc*fs;let tx=x;
    for(const sg of ln){ctx.font=L.fonts[sg.s];ctx.fillStyle=col[sg.s];ctx.fillText(sg.t,tx,by);tx+=sg.w}})}
function fit(ctx,text,w,y,lim,max,min,lhr,fam=F,base=400){let fs=max,L,n,bottom;
  for(;;){L=layout(ctx,text,w,fs,base,fam);n=L.lines.length;bottom=y+n*fs*lhr;if(bottom<=lim||fs<=min)break;fs=Math.max(min,Math.round((fs-2)*100)/100)}
  return{L,fs,n,bottom,lh:fs*lhr}}
function bg(ctx){ctx.fillStyle=KREM;ctx.fillRect(0,0,W,H);if(imgs.latar)ctx.drawImage(imgs.latar,0,0,W,H)}
function logo(ctx){if(imgs.logo)ctx.drawImage(imgs.logo,396.93,41.6,286.14,66.4)}
function lapor(s,r,label,max){if(r.bottom>r.lim)s.warn.push(["x",`${label} ${r.n} baris menabrak foto atau blok di bawahnya walau huruf sudah ${r.fs} px. Pangkas naskahnya.`]);
  else if(r.fs<max)s.warn.push(["w",`${label} ${r.n} baris, huruf diperkecil otomatis ke ${Math.round(r.fs*10)/10} px.`]);else s.warn.push(["",`${label} ${r.n} baris`])}
const items=s=>s.blok.split(/\n+|\s*(?:→|->|·)\s*/).map(v=>v.replace(/^\d+[.)]\s+/,"").trim()).filter(Boolean);
function sumber(ctx,s,y){const t=s.text2.trim();if(!t)return y;const L=layout(ctx,/^sumber/i.test(t)?t:"Sumber: "+t,998.96,24,400,F);
  drawL(ctx,L,40.49,y,32,24,F,{n:"rgba(0,0,0,.62)",s:"rgba(0,0,0,.62)",r:"rgba(0,0,0,.62)"});return y+L.lines.length*32}
function render(ctx,s,i){
  s.warn=[];ctx.clearRect(0,0,W,H);ctx.textBaseline="alphabetic";ctx.letterSpacing="0px";bg(ctx);
  if(s.type==="cover"){
    photo(ctx,s,0,183.77,1080,593.35);if(kop)ctx.drawImage(kop,0,0,1080,183.77);
    ctx.fillStyle=EMAS;ctx.beginPath();ctx.roundRect(108,801.12,877.91,377.23,11.56);ctx.fill();
    ctx.fillStyle=MAR;ctx.beginPath();ctx.roundRect(121.59,801.12,864.37,362.16,9.89);ctx.fill();
    const t=plain(s.text).trim(),L=layout(ctx,t,826.58,54.99,700,"Montserrat"),n=L.lines.length;
    drawL(ctx,L,145.37,822.57,76.99,54.99,"Montserrat",{n:"#FAF5F2",s:"#FAF5F2",r:"#FAF5F2"},700);
    if(n>4)s.warn.push(["x",`Judul ${n} baris, keluar dari kotak maroon. Maksimal 4 baris, padatkan judulnya.`]);else s.warn.push(["",`Judul ${n} baris`]);
    const c=t.length,wd=t?t.split(/\s+/).length:0;
    s.warn.push([c>90?"w":"",`Judul ${c} karakter (acuan aman 90)`]);s.warn.push([wd<12||wd>15?"w":"",`Judul ${wd} kata (ideal 12 sampai 15)`]);
    if(!s.photo)s.warn.push(["x","Foto belum dipasang"]);
  }else if(s.type==="isi1"){ // slide 2: foto atas, teks bawah
    logo(ctx);photo(ctx,s,40.49,134.5,998.96,461.9);
    const r=fit(ctx,s.text,995.63,613.4,1300,40,34,1.4);r.lim=1300;drawL(ctx,r.L,43.88,613.4,r.lh,r.fs,F,TXT);lapor(s,r,"Teks",40);
    if(!s.photo)s.warn.push(["x","Foto belum dipasang"]);
  }else if(s.type==="isi2"){ // slide 3: teks atas, slot foto rapat pojok kiri melewati bingkai
    logo(ctx);photo(ctx,s,0,598.12,1151.89,760.22);
    const r=fit(ctx,s.text,998.96,152.12,542.12,40,34,1.4);r.lim=542.12;drawL(ctx,r.L,40.49,152.12,r.lh,r.fs,F,TXT);lapor(s,r,"Teks",40);
    if(!s.photo)s.warn.push(["x","Foto belum dipasang"]);
  }else if(s.type==="kutip"){ // slide 4: kutipan atau pesan kunci, label narasumber di atas pita fade
    logo(ctx);photo(ctx,s,0,598.12,1151.89,760.22);
    const r=fit(ctx,s.text,998.96,146.12,578,66.67,48,1.4);r.lim=578;drawL(ctx,r.L,40.49,146.12,r.lh,r.fs,F,TXT);lapor(s,r,"Kutipan",66.67);
    if(s.nama.trim()){
      const g=ctx.createLinearGradient(0,0,1080,0);g.addColorStop(0,"rgba(246,239,233,.94)");g.addColorStop(.55,"rgba(246,239,233,.94)");g.addColorStop(1,"rgba(246,239,233,0)");
      ctx.fillStyle=g;ctx.fillRect(0,784,1080,176);
      const jb=s.jab.trim()?layout(ctx,s.jab.trim(),998.96,40,700,F):{lines:[],fonts:{}};
      ctx.font=`700 40px ${F}`;const nw=ctx.measureText(s.nama.trim()).width;
      drawL(ctx,layout(ctx,s.nama.trim(),5000,40,700,F),80.99,815.98,56,40,F,{n:MAR,s:MAR,r:MAR},700);
      if(jb.lines.length)drawL(ctx,jb,80.99,871.98,56,40,F,{n:"#000",s:"#000",r:"#000"},700);
      if(nw>998.96*0.9)s.warn.push(["w","Nama narasumber terlalu panjang untuk satu baris."]);
      if(jb.lines.length>1)s.warn.push(["w",`Jabatan ${jb.lines.length} baris, pita fade hanya menutup dua baris label. Singkat sesuai sumber.`]);
    }else s.warn.push(["",`Tanpa label narasumber (pesan kunci)`]);
    if(!s.photo)s.warn.push(["x","Foto belum dipasang"]);
  }else{ // blok rancangan menggantikan slot foto slide 3
    logo(ctx);const r=fit(ctx,s.text,998.96,152.12,700,40,34,1.4);r.lim=700;drawL(ctx,r.L,40.49,152.12,r.lh,r.fs,F,TXT);
    const it=items(s);let top=r.bottom+56;
    if(!it.length)s.warn.push(["x","Isi blok masih kosong"]);
    else if(s.type==="blokT"){
      const rows=it.map(t=>{const m=t.match(/^([^:]{1,32}):\s*(.*)$/),L=layout(ctx,m?`**${m[1].trim()}:** ${m[2]}`:t,998.96-132-36,34,400,F);return{L,h:Math.max(132,L.lines.length*46+52)}});
      let y=top;
      rows.forEach((rw,j)=>{ctx.fillStyle="rgba(255,255,255,.55)";ctx.beginPath();ctx.roundRect(40.49,y,998.96,rw.h,14);ctx.fill();
        ctx.strokeStyle="rgba(133,43,53,.28)";ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(41.49,y+1,996.96,rw.h-2,13);ctx.stroke();
        ctx.fillStyle=MAR;ctx.beginPath();ctx.arc(40.49+30+36,y+rw.h/2,36,0,Math.PI*2);ctx.fill();
        ctx.font="700 38px Montserrat";ctx.fillStyle="#FAF5F2";ctx.textAlign="center";ctx.fillText(String(j+1),106.49,y+rw.h/2+13.5);ctx.textAlign="left";
        drawL(ctx,rw.L,40.49+132,y+(rw.h-rw.L.lines.length*46)/2,46,34,F,TXT);y+=rw.h+22});
      const end=sumber(ctx,s,y-22+24);
      if(end>1310)s.warn.push(["x","Tahapan turun sampai tepi bawah. Kurangi tahap atau pangkas teks."]);else s.warn.push(["",`Teks ${r.n} baris, ${it.length} tahap`]);
    }else{ // kartu angka berjajar: kartu maroon berbayang emas, seperti kotak cover
      const k=Math.min(it.length,3),gap=36,cw=(998.96-gap*(k-1)-14)/k,cards=it.slice(0,k).map(t=>{const m=t.match(/^((?:Rp\s?)?[\d.,]+\s*(?:%|persen|juta|ribu|miliar|triliun|unit|orang|km|GW|MW|ton)?)\s*(.*)$/i);return m?{num:m[1].trim(),lab:m[2]}:{num:"",lab:t}});
      let nfs=110;ctx.font=`700 ${nfs}px Montserrat`;const mw=Math.max(...cards.map(c=>ctx.measureText(c.num).width));if(mw>cw-64)nfs=Math.floor(nfs*(cw-64)/mw);
      const labs=cards.map(c=>layout(ctx,c.lab,cw-64,30,400,F)),ml=Math.max(...labs.map(l=>l.lines.length)),ch=40+nfs*1.15+16+ml*42+40;
      top=Math.max(top,598.12);
      cards.forEach((c,j)=>{const x=40.49+14+j*(cw+gap);ctx.fillStyle=EMAS;ctx.beginPath();ctx.roundRect(x-14,top,cw+14,ch+14,11.56);ctx.fill();
        ctx.fillStyle=MAR;ctx.beginPath();ctx.roundRect(x,top,cw,ch,9.89);ctx.fill();
        ctx.font=`700 ${nfs}px Montserrat`;ctx.fillStyle="#FAF5F2";ctx.fillText(c.num,x+32,top+40+nfs*0.95);
        drawL(ctx,labs[j],x+32,top+40+nfs*1.15+16,42,30,F,{n:"#FAF5F2",s:EMAS,r:"#FAF5F2"})});
      const end=sumber(ctx,s,top+ch+14+26);
      if(it.length>3)s.warn.push(["w",`${it.length} kartu, hanya 3 yang muat`]);
      if(end>1310)s.warn.push(["x","Kartu angka keluar dari tepi bawah. Pangkas teks di atasnya."]);else s.warn.push(["",`Teks ${r.n} baris, ${k} kartu angka`]);
    }
    if(r.bottom>700)s.warn.push(["x","Teks di atas blok terlalu panjang. Pangkas naskahnya."]);
  }
  if(!s.text.trim())s.warn.push(["x","Teks masih kosong"]);
}
function mapAll(sl,meta,fotos){
  let isi=0;
  return sl.map((x,i)=>{const p=RK.parseSlide(x,i,sl.length);
    if(i===0){const t=(!p.body||/^\[judul\]$/i.test(p.body))?(meta.JUDUL||""):p.body;return mk("cover",plain(t))}
    const quote=/^["“]/.test(p.segs[0]||"")&&p.segs.length===1;let type;
    if(p.blok)type=/angka|kartu/.test(p.blok)?"blokK":"blokT";
    else if(p.fld.atribusi||/kutip|label|tokoh|narasumber/.test(p.note)||(p.last&&(quote||p.text.length<=170)))type="kutip";
    else if(/slide 2/.test(p.note))type="isi1";
    else if(/slide 3/.test(p.note))type="isi2";
    else type=isi%2?"isi2":"isi1";
    if(/^isi/.test(type))isi++;
    const s=mk(type,p.text);
    if(p.fld.blok)s.blok=p.fld.blok.split(/\s+\/\s+|\s*(?:→|->|·)\s*/).map(v=>v.trim()).filter(Boolean).join("\n");
    if(p.fld.atribusi){const q=p.fld.atribusi.split(/\s*\/\s*/);s.nama=q[0]||"";s.jab=q.slice(1).join(", ")}
    if(p.fld.sumber)s.text2=p.fld.sumber;
    return s})}
RK.register({id:"BahasNegeri",name:"BahasNegeri",kit:"16e",hashtag:"#BahasNegeri",format:"A",fam:F,metrics:{asc:1.05,cont:1.4},accent:EMAS,accent2:MAR,
  types:[["cover","Cover"],["isi1","Isi, foto atas teks bawah (bentuk slide 2)"],["isi2","Isi, teks atas foto bawah (bentuk slide 3)"],["blokT","Isi, tahapan bernomor (blok)"],["blokK","Isi, kartu angka berjajar (blok)"],["kutip","Kutipan atau pesan kunci, foto tokoh (bentuk slide 4)"]],
  names:{cover:"Cover",isi1:"Isi",isi2:"Isi",blokT:"Tahapan",blokK:"Kartu angka",kutip:"Kutipan"},defaults:["cover","isi1","isi2","kutip"],closing:["kutip"],newIsi:k=>k%2?"isi2":"isi1",
  markHint:"Apit dengan <b>**dua bintang**</b> untuk sorot maroon tebal (angka kunci dan tenggat), dengan <b>***tiga bintang***</b> untuk tebal miring (nama program dan istilah resmi). Baris kosong memisah alinea.",
  assets:{latar:A.latar,logo:A.logo},fontCss:"",fontLoads:["700 55px Montserrat"],imgs,render,mapAll,
  ui:s=>({text:s.type==="cover"?"Judul cover":s.type==="kutip"?"Kutipan atau pesan kunci":"Teks isi",
    t2:/^blok/.test(s.type)?"Baris sumber di bawah blok (opsional)":null,
    blok:s.type==="blokT"?"Satu tahap per baris. Kata sebelum titik dua jadi label tebal maroon.":s.type==="blokK"?"Satu kartu per baris, angka di depan, contoh: 100 GWp target PLTS":null,
    lbl:s.type==="kutip"?["Nama narasumber (kosongkan untuk pesan kunci)","Jabatan sesuai sumber"]:null,file:!/^blok/.test(s.type)}),tcase:null});
})();

(()=>{const {W,H,layout,photo,plain,mk}=RK;const imgs={};
// klipgov, kit 16g: cover navy, slide isi berlatar kertas terang, penutup foto penuh dengan fade navy
const A={logo:"./assets/klipgov/logo-kop.png",bulat:"./assets/klipgov/logo-bulat.png",os4:"./fonts/opensauce-400.woff2",os7:"./fonts/opensauce-700.woff2",os7i:"./fonts/opensauce-700i.woff2",os9:"./fonts/opensauce-900.woff2",pop:"./fonts/poppins-800i.woff2",mont:"./fonts/montserrat-800.woff2"};
const F="KOpenSauce",M={asc:.95,cont:1.25,done:false};
const NAVY="#0B1A30",INK="#1B1F27",YEL="#F5C518",RED="#C8102E";
let bulat=null;{const i=new Image();i.onload=()=>{bulat=i};i.src=A.bulat}
function metrics(ctx){if(M.done)return;ctx.font=`400 100px ${F}`;const m=ctx.measureText("Hg");if(m.fontBoundingBoxAscent){M.asc=m.fontBoundingBoxAscent/100;M.cont=(m.fontBoundingBoxAscent+m.fontBoundingBoxDescent)/100;M.done=true}}
// gambar baris: **sorot** jadi stabilo kuning di belakang huruf navy tebal, ***tegas*** jadi tebal miring merah
function draw(ctx,L,x,y,lh,fs,col=INK,stabilo=true,colors=null){
  L.lines.forEach((ln,i)=>{if(!ln)return;const by=y+i*lh+(lh-M.cont*fs)/2+M.asc*fs;
    const xs=[];let tx=x;for(const sg of ln){xs.push(tx);tx+=sg.w}
    if(stabilo){let k=0;while(k<ln.length){if(ln[k].s!=="s"){k++;continue}let j=k;while(j<ln.length&&ln[j].s==="s")j++;let e=j-1;while(e>k&&ln[e].t===" ")e--;
      ctx.fillStyle=YEL;ctx.fillRect(xs[k]-6,y+i*lh+(lh-fs*1.18)/2,xs[e]+ln[e].w-xs[k]+12,fs*1.18);k=j}}
    ln.forEach((sg,k)=>{ctx.font=L.fonts[sg.s];ctx.fillStyle=colors?colors[sg.s]:sg.s==="s"?NAVY:sg.s==="r"?RED:col;ctx.fillText(sg.t,xs[k],by)})})}
function kertas(ctx){const g=ctx.createLinearGradient(0,0,0,H);g.addColorStop(0,"#F8F6F1");g.addColorStop(1,"#EFEAE1");ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  const a=160*Math.PI/180,dx=Math.sin(a),dy=-Math.cos(a),len=Math.abs(W*dx)+Math.abs(H*dy),g2=ctx.createLinearGradient(W/2-dx*len/2,H/2-dy*len/2,W/2+dx*len/2,H/2+dy*len/2);
  g2.addColorStop(0,"rgba(11,26,48,.06)");g2.addColorStop(.16,"rgba(11,26,48,.06)");g2.addColorStop(.162,"rgba(11,26,48,0)");g2.addColorStop(1,"rgba(11,26,48,0)");ctx.fillStyle=g2;ctx.fillRect(0,0,W,H)}
function aksen(ctx,penanda){ctx.fillStyle="#E11D2A";ctx.fillRect(0,0,W,10);ctx.fillStyle=NAVY;ctx.fillRect(64,penanda,12,96);if(bulat)ctx.drawImage(bulat,944.57,1198.04,106.35,106.35)}
function isi(ctx,s,x,y,w,lim){ // teks isi 40 px, turun sampai 34 px bila menabrak batas bawah
  let fs=40,L,n,bottom;for(;;){ctx.letterSpacing=(-0.0147*fs)+"px";L=layout(ctx,s.text,w,fs,400,F);n=L.lines.length;bottom=y+n*fs*1.2;if(bottom<=lim||fs<=34)break;fs-=2}
  draw(ctx,L,x,y,fs*1.2,fs);ctx.letterSpacing="0px";return{fs,n,bottom}}
function kredit(ctx,s,x,y,w,col,colB){const p=s.text2.split(/\s*\/\s*/).map(v=>v.trim()).filter(Boolean);if(!p.length)return;
  ctx.letterSpacing="-0.53px";p.slice(0,2).forEach((t,k)=>{ctx.font=`${k?400:900} 35.87px ${F}`;ctx.fillStyle=k?col:colB;ctx.fillText(t,x,y+k*45.19+36);
    if(ctx.measureText(t).width>w*0.9)s.warn.push(["w",`Kredit "${t}" terlalu panjang untuk kotaknya. Singkat ke nama lembaga, nama lengkap pindah ke caption.`])});ctx.letterSpacing="0px"}
function fitWarn(s,r,lim,label){if(r.bottom>lim)s.warn.push(["x",`${label} ${r.n} baris menabrak elemen di bawahnya walau huruf sudah 34 px. Pangkas naskahnya.`]);
  else if(r.fs<40)s.warn.push(["w",`${label} ${r.n} baris, huruf diperkecil otomatis ke ${r.fs} px.`]);else s.warn.push(["",`${label} ${r.n} baris`])}
function render(ctx,s,i){
  s.warn=[];ctx.clearRect(0,0,W,H);ctx.textBaseline="alphabetic";ctx.letterSpacing="0px";metrics(ctx);
  if(s.type==="cover"){
    ctx.fillStyle="#081428";ctx.fillRect(0,0,W,H);photo(ctx,s,-28.14,-36.41,1289.95,799.88);
    const g=ctx.createLinearGradient(0,358.43,0,776.2);g.addColorStop(0,"rgba(8,20,40,0)");g.addColorStop(1,"rgba(8,20,40,1)");ctx.fillStyle=g;ctx.fillRect(0,358.43,W,417.77);
    if(imgs.logo)((im,x,y,w,h,al=0.5)=>{const iw=im.naturalWidth||im.width||1,ih=im.naturalHeight||im.height||1,sc=Math.min(w/iw,h/ih),dw=iw*sc,dh=ih*sc;ctx.drawImage(im,x+(w-dw)*al,y+(h-dh)/2,dw,dh)})(imgs.logo,414.9,31.13,250.2,76.87,0.5);
    ctx.fillStyle="#fff";ctx.beginPath();ctx.roundRect(108,798.47,864,369.24,19.12);ctx.fill();
    ctx.beginPath();ctx.moveTo(453.2,1088);ctx.lineTo(626.8,1088);ctx.lineTo(540,1212.7);ctx.closePath();ctx.fill();
    ctx.fillStyle="#DE192A";ctx.beginPath();ctx.moveTo(185.26,763.48);ctx.lineTo(408.48,763.48);ctx.lineTo(379.39,833.46);ctx.lineTo(156.17,833.46);ctx.closePath();ctx.fill();
    ctx.font="italic 800 37.32px KPop800";ctx.letterSpacing="0.92px";ctx.fillStyle="#F3F5F8";ctx.textAlign="center";ctx.fillText("KlipGov",282.33,767.2+39);ctx.textAlign="left";
    ctx.letterSpacing="-0.79px";const t=plain(s.text).trim(),L=layout(ctx,t,815.75,53.27,900,F),n=L.lines.length;
    draw(ctx,L,132.13,848.53,67.11,53.27,NAVY,false,{n:NAVY,s:NAVY,r:NAVY});ctx.letterSpacing="0px";
    if(n>4)s.warn.push(["x",`Judul ${n} baris, keluar dari kartu putih. Maksimal 4 baris.`]);else s.warn.push(["",`Judul ${n} baris`]);
    const c=t.length,wd=t?t.split(/\s+/).length:0;
    s.warn.push([c>95?"w":"",`Judul ${c} karakter (acuan render sekitar 95)`]);s.warn.push([wd<12||wd>15?"w":"",`Judul ${wd} kata (ideal 12 sampai 15)`]);
    if(!s.photo)s.warn.push(["x","Foto belum dipasang"]);
  }else if(s.type==="tutup"){
    ctx.fillStyle="#081428";ctx.fillRect(0,0,W,H);photo(ctx,s,0,0,W,H);
    const st=[[.30,0],[.352,.026],[.404,.097],[.456,.201],[.508,.327],[.56,.465],[.612,.603],[.664,.729],[.716,.833],[.768,.904],[.82,.93],[1,.96]],g=ctx.createLinearGradient(0,0,0,H);
    g.addColorStop(0,"rgba(8,20,40,0)");st.forEach(([p,a])=>g.addColorStop(p,`rgba(8,20,40,${a})`));ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
    if(bulat)ctx.drawImage(bulat,59.64,64.83,157.83,157.83);
    let fs=91.83,L,n,top;for(;;){L=layout(ctx,plain(s.text),800,fs,800,"KMont800");n=L.lines.length;top=Math.min(907.04,1300-n*fs*0.92);if(top>=850||fs<=64)break;fs-=4}
    top=Math.max(top,850);draw(ctx,L,158.45,top,fs*0.92,fs,"#fff",false,{n:"#fff",s:"#fff",r:"#fff"});
    const bottom=top+n*fs*0.92;if(bottom>1330)s.warn.push(["x",`Pertanyaan ${n} baris keluar dari tepi bawah. Pendekkan pertanyaannya.`]);
    else if(fs<91.83)s.warn.push(["w",`Pertanyaan ${n} baris, huruf diperkecil otomatis ke ${Math.round(fs*10)/10} px.`]);else s.warn.push(["",`Pertanyaan ${n} baris`]);
    if(!s.photo)s.warn.push(["x","Foto belum dipasang"]);
  }else{
    kertas(ctx);
    if(s.type==="isi1"){photo(ctx,s,0,746.22,W,603.78);aksen(ctx,97);const has=!!s.text2.trim(),lim=has?620:726;
      const r=isi(ctx,s,108,89.11,864,lim);kredit(ctx,s,62.78,640.37,443.87,"rgba(27,31,39,.6)","rgba(27,31,39,.6)");fitWarn(s,r,lim,"Teks");
      if(!s.photo)s.warn.push(["x","Foto belum dipasang"])}
    else if(s.type==="isi2"){photo(ctx,s,0,0,W,337.02);aksen(ctx,390);const has=!!s.text2.trim(),lim=has?1137:1180;
      const r=isi(ctx,s,108,382.36,864,lim);kredit(ctx,s,85.02,1157.2,432,"rgba(27,31,39,.6)","rgba(27,31,39,.6)");fitWarn(s,r,lim,"Teks");
      if(!s.photo)s.warn.push(["x","Foto belum dipasang"])}
    else if(s.type==="isi3"){photo(ctx,s,0,0,W,606.83);
      const g=ctx.createLinearGradient(0,330,0,606.83);g.addColorStop(0,"rgba(8,20,40,0)");g.addColorStop(1,"rgba(8,20,40,.88)");ctx.fillStyle=g;ctx.fillRect(0,330,W,276.83);
      aksen(ctx,634);const r=isi(ctx,s,108,626.21,864,1180);fitWarn(s,r,1180,"Teks");
      if(s.nama.trim()){ctx.letterSpacing="-0.53px";ctx.font=`900 35.87px ${F}`;ctx.fillStyle="#fff";ctx.fillText(s.nama.trim(),108,466+36);
        ctx.font=`400 35.87px ${F}`;ctx.fillStyle="rgba(255,255,255,.85)";ctx.fillText(s.jab.trim(),108,466+45.19+36);
        if(ctx.measureText(s.jab.trim()).width>864*0.9)s.warn.push(["w","Jabatan narasumber terlalu panjang untuk satu baris. Singkat sesuai sumber."]);ctx.letterSpacing="0px"}
      else s.warn.push(["w","Label narasumber kosong. Isi nama dan jabatan, atau pakai bentuk isi lain."]);
      if(!s.photo)s.warn.push(["x","Foto belum dipasang"])}
    else{ // blok: tahapan bernomor atau kartu angka, menggantikan foto
      aksen(ctx,97);const r=isi(ctx,s,108,89.11,864,640);let top=r.bottom+56;
      const items=s.blok.split(/\n+|\s*(?:→|->|·)\s*/).map(v=>v.replace(/^\d+[.)]\s+/,"").replace(/^\*{1,3}([^*:]+?)\s*:\s*\*{1,3}\s*/,"$1: ").trim()).filter(Boolean);
      if(!items.length)s.warn.push(["x","Isi blok masih kosong"]);
      else if(s.type==="blokT"){ctx.letterSpacing="-0.5px";const rows=items.map(t=>{const m=t.match(/^([^:]{1,30}):\s*(.*)$/),L=layout(ctx,m?`**${m[1].trim()}:** ${m[2]}`:t,864-136-40,36,400,F);return{L,h:Math.max(160,L.lines.length*44+64)}});
        const total=rows.reduce((a,b)=>a+b.h,0)+28*(rows.length-1);top=Math.max(top,Math.min(300,1180-total));let y=top;
        rows.forEach((rw,j)=>{ctx.fillStyle="#fff";ctx.beginPath();ctx.roundRect(108,y,864,rw.h,18);ctx.fill();ctx.fillStyle=NAVY;ctx.beginPath();ctx.arc(108+32+38,y+rw.h/2,38,0,Math.PI*2);ctx.fill();
          ctx.font=`900 40px ${F}`;ctx.fillStyle="#fff";ctx.textAlign="center";ctx.fillText(String(j+1),178,y+rw.h/2+14);ctx.textAlign="left";
          draw(ctx,rw.L,108+136,y+(rw.h-rw.L.lines.length*44)/2,44,36,INK,false,{n:INK,s:NAVY,r:RED});y+=rw.h+28});ctx.letterSpacing="0px";
        if(y-28>1180)s.warn.push(["x","Tahapan turun sampai menabrak logo di bawah. Kurangi tahap atau pangkas teks."]);else s.warn.push(["",`Teks ${r.n} baris, ${items.length} tahap`])}
      else{const k=Math.min(items.length,3),gap=48,cw=(864-gap*(k-1))/k,cards=items.slice(0,k).map(t=>{const m=t.match(/^([\d.,]+\s*(?:%|persen|juta|ribu|miliar|triliun)?)\s*(.*)$/i);return m?{num:m[1],lab:m[2]}:{num:"",lab:t}});
        let nfs=140;ctx.font=`900 ${nfs}px ${F}`;const mw=Math.max(...cards.map(c=>ctx.measureText(c.num).width));if(mw>cw-72-12)nfs=Math.floor(nfs*(cw-72-12)/mw);
        const labs=cards.map(c=>layout(ctx,c.lab,cw-72,34,400,F)),ml=Math.max(...labs.map(l=>l.lines.length)),ch=36+nfs*1.2+20+ml*42+36;top=Math.max(top,Math.min(280,1180-ch));
        cards.forEach((c,j)=>{const x=108+j*(cw+gap);ctx.fillStyle="#fff";ctx.beginPath();ctx.roundRect(x,top,cw,ch,18);ctx.fill();
          ctx.font=`900 ${nfs}px ${F}`;const nw=ctx.measureText(c.num).width;ctx.fillStyle=YEL;ctx.fillRect(x+36-6,top+36+nfs*0.08,nw+12,nfs*1.08);ctx.fillStyle=NAVY;ctx.fillText(c.num,x+36,top+36+nfs*0.98);
          draw(ctx,labs[j],x+36,top+36+nfs*1.2+20,42,34)});
        if(items.length>3)s.warn.push(["w",`${items.length} kartu, hanya 3 yang muat`]);if(top+ch>1180)s.warn.push(["x","Kartu angka menabrak logo di bawah. Pangkas teks di atasnya."]);else s.warn.push(["",`Teks ${r.n} baris, ${k} kartu angka`])}
    }
  }
  if(!s.text.trim())s.warn.push(["x","Teks masih kosong"]);
}
function mapAll(sl,meta,fotos){
  let isi=0;
  return sl.map((x,i)=>{const p=RK.parseSlide(x,i,sl.length);
    if(i===0){const t=(!p.body||/^\[judul\]$/i.test(p.body))?(meta.JUDUL||""):p.body;return mk("cover",plain(t))}
    let type;
    if(p.blok)type=/kartu|angka/.test(p.blok)?"blokK":"blokT";
    else if(/penutup|slide 5|pertanyaan/.test(p.note))type="tutup";
    else if(p.fld.atribusi||/narasumber|slide 4/.test(p.note))type="isi3";
    else if(/slide 2|746/.test(p.note))type="isi1";
    else if(/slide 3|337/.test(p.note))type="isi2";
    else if(p.last)type="tutup";
    else type=isi%2?"isi2":"isi1";
    if(type==="isi1"||type==="isi2")isi++;
    const s=mk(type,type==="tutup"?plain(p.text):p.text);
    if(p.fld.blok)s.blok=p.fld.blok.split(/\s+\/\s+|\s*(?:→|->|·)\s*/).map(v=>v.trim()).filter(Boolean).join("\n");
    if(p.fld.atribusi){const q=p.fld.atribusi.split(/\s*\/\s*/);s.nama=q[0]||"";s.jab=q.slice(1).join(", ")}
    if(p.fld.sumber)s.text2=p.fld.sumber;
    return s})}
RK.register({id:"klipgov",name:"klipgov",kit:"16g",hashtag:"#klipgov",format:"A",fam:F,metrics:M,accent:"#F5C518",accent2:"#E11D2A",
  types:[["cover","Cover"],["isi1","Isi, foto bawah (bentuk slide 2)"],["isi2","Isi, foto atas (bentuk slide 3)"],["isi3","Isi narasumber, foto atas dan label nama (bentuk slide 4)"],["blokT","Isi, tahapan bernomor (blok)"],["blokK","Isi, kartu angka berjajar (blok)"],["tutup","Penutup, pertanyaan di atas foto penuh"]],
  names:{cover:"Cover",isi1:"Isi",isi2:"Isi",isi3:"Narasumber",blokT:"Tahapan",blokK:"Kartu angka",tutup:"Penutup"},defaults:["cover","isi1","isi2","isi3","tutup"],closing:["tutup"],newIsi:k=>k%2?"isi2":"isi1",
  markHint:"Apit dengan <b>**dua bintang**</b> untuk stabilo kuning (angka capaian, maksimal tiga per slide), dengan <b>***tiga bintang***</b> untuk tebal miring merah (kalimat kunci narasumber). Baris kosong memisah alinea.",
  assets:{logo:A.logo},fontCss:`@font-face{font-family:KOpenSauce;font-weight:400;src:url(${A.os4}) format('opentype')}@font-face{font-family:KOpenSauce;font-weight:700;src:url(${A.os7}) format('opentype')}@font-face{font-family:KOpenSauce;font-weight:700;font-style:italic;src:url(${A.os7i}) format('opentype')}@font-face{font-family:KOpenSauce;font-weight:900;src:url(${A.os9}) format('opentype')}@font-face{font-family:KPop800;font-weight:800;font-style:italic;src:url(${A.pop})}@font-face{font-family:KMont800;font-weight:800;src:url(${A.mont})}`,
  fontLoads:["900 53px KOpenSauce","italic 800 37px KPop800","800 91px KMont800"],imgs,render,mapAll,
  ui:s=>({text:s.type==="cover"?"Judul cover":s.type==="tutup"?"Pertanyaan penutup":s.type==="isi3"?"Teks isi (kalimat kunci narasumber pakai ***tebal miring***)":"Teks isi",
    t2:s.type==="isi1"||s.type==="isi2"?"Kredit sumber: judul bahan / nama lembaga (pendek, sekitar 20 karakter)":null,
    blok:s.type==="blokT"?"Satu tahap per baris. Kata sebelum titik dua jadi label tebal.":s.type==="blokK"?"Satu kartu per baris, angka di depan, contoh: 6.000 guru MI dilatih":null,
    lbl:s.type==="isi3"?["Nama narasumber","Jabatan resmi"]:null,file:!/^blok/.test(s.type)}),tcase:null});
})();

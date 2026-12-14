(()=>{const {W,H,layout,photo,plain,mk}=RK;const imgs={};
// yapberita, kit 16f versi Kertas Terang: latar abu kebiruan, kotak judul dongker berbayang biru, garis tanggal dan nomor slide, label narasumber berpanel putih
const A={o4:"./fonts/opensauce-400.woff2",o7:"./fonts/opensauce-700.woff2",o9:"./fonts/opensauce-900.woff2",gi:"./fonts/montserrat-700i.woff2",logo:"./assets/yapberita/logo.png"};
const F="KYapOS",G="KYapGotham",BG="#F2F4F6",INK="#15202B",DONG="#0B1E33",BIRU="#0077C2",BIRU2="#10B4F8",ABU="#5F6B78",TXT={n:INK,s:BIRU,r:INK};
const MET={};function met(ctx,fam,w){const k=fam+w;if(MET[k])return MET[k];ctx.save();ctx.font=`${w} 100px ${fam}`;const m=ctx.measureText("Hg");ctx.restore();
  const r=m.fontBoundingBoxAscent?{asc:m.fontBoundingBoxAscent/100,cont:(m.fontBoundingBoxAscent+m.fontBoundingBoxDescent)/100}:{asc:.95,cont:1.25};return MET[k]=r}
function drawL(ctx,L,x,y,lh,fs,fam,col,w=400){const m=met(ctx,fam,w);
  L.lines.forEach((ln,i)=>{if(!ln)return;const by=y+i*lh+(lh-m.cont*fs)/2+m.asc*fs;let tx=x;
    for(const sg of ln){ctx.font=L.fonts[sg.s];ctx.fillStyle=col[sg.s];ctx.fillText(sg.t,tx,by);tx+=sg.w}})}
function one(ctx,t,x,y,h,fs,w,col,ls=0,align="left",bw=0){ctx.letterSpacing=ls+"px";ctx.font=`${w} ${fs}px ${F}`;const m=met(ctx,F,w);ctx.fillStyle=col;ctx.textAlign=align;
  ctx.fillText(t,align==="right"?x+bw:align==="center"?x+bw/2:x,y+(h-m.cont*fs)/2+m.asc*fs);const tw=ctx.measureText(t).width;ctx.textAlign="left";ctx.letterSpacing="0px";return tw}
function isi(ctx,s,x,y,w,lim){let fs=40,L,n,bottom;
  for(;;){ctx.letterSpacing=(-0.01468*fs)+"px";L=layout(ctx,s.text,w,fs,400,F);n=L.lines.length;bottom=y+n*fs*1.26;if(bottom<=lim||fs<=34)break;fs-=2}
  drawL(ctx,L,x,y,fs*1.26,fs,F,TXT);ctx.letterSpacing="0px";
  if(bottom>lim)s.warn.push(["x",`Teks ${n} baris menabrak elemen di bawahnya walau huruf sudah 34 px. Pangkas naskahnya.`]);
  else if(fs<40)s.warn.push(["w",`Teks ${n} baris, huruf diperkecil otomatis ke ${fs} px.`]);else s.warn.push(["",`Teks ${n} baris (batas 12 pada 40 px)`]);
  return{fs,n,bottom}}
function kabut(ctx,x,y,w,h){const g=ctx.createLinearGradient(0,y,0,y+h);for(let k=0;k<=10;k++){const t=k/10;g.addColorStop(t,`rgba(242,244,246,${Math.min(1,Math.pow(t,1.6)*1.08)})`)}ctx.fillStyle=g;ctx.fillRect(x,y,w,h)}
function logo(ctx){if(imgs.logo)ctx.drawImage(imgs.logo,34.81,37.55,139.85,139.85)}
const nomor=(ctx,i,y)=>{const n=RK.count?RK.count():0;if(n)one(ctx,`${i+1}/${n}`,848,y,40,26,700,ABU,3,"right",180)};
const items=s=>s.blok.split(/\n+|\s*(?:→|->|·)\s*/).map(v=>v.replace(/^\d+[.)]\s+/,"").trim()).filter(Boolean);
function sumber(ctx,s,y){const t=s.text2.trim();if(!t)return y;const L=layout(ctx,/^sumber/i.test(t)?t:"Sumber: "+t,983.56,24,400,F);drawL(ctx,L,51.84,y,32,24,F,{n:ABU,s:ABU,r:ABU});return y+L.lines.length*32}
function kepala(ctx,s,i){logo(ctx);const g=(s.bln||"LAPORAN").toUpperCase();if(one(ctx,g,204,72,40,26,700,ABU,3)>640*0.9)s.warn.push(["w","Garis tanggal terlalu panjang. Pakai bentuk LAPORAN · 2 DES 2026."]);
  if(!/\d{4}/.test(g))s.warn.push(["w","Garis tanggal belum memuat tanggal terbit."]);nomor(ctx,i,72);ctx.fillStyle=INK;ctx.fillRect(204,136,824,3)}
function render(ctx,s,i){
  s.warn=[];ctx.clearRect(0,0,W,H);ctx.textBaseline="alphabetic";ctx.letterSpacing="0px";ctx.fillStyle=BG;ctx.fillRect(0,0,W,H);
  if(s.type==="cover"){
    photo(ctx,s,0,0,1080,941.84);kabut(ctx,0,631.2,1080,473.8);
    ctx.fillStyle=BIRU2;ctx.fillRect(94.11,890.73,907.78,370.67);ctx.fillStyle=DONG;ctx.fillRect(78.11,874.73,907.78,370.67);
    ctx.letterSpacing="-0.9733px";const t=plain(s.text).trim(),L=layout(ctx,t,867.29,65.68,900,F);for(const k in L.fonts)L.fonts[k]=`900 65.68px ${F}`;
    const n=L.lines.length;drawL(ctx,L,104.74,887.73,82.76,65.68,F,{n:"#fff",s:"#fff",r:"#fff"},900);ctx.letterSpacing="0px";
    const rb=s.text2.trim().toUpperCase();if(rb){ctx.letterSpacing="3px";ctx.font=`700 26px ${F}`;const tw=ctx.measureText(rb).width;ctx.letterSpacing="0px";
      ctx.fillStyle="#fff";ctx.fillRect(78.11,796,tw+44,54);one(ctx,rb,78.11+22,796,54,26,700,DONG,3);if(rb.split(/\s+/).length>2)s.warn.push(["w","Label rubrik sebaiknya satu kata kategori netral, misalnya HUKUM atau TRANSPORTASI."])}
    ctx.font=`italic 400 33.73px ${G}`;const mg=met(ctx,G,"italic 400");ctx.fillStyle=INK;ctx.textAlign="center";ctx.fillText("YapBerita",822.18+92.66,1280.23+(47.227-mg.cont*33.73)/2+mg.asc*33.73);ctx.textAlign="left";
    logo(ctx);
    if(n>4)s.warn.push(["x",`Judul ${n} baris, keluar dari kotak dongker. Maksimal 4 baris, padatkan judulnya.`]);else s.warn.push(["",`Judul ${n} baris`]);
    const c=t.length,wd=t?t.split(/\s+/).length:0;
    s.warn.push([c>74?"x":"",`Judul ${c} karakter (plafon 74)`]);s.warn.push([wd<12||wd>15?"w":"",`Judul ${wd} kata (ideal 12 sampai 15; plafon 74 yang menang)`]);
    if(/\*/.test(s.text))s.warn.push(["w","Judul cover yapberita tidak memakai penekanan. Bintangnya diabaikan."]);
    if(!s.photo)s.warn.push(["x","Foto belum dipasang"]);
  }else if(s.type==="isi1"){
    photo(ctx,s,0,811.04,1080,538.96);kepala(ctx,s,i);isi(ctx,s,51.84,175.24,983.56,780);
    if(!s.photo)s.warn.push(["x","Foto belum dipasang"]);
  }else if(s.type==="isi2"){
    photo(ctx,s,-10.8,0,1090.8,588.35);kabut(ctx,-12,233.4,1100,473.8);logo(ctx);nomor(ctx,i,640);isi(ctx,s,40.21,705.17,999.58,1320);
    if(!s.photo)s.warn.push(["x","Foto belum dipasang"]);
  }else if(s.type==="kutip"){
    photo(ctx,s,-10.8,0,1090.8,588.35);kabut(ctx,-17.55,310.2,1100,396.97);logo(ctx);
    if(s.nama.trim()){ctx.letterSpacing="-0.6667px";const JL=s.jab.trim()?layout(ctx,s.jab.trim(),962.05-56-10,45.03,900,F):{lines:[],fonts:{}};for(const k in JL.fonts)JL.fonts[k]=`900 45.03px ${F}`;
      const ph=Math.max(149.47,36+(1+JL.lines.length)*56.73);ctx.fillStyle="#fff";ctx.fillRect(58.83,340,962.05,ph);ctx.fillStyle=BIRU;ctx.fillRect(58.83,340,10,ph);
      ctx.font=`900 45.03px ${F}`;const m=met(ctx,F,900);ctx.fillStyle=BIRU;ctx.fillText(s.nama.trim(),58.83+10+28,358+(56.73-m.cont*45.03)/2+m.asc*45.03);
      if(ctx.measureText(s.nama.trim()).width>(962.05-66)*0.9)s.warn.push(["w","Nama narasumber terlalu panjang untuk satu baris."]);
      if(JL.lines.length)drawL(ctx,JL,58.83+10+28,358+56.73,56.73,45.03,F,{n:INK,s:INK,r:INK},900);ctx.letterSpacing="0px";
      if(JL.lines.length>2)s.warn.push(["w","Jabatan lebih dari dua baris. Singkat sesuai sumber."])}
    else s.warn.push(["x","Label narasumber kosong. Slide kutipan yapberita hanya dipakai bila kutipannya terverifikasi beserta atribusinya; kalau tidak, pakai slide isi."]);
    let fs=66.67,L,n;for(;;){ctx.letterSpacing=(-0.015*fs)+"px";L=layout(ctx,plain(s.text),962.34,fs,700,F);for(const k in L.fonts)L.fonts[k]=`700 ${fs}px ${F}`;n=L.lines.length;if(786.1+n*fs*1.26<=1335||fs<=54)break;fs-=4}
    drawL(ctx,L,58.83,786.1,fs*1.26,fs,F,{n:INK,s:INK,r:INK},700);ctx.letterSpacing="0px";
    if(786.1+n*fs*1.26>1335)s.warn.push(["x",`Kutipan ${n} baris keluar dari bingkai. Pakai potongan kutipan yang lebih pendek.`]);
    else if(fs<66.67)s.warn.push(["w",`Kutipan ${n} baris, huruf diperkecil otomatis ke ${Math.round(fs*10)/10} px.`]);else s.warn.push(["",`Kutipan ${n} baris`]);
    if(/\*/.test(s.text))s.warn.push(["w","Kutipan yapberita tidak memakai penekanan. Bintangnya diabaikan."]);
    if(!s.photo)s.warn.push(["x","Foto belum dipasang"]);
  }else{ // blok di slide isi berkepala garis tanggal, menggantikan band foto
    kepala(ctx,s,i);const r=isi(ctx,s,51.84,175.24,983.56,s.type==="blokTab"?900:900);const it=items(s);let top=r.bottom+80;
    if(!it.length)s.warn.push(["x","Isi blok masih kosong"]);
    else if(s.type==="blokTab"){ // tabel dua kolom: kiri nama, kanan nilai
      const rows=it.map(t=>{const m=t.match(/^(.+?):\s*(.+)$/);return m?[plain(m[1]),plain(m[2])]:[plain(t),""]}),rh=rows.length>7?58:68,fs=rows.length>7?30:34;
      top=r.bottom+80;let over=0;
      rows.forEach(([a,b],k)=>{const y=top+k*rh;if(k){ctx.fillStyle="#DCE2E8";ctx.fillRect(51.84,y,983.56,2)}
        ctx.font=`700 ${fs}px ${F}`;const wb=ctx.measureText(b).width;const wa=one(ctx,a,51.84,y,rh,fs,400,INK);one(ctx,b,51.84,y,rh,fs,700,BIRU,0,"right",983.56);
        if(wa+wb>983.56-40)over++});
      const end=sumber(ctx,s,top+rows.length*rh+14);
      if(over)s.warn.push(["x",`${over} baris tabel terlalu panjang, kolom kiri dan kanan bertabrakan. Singkat nama atau nilainya.`]);
      if(end>1320)s.warn.push(["x","Tabel turun sampai tepi bawah. Kurangi baris atau pangkas teks di atasnya."]);else s.warn.push(["",`Tabel ${rows.length} baris`]);
    }else{ // kartu penanda: LABEL / JUDUL / keterangan, panel putih bergaris biru di kiri
      const [lab,jud,kt]=it,JL=layout(ctx,plain(jud||""),983.56-76,48,900,F);for(const k in JL.fonts)JL.fonts[k]=`900 48px ${F}`;
      const KL=kt?layout(ctx,plain(kt),983.56-76,30,400,F):null,h=36+40+12+JL.lines.length*60+(KL?12+KL.lines.length*42:0)+36;
      top=r.bottom+80;ctx.fillStyle="#fff";ctx.fillRect(51.84,top,983.56,h);ctx.fillStyle=BIRU;ctx.fillRect(51.84,top,10,h);
      one(ctx,(lab||"").toUpperCase(),51.84+48,top+36,40,26,700,ABU,3);drawL(ctx,JL,51.84+48,top+36+52,60,48,F,{n:DONG,s:DONG,r:DONG},900);
      if(KL)drawL(ctx,KL,51.84+48,top+36+52+JL.lines.length*60+12,42,30,F,TXT);
      const end=sumber(ctx,s,top+h+18);if(it.length<2)s.warn.push(["x","Kartu penanda butuh minimal label dan judul: Blok: LABEL / JUDUL / keterangan"]);
      if(JL.lines.length>2)s.warn.push(["w","Judul kartu lebih dari dua baris. Pendekkan."]);
      if(end>1320)s.warn.push(["x","Kartu turun sampai tepi bawah. Pangkas teks di atasnya."]);else s.warn.push(["","Kartu penanda"]);
    }
  }
  if(!s.text.trim())s.warn.push(["x","Teks masih kosong"]);
}
const BLN=["JAN","FEB","MAR","APR","MEI","JUN","JUL","AGU","SEP","OKT","NOV","DES"];
function garis(meta){const t=(meta.TANGGAL||"").trim(),m=t.match(/(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})/);if(!m)return"LAPORAN";
  const b=BLN.find(x=>m[2].toUpperCase().startsWith(x))||m[2].slice(0,3).toUpperCase();return`LAPORAN · ${m[1]} ${b} ${m[3]}`}
function mapAll(sl,meta,fotos){
  let isi=0;const g=garis(meta);
  return sl.map((x,i)=>{const p=RK.parseSlide(x,i,sl.length);let segs=p.segs.slice(),rb="";const ri=segs.findIndex(v=>/^Rubrik\s*:/i.test(v));if(ri>=0){rb=segs[ri].replace(/^Rubrik\s*:\s*/i,"");segs.splice(ri,1)}
    if(i===0){const t=(!segs.length||/^\[judul\]$/i.test(segs[0]))?(meta.JUDUL||""):segs.join(" ");const s=mk("cover",plain(t));s.text2=rb||meta.RUBRIK||"";return s}
    let type;
    if(p.blok)type=/tabel|kolom/.test(p.blok)?"blokTab":"blokP";
    else if(p.fld.atribusi)type="kutip";
    else if(/slide 2|811/.test(p.note))type="isi1";
    else if(/slide 3|588|705/.test(p.note))type="isi2";
    else type=isi%2?"isi2":"isi1";
    if(/^isi/.test(type))isi++;
    const s=mk(type,segs.join("\n\n"));s.bln=g;
    if(p.fld.blok)s.blok=p.fld.blok.split(/\s+\/\s+|\s*(?:→|->|·)\s*/).map(v=>v.trim()).filter(Boolean).join("\n");
    if(p.fld.atribusi){const q=p.fld.atribusi.split(/\s*\/\s*/);s.nama=q[0]||"";s.jab=q.slice(1).join(", ")}
    if(p.fld.sumber)s.text2=p.fld.sumber;
    return s})}
RK.register({id:"yapberita",name:"yapberita",kit:"16f",hashtag:"#yapberita",format:"B",fam:F,metrics:{asc:.95,cont:1.25},accent:"#10B4F8",accent2:BIRU,
  types:[["cover","Cover"],["isi1","Isi, garis tanggal dan foto bawah (bentuk slide 2)"],["isi2","Isi, foto atas teks bawah (bentuk slide 3)"],["blokTab","Isi, tabel dua kolom (blok)"],["blokP","Isi, kartu penanda (blok)"],["kutip","Kutipan dengan panel narasumber (bentuk slide 4)"]],
  names:{cover:"Cover",isi1:"Isi",isi2:"Isi",blokTab:"Tabel",blokP:"Kartu penanda",kutip:"Kutipan"},defaults:["cover","isi1","isi2","kutip"],closing:["kutip"],newIsi:k=>k%2?"isi2":"isi1",
  markHint:"Apit dengan <b>**dua bintang**</b> untuk sorot biru (fakta yang wajib diingat, bukan kata sifat), dengan <b>***tiga bintang***</b> untuk rincian tebal miring (angka berderet, nomor aturan). Judul cover dan kutipan tanpa penekanan. Baris kosong memisah alinea.",
  assets:{logo:A.logo},fontCss:`@font-face{font-family:${F};font-weight:400;src:url(${A.o4}) format('opentype')}@font-face{font-family:${F};font-weight:700;src:url(${A.o7}) format('opentype')}@font-face{font-family:${F};font-weight:900;src:url(${A.o9}) format('opentype')}@font-face{font-family:${G};font-style:italic;font-weight:400;src:url(${A.gi})}`,
  fontLoads:[`400 40px ${F}`,`700 40px ${F}`,`900 66px ${F}`,`italic 400 34px ${G}`],imgs,render,mapAll,
  ui:s=>({text:s.type==="cover"?"Judul cover (tanpa penekanan, plafon 74 karakter)":s.type==="kutip"?"Kutipan, disalin persis":/^blok/.test(s.type)?"Teks di atas blok":"Teks isi",
    t2:s.type==="cover"?"Label rubrik (satu kata kategori netral, kosongkan bila tidak ada)":/^blok/.test(s.type)?"Baris sumber di bawah blok (opsional)":null,
    blok:s.type==="blokTab"?"Satu baris tabel per baris, nama dan nilai dipisah titik dua, contoh: Bandara Juanda: 06.00 WIB":s.type==="blokP"?"Tiga baris: label, judul, keterangan. Contoh: NOMOR SIARAN PERS / 123/HM/2026 / Diterbitkan 2 Desember 2026":null,
    lbl:s.type==="kutip"?["Nama narasumber","Jabatan sesuai sumber"]:null,file:!/^blok/.test(s.type)}),tcase:null});
})();

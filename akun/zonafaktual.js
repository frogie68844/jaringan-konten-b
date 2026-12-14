(()=>{const {W,H,layout,photo,plain,mk}=RK;const imgs={};
// zonafaktual, kit 16b v2 Buku Harian Kita: kertas abu, foto cetak miring berselotip, stabilo limau, coretan merah Caveat
const A={bri:"./fonts/bricolage-var.woff2",cav:"./fonts/caveat-700.woff2",cover:"./assets/zonafaktual/logo-cover.png",kop:"./assets/zonafaktual/logo-kop.png"};
const F="KZFBri",C="KZFCaveat",BG="#ECEEE7",INK="#1B1B1F",LIM="#D6F93F",RED="#E01E1E",TAPE="rgba(214,249,63,0.85)";
let kopImg=null;{const i=new Image();i.onload=()=>{kopImg=i;RK.redraw&&RK.redraw()};i.src=A.kop}
const MET={};function met(ctx,fam,w){const k=fam+w;if(MET[k])return MET[k];ctx.save();ctx.font=`${w} 100px ${fam}`;const m=ctx.measureText("Hg");ctx.restore();
  const r=m.fontBoundingBoxAscent?{asc:m.fontBoundingBoxAscent/100,cont:(m.fontBoundingBoxAscent+m.fontBoundingBoxDescent)/100}:{asc:.95,cont:1.25};return MET[k]=r}
// rincian zonafaktual tebal tegak, bukan miring: ukur ulang segmen rincian
function lay(ctx,t,w,fs,base=400){const L=layout(ctx,t,w,fs,base,F);L.fonts.r=`700 ${fs}px ${F}`;
  L.lines.forEach(ln=>ln&&ln.forEach(sg=>{if(sg.s==="r"){ctx.font=L.fonts.r;sg.w=ctx.measureText(sg.t).width}}));return L}
// stabilo: pita limau dari 52 sampai 92 persen tinggi baris, di belakang huruf tinta
function drawL(ctx,L,x,y,lh,fs,w=400,col=INK){const m=met(ctx,F,w);
  L.lines.forEach((ln,i)=>{if(!ln)return;const top=y+i*lh,by=top+(lh-m.cont*fs)/2+m.asc*fs,xs=[];let tx=x;for(const sg of ln){xs.push(tx);tx+=sg.w}
    let k=0;while(k<ln.length){if(ln[k].s!=="s"){k++;continue}let j=k;while(j<ln.length&&ln[j].s==="s")j++;let e=j-1;while(e>k&&ln[e].t===" ")e--;
      ctx.fillStyle=LIM;ctx.fillRect(xs[k],top+lh*.52,xs[e]+ln[e].w-xs[k],lh*.40);k=j}
    ln.forEach((sg,k)=>{ctx.font=L.fonts[sg.s];ctx.fillStyle=col;ctx.fillText(sg.t,xs[k],by)})})}
function cav(ctx,t,x,y,fs,lh,rot=0,col=RED,align="left",w=0){if(!t)return 0;ctx.save();ctx.translate(x,y);if(rot)ctx.rotate(rot*Math.PI/180);ctx.font=`700 ${fs}px ${C}`;const m=met(ctx,C,700);
  ctx.fillStyle=col;ctx.textAlign=align;ctx.fillText(t,align==="right"?w:0,(lh-m.cont*fs)/2+m.asc*fs);const tw=ctx.measureText(t).width;ctx.restore();return tw}
// foto cetak: bingkai putih berbibir, diputar di sekitar titik tengahnya, berbayang
function cetak(ctx,s,x,y,w,h,pad,padB,rot){ctx.save();ctx.translate(x+w/2,y+h/2);ctx.rotate(rot*Math.PI/180);ctx.shadowColor="rgba(27,27,31,0.16)";ctx.shadowBlur=22;ctx.shadowOffsetY=10;
  ctx.fillStyle="#fff";ctx.fillRect(-w/2,-h/2,w,h);ctx.shadowColor="transparent";ctx.fillStyle="#CFD3C8";ctx.fillRect(-w/2+pad,-h/2+pad,w-2*pad,h-pad-padB);
  photo(ctx,s,-w/2+pad,-h/2+pad,w-2*pad,h-pad-padB);ctx.restore()}
function tape(ctx,x,y,w,h,rot){ctx.save();ctx.translate(x+w/2,y+h/2);ctx.rotate(rot*Math.PI/180);ctx.fillStyle=TAPE;ctx.fillRect(-w/2,-h/2,w,h);ctx.restore()}
function kop(ctx,x=802,y=40,rot=0){ctx.save();ctx.translate(x+111,y+32);if(rot)ctx.rotate(rot*Math.PI/180);ctx.fillStyle=INK;ctx.beginPath();ctx.roundRect(-111,-32,222,64,32);ctx.fill();
  if(kopImg)((im,x,y,w,h,al=0.5)=>{const iw=im.naturalWidth||im.width||1,ih=im.naturalHeight||im.height||1,sc=Math.min(w/iw,h/ih),dw=iw*sc,dh=ih*sc;ctx.drawImage(im,x+(w-dw)*al,y+(h-dh)/2,dw,dh)})(kopImg,-111+27,-32+5,167,54,0.5);ctx.restore()}
function isi(ctx,s,x,y,w,lim,label="Teks"){const L=lay(ctx,s.text,w,40),n=L.lines.length,bottom=y+n*54;drawL(ctx,L,x,y,54,40);
  if(bottom>lim)s.warn.push(["x",`${label} ${n} baris, melewati daya tampung slide ini. Pindahkan sisanya ke slide berikutnya atau pakai halaman penuh. Jangan kecilkan huruf.`]);
  else s.warn.push(["",`${label} ${n} baris`]);return{n,bottom}}
const items=s=>s.blok.split(/\n+|\s*(?:→|->|·)\s*/).map(v=>v.replace(/^\d+[.)]\s+/,"").trim()).filter(Boolean);
function boxCheck(ctx,x,y,check){ctx.save();ctx.translate(x,y);ctx.strokeStyle=INK;ctx.lineWidth=4;ctx.lineCap="round";ctx.lineJoin="round";ctx.stroke(new Path2D("M8 10c16-2 32-1 47 1 1 15 1 30-1 44-15 1-31 1-46-1-1-14-1-29 0-44z"));
  if(check){ctx.strokeStyle=RED;ctx.lineWidth=6;ctx.stroke(new Path2D("M16 32l12 12 24-28"))}ctx.restore()}
function render(ctx,s,i){
  s.warn=[];ctx.clearRect(0,0,W,H);ctx.textBaseline="alphabetic";ctx.letterSpacing="0px";ctx.fillStyle=BG;ctx.fillRect(0,0,W,H);
  if(s.type==="cover"){
    cetak(ctx,s,96,90,888,640,22,80,-2);tape(ctx,430,62,220,56,3);
    const cr=s.text2.trim();if(cr){if(cav(ctx,cr,610,620,54,56,-4)>440)s.warn.push(["x","Coretan cover lebih dari kotaknya. Maksimal lima kata, sekitar 20 karakter."]);
      ctx.save();ctx.translate(530,640);ctx.strokeStyle=RED;ctx.lineWidth=4;ctx.lineCap="round";ctx.lineJoin="round";ctx.stroke(new Path2D("M76 20C50 10 22 22 10 56"));ctx.stroke(new Path2D("M4 42l6 16 16-6"));ctx.restore();
      if(cr.split(/\s+/).length>5)s.warn.push(["w","Coretan lebih dari lima kata."])}
    else s.warn.push(["w","Coretan tangan cover kosong."]);
    ctx.letterSpacing="-1.5px";const L=lay(ctx,s.text.trim(),936,66,800);for(const k of["n","s"])L.fonts[k]=`800 66px ${F}`;L.fonts.r=`800 66px ${F}`;
    const n=L.lines.length;drawL(ctx,L,72,790,82,66,800);ctx.letterSpacing="0px";
    if(imgs.logo)((im,x,y,w,h,al=0.5)=>{const iw=im.naturalWidth||im.width||1,ih=im.naturalHeight||im.height||1,sc=Math.min(w/iw,h/ih),dw=iw*sc,dh=ih*sc;ctx.drawImage(im,x+(w-dw)*al,y+(h-dh)/2,dw,dh)})(imgs.logo,72,1196,214,97,0);cav(ctx,"geser, ya",608,1220,40,56,0,"rgba(27,27,31,0.7)","right",400);
    if(n>4)s.warn.push(["x",`Judul ${n} baris, menabrak logo. Maksimal 4 baris.`]);else s.warn.push(["",`Judul ${n} baris`]);
    const t=plain(s.text).trim(),c=t.length,wd=t?t.split(/\s+/).length:0;
    s.warn.push([c>90?"x":"",`Judul ${c} karakter (plafon 90)`]);s.warn.push([wd<12||wd>15?"w":"",`Judul ${wd} kata (ideal 12 sampai 15)`]);
    if(!/\*\*/.test(s.text))s.warn.push(["w","Belum ada stabilo di judul. Apit inti kabar atau pembalikannya dengan **dua bintang**."]);
    if(!s.photo)s.warn.push(["x","Foto belum dipasang"]);
  }else if(s.type==="atas"){
    cetak(ctx,s,64,72,952,560,18,18,-1);tape(ctx,420,46,240,52,2);kop(ctx,802,582,-1);
    cav(ctx,s.text2.trim(),64,676,58,62);isi(ctx,s,64,750,952,1290);
    if(!s.photo)s.warn.push(["x","Foto belum dipasang"]);
  }else if(s.type==="bawah"){
    kop(ctx);cav(ctx,s.text2.trim(),64,120,58,62);isi(ctx,s,64,194,952,690);cetak(ctx,s,64,730,952,560,18,18,1.2);tape(ctx,120,704,200,52,-3);
    if(!s.photo)s.warn.push(["x","Foto belum dipasang"]);
  }else if(s.type==="penuh"){
    ctx.fillStyle="#F4F5F0";ctx.fillRect(0,0,W,H);ctx.fillStyle="rgba(27,27,31,0.10)";for(let y=216+53;y<1296;y+=54)ctx.fillRect(0,y,W,1);
    ctx.fillStyle="rgba(224,30,30,0.45)";ctx.fillRect(92,0,3,H);kop(ctx);cav(ctx,s.text2.trim(),124,120,64,70);isi(ctx,s,124,230,892,1202);
    const sb=s.srcl.trim();if(sb){ctx.font=`600 22px ${F}`;ctx.fillStyle="rgba(27,27,31,0.6)";const m=met(ctx,F,600);ctx.fillText(/^sumber/i.test(sb)?sb:"Sumber: "+sb,124,1250+(40-m.cont*22)/2+m.asc*22)}
  }else if(s.type==="fakta"){
    kop(ctx);cav(ctx,s.text2.trim()||"Relate nggak sih?",64,120,84,88);
    const PL=lay(ctx,s.text,952,46),pn=PL.lines.length;drawL(ctx,PL,64,250,60,46);if(pn>3)s.warn.push(["x",`Teks pembuka ${pn} baris, maksimal 3.`]);
    const it=items(s),angka=plain(it[0]||""),kal=it.slice(1).join(" "),sb=s.srcl.trim();
    const KL=lay(ctx,kal,552,38),h=40+30+10+124+8+KL.lines.length*48+(sb?20+28:0)+40;
    ctx.save();ctx.translate(64+320,480+h/2);ctx.rotate(-1.5*Math.PI/180);ctx.shadowColor="rgba(27,27,31,0.15)";ctx.shadowBlur=18;ctx.shadowOffsetY=8;ctx.fillStyle=LIM;ctx.fillRect(-320,-h/2,640,h);ctx.shadowColor="transparent";
    let y=-h/2+40;ctx.letterSpacing="2.6px";ctx.font=`800 24px ${F}`;let m=met(ctx,F,800);ctx.fillStyle=INK;ctx.fillText("FAKTANYA",-320+44,y+m.asc*24);ctx.letterSpacing="0px";y+=40;
    ctx.letterSpacing="-3px";ctx.font=`800 120px ${F}`;const aw=ctx.measureText(angka).width;ctx.fillText(angka,-320+44,y+(124-m.cont*120)/2+m.asc*120);ctx.letterSpacing="0px";y+=132;
    drawL(ctx,KL,-320+44,y,48,38);y+=KL.lines.length*48;
    if(sb){ctx.font=`600 22px ${F}`;ctx.fillText(/^sumber/i.test(sb)?sb:"Sumber: "+sb,-320+44,y+20+met(ctx,F,600).asc*22)}ctx.restore();
    if(aw>552)s.warn.push(["x","Angka di kartu stabilo terlalu panjang."]);if(kal.length>65)s.warn.push(["w",`Kalimat kartu stabilo ${kal.length} karakter, aman sampai sekitar 65.`]);
    if(!sb)s.warn.push(["x","Baris sumber kartu stabilo kosong. Kartu tanpa sumber tidak dipakai."]);
    if(480+h>1080)s.warn.push(["x","Kartu stabilo turun menimpa coretan penutup. Pendekkan kalimatnya."]);
    cetak(ctx,s,660,930,360,390,18,64,4);cav(ctx,s.nama.trim(),64,1100,52,56,-2);
    if(!it.length)s.warn.push(["x","Isi kartu stabilo kosong: Blok: angka / kalimat temuan"]);else s.warn.push(["","Slide FAKTANYA"]);
    if(!s.photo)s.warn.push(["w","Foto kecil belum dipasang."]);
  }else{ // ngaku + kata sains
    kop(ctx);ctx.letterSpacing="-1.5px";const TL=lay(ctx,s.text.trim()||"Ngaku aja, **kamu yang mana?**",952,64,800);for(const k in TL.fonts)TL.fonts[k]=`800 64px ${F}`;drawL(ctx,TL,64,150,78,64,800);ctx.letterSpacing="0px";
    const it=items(s).slice(0,3);it.forEach((t,k)=>{const y=360+k*120,mark=/^\*\*.*\*\*$/.test(t.trim()),u=plain(t);boxCheck(ctx,64,y+10,mark);
      ctx.font=`400 44px ${F}`;const m=met(ctx,F,400);ctx.fillStyle=INK;ctx.fillText(u,64+108,y+(84-m.cont*44)/2+m.asc*44);const tw=ctx.measureText(u).width;
      if(mark){ctx.save();ctx.translate(64+92,y-10);ctx.scale((tw+60)/430,1);ctx.strokeStyle=RED;ctx.lineWidth=4;ctx.lineCap="round";ctx.stroke(new Path2D("M30 20C120 0 330 4 420 30c20 30-40 60-200 64C70 98 6 76 14 48 20 30 60 18 110 14"));ctx.restore()}
      if(u.length>28||tw>844)s.warn.push(["x",`Pilihan ${k+1} ${u.length} karakter, maksimal 28 supaya tidak melipat.`])});
    if(it.length!==3)s.warn.push(["w",`Pilihan NGAKU ada ${it.length}, kit memakai tiga.`]);
    const KS=lay(ctx,s.nama.trim(),872,38),sb=s.srcl.trim(),bh=36+30+12+KS.lines.length*50+(sb?16+30:0)+36;
    ctx.save();ctx.strokeStyle="rgba(27,27,31,0.35)";ctx.lineWidth=3;ctx.setLineDash([12,8]);ctx.beginPath();ctx.roundRect(65.5,761.5,949,bh-3,24);ctx.stroke();ctx.restore();
    ctx.letterSpacing="2.6px";ctx.font=`800 24px ${F}`;ctx.fillStyle=INK;ctx.fillText("KATA SAINS",104,760+36+met(ctx,F,800).asc*24);ctx.letterSpacing="0px";
    drawL(ctx,KS,104,760+36+42,50,38);if(sb){ctx.font=`600 22px ${F}`;ctx.fillStyle="rgba(27,27,31,0.7)";ctx.fillText(/^sumber/i.test(sb)?sb:"Sumber: "+sb,104,760+36+42+KS.lines.length*50+16+met(ctx,F,600).asc*22)}
    if(!s.nama.trim())s.warn.push(["x","Kotak KATA SAINS kosong."]);if(s.nama.trim().length>165)s.warn.push(["x",`Isi KATA SAINS ${s.nama.trim().length} karakter, aman sampai sekitar 165.`]);
    if(!sb)s.warn.push(["w","Sumber KATA SAINS kosong."]);if(760+bh>1160)s.warn.push(["x","Kotak KATA SAINS menabrak ajakan di bawahnya."]);
    cav(ctx,s.jab.trim()||"tulis nomormu di komentar",64,1170,64,70);
  }
  if(!s.text.trim()&&s.type!=="ngaku")s.warn.push(["x","Teks masih kosong"]);
}
const CORET={"kabar ringan":"lagi rame!","relate banget":"ini kita banget","ngaku":"ini kita banget","ternyata kita semua gitu":"ini kita banget","tau nggak":"baru tau!","kata sains":"kata sains","mood hari ini":"mood hari ini"};
function mapAll(sl,meta,fotos){
  let k=0;const tipe=(meta.TIPE||"").replace(/\s*\(.*\)\s*$/,"").trim().toLowerCase(),kabar=/kabar/i.test(meta.MODE||"");
  return sl.map((x,i)=>{const p=RK.parseSlide(x,i,sl.length);let segs=p.segs.slice();
    const take=re=>{const j=segs.findIndex(v=>re.test(v));if(j<0)return"";const v=segs[j].replace(re,"").trim();segs.splice(j,1);return v};
    const cr=take(/^Coretan\s*:\s*/i),tj=take(/^Tajuk\s*:\s*/i),ks=take(/^Kata sains\s*:\s*/i),aj=take(/^Ajakan\s*:\s*/i);
    if(i===0){const t=(!segs.length||/^\[judul\]$/i.test(segs[0]))?(meta.JUDUL||""):segs.join(" ");const s=mk("cover",t);
      s.text2=cr||Object.entries(CORET).find(([a])=>tipe.startsWith(a))?.[1]||"";return s}
    let type;
    if(p.blok)type=/penuh/.test(p.blok)?"penuh":/fakta/.test(p.blok)?"fakta":/ngaku|sains/.test(p.blok)?"ngaku":"penuh";
    else if(/setengah bawah|foto bawah/.test(p.note))type="bawah";
    else if(/setengah atas|foto atas/.test(p.note))type="atas";
    else{type=k%2?"bawah":"atas";k++}
    let tajuk=tj;if(!tajuk&&/^(atas|bawah|penuh)$/.test(type)&&segs.length>=2&&segs[0].length<=30&&!/[.]$/.test(segs[0]))tajuk=segs.shift();
    const s=mk(type,segs.join("\n\n"));s.text2=tajuk||cr;
    if(p.fld.blok)s.blok=p.fld.blok.split(/\s+\/\s+|\s*(?:→|->|·)\s*/).map(v=>v.trim()).filter(Boolean).join("\n");
    if(p.fld.sumber)s.srcl=p.fld.sumber;
    if(type==="fakta"){s.nama=p.fld.penutup||cr||""}
    if(type==="ngaku"){s.nama=ks;s.jab=aj||p.fld.penutup||"";if(!segs.length)s.text="Ngaku aja, **kamu yang mana?**"}
    if(type==="atas"&&!tajuk&&k===1)s.text2=kabar?"lagi rame!":"jadi gini ceritanya";
    return s})}
RK.register({id:"zonafaktual",name:"zonafaktual",kit:"16b",hashtag:"#zonafaktual",format:"A",fam:F,metrics:{asc:.95,cont:1.25},accent:LIM,accent2:RED,
  types:[["cover","Cover, foto cetak dan coretan"],["atas","Isi, foto setengah atas"],["bawah","Isi, foto setengah bawah"],["penuh","Isi, halaman penuh bergaris (blok)"],["fakta","Riset, FAKTANYA (blok)"],["ngaku","Riset, NGAKU + KATA SAINS (blok)"]],
  names:{cover:"Cover",atas:"Isi atas",bawah:"Isi bawah",penuh:"Halaman penuh",fakta:"Faktanya",ngaku:"Ngaku"},defaults:["cover","atas","bawah"],closing:["ngaku"],newIsi:k=>k%2?"bawah":"atas",
  markHint:"Apit dengan <b>**dua bintang**</b> untuk stabilo limau (angka dan frasa kunci, satu sampai dua per alinea), dengan <b>***tiga bintang***</b> untuk tebal (rincian berderet). Coretan merah hanya di tajuk. Baris kosong memisah alinea.",
  assets:{logo:A.cover},fontCss:`@font-face{font-family:${F};font-weight:400 800;src:url(${A.bri}) format('woff2')}@font-face{font-family:${C};font-weight:700;src:url(${A.cav}) format('woff2')}`,
  fontLoads:[`400 40px ${F}`,`700 40px ${F}`,`800 66px ${F}`,`700 54px ${C}`],imgs,render,mapAll,
  ui:s=>({text:s.type==="cover"?"Judul cover (stabilo pada inti kabar dengan **dua bintang**)":s.type==="fakta"?"Teks pembuka, maksimal 3 baris":s.type==="ngaku"?"Judul slide, misalnya Ngaku aja, **kamu yang mana?**":"Teks isi",
    t2:s.type==="cover"?"Coretan tangan merah, maksimal lima kata":s.type==="fakta"?"Tajuk coretan besar (mode RELATE: Relate nggak sih?)":s.type==="ngaku"?null:"Tajuk coretan merah di atas teks (opsional)",
    blok:s.type==="fakta"?"Dua baris: angka utama / kalimat temuan (sekitar 65 karakter)":s.type==="ngaku"?"Tiga pilihan, satu per baris, maksimal 28 karakter. Pilihan yang dilingkari pena diapit **dua bintang**.":null,
    lbl:s.type==="fakta"?["Coretan penutup di kiri bawah","(tidak dipakai)"]:s.type==="ngaku"?["Isi KATA SAINS (sekitar 165 karakter)","Ajakan coretan di bawah"]:null,
    src:/^(penuh|fakta|ngaku)$/.test(s.type)?"Sumber: lembaga atau peneliti, tahun":null,file:/^(cover|atas|bawah|fakta)$/.test(s.type)}),tcase:null});
})();

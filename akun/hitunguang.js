(()=>{const {W,H,layout,photo,plain,mk}=RK;const imgs={};
// hitunguang, kit 16n: krem, bata untuk aksen, kartu hitungan bergaris jumlah, kotak belum bisa dihitung, penutup tinta dengan angka besar
const A={r4:"./fonts/carlito-400.woff2",r7:"./fonts/carlito-700.woff2",r7i:"./fonts/carlito-700i.woff2"};
const F="KUKSans",BG="#F7F0E5",TX="#2B2018",BT="#C9552F",OL="#8A9A6B",ink=a=>`rgba(43,32,24,${a})`,krem=a=>`rgba(247,240,229,${a})`,bata=a=>`rgba(201,85,47,${a})`;
const MET={};function met(ctx,w){if(MET[w])return MET[w];ctx.save();ctx.font=`${w} 100px ${F}`;const m=ctx.measureText("Hg");ctx.restore();
  return MET[w]=m.fontBoundingBoxAscent?{asc:m.fontBoundingBoxAscent/100,cont:(m.fontBoundingBoxAscent+m.fontBoundingBoxDescent)/100}:{asc:.95,cont:1.2}}
function drawL(ctx,L,x,y,lh,fs,col,w=400){const m=met(ctx,w);L.lines.forEach((ln,i)=>{if(!ln)return;const by=y+i*lh+(lh-m.cont*fs)/2+m.asc*fs;let tx=x;
  for(const sg of ln){ctx.font=L.fonts[sg.s];ctx.fillStyle=col[sg.s];ctx.fillText(sg.t,tx,by);tx+=sg.w}})}
function one(ctx,t,x,y,h,fs,w,col,ls=0,align="left",bw=0){ctx.letterSpacing=ls+"px";ctx.font=`${w} ${fs}px ${F}`;const m=met(ctx,w);ctx.fillStyle=col;ctx.textAlign=align;
  ctx.fillText(t,align==="right"?x+bw:align==="center"?x+bw/2:x,y+(h-m.cont*fs)/2+m.asc*fs);const tw=ctx.measureText(t).width;ctx.textAlign="left";ctx.letterSpacing="0px";return tw}
// wordmark: tanda tambah kecil, kata hitunguang, garis bawah bata
function wm(ctx,x,y,width,col){ctx.letterSpacing="-2px";ctx.font=`700 100px ${F}`;const tw=ctx.measureText("hitunguang").width,tot=tw+70,fs=100*width/tot,m=met(ctx,700),by=y+m.asc*fs,k=fs/100;
  ctx.fillStyle=BT;ctx.beginPath();ctx.roundRect(x,by-40*k,46*k,14*k,7*k);ctx.fill();ctx.beginPath();ctx.roundRect(x+16*k,by-56*k,14*k,46*k,7*k);ctx.fill();
  ctx.letterSpacing=(-0.02*fs)+"px";ctx.font=`700 ${fs}px ${F}`;ctx.fillStyle=col;ctx.fillText("hitunguang",x+70*k,by);ctx.letterSpacing="0px";ctx.fillStyle=BT;ctx.fillRect(x+70*k,by+14*k,tw*k,7*k)}
function mark(ctx,x,y,w){const k=w/100;ctx.save();ctx.translate(x-10*k,y-18*k);ctx.scale(k,k);ctx.fillStyle=BG;[[14,28.5,28,13],[21.5,22,13,26],[14,61,92,14],[46,90,60,13]].forEach(([a,b,c,d])=>{ctx.beginPath();ctx.roundRect(a,b,c,d,6.5);ctx.fill()});
  ctx.fillStyle=BT;ctx.beginPath();ctx.roundRect(54,28.5,52,13,6.5);ctx.fill();ctx.restore()}
function pil(ctx,t,top,bg,fg){if(!t)return;t=t.toUpperCase();ctx.letterSpacing=(0.12*21)+"px";ctx.font=`700 21px ${F}`;const tw=ctx.measureText(t).width;ctx.letterSpacing="0px";
  const w=Math.min(520,tw+44),x=1008-w;ctx.fillStyle=bg;ctx.beginPath();ctx.roundRect(x,top,w,44,22);ctx.fill();one(ctx,t,x+22,top,44,21,700,fg,0.12*21)}
const TXT={n:TX,s:BT,r:TX};
function isi(ctx,s,t,x,y,w,lim,fs0=40,lhr=1.3,col=TXT,label="Teks"){let fs=fs0,L,n,b;for(;;){L=layout(ctx,t,w,fs,400,F);n=L.lines.length;b=y+n*fs*lhr;if(b<=lim||fs<=fs0-6)break;fs-=2}
  drawL(ctx,L,x,y,fs*lhr,fs,col);if(b>lim)s.warn.push(["x",`${label} ${n} baris menabrak elemen di bawahnya. Pangkas naskahnya.`]);else if(fs<fs0)s.warn.push(["w",`${label} ${n} baris, huruf diperkecil otomatis ke ${fs} px.`]);else s.warn.push(["",`${label} ${n} baris`]);return{n,bottom:b}}
function judul(ctx,s,t,y,fs=44){ctx.letterSpacing="-0.8px";const L=layout(ctx,plain(t),936,fs,700,F);for(const k in L.fonts)L.fonts[k]=`700 ${fs}px ${F}`;drawL(ctx,L,72,y,fs*1.27,fs,{n:TX,s:TX,r:TX},700);ctx.letterSpacing="0px";
  if(L.lines.length>2)s.warn.push(["w","Judul kecil lebih dari dua baris."]);return y+L.lines.length*fs*1.27}
const items=s=>s.blok.split(/\n+/).map(v=>v.trim()).filter(Boolean);
const paras=s=>s.text.split(/\n\s*\n/).map(v=>v.trim()).filter(Boolean);
const sp=t=>{const m=plain(t).match(/^(.+?):\s*(.+)$/);return m?[m[1].trim(),m[2].trim()]:["",plain(t)]};
const LARANG=s=>{if(/\b(cuan|auto|gaskeun|mending|harusnya|mencekik|menjerat)\b|dompet jebol|seharusnya kamu|mulai sekarang yuk/i.test(s.text+" "+s.blok))s.warn.push(["x","Ada diksi yang dilarang untuk hitunguang (cuan, auto, gaskeun, mending, harusnya, mencekik, bikin dompet jebol)."])};
function render(ctx,s,i){
  s.warn=[];ctx.clearRect(0,0,W,H);ctx.textBaseline="alphabetic";ctx.letterSpacing="0px";const [pl,prof]=s.text2.split(/\s+\/\s+/).map(v=>(v||"").trim());
  if(s.type==="tutup"){
    ctx.fillStyle=TX;ctx.fillRect(0,0,W,H);mark(ctx,72,80,104);pil(ctx,pl,84,BT,BG);
    const ps=paras(s),angka=plain(ps[0]||""),ket=ps[1]||"",aj=ps.slice(2).join(" ");
    let fa=150;ctx.letterSpacing="-4px";ctx.font=`700 ${fa}px ${F}`;let aw=ctx.measureText(angka).width;if(aw>936){fa=Math.floor(150*936/aw)}ctx.letterSpacing="0px";
    ctx.letterSpacing="-1px";const KL=layout(ctx,plain(ket),936,46,700,F);for(const k in KL.fonts)KL.fonts[k]=`700 46px ${F}`;ctx.letterSpacing="0px";
    const kh=KL.lines.length*58,top=880-kh-fa-24;one(ctx,angka,72,top,fa,fa,700,BT,-4);ctx.letterSpacing="-1px";drawL(ctx,KL,72,880-kh,58,46,{n:BG,s:BG,r:BG},700);ctx.letterSpacing="0px";
    if(top<360)s.warn.push(["x","Angka dan keterangan penutup melewati kotak. Pangkas keterangannya."]);if(fa<150)s.warn.push(["w",`Angka penutup panjang, diturunkan ke ${fa} px.`]);if(!angka)s.warn.push(["x","Alinea pertama penutup berisi angka utama, misalnya Rp42.500"]);
    ctx.fillStyle=BT;ctx.beginPath();ctx.roundRect(72,940,936,10,5);ctx.fill();if(aj){const AL=layout(ctx,aj,936,34,400,F);drawL(ctx,AL,72,990,46,34,{n:BG,s:BT,r:BG});if(990+AL.lines.length*46>1120)s.warn.push(["x","Kalimat penutup lebih dari dua baris."])}
    else s.warn.push(["w","Alinea ketiga kosong: apa yang terjadi berikutnya beserta tanggalnya."]);
    const as=s.srcl.trim();if(as){const L=layout(ctx,as,936,22,400,F);drawL(ctx,L,72,1130,30,22,{n:krem(.6),s:krem(.6),r:krem(.6)});if(L.lines.length>2)s.warn.push(["w","Baris asumsi terlalu panjang."])}else s.warn.push(["x","Asumsi hitungan dan sumber angka dasar kosong. Wajib di kartu."]);
    wm(ctx,72,1230,300,BG);LARANG(s);if(/\b(menabung|yuk|ayo|sebaiknya)\b/i.test(aj))s.warn.push(["x","Penutup hitunguang bukan ajakan atau saran. Tulis apa yang terjadi berikutnya beserta tanggalnya."]);s.warn.push(["","Penutup angka"]);return}
  ctx.fillStyle=BG;ctx.fillRect(0,0,W,H);wm(ctx,72,58,378,TX);pil(ctx,pl,54,BT,BG);
  if(s.type==="cover"){
    ctx.letterSpacing="-1.2px";const t=plain(s.text).trim(),L=layout(ctx,t,936,74,700,F);for(const k in L.fonts)L.fonts[k]=`700 74px ${F}`;const n=L.lines.length;drawL(ctx,L,72,616-n*84,84,74,{n:TX,s:TX,r:TX},700);ctx.letterSpacing="0px";
    ctx.fillStyle=BT;ctx.fillRect(72,648,936,12);if(prof){if(one(ctx,prof,72,684,30,22,400,ink(.62))>936)s.warn.push(["x","Baris profil lebih dari satu baris."])}else s.warn.push(["x","Baris profil kosong (wajib): tulis sesudah garis miring di kolom pil, misalnya PROFIL: pekerja komuter, 20 hari kerja"]);
    photo(ctx,s,0,770,1080,450);if(s.srcl.trim())one(ctx,s.srcl.trim(),72,1248,24,20,400,ink(.5));
    if(616-n*84<126)s.warn.push(["x",`Judul ${n} baris, naik menabrak kop.`]);else s.warn.push(["",`Judul ${n} baris`]);
    const c=t.length,wd=t?t.split(/\s+/).length:0;s.warn.push([c>112?"x":"",`Judul ${c} karakter (plafon 112)`]);s.warn.push([wd<12||wd>15?"w":"",`Judul ${wd} kata (ideal 12 sampai 15)`]);
    if(!s.photo)s.warn.push(["x","Foto belum dipasang"]);
  }else if(s.type==="isi"){
    isi(ctx,s,s.text,72,190,936,760);photo(ctx,s,0,790,1080,430);if(s.srcl.trim())one(ctx,s.srcl.trim(),72,1248,24,20,400,krem(.85));if(!s.photo)s.warn.push(["x","Foto belum dipasang"]);
  }else if(s.type==="hitung"){
    judul(ctx,s,paras(s)[0]||"",186);const it=items(s),rows=[],res=[],yr=[];
    it.forEach(v=>{if(/^=/.test(v))res.push(sp(v.slice(1)));else if(/^setahun\b/i.test(v))yr.push(sp(v));else rows.push(sp(v))});
    let y=284;rows.slice(0,5).forEach(([k,v])=>{ctx.save();ctx.beginPath();ctx.rect(72,y,620,74);ctx.clip();one(ctx,k,72,y,74,30,400,TX);ctx.restore();one(ctx,v,708,y,74,34,700,TX,0,"right",300);ctx.fillStyle=ink(.14);ctx.fillRect(72,y+73,936,1);y+=74});
    if(rows.length>5)s.warn.push(["x",`${rows.length} baris rincian, hanya 5 yang muat.`]);if(!rows.length)s.warn.push(["x","Rincian kosong: tulis baris keterangan: nilai di Blok."]);
    ctx.fillStyle=BT;ctx.fillRect(72,700,936,10);
    if(res[0]){const [lb,hv]=res[0];one(ctx,(lb||"Hasil").toUpperCase(),72,744,104,26,700,TX,0.08*26);let fh=104;ctx.letterSpacing="-3px";ctx.font=`700 ${fh}px ${F}`;const hw=ctx.measureText(hv).width;ctx.letterSpacing="0px";if(hw>560)fh=Math.floor(104*560/hw);one(ctx,hv,448,744,104,fh,700,BT,-3,"right",560)}
    else s.warn.push(["x","Baris hasil kosong: awali dengan tanda sama dengan, misalnya = Sebulan: Rp42.500"]);
    const as=s.srcl.trim();if(as){const L=layout(ctx,as,936,22,400,F);drawL(ctx,L,72,940,30,22,{n:ink(.62),s:ink(.62),r:ink(.62)});if(L.lines.length>4)s.warn.push(["w","Baris asumsi terlalu panjang."])}else s.warn.push(["x","Asumsi hitungan dan sumber angka dasar kosong. Wajib di kartu."]);
    if(yr[0]){ctx.fillStyle="rgba(138,154,107,.16)";ctx.beginPath();ctx.roundRect(72,1080,936,140,16);ctx.fill();one(ctx,(yr[0][0]||"Setahun").toUpperCase(),104,1104,30,21,700,"#5F6B48",0.1*21);one(ctx,yr[0][1],104,1146,46,34,700,"#4E5A3C")}
    s.warn.push(["",`Kartu hitungan ${rows.length} baris`]);
  }else if(s.type==="belum"){
    const ps=paras(s),it=items(s).map(v=>plain(v));judul(ctx,s,ps[0]||"",186);if(ps[1]){const RL=layout(ctx,ps[1],936,34,400,F);drawL(ctx,RL,72,330,46,34,TXT);if(330+RL.lines.length*46>540)s.warn.push(["x","Rantai sebab lebih dari empat baris."])}
    const NL=layout(ctx,it[1]||"",872,38,700,F);for(const k in NL.fonts)NL.fonts[k]=`700 38px ${F}`;const JL=layout(ctx,it[2]||"",872,28,400,F),bh=Math.max(300,40+30+18+NL.lines.length*50+16+JL.lines.length*38+40);
    ctx.fillStyle=bata(.07);ctx.beginPath();ctx.roundRect(72,560,936,bh,18);ctx.fill();ctx.strokeStyle=bata(.35);ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(73,561,934,bh-2,17);ctx.stroke();
    one(ctx,(it[0]||"Belum bisa dihitung").toUpperCase(),104,600,30,21,700,BT,0.1*21);drawL(ctx,NL,104,648,50,38,{n:TX,s:TX,r:TX},700);drawL(ctx,JL,104,648+NL.lines.length*50+16,38,28,{n:ink(.75),s:BT,r:ink(.75)});
    if(560+bh>900)s.warn.push(["x","Kotak belum bisa dihitung terlalu tinggi, menabrak kalimat bawah."]);if(it.length<3)s.warn.push(["x","Blok butuh tiga baris: label / apa yang belum ditetapkan / jadwal penetapannya."]);
    if(ps[2]){const PL=layout(ctx,ps.slice(2).join(" "),936,34,400,F);drawL(ctx,PL,72,920,46,34,TXT);if(920+PL.lines.length*46>1170)s.warn.push(["x","Kalimat bawah terlalu panjang."])}
    const sb=s.srcl.trim();if(sb)one(ctx,/^sumber/i.test(sb)?sb:"Sumber: "+sb,72,1180,30,22,400,ink(.62));else s.warn.push(["w","Baris sumber kosong."]);s.warn.push(["","Belum bisa dihitung"]);
  }
  LARANG(s);if(!s.text.trim())s.warn.push(["x","Teks masih kosong"]);
}
function mapAll(sl,meta,fotos){
  const tipe=(meta.TIPE||"").replace(/\s*\(.*\)\s*$/,"").trim();
  return sl.map((x,i)=>{const p=RK.parseSlide(x,i,sl.length);let segs=p.segs.slice();
    const take=re=>{const j=segs.findIndex(v=>re.test(v));if(j<0)return"";const v=segs[j].replace(re,"").trim();segs.splice(j,1);return v};
    const pl=take(/^Pil\s*:\s*/i),pr=take(/^Profil\s*:\s*/i),as=take(/^Asumsi\s*:\s*/i);
    if(i===0){const t=(!segs.length||/^\[judul\]$/i.test(segs[0]))?(meta.JUDUL||""):segs.join(" ");const s=mk("cover",plain(t));s.text2=[pl||tipe,pr].filter(Boolean).join(" / ");if(p.fld.sumber)s.srcl=p.fld.sumber;return s}
    let type;if(p.blok)type=/belum/.test(p.blok)?"belum":"hitung";else if(p.last&&!p.foto)type="tutup";else type="isi";
    if(p.fld.penutup)segs.push(p.fld.penutup);const s=mk(type,segs.join("\n\n"));s.text2=pl;
    if(p.fld.blok)s.blok=p.fld.blok.split(/\s+\/\s+/).map(v=>v.trim()).filter(Boolean).join("\n");
    s.srcl=[as,p.fld.sumber?(/^sumber/i.test(p.fld.sumber)?p.fld.sumber:"Sumber: "+p.fld.sumber):""].filter(Boolean).join(". ");
    if(type==="belum")s.srcl=p.fld.sumber||"";
    return s})}
RK.register({id:"hitunguang",name:"hitunguang",kit:"16n",hashtag:"#hitunguang",format:"A",fam:F,metrics:{asc:.95,cont:1.2},accent:BT,accent2:OL,
  types:[["cover","Cover dengan baris profil"],["isi","Isi dengan foto"],["hitung","Kartu hitungan (blok)"],["belum","Belum bisa dihitung (blok)"],["tutup","Penutup tinta, angka besar"]],
  names:{cover:"Cover",isi:"Isi",hitung:"Hitungan",belum:"Belum dihitung",tutup:"Penutup"},defaults:["cover","hitung","isi","tutup"],closing:["tutup"],newIsi:()=>"isi",
  markHint:"Apit dengan <b>**dua bintang**</b> untuk angka atau kata kunci bata tebal, dengan <b>***tiga bintang***</b> untuk istilah resmi tebal miring. Baris kosong memisah alinea.",
  assets:{},fontCss:`@font-face{font-family:${F};font-weight:400;src:url(${A.r4})}@font-face{font-family:${F};font-weight:700;src:url(${A.r7})}@font-face{font-family:${F};font-weight:700;font-style:italic;src:url(${A.r7i})}`,
  fontLoads:[`400 40px ${F}`,`700 74px ${F}`,`italic 700 40px ${F}`],imgs,render,mapAll,
  ui:s=>({t2:s.type==="cover"?"Pil / baris profil (pisah dengan garis miring; profil wajib)":"Pil kanan atas (opsional)",
    text:s.type==="cover"?"Judul cover (plafon 112 karakter)":s.type==="hitung"?"Judul kecil kartu hitungan":s.type==="belum"?"Alinea 1 judul, alinea 2 rantai sebab, alinea 3 kalimat bawah":s.type==="tutup"?"Alinea 1 angka, alinea 2 keterangan, alinea 3 apa yang terjadi berikutnya":"Teks isi",
    blok:s.type==="hitung"?"Satu baris per rincian, keterangan: nilai. Baris hasil diawali =, misalnya = Sebulan: Rp42.500. Baris setahun opsional: Setahun: Rp510.000":s.type==="belum"?"Tiga baris: label / apa yang belum ditetapkan / jadwal penetapannya":null,
    src:s.type==="cover"||s.type==="isi"?"Kredit foto (opsional)":s.type==="belum"?"Sumber":/^(hitung|tutup)$/.test(s.type)?"Asumsi hitungan dan sumber angka dasar":null,file:/^(cover|isi)$/.test(s.type)}),tcase:null});
})();

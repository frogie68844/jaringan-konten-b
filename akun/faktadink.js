(()=>{const {W,H,layout,photo,plain,mk}=RK;const imgs={};
// faktadink, kit 16j: latar bone, tinta ungu, sorot latar kuning di belakang huruf, foto kartu bersudut, penutup ungu
const A={r4:"./fonts/poppins-400.woff2",r4i:"./fonts/poppins-400i.woff2",r7:"./fonts/poppins-700.woff2",r7i:"./fonts/poppins-700i.woff2"};
const F="KFD",BONE="#F7F3EA",INK="#1E0B3C",YEL="#FFE500",MUT="#8C8272",TXT={n:INK,s:INK,r:INK};
const MET={};function met(ctx,fam,w){const k=fam+w;if(MET[k])return MET[k];ctx.save();ctx.font=`${w} 100px ${fam}`;const m=ctx.measureText("Hg");ctx.restore();
  const r=m.fontBoundingBoxAscent?{asc:m.fontBoundingBoxAscent/100,cont:(m.fontBoundingBoxAscent+m.fontBoundingBoxDescent)/100}:{asc:1.05,cont:1.4};return MET[k]=r}
// pita=true: **sorot** jadi latar kuning di belakang huruf ungu tebal
function drawL(ctx,L,x,y,lh,fs,col,w=400,pita=true){const m=met(ctx,F,w);
  L.lines.forEach((ln,i)=>{if(!ln)return;const top=y+i*lh,by=top+(lh-m.cont*fs)/2+m.asc*fs,xs=[];let tx=x;for(const sg of ln){xs.push(tx);tx+=sg.w}
    if(pita){let k=0;while(k<ln.length){if(ln[k].s!=="s"){k++;continue}let j=k;while(j<ln.length&&ln[j].s==="s")j++;let e=j-1;while(e>k&&ln[e].t===" ")e--;
      ctx.fillStyle=YEL;ctx.beginPath();ctx.roundRect(xs[k]-8,top+(lh-m.cont*fs)/2-1,xs[e]+ln[e].w-xs[k]+16,m.cont*fs+2,5);ctx.fill();k=j}}
    ln.forEach((sg,k)=>{ctx.font=L.fonts[sg.s];ctx.fillStyle=col[sg.s];ctx.fillText(sg.t,xs[k],by)})})}
function one(ctx,t,x,y,h,fs,w,col,ls=0){ctx.letterSpacing=ls+"px";ctx.font=`${w} ${fs}px ${F}`;const m=met(ctx,F,w);ctx.fillStyle=col;ctx.fillText(t,x,y+(h-m.cont*fs)/2+m.asc*fs);const tw=ctx.measureText(t).width;ctx.letterSpacing="0px";return tw}
// percikan: lingkaran dan tiga garis, viewBox 120 x 90
function burst(ctx,x,y,w,col,lw=15){const k=w/120;ctx.save();ctx.translate(x,y);ctx.scale(k,k);ctx.fillStyle=col;ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.lineCap="round";
  ctx.beginPath();ctx.arc(60,72,13,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.moveTo(60,50);ctx.lineTo(60,12);ctx.moveTo(36,57);ctx.lineTo(15,30);ctx.moveTo(84,57);ctx.lineTo(105,30);ctx.stroke();ctx.restore()}
// wordmark faktadınk: i tanpa titik, percikan kuning di atasnya
function wm(ctx,x,y,fs,col){ctx.letterSpacing=(-0.035*fs)+"px";ctx.font=`700 ${fs}px ${F}`;const m=met(ctx,F,700),by=y+(fs-m.cont*fs)/2+m.asc*fs;ctx.fillStyle=col;
  const a="faktad",w1=ctx.measureText(a).width,wi=ctx.measureText("ı").width;ctx.fillText(a,x,by);ctx.fillText("ı",x+w1,by);ctx.fillText("nk",x+w1+wi,by);ctx.letterSpacing="0px";
  burst(ctx,x+w1+wi/2-0.28*fs,by-0.87*fs,0.56*fs,YEL)}
function pil(ctx,t,top,dark){if(!t)return;t=t.toUpperCase();ctx.letterSpacing=(0.13*21)+"px";ctx.font=`700 21px ${F}`;const tw=ctx.measureText(t).width;ctx.letterSpacing="0px";
  const w=Math.min(560,tw+44),x=1008-w;ctx.fillStyle=dark?INK:YEL;ctx.beginPath();ctx.roundRect(x,top,w,44,22);ctx.fill();one(ctx,t,x+22,top,44,21,700,dark?BONE:INK,0.13*21)}
function kartuFoto(ctx,s,x,y,w,h){ctx.save();ctx.beginPath();ctx.roundRect(x,y,w,h,36);ctx.clip();ctx.fillStyle="#E6DECD";ctx.fillRect(x,y,w,h);photo(ctx,s,x,y,w,h,!!s.fit);ctx.restore()}
function kredit(ctx,s,t){if(!t)return;ctx.save();ctx.beginPath();ctx.rect(72,1220,936,40);ctx.clip();if(one(ctx,t,72,1232,28,20,400,MUT,0.4)>936)s.warn.push(["w","Kredit foto terlalu panjang, terpotong."]);ctx.restore()}
function isi(ctx,s,y,lim){let fs=40,L,n,bottom;
  for(;;){ctx.letterSpacing="-0.3px";L=layout(ctx,s.text,936,fs,400,F);n=L.lines.length;bottom=y+n*fs*1.3;if(bottom<=lim||fs<=34)break;fs-=2}
  drawL(ctx,L,72,y,fs*1.3,fs,TXT);ctx.letterSpacing="0px";
  if(bottom>lim)s.warn.push(["x",`Teks ${n} baris menabrak kartu di bawahnya walau huruf sudah 34 px. Pangkas naskahnya.`]);
  else if(fs<40)s.warn.push(["w",`Teks ${n} baris, huruf diperkecil otomatis ke ${fs} px.`]);else s.warn.push(["",`Teks ${n} baris`]);return{n,bottom}}
const items=s=>s.blok.split(/\n+|\s*(?:→|->|·)\s*/).map(v=>v.replace(/^\d+[.)]\s+/,"").trim()).filter(Boolean);
const kreditTeks=s=>{const t=s.srcl.trim();return t?(/^(sumber|foto)/i.test(t)?t:"Sumber: "+t):""};
function render(ctx,s,i){
  s.warn=[];ctx.clearRect(0,0,W,H);ctx.textBaseline="alphabetic";ctx.letterSpacing="0px";
  if(s.type==="tutup"){
    ctx.fillStyle=INK;ctx.fillRect(0,0,W,H);burst(ctx,72,104,96,YEL);
    let fs=54,L,n;for(;;){ctx.letterSpacing=(-fs/54)+"px";L=layout(ctx,plain(s.text),936,fs,700,F);for(const k in L.fonts)L.fonts[k]=`700 ${fs}px ${F}`;n=L.lines.length;if(n*fs*1.26<=650||fs<=44)break;fs-=2}
    const th=n*fs*1.26,top=Math.max(290,940-th);
    if(s.photo){
      const gap=top-112-32,h=Math.min(560,Math.max(400,gap)),w=Math.min(720,Math.round(h*1.2));
      kartuFoto(ctx,s,1008-w,112,w,h);
      if(top<112+h+20)s.warn.push(["x","Kutipan terlalu panjang sehingga menabrak potret. Pendekkan kutipan atau lepas potretnya."]);
    }
    drawL(ctx,L,72,top,fs*1.26,fs,{n:BONE,s:YEL,r:BONE},700,false);ctx.letterSpacing="0px";
    const nm=s.nama.trim(),lab=(s.text2.trim()||(nm?"KATA SUMBER":"PESAN KUNCI")).toUpperCase();
    one(ctx,lab,72,964,24,20,700,YEL,3);ctx.fillStyle="rgba(247,243,234,.18)";ctx.fillRect(72,1004,936,2);
    if(nm){ctx.save();ctx.beginPath();ctx.rect(72,1040,936,56);ctx.clip();one(ctx,nm,72,1048,44,34,700,YEL);ctx.restore()}
    if(s.jab.trim()){const JL=layout(ctx,s.jab.trim(),700,26,400,F);drawL(ctx,JL,72,1096,34,26,{n:"rgba(247,243,234,.72)",s:"rgba(247,243,234,.72)",r:"rgba(247,243,234,.72)"},400,false);if(JL.lines.length>2)s.warn.push(["w","Jabatan lebih dari dua baris. Sebut lembaganya saja di slide."])}
    wm(ctx,72,1226,30,BONE);
    if(th>650)s.warn.push(["x",`Penutup ${n} baris walau huruf sudah 44 px. Pangkas.`]);else if(fs<54)s.warn.push(["w",`Penutup ${n} baris, huruf diperkecil otomatis ke ${fs} px.`]);else s.warn.push(["",`Penutup ${n} baris`]);
    if(!nm&&!s.jab.trim())s.warn.push(["w","Baris sumber penutup kosong. Untuk klaim mengejutkan, sumbernya wajib disebut."]);
  }else{
    ctx.fillStyle=BONE;ctx.fillRect(0,0,W,H);
    if(s.type==="cover"){
      wm(ctx,72,62,38,INK);pil(ctx,s.text2.trim(),60,true);
      const t=plain(s.text).trim();ctx.letterSpacing="-1.7px";const L=layout(ctx,t,924,74,700,F);for(const k in L.fonts)L.fonts[k]=`700 74px ${F}`;const n=L.lines.length;
      drawL(ctx,L,72,610-n*82,82,74,TXT,700,false);ctx.letterSpacing="0px";ctx.fillStyle=YEL;ctx.beginPath();ctx.roundRect(72,626,132,14,7);ctx.fill();
      kartuFoto(ctx,s,72,700,936,506);kredit(ctx,s,kreditTeks(s));
      if(n>5)s.warn.push(["x",`Judul ${n} baris, naik menabrak kop. Maksimal 5 baris.`]);else s.warn.push(["",`Judul ${n} baris`]);
      const c=t.length,wd=t?t.split(/\s+/).length:0;
      s.warn.push([c>105?"x":"",`Judul ${c} karakter (plafon 105)`]);s.warn.push([wd<12||wd>15?"w":"",`Judul ${wd} kata (ideal 12 sampai 15)`]);
      if(!s.photo)s.warn.push(["x","Foto belum dipasang"]);
    }else{
      wm(ctx,72,60,32,INK);pil(ctx,s.text2.trim(),58,false);
      if(s.type==="isiF"){isi(ctx,s,158,760);kartuFoto(ctx,s,72,800,936,406);kredit(ctx,s,kreditTeks(s));if(!s.photo)s.warn.push(["x","Foto belum dipasang"])}
      else if(s.type==="isiT"){isi(ctx,s,220,1240);ctx.fillStyle=YEL;ctx.beginPath();ctx.roundRect(72,1276,132,14,7);ctx.fill()}
      else{const r=isi(ctx,s,158,780),it=items(s),top=Math.max(820,r.bottom+40),src=kreditTeks(s).replace(/^Sumber:\s*/i,"");
        ctx.fillStyle=INK;
        if(!it.length)s.warn.push(["x","Isi kartu masih kosong"]);
        else if(s.type==="blokB"){ // kartu bukti: label / nomor atau angka / dokumen / konteks
          const [lab,no,dok,kt]=it,DL=dok?layout(ctx,dok,844,26,400,F):null,KL=kt?layout(ctx,kt,844,22,400,F):null;
          const h=52+30+18+60+(DL?22+DL.lines.length*34:0)+(KL?16+KL.lines.length*30:0)+52;ctx.beginPath();ctx.roundRect(72,top,936,Math.max(386,h),36);ctx.fill();
          let y=top+52;one(ctx,(lab||"").toUpperCase(),118,y,30,22,700,YEL,3.3);y+=48;if(one(ctx,plain(no||""),118,y,60,60,700,YEL,-1)>844)s.warn.push(["x","Nomor atau angka di kartu terlalu panjang untuk satu baris."]);y+=82;
          if(DL){drawL(ctx,DL,118,y,34,26,{n:BONE,s:YEL,r:BONE},400,false);y+=DL.lines.length*34+16}if(KL)drawL(ctx,KL,118,y,30,22,{n:"rgba(247,243,234,.62)",s:YEL,r:"rgba(247,243,234,.62)"},400,false);
          if(top+Math.max(386,h)>1300)s.warn.push(["x","Kartu bukti turun sampai tepi bawah. Pangkas teks."]);else s.warn.push(["","Kartu bukti"]);
        }else{ // kartu angka dua kolom: kiri terukur kuning, kanan bone; tanda tanya boleh untuk data yang belum ada
          const cols=it.slice(0,2).map(t=>{const m=t.match(/^(.+?):\s*(.+)$/);return m?{l:plain(m[1]),a:plain(m[2])}:{l:"",a:plain(t)}});
          ctx.beginPath();ctx.roundRect(72,top,936,386,36);ctx.fill();ctx.fillStyle="rgba(247,243,234,.16)";if(cols.length>1)ctx.fillRect(72+467,top+48,2,190);
          cols.forEach((c,k)=>{const x=72+(k?492:24),col=k?"rgba(247,243,234,.62)":YEL;ctx.save();ctx.beginPath();ctx.rect(x,top,420,260);ctx.clip();
            ctx.letterSpacing="3.3px";ctx.font=`700 23px ${F}`;let tw=ctx.measureText(c.l.toUpperCase()).width;ctx.letterSpacing="0px";one(ctx,c.l.toUpperCase(),x+(420-tw)/2,top+52,30,23,700,col,3.3);
            let fs=94;ctx.letterSpacing="-2px";ctx.font=`700 ${fs}px ${F}`;tw=ctx.measureText(c.a).width;if(tw>400){fs=Math.floor(fs*400/tw);ctx.font=`700 ${fs}px ${F}`;tw=ctx.measureText(c.a).width}ctx.letterSpacing="0px";
            one(ctx,c.a,x+(420-tw)/2,top+104,112,fs,700,k?BONE:YEL,-2);ctx.restore();if(fs<94)s.warn.push(["w",`Angka kolom ${k+1} diperkecil ke ${fs} px supaya muat.`])});
          if(src){const SL=layout(ctx,src,844,22,400,F);drawL(ctx,SL,118,top+262,30,22,{n:"rgba(247,243,234,.62)",s:YEL,r:"rgba(247,243,234,.62)"},400,false);if(SL.lines.length>3)s.warn.push(["w","Baris kaki lebih dari tiga baris."])}
          else s.warn.push(["w","Baris kaki kosong. Wajib ada kalau angkanya dari narasumber."]);
          if(cols.length!==2)s.warn.push(["w",`Kartu angka memakai dua kolom, sekarang ${cols.length}.`]);else s.warn.push(["","Kartu angka dua kolom"]);
        }
      }
    }
  }
  if(!s.text.trim())s.warn.push(["x","Teks masih kosong"]);
}
function mapAll(sl,meta,fotos){
  let k=0;const tipe=(meta.TIPE||"").replace(/\s*\(.*\)\s*$/,"").trim();
  return sl.map((x,i)=>{const p=RK.parseSlide(x,i,sl.length);let segs=p.segs.slice();
    const take=re=>{const j=segs.findIndex(v=>re.test(v));if(j<0)return"";const v=segs[j].replace(re,"").trim();segs.splice(j,1);return v};
    const pl=take(/^Pil\s*:\s*/i);
    if(i===0){const t=(!segs.length||/^\[judul\]$/i.test(segs[0]))?(meta.JUDUL||""):segs.join(" ");const s=mk("cover",plain(t));s.text2=pl||tipe;if(p.fld.sumber)s.srcl=p.fld.sumber;if(/ilustrasi/.test(p.note))s.srcl="Foto ilustrasi, bukan dari peristiwa yang diberitakan.";return s}
    let type;
    if(p.blok)type=/bukti|dokumen|nomor/.test(p.blok)?"blokB":"blokA";
    else if(p.last)type="tutup";
    else if(p.foto)type="isiF";
    else type="isiT";
    const s=mk(type,segs.join("\n\n"));s.text2=pl;
    if(p.fld.blok)s.blok=p.fld.blok.split(/\s+\/\s+|\s*(?:→|->|·)\s*/).map(v=>v.trim()).filter(Boolean).join("\n");
    if(p.fld.atribusi){const q=p.fld.atribusi.split(/\s*\/\s*/);s.nama=q[0]||"";s.jab=q.slice(1).join(", ")}
    if(p.fld.sumber){if(type==="tutup"&&!s.jab)s.jab=p.fld.sumber;else s.srcl=p.fld.sumber}
    if(/ilustrasi/.test(p.note))s.srcl="Foto ilustrasi, bukan dari peristiwa yang diberitakan.";
    return s})}
RK.register({id:"faktadink",name:"faktadink",kit:"16j",hashtag:"#faktadink",format:"A",fam:F,metrics:{asc:1.05,cont:1.4},accent:YEL,accent2:INK,
  types:[["cover","Cover"],["isiF","Isi, kartu foto di bawah (bentuk slide 2)"],["isiT","Isi, teks saja"],["blokA","Isi, kartu angka dua kolom (blok)"],["blokB","Isi, kartu bukti (blok)"],["tutup","Penutup ungu, kutipan atau pesan kunci"]],
  names:{cover:"Cover",isiF:"Isi",isiT:"Isi",blokA:"Kartu angka",blokB:"Kartu bukti",tutup:"Penutup"},defaults:["cover","isiF","blokA","tutup"],closing:["tutup"],newIsi:()=>"isiF",
  markHint:"Apit dengan <b>**dua bintang**</b> untuk sorot latar kuning (angka dan frasa kunci, satu sampai dua per alinea), dengan <b>***tiga bintang***</b> untuk tebal miring (rincian dan istilah resmi). Baris kosong memisah alinea.",
  assets:{},fontCss:`@font-face{font-family:${F};font-weight:400;src:url(${A.r4})}@font-face{font-family:${F};font-weight:400;font-style:italic;src:url(${A.r4i})}@font-face{font-family:${F};font-weight:700;src:url(${A.r7})}@font-face{font-family:${F};font-weight:700;font-style:italic;src:url(${A.r7i})}`,
  fontLoads:[`400 40px ${F}`,`700 40px ${F}`,`italic 700 40px ${F}`],imgs,render,mapAll,
  ui:s=>({text:s.type==="cover"?"Judul cover (plafon 105 karakter)":s.type==="tutup"?"Kutipan atau pesan kunci":"Teks isi",
    t2:s.type==="tutup"?"Label kecil di atas garis (opsional, misalnya PESAN KUNCI)":"Pil label kanan atas (cover: nama tipe konten; isi: peran slide, opsional)",
    blok:s.type==="blokA"?"Dua baris: Label kolom: angka. Contoh: Kata judul: Rp10 juta / Daftar resmi: Rp1,5 juta. Kaki diambil dari kolom kredit.":s.type==="blokB"?"Empat baris: label / nomor atau angka / dokumen dan tanggal / satu kalimat konteks":null,
    lbl:s.type==="tutup"?["Nama tokoh (kosongkan untuk pesan kunci)","Jabatan atau sumber"]:null,
    src:/^(cover|isiF|blokA|blokB)$/.test(s.type)?(s.type==="blokA"?"Baris kaki kartu angka (sumber atau keterangan)":"Kredit foto atau sumber (opsional)"):null,fit:s.type==="cover"||s.type==="isiF",file:!/^blok/.test(s.type)}),tcase:null});
})();

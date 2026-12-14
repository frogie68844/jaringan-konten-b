(()=>{const {W,H,layout,photo,plain,mk}=RK;const imgs={};
// cerita.senayan, kit 16k: krem memimpin, navy jadi jangkar, bilah kaki di semua slide, lima bentuk slide sebagai bank bentuk
const A={c4:"./fonts/calibri.ttf",c7:"./fonts/calibrib.ttf",cam:"./fonts/cambriab.ttf",logo:"./assets/cerita.senayan/logo.png",latar:"./assets/cerita.senayan/latar.jpg"};
const C="KCalibri",CB="KCambria",NAVY="#16294A",NAVY2="#10203C",EM="#E9A24B",EM2="#B9741C",INK="#2B3444",MUT="#6C6558",KREM="#F0EBE0";
const MET={};function met(ctx,fam,w){const k=fam+w;if(MET[k])return MET[k];ctx.save();ctx.font=`${w} 100px ${fam}`;const m=ctx.measureText("Hg");ctx.restore();
  const r=m.fontBoundingBoxAscent?{asc:m.fontBoundingBoxAscent/100,cont:(m.fontBoundingBoxAscent+m.fontBoundingBoxDescent)/100}:{asc:.95,cont:1.22};return MET[k]=r}
// gambar baris; pita=true: **sorot** jadi pita emas di belakang huruf navy tebal (latar krem)
function drawL(ctx,L,x,y,lh,fs,fam,col,w=400,pita=false){const m=met(ctx,fam,w);
  L.lines.forEach((ln,i)=>{if(!ln)return;const top=y+i*lh,by=top+(lh-m.cont*fs)/2+m.asc*fs,xs=[];let tx=x;for(const sg of ln){xs.push(tx);tx+=sg.w}
    if(pita){let k=0;while(k<ln.length){if(ln[k].s!=="s"){k++;continue}let j=k;while(j<ln.length&&ln[j].s==="s")j++;let e=j-1;while(e>k&&ln[e].t===" ")e--;
      ctx.fillStyle=EM;ctx.beginPath();ctx.roundRect(xs[k]-8,top+(lh-m.cont*fs)/2,xs[e]+ln[e].w-xs[k]+16,m.cont*fs,4);ctx.fill();k=j}}
    ln.forEach((sg,k)=>{ctx.font=L.fonts[sg.s];ctx.fillStyle=col[sg.s];ctx.fillText(sg.t,xs[k],by)})})}
const BODY={n:INK,s:NAVY,r:NAVY};
function krem(ctx,from=0){ctx.fillStyle=KREM;ctx.fillRect(0,from,W,H-from);if(imgs.latar){ctx.save();ctx.beginPath();ctx.rect(0,from,W,H-from);ctx.clip();ctx.drawImage(imgs.latar,-135,from,1350,1350);ctx.restore()}}
function kop(ctx){if(imgs.logo)ctx.drawImage(imgs.logo,72,60,74.4,74.4);const m=met(ctx,C,700);ctx.letterSpacing="0.4px";ctx.font=`700 23.33px ${C}`;ctx.fillStyle=NAVY;
  ctx.fillText("cerita.senayan",162.4,60+37.2-14+(28-m.cont*23.33)/2+m.asc*23.33);ctx.letterSpacing="0px"}
function bilah(ctx,last){ctx.fillStyle=NAVY2;ctx.fillRect(0,1258,W,92);ctx.fillStyle=EM;ctx.fillRect(0,1258,W,3);const cy=1261+89/2;
  const mid=(fs,w)=>{const m=met(ctx,C,w);return cy-m.cont*fs/2+m.asc*fs};
  ctx.letterSpacing="0.6px";ctx.font=`700 24px ${C}`;ctx.fillStyle="#F6F3ED";ctx.fillText("@cerita.senayan",72,mid(24,700));ctx.letterSpacing="0px";
  if(last){ctx.font=`400 21px ${C}`;ctx.fillStyle="#AEB9CC";ctx.textAlign="right";ctx.fillText("ikuti untuk cerita Senayan lainnya",1008,mid(21,400));ctx.textAlign="left";return}
  ctx.letterSpacing="2px";ctx.font=`700 21px ${C}`;const tw=ctx.measureText("GESER").width,pw=22+tw+12+22+22,px=1008-pw;
  ctx.strokeStyle="rgba(233,162,75,.75)";ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(px+1,cy-24,pw-2,48,24);ctx.stroke();
  ctx.fillStyle=EM;ctx.fillText("GESER",px+22,mid(21,700));ctx.letterSpacing="0px";
  const ax=px+22+tw+12;ctx.strokeStyle=EM;ctx.lineWidth=2.6*22/24;ctx.lineCap="round";ctx.lineJoin="round";ctx.beginPath();
  const p=(u,v)=>[ax+u*22/24,cy-11+v*22/24];ctx.moveTo(...p(4,12));ctx.lineTo(...p(18,12));ctx.moveTo(...p(13,6));ctx.lineTo(...p(19,12));ctx.lineTo(...p(13,18));ctx.stroke()}
function fit(ctx,text,w,y,lim,max,min,lhr,fam,base){let fs=max,L,n,h;
  for(;;){L=layout(ctx,text,w,fs,base,fam);n=L.lines.length;h=n*fs*lhr;if(y+h<=lim||fs<=min)break;fs=Math.max(min,fs-2)}return{L,fs,n,h,lh:fs*lhr}}
function tajuk(ctx,s,t){ // tajuk Cambria 54 px plus garis emas; mengembalikan batas bawah
  const L=layout(ctx,plain(t),936,54,700,CB),n=L.lines.length;drawL(ctx,L,72,186,65,54,CB,{n:NAVY,s:NAVY,r:NAVY},700);
  const gy=186+n*65+22;ctx.fillStyle=EM2;ctx.beginPath();ctx.roundRect(72,gy,76,4,2);ctx.fill();
  if(n>2)s.warn.push(["x",`Tajuk ${n} baris, maksimal dua baris. Pendekkan tajuknya.`]);return{n,bottom:gy+4}}
const items=s=>s.blok.split(/\n+|\s*(?:→|->|·)\s*/).map(v=>v.replace(/^\d+[.)]\s+/,"").trim()).filter(Boolean);
const isLast=i=>RK.count&&i===RK.count()-1&&i>0;
function render(ctx,s,i){
  s.warn=[];ctx.clearRect(0,0,W,H);ctx.textBaseline="alphabetic";ctx.letterSpacing="0px";
  if(s.type==="cover"){
    ctx.fillStyle="#1E3358";ctx.fillRect(0,0,W,H);photo(ctx,s,0,0,1080,788);krem(ctx,782);ctx.fillStyle=EM;ctx.fillRect(0,782,W,6);
    const g=ctx.createLinearGradient(0,0,0,300);g.addColorStop(0,"rgba(11,25,50,.62)");g.addColorStop(110/300,"rgba(11,25,50,.40)");g.addColorStop(210/300,"rgba(11,25,50,.16)");g.addColorStop(1,"rgba(11,25,50,0)");ctx.fillStyle=g;ctx.fillRect(0,0,W,300);
    if(imgs.logo)ctx.drawImage(imgs.logo,72,62,132,132);
    const t=plain(s.text).trim(),L=layout(ctx,t,936,66.65,700,CB),n=L.lines.length,top=1200-n*80.8;
    drawL(ctx,L,72,top,80.8,66.65,CB,{n:NAVY,s:NAVY,r:NAVY},700);
    const rt=top-24-24,m=met(ctx,C,700);ctx.letterSpacing="5px";ctx.font=`700 20px ${C}`;ctx.fillStyle=EM2;ctx.fillText("CERITA DARI SENAYAN",72,rt+(24-m.cont*20)/2+m.asc*20);ctx.letterSpacing="0px";
    bilah(ctx,false);
    if(rt<800)s.warn.push(["x",`Judul ${n} baris, label rubrik naik ke foto. Maksimal 4 baris, padatkan judulnya.`]);else s.warn.push(["",`Judul ${n} baris`]);
    const c=t.length,wd=t?t.split(/\s+/).length:0;
    s.warn.push([c>90?"w":"",`Judul ${c} karakter (acuan aman 90)`]);s.warn.push([wd<12||wd>15?"w":"",`Judul ${wd} kata (ideal 12 sampai 15)`]);
    if(!s.photo)s.warn.push(["x","Foto belum dipasang"]);
  }else{
    krem(ctx);kop(ctx);
    if(s.type==="narasi"){
      ctx.save();ctx.beginPath();ctx.roundRect(72,176,936,528,24);ctx.clip();photo(ctx,s,72,176,936,528);ctx.restore();
      const tj=s.text2.trim(),TL=tj?layout(ctx,plain(tj),936,44,700,CB):null,th=TL?TL.lines.length*53+22:0;
      const r=fit(ctx,s.text,936,736+th,1246,50,40,1.32,C,400),tot=th+r.h,y0=736+Math.max(0,(510-tot)/2);
      if(TL)drawL(ctx,TL,72,y0,53,44,CB,{n:NAVY,s:NAVY,r:NAVY},700);
      drawL(ctx,r.L,72,y0+th,r.lh,r.fs,C,BODY,400,true);
      if(tot>510)s.warn.push(["x",`Teks ${r.n} baris menabrak bilah kaki walau huruf sudah 40 px. Pangkas naskahnya.`]);
      else if(r.fs<50)s.warn.push(["w",`Teks ${r.n} baris, huruf diperkecil otomatis ke ${r.fs} px.`]);else s.warn.push(["",`Teks ${r.n} baris${tj?", dengan tajuk":""}`]);
      if(TL&&TL.lines.length>1)s.warn.push(["w","Tajuk lebih dari satu baris. Kit memakai tajuk satu baris di slide narasi."]);
    }else if(s.type==="kutip"){
      const q=s.text.trim().replace(/^["“”]+|["“”]+$/g,"");
      const r=fit(ctx,q,824,0,430-44-48-78-16,46,36,62/46,CB,700),inner=78+16+r.h,y0=186+44+Math.max(0,(430-44-48-inner)/2);
      ctx.fillStyle=NAVY;ctx.beginPath();ctx.roundRect(72,186,936,430,24);ctx.fill();
      const mp=met(ctx,CB,700);ctx.font=`700 112px ${CB}`;ctx.fillStyle=EM;ctx.fillText("“",128,y0+(78-mp.cont*112)/2+mp.asc*112);
      drawL(ctx,r.L,128,y0+78+16,r.lh,r.fs,CB,{n:"#fff",s:EM,r:EM},700);
      if(r.h>430-44-48-78-16)s.warn.push(["x",`Kutipan ${r.n} baris keluar dari kartu navy walau huruf sudah 36 px. Pakai potongan kutipan yang lebih pendek.`]);
      else if(r.fs<46)s.warn.push(["w",`Kutipan ${r.n} baris, huruf diperkecil otomatis ke ${r.fs} px.`]);else s.warn.push(["",`Kutipan ${r.n} baris`]);
      if(s.nama.trim()){const m=met(ctx,C,700),m4=met(ctx,C,400);ctx.font=`700 30px ${C}`;ctx.fillStyle=NAVY;ctx.fillText(s.nama.trim(),72,656+(38-m.cont*30)/2+m.asc*30);
        if(ctx.measureText(s.nama.trim()).width>936*0.9)s.warn.push(["w","Nama penutur terlalu panjang untuk satu baris."]);
        const JL=layout(ctx,s.jab.trim(),936,25,400,C);drawL(ctx,JL,72,694,34,25,C,{n:MUT,s:MUT,r:MUT});
        if(JL.lines.length>2)s.warn.push(["w","Baris jabatan lebih dari dua baris. Singkat sesuai sumber."]);
        if(!/komisi|ketua|wakil|pimpinan|baleg|banggar|pansus|panja|badan|mkd|bam/i.test(s.jab)||!/fraksi/i.test(s.jab))
          s.warn.push(["w","Kalau penuturnya anggota DPR, atribusi wajib memuat komisi (atau jabatan) dan fraksi dari sumber, meski gayanya santai. Jangan ditebak."]);
      }else s.warn.push(["x","Baris atribusi kosong. Isi nama, lalu komisi dan fraksi."]);
      photo(ctx,s,0,810,1080,448);
    }else{ // blok: kartu berjajar atau butir bertanda panah, tajuk di atas, foto di bawah
      const tj=tajuk(ctx,s,s.text.split(/\n\s*\n/)[0]||"");if(/\n\s*\n/.test(s.text.trim()))s.warn.push(["w","Slide blok hanya memakai alinea pertama sebagai tajuk. Alinea lain tidak tampil."]);
      const it=items(s);
      if(!it.length)s.warn.push(["x","Isi blok masih kosong"]);
      else if(s.type==="blokK"){
        const k=Math.min(it.length,3),cw=(936-24*(k-1))/k,top=tj.n>1?386:330,cards=it.slice(0,k).map(t=>{const m=t.match(/^([^:]{1,40}):\s*(.*)$/);return m?{j:plain(m[1]),t:m[2]}:{j:"",t}});
        const JL=cards.map(c=>c.j?layout(ctx,c.j,cw-64,34,700,CB):null),IL=cards.map(c=>layout(ctx,c.t,cw-64,27,400,C));
        const need=Math.max(...cards.map((c,j)=>34+(JL[j]?JL[j].lines.length*41+14:0)+IL[j].lines.length*37+36)),ch=Math.max(tj.n>1?351:400,need);
        cards.forEach((c,j)=>{const x=72+j*(cw+24);ctx.fillStyle=NAVY;ctx.beginPath();ctx.roundRect(x,top,cw,ch,24);ctx.fill();
          ctx.strokeStyle="rgba(233,162,75,.5)";ctx.lineWidth=2;ctx.beginPath();ctx.roundRect(x+1,top+1,cw-2,ch-2,23);ctx.stroke();
          let y=top+34;if(JL[j]){drawL(ctx,JL[j],x+32,y,41,34,CB,{n:EM,s:EM,r:EM},700);y+=JL[j].lines.length*41+14}
          drawL(ctx,IL[j],x+32,y,37,27,C,{n:"#EDF1F7",s:EM,r:"#EDF1F7"})});
        if(it.length>3)s.warn.push(["w",`${it.length} kartu, hanya 3 yang muat`]);
        if(top+ch>800)s.warn.push(["x","Isi kartu terlalu panjang, kartu menabrak foto. Pangkas jadi sekitar 20 sampai 30 kata per kartu."]);
        else s.warn.push(["",`${k} kartu`]);
        if(cards.some(c=>!c.j))s.warn.push(["w","Ada kartu tanpa judul. Tulis butirnya sebagai Judul kartu: isi."]);
      }else{
        const colw=(936-40)/2,tw=colw-44,top=tj.bottom+56,LS=it.map(t=>layout(ctx,t,tw,30,400,C));let y=top,end=top;
        for(let r=0;r<LS.length;r+=2){const h=Math.max(...LS.slice(r,r+2).map(l=>l.lines.length*42));
          LS.slice(r,r+2).forEach((L,c)=>{const x=72+c*(colw+40);ctx.fillStyle=EM2;ctx.beginPath();ctx.moveTo(x+7,y+8+4.5);ctx.lineTo(x+18,y+8+12);ctx.lineTo(x+7,y+8+19.5);ctx.closePath();ctx.fill();
            drawL(ctx,L,x+44,y,42,30,C,BODY,400,true)});end=y+h;y+=h+46}
        if(it.length>4)s.warn.push(["w",`${it.length} butir. Kit memakai empat butir sebagai bentuk penuh.`]);
        if(end>800)s.warn.push(["x","Butir menabrak foto. Pangkas jadi 12 sampai 20 kata per butir."]);else s.warn.push(["",`${it.length} butir`]);
      }
      photo(ctx,s,0,810,1080,448);
    }
    bilah(ctx,isLast(i));
    if(!s.photo)s.warn.push(["x","Foto belum dipasang"]);
  }
  if(!s.text.trim())s.warn.push(["x","Teks masih kosong"]);
}
function mapAll(sl,meta,fotos){
  return sl.map((x,i)=>{const p=RK.parseSlide(x,i,sl.length);
    if(i===0){const t=(!p.body||/^\[judul\]$/i.test(p.body))?(meta.JUDUL||""):p.body;return mk("cover",plain(t))}
    let segs=p.segs.slice(),tj="";const ti=segs.findIndex(g=>/^Tajuk\s*:/i.test(g));if(ti>=0){tj=segs[ti].replace(/^Tajuk\s*:\s*/i,"");segs.splice(ti,1)}
    const quote=/^["“]/.test(segs[0]||"");let type;
    if(p.blok)type=/kartu/.test(p.blok)?"blokK":"blokB";
    else if(p.fld.atribusi||(quote&&segs.length===1)||/kutip/.test(p.note))type="kutip";
    else type="narasi";
    if(type==="narasi"&&!tj&&segs.length>=2&&segs[0].length<=48&&!/[.!?…"”]$/.test(segs[0])){tj=segs.shift()}
    if(/^blok/.test(type)&&tj)segs.unshift(tj);
    const s=mk(type,segs.join("\n\n"));if(type==="narasi")s.text2=tj;
    if(p.fld.blok)s.blok=p.fld.blok.split(/\s+\/\s+|\s*(?:→|->|·)\s*/).map(v=>v.trim()).filter(Boolean).join("\n");
    if(p.fld.atribusi){const q=p.fld.atribusi.split(/\s*\/\s*/);s.nama=q[0]||"";s.jab=q.slice(1).join(", ")}
    return s})}
RK.register({id:"cerita.senayan",name:"cerita.senayan",kit:"16k",hashtag:"#ceritasenayan",format:"A",fam:C,metrics:{asc:.95,cont:1.22},accent:EM,accent2:NAVY,
  types:[["cover","Cover"],["narasi","Narasi, foto di atas cerita di bawah"],["blokK","Kartu berjajar (blok), foto di bawah"],["blokB","Butir bertanda panah (blok), foto di bawah"],["kutip","Kartu kutipan dengan atribusi, foto di bawah"]],
  names:{cover:"Cover",narasi:"Narasi",blokK:"Kartu",blokB:"Butir",kutip:"Kutipan"},defaults:["cover","narasi","blokK","blokB","kutip"],closing:["kutip"],newIsi:()=>"narasi",
  markHint:"Apit dengan <b>**dua bintang**</b> untuk pita emas di belakang huruf navy (satu sampai dua kata saja), dengan <b>***tiga bintang***</b> untuk tebal miring. Di dalam kartu navy, <b>**dua bintang**</b> jadi huruf emas. Baris kosong memisah alinea.",
  assets:{latar:A.latar,logo:A.logo},fontCss:`@font-face{font-family:${C};font-weight:400;src:url(${A.c4})}@font-face{font-family:${C};font-weight:700;src:url(${A.c7})}@font-face{font-family:${CB};font-weight:700;src:url(${A.cam})}`,
  fontLoads:[`400 50px ${C}`,`700 30px ${C}`,`700 66px ${CB}`],imgs,render,mapAll,
  ui:s=>({text:s.type==="cover"?"Judul cover":s.type==="kutip"?"Kutipan (tanda petik pembuka digambar otomatis)":/^blok/.test(s.type)?"Tajuk slide, satu kalimat":"Teks isi",
    t2:s.type==="narasi"?"Tajuk kecil di atas teks (opsional, satu baris)":null,
    blok:s.type==="blokK"?"Satu kartu per baris, tulis Judul kartu: isi (20 sampai 30 kata). Dua atau tiga kartu.":s.type==="blokB"?"Satu butir per baris, 12 sampai 20 kata. Empat butir bentuk penuhnya.":null,
    lbl:s.type==="kutip"?["Nama penutur","Komisi atau jabatan, fraksi, tanggal"]:null,file:true}),tcase:null});
})();

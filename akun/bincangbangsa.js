(()=>{const {W,H,layout,drawLines,photo,plain,mk}=RK;const imgs={};
function bg(ctx){if(imgs.latar){const im=imgs.latar,sc=Math.max(W/im.width,H/im.height);ctx.drawImage(im,(W-im.width*sc)/2,(H-im.height*sc)/2,im.width*sc,im.height*sc)}
  else{ctx.fillStyle="#2B2B2E";ctx.fillRect(0,0,W,H)}}
const A={latar:"./assets/bincangbangsa/latar.jpg",logo:"./assets/bincangbangsa/logo.png"};
function kop(ctx){
  if(imgs.logo)ctx.drawImage(imgs.logo,45,55,126,126);
  ctx.textAlign="left";ctx.letterSpacing="6px";ctx.font="700 32px Poppins";ctx.fillStyle="#fff";ctx.fillText("BINCANG BANGSA",170.9,71+(44.8-44.8)/2+(44.8-1.4*32)/2+1.05*32);
  ctx.letterSpacing="4px";ctx.font="500 19px Poppins";ctx.fillStyle="#E74C3C";ctx.fillText("TEMPAT BERBINCANG TENTANG BANGSA",171.25,113+(26.6-1.4*19)/2+1.05*19);
  ctx.letterSpacing="0px"}
const GR=[.012,.024,.039,.067,.114,.173,.247,.337,.443,.549,.655,.749,.827,.890,.929,.961,.976,.992,.996,1,1];
const up=t=>t.toLocaleUpperCase("id-ID");
function render(ctx,s,i){
  s.warn=[];ctx.clearRect(0,0,W,H);ctx.textBaseline="alphabetic";ctx.letterSpacing="0px";
  const colors={n:"#FFFFFF",s:"#FFCC00",r:"#FFFFFF"};
  if(s.type==="cover"){
    ctx.fillStyle="#00135E";ctx.fillRect(0,0,W,H);photo(ctx,s,0,0,1080,1055);
    const g=ctx.createLinearGradient(0,567,0,1231);GR.forEach((a,k)=>g.addColorStop(k/20,`rgba(0,19,94,${a})`));ctx.fillStyle=g;ctx.fillRect(0,567,1080,664);
    ctx.fillStyle="#00135E";ctx.fillRect(0,1230,1080,120);
    ctx.fillStyle="#fff";ctx.fillRect(66,728,935,4);
    if(imgs.logo)((im,x,y,w,h,al=0.5)=>{const iw=im.naturalWidth||im.width||1,ih=im.naturalHeight||im.height||1,sc=Math.min(w/iw,h/ih),dw=iw*sc,dh=ih*sc;ctx.drawImage(im,x+(w-dw)*al,y+(h-dh)/2,dw,dh)})(imgs.logo,432,626.5,64,71,0.5);
    ctx.letterSpacing="-0.6px";ctx.fillStyle="#fff";ctx.font="italic 700 20.5px Poppins";ctx.fillText("BINCANG",504,639+18);ctx.font="italic 400 20.5px Poppins";ctx.fillText("BANGSA",504,639+42);
    const t1=plain(s.text).trim(),t2=plain(s.text2).trim();let fs=94.7,L1,L2,n,lh,ls;
    for(;;){ls=-0.046*fs;lh=0.93*fs;ctx.letterSpacing=ls+"px";L1=layout(ctx,t1,984,fs,700);L2=t2?layout(ctx,t2,984,fs,700):{lines:[],fonts:L1.fonts};n=L1.lines.length+L2.lines.length;if(763+n*lh<=1291||fs<=66)break;fs-=4}
    drawLines(ctx,L1,42,763,lh,fs,{n:"#FFCC00",s:"#FFCC00",r:"#FFCC00"},"center",984);
    drawLines(ctx,L2,42,763+L1.lines.length*lh,lh,fs,colors,"center",984);ctx.letterSpacing="0px";
    const bottom=763+n*lh;
    if(bottom>1340)s.warn.push(["x",`Judul ${n} baris keluar dari tepi bawah. Pangkas judulnya.`]);
    else if(fs<94.7)s.warn.push(["w",`Judul ${n} baris, huruf diperkecil otomatis ke ${Math.round(fs*10)/10} px supaya muat.`]);
    else s.warn.push(["",`Judul ${n} baris pada 94,7 px`]);
    const all=[t1,t2].filter(Boolean).join(" "),c=all.length,wd=all?all.split(/\s+/).length:0;
    s.warn.push([c>75?"w":"",`Judul ${c} karakter (acuan sementara 75)`]);
    s.warn.push([wd<12||wd>15?"w":"",`Judul ${wd} kata (ideal 12 sampai 15)`]);
    if(!t2)s.warn.push(["w","Baris putih masih kosong"]);
    if(/\p{Ll}/u.test(all))s.warn.push(["w","Judul belum huruf kapital semua. Tekan Jadikan Huruf Kapital."]);
  }else{
    bg(ctx);kop(ctx);
    if(s.type==="blokK"||s.type==="blokG"||s.type==="blokT"){
      const L=layout(ctx,s.text,989,40,400),n=L.lines.length,tb=219+n*46.4;drawLines(ctx,L,45,219,46.4,40,colors);
      const items=s.blok.split(s.type==="blokK"?/\s*[·•]\s*|\n+/:/\s*(?:→|->)\s*|\n+/).map(x=>x.replace(/^\d+[.)]\s+/,"").replace(/^\*{1,3}([^*:]+?)\s*:\s*\*{1,3}\s*/,"$1: ").replace(/^\*{1,3}([^*:]+?)\*{1,3}\s*:\s*/,"$1: ").trim()).filter(Boolean);
      let top=tb+70,bottom=top;const mid=h=>Math.max(tb+70,tb+70+(1290-(tb+70)-h)/2);
      if(!items.length)s.warn.push(["x","Isi blok masih kosong"]);
      else if(s.type==="blokK"){
        const k=items.length,gap=24,cw=(990-gap*(k-1))/k,pad=28;
        const cards=items.map(t=>{const m=t.match(/^([\d.,]+\s*(?:%|persen|juta|ribu|miliar|triliun)?)\s*(.*)$/i);return m?{num:m[1],lab:m[2]}:{num:"",lab:t}});
        let nfs=96;ctx.font=`700 ${nfs}px Poppins`;const mw=Math.max(...cards.map(c=>ctx.measureText(c.num).width));if(mw>cw-2*pad-10)nfs=Math.floor(nfs*(cw-2*pad-10)/mw);
        const labs=cards.map(c=>layout(ctx,c.lab,cw-2*pad-10,32,500));const ml=Math.max(...labs.map(l=>l.lines.length));
        const ch=pad+nfs*1.05+14+ml*40+pad;top=mid(ch);
        cards.forEach((c,j)=>{const x=45+j*(cw+gap);ctx.fillStyle="rgba(10,12,16,0.78)";ctx.fillRect(x,top,cw,ch);ctx.fillStyle="#FFCC00";ctx.fillRect(x,top,cw,8);
          ctx.font=`700 ${nfs}px Poppins`;ctx.fillStyle="#FFCC00";ctx.fillText(c.num,x+pad,top+pad+nfs*0.92);
          drawLines(ctx,labs[j],x+pad,top+pad+nfs*1.05+14,40,32,colors)});
        bottom=top+ch;if(k>4)s.warn.push(["w",`${k} kartu, idealnya 2 sampai 4`]);
      }else if(s.type==="blokG"){
        const pad=34,gx=45+pad+52,gw=1035-pad-gx,rows=items.map(t=>{let m=t.match(/^([^:]{1,40}):\s*(.*)$/),lab,txt;
          if(m){lab=m[1].trim();txt=m[2]}else{m=t.match(/^(.*?)\s*(\d.*)$/);lab=m&&m[1]?m[1]:t;txt=m&&m[1]?m[2]:""}
          const L=layout(ctx,`**${lab}** ${txt}`.trim(),gw,34,400);return{L,h:Math.max(56,L.lines.length*44)}});
        const gap=26,bh=pad*2+rows.reduce((a,r)=>a+r.h,0)+gap*(rows.length-1);top=mid(bh);
        ctx.fillStyle="rgba(10,12,16,0.78)";ctx.fillRect(45,top,990,bh);
        let y=top+pad;const ys=rows.map(r=>{const v=y;y+=r.h+gap;return v});
        ctx.fillStyle="#FFCC00";if(rows.length>1)ctx.fillRect(45+pad+10,ys[0]+22,4,ys.at(-1)-ys[0]);
        rows.forEach((r,j)=>{ctx.fillStyle="#FFCC00";ctx.beginPath();ctx.arc(45+pad+12,ys[j]+22,13,0,Math.PI*2);ctx.fill();drawLines(ctx,r.L,gx,ys[j],44,34,colors)});
        bottom=top+bh;
      }else{
        const nb=110,gx=45+nb+28,gw=1035-gx-28,rows=items.map(t=>{const m=t.match(/^([^:]{1,30}):\s*(.*)$/),L=layout(ctx,m?`**${m[1].trim()}:** ${m[2]}`:t,gw,34,400);return{L,h:Math.max(nb,L.lines.length*44+36)}});
        const gap=20,bh=rows.reduce((a,r)=>a+r.h,0)+gap*(rows.length-1);top=mid(bh);let y=top;
        rows.forEach((r,j)=>{ctx.fillStyle="rgba(10,12,16,0.78)";ctx.fillRect(45,y,990,r.h);ctx.fillStyle="#FFCC00";ctx.fillRect(45,y,nb,r.h);
          ctx.font="700 64px Poppins";ctx.fillStyle="#00135E";ctx.textAlign="center";ctx.fillText(String(j+1),45+nb/2,y+r.h/2+23);ctx.textAlign="left";
          drawLines(ctx,r.L,gx,y+(r.h-r.L.lines.length*44)/2,44,34,colors);y+=r.h+gap});
        bottom=top+bh;if(rows.length>5)s.warn.push(["w",`${rows.length} tahap, idealnya 3 sampai 4`]);
      }
      if(bottom>1300)s.warn.push(["x",`Blok turun sampai ${Math.round(bottom)} px, keluar dari slide. Pangkas teks di atasnya.`]);
      else s.warn.push(["",`Teks ${n} baris, blok ${items.length} butir`]);
    }else if(s.type==="isiA"||s.type==="isiB"){
      const A2=s.type==="isiA",tw=A2?989:980,top=A2?858:771,ph=A2?487:579,cap=A2?11:9;
      const at=[s.nama.trim(),s.jab.trim()].filter(Boolean).join(", ");
      // ukuran huruf mengikuti ruang di atas band foto: 40 px, turun bertahap sampai 34 px bila perlu
      let fs=40,L,n,lh,bottom,AL=null;
      for(;;){lh=fs*1.16;L=layout(ctx,s.text,tw,fs,400);n=L.lines.length;bottom=219+n*lh;
        if(at){AL=layout(ctx,"***"+at+"***",tw,fs*0.75,700);bottom+=16+AL.lines.length*fs*0.75*1.25}
        if(bottom<=top-24||fs<=34)break;fs-=2}
      photo(ctx,s,0,top,1080,ph);drawLines(ctx,L,45,219,lh,fs,colors);
      if(AL)drawLines(ctx,AL,45,219+n*lh+16,fs*0.75*1.25,fs*0.75,{n:"#FFCC00",s:"#FFCC00",r:"#FFCC00"});
      if(bottom>top-10)s.warn.push(["x",`Teks ${n} baris menabrak band foto walau huruf sudah 34 px. Pangkas naskahnya.`]);
      else if(fs<40)s.warn.push(["w",`Teks ${n} baris, huruf diperkecil otomatis ke ${fs} px supaya tidak menabrak foto.`]);
      else if(n>cap)s.warn.push(["w",`Teks ${n} baris, batas aman sekitar ${cap}.`]);
      else s.warn.push(["",`Teks ${n} baris${at?", dengan baris atribusi":""}`]);
    }else{
      const lim=s.type==="tutupF"?710:760;let fs=66.7,L,n,bottom;
      for(;;){L=layout(ctx,s.text,980,fs,700);n=L.lines.length;bottom=217+n*fs*1.16;if(bottom<=lim||fs<=48)break;fs=Math.max(48,fs-4)}
      drawLines(ctx,L,45,217,fs*1.16,fs,colors);
      if(fs<66.7&&bottom<=lim)s.warn.push(["w",`Teks penutup ${n} baris, huruf diperkecil otomatis ke ${Math.round(fs*10)/10} px.`]);
      if(s.type==="tutupF"){
        photo(ctx,s,0,730,1080,620,s.fit);
        if(bottom>730)s.warn.push(["x",`Teks penutup ${n} baris menabrak foto walau huruf sudah 48 px. Pangkas naskahnya.`]);
        if(s.nama.trim()){
          const wrap=(t,f)=>{ctx.font=f;const out=[];let l="";for(const w of t.split(/\s+/)){const tt=l?l+" "+w:w;if(ctx.measureText(tt).width>440&&l){out.push(l);l=w}else l=tt}if(l)out.push(l);return out};
          const nm=wrap(s.nama.trim(),"700 40.6px Poppins"),jb=s.jab.trim()?wrap(s.jab.trim(),"700 40.6px Poppins"):[];
          ctx.save();ctx.shadowColor="rgba(0,0,0,.55)";ctx.shadowBlur=14;ctx.font="700 40.6px Poppins";
          [...nm.map(t=>[t,"#FFCC00"]),...jb.map(t=>[t,"#FFFFFF"])].forEach(([t,c],k)=>{ctx.fillStyle=c;ctx.fillText(t,108,1143+k*47.1+(47.1-1.4*40.6)/2+1.05*40.6)});ctx.restore();
          if(nm.length>1)s.warn.push(["w","Nama narasumber melipat dua baris."]);
        }else s.warn.push(["","Tanpa label nama (pesan kunci dengan foto)"]);
        if(!s.photo)s.warn.push(["x","Foto belum dipasang"]);
      }else{
        if(bottom>760)s.warn.push(["x",`Teks penutup ${n} baris menabrak kartu tanggal walau huruf sudah 48 px. Pangkas naskahnya.`]);
        ctx.font="400 34px Poppins";const KL=layout(ctx,s.ket,778,34,400),bh=48+150+10+KL.lines.length*42+48;
        ctx.fillStyle="rgba(10,12,16,0.78)";ctx.fillRect(90,780,900,bh);ctx.fillStyle="#FFCC00";ctx.fillRect(90,780,10,bh);
        ctx.font="700 150px Poppins";const tg=s.tgl.trim()||"00",tw=ctx.measureText(tg).width;ctx.fillStyle="#FFCC00";ctx.fillText(tg,156,780+48+150*.8);
        ctx.font="700 46px Poppins";ctx.fillStyle="#fff";ctx.fillText(s.bln.trim()||"Bulan Tahun",156+tw+22,780+48+150*.8);
        drawLines(ctx,KL,156,780+48+160,42,34,colors);
        if(780+bh>1205)s.warn.push(["x","Keterangan tanggal terlalu panjang, kartu menabrak baris sumber."]);
        if(!s.tgl.trim()||!s.bln.trim())s.warn.push(["x","Angka tanggal atau bulan masih kosong"]);
        ctx.font="500 28px Poppins";ctx.fillStyle="rgba(255,255,255,.75)";ctx.fillText(s.srcl.trim(),90,1215+(34-1.4*28)/2+1.05*28);
        if(!s.srcl.trim())s.warn.push(["w","Baris sumber kosong"]);
      }
    }
  }
  if(!/^(tutupT|tutupF|blokK|blokG)$/.test(s.type)&&!s.photo)s.warn.push(["x","Foto belum dipasang"]);
  if(!s.text.trim())s.warn.push(["x","Teks masih kosong"]);
}
// Format baku isi slide: alinea dipisah " // ", lalu segmen berlabel: Blok: a / b / c · Atribusi: Nama / jabatan · Kartu: 4 / Desember 2026 / keterangan · Sumber: ...
const LBL=/^(Blok|Tahapan|Atribusi|Label|Kartu|Tanggal|Keterangan|Sumber|Penutup)\s*:\s*(.*)$/i;
function judul(meta,body){let raw=(body&&!/^\[judul\]$/i.test(body.trim()))?body:(meta.JUDUL||"");
  let m=raw.match(/\[kuning\]\s*(.*?)\s*\[putih\]\s*(.*)$/i);if(m)return[m[1],m[2]];
  m=(meta.JUDUL||raw).match(/\(\s*kuning\s*:\s*(.*?)\s*[·•|;]\s*putih\s*:\s*(.*?)\s*\)\s*$/i);if(m)return[m[1],m[2]];
  return raw.split(/\s*\/\/\s*/)}
function inlineItems(text,kind){ // daftar di dalam teks, untuk naskah lama tanpa segmen Blok:
  let re=kind==="blokT"?/(?:^|\s)(\d)[.)]\s+/g:/(?:^|\s)((?:\d{1,2}\s+\p{L}+\s+)?\d{4}|\d{1,2}[–-]\d{1,2}\s+\p{L}+(?:\s+\d{4})?)\s*:\s+/gu,hits=[...text.matchAll(re)];
  if(hits.length<2)return null;const intro=text.slice(0,hits[0].index).trim(),items=hits.map((h,k)=>{const end=k+1<hits.length?hits[k+1].index:text.length,body=text.slice(h.index+h[0].length,end).trim();return kind==="blokT"?body:`${h[1]}: ${body}`});
  return{intro,items}}
function mapAll(sl,meta,fotos){
  let isi=0;
  return sl.map((x,i)=>{let foto=null,note="",blok=null;
    const ps=x.parts.filter(p=>{let f;
      if(f=p.match(/^FOTO\[(\d+)\]\s*(?:\((.*)\))?$/i)){foto=f[1];note=(f[2]||"").toLowerCase();return false}
      if(f=p.match(/^BLOK\s*:\s*(.*)$/i)){blok=f[1].toLowerCase();return false}
      return !/^TANPA FOTO$/i.test(p)});
    let body=ps.join(" | ").trim();const fld={};
    if(i===0){const bl=judul(meta,body),s=mk("cover",up(plain(bl[0]||"")));s.text2=up(plain(bl.slice(1).join(" ")));return s}
    // segmen berlabel lama yang ditulis dengan " / Label:"
    body=body.replace(/\s+\/\s+(?=(Tanggal|Bulan|Keterangan|Sumber|Label|Atribusi)\s*:)/gi," // ");
    let segs=/\/\//.test(body)?body.split(/\s*\/\/\s*/):body.split(/\s+\/\s+/);
    segs=segs.filter(g=>{let m=g.match(LBL);if(m){fld[m[1].toLowerCase().replace("label","atribusi").replace("tahapan","blok")]=m[2].trim();return false}
      m=g.match(/^\[(kartu|garis waktu|timeline|tahapan)[^\]]*\]\s*(.*)$/i);if(m){fld.blok=m[2].trim();return false}return true});
    const last=i>1&&i===sl.length-1;
    if(!fld.atribusi&&/^["“]/.test(segs[0]||"")&&segs.length>=2&&segs.length<=3&&(last||/label|cutout|kutip/.test(note))){fld.atribusi=segs.slice(1).join(" / ");segs=[segs[0]]}
    let type;
    if(blok)type=/tanggal/.test(blok)?"tutupT":/tahap|urutan|langkah/.test(blok)?"blokT":/garis|waktu|timeline|kronologi/.test(blok)?"blokG":"blokK";
    else if(/cutout|label/.test(note)||(fld.atribusi&&last))type="tutupF";
    else if(fld.kartu||fld.tanggal)type="tutupT";
    else if(/slide 2|487/.test(note))type="isiA";
    else if(/slide 3|579/.test(note))type="isiB";
    else if(last)type=foto?"tutupF":"tutupT";
    else type=isi%2?"isiB":"isiA";
    if(type==="isiA"||type==="isiB")isi++;
    let text=segs.join("\n\n"),bdata="";
    if(/^blok/.test(type)){
      if(fld.blok)bdata=fld.blok.split(/\s+\/\s+|\s*(?:→|->|·|•)\s*/).map(v=>v.trim()).filter(Boolean).join("\n");
      else if(type!=="blokK"){const r=inlineItems(text,type);if(r){text=r.intro;bdata=r.items.join("\n")}}
    }
    const s=mk(type,text);s.blok=bdata;
    if(fld.atribusi){const q=fld.atribusi.split(/\s*\/\s*/);s.nama=q[0]||"";s.jab=q.slice(1).join(", ")}
    if(/cutout|utuh|contain/.test(note+(fotos[foto]||"")))s.fit=true;
    const kt=fld.kartu?fld.kartu.split(/\s*\/\s*/):null;
    if(kt){s.tgl=kt[0]||"";s.bln=kt[1]||"";s.ket=kt.slice(2).join(", ")}
    else if(fld.tanggal){const m=fld.tanggal.match(/^(\d{1,2})\s*(.*)$/);if(m){s.tgl=m[1];s.bln=m[2]}else s.tgl=fld.tanggal;s.ket=fld.keterangan||""}
    if(fld.sumber)s.srcl=/^sumber/i.test(fld.sumber)?fld.sumber:"Sumber: "+fld.sumber;
    return s})}
RK.register({...{id:"bincangbangsa",name:"bincangbangsa",kit:"16a",hashtag:"#bincangbangsa",format:"B",fam:"Poppins",metrics:{asc:1.05,cont:1.4},
  accent:"#FFCC00",accent2:"#E74C3C",
  types:[["cover","Cover"],["isiA","Isi, band foto 487 px (bentuk slide 2)"],["isiB","Isi, band foto 579 px (bentuk slide 3)"],["blokK","Isi, kartu angka berjajar (blok)"],["blokG","Isi, garis waktu (blok)"],["blokT","Isi, tahapan bernomor (blok)"],["tutupF","Penutup, kutipan atau pesan kunci dengan foto"],["tutupT","Penutup, pesan kunci dengan kartu tanggal"]],
  names:{cover:"Cover",isiA:"Isi",isiB:"Isi",blokK:"Kartu angka",blokG:"Garis waktu",blokT:"Tahapan",tutupF:"Penutup",tutupT:"Penutup"},defaults:["cover","isiA","isiB","tutupT"],closing:["tutupF","tutupT"],newIsi:k=>k%2?"isiB":"isiA",
  markHint:"Apit dengan <b>**dua bintang**</b> untuk sorot kuning tebal, dengan <b>***tiga bintang***</b> untuk tebal miring putih. Baris kosong memisah alinea."},
  assets:A,fontCss:"",fontLoads:[],imgs,render,mapAll,
  ui:s=>({text:s.type==="cover"?"Baris kuning, judul utama":s.type.startsWith("tutup")?"Pesan kunci atau kutipan":"Teks isi",
    t2:s.type==="cover"?"Baris putih, janji atau akibatnya":null,
    blok:s.type==="blokK"?"Pisahkan kartu dengan titik tengah ( · ) atau baris baru. Angka di depan jadi angka besar, contoh: 40.000 tiket kapal":s.type==="blokT"?"Satu tahap per baris. Kata sebelum titik dua jadi label tebal, contoh: Waktu: hanya 4 Desember, 06.00 sampai 18.00 WIB":s.type==="blokG"?"Satu titik per baris, label dan isi dipisah titik dua, contoh: 2006: UU Pemerintahan Aceh. Bentuk lama tanpa titik dua juga terbaca, contoh: Daftar 1–29 Des 2026":null,
    lbl:s.type==="tutupF"?["Nama narasumber","Jabatan"]:/^isi/.test(s.type)?["Atribusi kutipan, nama (opsional)","Jabatan"]:null,fit:s.type==="tutupF",tgl:s.type==="tutupT",file:!/^(tutupT|blokK|blokG|blokT)$/.test(s.type),
    tcase:s.type==="cover"?"Jadikan Huruf Kapital":null}),tcase:s=>{s.text=up(s.text);s.text2=up(s.text2)}});
})();

(()=>{const {W,H,layout,drawLines,photo,plain,mk}=RK;const imgs={};
function bg(ctx){if(imgs.latar){const im=imgs.latar,sc=Math.max(W/im.width,H/im.height);ctx.drawImage(im,(W-im.width*sc)/2,(H-im.height*sc)/2,im.width*sc,im.height*sc)}
  else{ctx.fillStyle="#2B2B2E";ctx.fillRect(0,0,W,H)}}
const A={logo:"./assets/suaranyarakyat/logo.png",c4:"./fonts/poppins-400.woff2",c7:"./fonts/inter-700.woff2"};
const KC="KCanva,'Canva Sans','Trebuchet MS',sans-serif";
function kop(ctx,cover){
  const c=cover?{lx:50.4,ly:62.9,ls:90.2,wx:155.7,wy:75.6,tx:152.6,ty:112.1,tw:700,gy:163,col:"#1F3E6D"}:{lx:51,ly:41,ls:114,wx:165,wy:59.5,tx:165,ty:96,tw:400,gy:155,col:"#0C2853"};
  if(imgs.logo)ctx.drawImage(imgs.logo,c.lx,c.ly,c.ls,c.ls);
  ctx.font=`700 29.3px ${KC}`;ctx.fillStyle=c.col;ctx.fillText("suaranya.rakyat",c.wx,c.wy+(41-1.22*29.3)/2+.97*29.3);
  ctx.letterSpacing="2.96px";ctx.font=`${c.tw} 18.9px ${KC}`;ctx.fillStyle="#F6761D";ctx.fillText("KAWAL BERSAMA SUARA KITA",c.tx,c.ty+(26.4-1.22*18.9)/2+.97*18.9);ctx.letterSpacing="0px";
  ctx.fillStyle=c.col;ctx.fillRect(50.4,c.gy,977.2,5)}
const CG=[[31,62,109,0],[31,62,109,0],[23,70,116,.043],[28,66,104,.106],[29,64,110,.173],[29,63,109,.239],[33,62,108,.306],[30,62,107,.373],[32,61,109,.439],[32,61,109,.506],[31,61,108,.573],[39,70,114,.616],[54,82,124,.643],[70,95,134,.671],[85,109,143,.698],[99,121,152,.725],[114,134,162,.753],[129,147,172,.78],[145,160,181,.808],[159,172,190,.835],[175,185,199,.863],[190,199,210,.89],[206,211,219,.918],[220,224,229,.945],[235,238,238,.973],[250,250,248,1]];
const up=t=>t.replace(/\s+/g," ").trim();
function render(ctx,s,i){
  s.warn=[];ctx.clearRect(0,0,W,H);ctx.textBaseline="alphabetic";ctx.letterSpacing="0px";ctx.fillStyle="#FBFBF8";ctx.fillRect(0,0,W,H);
  const colors={n:"#000000",s:"#F6761D",r:"#000000"};
  if(s.type==="cover"){
    photo(ctx,s,0,178,1080,1101.1);ctx.fillStyle="#FBFBF8";ctx.fillRect(0,1276.1,1080,73.9);
    const g=ctx.createLinearGradient(0,540,0,1279.1);CG.forEach(([r,gg,b,a],k)=>g.addColorStop(k/25,`rgba(${r},${gg},${b},${a})`));ctx.fillStyle=g;ctx.fillRect(0,540,1080,739.1);
    const t=plain(s.text).trim(),L=layout(ctx,t,864,66.7,700,"Inter"),n=L.lines.length,bh=Math.max(398.8,32.6+n*86.7);
    ctx.fillStyle="#0C2853";ctx.fillRect(64.1,843.2,951.8,bh);
    drawLines(ctx,L,108,859.5,86.7,66.7,{n:"#FFEBEB",s:"#FFEBEB",r:"#FFEBEB"});
    kop(ctx,true);
    if(843.2+bh>1340)s.warn.push(["x",`Judul ${n} baris, kotak navy keluar dari tepi bawah. Pangkas judulnya.`]);
    else if(n>4)s.warn.push(["w",`Judul ${n} baris, kotak navy memanjang ke bawah. Idealnya 4 baris.`]);
    else s.warn.push(["",`Judul ${n} baris`]);
    const c=t.length,wd=t?t.split(/\s+/).length:0;
    s.warn.push([c>90?"w":"",`Judul ${c} karakter (acuan aman 90)`]);s.warn.push([wd<12||wd>15?"w":"",`Judul ${wd} kata (ideal 12 sampai 15)`]);
  }else{
    kop(ctx,false);
    const wide=s.type==="isiA"||s.type==="kutip"||s.type==="blokT",tx=wide?64.1:56.1,ty=wide?189.6:189,tw=wide?951.8:971.5;
    const L=layout(ctx,s.text,tw,40,400),n=L.lines.length;let bottom=ty+n*56;
    drawLines(ctx,L,tx,ty,56,40,colors);
    if(s.type==="kutip"&&(s.nama.trim()||s.jab.trim())){
      const at=[s.nama.trim(),s.jab.trim()].filter(Boolean).join(", "),AL=layout(ctx,at,tw,30,700),y=bottom+28;
      AL.fonts.n=AL.fonts.r=AL.fonts.s="italic 700 30px Montserrat";
      const AL2=layout(ctx,"***"+at+"***",tw,30,700);drawLines(ctx,AL2,tx,y,42,30,{n:"#0C2853",s:"#0C2853",r:"#0C2853"});bottom=y+AL2.lines.length*42;
      if(!/komisi|pimpinan|ketua|wakil ketua|baleg|banggar|pansus|panja|badan/i.test(at)||!/fraksi/i.test(at))s.warn.push(["w","Atribusi belum memuat komisi (atau jabatan) dan fraksi. Isi dari sumber, jangan ditebak."]);
    }else if(s.type==="kutip")s.warn.push(["x","Baris atribusi kosong. Isi nama, komisi, dan fraksi."]);
    if((s.type==="tutup"||s.type==="blokT")&&s.text2.trim()){
      const PL=layout(ctx,"***"+s.text2.trim()+"***",tw,26.7,700),y=s.type==="blokT"?bottom+28:Math.max(bottom+28,Math.min(615,744.7-56-PL.lines.length*37.3));
      drawLines(ctx,PL,tx,y,37.3,26.7,colors);bottom=y+PL.lines.length*37.3}
    if(s.type==="blokT"){
      const items=s.blok.split(/\s*(?:→|->)\s*|\n+/).map(x=>x.replace(/^\d+[.)]\s*/,"").trim()).filter(Boolean),k=items.length;
      let top=k===3&&bottom+56<=780?780:Math.max(bottom+56,1320-k*180+30);
      items.forEach((t,j)=>{const y=top+j*180;ctx.fillStyle="#EDEDE8";ctx.fillRect(64.1,y,951.8,150);ctx.fillStyle="#F6761D";ctx.fillRect(64.1,y,150,150);
        ctx.font="700 72px Montserrat";ctx.fillStyle="#fff";ctx.textAlign="center";ctx.fillText(String(j+1),139.1,y+75+26);ctx.textAlign="left";
        const LL=layout(ctx,t,951.8-186-30,38,700),lh=50,hh=LL.lines.length*lh;drawLines(ctx,LL,64.1+186,y+Math.max(25,(150-hh)/2),lh,38,{n:"#0C2853",s:"#F6761D",r:"#0C2853"});
        if(LL.lines.length>2)s.warn.push(["x",`Tahap ${j+1} lebih dari dua baris`])});
      const end=top+k*180-30;if(!k)s.warn.push(["x","Isi tahapan masih kosong"]);
      else if(end>1330)s.warn.push(["x",`Tahapan turun sampai ${Math.round(end)} px. Kurangi tahap atau pangkas teks.`]);
      else if(top<bottom+56)s.warn.push(["x","Tahapan menabrak teks"]);else s.warn.push(["",`Teks ${n} baris, ${k} tahap`]);
    }else{
      const top=s.type==="isiA"||s.type==="kutip"?838.6:s.type==="isiB"?726:744.7;
      photo(ctx,s,0,top,1080,1350-top);
      if(bottom>top)s.warn.push(["x",`Teks menabrak band foto. Pangkas naskahnya.`]);
      else if(bottom+56>top)s.warn.push(["w",`Sisa di atas foto kurang dari satu baris. Kit meminta satu baris kosong.`]);
      else s.warn.push(["",`Teks ${n} baris, sisa ${Math.round(top-bottom)} px di atas foto`]);
      if(!s.photo)s.warn.push(["x","Foto belum dipasang"]);
    }
  }
  if(s.type==="cover"&&!s.photo)s.warn.push(["x","Foto belum dipasang"]);
  if(!s.text.trim())s.warn.push(["x","Teks masih kosong"]);
}
function mapAll(sl,meta,fotos){
  let isi=0;
  const out=sl.map((x,i)=>{let foto=null,note="",blok=null;
    const ps=x.parts.filter(p=>{let f;
      if(f=p.match(/^FOTO\[(\d+)\]\s*(?:\((.*)\))?$/i)){foto=f[1];note=(f[2]||"").toLowerCase();return false}
      if(f=p.match(/^BLOK\s*:\s*(.*)$/i)){blok=f[1].toLowerCase();return false}
      return !/^TANPA FOTO$/i.test(p)});
    let body=ps.join(" | ").trim(),nama="",jab="",bdata="",pen="";
    const lb=body.match(/^(.*?)\s*\/\s*(?:Label|Atribusi)\s*:\s*(.*)$/i);
    if(lb){body=lb[1].replace(/\s*\/+\s*$/,"").trim();const q=lb[2].split(/\s*[\/,]\s*/);nama=q[0]||"";jab=q.slice(1).join(", ")}
    const last=i>1&&i===sl.length-1;
    let segs=/\/\//.test(body)?body.split(/\s*\/\/\s*/):body.split(/\s+\/\s+/);
    segs=segs.filter(g=>{let m=g.match(/^\[(tahapan|tahap|blok)[^\]]*\]\s*(.*)$/i)||g.match(/^(Blok|Tahapan)\s*:\s*(.*)$/i);if(m){bdata=m[2].trim().split(/\s+\/\s+|\s*(?:→|->)\s*/).map(x=>x.replace(/^\d+[.)]?\s+/,"").trim()).filter(Boolean).join("\n");return false}
      m=g.match(/^\[(penutup|pesan kunci)[^\]]*\]\s*(.*)$/i)||g.match(/^(Penutup|Pesan kunci)\s*:\s*(.*)$/i);if(m){pen=m[2].trim();return false}return true});
    const quote=!lb&&/^["“]/.test(segs[0]||"")&&segs.length>=2&&segs.length<=4&&!/^["“]/.test(segs[1]||"");
    if(quote){nama=segs[1]||"";jab=segs.slice(2).join(", ");segs=[segs[0]]}
    let type;
    if(i===0)type="cover";
    else if(blok||bdata)type="blokT";
    else if(lb||quote||/kutip|atribusi/.test(note))type="kutip";
    else if(/slide 5|penutup/.test(note)||pen||last)type="tutup";
    else if(/slide 4|726/.test(note))type="isiB";
    else if(/slide [23]|838|844/.test(note))type="isiA";
    else if(/744/.test(note))type="tutup";
    else type=isi++>=2?"isiB":"isiA";
    let text=type==="cover"?up(plain(body.replace(/\[(kuning|putih)\]/gi," ")||meta.JUDUL||"")):segs.join("\n\n");
    const s=mk(type,text);s.text2=pen;s.nama=nama;s.jab=jab;s.blok=bdata;
    return s});
  return out}
RK.register({...{id:"suaranyarakyat",name:"suaranyarakyat",kit:"16c",hashtag:"#suaranyarakyat",format:"B",fam:"Montserrat",metrics:{asc:.968,cont:1.219},
  accent:"#F6761D",accent2:"#0C2853",
  types:[["cover","Cover"],["isiA","Isi, band foto 511 px (bentuk slide 2 dan 3)"],["isiB","Isi, band foto 624 px (bentuk slide 4)"],["kutip","Kutipan dengan baris atribusi"],["blokT","Isi, tahapan bernomor (blok)"],["tutup","Penutup, dengan baris tebal miring (bentuk slide 5)"]],
  names:{cover:"Cover",isiA:"Isi",isiB:"Isi",kutip:"Kutipan",blokT:"Tahapan",tutup:"Penutup"},defaults:["cover","isiA","isiA","isiB","tutup"],closing:["tutup"],newIsi:()=>"isiA",
  markHint:"Apit dengan <b>**dua bintang**</b> untuk sorot oranye tebal, dengan <b>***tiga bintang***</b> untuk tebal miring hitam. Baris kosong memisah alinea."},
  assets:A,fontCss:`@font-face{font-family:KCanva;font-weight:400;src:url(${A.c4})}@font-face{font-family:KCanva;font-weight:700;src:url(${A.c7})}`,fontLoads:["700 66px Inter","700 29px KCanva","400 19px KCanva"],imgs,render,mapAll,
  ui:s=>({text:s.type==="cover"?"Judul cover":s.type==="kutip"?"Kutipan":"Teks isi",t2:s.type==="tutup"||s.type==="blokT"?"Baris penutup tebal miring":null,
    blok:s.type==="blokT"?"Satu tahap per baris, atau pisahkan dengan panah ( → ). Nomor dibuat otomatis. Tiga tahap paling rapi.":null,
    lbl:s.type==="kutip"?["Nama penutur","Komisi atau jabatan, dan fraksi"]:null,file:s.type!=="blokT"}),tcase:null});
})();

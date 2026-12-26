import { mkdirSync, writeFileSync } from 'node:fs';
import { deflateSync } from 'node:zlib';
const W=1024,H=1024,P=new Uint8Array(W*H*3);
type C=[number,number,number];
const px=(x:number,y:number,c:C,a=1)=>{x|=0;y|=0;if(x<0||y<0||x>=W||y>=H)return;const i=(y*W+x)*3;P[i]=P[i]*(1-a)+c[0]*a;P[i+1]=P[i+1]*(1-a)+c[1]*a;P[i+2]=P[i+2]*(1-a)+c[2]*a};
const rect=(x:number,y:number,w:number,h:number,c:C,a=1)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)px(i,j,c,a)};
const ell=(cx:number,cy:number,rx:number,ry:number,c:C,a=1)=>{for(let y=cy-ry;y<cy+ry;y++)for(let x=cx-rx;x<cx+rx;x++){const d=((x-cx)/rx)**2+((y-cy)/ry)**2;if(d<=1)px(x,y,c,a)}};
const ring=(cx:number,cy:number,rx:number,ry:number,t:number,c:C,a=1)=>{for(let y=cy-ry-t;y<cy+ry+t;y++)for(let x=cx-rx-t;x<cx+rx+t;x++){const d=Math.sqrt(((x-cx)/rx)**2+((y-cy)/ry)**2);if(Math.abs(d-1)<t/Math.max(rx,ry))px(x,y,c,a)}};
const line=(x1:number,y1:number,x2:number,y2:number,t:number,c:C,a=1)=>{const n=Math.max(Math.abs(x2-x1),Math.abs(y2-y1),1);for(let i=0;i<=n;i++)ell(x1+(x2-x1)*i/n,y1+(y2-y1)*i/n,t,t,c,a)};
const poly=(pts:number[][],c:C,a=1)=>{const ys=pts.map(p=>p[1]);for(let y=Math.min(...ys);y<Math.max(...ys);y++){const xs:number[]=[];for(let i=0;i<pts.length;i++){const [x1,y1]=pts[i],[x2,y2]=pts[(i+1)%pts.length];if((y1<=y&&y2>y)||(y2<=y&&y1>y))xs.push(x1+(y-y1)*(x2-x1)/(y2-y1))}xs.sort((m,n)=>m-n);for(let i=0;i+1<xs.length;i+=2)for(let x=xs[i];x<xs[i+1];x++)px(x,y,c,a)}};
const mix=(a:C,b:C,t:number):C=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
// sunset wall and floor
for(let y=0;y<H;y++){const c=y<610?mix([255,196,128],[214,116,82],y/610):mix([146,82,50],[82,43,28],(y-610)/414);rect(0,y,W,1,c)}
// window with blinds, left
rect(70,70,300,430,[255,224,150]);ell(220,300,105,105,[255,166,66]);rect(70,70,300,18,[92,52,38]);rect(70,482,300,18,[92,52,38]);rect(70,70,16,430,[92,52,38]);rect(354,70,16,430,[92,52,38]);rect(212,70,14,430,[92,52,38]);
for(let y=105;y<480;y+=42)rect(86,y,268,10,[120,66,44],0.55);
poly([[370,120],[1024,430],[1024,610],[370,500]],[255,214,130],0.20);
// sofa silhouette back
rect(430,390,500,150,[94,58,66]);rect(410,350,90,210,[84,50,60]);rect(880,350,90,210,[84,50,60]);rect(500,360,180,110,[110,68,74]);rect(700,360,180,110,[104,64,72]);
// cactus in pot, right
poly([[905,610],[985,610],[968,700],[922,700]],[160,76,48]);ell(945,500,34,105,[52,116,72]);ell(895,520,24,62,[58,128,78]);ell(995,535,22,55,[46,106,66]);
for(let i=0;i<40;i++)px(920+((i*37)%55),420+((i*53)%160),[220,240,190]);
// floor planks and rug
for(let i=0;i<9;i++)line(0,650+i*45,1024,620+i*48,2,[60,32,20],0.5);
poly([[150,700],[874,700],[980,960],[44,960]],[154,52,58]);poly([[190,725],[834,725],[915,930],[109,930]],[196,82,70]);poly([[250,755],[774,755],[830,900],[194,900]],[222,150,92]);
for(let x=220;x<820;x+=60){line(x,735,x-25,925,3,[255,205,130],0.35)}
// long shadows toward center
poly([[300,790],[520,835],[520,865],[270,845]],[40,20,18],0.38);
poly([[760,790],[540,835],[540,865],[790,850]],[40,20,18],0.38);
ell(512,855,95,20,[40,20,18],0.30);
// robot vacuum, left duelist
ell(300,790,185,72,[35,32,42]);ell(300,765,185,72,[238,240,242]);ell(300,752,165,60,[205,214,222]);ell(300,742,120,42,[245,247,248]);
ring(300,765,185,72,5,[45,45,58]);ell(300,718,58,28,[52,58,72]);ell(300,710,42,18,[96,200,220]);ell(285,708,10,6,[255,255,255]);
// angry eyes on front
ell(390,772,24,18,[255,255,255]);ell(438,772,20,16,[255,255,255]);ell(398,774,9,10,[20,20,28]);ell(444,774,8,9,[20,20,28]);
line(362,748,412,762,7,[30,30,40]);line(462,748,424,762,7,[30,30,40]);
line(405,805,450,805,6,[30,30,40]);
// cowboy hat on vacuum
ell(255,682,118,30,[122,72,38]);poly([[190,682],[215,610],[300,590],[330,682]],[150,92,48]);rect(205,655,112,20,[74,42,26]);ell(260,612,52,18,[170,108,58]);
// side brush bristles
for(let i=0;i<9;i++)line(455,820,505+((i%3)*12),845+i*7,4,[255,190,70]);
ell(180,800,28,16,[60,60,72]);ell(420,815,28,15,[60,60,72]);
// stubborn sock, right duelist: upright, chest out
poly([[700,820],[700,560],[760,500],[835,560],[835,700],[900,760],[900,820]],[246,240,228]);
ell(768,545,68,58,[246,240,228]);ell(868,785,42,38,[246,240,228]);
rect(700,600,135,34,[214,64,72]);rect(700,646,135,22,[48,110,160]);rect(700,690,135,16,[214,64,72]);
poly([[835,700],[900,760],[900,820],[835,820]],[232,222,205]);
ring(768,640,72,150,4,[120,105,92],0.35);
// sock face: narrowed eyes, flat mouth, raised heel like a boot
ell(742,560,17,13,[255,255,255]);ell(790,560,17,13,[255,255,255]);ell(736,562,7,8,[24,24,30]);ell(784,562,7,8,[24,24,30]);
line(718,538,758,550,6,[70,52,44]);line(814,538,774,550,6,[70,52,44]);
line(745,605,792,605,6,[70,52,44]);ell(768,640,26,14,[240,170,150],0.7);
// tiny cowboy hat, tilted
poly([[700,512],[735,452],[805,452],[835,512]],[122,72,38]);ell(768,515,105,24,[150,92,48]);rect(728,490,84,16,[74,42,26]);
// tumbleweed between them
for(let i=0;i<26;i++){const a=i*2.4;ring(512+Math.cos(a)*22,800+Math.sin(a)*14,42+((i*13)%28),30+((i*7)%20),2,[196,150,84],0.85)}
for(let i=0;i<18;i++)line(470+((i*29)%90),770+((i*17)%60),500+((i*41)%70),820-((i*23)%50),2,[170,124,66],0.8);
// dust motes and sweat drops
for(let i=0;i<130;i++)ell((i*173)%1024,120+((i*97)%620),2,2,[255,236,190],0.55);
ell(500,700,7,12,[150,220,255]);ell(545,675,6,10,[150,220,255]);ell(650,540,6,10,[150,220,255]);
// vignette
for(let y=0;y<H;y++)for(let x=0;x<W;x++){const d=Math.hypot(x-512,y-512)/724;if(d>0.72)px(x,y,[30,16,14],Math.min(0.42,(d-0.72)*0.9))}
// PNG encode
const crcT=new Int32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;crcT[n]=c}
const crc=(b:Buffer)=>{let c=0xffffffff;for(const v of b)c=crcT[(c^v)&255]^(c>>>8);return (c^0xffffffff)>>>0};
const chunk=(t:string,d:Buffer)=>{const l=Buffer.alloc(4);l.writeUInt32BE(d.length);const td=Buffer.concat([Buffer.from(t),d]);const cr=Buffer.alloc(4);cr.writeUInt32BE(crc(td));return Buffer.concat([l,td,cr])};
const ihdr=Buffer.alloc(13);ihdr.writeUInt32BE(W,0);ihdr.writeUInt32BE(H,4);ihdr[8]=8;ihdr[9]=2;
const raw=Buffer.alloc(H*(1+W*3));for(let y=0;y<H;y++){raw[y*(1+W*3)]=0;Buffer.from(P.buffer,y*W*3,W*3).copy(raw,y*(1+W*3)+1)}
mkdirSync('/output',{recursive:true});
writeFileSync('/output/entry.png',Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ihdr),chunk('IDAT',deflateSync(raw,{level:9})),chunk('IEND',Buffer.alloc(0))]));
console.log('wrote /output/entry.png');

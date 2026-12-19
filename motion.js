function Astra(c,create){
const g=c.getContext('2d'),{sin,cos,PI,pow,min,max}=Math,T=2*PI,clamp=a=>max(0,min(1,a)),ease=a=>1-pow(1-clamp(a),4)
let seed=35216;function rand(){seed=seed*16807%2147483647;return seed/2147483647}
const cloud=Array.from({length:900},()=>[rand(),rand(),rand(),rand()])
const scenes=[['HAIDER','S A Y E D   H A I D E R   A B B A S','CYBERSECURITY   /   PORTFOLIO'],['PHANTOM-X','P R O J E C T    /    0 1','CYBER DEFENSE   /   IN DEVELOPMENT'],['BLUE TEAM','S O C    /    D F I R','DETECT     INVESTIGATE     RESPOND']]
let labels=[],oldW
function label(i,W){
 const [name]=scenes[i],lw=Math.round(min(W*.86,1120)*(i===0?.96:1)),lh=Math.round(lw*[.268,.186,.20][i])
 let f=create(lw+60,lh+38),h=f.getContext('2d')
 h.font='200px Anton';const m=h.measureText(name),height=m.actualBoundingBoxAscent+m.actualBoundingBoxDescent
 h.translate(30,19);h.scale(lw/m.width,lh/height);h.translate(0,m.actualBoundingBoxAscent)
 let gr=h.createLinearGradient(0,-m.actualBoundingBoxAscent,0,m.actualBoundingBoxDescent)
 ;['#fff','#fffdfa','#fff','#dfd9d8','#fff'].forEach((v,j)=>gr.addColorStop(j/4,v))
 h.fillStyle=gr;h.fillText(name,0,0)
 let dots=[],pix=h.getImageData(0,0,f.width,f.height).data,step=Math.max(3,Math.round(lw/180))
 for(let y=1;y<f.height;y+=step)for(let x=1;x<f.width;x+=step)if(pix[(y*f.width+x)*4+3]>90)dots.push([x,y,rand(),rand(),step])
 return {f,lw,lh,dots}
}
function frame(time,mx=0,my=0,poster=false){
const W=c.width,H=c.height,S=min(W,H),R=min(W*.404,H*.445),i=Math.floor(time/5)%3,u=time%5,t=time*T/15,cy=H*.495
if(oldW!==W){oldW=W;labels=[]}
const {f,lw,lh,dots}=labels[i]??(labels[i]=label(i,W))
g.globalAlpha=1;g.fillStyle='#040303';g.fillRect(0,0,W,H)
g.save();g.translate(W/2,cy)
g.save();g.translate(mx*R*.12,my*R*.12)
let fog=g.createRadialGradient(0,0,0,0,0,R*1.65)
;['#060000','#100000','#2a0203','#110103','#040303'].forEach((v,j)=>fog.addColorStop(j/4,v))
g.fillStyle=fog;g.fillRect(-W,-H,W*2,H*2)
g.globalCompositeOperation='lighter'
for(const [a,b,d,e] of cloud){
 const z=(d+time/15)%1,xx=(a-.5)*W*(.6+z),yy=(b-.5)*H*(.6+z)
 g.globalAlpha=sin(z*PI)*(.18+.78*e);g.fillStyle=e>.94?'#ffb2a2':'#fe261b'
 g.fillRect(xx,yy,1+z*1.6,1+z*e*3)
}
g.globalAlpha=1
const spin=t+mx*.4
for(let j=0;j<64;j++){
 const q=j/64*T,ph=q+spin,alpha=.19+.32*pow(.5+.5*cos(3*q+2*t),4)
 g.strokeStyle=j%7===0?'#ff5030':'#fb1509';g.lineWidth=(j%7===0?1.9:1.0)*S/850
 g.globalAlpha=alpha;g.beginPath()
 for(let k=0;k<=260;k++){
 const a=k/260*T,theta=3*a+ph+sin(2*a-t)*.84,rad=R*(.94+.158*sin(theta)+.10*sin(2*a+spin)+.09*cos(5*a+ph*2)-.08*sin(a*3-t*2))
 const z=R*.31*cos(theta),scale=2.9*R/(2.9*R-z),x=rad*cos(a)*scale,y=(rad*sin(a)*(.78+.09*sin(2*t))+z*(.46+my*.43))*scale
 g.lineTo(x,y)
 }
 g.stroke()
}
for(let j=0;j<380;j++){
 let a=T*j/380+t*.25,r=R*1.25,d=j%19===0?R*.049:R*.012
 g.globalAlpha=j%19===0?.72:.23;g.strokeStyle='#ff3d27';g.lineWidth=1;g.beginPath();g.moveTo(cos(a)*r,sin(a)*r);g.lineTo(cos(a)*(r+d),sin(a)*(r+d));g.stroke()
}
g.restore()
const y0=-lh/2-38*min(1,W/800),pad=min(1,W/800),v=clamp((u-4.15)/.85),intro=clamp(u/1.25),inout=min(ease(u*2),1-v)
function mono(str,y,color,sz){
 g.font=sz+'px monospace';g.fillStyle=color;g.textAlign='center';g.textBaseline='middle';g.fillText(str,0,y,W*.88)
}
g.globalAlpha=inout
mono(scenes[i][1],y0,'#fff0e7',min(W*.028,16*max(1,W/1550)))
mono(scenes[i][2],-y0,'#ff8373',min(W*.026,14*max(1,W/1550)))
g.save();g.transform(1,0,-.075,1,0,0)
let fx=-f.width/2,fy=-f.height/2
if(i===1){
 for(let j=-3;j<=3;j++)if(j){
 g.globalAlpha=(.25-.06*Math.abs(j))*inout
 g.drawImage(f,fx,fy+j*lh*(.86+.3*sin(u*2)))
 }
}
if((i===2&&intro<1)||v>0){
 const e=v>0?v:1-intro
 g.fillStyle='#fff1e5';g.globalAlpha=min(1,4*e)*(1-pow(e,3))
 for(const [x,y,a,b,s] of dots){
 let p=pow(clamp(e*1.6-.6*b),2)
 g.fillRect(fx+x+(a-.5)*p*W,fy+y+p*H*(v>0?b-.5:-b),s*.82,s*(1+p*4))
 }
}
g.globalAlpha=(1-clamp(v*2))*(i===2?clamp((intro-.47)*2.1):1)
if(i===0&&u<1.22){
 let text=scenes[0][0]
 for(let j=0;j<text.length;j++){
 let l=lw/text.length,x=-lw/2+j*l,age=u-.12*j
 if(age<.32){
  g.save();g.globalAlpha=clamp(age*9);g.fillStyle='#ff4737';g.font=lh*1.13+'px Anton';g.fillText('0X7#1AC9'[Math.floor(max(0,age)*26+j)%8],x+l*.5,0,l*.94);g.restore()
 }else{g.drawImage(f,30+j*l,0,l,f.height,x,fy,l,f.height)}
 }
}else{
 const slice=i===1?12:18
 for(let j=0;j<slice;j++){
 let y=Math.floor(j*f.height/slice),h=Math.floor((j+1)*f.height/slice)-y
 const glitch=pow(max(0,1-Math.abs(u-3.26)*6),2)
 let dx=(i===1?(1-ease((u-j*.026)*1.35))*W*(j%2?1:-1):0)+glitch*lw*.053*sin(j*46+u*59)+v*v*W*.13*cos(j*43)
 g.drawImage(f,0,y,f.width,h,fx+dx,fy+y,f.width,h)
 }
}
g.restore();g.globalAlpha=1
if(u>1.2&&u<3.4){
 const x=(u-2.3)*lw*.56
 g.save();g.globalCompositeOperation='lighter'
 const grad=g.createLinearGradient(x-60,0,x+60,0);grad.addColorStop(0,'#ff2b1300');grad.addColorStop(.5,'#ff301220');grad.addColorStop(1,'#ff2b1300')
 g.fillStyle=grad;g.fillRect(x-60,-lh*.67,120,lh*1.34);g.restore()
}
if(poster){
 g.translate(0,-cy)
 mono('S H A    /    A S T R A',H*.097,'#fef8f3',W*.028)
 mono('0'+(i+1)+'    /    03',H*.89,'#fff',W*.025)
 g.fillStyle='#543130';g.fillRect(-W*.29,H*.92,W*.58,3);g.fillStyle='#ff3320';g.fillRect(-W*.29,H*.92,W*.58*(time%15)/15,3)
}
g.restore()
}
return frame
}
if(typeof module!=='undefined')module.exports=Astra

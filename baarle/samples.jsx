import React from 'react'
import {AbsoluteFill,Composition,Img,registerRoot,staticFile,useCurrentFrame,interpolate} from 'remotion'
const ink='#191b19', gold='#ffda22', white='#fff9e9'
const box=(x,y,w)=>({position:'absolute',left:x,top:y,width:w})
const clip=(f,a,b)=>interpolate(f,[a,b],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})
const ease=t=>1-(1-t)**3
const shadow='2px 6px 12px #100d0b60'
const Flag=({be})=><span style={{width:60,height:41,display:'inline-block',background:be?'linear-gradient(to right,#111 33%,#ffdc27 33% 66%,#e03026 66%)':'linear-gradient(#b62432 33%,white 33% 66%,#214588 66%)',border:'1px solid #ffffff50'}}/>
const rand=i=>Math.abs(Math.sin(i*751.39)*831.1)%1
function edge(w,h,brush){
const a=[]
for(let j=0;j<4;j++){
 const m=j%2?h:w,l=Math.ceil(m/4)
 for(let i=0;i<l;i++){
 const t=i/l,d=(rand(i+131*j)-.5)*(brush&&j%2?34:9)+4*Math.sin(i*.22+j)+3*Math.sin(i*.54)+12*Math.pow(Math.abs(2*t-1),9)
 const [x,y]=[[m*t,d],[w-d,m*t],[w-m*t,h-d],[d,h-m*t]][j]
 a.push(x+'px '+y+'px')
 }}
return 'polygon('+a.join(',')+')'
}
function Scrap({x,y,w,h,r=-4,children,show=1}){
return <div style={{...box(x,y,w),height:h,transform:'rotate('+r+'deg) scale('+(0.8+.2*show)+')',opacity:show,filter:'drop-shadow(5px 13px 8px #2c130b99)'}}>
<AbsoluteFill style={{background:'#fff4dc',clipPath:edge(w,h)}}/>
<AbsoluteFill style={{backgroundImage:'url('+staticFile('parchment.png')+')',backgroundSize:'130% auto',backgroundPosition:'center 25%',clipPath:edge(w,h-5),filter:'saturate(.76) brightness(1.05)'}}/>
<AbsoluteFill style={{justifyContent:'center',alignItems:'center',flexDirection:'row',gap:15,textAlign:'center',font:'bold 41px/1 "Liberation Serif"'}}>{children}</AbsoluteFill>
</div>}
function Head({n,f}){
 const [a,b,w,v]=[['ОДНА ДВЕРЬ.','ДВЕ СТРАНЫ.',656,708],['ГРАНИЦА ВНУТРИ','ГРАНИЦЫ',855,613],['БРАБАНТ','XII ВЕК',610,458]][n]
 return <svg style={{...box(0,27,1080),transform:'rotate(-2.2deg)'}} height={340}>
 <g transform="skewX(-7)" fill="#100b05" style={{font:'700 123px Oswald',stroke:'#100b05',strokeWidth:3}} textAnchor="middle">
 <text x="554" y="115" textLength={w} lengthAdjust="spacingAndGlyphs">{a}</text>
 <foreignObject x={568-v/2-60} y="137" width={v+120} height={156}><div style={{width:(v+120)*ease(clip(f,0,14)),height:148,background:'#ffda00',clipPath:edge(v+120,148,true)}}/></foreignObject>
 <text x="568" y="257" textLength={v} lengthAdjust="spacingAndGlyphs">{b}</text></g></svg>
}
function Arrow({d,end,f}){
return <g opacity={clip(f,10,16)}>{['#fff2dc','#120d07'].map((c,i)=><g key={i} stroke={c} strokeWidth={i?6:15} strokeLinejoin="round" strokeLinecap="round"><path d={d} fill="none"/><path d={end} fill={c}/></g>)}</g>}
const svgStyle=box(0,0,1080)
function Map({f}){
return <>
<AbsoluteFill style={{transform:'scale('+(1.13-.13*ease(f/80))+')'}}>
<Img src={staticFile('ink.svg')} style={{...box(480-858*1.8,1090-1112*1.8,1440*1.8),mixBlendMode:'multiply',maskImage:'linear-gradient(transparent 29%,black 32%,black 56%,transparent 62%)'}}/>
<svg style={svgStyle} height={1920}>
{[0,1].map(i=><ellipse key={i} cx={477+i*6} cy={1090} rx={135+i*10} ry={170-i*7} transform={'rotate('+(28+i*8)+' 480 1090)'} fill="none" stroke="#181008" strokeWidth={4-i} pathLength={1} strokeDasharray={1} strokeDashoffset={1-clip(f,14+i*6,39+i*6)}/>)}
<Arrow f={f} d="M170 567Q251 591 244 696" end="M244 696l-14-26 26 3Z"/>
<Arrow f={f} d="M604 762Q603 819 536 869" end="M536 869l11-29 16 19Z"/>
<Arrow f={f+(-11)} d="M730 1023Q580 1017 496 1097" end="M496 1097l12-28 15 17Z"/>
</svg>
<Scrap x={38} y={481} w={384} h={97} r={-7}>НИДЕРЛАНДЫ</Scrap>
<Scrap x={440} y={669} w={272} h={104} r={-6} show={ease(clip(f,4,14))}>БЕЛЬГИЯ</Scrap>
<Scrap x={649} y={893} w={369} h={143} show={ease(clip(f,13,22))}>СНОВА<br/>НИДЕРЛАНДЫ</Scrap>
</AbsoluteFill>
<div style={{...box(0,343,1080),textAlign:'center',font:'bold 41px monospace',letterSpacing:6,textDecoration:'underline',textUnderlineOffset:12}}>БАРЛЕ • СХЕМА</div>
<svg style={box(845,351,185)} viewBox="-100 -100 200 200"><circle r={58} fill="none" stroke="black" strokeWidth={2}/>{Array.from({length:8},(_,i)=><g key={i} transform={'rotate('+45*i+') scale('+(i%2?.63:1)+')'}><path d="M0 -72L11 0H-11Z" fill="#fff1d2" stroke="black" strokeWidth={2}/><path d="M0 -72V0H-11Z"/></g>)}<text textAnchor="middle" y={-77} fontSize={27} fontWeight="bold">N</text></svg>
</>}
function Scene(){
const k=useCurrentFrame(),n=Math.floor(k/90),f=k%90
return <AbsoluteFill style={{color:'#110d08',background:'#f9e3be'}}>
<style>{'@font-face{font-family:Oswald;src:url('+staticFile('Oswald.ttf')+');font-weight:100 900}'}</style>
<AbsoluteFill style={{transform:'scale('+(1+f*.00047)+')'}}>
<Img src={staticFile(['house.png','parchment.png','history.png'][n])} style={{width:1080,height:1920}}/>
{n===0&&<><div style={{...box(521,334,38),height:1600*ease(clip(f,0,24)),background:'#ffdc00',clipPath:edge(38,1610),opacity:.86}}/><svg style={svgStyle} height={1920}><path d="M540 335V1940" stroke="#191100" strokeDasharray="21 14" strokeWidth={4}/></svg></>}
{n===2&&<svg style={svgStyle} height={1920}><path d="M517 890 Q700 824 1020 786 L1078 823Q740 848 554 936Z M670 1050L1080 948V1010L783 1093Z" fill="#ffda00" opacity={.88*clip(f,10,26)} style={{mixBlendMode:'multiply'}}/></svg>}
</AbsoluteFill>
{n===1&&<Map f={f}/>}
{!n&&<>
<svg style={svgStyle} height={1920}><Arrow f={f} d="M292 952 Q302 1033 418 1070" end="M418 1070l-30 2 8-21Z"/><Arrow f={f} d="M783 955 Q764 1039 656 1070" end="M656 1070l24-20 8 21Z"/></svg>
<Scrap x={50} y={885} w={322} h={100} show={ease(clip(f,4,15))}><Flag be/>БЕЛЬГИЯ</Scrap>
<Scrap x={681} y={893} w={375} h={100} r={3} show={ease(clip(f,6,16))}><Flag/><span style={{fontSize:34}}>НИДЕРЛАНДЫ</span></Scrap></>}
<Head n={n} f={f}/>
<Scrap x={105} y={1440} w={834} h={244} r={-5} show={ease(clip(f,1,13))}><span style={{font:'bold italic 87px/.96 "Liberation Serif"'}}>{[<>В какой стране<br/>ты живёшь?</>,<>Видишь островок<br/>внутри?</>,<>Всё началось<br/>с раздела земель.</>][n]}</span></Scrap>
<Img src={staticFile('paper.jpg')} style={{...svgStyle,height:1920,mixBlendMode:'overlay',opacity:.68}}/>
</AbsoluteFill>}
registerRoot(()=> <Composition id="Baarle" component={Scene} width={1080} height={1920} fps={30} durationInFrames={270}/>)

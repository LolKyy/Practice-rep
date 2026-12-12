import React from 'react'
import {AbsoluteFill,Composition,Img,registerRoot,staticFile,useCurrentFrame,interpolate} from 'remotion'
const ink='#191b19', gold='#ffda22', white='#fff9e9'
const box=(x,y,w)=>({position:'absolute',left:x,top:y,width:w})
const clip=(f,a,b)=>interpolate(f,[a,b],[0,1],{extrapolateLeft:'clamp',extrapolateRight:'clamp'})
const ease=t=>1-(1-t)**3
const shadow='2px 6px 12px #100d0b60'
const Flag=({be})=><span style={{width:60,height:41,display:'inline-block',background:be?'linear-gradient(to right,#111 33%,#ffdc27 33% 66%,#e03026 66%)':'linear-gradient(#b62432 33%,white 33% 66%,#214588 66%)',border:'1px solid #ffffff50'}}/>
const Label=({x,y,be,rot=0,f})=><div style={{...box(x,y),transform:'rotate('+rot+'deg) scale('+ease(clip(f,6,19))+')',fontSize:35,letterSpacing:1,background:ink,color:white,boxShadow:shadow,padding:'15px 20px',display:'flex',gap:15,alignItems:'center',fontWeight:750}}><Flag be={be}/>{be?'БЕЛЬГИЯ':'НИДЕРЛАНДЫ'}</div>
const Caption=({rows,f})=><div style={{...box(38,1325,940),textAlign:'center',font:'700 78px/1.18 Oswald',letterSpacing:-1,filter:'drop-shadow(3px 7px 7px #130e0866)'}}>{rows.map((r,i)=>{
const v=ease(clip(f,1+i*4,11+i*4))
return <div key={i} style={{opacity:v,transform:'translateY('+35*(1-v)+'px) rotate(-1.5deg)'}}><span style={{display:'inline-block',padding:'2px 24px 15px',background:i?gold:ink,color:i?ink:white}}>{r}</span></div>})}</div>
function Scene(){
const frame=useCurrentFrame(),n=Math.floor(frame/90),f=frame%90,t=f/90
const map=n===1
return <AbsoluteFill style={{background:ink,fontFamily:'Rubik'}}>
<style>{['Oswald','Rubik'].map(font=>'@font-face{font-family:'+font+';src:url('+staticFile(font+'.ttf')+');font-weight:100 900}').join('')}</style>
<AbsoluteFill style={{transform:'scale('+(map?1.12-.12*ease(t):1+.07*t)+')'}}>
<Img src={staticFile(['door.png','town.svg','history.png'][n])} style={map?box(-180,-180,1440):{width:1080,height:1920,objectFit:'cover'}}/>
{n===0&&<svg style={box(0,0,1080)} height="1920">
<path d="M540 0V1530L500 1920" stroke="#181411" strokeWidth="19" opacity=".58"/>
<path d="M540 0V1530L500 1920" stroke={gold} strokeWidth="12" strokeDasharray="49 16" strokeDashoffset={-f*1.6} fill="none"/>
</svg>}
{map&&<svg style={box(0,0,1080)} height="1920">{Array.from({length:16},(_,i)=><path key={i} stroke="#12201a" opacity=".22" fill="none" d={'M0 '+i*154+'h1080 M'+i*154+' 0v1920'}/>)}
<path d="M678 932 Q774 848 798 654M410 1020 Q290 1030 230 1170" fill="none" stroke={ink} strokeWidth="5"/>
{[[678,932],[410,1020]].map(([x,y])=><circle key={x} cx={x} cy={y} r={13} stroke="white" strokeWidth={5} fill={ink}/>)}
</svg>}
{n===2&&<svg style={box(0,0,1080)} height="1920"><g fill={gold} opacity=".82" style={{mixBlendMode:'multiply'}}><path d="M517 890 Q700 824 1020 786 L1078 823Q740 848 554 936Z"/><path d="M670 1050L1080 948V1010L783 1093Z"/></g></svg>}
</AbsoluteFill>
<AbsoluteFill style={{background:'radial-gradient(ellipse at 50% 45%, transparent 42%,#28160544 108%)'}}/>
{n===0&&<><Label x={146} y={690} be rot={-3} f={f}/><Label x={599} y={687} rot={2} f={f}/></>}
{map&&<>
<div style={{...box(0,0,1080),height:570,background:'linear-gradient(#eee5cc 10%,#eee5ccea 47%,transparent)'}}/>
<div style={{...box(76,166),fontSize:34,fontWeight:700,letterSpacing:7}}>БЕЛЬГИЯ  /  НИДЕРЛАНДЫ</div>
<div style={{...box(65,201),font:'700 164px/1.25 Oswald',color:ink}}>БАРЛЕ</div>
<svg style={box(782,239,180)} height={180}><circle cx={90} cy={90} r={71} fill="none" stroke={ink} strokeWidth={2}/><path d="M90 14L110 113L90 99L70 113Z" fill={ink}/><text x={90} y={148} textAnchor="middle" fontSize={34}>С</text></svg>
<Label x={578} y={585} f={f}/><Label x={98} y={1157} be f={f}/>
<div style={{...box(85,1630,154),fontSize:26,fontWeight:650,borderBottom:'7px solid',paddingBottom:5}}>200 м</div></>}
{n===2&&<div style={{...box(69,175),transform:'rotate(-3deg)',color:ink}}>
<div style={{fontWeight:700,letterSpacing:8,fontSize:38}}>БРАБАНТ</div>
<div style={{font:'700 170px/1.18 Oswald',position:'relative'}}><span style={{...box(-10,120,565*ease(clip(f,5,24))),height:74,background:gold,zIndex:-1,clipPath:'polygon(0 10%,100% 0,98% 90%,2% 100%)'}}/>XII ВЕК</div></div>}
<Caption rows={n===0?(f<44?['В какой стране','ты живёшь,']:['если государственная','граница делит…']):map?['Внутри анклава —','снова Нидерланды.']:['Всё началось','с раздела земель.']} f={n===0&&f>=44?f-44:f}/>
<Img src={staticFile('paper.jpg')} style={{...box(0,0,1080),height:1920,mixBlendMode:'overlay',opacity:map?.82:.48}}/>
</AbsoluteFill>}
registerRoot(()=> <Composition id="Baarle" component={Scene} width={1080} height={1920} fps={30} durationInFrames={270}/>)

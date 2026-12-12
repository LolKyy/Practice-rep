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
 const [a,b]=story[n],w=Math.min(856,a.length*58+38),v=Math.min(835,b.length*63+54)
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
import story from './story.json'
import geo from './geo.json'
import {Audio} from 'remotion'
const Full=({children,style})=><svg width={1080} height={1920} style={{...svgStyle,...style}}>{children}</svg>
const Art=({i,f,zoom=1,children,alt=false})=><div style={{...box(0,365,1080),height:1130,transform:'rotate('+(alt?1.5-f*.028:0)+'deg) translateY('+(alt?18-f*.44:0)+'px)',filter:'drop-shadow(0 13px 10px #33170066)'}}><div style={{...box(0,0,1080),height:1130,clipPath:edge(1080,1130),overflow:'hidden'}}><Img src={staticFile(alt?'more.png':'art.png')} style={{...box(i%2?-1150:-20,i>=2?-1165:-13,2280),transformOrigin:(i%2?75:25)+'% '+(i>=2?75:25)+'%',transform:'scale('+(zoom+f*.001)+')'}}/>{children}</div></div>
function Region({n,f}){
const s=(n===2?0.83:n===15?1:1.55)+.18*f/90
return <><Full><g transform={'translate(540 920) scale('+s+') translate(-540 -950)'}>
{Object.entries(geo).slice(0,6).map(([id,path])=><path key={id} d={path} fill={id==='NLD'?'#d9b670':id==='BEL'?'#ffda00':'#9e7148'} fillOpacity={id==='BEL'?clip(f,0,25):.24} stroke="#3b2411" strokeWidth="2"/>)}
{[['НИДЕРЛАНДЫ',624,728],['БЕЛЬГИЯ',463,1110]].map(([l,x,y])=><text key={l} x={x} y={y} textAnchor="middle" fontFamily="Oswald" fontWeight={700} fontSize={39}>{l}</text>)}</g>
<circle cx="540" cy="920" r={22+f%40} fill="none" stroke="#a42a14" strokeWidth={6} opacity={1-f%40/40}/><circle cx={540} cy={920} r={13} fill="#b62309" stroke="white" strokeWidth={4}/></Full>
<Scrap x={593} y={821} w={226} h={97} show={ease(clip(f,9,21))}>БАРЛЕ</Scrap></>}
function Town({n,f}){
const z=({4:.74,5:1.03,6:1.44,8:.55,19:.84,21:2.6}[n]||1.1)+f*.0017
return <><AbsoluteFill style={{transform:'translate(540px,940px) scale('+z+') translate(-'+(n===21?625:540)+'px,-'+(n===8?850:935)+'px)',transformOrigin:'0 0'}}>
<Img style={{...box(-180,-180,1440),mixBlendMode:'multiply'}} src={staticFile('ink.svg')}/>
<Full>{(n===8?geo.holes:geo.isles).map((d,i)=><path key={i} d={d} pathLength={1} strokeDasharray={1} strokeDashoffset={1-ease(clip(f,i%7*4,55+i%7*4))} strokeWidth={(n===8?8:4)/z} stroke={n===8?'#a12916':'#291908'} fill={n===8?'#fdf7df':'none'}/>)}</Full></AbsoluteFill>
{n===8?<Scrap x={352} y={386} w={378} h={130}>6 + 1 = 7</Scrap>:n===6?<Scrap x={305} y={847} w={448} h={146} show={ease(clip(f,8,19))}><b style={{fontSize:76}}>АНКЛАВ</b></Scrap>:n===4||n===5?<><Scrap x={82} y={467} w={388} h={104}><Flag/>Нидерланды</Scrap><Scrap x={360} y={994} w={290} h={106} show={ease(clip(f,10,23))}><Flag be/>Бельгия</Scrap></>:null}</>}
function House({n,f}){
return <><AbsoluteFill style={{transform:'scale('+((n===1||n===27?1.64:1)+f*.0015)+')',transformOrigin:'50% 58%'}}>
<Img src={staticFile('house.png')} style={{width:1080,height:1920}}/>
<div style={{...box(523,334,34),height:1600*ease(clip(f,0,24)),background:'#ffda00',clipPath:edge(34,1610),opacity:.86}}/><Full><path d="M540 335V1940" stroke="#191100" strokeDasharray="21 14" strokeWidth={4}/></Full></AbsoluteFill>
{(n===0||n===29)&&<>
<Full><Arrow f={f} d="M292 952 Q302 1033 418 1070" end="M418 1070l-30 2 8-21Z"/><Arrow f={f} d="M783 955 Q764 1039 656 1070" end="M656 1070l24-20 8 21Z"/></Full>
<Scrap x={39} y={885} w={329} h={100} show={ease(clip(f,4,15))}><Flag be/>{n?'АДРЕС 1':'БЕЛЬГИЯ'}</Scrap>
<Scrap x={665} y={893} w={375} h={100} r={3} show={ease(clip(f,6,16))}><Flag/><span style={{fontSize:34}}>{n?'АДРЕС 2':'НИДЕРЛАНДЫ'}</span></Scrap></>}
</>}
function Scene(){
const k=useCurrentFrame(),n=Math.floor(k/90),f=k%90,rows=story[n][2].split('|'),long=Math.max(...rows.map(s=>s.length))
 
return <AbsoluteFill style={{color:'#110d08',background:'#f9e3be'}}>
<Audio src={staticFile("score.wav")}/>
<style>{'@font-face{font-family:Oswald;src:url('+staticFile('Oswald.ttf')+');font-weight:100 900}'}</style>
<Img src={staticFile('parchment.png')} style={{width:1080,height:1920}}/>
{[0,1,27,29].includes(n)?<House n={n} f={f}/>:n===7?<Map f={f}/>: [2,15,16].includes(n)?<Region n={n} f={f}/>: [4,5,6,8,19,21].includes(n)?<Town n={n} f={f}/>:n===3?<Art i={0} f={f}/>:<More n={n} f={f}/>}
<div style={{...box(0,0,1080),height:447,background:'linear-gradient(#f4dfbb 15%,#f4dfbbc9 62%,transparent)',opacity:[0,3,7,10,29].includes(n)?0:1}}/>
{(n===15||n===16)&&<div style={{...box(0,365,1080),font:'bold 31px monospace',textAlign:'center'}}>СОВРЕМЕННЫЕ ГРАНИЦЫ</div>}<Head n={n} f={f}/>
<Scrap x={65} y={1392} w={910} h={264} r={-4} show={ease(clip(f,-3,9))}><span style={{font:'bold italic '+Math.min(rows.length>2?66:87,Math.floor(1510/long))+'px/1.04 "Liberation Serif"',whiteSpace:'pre'}}>{rows.join('\n')}</span></Scrap>
<Img src={staticFile('paper.jpg')} style={{...svgStyle,height:1920,mixBlendMode:'overlay',opacity:.57}}/>
{f>82&&n<29&&<div style={{...box(1080-(f-82)*159,-80,1250),height:2100,transform:'rotate(5deg)',background:'url('+staticFile('parchment.png')+') center/cover',clipPath:edge(1250,2100)}}/>}
</AbsoluteFill>}

registerRoot(()=> <Composition id="Baarle" component={Scene} width={1080} height={1920} fps={30} durationInFrames={2700}/>)
function More({n,f}){
const t=f/90,a=ease(clip(f,5,32))
if(n===10)return <AbsoluteFill style={{transform:'scale('+(1+.09*t)+')'}}><Img src={staticFile('history.png')} style={{width:1080,height:1920}}/><Full><path d="M517 890 Q700 824 1020 786 L1078 823Q740 848 554 936Z M670 1050L1080 948V1010L783 1093Z" fill="#ffda00" opacity={.88*a} style={{mixBlendMode:'multiply'}}/></Full></AbsoluteFill>
if(n===9)return <><Art i={2} alt f={90-f}/><div style={{...box(0,725,1080),textAlign:'center',color:'white',textShadow:'2px 6px 12px #2c1203',font:'700 204px Oswald',transform:'rotate(-5deg)'}}>{Math.round(2026-828*ease(clip(f,0,51)))} г.</div></>
if([11,14,17,18].includes(n))return <>
<Art i={n===11?1:n===14?2:3} f={f} alt={n>=17} zoom={n===18?1.38:1}/>
{n===11?<Scrap x={80} y={1050} w={480} h={120} show={a}>СЕНЬОР БРЕДЫ</Scrap>:n===14?<Full><path d="M110 1280L740 620L978 1280Z" fill="#ffdb0033" stroke="#ffda00" strokeWidth={7} pathLength={1} strokeDasharray={1} strokeDashoffset={1-clip(f,0,65)}/></Full>:n===17?<Scrap x={181} y={1060} w={728} h={146} show={a}>ОПИСЬ УЧАСТКОВ</Scrap>:<>{[true,false,true,false].map((be,i)=><Scrap key={i} x={206+i*12} y={491+i*208} w={620} h={142} show={ease(clip(f,3+i*11,15+i*11))}><Flag be={be}/>{be?'БЕЛЬГИЯ':'НИДЕРЛАНДЫ'}</Scrap>)}</>}</>
if([12,13].includes(n))return <><Art i={2} alt f={n===12?f:90-f} zoom={n===12?1:1.28}/>
<Full style={{mixBlendMode:'multiply'}}><g transform={'translate(540 920) rotate(-17) skewX(26) scale(1 .72)'}>{Array.from({length:24},(_,j)=>{
const i=j%6,y=Math.floor(j/6),duke=(i*3+y*7)%5<2
return <rect key={j} x={i*138-414} y={y*180-360} width={136} height={176} stroke="#2a1807" strokeWidth={4} fill={duke?'#ffda00':'#59c0ca'} opacity={duke||n===13?.96*clip(f,j*1.6,j*1.6+10):0}/>
})}</g></Full>
<Scrap x={94} y={515} w={340} h={105} show={a}><span style={{color:'#e4af00'}}>■</span> ГЕРЦОГ</Scrap>{n===13&&<Scrap x={534} y={1215} w={434} h={105} show={ease(clip(f,23,36))}><span style={{color:'#359098'}}>■</span> СЕНЬОР</Scrap>}</>
if(n===20)return <><Art i={0} f={f} alt/><Full><path d="M535 414L535 1360" fill="none" stroke="#ffde00" strokeWidth={12} strokeDasharray="32 52" strokeDashoffset={-f*2}/></Full><Scrap x={185} y={648} w={130} h={96}>B</Scrap><Scrap x={756} y={1042} w={133} h={94}>NL</Scrap></>
if(n===22)return <><Art i={1} alt f={f}/><Full><path d="M515 400L546 1440" stroke="#130b06" strokeWidth={24}/><path d="M515 400L546 1440" stroke="#ffda00" strokeWidth={18} pathLength={1} strokeDasharray={1} strokeDashoffset={1-a}/></Full><Scrap x={369} y={801} w={318} h={152} show={ease(clip(f,21,34))}><span style={{fontSize:102}}>?</span></Scrap></>
const x=n===24?745:n===25?309:538,be=n===24
return <><Art i={3} f={f} zoom={n===26?1.12:1}/>
{n!==26&&<Full><path d={'M'+x+' 380v1050'} stroke="#ffda00" strokeWidth={23} opacity={.94} pathLength={1} strokeDasharray={1} strokeDashoffset={1-ease(clip(f,0,20))}/><path d={'M'+x+' 380v1050'} stroke="black" strokeWidth={4} strokeDasharray="26 16" strokeDashoffset={-f}/></Full>}
{n===23?<Full><ellipse cx={536} cy={967} rx={171} ry={357} stroke="#fdd500" fill="none" strokeWidth={11} pathLength={1} strokeDasharray={1} strokeDashoffset={1-ease(clip(f,0,48))}/></Full>:n===26?<>{[true,false].map((b,j)=><div key={j} style={{...box(125+j*432,802,370),background:b?'#f1eded':'#153973',color:b?'black':'white',border:'9px double '+(b?'black':'white'),borderRadius:18,boxShadow:shadow,transform:'rotate('+(b?-6:6)+'deg) scale('+ease(clip(f,j*13,18+j*13))+')',font:'700 94px Oswald',textAlign:'center'}}><Flag be={b}/> {b?'B':'NL'}</div>)}</>:n===28?<Scrap x={241} y={530} w={583} h={142} show={a}><b style={{fontSize:70}}>LOVEREN</b></Scrap>:<Scrap x={be?111:529} y={756} w={441} h={146} show={a}><Flag be={be}/>{be?'БЕЛЬГИЯ':'НИДЕРЛАНДЫ'}</Scrap>}</>
}

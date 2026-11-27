'use client';
import Link from 'next/link';
import {useEffect,useRef,useState} from 'react';
import type {PointerEvent} from 'react';
import {Brand} from '@/components/crefans/Brand';
import {saveAiPhotoHandoff} from '@/lib/crefans/ai-photo-handoff';
import s from './studio.module.css';

type Point=[number,number];
const tools={
 blush:{name:'블러셔',guide:'양쪽 볼을 가볍게 쓸어 혈색을 더해 보세요.',radius:0.075,
  colors:[['로즈 핑크','#dc6586'],['살구 코랄','#ed906b'],['베리 모브','#ad6186']],spots:[[.4,.48],[.64,.48]]},
 light:{name:'하이라이터',guide:'광대 위와 콧등에 빛을 살짝 얹어 보세요.',radius:0.036,
  colors:[['샴페인','#ffe8ba'],['펄 핑크','#ffe0ed'],['아이시 펄','#f1ebff']],spots:[[.4,.445],[.64,.445],[.519,.45]]}
} as const;
type Tool=keyof typeof tools;
type Stroke={tool:Tool;color:number;points:Point[];dabs?:boolean};
const side=768;
function paint(ctx:CanvasRenderingContext2D,stroke:Stroke){
 const tool=tools[stroke.tool],radius=tool.radius*side;
 const stamp=(x:number,y:number)=>{
  const color=tool.colors[stroke.color][1],gradient=ctx.createRadialGradient(x,y,0,x,y,radius);
  gradient.addColorStop(0,color+'69');gradient.addColorStop(.45,color+'40');gradient.addColorStop(1,color+'00');
  ctx.fillStyle=gradient;ctx.fillRect(x-radius,y-radius,radius*2,radius*2);
 };
 let [x,y]=stroke.points[0].map(v=>v*side);stamp(x,y);
 for(const pt of stroke.points.slice(1)){
  if(stroke.dabs){stamp(pt[0]*side,pt[1]*side);continue;}
  const dx=pt[0]*side-x,dy=pt[1]*side-y,length=Math.hypot(dx,dy);
  if(length<radius*.3)continue;
  const steps=Math.ceil(length/(radius*.45));
  for(let n=1;n<=steps;n++)stamp(x+dx*n/steps,y+dy*n/steps);
  x+=dx;y+=dy;
 }
}
export default function MakeupStudio(){
 const [tool,setTool]=useState<Tool>('blush'),[palette,setPalette]=useState({blush:0,light:0});
 const [strokes,setStrokes]=useState<Stroke[]>([]),[original,setOriginal]=useState(false);
 const canvas=useRef<HTMLCanvasElement>(null),active=useRef<{id:number;stroke:Stroke}|null>(null);
 const current=tools[tool],color=palette[tool];
 function redraw(history:Stroke[],draft?:Stroke){
  const ctx=canvas.current?.getContext('2d');if(!ctx)return;
  ctx.clearRect(0,0,side,side);for(const stroke of history)paint(ctx,stroke);if(draft)paint(ctx,draft);
 }
 useEffect(()=>{redraw(strokes);},[strokes]);
 function point(e:PointerEvent<HTMLCanvasElement>):Point{
  const r=e.currentTarget.getBoundingClientRect();return [(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height];
 }
 function begin(e:PointerEvent<HTMLCanvasElement>){
  if(active.current||e.button!==0||original)return;
  e.currentTarget.setPointerCapture(e.pointerId);
  const stroke={tool,color,points:[point(e)]};active.current={id:e.pointerId,stroke};redraw(strokes,stroke);
 }
 function move(e:PointerEvent<HTMLCanvasElement>){
  if(active.current?.id!==e.pointerId)return;
  active.current.stroke.points.push(point(e));redraw(strokes,active.current.stroke);
 }
 function finish(e:PointerEvent<HTMLCanvasElement>){
  if(active.current?.id!==e.pointerId)return;
  const {stroke}=active.current;active.current=null;
  if(e.type==='pointercancel'){redraw(strokes);return;}
  setStrokes(prev=>[...prev,stroke]);
 }
 function handoff(){
  const choices=new Map<Tool,number>();for(const stroke of strokes)choices.set(stroke.tool,stroke.color);
  if(!choices.size)choices.set(tool,color);
  saveAiPhotoHandoff(Array.from(choices).map(([key,index])=>({kind:'makeup',prompt:key==='blush'
   ?tools.blush.colors[index][0]+' 블러셔를 양쪽 볼에 부드럽게 펴 발라줘.'
   :tools.light.colors[index][0]+' 하이라이터로 광대와 콧등에 은은한 빛을 더해줘.'})));
 }
 return <main className={s.page}><header><Brand href="/service/feed"/></header>
  <section className={s.studio}><div className={s.intro}><h1>메이크업 스튜디오</h1><p>손끝으로 색을 입히고, 마음에 드는 색은 AI로 내 사진에도 적용해 보세요.</p></div>
   <div className={s.board}><div className={s.portrait}>
    <img src="/brand/ai-photo/presets/skin-female-original-v1.webp" alt="메이크업을 연습할 가상 모델의 정면 얼굴" draggable={false}/>
    <canvas width={side} height={side} ref={canvas} aria-label="얼굴에 메이크업 칠하기" style={{opacity:original?0:1}} onPointerDown={begin} onPointerMove={move} onPointerUp={finish} onPointerCancel={finish}/>
    <button className={s.compare} disabled={!strokes.length} aria-pressed={original} onClick={()=>setOriginal(v=>!v)}>{original?'메이크업 보기':'원본 보기'}</button>
   </div><div className={s.controls}>
    <div className={s.tools} aria-label="메이크업 도구">{(Object.keys(tools) as Tool[]).map(key=><button key={key} aria-pressed={tool===key} onClick={()=>setTool(key)}>{tools[key].name}</button>)}</div>
    <p className={s.guide}>{current.guide}</p>
    <div className={s.colorLabel}><strong>컬러</strong><span>{current.colors[color][0]}</span></div>
    <div className={s.palette}>{current.colors.map(([name,hex],i)=><button key={name} aria-label={name} aria-pressed={i===color} style={{background:hex}} onClick={()=>setPalette(prev=>({...prev,[tool]:i}))}/>)}</div>
    <div className={s.actions}><button onClick={()=>{setOriginal(false);setStrokes(prev=>[...prev,{tool,color,dabs:true,points:current.spots.map(([x,y]):Point=>[x,y])}]);}}>추천 위치에 칠하기</button>
    <button disabled={!strokes.length} onClick={()=>{setOriginal(false);setStrokes(prev=>prev.slice(0,-1));}}>한 번 지우기</button></div>
    <Link className={s.cta} href="/service/try" onClick={handoff}>이 색으로 AI 메이크업 하기 <span aria-hidden="true">→</span></Link>
   </div></div>
  </section></main>;
}

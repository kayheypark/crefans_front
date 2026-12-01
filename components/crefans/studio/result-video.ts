export const motions=[
 {id:'wave',name:'손 흔들기',category:'인물 동작',image:'/brand/video-presets/wave.webp'},
 {id:'nod',name:'고개 끄덕이기',category:'인물 동작',image:'/brand/ai-photo/pose-mascot/pose-05-v1.webp'},
 {id:'look-back',name:'어깨 너머 보기',category:'인물 동작',image:'/brand/ai-photo/pose-mascot/pose-02-v1.webp'},
 {id:'wink',name:'윙크하기',category:'인물 동작',image:'/brand/ai-photo/expression-mascot/expression-07-v1.webp'},
 {id:'finger-heart',name:'손가락 하트',category:'인물 동작',image:'/brand/ai-photo/pose-mascot/pose-11-v1.webp'},
 {id:'peace',name:'브이 포즈',category:'인물 동작',image:'/brand/ai-photo/pose-mascot/pose-06-v1.webp'},
 {id:'bow',name:'가볍게 목례',category:'인물 동작',image:'/brand/ai-photo/pose-mascot/pose-03-v1.webp'},
 {id:'clap',name:'박수치기',category:'인물 동작',image:'/brand/video-presets/clap.webp'},
 {id:'turn',name:'한 바퀴 턴',category:'인물 동작',image:'/brand/ai-photo/pose-mascot/pose-19-v1.webp'},
 {id:'selfie-front',name:'셀카(전면카메라)',category:'카메라',image:'/brand/ai-photo/shoot-concept/shoot-01-v1.webp'},
 {id:'selfie-rear',name:'셀카(후면카메라)',category:'카메라',image:'/brand/ai-photo/shoot-concept/shoot-02-v1.webp'},
 {id:'photographer',name:'남이찍어줌',category:'카메라',image:'/brand/ai-photo/shoot-concept/shoot-03-v1.webp'},
 {id:'original',name:'원본 유지',category:'카메라',image:null},
 {id:'fixed',name:'고정 카메라',category:'카메라',image:'/brand/video-presets/fixed-tripod-v1.webp'},
 {id:'zoom',name:'클로즈업',category:'카메라',image:'/brand/video-presets/zoom.webp'},
 {id:'pull',name:'줌 아웃',category:'카메라',image:'/brand/video-presets/pull.webp'},
 {id:'slide',name:'가로 슬라이드',category:'카메라',image:'/brand/video-presets/slide.webp'},
 {id:'tilt-up',name:'얼굴로 틸트업',category:'카메라',image:'/brand/ai-photo/camera-mascot/camera-04-v1.webp'},
 {id:'tilt-down',name:'의상으로 틸트다운',category:'카메라',image:'/brand/ai-photo/camera-mascot/camera-05-v1.webp'},
 {id:'detail',name:'디테일 확대',category:'카메라',image:'/brand/ai-photo/camera-mascot/camera-09-v1.webp'},
 {id:'diagonal',name:'대각선 접근',category:'카메라',image:'/brand/ai-photo/camera-mascot/camera-03-v1.webp'},
 {id:'low',name:'로우앵글',category:'카메라',image:'/brand/ai-photo/camera-mascot/camera-02-v1.webp'},
 {id:'orbit',name:'반원 오빗',category:'카메라',image:'/brand/ai-photo/camera-mascot/camera-07-v1.webp'},
] as const;
export type Motion=typeof motions[number]['id'];
export type ActionPreset=Extract<typeof motions[number],{category:'인물 동작'}>['id'];
export type CameraPreset=Extract<typeof motions[number],{category:'카메라'}>['id'];
type LocalCamera='zoom'|'slide'|'pull';
export function isLocalCamera(camera:CameraPreset|undefined):camera is LocalCamera{
 return camera==='zoom'||camera==='slide'||camera==='pull';
}
export const qualities=[
 {label:'빠르게',size:480,units:5},{label:'표준',size:720,units:10},{label:'고화질',size:1080,units:20}
] as const;

// Development prototype: render camera movement locally. No provider request or credit charge.
export async function renderClip(src:string,motion:LocalCamera,size:number,seconds:number,signal:AbortSignal,onProgress:(n:number)=>void,watermark:boolean){
 if(typeof MediaRecorder==='undefined'||!HTMLCanvasElement.prototype.captureStream)throw Error('이 브라우저는 영상 저장을 지원하지 않아요. 최신 Safari 또는 Chrome에서 열어 주세요.');
 const mime=['video/mp4','video/webm;codecs=vp9','video/webm'].find(type=>MediaRecorder.isTypeSupported(type));
 if(!mime)throw Error('이 브라우저에서 저장할 수 있는 영상 형식이 없어요.');
 const img=new Image();img.crossOrigin='anonymous';img.src=src;await img.decode();signal.throwIfAborted();
 const frame=document.createElement('canvas');
 // Preserve aspect ratio while bounding long, panoramic source dimensions.
 const scale=Math.min(size/Math.min(img.naturalWidth,img.naturalHeight),1920/Math.max(img.naturalWidth,img.naturalHeight));
 frame.width=Math.max(2,2*Math.round(img.naturalWidth*scale/2));frame.height=Math.max(2,2*Math.round(img.naturalHeight*scale/2));
 const ctx=frame.getContext('2d');if(!ctx)throw Error('영상 프레임을 준비하지 못했어요.');
 function draw(t:number){
  const ease=t*t*(3-2*t),zoom=motion==='slide'?1.12:motion==='zoom'?1+.15*ease:1.15-.15*ease;
  const w=frame.width*zoom,h=frame.height*zoom;
  ctx!.fillStyle='#171619';ctx!.fillRect(0,0,frame.width,frame.height);
  ctx!.drawImage(img,(frame.width-w)*(motion==='slide'?ease:.5),(frame.height-h)*.5,w,h);
  if(watermark){
   const fontSize=Math.max(12,Math.round(Math.min(frame.width,frame.height)*.034));
   const x=frame.width-fontSize*.7,y=frame.height-fontSize*.7;
   ctx!.font='600 '+fontSize+'px sans-serif';ctx!.textAlign='right';
   ctx!.strokeStyle='rgba(0,0,0,.7)';ctx!.lineWidth=fontSize*.13;
   ctx!.strokeText('crefans.com',x,y);ctx!.fillStyle='white';ctx!.fillText('crefans.com',x,y);
  }
 }
 draw(0);
 const stream=frame.captureStream(24);
 try{
  const recorder=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:size*size*6});
  return await new Promise<Blob>((resolve,reject)=>{
   const chunks:Blob[]=[];let raf=0;
   function cleanup(){cancelAnimationFrame(raf);signal.removeEventListener('abort',cancel);document.removeEventListener('visibilitychange',visibility);}
   function fail(reason:Error){cleanup();reject(reason);if(recorder.state==='recording')recorder.stop();}
   function cancel(){fail(new DOMException('취소','AbortError'));}
   function visibility(){if(document.hidden)fail(Error('화면을 벗어나 영상 만들기가 중단됐어요. 다시 시작해 주세요.'));}
   recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
   recorder.onerror=()=>fail(Error('영상을 저장하지 못했어요. 다시 시도해 주세요.'));
   recorder.onstop=()=>{cleanup();if(chunks.length)resolve(new Blob(chunks,{type:recorder.mimeType}));else reject(Error('저장된 영상이 없어요. 다시 시도해 주세요.'));};
   recorder.start();signal.addEventListener('abort',cancel,{once:true});document.addEventListener('visibilitychange',visibility);
   const start=performance.now();
   function tick(now:number){const t=Math.min(1,(now-start)/(seconds*1000));draw(t);onProgress(Math.floor(t*100));if(t>=1)recorder.stop();else raf=requestAnimationFrame(tick);}
   raf=requestAnimationFrame(tick);
  });
 }finally{stream.getTracks().forEach(track=>track.stop());}
}

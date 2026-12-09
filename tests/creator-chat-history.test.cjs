const test=require('node:test'),assert=require('node:assert/strict'),React=require('react'),{create,act}=require('react-test-renderer'),{loadTypeScript}=require('./load-typescript.cjs');
global.IS_REACT_ACT_ENVIRONMENT=true;
test('poll refreshes every loaded page so hidden messages disappear from older history',async()=>{
 const oldDocument=global.document;global.document={hidden:false,addEventListener(){},removeEventListener(){}};
 const calls=[];let hidden=false,chat;const room={isOwner:false,nickname:'익명',name:'테스트',enabled:true};const item=id=>({id,body:id,nickname:'익명',isCreator:false,createdAt:id});
 const {useCreatorChat}=loadTypeScript('features/creator-chat/useCreatorChat.ts',{'@/lib/api/platform':{platformRequest:async path=>{calls.push(path);return{success:true,data:{...room,items:path.includes('before=')?(hidden?[]:[item('old')]):[item('new')],nextCursor:path.includes('before=')?null:'new'}};}}});
 function Harness(){chat=useCreatorChat('creator');return null;}let r;
 try{await act(async()=>{r=create(React.createElement(Harness));});await act(async()=>chat.load('new'));assert.deepEqual(chat.room.items.map(x=>x.id),['old','new']);hidden=true;calls.length=0;await act(async()=>chat.load());assert.deepEqual(chat.room.items.map(x=>x.id),['new']);assert.equal(calls.length,2);assert.match(calls[1],/before=new/);
 }finally{if(r)await act(async()=>r.unmount());global.document=oldDocument;}
});

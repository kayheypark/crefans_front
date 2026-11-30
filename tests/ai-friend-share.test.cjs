const test=require('node:test'),assert=require('node:assert/strict'),React=require('react');
const {create,act}=require('react-test-renderer');
const {loadTypeScript}=require('./load-typescript.cjs');
global.IS_REACT_ACT_ENVIRONMENT=true;

test('only explicit send of the selected Kakao friend can show the challenge award',async()=>{
 const calls=[],awards=[],friend={uuid:'friend1',name:'테스트 친구',proof:'test-proof'};
 let ok=false,tree;
 global.window={addEventListener(){},removeEventListener(){}};
 const {AiFriendShare}=loadTypeScript('components/crefans/studio/AiFriendShare.tsx',{
  '@/lib/api/platform':{platformRequest:async(path,body)=>{
   calls.push({path,body});
   if(path.includes('/friends?'))return {success:true,data:{friends:[friend],more:false}};
   return ok?{success:true,data:{granted:true,attempts:{remaining:3,sharesLeft:9}}}:{success:false,errorMessage:'전송 실패'};
  }}
 });
 try{
  await act(async()=>{tree=create(React.createElement(AiFriendShare,{code:'share',title:'결과',onSent:v=>awards.push(v),onBack(){}}));});
  const send=()=>tree.root.findAllByType('button').find(b=>b.props.children==='선택한 친구에게 보내기');
  assert.equal(send().props.disabled,true);
  await act(async()=>tree.root.findByType('select').props.onChange({target:{value:friend.uuid}}));
  assert.equal(calls.length,1);
  await act(async()=>send().props.onClick());assert.equal(awards.length,0);
  ok=true;await act(async()=>send().props.onClick());assert.equal(awards[0].remaining,3);
  assert.deepEqual(calls.at(-1).body,{uuid:friend.uuid,proof:friend.proof,code:'share',title:'결과'});
 }finally{if(tree)await act(async()=>tree.unmount());delete global.window;}
});

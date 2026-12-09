const test=require('node:test'),assert=require('node:assert/strict'),React=require('react'),{create,act}=require('react-test-renderer');
const {loadTypeScript}=require('./load-typescript.cjs');global.IS_REACT_ACT_ENVIRONMENT=true;
// 2026-12-09 user report: "익명채팅 기능 켰는데 왜 프로필에서 탭 안늘어나?" 내 프로필 had fixed tabs; it now adds 채팅 like the public
// creator profile when the creator's chat is in use (useChatAvailability), and drops it again when turned off.
let available=false;const requested=[];
const {MyProfilePage}=loadTypeScript('components/crefans/AccountPages.tsx',{
 'next/link':({children,href,...props})=>React.createElement('a',{href,...props},children),'next/navigation':{useRouter:()=>({push(){}}),usePathname:()=>'/service/me',useSearchParams:()=>new URLSearchParams()},
 './SocialPages':{PostCard:()=>null,FeedEnd:()=>null},'./ProfileHeader':{ProfileHeader:()=>null},'./ProfilePhotoDialog':{ProfilePhotoDialog:()=>null},'./BeanPages':{BeanWalletLink:()=>null},
 './CreatorQuestions':{ProfileQuestions:({creatorId})=>React.createElement('section',{'data-chat':creatorId})},
 '@/features/creator-chat/useCreatorChat':{useChatAvailability:id=>{requested.push(id);return available&&!!id;}},
 '@/lib/analytics/posthog':{MEMBER_LIBRARY_REPLAY:false,POSTHOG_KEY:'',setProfileLibraryReplay(){}},
});
const model=(own=['owner'])=>({signedIn:true,mode:'live',ownCreatorIds:own,viewerId:'owner',viewer:{name:'내 이름',handle:'owner',bio:'소개'},basePath:'/service',following:[],saved:[],liked:[],subscriptions:[],
 data:{creators:[],posts:[],creatorPlans:{},plans:[]},account:{stats:{posts:0,followers:0},preferences:{},blockedCreatorIds:[],route:{profileTab:null}},accountActions:{},canAccess:()=>true});
const flat=n=>typeof n==='string'?n:(n.children||[]).map(flat).join('');
const tabs=tree=>tree.root.findAll(n=>n.type==='button'&&n.props['aria-pressed']!==undefined).map(flat);
test('내 프로필 shows 채팅 when the own creator room is in use and renders the room',async()=>{
 available=true;let tree;act(()=>{tree=create(React.createElement(MyProfilePage,{model:model()}));});
 try{
  assert.deepEqual(tabs(tree),['피드0','미디어0','채팅','소개']);assert.ok(requested.includes('owner'));
  act(()=>tree.root.findAll(n=>n.type==='button'&&flat(n)==='채팅')[0].props.onClick());assert.equal(tree.root.findAll(n=>n.props['data-chat']==='owner').length,1);
  available=false;act(()=>tree.update(React.createElement(MyProfilePage,{model:model()})));
  assert.deepEqual(tabs(tree),['피드0','미디어0','소개']);assert.equal(tree.root.findAll(n=>n.props['data-chat']).length,0,'falls back to 피드');
 }finally{act(()=>tree.unmount());}
 available=true;let member;act(()=>{member=create(React.createElement(MyProfilePage,{model:model([])}));});
 try{assert.deepEqual(tabs(member),['피드0','미디어0','소개'],'non-creator member has no chat tab');}finally{act(()=>member.unmount());}
});

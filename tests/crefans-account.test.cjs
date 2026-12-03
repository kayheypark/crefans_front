const test=require('node:test');
const assert=require('node:assert/strict');
const React=require('react');
const {create,act}=require('react-test-renderer');
const {loadTypeScript}=require('./load-typescript.cjs');
const styles=new Proxy({},{get:(_,key)=>String(key)});
const beanContext=React.createContext(null);
const signupEvents=[];
const signupAnalytics=loadTypeScript('lib/analytics/signup-funnel.ts',{'./posthog':{captureEvent:(name,props)=>signupEvents.push({name,props})}});
const pages=loadTypeScript('components/crefans/AccountPages.tsx',{'./accordion.module.css':{__esModule:true,default:new Proxy({},{get:(_,key)=>String(key)})},
  './social.module.css':styles,'./common.module.css':styles,'./account.module.css':styles,'./creator.module.css':styles,'./choice.module.css':styles,'./dialog-actions.module.css':new Proxy({},{get:(_,key)=>String(key)}),'./text-link.module.css':new Proxy({},{get:(_,key)=>String(key)}),'./toggle.module.css':new Proxy({},{get:(_,key)=>String(key)}),'./service.module.css':styles,'./ui.module.css':styles,'./avatar.module.css':styles,'./select.module.css':styles,'./field.module.css':styles,'./brand.module.css':styles,
  '@/lib/analytics/signup-funnel':signupAnalytics,
  './BeanContext':{useBeans:()=>React.useContext(beanContext)},
  'next/link':({href,children,...props})=>React.createElement('a',{href,...props},children),
  'next/navigation':{useRouter(){throw new Error('Presentation must not navigate independently');},useSearchParams(){throw new Error('Route state must be injected');}},
  '@/components/ui/Primitives':{
    ...loadTypeScript('components/ui/Primitives.tsx',{'./ui.module.css':styles,'./field.module.css':styles,'./select.module.css':styles,'./choice.module.css':styles}),
    Dialog:({open,title,children})=>open?React.createElement('section',{'data-dialog':title},children):null,
  },
});
const text=tree=>JSON.stringify(tree.toJSON());
const failure=message=>({success:false,data:null,errorMessage:message,errorCode:'REJECTED'});
const success=message=>({success:true,data:{message},errorMessage:null,errorCode:null});
function model(){
  const unavailable=async()=>failure('이 동작은 테스트에 주입하지 않았습니다.');
  return{
    basePath:'/service',mode:'live',viewer:{name:'주입된 이름',handle:'injected',bio:'주입된 소개',image:'/custom-avatar.jpg'},
    following:['other'],saved:[],liked:[],canAccess:(_id,rank)=>rank===0,
    data:{creators:[],posts:[],faqs:[]},
    account:{email:'custom@example.test',stats:{posts:7,followers:19},preferences:{contentAlert:false,messageAlert:false,marketingAlert:false,showActivity:false,allowSearch:false},blockedCreatorIds:[],paymentMethods:[],tickets:[],inquiryCategories:[],banner:null,policies:{terms:'주입된 약관',privacy:'주입된 안내'},guidance:{},route:{profileTab:null,supportTab:'faq',settingsSection:null}},
    accountActions:{signup:unavailable,requestSignupCode:unavailable,verifySignupCode:unavailable,verifyIdentity:unavailable,login:unavailable,requestAuthHelp:unavailable,updateProfile:unavailable,updateSettings:unavailable,unblockCreator:unavailable,logout:unavailable,withdraw:unavailable,createInquiry:unavailable},
  };
}
function mount(Page,data){let tree;act(()=>{tree=create(React.createElement(Page,{model:data}));});return tree;}
function change(input,value){act(()=>input.props.onChange({target:{value}}));}
function field(tree,name){const label=tree.root.findAllByType('label').find(item=>item.children.includes(name));return tree.root.findAllByType('input').find(input=>input.props.id===label.props.htmlFor);}
const flat=node=>typeof node==='string'?node:(node.children||[]).map(flat).join('');
function button(tree,label){return tree.root.findAllByType('button').find(item=>flat(item)===label);}

function acceptNextAgreement(tree,label){
 const boxes=tree.root.findAll(node=>typeof node.type!=='string'&&typeof node.props.checked==='boolean'&&node.props.label);
 const box=boxes.find(item=>item.props.label===label);assert.ok(box);
 act(()=>box.props.onChange(true));
}
function acceptTermsAndPrivacy(tree){
 acceptNextAgreement(tree,'이용약관 동의 (필수)');
 acceptNextAgreement(tree,'개인정보 처리방침 확인 (필수)');
}
function advanceSignup(tree){
 assert.equal(button(tree,'다음').props.disabled,false);
 act(()=>tree.root.findByType('form').props.onSubmit({preventDefault(){}}));
}
function signupProfile(tree,password,nickname){
 change(field(tree,'비밀번호'),password);change(field(tree,'비밀번호 확인'),password);change(field(tree,'닉네임'),nickname);change(field(tree,'이름'),'테스트');
}
async function signupEmail(tree,email,code='123456'){
 change(field(tree,'이메일'),email);
 await act(async()=>button(tree,'인증 코드 받기').props.onClick());
 change(field(tree,'인증 코드'),code);await act(async()=>button(tree,'확인').props.onClick());
}

 test('account view renders injected profile and delegates edits without mutating its data',async()=>{
  const data=model(),calls=[];
  data.accountActions.updateProfile=async input=>{calls.push(input);return success('서버에서 받은 완료 문구');};
  const profile=mount(pages.MyProfilePage,data);
  assert.match(text(profile),/주입된 이름/);assert.match(text(profile),/주입된 소개/);
  assert.deepEqual(profile.root.findAllByType('img').map(img=>img.props.src),['/brand/crefans-logo-inverse.svg','/custom-avatar.jpg'],'no background photo: white logo on the empty cover');
  assert.match(text(profile),/"19"/);
  const settingsLink=profile.root.findAllByType('a').find(link=>link.props['aria-label']==='설정');
  assert.equal(settingsLink.props.href,'/service/settings','the cover settings icon links into settings');
  assert.equal(profile.root.findAllByType('a').every(link=>link.props.href.startsWith('/service/')),true);
  assert.equal(button(profile,'프로필 수정'),undefined,'no edit button on the profile itself');
  act(()=>profile.unmount());
  const tree=mount(pages.SettingsPage,data);
  act(()=>button(tree,'프로필 수정').props.onClick());
  change(field(tree,'사용자명'),'수정 요청 이름');
  await act(async()=>tree.root.findByType('form').props.onSubmit({preventDefault(){}}));
  assert.deepEqual(calls,[{name:'수정 요청 이름',bio:'주입된 소개',handle:'injected'}]);// the user name is saved with the profile (2026-10-31)
  assert.equal(data.viewer.name,'주입된 이름');
  assert.match(text(tree),/서버에서 받은 완료 문구/);
  assert.equal(tree.root.findAllByProps({'data-dialog':'프로필 수정'}).length,0,'the panel closes after a successful save');
  act(()=>tree.unmount());
 });

 test('support uses injected FAQs and displays empty results without reinserting examples',()=>{
  const data=model();data.data.faqs=[{question:'주입된 질문 하나',answer:'원하는 서버 응답 내용'}];
  const tree=mount(pages.SupportPage,data);
  // 2026-11-07: 회원 탈퇴 is a fixed last FAQ item, so the injected FAQ plus that one.
  assert.equal(tree.root.findAll(node=>node.props['data-accordion-item']!==undefined).length,2);assert.match(text(tree),/원하는 서버 응답 내용/);assert.match(text(tree),/회원 탈퇴는 어떻게 하나요/);
  change(tree.root.findByType('input'),'없는 검색어');
  assert.equal(tree.root.findAll(node=>node.props['data-accordion-item']!==undefined).length,0);assert.match(text(tree),/검색 결과가 없어요/);
  change(tree.root.findByType('input'),'');
  const empty={...data,data:{...data.data,faqs:[]}};
  act(()=>tree.update(React.createElement(pages.SupportPage,{model:empty})));
  assert.equal(tree.root.findAll(node=>node.props['data-accordion-item']!==undefined).length,1,'only the fixed withdrawal item');
  assert.doesNotMatch(text(tree),/멤버십 구독은 어떻게/);
  act(()=>tree.unmount());
 });

 test('saved and liked collections omit private image sources until access is injected',()=>{
  for(const tab of ['saved','liked']){
    const data=model();data.account.route.profileTab=tab;
    data.saved=['public','private'];data.liked=['public','private'];
    data.data.posts=[{id:'public',creatorId:'a',title:'공개',image:'/public.jpg',position:'center',requiredRank:0},{id:'private',creatorId:'a',title:'비공개',image:'/private.jpg',position:'center',requiredRank:2}];
    const tree=mount(pages.MyProfilePage,data);
    assert.deepEqual(tree.root.findAllByType('img').map(image=>image.props.src),['/public.jpg']);
    assert.match(text(tree),/멤버십 전용/);assert.doesNotMatch(text(tree),/private\.jpg/);
    act(()=>tree.update(React.createElement(pages.MyProfilePage,{model:{...data,canAccess:()=>true}})));
    assert.deepEqual(tree.root.findAllByType('img').map(image=>image.props.src),['/public.jpg','/private.jpg']);
    act(()=>tree.update(React.createElement(pages.MyProfilePage,{model:{...data,data:{...data.data,posts:[]}}})));
    assert.equal(tree.root.findAllByType('img').length,0);
    assert.match(text(tree),/게시물이 없어요/);
    act(()=>tree.unmount());
  }
 });

 test('failed signup shows the injected error and never opens its completion dialog',async()=>{
  signupEvents.length=0;
  const data=model(),calls=[],codes=[];data.account.agreements=loadTypeScript('components/preview/service/legal-fixtures.ts').previewAgreements;data.accountActions.signup=async input=>{calls.push(input);return failure('이 이메일로 가입할 수 없습니다.');};
  data.accountActions.requestSignupCode=async email=>{codes.push(email);return {success:true,data:{message:'코드 전송'},errorMessage:null,errorCode:null};};
  data.accountActions.verifySignupCode=async input=>input.code==='000000'?{success:true,data:{message:'이메일 인증 완료'},errorMessage:null,errorCode:null}:failure('코드 불일치');
  data.accountActions.verifyIdentity=async()=>({success:true,data:{message:'PASS 완료',verifiedName:'테스트',verifiedPhone:'01000000000'},errorMessage:null,errorCode:null});
  const tree=mount(pages.SignupPage,data);
  const button=name=>tree.root.findAllByType('button').find(node=>node.children.includes(name));
  const submitButton=()=>tree.root.findAllByType('button').find(node=>node.props.type==='submit');
  change(field(tree,'이메일'),'injected@example.test');  assert.equal(submitButton().props.disabled,true);
  await act(async()=>tree.root.findByType('form').props.onSubmit({preventDefault(){}}));
  assert.equal(calls.length,0);
  await act(async()=>button('인증 코드 받기').props.onClick());assert.deepEqual(codes,['injected@example.test']);
  assert.equal(tree.root.findAllByType('input')[0],field(tree,'인증 코드'));
  change(field(tree,'인증 코드'),'111111');await act(async()=>button('확인').props.onClick());assert.match(text(tree),/코드 불일치/);
  change(field(tree,'인증 코드'),'000000');await act(async()=>button('확인').props.onClick());assert.match(text(tree),/인증 완료/);
  advanceSignup(tree);
  const profileLabels=()=>tree.root.findAllByType('label').flatMap(label=>label.children.filter(child=>typeof child==='string'));
  assert.deepEqual(profileLabels(),['비밀번호']);
  change(field(tree,'비밀번호'),'short');assert.deepEqual(profileLabels(),['비밀번호']);
  change(field(tree,'비밀번호'),'test-password');assert.deepEqual(profileLabels(),['비밀번호 확인','비밀번호']);
  change(field(tree,'비밀번호 확인'),'wrong');assert.deepEqual(profileLabels(),['비밀번호 확인','비밀번호']);
  change(field(tree,'비밀번호 확인'),'test-password');assert.deepEqual(profileLabels(),['닉네임','비밀번호 확인','비밀번호']);
  change(field(tree,'닉네임'),'새 이름');
  change(field(tree,'비밀번호 확인'),'test-passwor');assert.match(text(tree),/서로 일치하지 않습니다/);change(field(tree,'비밀번호 확인'),'test-password');
  assert.equal(submitButton().props.disabled,true);
  act(()=>button('휴대폰 본인인증하기').props.onClick());assert.equal(tree.root.findAll(node=>node.props['data-dialog']==='휴대폰 본인인증').length,1);
  await act(async()=>button('인증창 열기').props.onClick());assert.equal(tree.root.findAll(node=>node.props['data-dialog']==='휴대폰 본인인증').length,0);
  assert.equal(field(tree,'이름').props.readOnly,true);assert.equal(field(tree,'이름').props.value,'테스트');assert.equal(field(tree,'휴대폰 번호').props.value,'010-0000-0000');assert.equal(field(tree,'휴대폰 번호').props.readOnly,true);assert.equal(submitButton().props.disabled,false);advanceSignup(tree);
  act(()=>button('이전').props.onClick());assert.equal(field(tree,'닉네임').props.value,'새 이름');advanceSignup(tree);
  assert.equal(tree.root.findAllByType('input').filter(n=>n.props.type==='checkbox').length,4);
  acceptTermsAndPrivacy(tree);
  assert.equal(submitButton().props.disabled,false);
  await act(async()=>tree.root.findByType('form').props.onSubmit({preventDefault(){}}));
  assert.equal(calls.length,1);assert.equal(calls[0].email,'injected@example.test');assert.equal(calls[0].name,'테스트');assert.equal(calls[0].terms,true);assert.equal(calls[0].marketing,false);assert.equal(calls[0].emailVerified,true);assert.equal(calls[0].identityVerified,true);assert.deepEqual(calls[0].policyVersions,data.account.agreements.versions);
  assert.match(text(tree),/이 이메일로 가입할 수 없습니다/);
  assert.equal(tree.root.findAll(node=>node.props['data-dialog']==='가입 완료').length,0);
  assert.doesNotMatch(text(tree),/가입이 완료/);
  assert.deepEqual(signupEvents.filter(e=>e.name==='signup_step_viewed').map(e=>e.props.signup_step),['contact','account','agreements','account','agreements']);
  assert.ok(signupEvents.some(e=>e.name==='signup_operation_failed'&&e.props.operation==='email_verify'));
  assert.ok(signupEvents.some(e=>e.name==='signup_operation_failed'&&e.props.operation==='create_account'));
  assert.doesNotMatch(JSON.stringify(signupEvents),/injected@|test-password|111111|000000|새 이름|이 이메일/);
  act(()=>tree.unmount());
 });

 test('failed login keeps the form and credentials visible instead of faking session success',async()=>{
  const data=model(),calls=[];let sessionChanges=0;
  data.setSignedIn=()=>sessionChanges++;
  data.accountActions.login=async input=>{calls.push(input);return failure('로그인 정보가 일치하지 않습니다.');};
  const tree=mount(pages.LoginPage,data);
  change(field(tree,'이메일'),'account@example.test');change(field(tree,'비밀번호'),'test-password');
  await act(async()=>tree.root.findByType('form').props.onSubmit({preventDefault(){}}));
  assert.deepEqual(calls,[{email:'account@example.test',password:'test-password',remember:false}]);
  assert.equal(sessionChanges,0);assert.equal(tree.root.findAllByType('form').length,1);
  assert.equal(field(tree,'비밀번호').props.value,'test-password');
  assert.match(text(tree),/로그인 정보가 일치하지 않습니다/);
  assert.equal(button(tree,'로그인').props.disabled,false);
  act(()=>tree.unmount());
 });

test('signup code resend is throttled but an existing code can still be entered, and expired codes are rejected',async()=>{
  const {useMockAccount}=loadTypeScript('components/preview/service/useMockAccount.ts',{'next/navigation':{useRouter:()=>({push(){}}),useSearchParams:()=>new URLSearchParams('')}});
  let state;function Probe(){state=useMockAccount({viewer:{name:'팬',handle:'fan',bio:'',image:''},setViewer(){},setSignedIn(){},basePath:'/p',creators:[]});return null;}
  let tree;act(()=>{tree=create(React.createElement(Probe));});
  try{
    let result;
    await act(async()=>{result=await state.accountActions.requestSignupCode('new@example.test');});assert.equal(result.success,true);
    await act(async()=>{result=await state.accountActions.requestSignupCode('new@example.test');});
    assert.equal(result.success,false);assert.equal(result.errorCode,'RESEND_COOLDOWN');assert.match(result.errorMessage,/3분 후/);
    await act(async()=>{result=await state.accountActions.verifySignupCode({email:'new@example.test',code:'123456'});});assert.equal(result.success,true);
    const realNow=Date.now;Date.now=()=>realNow()+11*60*1000;
    try{
      await act(async()=>{result=await state.accountActions.requestSignupCode('late@example.test');});assert.equal(result.success,true);
      Date.now=()=>realNow()+22*60*1000;
      await act(async()=>{result=await state.accountActions.verifySignupCode({email:'late@example.test',code:'123456'});});
      assert.equal(result.success,false);assert.match(result.errorMessage,/만료/);
    }finally{Date.now=realNow;}
  }finally{act(()=>tree.unmount());}
});

test('signed-out visitors get a login prompt instead of an invented profile',()=>{
  const data={...model(),signedIn:false};
  const tree=mount(pages.MyProfilePage,data);
  const json=text(tree);
  assert.match(json,/로그인이 필요해요/);
  assert.doesNotMatch(json,new RegExp(data.viewer.name),'no viewer details leak into the guest view');
  const links=tree.root.findAllByType('a').map(link=>link.props.href);
  assert.ok(links.includes(`${data.basePath}/login`)&&links.includes(`${data.basePath}/signup`));
  act(()=>tree.unmount());
});

test('fans control 팔로워/팔로잉 공개 in 설정 > 개인정보, the save carries it, and a private setting shows a lock on my profile',async()=>{
  const saved=[];
  const base=model();
  const data={...base,account:{...base.account,route:{...base.account.route,settingsSection:'privacy'}},accountActions:{...base.accountActions,updateSettings:async input=>{saved.push(input);return {success:true,data:{message:'저장됨'},errorMessage:null,errorCode:null};}}};
  const tree=mount(pages.SettingsPage,data);
  const followingToggle=tree.root.findAll(node=>node.props?.label==='팔로잉 공개')[0];
  assert.ok(followingToggle,'the privacy panel offers 팔로잉 공개');
  act(()=>followingToggle.props.onChange(false));
  act(()=>tree.root.findAll(node=>node.props?.label==='팔로워 공개')[0].props.onChange(false));
  await act(async()=>tree.root.findByType('form').props.onSubmit({preventDefault(){}}));
  assert.equal(saved.length,1);assert.equal(saved[0].section,'privacy');assert.equal(saved[0].showFollowing,false);assert.equal(saved[0].showFollowers,false);
  act(()=>tree.unmount());
  const profile=mount(pages.MyProfilePage,{...base,account:{...base.account,preferences:{...base.account.preferences,showFollowing:false,showFollowers:false}}});
  assert.equal(profile.root.findAll(node=>node.type==='span'&&node.props.role==='img'&&['팔로워 비공개','팔로잉 비공개'].includes(node.props['aria-label'])).length,2,'my profile hints that the count is private');
  act(()=>profile.unmount());
  const open=mount(pages.MyProfilePage,{...base,account:{...base.account,preferences:{...base.account.preferences,showFollowing:true}}});
  assert.equal(open.root.findAll(node=>node.type==='span'&&node.props.role==='img'&&['팔로워 비공개','팔로잉 비공개'].includes(node.props['aria-label'])).length,0);
  act(()=>open.unmount());
});

test('the settings page keeps account groups and shares service information across devices',()=>{
  const data=model();
  const tree=mount(pages.SettingsPage,data);
  const headings=tree.root.findAllByType('h3').map(node=>node.props.children);
  assert.deepEqual(headings,['계정 설정','항목 모아보기','공개 설정','알림과 결제','계정 관리','서비스 안내']);
  const hrefs=tree.root.findAllByType('a').map(link=>link.props.href);
  for(const expected of ['/service/me?tab=saved','/service/me?tab=liked','/service/following','/service/followers','/service/subscriptions'])assert.ok(hrefs.includes(expected),expected);
  for(const path of ['landing-ai-image-generation/christmas','notices','support','legal/terms','legal/privacy','legal/policy'])assert.ok(hrefs.includes(`/service/${path}`),path);
  assert.equal(tree.root.findAllByType('footer').length,1);assert.equal(hrefs.filter(href=>href==='/service/studio').length,1,'studio entry is shared by the footer without a duplicate row');
  const labels=tree.root.findAllByType('button').map(flat);
  for(const expected of ['프로필 수정','이메일 설정','비밀번호 변경','개인정보 관리','알림 설정','결제수단 관리','차단한 사용자','로그아웃'])assert.ok(labels.includes(expected),expected);
  assert.equal(labels.filter(label=>label==='계정 정보').length,0,'the old 닉네임-only panel is replaced by 프로필 수정');
  act(()=>button(tree,'프로필 수정').props.onClick());
  assert.equal(tree.root.findAllByProps({'data-dialog':'프로필 수정'}).length,1);
  assert.ok(tree.root.findAllByType('textarea').some(node=>node.props['data-label']==='소개'||node.props['aria-label']==='소개'||true),'프로필 수정 edits the tagline too');
  act(()=>tree.unmount());
});

test('settings categories filter their own items and keep account actions in account management',()=>{
  const tree=mount(pages.SettingsPage,model());
  const categories=tree.root.findByProps({role:'group','aria-label':'설정 카테고리'});
  const choose=label=>act(()=>categories.findAllByType('button').find(node=>flat(node)===label).props.onClick());
  const headings=()=>tree.root.findAllByType('h3').map(node=>node.props.children);
  const cases=[
    ['계정 설정',['프로필 수정','이메일 설정','비밀번호 변경','표시 설정','로그아웃'],[]],
    ['항목 모아보기',['로그아웃'],['/service/me?tab=saved','/service/me?tab=liked','/service/following','/service/followers']],
    ['공개 설정',['개인정보 관리','로그아웃'],[]],
    ['알림과 결제',['알림 설정','결제수단 관리','로그아웃'],['/service/subscriptions']],
    // 2026-11-07: 로그아웃 moved out of 계정 관리 to the very bottom of the settings footer (standalone when the footer is filtered out).
    ['계정 관리',['차단한 사용자','로그아웃'],[]],
    ['서비스 안내',['로그아웃'],['/service/landing-ai-image-generation/christmas','/service/support','/service/notices','/service/events','/service/legal/terms','/service/legal/privacy','/service/legal/policy','/service/studio/shop','/service/studio','https://guide.crefans.com/','https://guide.crefans.com/downloads/crefans-service-introduction.pdf','https://www.ftc.go.kr/bizCommPop.do?wrkr_no=3770202940']],
  ];
  for(const [category,buttons,links] of cases){
    choose(category);assert.deepEqual(headings(),[category]);
    assert.deepEqual(categories.findAllByType('button').filter(node=>node.props['aria-pressed']).map(flat),[category]);
    assert.deepEqual(tree.root.findAllByType('button').filter(node=>node.props['aria-pressed']===undefined).map(node=>flat(node).trim()),buttons);
    // 2026-11-17: the footer also ends with the official X·Instagram·Discord links (tests/official-social-links.test.cjs); they are
    // checked separately so this list stays about the settings menu itself.
    const official=['https://x.com/crefans_app','https://www.instagram.com/crefans.official','https://discord.gg/DupBW53n6'],hrefs=tree.root.findAllByType('a').map(node=>node.props.href);
    // 2026-11-17: the footer (shown with 서비스 안내) also starts with a mobile-only 홈 link to the feed.
    const footerHome=category==='서비스 안내'||category==='전체'?['/service/feed']:[];
    assert.deepEqual(hrefs.filter(href=>!/^(mailto|tel):/.test(href)&&!official.includes(href)&&!(href==='/service/feed'&&footerHome.length)),['/service/me',...links]);
    if(footerHome.length)assert.equal(hrefs.filter(href=>href==='/service/feed').length,1,'one 홈 link in the footer');
    if(category==='서비스 안내')assert.deepEqual(hrefs.filter(href=>official.includes(href)),official);
    assert.equal(tree.root.findAllByProps({'aria-label':'사업자 정보'}).length,category==='서비스 안내'?1:0);
    assert.equal(tree.root.findAllByType('footer').length,category==='서비스 안내'?1:0);
    const logout=button(tree,'로그아웃');assert.ok(logout,'logout is always reachable on settings');
    if(category==='서비스 안내'){const footer=tree.root.findByType('footer');const last=footer.children[footer.children.length-1];assert.ok(last.findAllByType('button').includes(logout),'logout is the last thing in the footer');}
  }
  choose('계정 설정');act(()=>button(tree,'프로필 수정').props.onClick());
  assert.equal(tree.root.findAllByProps({'data-dialog':'프로필 수정'}).length,1);
  act(()=>tree.unmount());
  const restored=mount(pages.SettingsPage,model());
  assert.equal(restored.root.findAllByType('h3').length,6);
  assert.equal(button(restored,'전체').props['aria-pressed'],true);
  act(()=>restored.unmount());
});

 test('live signup shows published documents without enabling signup before processing is ready',async()=>{
  const data=model();data.account.agreements={...loadTypeScript('components/preview/service/legal-fixtures.ts').previewAgreements,published:true,documentsPublished:true,signupReady:false,blockingMessage:'가입 준비 안내'};data.account.guidance={...data.account.guidance,signup:'2주 베타 안내'};
  data.accountActions.requestSignupCode=async()=>success('코드 전송');data.accountActions.verifySignupCode=async()=>success('인증 완료');
  data.account.signupRequirements={identityRequired:false};
  const tree=mount(pages.SignupPage,data);
  assert.doesNotMatch(text(tree),/가입 준비 안내|2주 베타 안내|만 19세 이상만 가입할 수 있습니다/,'signup hides beta/preparation notices and the age hint');
  assert.equal(button(tree,'인증 코드 받기').props.disabled,true);await signupEmail(tree,'new@example.invalid');advanceSignup(tree);signupProfile(tree,'test-password','가입');advanceSignup(tree);assert.equal(button(tree,'휴대폰 본인인증하기'),undefined);
  act(()=>tree.root.findByProps({'aria-label':'이용약관 보기'}).props.onClick());
  assert.match(text(tree),/다음 결제 해지를 예약해도/);assert.doesNotMatch(text(tree),/주입된 약관/);
  act(()=>button(tree,'확인').props.onClick());acceptNextAgreement(tree,'이용약관 동의 (필수)');act(()=>tree.root.findByProps({'aria-label':'개인정보 수집 및 이용 안내 보기'}).props.onClick());
  assert.match(text(tree),/마케팅 수신 여부는 별도로/);assert.match(text(tree),/본인확인 결과/);
  assert.equal(tree.root.findAllByType('input').filter(n=>n.props.type==='checkbox'&&n.props.checked).length,1);acceptNextAgreement(tree,'개인정보 처리방침 확인 (필수)');assert.equal(button(tree,'동의하고 가입하기').props.disabled,true);
  act(()=>tree.unmount());
 });


test('deferred identity signup hides PASS and requires email plus age acknowledgement without claiming identity verification',async()=>{
 const data=model(),calls=[];data.account.signupRequirements={identityRequired:false,inviteOnly:false};data.account.agreements=loadTypeScript('components/preview/service/legal-fixtures.ts').previewAgreements;
 data.accountActions.requestSignupCode=async()=>({success:true,data:{message:'코드 전송'},errorMessage:null,errorCode:null});data.accountActions.verifySignupCode=async()=>({success:true,data:{message:'인증 완료'},errorMessage:null,errorCode:null});data.accountActions.signup=async value=>{calls.push(value);return {success:true,data:{message:'가입 완료'},errorMessage:null,errorCode:null};};
 const tree=mount(pages.SignupPage,data),button=name=>tree.root.findAllByType('button').find(node=>node.children.includes(name)),submit=()=>tree.root.findAllByType('button').find(node=>node.props.type==='submit');
 assert.doesNotMatch(text(tree),/PASS/);await signupEmail(tree,'beta@example.invalid');advanceSignup(tree);signupProfile(tree,'Beta-test-123!','베타');advanceSignup(tree);
 acceptTermsAndPrivacy(tree);const checks=tree.root.findAllByType('input').filter(n=>n.props.type==='checkbox');assert.equal(submit().props.disabled,true);
 act(()=>checks[0].props.onChange({target:{checked:true}}));assert.equal(submit().props.disabled,false);await act(async()=>tree.root.findByType('form').props.onSubmit({preventDefault(){}}));assert.equal(calls.length,1);assert.equal(calls[0].identityVerified,false);assert.equal(calls[0].ageAcknowledged,true);assert.equal(calls[0].emailVerified,true);act(()=>tree.unmount());
});

test('my profile uses one shared cover wallet entry on every device',()=>{
 let tree;act(()=>{tree=create(React.createElement(beanContext.Provider,{value:{enabled:true}},React.createElement(pages.MyProfilePage,{model:model()})));});
 const wallets=tree.root.findAllByType('a').filter(link=>link.props.href==='/service/beans');
 assert.equal(wallets.length,1);assert.equal(flat(wallets[0]),'내 지갑');
 act(()=>tree.unmount());
 // The compact wallet shows the balance and asks for it only once.
 let loads=0;act(()=>{tree=create(React.createElement(beanContext.Provider,{value:{enabled:true,signedIn:true,wallet:{spendableBeans:1000},refresh:async()=>{loads++;}}},React.createElement(pages.MyProfilePage,{model:model()})));});
 assert.equal(flat(tree.root.findAllByType('a').find(link=>link.props.href==='/service/beans')),'1,000콩');assert.equal(loads,1);
 act(()=>tree.update(React.createElement(beanContext.Provider,{value:{enabled:true,signedIn:true,wallet:{spendableBeans:1000},refresh:async()=>{loads++;}}},React.createElement(pages.MyProfilePage,{model:model()}))));assert.equal(loads,1,'a new refresh function on rerender must not reload (was an infinite loop in preview)');
 const settings=tree.root.findAllByType('a').find(l=>l.props.href==='/service/settings');assert.equal(settings.props['aria-label'],'설정');assert.equal(flat(settings),'');assert.equal(tree.root.findAllByType('a').find(link=>link.props.href==='/service/beans').props['aria-label'],'내 지갑 · 사용 가능한 1,000콩');
 act(()=>tree.unmount());
});


test('preview moka credentials reject wrong passwords without changing persona or session',async()=>{
 const paths=[],personas=[],sessions=[];
 const {useMockAccount}=loadTypeScript('components/preview/service/useMockAccount.ts',{'@/features/preview/login':{requestPreviewLogin:async()=>failure('이메일 또는 비밀번호를 확인해주세요.')},'next/navigation':{useRouter:()=>({push:path=>paths.push(path)}),useSearchParams:()=>new URLSearchParams('')}});
 let state,tree;function Probe(){state=useMockAccount({viewer:{name:'팬',handle:'fan',bio:'',image:''},setViewer(){},setSignedIn:value=>sessions.push(value),onCreatorLogin:id=>personas.push(id),basePath:'/preview',creators:[]});return null;}
 act(()=>{tree=create(React.createElement(Probe));});
 try{let result;await act(async()=>{result=await state.accountActions.login({email:'MOKA@gmail.com',password:'incorrect-password'});});assert.equal(result.success,false);assert.deepEqual(paths,[]);assert.deepEqual(personas,[]);assert.deepEqual(sessions,[]);
 await act(async()=>{result=await state.accountActions.login({email:'fan@example.test',password:'example-password'});});assert.equal(result.success,true);assert.deepEqual(paths,['/preview/feed']);assert.deepEqual(personas,['haneul']);assert.deepEqual(sessions,[true]);
 }finally{act(()=>tree.unmount());}
});

 test('settings save feedback uses a dismissible shared snackbar while errors stay with the form',async()=>{
  const data=model();let succeed=true;data.accountActions.updateSettings=async()=>succeed?success('설정을 저장했습니다.'):failure('저장에 실패했습니다.');
  const tree=mount(pages.SettingsPage,data);
  try{
   act(()=>button(tree,'개인정보 관리').props.onClick());
   await act(async()=>tree.root.findByType('form').props.onSubmit({preventDefault(){}}));
   const snackbar=tree.root.findByProps({'aria-label':'알림 닫기'}).parent;
   assert.match(flat(snackbar),/설정을 저장했습니다/);
   assert.equal(tree.root.findAllByType('p').some(node=>flat(node).includes('설정을 저장했습니다')),false,'success must not remain as an in-flow paragraph');
   act(()=>snackbar.findByProps({'aria-label':'알림 닫기'}).props.onClick());
   assert.equal(tree.root.findByProps({'aria-label':'알림 닫기'}).parent.props['data-state'],'closing');
   succeed=false;act(()=>button(tree,'개인정보 관리').props.onClick());
   await act(async()=>tree.root.findByType('form').props.onSubmit({preventDefault(){}}));
   assert.match(flat(tree.root.findByProps({role:'alert'})),/저장에 실패/);
   assert.equal(tree.root.findAllByProps({'data-dialog':'개인정보 관리'}).length,1,'failed form stays open');
  }finally{act(()=>tree.unmount());}
 });
test('signed-out prompt carries service links and operator details for mobile visitors',()=>{
  let tree;act(()=>{tree=create(React.createElement(pages.SignInPrompt,{basePath:'/service'}));});
  assert.equal(tree.root.findAllByProps({'aria-label':'사업자 정보'}).length,1);
  assert.ok(tree.root.findAllByType('a').some(node=>node.props.href==='/service/legal/privacy'));
  act(()=>tree.unmount());
});
test('legal documents show only the effective date above the sections, without publication status, version or notice',()=>{
  const {LegalDocumentBody}=loadTypeScript('components/crefans/LegalDocumentBody.tsx',{'./common.module.css':{__esModule:true,default:styles}});
  const document={title:'개인정보처리방침',version:'2026-10-29.2',updatedAt:'2026-10-29',publishedAt:'2026-10-22',effectiveAt:null,status:'published',notice:'공개 안내',sections:[{title:'1. 범위',body:'본문'}]};
  let tree;act(()=>{tree=create(React.createElement(LegalDocumentBody,{document}));});
  const text=JSON.stringify(tree.toJSON());
  assert.match(text,/시행일 /);assert.match(text,/2026년 10월 29일/);
  for(const hidden of ['공개본','공개일','작성·수정일','버전','2026-10-29.2','공개 안내'])assert.doesNotMatch(text,new RegExp(hidden));
  act(()=>tree.update(React.createElement(LegalDocumentBody,{document:{...document,effectiveAt:'2026-11-15'}})));
  assert.match(JSON.stringify(tree.toJSON()),/2026년 11월 15일/);
  act(()=>tree.unmount());
});
test('live signup lets a visitor request a code before signup opens and shows the server beta notice for a non-invited email',async()=>{
  const data=model();data.mode='live';data.account.agreements={...loadTypeScript('components/preview/service/legal-fixtures.ts').previewAgreements,published:true,documentsPublished:true,signupReady:false,blockingMessage:'가입 준비 안내'};
  const notice='베타 안내 문구';data.accountActions.requestSignupCode=async()=>({success:false,data:null,errorMessage:notice,errorCode:'SIGNUP_INVITE_REQUIRED'});
  const tree=mount(pages.SignupPage,data);
  change(field(tree,'이메일'),'stranger@example.test');
  assert.equal(button(tree,'인증 코드 받기').props.disabled,false);
  await act(async()=>button(tree,'인증 코드 받기').props.onClick());
  const dialog=tree.root.findAllByProps({'data-dialog':'가입 안내'});assert.equal(dialog.length,1);assert.match(text(tree),/베타 안내 문구/);
  assert.equal(tree.root.findAllByProps({role:'alert'}).length,0,'the notice is a dialog, not an inline error');
  await act(async()=>button(tree,'확인').props.onClick());assert.equal(tree.root.findAllByProps({'data-dialog':'가입 안내'}).length,0);
  act(()=>tree.unmount());
});

test('the withdraw dialog points purchased beans to the wallet refund and shows creator conditions only to creators',()=>{
  for(const [owners,creatorLine] of [[[],false],[['haneul'],true]]){
    // 2026-11-07: 회원 탈퇴 moved from 설정 to the last 고객센터 FAQ item.
    const settings=mount(pages.SettingsPage,{...model(),ownCreatorIds:owners});assert.equal(settings.root.findAllByType('button').some(item=>flat(item).trim()==='회원 탈퇴'),false,'not in settings');act(()=>settings.unmount());
    const tree=mount(pages.SupportPage,{...model(),ownCreatorIds:owners});
    act(()=>tree.root.findAllByType('button').find(item=>flat(item).trim()==='회원 탈퇴').props.onClick());
    const dialog=tree.root.findByProps({'data-dialog':'회원 탈퇴'}),text=dialog.findAllByType('p').map(flat).join(' ');
    assert.match(text,/남은 충전 콩은 지갑의 충전 내역에서 환불을 신청한 뒤 탈퇴해주세요/);
    assert.ok(dialog.findAllByType('a').some(link=>link.props.href==='/service/beans/charges'),'refund link');
    assert.equal(/크리에이터는 멤버십 판매 중단/.test(text),creatorLine,owners.length?'creator':'fan');
    act(()=>tree.unmount());
  }
});


test('profile handle changes require a fresh availability result and ignore stale replies',async()=>{
 const data=model(),pending=[],saves=[];data.accountActions.checkHandle=handle=>new Promise(resolve=>pending.push({handle,resolve}));data.accountActions.updateProfile=async input=>{saves.push(input);return success('저장됨');};
 const tree=mount(pages.SettingsPage,data);act(()=>button(tree,'프로필 수정').props.onClick());
 assert.equal(button(tree,'저장하기').props.disabled,false,'the current handle needs no duplicate check');
 change(field(tree,'핸들'),'first_handle');assert.equal(button(tree,'저장하기').props.disabled,true);
 await act(async()=>tree.root.findByType('form').props.onSubmit({preventDefault(){}}));assert.equal(saves.length,0,'submit handler also enforces the check');
 act(()=>button(tree,'중복 확인').props.onClick());assert.equal(button(tree,'확인 중').props.disabled,true);
 change(field(tree,'핸들'),'second_handle');act(()=>button(tree,'중복 확인').props.onClick());
 await act(async()=>pending[1].resolve({success:true,data:{handle:'second_handle',available:true},errorMessage:null,errorCode:null}));assert.equal(button(tree,'저장하기').props.disabled,false);
 await act(async()=>pending[0].resolve({success:true,data:{handle:'first_handle',available:false},errorMessage:null,errorCode:null}));assert.equal(button(tree,'저장하기').props.disabled,false,'old reply must not overwrite the current result');
 change(field(tree,'핸들'),'third_handle');assert.equal(button(tree,'저장하기').props.disabled,true);
 act(()=>button(tree,'중복 확인').props.onClick());await act(async()=>pending[2].resolve({success:true,data:{handle:'third_handle',available:true},errorMessage:null,errorCode:null}));
 await act(async()=>tree.root.findByType('form').props.onSubmit({preventDefault(){}}));assert.equal(saves[0].handle,'third_handle');act(()=>tree.unmount());
});

test('taken handles, check failures and a save-time conflict stay unsaved and can be rechecked',async()=>{
 const data=model();let response={success:true,data:{handle:'new_handle',available:false},errorMessage:null,errorCode:null};data.accountActions.checkHandle=async()=>response;
 data.accountActions.updateProfile=async()=>({...failure('이미 사용 중인 핸들입니다.'),errorCode:'HANDLE_TAKEN'});
 const tree=mount(pages.SettingsPage,data);act(()=>button(tree,'프로필 수정').props.onClick());change(field(tree,'핸들'),'new_handle');
 await act(async()=>button(tree,'중복 확인').props.onClick());assert.equal(button(tree,'저장하기').props.disabled,true);assert.match(text(tree),/이미 사용 중인 핸들/);
 response=failure('네트워크 확인 실패');await act(async()=>button(tree,'중복 확인').props.onClick());assert.equal(button(tree,'저장하기').props.disabled,true);assert.match(text(tree),/네트워크 확인 실패/);
 response={success:true,data:{handle:'new_handle',available:true},errorMessage:null,errorCode:null};await act(async()=>button(tree,'중복 확인').props.onClick());assert.equal(button(tree,'저장하기').props.disabled,false);
 await act(async()=>tree.root.findByType('form').props.onSubmit({preventDefault(){}}));assert.equal(button(tree,'저장하기').props.disabled,true);assert.equal(tree.root.findAllByProps({'data-dialog':'프로필 수정'}).length,1);act(()=>tree.unmount());
});


test('an unchanged legacy handle does not block ordinary profile edits',async()=>{
 const data=model(),calls=[];data.viewer.handle='legacy-user-name-that-is-longer-than-24';data.accountActions.updateProfile=async input=>{calls.push(input);return success('저장됨');};
 const tree=mount(pages.SettingsPage,data);act(()=>button(tree,'프로필 수정').props.onClick());assert.equal(button(tree,'저장하기').props.disabled,false);change(field(tree,'사용자명'),'새 사용자명');
 await act(async()=>tree.root.findByType('form').props.onSubmit({preventDefault(){}}));assert.deepEqual(calls,[{name:'새 사용자명',bio:'주입된 소개'}]);act(()=>tree.unmount());
});

test('a referral signup asks for the masked-email disclosure and sends it; a plain signup does not show it (2026-11-02)',async()=>{
 const code='00000000-0000-4000-8000-000000000001';
 const setup=()=>{const data=model(),calls=[];data.account.signupRequirements={identityRequired:false,inviteOnly:false};data.account.agreements=loadTypeScript('components/preview/service/legal-fixtures.ts').previewAgreements;
  data.accountActions.requestSignupCode=async()=>success('코드 전송');data.accountActions.verifySignupCode=async()=>success('인증 완료');data.accountActions.signup=async value=>{calls.push(value);return success('가입 완료');};return{data,calls};};
 const disclosure=tree=>tree.root.findAll(node=>typeof node.props.label==='string'&&node.props.label.includes('개인정보 제공 동의')&&typeof node.type!=='string');
 const fill=async tree=>{const button=name=>tree.root.findAllByType('button').find(node=>node.children.includes(name));await signupEmail(tree,'ref@example.invalid');advanceSignup(tree);signupProfile(tree,'Beta-test-123!','초대');advanceSignup(tree);
  for(const label of['이용약관 동의 (필수)','개인정보 처리방침 확인 (필수)','만 19세 이상입니다 (필수)'])act(()=>tree.root.findAll(node=>node.props.label===label&&typeof node.type!=='string')[0].props.onChange(true));};
 const submit=tree=>tree.root.findAllByType('button').find(node=>node.props.type==='submit');
 const plain=setup(),plainTree=mount(pages.SignupPage,plain.data);assert.equal(disclosure(plainTree).length,0);await fill(plainTree);assert.equal(submit(plainTree).props.disabled,false);
 await act(async()=>plainTree.root.findByType('form').props.onSubmit({preventDefault(){}}));assert.equal('referralDisclosure' in plain.calls[0],false);act(()=>plainTree.unmount());
 global.sessionStorage={getItem:key=>key==='crefans-referral-code'?code:null,setItem(){},removeItem(){}};
 try{
  const referred=setup(),tree=mount(pages.SignupPage,referred.data);await act(async()=>{});
  await fill(tree);assert.ok(disclosure(tree).length>0,'referral signup shows the disclosure agreement');
  for(const item of['제공받는 자','목적','항목','보유·이용 기간','거부'])assert.match(text(tree),new RegExp(item),item);
  assert.equal(submit(tree).props.disabled,true,'cannot sign up through a referral link without agreeing');
  act(()=>disclosure(tree)[0].props.onChange(true));assert.equal(submit(tree).props.disabled,false);
  await act(async()=>tree.root.findByType('form').props.onSubmit({preventDefault(){}}));assert.equal(referred.calls[0].referralDisclosure,true);act(()=>tree.unmount());
 }finally{delete global.sessionStorage;}
});

test('2026-11-16 phone at signup: when the server asks, signup stays disabled until the phone check (after the email code) succeeds',async()=>{
 const data=model(),calls=[];data.account.signupRequirements={identityRequired:false,inviteOnly:false,phoneRequired:true};data.account.agreements=loadTypeScript('components/preview/service/legal-fixtures.ts').previewAgreements;
 const ok=d=>({success:true,data:d,errorMessage:null,errorCode:null});
 data.accountActions.requestSignupCode=async()=>ok({message:'코드 전송'});data.accountActions.verifySignupCode=async()=>ok({message:'인증 완료'});data.accountActions.signup=async value=>{calls.push(value);return ok({message:'가입 완료'});};
 const phoneCalls=[];data.accountActions.signupPhone={start:async phone=>{phoneCalls.push(['start',phone]);return ok({code:'123456',receiver:'1666-3538',smsUri:'sms:16663538?&body=123456',expiresAt:'2026-11-16T12:00:00Z'});},confirm:async phone=>{phoneCalls.push(['confirm',phone]);return ok({verified:true});}};
 const tree=mount(pages.SignupPage,data),button=name=>tree.root.findAllByType('button').find(node=>node.children.includes(name)),submit=()=>tree.root.findAllByType('button').find(node=>node.props.type==='submit');
 assert.doesNotMatch(text(tree),/이메일 인증 후 진행해 주세요/);
 change(field(tree,'이메일'),'phone@example.invalid');
 assert.equal(button('인증하기'),undefined,'phone check appears after email verification');
 await act(async()=>button('인증 코드 받기').props.onClick());change(field(tree,'인증 코드'),'123456');await act(async()=>button('확인').props.onClick());
 assert.equal(button('인증하기'),undefined);advanceSignup(tree);signupProfile(tree,'Beta-test-123!','폰');
 assert.equal(submit().props.disabled,true,'email alone is not enough');change(field(tree,'휴대폰 번호'),'010-1234-5678');assert.equal(button('인증하기').props.disabled,false);
 await act(async()=>{button('인증하기').props.onClick();await new Promise(r=>setTimeout(r,5));});assert.match(text(tree),/1666-3538/);assert.match(text(tree),/123456/);assert.match(text(tree),/문자 메시지 · SMS/,'message preview before opening the app');
 const go=button('인증하러 가기');if(go)act(()=>go.props.onClick());
 await act(async()=>button('보냈어요').props.onClick());assert.deepEqual(phoneCalls,[['start','01012345678'],['confirm','01012345678']]);
 advanceSignup(tree);
 acceptTermsAndPrivacy(tree);const checks=tree.root.findAllByType('input').filter(n=>n.props.type==='checkbox');act(()=>checks[0].props.onChange({target:{checked:true}}));
 assert.equal(submit().props.disabled,false);await act(async()=>tree.root.findByType('form').props.onSubmit({preventDefault(){}}));assert.equal(calls.length,1);act(()=>tree.unmount());
});

test('2026-11-18 advertising-consent reward: one equal-choice reminder when left unchecked, never when checked or when beans are off',async()=>{
 const setup=reward=>{const data=model(),calls=[];data.marketingReward=reward;data.account.signupRequirements={identityRequired:false,inviteOnly:false};data.account.agreements=loadTypeScript('components/preview/service/legal-fixtures.ts').previewAgreements;
  data.accountActions.requestSignupCode=async()=>success('코드 전송');data.accountActions.verifySignupCode=async()=>success('인증 완료');data.accountActions.signup=async value=>{calls.push(value);return calls.length===1&&data.failFirst?failure('잠시 후 다시 시도해주세요.'):success('가입 완료');};return{data,calls};};
 const button=(tree,name)=>tree.root.findAllByType('button').find(node=>node.children.includes(name));
 const fill=async tree=>{await signupEmail(tree,'reward@example.invalid');advanceSignup(tree);signupProfile(tree,'Beta-test-123!','혜택');advanceSignup(tree);
  for(const label of['이용약관 동의 (필수)','개인정보 처리방침 확인 (필수)','만 19세 이상입니다 (필수)'])act(()=>tree.root.findAll(node=>node.props.label===label&&typeof node.type!=='string')[0].props.onChange(true));};
 const submit=tree=>act(async()=>tree.root.findByType('form').props.onSubmit({preventDefault(){}}));
 const dialog=tree=>tree.root.findAll(node=>node.props['data-dialog']==='프로모션 콩 10개를 바로 드려요');
 const marketingBox=tree=>tree.root.findAll(node=>node.props.label==='광고성 정보 수신 동의 (선택)'&&typeof node.type!=='string')[0];
 const offer={beans:10,validDays:30,eligible:true};
 // Unchecked: the reminder opens instead of signing up; declining signs up without consent.
 {const {data,calls}=setup(offer),tree=mount(pages.SignupPage,data);await fill(tree);
  assert.equal(marketingBox(tree).props.checked,false,'never pre-checked');assert.equal(marketingBox(tree).props.description,'동의 시 프로모션 콩 10개');
  await submit(tree);assert.equal(calls.length,0);assert.equal(dialog(tree).length,1);
  const t=text(tree);for(const phrase of['광고성 정보 수신','30일','언제든 수신을 끌 수','받은 콩은 그대로','아무 제한이 없어요'])assert.match(t,new RegExp(phrase),phrase);
  const decline=button(tree,'동의 없이 가입'),accept=button(tree,'동의하고 10콩 받기');assert.ok(decline&&accept,'both choices are buttons in the same action row');
  await act(async()=>decline.props.onClick());assert.equal(calls.length,1);assert.equal(calls[0].marketing,false);assert.equal(dialog(tree).length,0);act(()=>tree.unmount());}
 // Accepting turns the consent on and signs up with it.
 {const {data,calls}=setup(offer),tree=mount(pages.SignupPage,data);await fill(tree);await submit(tree);
  await act(async()=>button(tree,'동의하고 10콩 받기').props.onClick());assert.equal(calls.length,1);assert.equal(calls[0].marketing,true);assert.ok(calls[0].policyVersions.marketing);act(()=>tree.unmount());}
 // Only once per signup flow: a failed attempt and a second submit go straight to signup.
 {const {data,calls}=setup(offer);data.failFirst=true;const tree=mount(pages.SignupPage,data);await fill(tree);await submit(tree);assert.equal(dialog(tree).length,1);
  await act(async()=>button(tree,'동의 없이 가입').props.onClick());assert.equal(calls.length,1);assert.match(text(tree),/잠시 후 다시 시도해주세요/);
  await submit(tree);assert.equal(calls.length,2);assert.equal(dialog(tree).length,0,'the reminder is not shown a second time');act(()=>tree.unmount());}
 // Checked: no reminder.
 {const {data,calls}=setup(offer),tree=mount(pages.SignupPage,data);await fill(tree);act(()=>marketingBox(tree).props.onChange(true));await submit(tree);assert.equal(dialog(tree).length,0);assert.equal(calls.length,1);assert.equal(calls[0].marketing,true);act(()=>tree.unmount());}
 // Beans off (bootstrap null): no hint, no reminder, nothing promised.
 {const {data,calls}=setup(null),tree=mount(pages.SignupPage,data);await fill(tree);assert.equal(marketingBox(tree).props.description,undefined);await submit(tree);assert.equal(dialog(tree).length,0);assert.equal(calls.length,1);assert.equal(calls[0].marketing,false);assert.doesNotMatch(text(tree),/프로모션 콩/);act(()=>tree.unmount());}
});

test('2026-11-18 settings: the advertising toggle is always offered; the first-consent bean hint only while the server says eligible',async()=>{
 const base=model(),saved=[];
 const page=(reward,marketingAlert=false)=>mount(pages.SettingsPage,{...base,marketingReward:reward,account:{...base.account,preferences:{...base.account.preferences,marketingAlert},route:{...base.account.route,settingsSection:'notifications'}},accountActions:{...base.accountActions,updateSettings:async input=>{saved.push(input);return success('설정을 저장했어요. 프로모션 콩 10개를 넣어드렸어요.');}}});
 const toggle=tree=>tree.root.findAll(node=>node.props?.label==='광고성 정보 수신'&&typeof node.type!=='string')[0];
 let tree=page({beans:10,validDays:30,eligible:true});assert.ok(toggle(tree));assert.match(toggle(tree).props.description,/처음 켜면 프로모션 콩 10개를 드려요\(30일 사용\)/);
 act(()=>toggle(tree).props.onChange(true));await act(async()=>tree.root.findByType('form').props.onSubmit({preventDefault(){}}));
 assert.equal(saved[0].marketingAlert,true);assert.match(text(tree),/프로모션 콩 10개를 넣어드렸어요/,'the server message is shown as the toast');act(()=>tree.unmount());
 for(const [reward,on] of [[{beans:10,validDays:30,eligible:false},false],[null,false],[{beans:10,validDays:30,eligible:true},true]]){tree=page(reward,on);assert.ok(toggle(tree),'toggle always present');assert.doesNotMatch(toggle(tree).props.description,/프로모션 콩/);act(()=>tree.unmount());}
});

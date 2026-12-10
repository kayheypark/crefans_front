const test=require('node:test'),assert=require('node:assert/strict'),React=require('react');
const {create,act}=require('react-test-renderer'),{loadTypeScript}=require('./load-typescript.cjs');
const {UnreadBadge}=loadTypeScript('components/ui/UnreadBadge.tsx');
const loadShell=()=>loadTypeScript('components/crefans/ServiceShell.tsx',{'next/link':({children,...props})=>React.createElement('a',props,children),'./PullToRefresh':{PullToRefresh:()=>null,isPullRefreshPage:()=>false},'./Brand':{Brand:()=>null},'./ServiceLinks':{ServiceLinks:()=>null},'./HeaderAccountMenu':{HeaderAccountMenu:()=>null},'./NavigationIcon':{NavigationIcon:()=>null,NavigationAvatar:()=>null},'./CommentComposer':{CommentDock:()=>null,CommentDockProvider:({children})=>children}}).default;
test('unread badge hides zero and caps only its visible count above99',()=>{
 for(const[count,text]of [[0,null],[1,'1'],[9,'9'],[99,'99'],[100,'99+'],[150,'99+']]){
  let tree;act(()=>{tree=create(React.createElement(UnreadBadge,{count}));});
  const node=tree.toJSON();if(text===null)assert.equal(node,null);else{assert.equal(node.children.join(''),text);assert.equal(node.props['aria-hidden'],'true');}act(()=>tree.unmount());
 }
});
test('menus show 상점 instead of 메시지; the notification badge counts unread notifications plus incoming messages; updates after read and logout',()=>{
 const previous=global.window;global.window={matchMedia:()=>({matches:false})};
 const Shell=loadShell();
 let tree;const model={signedIn:true,read:['read'],viewer:{name:'팬'},basePath:'/preview',data:{notifications:[{id:'read'},{id:'new'}]},account:{route:{}},accountActions:{logout:async()=>({success:true,data:{message:''}})},messagesByCreator:{a:[{mine:false,unread:true},{mine:true,unread:true},{mine:false,unread:false}],b:[{mine:false,unread:true}]}};
 const render=(active='feed')=>React.createElement(Shell,{model,active},null);
 const links=path=>tree.root.findAllByType('a').filter(x=>x.props.href===`/preview/${path}`);
 const menu=name=>tree.root.findByProps({'aria-label':name}).findAllByType('a').map(a=>a.props.href);
 try{
  act(()=>{tree=create(render());});
  for(const name of ['사이드 메뉴','하단 메뉴'])assert.deepEqual(menu(name),['/preview/feed','/preview/explore','/preview/shop','/preview/notifications','/preview/me'],name);
  assert.equal(links('messages').length,0,'no menu entry opens messages');
  for(const n of links('shop'))assert.equal(n.props['aria-label'],'상점');
  assert.equal(links('notifications').length,3,'header bell + two menus');for(const n of links('notifications'))assert.equal(n.props['aria-label'],'알림, 읽지 않은 3개');
  model.messagesByCreator={a:Array.from({length:125},()=>({mine:false,unread:true}))};act(()=>tree.update(render()));for(const n of links('notifications')){assert.equal(n.props['aria-label'],'알림, 읽지 않은 126개');assert.equal(n.findByProps({'aria-hidden':'true'}).children.join(''),'99+');}
  model.read=['read','new'];model.messagesByCreator={a:[{mine:false,unread:false}]};act(()=>tree.update(render()));for(const n of links('notifications'))assert.equal(n.findAllByProps({'aria-hidden':'true'}).length,0);
  // The message screen belongs to the notification center: 알림 stays the current menu there; 상점 is current on the shop.
  act(()=>tree.update(render('messages')));for(const n of links('notifications').slice(1))assert.equal(n.props['aria-current'],'page');
  act(()=>tree.update(render('shop')));for(const n of links('shop'))assert.equal(n.props['aria-current'],'page');for(const n of links('notifications'))assert.equal(n.props['aria-current'],undefined);
  model.signedIn=false;model.read=[];model.messagesByCreator={a:[{mine:false,unread:true}]};act(()=>tree.update(render()));for(const n of links('notifications'))assert.equal(n.findAllByProps({'aria-hidden':'true'}).length,0);
 }finally{if(tree)act(()=>tree.unmount());global.window=previous;}
});
test('home reselect scrolls the active mobile or desktop viewport and other screens keep their home link',()=>{
 const previous=global.window, calls=[];
 let mobile=true, reduced=false, tree;
 global.window={matchMedia:q=>({matches:q.includes('max-width')?mobile:reduced}),scrollTo:o=>calls.push(['window',o])};
 const Shell=loadShell();
 const model={basePath:'/service',signedIn:false,data:{notifications:[]}};
 const render=active=>React.createElement(Shell,{model,active});
 const homes=()=>tree.root.findAllByType('a').filter(n=>n.props['aria-label']==='홈');
 try{
  act(()=>{tree=create(render('feed'),{createNodeMock:n=>n.props['data-service-scroll']!==undefined?{scrollTo:o=>calls.push(['feed',o])}:null});});
  calls.length=0;
  let prevented=0;
  assert.equal(homes().length,2);
  homes()[1].props.onNavigate({preventDefault:()=>prevented++});
  mobile=false;reduced=true;
  homes()[0].props.onNavigate({preventDefault:()=>prevented++});
  assert.equal(prevented,2);
  assert.deepEqual(calls,[['feed',{top:0,behavior:'smooth'}],['window',{top:0,behavior:'instant'}]]);
  act(()=>tree.update(render('explore')));
  for(const link of homes()){assert.equal(link.props.onNavigate,undefined);assert.equal(link.props.href,'/service/feed');}
 }finally{if(tree)act(()=>tree.unmount());global.window=previous;}
});

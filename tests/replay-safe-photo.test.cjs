const test=require('node:test'),assert=require('node:assert/strict'),React=require('react'),{renderToStaticMarkup}=require('react-dom/server');
const {loadTypeScript}=require('./load-typescript.cjs');
const {ReplaySafePhoto}=loadTypeScript('components/crefans/studio/ReplaySafePhoto.tsx',{'@/lib/analytics/posthog':{REPLAY_BLOCK_CLASS:'ph-no-capture'}});
test('live original is selected independently of the recorder fallback; private source is blocked in replay',()=>{
 const tree=ReplaySafePhoto({src:'/api/v1/media/test/file',alt:'원본',className:'preview'}),[source,img]=tree.props.children.filter(Boolean);
 assert.equal(tree.type,'picture');assert.equal(tree.props.style.display,'contents');assert.equal(source.type,'source');assert.equal(source.props.srcSet,'/api/v1/media/test/file');assert.equal(source.props.className,'ph-no-capture');assert.equal(img.type,'img');assert.equal(img.props.src,source.props.srcSet);assert.equal(img.props.alt,'원본');assert.equal(img.props.className,'preview');
 // Simulate the recorder changing only img.src. The selected live picture source stays original.
 const recorded=React.cloneElement(img,{src:'data:image/jpeg;base64,low'});assert.notEqual(recorded.props.src,source.props.srcSet);assert.match(renderToStaticMarkup(tree),/<source[^>]*ph-no-capture[^>]*srcSet=/);
});

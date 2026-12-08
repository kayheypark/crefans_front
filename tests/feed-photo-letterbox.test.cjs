const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),{loadTypeScript}=require('./load-typescript.cjs');
const M=loadTypeScript('lib/crefans/post-media.ts');

// 2026-12-08: a 1496×3547 guest photo lost the face at the top of the feed card; photos cropped by more than 10% are letterboxed.
test('feed photos cropped by more than 10% are letterboxed; ordinary portrait and landscape photos keep the cover crop',()=>{
 assert.ok(M.feedPhotoCrop(1496,3547)>0.24,'the reported photo loses about a quarter of its height');
 assert.equal(M.feedPhotoLetterbox(1496,3547),true);
 for(const [w,h] of [[1200,1600],[1080,1350],[1080,1920],[1000,1000],[1250,1000]])assert.equal(M.feedPhotoLetterbox(w,h),false,`${w}×${h} fits without a 10% crop`);
 assert.equal(M.feedPhotoLetterbox(1000,1975),false,'just under the 10% tall-crop limit');
 assert.equal(M.feedPhotoLetterbox(1000,1990),true,'just over the 10% tall-crop limit');
 assert.equal(M.feedPhotoLetterbox(2000,1000),true,'a 2:1 panorama would lose 37.5% at the sides');
 assert.equal(M.feedPhotoLetterbox(0,0),false,'unknown size keeps the default');
});

test('fitFeedPhoto marks only loaded photos and clears the mark when the photo changes',()=>{
 const img={complete:true,naturalWidth:1496,naturalHeight:3547,dataset:{}};
 M.fitFeedPhoto(img);assert.equal(img.dataset.letterbox,'true');
 Object.assign(img,{naturalWidth:1200,naturalHeight:1600});M.fitFeedPhoto(img);assert.equal(img.dataset.letterbox,undefined);
 const loading={complete:false,naturalWidth:0,naturalHeight:0,dataset:{}};M.fitFeedPhoto(loading);assert.equal(loading.dataset.letterbox,undefined);
 M.fitFeedPhoto(null);
});

test('feed images use the fit handler and the letterbox style shows the whole photo',()=>{
 const page=fs.readFileSync('components/crefans/SocialPages.tsx','utf8'),css=fs.readFileSync('components/crefans/social.module.css','utf8');
 assert.equal((page.match(/ref=\{fitFeedPhoto\} onLoad=\{event=>fitFeedPhoto\(event\.currentTarget\)\} className=\{s\.postImage\}/g)||[]).length,2,'single photo and gallery slides');
 assert.match(css,/\.mediaWrap \.postImage\[data-letterbox\]\{object-fit:contain;/);
});

import type {Post,PostMediaItem} from '@/types/crefans';

/** Explicit media (including an empty list) takes precedence over the legacy cover. */
export function getPostMedia(post:Post):PostMediaItem[]{
  return post.media??(post.image?[{type:'image',url:post.image}]:[]);
}

/** 2026-12-08 user request: the feed box shows a photo between 1.25:1 (min height 80% of width) and 9:16 (max height 16/9 of width)
 *  and crops anything beyond. A very tall photo (e.g. 1496×3547) lost the face at the top, so once cover would cut away more than
 *  FEED_LETTERBOX_CROP of the photo, the whole photo is shown with bars instead. */
export const FEED_LETTERBOX_CROP=0.1;
export function feedPhotoCrop(width:number,height:number){
  if(!(width>0&&height>0))return 0;
  const ratio=height/width;
  return ratio>16/9?1-(16/9)/ratio:ratio<0.8?1-ratio/0.8:0;
}
export const feedPhotoLetterbox=(width:number,height:number)=>feedPhotoCrop(width,height)>FEED_LETTERBOX_CROP;
/** Use as both ref and onLoad target: a cached photo can finish loading before hydration attaches onLoad. */
export function fitFeedPhoto(img:HTMLImageElement|null){
  if(!img||!img.complete||!img.naturalWidth)return;
  if(feedPhotoLetterbox(img.naturalWidth,img.naturalHeight))img.dataset.letterbox='true';else delete img.dataset.letterbox;
}

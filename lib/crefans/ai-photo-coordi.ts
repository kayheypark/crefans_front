import {costumeCoordiStyle} from './ai-photo-coordi-style';
import {aiPhotoCostumeAvailable,aiPhotoCostumes} from './ai-photo-costumes';
import {aiPhotoPresetText} from './ai-photo';
export const coordiStyles=['오피스룩','럭셔리','데일리','짐웨어'] as const;
const originalSets=[
 {id:35, name:"블랙 시어 랩 셋업", items:"시어 셔츠 · 블랙 이너 · 랩 미니", style:"럭셔리", outfit:"얇은 한 겹의 검정 시어 셔츠로 양팔과 허리의 피부톤이 뚜렷하게 비치고, 안쪽의 불투명한 검정 크롭 이너 윤곽이 선명한 코디. 칼라와 단추 여밈, 팔꿈치까지 걷은 커프스는 짙은 검정. 셔츠는 아이보리 하이웨이스트 랩 미니스커트 안으로 넣고, 스커트 앞면은 사선으로 겹쳐지며 자연스럽게 주름지는 디자인"},
 {id:11, name:"시어 셔츠 미니", style:"오피스룩", outfit:"하늘색 시어 셔츠와 같은 색 이너, 차콜 펜슬 미니스커트, 검정 슬링백"},
 {id:12, name:"백리스 블랙 드레스", style:"럭셔리", outfit:"등이 U자로 파인 검정 오프숄더 긴팔 미니드레스와 검정 힐"},
 {id:13, name:"블랙 러닝 쇼츠", style:"짐웨어", outfit:"검정 크롭 러닝 탱크톱, 옆트임 러닝 쇼츠와 흰 운동화"},
 {id:14, name:"리본 발레코어", style:"데일리", outfit:"연분홍 랩 니트, 아이보리 플레어 미니스커트와 리본 플랫슈즈"},
 {id:15, name:"차콜 베스트 수트", style:"오피스룩", outfit:"차콜 민소매 단추 베스트, 같은 색 와이드 슬랙스와 검정 펌프스"},
 {id:16, name:"버건디 새틴 슬립", style:"럭셔리", outfit:"드레이프 네크라인과 옆트임이 있는 버건디 새틴 슬립 미디드레스와 버건디 힐"},
 {id:17, name:"그린 테니스", style:"짐웨어", outfit:"딥그린 민소매 폴로, 아이보리 플리츠 미니와 흰 테니스화"},
 {id:18, name:"아이보리 원숄더 데님", style:"데일리", outfit:"아이보리 원숄더 긴팔 니트, 워싱 블루 부츠컷 데님과 갈색 앵클부츠"},
 {id:19, name:"핑크 트위드", style:"오피스룩", outfit:"연분홍 트위드 크롭 재킷과 같은 색 미니스커트, 아이보리 펌프스"},
 {id:20, name:"미드나이트 홀터", style:"럭셔리", outfit:"미드나이트 네이비 홀터넥 와이드 점프수트와 실버 힐"},
 {id:21, name:"라벤더 요가", style:"짐웨어", outfit:"라벤더 볼레로와 크롭 탱크톱, 같은 색 플레어 요가 팬츠와 흰 미끄럼방지 양말"},
 {id:22, name:"스웨이드 미니", style:"데일리", outfit:"아이보리 반소매 꽈배기 니트, 밤색 스웨이드 A라인 미니와 브라운 롱부츠"},
 {id:23, name:"스트라이프 셔츠 원피스", style:"오피스룩", outfit:"블루 스트라이프 벨티드 셔츠 미니 원피스와 흰 슬링백"},
 {id:24, name:"샴페인 새틴 투피스", style:"럭셔리", outfit:"샴페인 골드 새틴 캐미솔과 같은 색 바이어스 롱스커트, 금빛 샌들"},
 {id:25, name:"코랄 바이커", style:"짐웨어", outfit:"코랄 집업 크롭 재킷, 차콜 바이커 쇼츠와 흰 러닝화"},
 {id:26, name:"인디고 데님 미니", style:"데일리", outfit:"레몬색 반소매 카디건, 인디고 데님 미니스커트와 흰 캔버스화"},
 {id:27, name:"크림 페플럼", style:"오피스룩", outfit:"크림색 허리 절개 페플럼 재킷, 초콜릿색 펜슬 미디스커트와 브라운 힐"},
 {id:28, name:"에메랄드 원숄더", style:"럭셔리", outfit:"에메랄드색 원숄더 드레이프 롱드레스와 금빛 스트랩 힐"},
 {id:29, name:"아이스블루 트랙", style:"짐웨어", outfit:"아이스블루 크롭 바람막이, 흰 탱크톱과 네이비 스트레이트 트랙팬츠, 실버 운동화"},
 {id:30, name:"체리 깅엄", style:"데일리", outfit:"체리색 잔체크 스퀘어넥 민소매 미니 원피스와 흰 메리제인"},
 {id:31, name:"도브 그레이 수트", style:"오피스룩", outfit:"밝은 회색 반소매 테일러드 재킷, 흰 이너, 같은 회색 버뮤다 쇼츠와 검정 로퍼"},
 {id:32, name:"펄 케이프 미니", style:"럭셔리", outfit:"한쪽 어깨에서 길게 떨어지는 케이프가 달린 진주빛 아이보리 미니드레스와 실버 힐"},
 {id:33, name:"플럼 필라테스", style:"짐웨어", outfit:"플럼색 스퀘어넥 민소매 쇼트 유니타드와 연회색 레그워머, 흰 그립 양말"},
 {id:34, name:"버터 옐로 피크닉", style:"데일리", outfit:"버터 옐로 홀터 블라우스, 아이보리 와이드 리넨 팬츠와 탄색 플랫 샌들"},
 {id:1, name:"차콜 셔링 미니", items:"셔링 원피스 · 롱부츠", style:"럭셔리", outfit:"스퀘어넥 차콜 골지 긴팔 셔링 미니 원피스와 검정 가죽 롱부츠"},
 {id:2, name:"아쿠아 크롭 셔츠", items:"셔츠 · 이너 · 스커트 · 스니커즈", style:"데일리", outfit:"연한 아쿠아 크롭 셔츠를 열어 입고 아이보리 골지 이너, 검정 A라인 미니스커트, 흰 스니커즈"},
 {id:3, name:"모노 타이", items:"셔츠 · 타이 · 플리츠 스커트 · 로퍼", style:"오피스룩", outfit:"아이보리 긴팔 셔츠, 가느다란 검정 타이, 검정 플리츠 미니스커트와 검정 로퍼"},
 {id:4, name:"세이지 오프듀티", items:"카디건 · 탱크톱 · 데님 · 스니커즈", style:"데일리", outfit:"연한 세이지색 크롭 카디건, 크림 탱크톱, 워싱 와이드 데님과 흰 스니커즈"},
 {id:5, name:"코발트 트랙", items:"집업 · 쇼츠 · 러닝화", style:"짐웨어", outfit:"아이보리 옆선이 들어간 코발트 집업과 같은 색 러닝 쇼츠, 실버 러닝화"},
 {id:6, name:"블랙 랩", items:"랩 블라우스 · 슬랙스 · 슬링백", style:"오피스룩", outfit:"검정 랩 블라우스와 같은 색 스트레이트 슬랙스, 검정 슬링백"},
 {id:7, name:"체리 벨벳", items:"벨벳 재킷 · 플레어 스커트 · 앵클부츠", style:"럭셔리", outfit:"체리색 벨벳 쇼트 재킷과 같은 색 플레어 미니스커트, 버건디 앵클부츠"},
 {id:8, name:"파우더 리본", items:"니트 · 미디스커트 · 메리제인", style:"데일리", outfit:"리본 장식 파우더블루 반소매 니트, 아이보리 미디스커트와 메리제인"},
 {id:9, name:"샌드 유틸리티", items:"재킷 · 탱크톱 · 카고팬츠 · 워커", style:"데일리", outfit:"샌드색 유틸리티 재킷, 흰 탱크톱, 올리브 카고팬츠와 토프 워커"},
 {id:10, name:"테라코타 홀터", items:"홀터톱 · 랩스커트 · 샌들", style:"럭셔리", outfit:"테라코타 홀터톱과 같은 색 미디 랩스커트, 황갈색 플랫 샌들"}
].map(set=>({...set,items:set.items??set.outfit,image:`/brand/ai-photo/coordi/look-${set.id}${set.id >= 11 && set.id <= 35 ? '-portrait' : ''}.webp`,prompt:`사진에 보이는 의상을 다음 코디 세트로 바꿔줘. ${set.outfit}. 원래 구도와 인물 비율을 유지하고 프레임 안에 보이는 부위만 적용해줘.`}));
export const coordiCostumes=aiPhotoCostumes.filter(item=>costumeCoordiStyle(item.id,item.category));
const referencedSets=coordiCostumes.map(item=>({id:item.id,name:item.name,items:item.detail,style:costumeCoordiStyle(item.id,item.category)!,image:item.image,prompt:aiPhotoPresetText(item.prompt)}));
export const coordiSets=[...referencedSets.filter(set=>set.style!=='짐웨어'),...originalSets,...referencedSets.filter(set=>set.style==='짐웨어')];

// 2026-12-07 user ("코디는 현재 여성 밖에 없는데 남성도 선택 가능한 옷이라고 되어 있음"): original sets (numeric id) are women's looks;
// coordi made from catalog costumes keep that costume's gender tag. Drives both the badge and which target gender sees the set.
export function coordiGender(id:string|number):'female'|'male'|'both'{
 if(typeof id==='number')return 'female';
 const female=aiPhotoCostumeAvailable({id},'female'),male=aiPhotoCostumeAvailable({id},'male');
 return female&&male?'both':female?'female':'male';
}
export function coordiAvailable(id:string|number,targetGender?:string){const gender=coordiGender(id);return gender==='both'||(gender==='female'?targetGender!=='male':targetGender!=='female');}

export function coordiCatalogId(id:string|number){return typeof id==='string'?id:`coordi-${id}`;}

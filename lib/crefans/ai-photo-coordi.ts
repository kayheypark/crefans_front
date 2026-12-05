import {aiPhotoCostumes} from './ai-photo-costumes';
import {aiPhotoPresetText} from './ai-photo';
export const coordiStyles=['오피스룩','럭셔리','데일리','짐웨어'] as const;
const originalSets=[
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
].map(set=>({...set,image:`/brand/ai-photo/coordi/look-${set.id}.webp`,prompt:`사진에 보이는 의상을 다음 코디 세트로 바꿔줘. ${set.outfit}. 원래 구도와 인물 비율을 유지하고 프레임 안에 보이는 부위만 적용해줘.`}));
export const gymwearSets=aiPhotoCostumes.filter(item=>item.category==='gymwear');
export const coordiSets=[...originalSets,...gymwearSets.map(item=>({id:item.id,name:item.name,items:item.detail,style:'짐웨어',image:item.image,prompt:aiPhotoPresetText(item.prompt)}))];

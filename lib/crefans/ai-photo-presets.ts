import {hairColor,hairStyles,hairIcon,hairPartFor,hairStyleImage,type HairPart} from './ai-photo-hair';
import {aiPhotoReleaseIsNew} from './ai-photo-new';
import {aiPhotoBackgrounds,aiPhotoBackgroundId} from './ai-photo-backgrounds';
import {aiPhotoMaleBodyControls,aiPhotoBodyPrompt,aiPhotoPresetText} from './ai-photo';
import {aiPhotoOutfits,aiPhotoOutfitByPrompt,aiPhotoOutfitImage,type AiPhotoOutfitPart} from './ai-photo-outfits';
import type {AiPhotoKind} from '@/types/crefans-studio-management';
import {aiPhotoSortByUsage} from './ai-photo-popularity';

// 메이크업 카드: 생성 문구·제목·카드 사진의 제작 성별·파일을 한곳에 둔다(2026-11-15).
// 여성은 사용자가 고른 하얀 코스어 화장 가상 모델(v2), 남성은 기본 4종만(기존 남성 6종은 사용자 지시로 삭제, 추후 추가 예정).
export type AiPhotoMakeup={prompt:string;title:string;gender:'female'|'male';image:string;isNew?:boolean};
export const aiPhotoMakeups:readonly AiPhotoMakeup[]=[
 {prompt:"입술을 자연스러운 코랄 톤으로 바꿔줘.",title:"코랄 립",gender:'female',image:'makeup-01-v2'},
 {prompt:"눈화장은 부드러운 브라운 톤으로 해줘.",title:"브라운 아이",gender:'female',image:'makeup-03-v2'},
 {prompt:"메이크업의 반짝임을 조금 줄여줘.",title:"펄 줄이기",gender:'female',image:'makeup-05-v2'},
 {prompt:"눈썹을 원래 모양에 맞게 자연스럽게 정리해줘.",title:"자연스러운 눈썹",gender:'female',image:'makeup-07-v2'},
 {prompt:"눈가에 과하지 않은 음영을 더해줘.",title:"은은한 음영",gender:'female',image:'makeup-09-v2'},
 {prompt:"진한 색조를 줄이고 일상 메이크업처럼 해줘.",title:"데일리 메이크업",gender:'female',image:'makeup-11-v2'},
 {prompt:"눈 밑부터 콧등까지 분홍 블러셔를 넓게 펴 바른 숙취 메이크업으로 바꿔줘.",title:"숙취 블러셔",gender:'female',image:'makeup-13-v2'},
 {prompt:"위아래 속눈썹을 또렷하게 살려 맑고 큰 눈매의 인형 같은 메이크업으로 바꿔줘.",title:"인형 메이크업",gender:'female',image:'makeup-14-v2'},
 {prompt:"눈 밑에 붉은 분홍 음영과 살짝 처진 아이라인을 넣고 입술은 촉촉하게 해서 지뢰계 메이크업으로 바꿔줘.",title:"지뢰계 메이크업",gender:'female',image:'makeup-15-v2'},
 {prompt:"피부를 뽀얗고 매끈한 매트 베이스로 정돈하고 아랫속눈썹을 그려 애니 코스프레 메이크업으로 바꿔줘.",title:"코스프레 베이스",gender:'female',image:'makeup-16-v2'},
 {prompt:"한쪽 볼에 작은 별 모양 페이스 스티커를 붙여줘.",title:"별 페이스 스티커",gender:'female',image:'makeup-17-v2'},
 {prompt:"양 볼에 가는 고양이 수염 무늬를 그려줘.",title:"고양이 수염 페인팅",gender:'female',image:'makeup-18-v2'},
 {prompt:"눈꼬리 쪽에 붉은 아이섀도를 번지듯 발라 또렷한 눈매로 바꿔줘.",title:"레드 아이섀도",gender:'female',image:'makeup-19-v2'},
 {prompt:"애교살에 은은한 글리터와 하이라이트를 더해줘.",title:"애교살 글리터",gender:'female',image:'makeup-20-v2'},
 {prompt:"입술 안쪽부터 번지는 그라데이션 틴트 립으로 바꿔줘.",title:"그라데이션 립",gender:'female',image:'makeup-21-v2'},
 {prompt:"한쪽 눈 밑에 작은 점을 찍어 포인트를 줘.",title:"눈 밑 점",gender:'female',image:'makeup-22-v2'},
 {prompt:"피부를 밝고 매끈한 하얀 매트 베이스로 정돈해 코스프레용 하얀 얼굴로 바꿔줘.",title:"하얀 피부 베이스",gender:'male',image:'makeup-male-01-v1'},
 {prompt:"잡티와 홍조를 자연스럽게 가려 피부 톤을 고르게 정돈해줘.",title:"피부 톤 정돈",gender:'male',image:'makeup-male-02-v1'},
 {prompt:"눈썹을 깔끔하고 또렷하게 다듬어줘.",title:"눈썹 정리",gender:'male',image:'makeup-male-03-v1'},
 {prompt:"입술 색을 건강한 자연 톤으로 정돈하고 촉촉하게 해줘.",title:"입술 정돈",gender:'male',image:'makeup-male-04-v1'},
 {prompt:"원래 얼굴형과 피부 톤은 유지하고, 눈 앞머리와 눈두덩에 실버 펄을 얹어줘. 검은 아이라인은 눈꼬리 밖으로 길게 빼고 속눈썹은 가닥씩 살려줘. 눈 밑에서 광대 위까지 쿨핑크 블러셔를 넓게 펴고 입술은 촉촉한 로즈핑크 글로스로 마무리해줘.",title:"도우인 쿨핑크",gender:'female',image:'makeup-23-v2'},
 {prompt:'눈 앞머리에서 눈 밑 안쪽까지 가늘게 진주빛 펄을 얹고 검은 아이라인을 눈꼬리 바깥으로 길게 빼줘. 아래 속눈썹을 가닥씩 살리고 볼에는 연한 장밋빛, 입술에는 옅은 핑크 글로스를 더해줘. 눈 크기와 얼굴형은 유지해줘.',title:'펄 언더라인',gender:'female',image:'makeup-24-v1'}
];

// 편집 가능한 제안 문구. 탐색/선택만으로는 생성 요청을 보내지 않는다.
export const aiPhotoComicWorldPreset='배경을 높은 트러스 천장과 동인 부스가 있는 서코 실내 행사장 분위기로 바꿔줘.';
export const aiPhotoNeutralExpressionPreset='미소 없이 입을 자연스럽게 다물고 얼굴에 힘을 뺀 무표정으로 바꿔줘.';
export const AI_PHOTO_PRESET_PAGE_SIZE=9;
export const aiPhotoPresets:Record<AiPhotoKind,readonly string[]>={
"camera": ["카메라를 눈높이에 두고 정면에서 촬영한 구도로 바꿔줘.", "카메라를 낮게 두고 살짝 올려다보는 로우 앵글로 바꿔줘.", "카메라를 높게 두고 살짝 내려다보는 하이 앵글로 바꿔줘.", "얼굴과 어깨를 담는 클로즈업 구도로 바꿔줘.", "허리 위 상반신을 담는 구도로 바꿔줘.", "머리부터 발끝까지 잘리지 않는 전신 구도로 바꿔줘.", "카메라를 인물의 뒤쪽 45도 눈높이에 두고 머리부터 발끝까지 담는 전신 구도로 바꿔줘.", "카메라를 인물의 옆쪽 눈높이에 두고 옆모습을 머리부터 발끝까지 담는 전신 구도로 바꿔줘.", "카메라를 눈높이에 두고 얼굴과 양쪽 어깨가 중심이 되는 타이트한 상반신 구도로 바꿔줘."],
"lens": ["스마트폰 전면 카메라로 정면 셀카를 찍은 구도로 바꿔줘. 팔을 뻗어 촬영한 자연스러운 가까운 거리와 가벼운 광각 느낌을 표현하고 얼굴이 중심에 오게 해줘. 거울은 추가하지 마.", "거울 앞에서 휴대폰을 들고 찍은 거울 셀카로 바꿔줘. 휴대폰과 자연스러운 거울 반사가 보이게 하되 얼굴을 과도하게 가리지 말고 인물과 손이 중복되지 않게 해줘.", "다른 사람이 DSLR로 촬영한 자연스러운 인물 사진 느낌으로 바꿔줘. 눈높이의 자연스러운 원근감, 또렷한 인물과 적당한 배경 흐림을 표현해줘. 촬영 장비는 화면에 추가하지 마.", "다른 사람이 먼 거리에서 대형 망원렌즈로 촬영한 인물 사진 느낌으로 바꿔줘. 얼굴 비율은 자연스럽게 유지하고 망원 특유의 압축된 거리감과 크게 흐려진 배경을 표현해줘. 촬영 장비는 화면에 추가하지 마."],
"body": ["가슴 크기를 조금 작게 자연스럽게 보정해줘. 옷은 입은 상태로 유지해줘.", "가슴 크기를 조금 크게 자연스럽게 보정해줘. 옷은 입은 상태로 유지해줘.", "힙 크기를 조금 작게 자연스럽게 보정해줘. 옷은 입은 상태로 유지해줘.", "힙 크기를 조금 크게 자연스럽게 보정해줘. 옷은 입은 상태로 유지해줘.", "전신의 키 비율을 조금 작아 보이게 자연스럽게 보정해줘.", "전신의 키 비율을 조금 커 보이게 자연스럽게 보정해줘."],
 "outfit": aiPhotoOutfits.map(item=>item.prompt),
 "contacts":["양쪽 홍채에 은은한 블루 그레이 컬러렌즈를 적용해줘. 홍채 무늬와 동공, 흰자, 시선과 눈 크기는 원래대로 유지해줘."],
 "skin":[
  '피부 결은 살리면서 광대와 이마에 촉촉하고 부드러운 물광을 더해줘.',
  '보이는 피부에 투명한 바디 오일을 얇게 바른 듯 선명한 하이라이트를 더해줘.',
  '보이는 피부에 불투명한 흰색 바디페인트를 칠해줘. 얼굴의 이목구비와 옷은 유지해줘.',
  '보이는 피부에 불투명한 검정 바디페인트를 칠해줘. 얼굴의 이목구비와 옷은 유지해줘.',
  '보이는 피부에 빛이 반사되는 메탈릭 은색 바디페인트를 칠해줘. 얼굴의 이목구비와 옷은 유지해줘.',
  '얼굴부터 손발까지 보이는 피부 전체를 불투명한 메탈릭 금색 바디페인트로 덮어줘. 얼굴의 이목구비와 옷은 유지해줘.',
 ],
 "makeup": aiPhotoMakeups.map(item=>item.prompt),
 hair:hairStyles.map(style=>style.prompt),
 "expression": [
  aiPhotoNeutralExpressionPreset,
  "치아가 살짝 보이게 밝게 웃어줘.",
  "입을 다문 은은한 미소로 바꿔줘.",
  "눈웃음이 자연스럽게 보이게 해줘.",
  "입꼬리를 살짝 올려 편안한 표정으로 바꿔줘.",
  "놀란 듯 눈을 살짝 크게 뜬 표정으로 바꿔줘.",
  "한쪽 눈을 자연스럽게 윙크해줘.",
  "활짝 웃되 눈을 너무 감지 않게 해줘.",
  "미소를 조금 줄여 차분한 표정으로 바꿔줘.",
  "카메라를 보며 반가워하는 표정으로 바꿔줘.",
  "수줍게 웃는 표정으로 바꿔줘.",
  "입술에 힘을 빼고 편안한 미소로 바꿔줘.",
  "장난스럽게 살짝 웃는 표정으로 바꿔줘.",
  "눈매에 살짝 힘을 주고 입을 다문 도도하고 자신감 있는 표정으로 바꿔줘.", "카메라를 바라보며 입꼬리 한쪽을 살짝 올린 자신감 있는 미소로 바꿔줘.", "턱을 살짝 들고 시선을 카메라에 둔 당당한 표정으로 바꿔줘."],
 "pose": [
  "한 손을 들어 가볍게 인사해줘.",
  "상체를 살짝 돌려 자연스럽게 서줘.",
  "두 손을 편하게 모아줘.",
  "한 손을 허리에 가볍게 올려줘.",
  "고개를 살짝 기울인 자연스러운 포즈로 바꿔줘.",
  "한 손으로 작은 브이 포즈를 해줘.",
  "어깨에 힘을 빼고 정면을 바라보게 해줘.",
  "손을 가슴 앞에서 작게 흔드는 포즈로 해줘.",
  "상체를 살짝 앞으로 기울여 편하게 기대줘.",
  "손끝을 턱 가까이에 가볍게 대줘.",
  "두 손으로 작은 하트 포즈를 만들어줘.",
  "몸은 살짝 옆으로 두고 얼굴은 카메라를 보게 해줘.",
  "의자에 편하게 앉아 두 손을 무릎 위에 올린 포즈로 바꿔줘.",
  "벤치에 앉아 다리를 자연스럽게 내려놓은 포즈로 바꿔줘.",
  "발을 바닥에 대고 자연스럽게 쪼그려 앉은 포즈로 바꿔줘.",
  "벽에 가볍게 기대어 쉬는 포즈로 바꿔줘.",
  "바닥에 편하게 앉아 쉬는 포즈로 바꿔줘.",
  "카메라를 의식하지 않고 옆을 바라보는 자연스러운 스냅 포즈로 바꿔줘.",
  "걷다가 살짝 돌아보는 자연스러운 스냅 포즈로 바꿔줘.",
  "벤치에 앉아 가볍게 대화하는 듯한 자연스러운 포즈로 바꿔줘.",
  "계단에 편하게 걸터앉은 포즈로 바꿔줘.",
  "난간에 팔을 살짝 기대고 먼 곳을 보는 포즈로 바꿔줘.",
  "서서 가볍게 기지개를 켜며 쉬는 포즈로 바꿔줘.",
  "카메라 옆의 풍경을 보며 천천히 걷는 포즈로 바꿔줘.",
  "몸을 뒤로 돌리고 어깨 너머로 카메라를 자연스럽게 돌아보는 전신 포즈로 바꿔줘.", "두 발을 어깨너비보다 조금 넓게 벌리고 당당하게 서 있는 전신 포즈로 바꿔줘.", "두 팔을 머리 위로 자연스럽게 올리고 편안하게 서 있는 전신 포즈로 바꿔줘.", "의자 등받이를 앞으로 두고 거꾸로 앉아 등받이에 두 팔을 편하게 얹은 포즈로 바꿔줘.", "의자에 앉아 한쪽 다리를 다른 쪽 무릎 위로 자연스럽게 꼬고 두 손을 무릎에 올린 포즈로 바꿔줘.", "바닥에 편하게 앉아 한쪽 무릎만 세우고 다른 다리는 옆으로 접은 포즈로 바꿔줘.", "바닥에 양 무릎을 붙이고 꿇어 앉아 상체를 세우고 두 손을 허벅지 위에 편하게 올려줘.", "바닥에 두 다리를 한쪽으로 모아 접고 상체를 세워 편안하게 앉아줘.", "서서 상체를 조금 앞으로 기울이고 한 손을 카메라 방향으로 자연스럽게 뻗어줘.", "서서 한 손을 이마 옆에 가볍게 대고 고개를 살짝 기울여줘.", "서서 몸 뒤의 낮은 난간에 두 손을 가볍게 짚고 편안하게 기대줘.", "한쪽 다리로 편하게 서고 다른 쪽 무릎을 굽혀 발을 뒤로 살짝 들어줘.", "서서 가벼운 소품을 양손으로 가슴 아래 높이에 편안하게 들어줘.", "바닥에 앉아 두 발을 바닥에 붙이고 모은 무릎을 두 팔로 편안하게 감싸줘.", "의자에 무릎을 모아 앉아 두 손을 머리 뒤에 가볍게 대고 팔꿈치를 편하게 벌려줘.", "한쪽 무릎을 앞으로 가볍게 들어 올리고 서 있는 포즈로 바꿔줘.", "한 손을 머리 뒤에 가볍게 올리고 편하게 서 있는 포즈로 바꿔줘.", "긴 소품을 한쪽 어깨에 걸쳐 메고 서 있는 포즈로 바꿔줘.", "한쪽 무릎을 앞으로 굽히고 뒤쪽 다리를 길게 뻗은 런지 포즈로 바꿔줘.", "두 손을 고양이 발처럼 살짝 말아 얼굴 옆에 올리고 서 있는 포즈로 바꿔줘.", "검지를 입술 앞에 가볍게 대고 쉿 하는 포즈로 바꿔줘.", "의자 위에 두 무릎을 세워 끌어안고 앉은 포즈로 바꿔줘.", "바닥에 앉아 두 다리를 앞으로 모아 뻗고 손을 뒤로 짚은 포즈로 바꿔줘.", "한 손으로 안경을 눈가에 살짝 들어 올리고 고개를 조금 기울인 채 서 있는 포즈로 바꿔줘.", "바닥에 옆으로 누워 한쪽 팔꿈치로 상체를 받치고 다리를 모아 살짝 굽힌 편안한 포즈로 바꿔줘.", "똑바로 서서 한 손을 이마 옆에 올려 장난스럽게 경례하는 포즈로 바꿔줘.", "바닥에 등을 대고 누워 두 다리를 모아 벽에 기대 올리고 휴대폰을 보는 포즈로 바꿔줘.", "바닥에 등을 대고 누워 팔을 편하게 두고 카메라를 올려다보는 포즈로 바꿔줘.", "바닥에 엎드려 팔다리를 쭉 뻗고 장난스럽게 쓰러진 포즈로 바꿔줘.", "두 팔을 양옆으로 활짝 벌리고 손바닥을 편 채 턱을 살짝 든 서 있는 포즈로 바꿔줘.", "편하게 서서 한 손으로 음료 캔을 입가에 대고 마시는 포즈로 바꿔줘.", "세워 둔 여행 캐리어 위에 무릎을 모으고 앉아 두 손을 캐리어에 얹은 포즈로 바꿔줘.", "한 손으로 휴대폰을 얼굴 높이에 들고 거울 셀카를 찍듯 서 있는 포즈로 바꿔줘.", "세워 둔 오토바이에 올라앉아 두 손으로 핸들을 잡고 앞을 보는 포즈로 바꿔줘.", "한쪽 다리를 허리 높이까지 앞으로 차올리고 두 팔을 벌려 균형을 잡는 역동적인 포즈로 바꿔줘.", "스탠드 마이크 옆에 서서 한 손으로 스탠드를 잡고 노래하는 포즈로 바꿔줘.", "몸은 살짝 옆으로 돌린 채 얼굴과 시선만 카메라 렌즈를 향해 똑바로 바라보는 포즈로 바꿔줘.",
  "정면으로 서서 화면 왼쪽 어깨를 살짝 올리고 같은 쪽 손은 등 뒤로 보내줘. 반대 손은 허벅지 옆으로 내리고, 턱을 살짝 들어 고개를 기울여줘. 골반은 어깨와 반대로 살짝 기울이고 무릎과 두 발을 가깝게 모아줘."
 ],
 "background": [aiPhotoComicWorldPreset,
  "배경을 형광등이 켜진 밤의 아늑한 내 방으로 바꿔줘. 창밖은 어둡고 실내는 흰 형광등 조명으로 비춰줘.",
  "배경을 낮의 아늑한 내 방으로 바꿔줘. 형광등은 끄고 창문에서 들어오는 자연광으로만 비춰줘.",
  "배경을 소파와 테이블이 있는 편안한 아파트 거실로 바꿔줘.",
  "배경을 깔끔한 흰 스튜디오로 바꿔줘.",
  "배경을 검정 배경지와 검정 바닥이 있는 촬영 스튜디오로 바꿔줘.",
  "배경을 햇살이 부드러운 공원으로 바꿔줘.",
  "멀리 벚꽃이 흐릿하게 보이는 길로 바꿔줘.",
  "해 질 녘 바다가 보이는 배경으로 바꿔줘.",
  "밤의 도시 불빛이 흐릿하게 보이게 해줘.",
  ...aiPhotoBackgrounds.map(item=>item.prompt)
 ]
};

export function aiPhotoPresetMatches(query:string,...values:string[]){
 const normalize=(value:string)=>value.normalize('NFKC').toLocaleLowerCase().replace(/\s+/g,'');
 const terms=query.trim().split(/\s+/).filter(Boolean).map(normalize),text=normalize(values.join(' '));
 return terms.every(term=>text.includes(term));
}

export type AiPhotoBackgroundCategory='indoor'|'outdoor';
export function aiPhotoBackgroundCategory(example:string):AiPhotoBackgroundCategory{return aiPhotoBackgrounds.find(item=>item.prompt===example)?.category??(aiPhotoPresets.background.indexOf(example)<6?'indoor':'outdoor');}

export type AiPhotoPosePosture='sitting'|'standing';
const sittingPoseIndexes=new Set([12,13,14,16,19,20,27,28,29,30,31,37,38,45,46,48,50,51,52,55,57]);
export function aiPhotoPosePosture(example:string):AiPhotoPosePosture{return sittingPoseIndexes.has(aiPhotoPresets.pose.indexOf(example))?'sitting':'standing';}

// '원본 유지' 카드: 고르면 그 탭의 선택을 비운다. 아무것도 고르지 않은 상태와 같고 생성 요청에는 아무 문구도 넣지 않는다.
export const AI_PHOTO_KEEP_ORIGINAL='__keep_original__';
export const aiPhotoKeepOriginalKinds:readonly AiPhotoKind[]=['hair','contacts','skin','makeup','expression','pose','background','camera','lens'];
// 메이크업은 여러 개를 함께 고를 수 있다(2026-11-15). 다른 탭은 탭마다 하나.
export const aiPhotoMultiSelectKinds:readonly AiPhotoKind[]=['makeup'];

// 메이크업 카드 사진의 제작 성별(aiPhotoMakeups).
export function aiPhotoMakeupGender(example:string):'female'|'male'|undefined{return aiPhotoMakeups.find(item=>item.prompt===example)?.gender;}

export function aiPhotoPresetIsNew(kind:AiPhotoKind,example:string){
 return example!==AI_PHOTO_KEEP_ORIGINAL&&aiPhotoReleaseIsNew(kind,kind==='background'?aiPhotoBackgroundId(example)||aiPhotoPresetTitle(kind,example):kind==='outfit'?aiPhotoOutfitByPrompt(example)?.id||aiPhotoPresetTitle(kind,example):aiPhotoPresetTitle(kind,example));
}

export function aiPhotoPresetPage(kind:AiPhotoKind,page:number,gender:'original'|'female'|'male'='original',query='',posture?:AiPhotoPosePosture,backgroundCategory?:AiPhotoBackgroundCategory,outfitPart?:AiPhotoOutfitPart,hairPart?:HairPart){
 const available=kind==='body'&&gender==='male'?aiPhotoMaleBodyControls.map(control=>aiPhotoBodyPrompt(control.key,1)):kind==='makeup'&&gender!=='original'?aiPhotoPresets.makeup.filter(example=>aiPhotoMakeupGender(example)===gender):aiPhotoPresets[kind];
 const ordered=kind==='pose'?[...aiPhotoPresets.pose.slice(12),...aiPhotoPresets.pose.slice(0,12)]:available;
 const examples=aiPhotoSortByUsage(kind,ordered.filter(example=>(kind!=='hair'||!hairPart||hairPartFor(example)===hairPart)&&(kind!=='background'||!backgroundCategory||aiPhotoBackgroundCategory(example)===backgroundCategory)&&(kind!=='pose'||!posture||aiPhotoPosePosture(example)===posture)&&(kind!=='outfit'||((gender==='original'||aiPhotoOutfitByPrompt(example)?.gender===gender)&&(!outfitPart||aiPhotoOutfitByPrompt(example)?.part===outfitPart)))&&aiPhotoPresetMatches(query,aiPhotoPresetTitle(kind,example,gender),example)),example=>kind==='background'&&aiPhotoBackgroundId(example)||aiPhotoPresetTitle(kind,example,gender),example=>aiPhotoPresetIsNew(kind,example));
 // 2026-11-15: 의상·신체 보정을 뺀 탭은 첫 카드로 '원본 유지'를 둔다(그 탭은 바꾸지 않음). total은 실제 프리셋 수만 센다.
 const listed=[...(aiPhotoKeepOriginalKinds.includes(kind)&&aiPhotoPresetMatches(query,'원본 유지')?[AI_PHOTO_KEEP_ORIGINAL]:[]),...examples],pages=Math.max(1,Math.ceil(listed.length/AI_PHOTO_PRESET_PAGE_SIZE));
 const index=((page%pages)+pages)%pages;
 return {examples:listed.slice(index*AI_PHOTO_PRESET_PAGE_SIZE,(index+1)*AI_PHOTO_PRESET_PAGE_SIZE),index,pages,total:examples.length};
}

// 2026-11-19 user request: a selected preset (e.g. picked on the landing) opens on its own page, sub-category and posture.
/** Where a selected preset text is listed: its catalog example, pose posture / background category, and page (0 when not found). */
export function aiPhotoPresetLocation(kind:AiPhotoKind,prompt:string,gender:'original'|'female'|'male'='original',outfitPart?:AiPhotoOutfitPart){
 const example=aiPhotoPresets[kind]?.find(item=>aiPhotoPresetText(item)===prompt);
 if(!example)return null;
 const posture=kind==='pose'?aiPhotoPosePosture(example):undefined,backgroundCategory=kind==='background'?aiPhotoBackgroundCategory(example):undefined;
 const pages=aiPhotoPresetPage(kind,0,gender,'',posture,backgroundCategory,outfitPart).pages;
 let page=0;for(let index=0;index<pages;index++)if(aiPhotoPresetPage(kind,index,gender,'',posture,backgroundCategory,outfitPart).examples.includes(example)){page=index;break;}
 return {example,posture,backgroundCategory,page};
}

export function aiPhotoPresetImage(kind:AiPhotoKind,example:string,gender:'original'|'female'|'male'='original'){
 if(kind==='skin'){
  const male=gender==='male';
  if(example===AI_PHOTO_KEEP_ORIGINAL)return `/brand/ai-photo/presets/skin-${male?'male':'female'}-original-v1.webp`;
  const index=aiPhotoPresets.skin.indexOf(example)+1;
  return `/brand/ai-photo/presets/skin-${male?'male':'female'}-${String(index).padStart(2,'0')}-v2.webp`;
 }
 if(kind==='hair')return example===AI_PHOTO_KEEP_ORIGINAL?hairIcon:hairStyleImage(example);
 if(example===AI_PHOTO_KEEP_ORIGINAL)return `/brand/ai-photo/category-soft3d/${kind}-v2.png`;
 if(kind==='makeup'){const makeup=aiPhotoMakeups.find(item=>item.prompt===example);if(makeup)return `/brand/ai-photo/presets/${makeup.image}.webp`;}
 if(kind==='outfit'){const outfit=aiPhotoOutfitByPrompt(example);if(outfit)return aiPhotoOutfitImage(outfit);}
 if(kind==='background'&&aiPhotoBackgroundId(example))return `/brand/ai-photo/background/${aiPhotoBackgroundId(example)}.webp`;
 if(kind==='background'){const files=['presets/background-comicworld-v1','background/room-night-v1','background/room-day-v1','background/living-room-v1','presets/background-01-v1','background/studio-black-v1','presets/background-04-v1','presets/background-05-v1','presets/background-09-v1','presets/background-10-v1'];return `/brand/ai-photo/${files[aiPhotoPresets.background.indexOf(example)]}.webp`;}
 if(kind==='pose'){const index=aiPhotoPresets.pose.indexOf(example);return `/brand/ai-photo/pose-mascot/pose-${String(index+1).padStart(2,'0')}-${index===19?'v2':'v1'}.webp`;}
 if(kind==='lens')return `/brand/ai-photo/shoot-concept/shoot-${String(aiPhotoPresets.lens.indexOf(example)+1).padStart(2,'0')}-v1.webp`;
 if(kind==='camera')return `/brand/ai-photo/camera-mascot/camera-${String(aiPhotoPresets.camera.indexOf(example)+1).padStart(2,'0')}-v1.webp`;
 if(kind==='expression')return `/brand/ai-photo/expression-mascot/expression-${String(aiPhotoPresets.expression.indexOf(example)+1).padStart(2,'0')}-v1.webp`;
 if(kind==='body'&&gender==='male'){const control=aiPhotoMaleBodyControls.find(item=>aiPhotoBodyPrompt(item.key,1)===example);if(control)return `/brand/ai-photo/presets/body-male-${control.key}-v1.webp`;}
 const index=aiPhotoPresets[kind].filter(value=>value!==aiPhotoComicWorldPreset&&value!==aiPhotoNeutralExpressionPreset).indexOf(example);
 const id=example===aiPhotoComicWorldPreset?'background-comicworld':`${kind}-${String(index+1).padStart(2,'0')}`;
 return `/brand/ai-photo/presets/${id}-v1.webp`;
}

// 카드의 짧은 이름과 실제 생성 요청을 분리한다. 순서는 각 프리셋과 같다.
export const aiPhotoPresetTitles:Record<AiPhotoKind,readonly string[]>={
 "outfit":aiPhotoOutfits.map(item=>item.name),
 "contacts":["블루 그레이"],
 "skin":["물광","오일","흰색페인트","검정페인트","은색페인트","금색페인트"],
 "makeup":aiPhotoMakeups.map(item=>item.title),
 hair:hairStyles.map(style=>style.title),
 "expression":["무표정", "환한 미소", "잔잔한 미소", "눈웃음", "편안한 표정", "놀란 표정", "윙크", "활짝 웃기", "차분한 표정", "반가운 표정", "수줍은 미소", "힘 뺀 미소", "장난스러운 미소", "도도한 시선", "자신감 있는 미소", "턱 살짝 들기"],
 "pose":["손인사", "살짝 돌아서기", "두 손 모으기", "허리에 손", "고개 기울이기", "브이", "정면 서기", "작은 손인사", "앞으로 기대기", "턱에 손", "손하트", "옆모습 시선", "의자에 앉기", "벤치에 앉기", "쪼그려 앉기", "벽에 기대 쉬기", "바닥에 앉기", "시선 밖 스냅", "걷다 돌아보기", "대화하는 스냅", "계단에 앉기", "난간에 기대기", "기지개", "산책 스냅", "뒤돌아보기", "다리 넓혀 서기", "양팔 머리 위로", "의자 거꾸로 앉기", "다리 꼬아 앉기", "한쪽 무릎 세우기", "무릎 꿇고 앉기", "다리 모아 옆앉기", "카메라로 손 뻗기", "이마에 손 대기", "뒤로 손 짚고 기대기", "한 발 뒤로 접기", "양손으로 소품 들기", "무릎 안고 앉기", "앉아서 팔 올리기", "한쪽 무릎 들기", "한 손 머리에 올리기", "소품 어깨에 메기", "한 다리 뻗어 런지", "고양이 손 포즈", "검지 쉿 포즈", "의자 위 무릎 세워 앉기", "다리 뻗고 앉기", "안경 만지기", "옆으로 기대 눕기", "경례하기", "벽에 다리 올려 눕기", "누워서 올려보기", "엎드려 쓰러지기", "양팔 벌려 서기", "음료 마시기", "캐리어에 앉기", "거울 셀카", "오토바이 타기", "하이킥", "마이크 스탠드 잡기", "카메라 응시하기", "한 손 뒤로 룩북 포즈"],
 "background":["코믹월드", "내 방(밤 형광등)", "내 방(낮 형광등 끔)", "거실", "촬영스튜디오(흰배경)", "촬영스튜디오(검정배경)", "햇살 공원", "벚꽃길", "노을 바다", "도시 야경",...aiPhotoBackgrounds.map(item=>item.title)],
 "camera":["눈높이 정면", "로우 앵글", "하이 앵글", "얼굴 클로즈업", "상반신", "전신", "뒤쪽 45도", "측면 전신", "어깨 중심"],
 "lens":["셀카 폰카(정면)", "거울샷", "DSLR", "대포카메라"],
 "body":["가슴 조금 작게", "가슴 조금 크게", "힙 조금 작게", "힙 조금 크게", "키 조금 작게", "키 조금 크게"]
};
export function aiPhotoPresetTitle(kind:AiPhotoKind,example:string,gender:'original'|'female'|'male'='original'){if(kind==='hair'&&hairColor(example))return hairColor(example)!.title;if(example===AI_PHOTO_KEEP_ORIGINAL)return '원본 유지';if(kind==='body'&&gender==='male'){const control=aiPhotoMaleBodyControls.find(item=>aiPhotoBodyPrompt(item.key,1)===example);if(control)return control.label;}return aiPhotoPresetTitles[kind][aiPhotoPresets[kind].indexOf(example)];}

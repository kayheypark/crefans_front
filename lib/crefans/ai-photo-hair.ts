const naturalStyles=[
 {title:'앞머리 똑단발',prompt:'눈썹 높이 일자 앞머리와 턱선에서 반듯하게 끊기는 똑단발로 바꿔줘.'},
 {title:'가르마 긴 생머리',prompt:'이마가 보이는 가운데 가르마와 양옆으로 곧게 떨어지는 긴 생머리로 바꿔줘.'},
 {title:'풀뱅 긴 생머리',prompt:'눈썹을 덮는 촘촘한 풀뱅과 길고 곧은 생머리로 바꿔줘.'},
 {title:'내추럴 롱 레이어드',prompt:'얼굴선을 따라 층이 지고 끝이 부드럽게 굽는 긴 레이어드 헤어로 바꿔줘.'},
 {title:'귀밑 숏보브',prompt:'귀 아래에서 짧게 정돈한 숏보브와 가볍게 옆으로 넘긴 앞머리로 바꿔줘.'},
 {title:'양갈래 땋기',prompt:'머리를 양쪽 귀 아래에서 낮게 땋아 두 갈래를 어깨 앞으로 내려줘.'},
 {title:'하이 트윈테일',prompt:'양쪽 관자 위에서 높이 묶은 두 갈래의 긴 포니테일로 바꿔줘.'},
 {title:'더블 번',prompt:'머리를 위쪽 양옆에 둥근 번 두 개로 말아 올려줘.'},
];
export const hairColors=['핑크','애쉬 실버','블론드'].map(title=>({title,prompt:`머리색을 ${title}로 염색해줘.`}));
export function hairColor(prompt:string){return hairColors.find(color=>color.prompt===prompt);}

export const hairIcon='/brand/ai-photo/pictograms/hairstyle-v1.svg';
export type HairPart='머리'|'가발';
const wigStyles=naturalStyles.map(style=>({
 title:style.title+' 가발',
 prompt:style.title+' 스타일의 자연스러운 가발을 착용한 모습으로 바꿔줘. 원래 머리카락은 가발 안에 정리해줘.',
}));
export const hairStyles=[...naturalStyles,...wigStyles];
export function hairPartFor(prompt:string):HairPart{return wigStyles.some(style=>style.prompt===prompt)?'가발':'머리';}
export function hairStyleImage(prompt:string){
 const index=hairStyles.findIndex(style=>style.prompt===prompt);
 return `/brand/ai-photo/presets/hair-${String(index%naturalStyles.length+1).padStart(2,'0')}-v1.webp`;
}

export const hairStyles=[
 {title:'앞머리 똑단발',prompt:'눈썹 높이 일자 앞머리와 턱선에서 반듯하게 끊기는 똑단발로 바꿔줘.'},
 {title:'가르마 긴 생머리',prompt:'이마가 보이는 가운데 가르마와 양옆으로 곧게 떨어지는 긴 생머리로 바꿔줘.'},
 {title:'풀뱅 긴 생머리',prompt:'눈썹을 덮는 촘촘한 풀뱅과 길고 곧은 생머리로 바꿔줘.'},
 {title:'내추럴 롱 레이어드',prompt:'얼굴선을 따라 층이 지고 끝이 부드럽게 굽는 긴 레이어드 헤어로 바꿔줘.'},
 {title:'귀밑 숏보브',prompt:'귀 아래에서 짧게 정돈한 숏보브와 가볍게 옆으로 넘긴 앞머리로 바꿔줘.'},
 {title:'양갈래 땋기',prompt:'머리를 양쪽 귀 아래에서 낮게 땋아 두 갈래를 어깨 앞으로 내려줘.'},
 {title:'하이 트윈테일',prompt:'양쪽 관자 위에서 높이 묶은 두 갈래의 긴 포니테일로 바꿔줘.'},
 {title:'더블 번',prompt:'머리를 위쪽 양옆에 둥근 번 두 개로 말아 올려줘.'},
];
const dyes=[
 ['블랙','#25232A'],['초코 브라운','#67483C'],['코퍼','#B86842'],['블론드','#E4C486'],
 ['애쉬 실버','#A8ADB6'],['핑크','#DB91AA'],['라벤더','#A691C6'],['블루','#526BA4'],
].map(([title,hex])=>({title,hex,prompt:`머리색을 ${title}로 염색해줘.`}));
const bleachColors=[
 ['탈색 1회','#BC854E','따뜻한 오렌지 골드'],
 ['탈색 2회','#DEB975','밝은 허니 블론드'],
 ['탈색 3회','#F2DFAE','아주 연한 페일 블론드'],
 ['탈색 백발','#F4F3EE','노란기 없이 흰 플래티넘 화이트'],
].map(([title,hex,tone])=>({title,hex,prompt:`머리카락만 ${tone} 톤의 탈색모로 표현해줘. 뿌리부터 끝까지 모발의 결을 자연스럽게 살려줘.`}));
export const hairColorPages=[dyes,bleachColors];
const hairColors=[...dyes,...bleachColors];
export function hairColor(prompt:string){return hairColors.find(color=>color.prompt===prompt);}

export const hairIcon='/brand/ai-photo/pictograms/hairstyle-v1.svg';

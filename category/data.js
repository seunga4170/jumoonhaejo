// =========================================================
// 주문해조 - 카테고리 및 100개 메뉴 데이터 (category/data.js)
// 원칙: 가게 이름·평점·배달비 없이 순수 메뉴 정보만 포함
// 파스텔 배경 팔레트: #E9F7E9, #FFF1E7, #FFF6DE, #F1ECFF, #FFF0F2
// =========================================================

const CATEGORIES = [
  { name: "한식", emoji: "🍚" },
  { name: "분식", emoji: "🍢" },
  { name: "치킨", emoji: "🍗" },
  { name: "피자", emoji: "🍕" },
  { name: "중식", emoji: "🥟" },
  { name: "일식", emoji: "🍣" },
  { name: "양식", emoji: "🍝" },
  { name: "족발·보쌈", emoji: "🥩" },
  { name: "패스트푸드", emoji: "🍔" },
  { name: "카페·디저트", emoji: "☕" }
];

const MENU_DATA = [
  // ======================== 1. 한식 (10개) ========================
  { id: 1, category: "한식", name: "직화 제육볶음 쌈밥 정식", price: 11500, kcal: 780, emoji: "🥘", color: "#FFF1E7", desc: "불향 가득한 매콤달콤 제육볶음과 신선한 쌈채소 구성" },
  { id: 2, category: "한식", name: "차돌 된장찌개 & 공깃밥", price: 9500, kcal: 540, emoji: "🍲", color: "#FFF6DE", desc: "고소한 차돌박이와 두부를 듬뿍 넣어 끓인 구수한 된장찌개" },
  { id: 3, category: "한식", name: "돼지고기 묵은지 김치찌개", price: 9500, kcal: 610, emoji: "🍲", color: "#FFF0F2", desc: "잘 익은 묵은지와 두툼한 앞다리살이 어우러진 얼큰한 찌개" },
  { id: 4, category: "한식", name: "전주 돌솥 비빔밥", price: 10000, kcal: 630, emoji: "🍚", color: "#E9F7E9", desc: "다채로운 나물과 계란 프라이, 특제 고추장이 조화로운 한 그릇" },
  { id: 5, category: "한식", name: "얼큰 뚝배기 순두부찌개", price: 9000, kcal: 490, emoji: "🥣", color: "#FFF1E7", desc: "몽글몽글 부드러운 순두부와 해물 육수로 끓여낸 칼칼한 찌개" },
  { id: 6, category: "한식", name: "바싹 불고기 한상 도시락", price: 12500, kcal: 720, emoji: "🍱", color: "#FFF6DE", desc: "달콤 짭짤한 간장 양념 소불고기와 4종 밑반찬이 담긴 든든한 한상" },
  { id: 7, category: "한식", name: "얼큰 소고기 육개장", price: 10500, kcal: 560, emoji: "🍜", color: "#FFF0F2", desc: "결대로 찢은 양지고기와 대파, 당면이 듬뿍 들어간 진한 국물" },
  { id: 8, category: "한식", name: "통통 낙지볶음 덮밥", price: 12000, kcal: 650, emoji: "🐙", color: "#F1ECFF", desc: "쫄깃한 낙지를 화끈한 특제 양념에 볶아 고슬고슬한 밥 위에 올린 덮밥" },
  { id: 9, category: "한식", name: "진한 사골 떡만둣국", price: 9500, kcal: 680, emoji: "🥟", color: "#E9F7E9", desc: "깊게 우려낸 사골 육수에 쫄깃한 떡과 속 꽉 찬 왕만두를 넣은 별미" },
  { id: 10, category: "한식", name: "고등어 구이 & 시래기 된장국", price: 11000, kcal: 590, emoji: "🐟", color: "#FFF6DE", desc: "겉바속촉 노릇하게 구운 고등어 한 마리와 구수한 시래기국 세트" },

  // ======================== 2. 분식 (10개) ========================
  { id: 1, category: "분식", name: "로제 크림 떡볶이", price: 14500, kcal: 980, emoji: "🍝", color: "#FFF0F2", desc: "부드러운 생크림과 매콤한 특제 소스가 어우러진 꾸덕한 로제 떡볶이" },
  { id: 2, category: "분식", name: "매콤 국물 떡볶이 & 어묵", price: 11000, kcal: 670, emoji: "🍢", color: "#FFF1E7", desc: "쫄깃한 밀떡과 부산 어묵이 듬뿍 들어간 추억의 매콤 달콤 국물 떡볶이" },
  { id: 3, category: "분식", name: "참치 치즈 김밥", price: 5200, kcal: 590, emoji: "🍙", color: "#FFF6DE", desc: "고소한 참치마요와 진한 체다치즈가 빈틈없이 꽉 찬 인기 김밥" },
  { id: 4, category: "분식", name: "키토 계란 김밥", price: 5800, kcal: 360, emoji: "🥚", color: "#E9F7E9", desc: "밥 대신 폭신한 계란 지단을 듬뿍 채워 가볍고 담백하게 즐기는 김밥" },
  { id: 5, category: "분식", name: "찰순대 내장 모둠", price: 8500, kcal: 640, emoji: "🥓", color: "#F1ECFF", desc: "쫀득한 찰순대와 간·허파 등 신선한 내장을 넉넉히 담은 모둠 한 접시" },
  { id: 6, category: "분식", name: "모둠 튀김 (오징어·김말이·고구마)", price: 9500, kcal: 820, emoji: "🍤", color: "#FFF6DE", desc: "떡볶이 국물에 찍어 먹기 좋은 바삭바삭 인기 튀김 3종 모둠" },
  { id: 7, category: "분식", name: "치즈 듬뿍 라볶이", price: 12500, kcal: 910, emoji: "🍜", color: "#FFF0F2", desc: "꼬들꼬들한 라면사리 위에 모짜렐라 치즈를 듬뿍 올린 매콤 라볶이" },
  { id: 8, category: "분식", name: "꼬마김밥 10줄 세트", price: 8000, kcal: 740, emoji: "🍱", color: "#E9F7E9", desc: "한 입에 쏙 들어가는 고소한 참기름 향 꼬마김밥 10줄 구성" },
  { id: 9, category: "분식", name: "쫄면 야채 무침", price: 8500, kcal: 550, emoji: "🥗", color: "#FFF1E7", desc: "탱글탱글한 면발과 아삭한 채소를 새콤달콤 특제 양념장에 비빈 쫄면" },
  { id: 10, category: "분식", name: "순살 닭강정 소자", price: 13900, kcal: 960, emoji: "🍗", color: "#F1ECFF", desc: "바삭하게 튀긴 순살 치킨에 달콤 짭짤한 강정 소스와 땅콩 분태를 더한 메뉴" },

  // ======================== 3. 치킨 (10개) ========================
  { id: 1, category: "치킨", name: "바삭 황금 후라이드 치킨", price: 19000, kcal: 1680, emoji: "🍗", color: "#FFF6DE", desc: "겉은 바삭하고 속은 육즙 가득 촉촉하게 튀겨낸 정통 후라이드 치킨" },
  { id: 2, category: "치킨", name: "달콤 매콤 양념 치킨", price: 20000, kcal: 1890, emoji: "🍗", color: "#FFF0F2", desc: "국내산 마늘과 과일로 숙성한 비법 양념 소스를 듬뿍 버무린 치킨" },
  { id: 3, category: "치킨", name: "후라이드 반 · 양념 반 치킨", price: 20000, kcal: 1790, emoji: "🍗", color: "#FFF1E7", desc: "바삭한 후라이드와 감칠맛 나는 양념 치킨을 한 번에 즐기는 반반 메뉴" },
  { id: 4, category: "치킨", name: "단짠 간장 마늘 치킨", price: 20500, kcal: 1760, emoji: "🧄", color: "#FFF6DE", desc: "숙성 간장 소스에 알싸한 다진 마늘 풍미를 입힌 중독성 있는 치킨" },
  { id: 5, category: "치킨", name: "눈꽃 치즈 시즈닝 순살 치킨", price: 21000, kcal: 1820, emoji: "🧀", color: "#F1ECFF", desc: "부드러운 닭다리살 순살 위에 달콤 짭짤한 치즈 시즈닝을 듬뿍 뿌린 메뉴" },
  { id: 6, category: "치킨", name: "알싸한 파닭 순살 치킨", price: 21000, kcal: 1640, emoji: "🧅", color: "#E9F7E9", desc: "아삭한 대파채와 새콤달콤 겨자 오리엔탈 소스를 곁들인 깔끔한 파닭" },
  { id: 7, category: "치킨", name: "화끈 불닭 숯불 바베큐 치킨", price: 21500, kcal: 1590, emoji: "🔥", color: "#FFF0F2", desc: "튀기지 않고 직화로 구워 기름기는 빼고 화끈한 매운맛을 살린 바베큐" },
  { id: 8, category: "치킨", name: "허니 버터 갈릭 윙봉 세트", price: 20500, kcal: 1620, emoji: "🍯", color: "#FFF6DE", desc: "쫄깃한 윙과 봉 부위에 달콤한 아카시아 꿀과 갈릭 버터를 입힌 인기 세트" },
  { id: 9, category: "치킨", name: "고추 마요 순살 치킨", price: 21000, kcal: 1740, emoji: "🌶️", color: "#E9F7E9", desc: "고소한 마요 소스와 알싸한 청양고추 토핑이 느끼함을 잡아주는 순살 치킨" },
  { id: 10, category: "치킨", name: "오븐 구이 로스트 치킨", price: 19500, kcal: 1320, emoji: "🍗", color: "#FFF1E7", desc: "고온 오븐에서 담백하게 구워내 칼로리 부담을 낮춘 촉촉한 로스트 치킨" },

  // ======================== 4. 피자 (10개) ========================
  { id: 1, category: "피자", name: "클래식 페퍼로니 피자 (L)", price: 21900, kcal: 1920, emoji: "🍕", color: "#FFF0F2", desc: "짭짤한 페퍼로니와 진한 모짜렐라 치즈를 빈틈없이 올린 정통 피자" },
  { id: 2, category: "피자", name: "고구마 무스 골드 피자 (L)", price: 23900, kcal: 2040, emoji: "🍠", color: "#FFF6DE", desc: "달콤 부드러운 국내산 고구마 무스와 체다 치즈 크러스트가 어우러진 피자" },
  { id: 3, category: "피자", name: "올인원 콤비네이션 피자 (L)", price: 22900, kcal: 1980, emoji: "🍕", color: "#FFF1E7", desc: "각종 신선한 야채와 불고기, 페퍼로니, 올리브가 풍성하게 올라간 대표 피자" },
  { id: 4, category: "피자", name: "직화 불고기 피자 (L)", price: 23900, kcal: 2060, emoji: "🥩", color: "#E9F7E9", desc: "달콤 짭짤하게 재운 직화 소불고기와 양송이버섯이 듬뿍 올라간 한국인 입맛 피자" },
  { id: 5, category: "피자", name: "콰트로 포르마지 치즈 피자 (L)", price: 22900, kcal: 2110, emoji: "🧀", color: "#FFF6DE", desc: "모짜렐라·체다·고다·크림치즈 4가지 치즈의 깊은 풍미를 담은 치즈 피자" },
  { id: 6, category: "피자", name: "하와이안 파인애플 베이컨 피자 (L)", price: 21900, kcal: 1850, emoji: "🍍", color: "#FFF1E7", desc: "상큼 달콤한 구운 파인애플과 훈제 베이컨의 단짠 조화가 매력적인 피자" },
  { id: 7, category: "피자", name: "베이컨 포테이토 피자 (L)", price: 23500, kcal: 2090, emoji: "🥔", color: "#F1ECFF", desc: "포슬포슬한 웨지 감자와 바삭한 베이컨, 고소한 마요네즈가 올라간 스테디셀러" },
  { id: 8, category: "피자", name: "갈릭 쉬림프 피자 (L)", price: 25900, kcal: 1940, emoji: "🍤", color: "#FFF0F2", desc: "탱글탱글한 통새우와 바삭한 갈릭 후레이크가 어우러진 프리미엄 씨푸드 피자" },
  { id: 9, category: "피자", name: "트러플 머쉬룸 피자 (L)", price: 24900, kcal: 1880, emoji: "🍄", color: "#E9F7E9", desc: "향긋한 트러플 오일과 3종 구운 버섯을 가득 올려 풍미를 극대화한 피자" },
  { id: 10, category: "피자", name: "1인용 미니 페퍼로니 피자 & 콜라", price: 11900, kcal: 890, emoji: "🍕", color: "#F1ECFF", desc: "혼자서도 부담 없이 즐기는 7인치 미니 피자와 시원한 탄산음료 1인 세트" },

  // ======================== 5. 중식 (10개) ========================
  { id: 1, category: "중식", name: "직화 춘장 유니 짜장면", price: 7500, kcal: 790, emoji: "🍜", color: "#FFF6DE", desc: "잘게 다진 돼지고기와 양파를 센 불에 볶아 면발에 잘 배어드는 정통 짜장면" },
  { id: 2, category: "중식", name: "얼큰 해물 짬뽕", price: 9500, kcal: 720, emoji: "🍲", color: "#FFF0F2", desc: "오징어, 홍합, 새우 등 신선한 해산물과 채소를 볶아 불향을 살린 얼큰한 짬뽕" },
  { id: 3, category: "중식", name: "바삭 찹쌀 탕수육 (소)", price: 16000, kcal: 1120, emoji: "🍖", color: "#FFF1E7", desc: "쫀득한 찹쌀 반죽으로 튀긴 등심과 새콤달콤 과일 소스가 함께 나오는 탕수육" },
  { id: 4, category: "중식", name: "불향 가득 삼선 볶음밥", price: 9000, kcal: 810, emoji: "🍛", color: "#E9F7E9", desc: "고슬고슬하게 볶아낸 계란 새우 볶음밥에 진한 짜장 소스와 짬뽕 국물 곁들임" },
  { id: 5, category: "중식", name: "매콤 칼칼 사천 마파두부 덮밥", price: 9500, kcal: 740, emoji: "🥘", color: "#FFF0F2", desc: "부드러운 연두부와 다진 고기를 두반장 소스에 볶아 밥과 비벼 먹는 덮밥" },
  { id: 6, category: "중식", name: "바삭 군만두 (8조각)", price: 6000, kcal: 560, emoji: "🥟", color: "#FFF6DE", desc: "육즙 가득한 고기 속을 채워 노릇노릇 바삭하게 튀겨낸 중화 군만두" },
  { id: 7, category: "중식", name: "매콤 새콤 깐풍기 (소)", price: 18000, kcal: 1180, emoji: "🍗", color: "#FFF1E7", desc: "바삭하게 튀긴 닭고기를 건고추, 대파와 함께 매콤 새콤하게 볶아낸 요리" },
  { id: 8, category: "중식", name: "부드러운 크림 중새우 (소)", price: 19000, kcal: 1090, emoji: "🍤", color: "#F1ECFF", desc: "큼직한 중새우 튀김에 상큼 달콤한 특제 레몬 크림 소스를 입힌 인기 요리" },
  { id: 9, category: "중식", name: "매콤 사천 쟁반 짜장 (1인)", price: 10000, kcal: 860, emoji: "🍝", color: "#FFF0F2", desc: "해산물과 청양고추를 듬뿍 넣고 춘장과 함께 볶아낸 매콤 감칠맛 쟁반 짜장" },
  { id: 10, category: "중식", name: "얼얼한 우삼겹 마라탕 (1인분)", price: 13500, kcal: 890, emoji: "🫕", color: "#E9F7E9", desc: "진한 사골 마라 육수에 우삼겹, 푸주, 분모자, 청경채를 푸짐하게 담은 마라탕" },

  // ======================== 6. 일식 (10개) ========================
  { id: 1, category: "일식", name: "모둠 초밥 12피스 세트", price: 16900, kcal: 640, emoji: "🍣", color: "#FFF0F2", desc: "광어·연어·참치·새우·계란 등 신선한 네타로 구성한 알찬 모둠 초밥" },
  { id: 2, category: "일식", name: "숙성 생연어 덮밥 (사케동)", price: 14500, kcal: 680, emoji: "🐟", color: "#FFF1E7", desc: "두툼하게 썬 노르웨이산 생연어와 양파 슬라이스, 특제 간장 소스의 조화" },
  { id: 3, category: "일식", name: "두툼 등심 수제 돈카츠", price: 11500, kcal: 840, emoji: "🍱", color: "#FFF6DE", desc: "습식 빵가루로 바삭하게 튀겨 육즙을 가둔 두툼한 국내산 등심 돈카츠" },
  { id: 4, category: "일식", name: "바삭 치즈 폭탄 돈카츠", price: 13000, kcal: 960, emoji: "🧀", color: "#FFF6DE", desc: "얇게 편 등심 속에 고소한 모짜렐라 치즈가 듬뿍 들어간 치즈 카츠" },
  { id: 5, category: "일식", name: "진한 돈코츠 차슈 라멘", price: 10500, kcal: 790, emoji: "🍜", color: "#FFF1E7", desc: "12시간 우려낸 진한 돼지뼈 육수에 직화 차슈와 반숙 계란을 올린 라멘" },
  { id: 6, category: "일식", name: "달콤 짭짤 규동 (소고기 덮밥)", price: 10000, kcal: 730, emoji: "🍚", color: "#E9F7E9", desc: "얇게 썬 우삼겹과 달콤한 양파를 특제 다시 간장에 졸여 얹은 일본식 덮밥" },
  { id: 7, category: "일식", name: "바삭 새우튀김 붓카케 우동", price: 9500, kcal: 620, emoji: "🍤", color: "#F1ECFF", desc: "쫄깃한 사누끼 우동 면발에 진한 쯔유와 바삭한 왕새우 튀김을 얹은 우동" },
  { id: 8, category: "일식", name: "살얼음 판모밀 & 미니 돈카츠", price: 11500, kcal: 710, emoji: "🥢", color: "#E9F7E9", desc: "시원한 가쓰오 육수에 적셔 먹는 메밀소바와 미니 등심카츠 실속 세트" },
  { id: 9, category: "일식", name: "촉촉 장어 덮밥 (우나기동)", price: 17900, kcal: 760, emoji: "🍱", color: "#FFF0F2", desc: "특제 데리야끼 소스를 발라 노릇하게 구운 민물장어 한 마리를 올린 보양 덮밥" },
  { id: 10, category: "일식", name: "문어 듬뿍 타코야끼 (12알)", price: 7500, kcal: 480, emoji: "🐙", color: "#F1ECFF", desc: "겉은 바삭하고 속은 촉촉한 반죽 속에 쫄깃한 문어가 씹히는 일본식 길거리 간식" },

  // ======================== 7. 양식 (10개) ========================
  { id: 1, category: "양식", name: "베이컨 크림 까르보나라 파스타", price: 13500, kcal: 830, emoji: "🍝", color: "#FFF6DE", desc: "고소한 생크림과 그라나파다노 치즈, 훈제 베이컨이 어우러진 진한 파스타" },
  { id: 2, category: "양식", name: "매콤 해산물 토마토 파스타", price: 14000, kcal: 690, emoji: "🍝", color: "#FFF0F2", desc: "새우, 오징어, 홍합과 상큼한 토마토 소스에 페페론치노로 칼칼함을 더한 파스타" },
  { id: 3, category: "양식", name: "향긋한 바질 페스토 새우 파스타", price: 14500, kcal: 740, emoji: "🌿", color: "#E9F7E9", desc: "생바질 페스토의 싱그러운 향과 탱글한 구운 새우가 조화로운 오일 파스타" },
  { id: 4, category: "양식", name: "진한 트러플 버섯 크림 리조또", price: 15000, kcal: 780, emoji: "🍄", color: "#F1ECFF", desc: "꾸덕한 크림 소스로 지은 쌀알에 향긋한 트러플 오일과 양송이를 더한 리조또" },
  { id: 5, category: "양식", name: "부채살 스테이크 & 구운 야채", price: 22900, kcal: 860, emoji: "🥩", color: "#FFF0F2", desc: "육즙 가득 미디엄으로 구운 소고기 부채살과 아스파라거스·방울토마토 가니쉬" },
  { id: 6, category: "양식", name: "치즈 오븐 볼로네제 라자냐", price: 14500, kcal: 890, emoji: "🧀", color: "#FFF1E7", desc: "넓은 파스타 면 사이사이 진한 미트 라구 소스와 치즈를 겹겹이 쌓아 구운 요리" },
  { id: 7, category: "양식", name: "닭가슴살 시저 샐러드 볼", price: 10900, kcal: 410, emoji: "🥗", color: "#E9F7E9", desc: "수비드 닭가슴살, 로메인, 크루통, 파마산 치즈에 고소한 시저 드레싱을 곁들인 볼" },
  { id: 8, category: "양식", name: "수제 떡갈비 함박 스테이크", price: 13900, kcal: 820, emoji: "🍳", color: "#FFF6DE", desc: "두툼하게 치대 구운 수제 함박 위에 반숙 계란 프라이와 데미글라스 소스를 올린 메뉴" },
  { id: 9, category: "양식", name: "감바스 알 아히요 & 바게트", price: 15900, kcal: 720, emoji: "🍤", color: "#FFF1E7", desc: "마늘 향을 우려낸 올리브 오일에 통새우와 페페론치노를 끓여 바게트와 즐기는 요리" },
  { id: 10, category: "양식", name: "단호박 크림 스프 & 마늘빵", price: 7900, kcal: 430, emoji: "🥣", color: "#F1ECFF", desc: "달콤하고 부드럽게 갈아낸 단호박 스프와 바삭하게 구운 갈릭 바게트 세트" },

  // ======================== 8. 족발·보쌈 (10개) ========================
  { id: 1, category: "족발·보쌈", name: "온기 가득 앞다리 족발 (소)", price: 27000, kcal: 1480, emoji: "🥩", color: "#FFF1E7", desc: "매일 갓 삶아 쫀득한 껍질과 부드러운 살코기 비율이 황금빛인 앞다리 족발" },
  { id: 2, category: "족발·보쌈", name: "부드러운 한방 수육 보쌈 (소)", price: 26000, kcal: 1360, emoji: "🥓", color: "#FFF6DE", desc: "잡내 없이 야들야들하게 삶아낸 삼겹 수육과 아삭한 보쌈김치·무말랭이 구성" },
  { id: 3, category: "족발·보쌈", name: "족발 · 보쌈 반반 실속 세트", price: 31000, kcal: 1590, emoji: "🍖", color: "#FFF0F2", desc: "쫄깃한 족발과 담백한 보쌈 수육을 한 번에 맛볼 수 있는 인기 반반 세트" },
  { id: 4, category: "족발·보쌈", name: "화끈 직화 불족발 (소)", price: 28000, kcal: 1420, emoji: "🔥", color: "#FFF0F2", desc: "특제 매운 양념을 발라 직화로 구워내 스트레스 풀리는 화끈한 불족발" },
  { id: 5, category: "족발·보쌈", name: "알싸한 마늘 소스 보쌈 (소)", price: 27500, kcal: 1440, emoji: "🧄", color: "#FFF6DE", desc: "달콤 알싸한 수제 마늘 소스를 부드러운 보쌈 수육 위에 듬뿍 얹어 먹는 별미" },
  { id: 6, category: "족발·보쌈", name: "1인 혼밥 보쌈 정식 도시락", price: 12900, kcal: 740, emoji: "🍱", color: "#E9F7E9", desc: "혼자서도 알차게 즐기는 보쌈 수육, 공깃밥, 보쌈김치, 쌈채소 1인 도시락" },
  { id: 7, category: "족발·보쌈", name: "1인 순살 족발 & 비빔막국수", price: 13900, kcal: 810, emoji: "🥩", color: "#FFF1E7", desc: "뼈를 발라 먹기 편한 순살 족발과 새콤달콤 비빔막국수를 묶은 1인 세트" },
  { id: 8, category: "족발·보쌈", name: "새콤 달콤 쟁반 비빔 막국수", price: 8500, kcal: 540, emoji: "🍜", color: "#E9F7E9", desc: "메밀면과 신선한 야채, 과일 숙성 비빔장이 족발·보쌈과 찰떡궁합인 사이드" },
  { id: 9, category: "족발·보쌈", name: "톡 쏘는 해파리 냉채 족발 (소)", price: 29000, kcal: 1280, emoji: "🥗", color: "#F1ECFF", desc: "얇게 썬 족발과 꼬들꼬들한 해파리, 오이채를 겨자 소스에 버무린 상큼한 냉채족발" },
  { id: 10, category: "족발·보쌈", name: "날치알 주먹밥 & 계란찜 세트", price: 6500, kcal: 490, emoji: "🍙", color: "#F1ECFF", desc: "톡톡 터지는 날치알 마요 주먹밥과 폭신한 뚝배기 계란찜 곁들임 세트" },

  // ======================== 9. 패스트푸드 (10개) ========================
  { id: 1, category: "패스트푸드", name: "더블 비프 치즈버거 세트", price: 9900, kcal: 980, emoji: "🍔", color: "#FFF6DE", desc: "육즙 가득 순쇠고기 패티 2장과 진한 체다 치즈가 녹아든 클래식 버거 세트" },
  { id: 2, category: "패스트푸드", name: "바삭 통가슴살 치킨버거 세트", price: 9200, kcal: 890, emoji: "🍗", color: "#FFF1E7", desc: "두툼한 통닭가슴살 치킨 패티와 아삭한 양상추, 특제 소스가 어우러진 세트" },
  { id: 3, category: "패스트푸드", name: "불고기 디럭스 버거 세트", price: 8500, kcal: 840, emoji: "🍔", color: "#E9F7E9", desc: "한국식 달콤 짭짤한 불고기 소스와 신선한 토마토·양상추를 더한 버거 세트" },
  { id: 4, category: "패스트푸드", name: "통새우 패티 슈림프버거 세트", price: 9500, kcal: 820, emoji: "🍤", color: "#FFF0F2", desc: "탱글한 통새우가 씹히는 새우 패티에 상큼한 타르타르 소스를 곁들인 버거 세트" },
  { id: 5, category: "패스트푸드", name: "베이컨 에그 머핀 & 해시브라운", price: 6500, kcal: 540, emoji: "🥪", color: "#FFF6DE", desc: "담백한 잉글리시 머핀 속에 구운 베이컨·계란과 바삭한 해시브라운을 더한 콤보" },
  { id: 6, category: "패스트푸드", name: "칠리 치즈 핫도그 & 감자튀김", price: 7800, kcal: 760, emoji: "🌭", color: "#FFF1E7", desc: "뽀드득한 훈제 소시지 위에 매콤한 미트 칠리 소스와 치즈를 얹은 핫도그 세트" },
  { id: 7, category: "패스트푸드", name: "비프 치즈 부리또 볼", price: 8900, kcal: 670, emoji: "🌯", color: "#E9F7E9", desc: "멕시칸 시즈닝 비프, 사워크림, 살사, 옥수수 콘을 또띠아에 꽉 채운 든든한 메뉴" },
  { id: 8, category: "패스트푸드", name: "바삭 치킨 너겟 (10조각) & 소스", price: 5500, kcal: 480, emoji: "🍗", color: "#F1ECFF", desc: "한 입 크기로 바삭하게 튀긴 순살 치킨 너겟 10조각과 스위트 칠리·머스타드 소스" },
  { id: 9, category: "패스트푸드", name: "트러플 파마산 양념 감자튀김", price: 4500, kcal: 440, emoji: "🍟", color: "#FFF6DE", desc: "갓 튀긴 바삭한 감자튀김에 향긋한 트러플 파마산 시즈닝을 뿌려 흔들어 먹는 사이드" },
  { id: 10, category: "패스트푸드", name: "크리스피 치킨 랩 샌드위치", price: 6200, kcal: 460, emoji: "🌮", color: "#F1ECFF", desc: "부드러운 밀 또띠아에 바삭한 치킨 텐더와 신선한 채소를 돌돌 말아낸 간편식" },

  // ======================== 10. 카페·디저트 (10개) ========================
  { id: 1, category: "카페·디저트", name: "아이스 아메리카노", price: 4500, kcal: 15, emoji: "☕", color: "#E9F7E9", desc: "고소하고 깔끔한 산미의 스페셜티 원두로 추출한 시원한 아이스 아메리카노" },
  { id: 2, category: "카페·디저트", name: "바닐라 크림 콜드브루", price: 6300, kcal: 210, emoji: "🧋", color: "#FFF6DE", desc: "깔끔하게 우려낸 콜드브루 위에 달콤 부드러운 바닐라 크림 폼을 올린 라떼" },
  { id: 3, category: "카페·디저트", name: "흑당 버블 밀크티", price: 6800, kcal: 420, emoji: "🧋", color: "#FFF1E7", desc: "진한 홍차 밀크티에 달콤한 흑당 시럽과 쫀득쫀득한 타피오카 펄을 가득 담은 음료" },
  { id: 4, category: "카페·디저트", name: "딸기 생크림 라떼", price: 6500, kcal: 340, emoji: "🍓", color: "#FFF0F2", desc: "달콤한 국내산 딸기 과육 청과 고소한 우유, 부드러운 생크림이 어우러진 라떼" },
  { id: 5, category: "카페·디저트", name: "말차 오트 라떼", price: 6200, kcal: 230, emoji: "🍵", color: "#E9F7E9", desc: "쌉싸름한 제주 첫물 말차와 고소한 귀리 음료가 조화롭게 어우러진 비건 라떼" },
  { id: 6, category: "카페·디저트", name: "자몽 허니 블랙티", price: 5800, kcal: 190, emoji: "🍹", color: "#FFF1E7", desc: "상큼 쌉싸름한 자몽 과육과 달콤한 꿀, 향긋한 홍차가 어우러진 리프레시 티" },
  { id: 7, category: "카페·디저트", name: "크로플 & 바닐라 아이스크림", price: 7500, kcal: 520, emoji: "🧇", color: "#FFF6DE", desc: "버터 풍미 가득하게 구운 바삭한 크로플 위에 시원한 바닐라 아이스크림을 올린 디저트" },
  { id: 8, category: "카페·디저트", name: "뉴욕 치즈케이크 (조각)", price: 6900, kcal: 450, emoji: "🍰", color: "#FFF6DE", desc: "진한 크림치즈를 묵직하고 촉촉하게 구워낸 정통 뉴욕 스타일 치즈케이크" },
  { id: 9, category: "카페·디저트", name: "컵 티라미수", price: 6500, kcal: 390, emoji: "🍮", color: "#F1ECFF", desc: "에스프레소를 적신 시트 위에 마스카포네 치즈 크림과 코코아 파우더를 올린 디저트" },
  { id: 10, category: "카페·디저트", name: "클럽 샌드위치", price: 8900, kcal: 560, emoji: "🥪", color: "#E9F7E9", desc: "구운 식빵 사이에 닭가슴살, 베이컨, 계란, 치즈, 신선한 야채를 풍성하게 쌓은 브런치" }
];
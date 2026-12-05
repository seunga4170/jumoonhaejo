// ===============================================
// 주문해조 - 카테고리별 화면 메뉴 데이터
// 가게 정보는 넣지 않고 "메뉴"만 관리합니다.
// 메뉴를 추가하거나 고칠 때는 이 파일만 수정하면 돼요.
// ===============================================

// 1. 카테고리 목록 (화면에 보이는 순서대로)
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

// 2. 메뉴 목록
// id: 카테고리 안에서의 번호(1~10) / price: 원 / kcal: 1인분 칼로리
// color: 이모지 뒤에 깔리는 파스텔 배경색
const MENUS = [
  // ---------- 한식 ----------
  { id: 1, category: "한식", name: "김치찌개 정식", price: 9000, kcal: 620, emoji: "🍲", color: "#FFF0F2", desc: "푹 익은 김치와 돼지고기가 듬뿍 들어간 얼큰한 찌개" },
  { id: 2, category: "한식", name: "된장찌개 정식", price: 9000, kcal: 560, emoji: "🥘", color: "#FFF1E7", desc: "두부와 애호박을 넣어 구수하게 끓인 집밥 된장찌개" },
  { id: 3, category: "한식", name: "제육볶음 덮밥", price: 9500, kcal: 870, emoji: "🍛", color: "#FFF6DE", desc: "매콤달콤한 고추장 양념에 볶은 돼지고기 덮밥" },
  { id: 4, category: "한식", name: "돌솥 비빔밥", price: 10000, kcal: 680, emoji: "🍚", color: "#E9F7E9", desc: "여러 나물과 고추장을 뜨거운 돌솥에 비벼 먹는 한 그릇" },
  { id: 5, category: "한식", name: "소불고기 정식", price: 12000, kcal: 720, emoji: "🥩", color: "#F1ECFF", desc: "달콤한 간장 양념에 재운 소고기 불고기와 밥, 반찬" },
  { id: 6, category: "한식", name: "해물 순두부찌개", price: 9500, kcal: 520, emoji: "🍲", color: "#FFF0F2", desc: "몽글몽글한 순두부와 바지락, 새우를 넣은 순두부찌개" },
  { id: 7, category: "한식", name: "뚝배기 불고기", price: 11000, kcal: 650, emoji: "🥘", color: "#FFF1E7", desc: "자작한 국물에 당면과 불고기를 함께 끓인 뚝배기" },
  { id: 8, category: "한식", name: "왕갈비탕", price: 13000, kcal: 600, emoji: "🍖", color: "#FFF6DE", desc: "큼직한 소갈비를 오래 고아 낸 맑고 진한 국물" },
  { id: 9, category: "한식", name: "시원한 물냉면", price: 10000, kcal: 480, emoji: "🍜", color: "#E9F7E9", desc: "살얼음 동동 띄운 육수에 쫄깃한 메밀면" },
  { id: 10, category: "한식", name: "김치볶음밥 & 계란후라이", price: 8500, kcal: 750, emoji: "🍳", color: "#F1ECFF", desc: "고소하게 볶은 김치볶음밥 위에 반숙 계란후라이" },

  // ---------- 분식 ----------
  { id: 1, category: "분식", name: "로제 크림 떡볶이", price: 14500, kcal: 980, emoji: "🌶️", color: "#FFF0F2", desc: "매콤한 고추장 소스에 크림을 더한 꾸덕한 로제 떡볶이" },
  { id: 2, category: "분식", name: "매콤 국물 떡볶이 & 어묵", price: 11000, kcal: 670, emoji: "🍢", color: "#FFF1E7", desc: "국물이 자작한 옛날식 떡볶이와 부산 어묵" },
  { id: 3, category: "분식", name: "참치 치즈 김밥", price: 5200, kcal: 590, emoji: "🍙", color: "#FFF6DE", desc: "마요 참치와 고소한 치즈를 듬뿍 넣은 김밥" },
  { id: 4, category: "분식", name: "키토 계란 김밥", price: 5800, kcal: 360, emoji: "🥚", color: "#E9F7E9", desc: "밥 대신 계란지단을 가득 채운 저탄수 김밥" },
  { id: 5, category: "분식", name: "찰순대 내장 모둠", price: 8500, kcal: 640, emoji: "🌭", color: "#F1ECFF", desc: "쫀득한 찰순대와 간, 허파를 함께 담은 모둠" },
  { id: 6, category: "분식", name: "모둠 튀김 (오징어·김말이·고구마)", price: 9500, kcal: 820, emoji: "🍤", color: "#FFF0F2", desc: "바삭하게 튀긴 오징어, 김말이, 고구마 튀김 세트" },
  { id: 7, category: "분식", name: "치즈 듬뿍 라볶이", price: 12500, kcal: 910, emoji: "🍜", color: "#FFF1E7", desc: "라면 사리와 떡볶이 위에 모짜렐라 치즈를 녹여 낸 라볶이" },
  { id: 8, category: "분식", name: "꼬마김밥 10줄 세트", price: 8000, kcal: 740, emoji: "🍙", color: "#FFF6DE", desc: "한입에 쏙 들어가는 꼬마김밥과 겨자 소스" },
  { id: 9, category: "분식", name: "쫄면 야채 무침", price: 8500, kcal: 550, emoji: "🥗", color: "#E9F7E9", desc: "쫄깃한 면과 아삭한 채소를 새콤달콤하게 무친 쫄면" },
  { id: 10, category: "분식", name: "순살 닭강정 소자", price: 13900, kcal: 960, emoji: "🍗", color: "#F1ECFF", desc: "바삭한 순살 닭에 달콤한 강정 소스를 버무린 소자" },

  // ---------- 치킨 ----------
  { id: 1, category: "치킨", name: "후라이드 치킨", price: 20000, kcal: 1900, emoji: "🍗", color: "#FFF6DE", desc: "겉은 바삭하고 속은 촉촉한 기본 후라이드 한 마리" },
  { id: 2, category: "치킨", name: "양념 치킨", price: 21000, kcal: 2100, emoji: "🍗", color: "#FFF0F2", desc: "달콤 매콤한 양념을 골고루 입힌 양념 치킨 한 마리" },
  { id: 3, category: "치킨", name: "간장 마늘 치킨", price: 22000, kcal: 1950, emoji: "🧄", color: "#FFF1E7", desc: "짭조름한 간장 소스에 구운 마늘 향을 더한 치킨" },
  { id: 4, category: "치킨", name: "반반 치킨 (후라이드+양념)", price: 21000, kcal: 2000, emoji: "🍗", color: "#E9F7E9", desc: "후라이드와 양념을 반씩 담아 고민을 줄인 메뉴" },
  { id: 5, category: "치킨", name: "순살 후라이드", price: 22000, kcal: 1750, emoji: "🍗", color: "#F1ECFF", desc: "뼈 없이 먹기 편한 순살 후라이드 치킨" },
  { id: 6, category: "치킨", name: "치즈 시즈닝 치킨", price: 22000, kcal: 2050, emoji: "🧀", color: "#FFF6DE", desc: "달콤 짭짤한 치즈 가루를 듬뿍 뿌린 치킨" },
  { id: 7, category: "치킨", name: "파채 듬뿍 파닭", price: 22000, kcal: 1800, emoji: "🥬", color: "#E9F7E9", desc: "바삭한 치킨 위에 새콤한 소스와 파채를 듬뿍" },
  { id: 8, category: "치킨", name: "오븐 구이 치킨", price: 20000, kcal: 1350, emoji: "🔥", color: "#FFF1E7", desc: "기름에 튀기지 않고 오븐에 구워 담백한 치킨" },
  { id: 9, category: "치킨", name: "매운 양념 순살", price: 21000, kcal: 1900, emoji: "🌶️", color: "#FFF0F2", desc: "화끈하게 매운 양념을 입힌 순살 치킨" },
  { id: 10, category: "치킨", name: "윙 & 봉 콤보", price: 19000, kcal: 1500, emoji: "🍗", color: "#F1ECFF", desc: "바삭한 날개와 봉만 골라 담은 콤보" },

  // ---------- 피자 ----------
  { id: 1, category: "피자", name: "페퍼로니 피자 (L)", price: 23900, kcal: 2400, emoji: "🍕", color: "#FFF0F2", desc: "짭짤한 페퍼로니를 빈틈없이 올린 클래식 피자" },
  { id: 2, category: "피자", name: "콤비네이션 피자 (L)", price: 24900, kcal: 2500, emoji: "🍕", color: "#E9F7E9", desc: "피망, 양파, 햄, 올리브 등 다양한 토핑을 올린 피자" },
  { id: 3, category: "피자", name: "불고기 피자 (L)", price: 25900, kcal: 2600, emoji: "🍕", color: "#FFF1E7", desc: "달콤한 불고기와 버섯을 올린 한국식 피자" },
  { id: 4, category: "피자", name: "포테이토 피자 (L)", price: 25900, kcal: 2700, emoji: "🥔", color: "#FFF6DE", desc: "포슬포슬한 감자와 베이컨, 마요 소스를 올린 피자" },
  { id: 5, category: "피자", name: "고르곤졸라 & 꿀 피자", price: 18900, kcal: 1900, emoji: "🍯", color: "#FFF6DE", desc: "진한 고르곤졸라 치즈 피자를 꿀에 찍어 먹는 메뉴" },
  { id: 6, category: "피자", name: "쉬림프 피자 (L)", price: 28900, kcal: 2450, emoji: "🍤", color: "#FFF0F2", desc: "탱글한 통새우를 큼직하게 올린 피자" },
  { id: 7, category: "피자", name: "하와이안 피자 (L)", price: 22900, kcal: 2200, emoji: "🍍", color: "#E9F7E9", desc: "파인애플과 햄으로 달콤 짭짤한 피자" },
  { id: 8, category: "피자", name: "마르게리타 피자", price: 19900, kcal: 1800, emoji: "🍅", color: "#FFF0F2", desc: "토마토 소스, 모짜렐라, 바질만 올린 기본 피자" },
  { id: 9, category: "피자", name: "치즈 크러스트 페퍼로니", price: 27900, kcal: 2950, emoji: "🧀", color: "#FFF6DE", desc: "테두리에 치즈를 가득 채운 페퍼로니 피자" },
  { id: 10, category: "피자", name: "슈퍼 슈프림 피자 (L)", price: 27900, kcal: 2750, emoji: "🍕", color: "#F1ECFF", desc: "고기와 채소 토핑을 아낌없이 올린 푸짐한 피자" },

  // ---------- 중식 ----------
  { id: 1, category: "중식", name: "짜장면", price: 7000, kcal: 860, emoji: "🍜", color: "#FFF6DE", desc: "춘장에 볶은 양파와 돼지고기를 올린 기본 짜장면" },
  { id: 2, category: "중식", name: "짬뽕", price: 8500, kcal: 690, emoji: "🌶️", color: "#FFF0F2", desc: "해물과 채소를 센 불에 볶아 끓인 얼큰한 짬뽕" },
  { id: 3, category: "중식", name: "탕수육 (소)", price: 16000, kcal: 1200, emoji: "🍖", color: "#FFF1E7", desc: "바삭한 돼지고기 튀김과 새콤달콤한 소스" },
  { id: 4, category: "중식", name: "새우 볶음밥", price: 9000, kcal: 880, emoji: "🍛", color: "#E9F7E9", desc: "고슬고슬하게 볶은 밥에 새우와 짜장 소스를 곁들인 메뉴" },
  { id: 5, category: "중식", name: "간짜장", price: 8500, kcal: 920, emoji: "🍜", color: "#FFF6DE", desc: "물 없이 바로 볶아 더 진하고 고소한 짜장" },
  { id: 6, category: "중식", name: "마파두부밥", price: 9500, kcal: 780, emoji: "🍚", color: "#FFF0F2", desc: "얼얼하게 매운 두반장 소스에 두부를 졸인 덮밥" },
  { id: 7, category: "중식", name: "깐풍기 (소)", price: 18000, kcal: 1350, emoji: "🍗", color: "#FFF1E7", desc: "바삭한 닭튀김을 매콤달콤한 소스에 볶은 요리" },
  { id: 8, category: "중식", name: "군만두 8개", price: 6000, kcal: 520, emoji: "🥟", color: "#F1ECFF", desc: "겉은 바삭하고 속은 육즙 가득한 군만두" },
  { id: 9, category: "중식", name: "쟁반짜장 (2인)", price: 18000, kcal: 1700, emoji: "🍜", color: "#E9F7E9", desc: "해물과 채소를 넣어 큰 쟁반에 볶아 낸 2인분 짜장" },
  { id: 10, category: "중식", name: "유린기", price: 19000, kcal: 1150, emoji: "🥬", color: "#E9F7E9", desc: "바삭한 닭튀김에 새콤한 간장 소스와 양상추" },

  // ---------- 일식 ----------
  { id: 1, category: "일식", name: "모둠 초밥 12pcs", price: 17000, kcal: 650, emoji: "🍣", color: "#FFF0F2", desc: "광어, 연어, 새우 등 인기 초밥을 골고루 담은 세트" },
  { id: 2, category: "일식", name: "연어 초밥 10pcs", price: 16000, kcal: 560, emoji: "🍣", color: "#FFF1E7", desc: "두툼하게 썬 생연어를 올린 연어 초밥" },
  { id: 3, category: "일식", name: "등심 돈카츠 정식", price: 11000, kcal: 980, emoji: "🍱", color: "#FFF6DE", desc: "두툼한 등심을 바삭하게 튀긴 돈카츠와 밥, 장국" },
  { id: 4, category: "일식", name: "냉모밀", price: 9000, kcal: 450, emoji: "🍜", color: "#E9F7E9", desc: "시원한 쯔유 육수에 메밀면을 담근 여름 메뉴" },
  { id: 5, category: "일식", name: "규동", price: 9500, kcal: 780, emoji: "🍚", color: "#F1ECFF", desc: "달콤 짭짤하게 졸인 소고기와 양파를 올린 덮밥" },
  { id: 6, category: "일식", name: "생연어 덮밥", price: 13500, kcal: 620, emoji: "🍣", color: "#FFF1E7", desc: "밥 위에 생연어를 듬뿍 올린 사케동" },
  { id: 7, category: "일식", name: "돈코츠 라멘", price: 10500, kcal: 850, emoji: "🍜", color: "#FFF6DE", desc: "진한 돼지뼈 육수에 차슈와 반숙 계란을 올린 라멘" },
  { id: 8, category: "일식", name: "새우튀김 우동", price: 9500, kcal: 640, emoji: "🍤", color: "#FFF0F2", desc: "탱탱한 우동면에 바삭한 새우튀김을 올린 우동" },
  { id: 9, category: "일식", name: "치즈 돈카츠", price: 13000, kcal: 1150, emoji: "🧀", color: "#FFF6DE", desc: "자르면 치즈가 쭉 늘어나는 돈카츠" },
  { id: 10, category: "일식", name: "닭 가라아게", price: 6500, kcal: 480, emoji: "🍗", color: "#E9F7E9", desc: "간장 양념에 재워 바삭하게 튀긴 일본식 닭튀김" },

  // ---------- 양식 ----------
  { id: 1, category: "양식", name: "베이컨 까르보나라", price: 13000, kcal: 920, emoji: "🍝", color: "#FFF6DE", desc: "고소한 크림 소스에 바삭한 베이컨을 넣은 파스타" },
  { id: 2, category: "양식", name: "토마토 해산물 파스타", price: 14000, kcal: 720, emoji: "🍅", color: "#FFF0F2", desc: "새우, 홍합, 오징어를 넣은 새콤한 토마토 파스타" },
  { id: 3, category: "양식", name: "알리오 올리오", price: 11000, kcal: 650, emoji: "🧄", color: "#E9F7E9", desc: "마늘과 올리브유로 담백하게 볶은 파스타" },
  { id: 4, category: "양식", name: "로제 파스타", price: 13500, kcal: 850, emoji: "🍝", color: "#FFF0F2", desc: "토마토와 크림을 섞어 부드러운 로제 소스 파스타" },
  { id: 5, category: "양식", name: "수제 함박 스테이크", price: 15000, kcal: 880, emoji: "🍖", color: "#FFF1E7", desc: "육즙 가득한 수제 패티에 데미글라스 소스" },
  { id: 6, category: "양식", name: "버섯 크림 리조또", price: 13000, kcal: 780, emoji: "🍄", color: "#F1ECFF", desc: "여러 버섯을 넣어 진하게 끓인 크림 리조또" },
  { id: 7, category: "양식", name: "부채살 스테이크", price: 22000, kcal: 750, emoji: "🥩", color: "#FFF1E7", desc: "부드러운 부채살을 구워 구운 채소와 함께" },
  { id: 8, category: "양식", name: "치킨 시저 샐러드", price: 10000, kcal: 380, emoji: "🥗", color: "#E9F7E9", desc: "로메인과 그릴 치킨에 시저 드레싱을 뿌린 샐러드" },
  { id: 9, category: "양식", name: "데미 오므라이스", price: 11000, kcal: 820, emoji: "🍳", color: "#FFF6DE", desc: "부드러운 계란으로 감싼 볶음밥에 데미 소스" },
  { id: 10, category: "양식", name: "빠네 크림 파스타", price: 15500, kcal: 1150, emoji: "🥖", color: "#FFF6DE", desc: "속을 파낸 빵 안에 크림 파스타를 가득 담은 메뉴" },

  // ---------- 족발·보쌈 ----------
  { id: 1, category: "족발·보쌈", name: "앞다리 족발 (중)", price: 33000, kcal: 1900, emoji: "🍖", color: "#FFF1E7", desc: "쫄깃한 껍질과 부드러운 살코기의 기본 족발" },
  { id: 2, category: "족발·보쌈", name: "불족발 (중)", price: 35000, kcal: 2100, emoji: "🔥", color: "#FFF0F2", desc: "매콤한 양념을 발라 불향 나게 구운 족발" },
  { id: 3, category: "족발·보쌈", name: "반반 족발 (중)", price: 35000, kcal: 2000, emoji: "🍖", color: "#FFF6DE", desc: "기본 족발과 불족발을 반씩 담은 메뉴" },
  { id: 4, category: "족발·보쌈", name: "냉채 족발", price: 34000, kcal: 1700, emoji: "🥒", color: "#E9F7E9", desc: "얇게 썬 족발에 채소와 톡 쏘는 겨자 소스" },
  { id: 5, category: "족발·보쌈", name: "보쌈 (중)", price: 33000, kcal: 1650, emoji: "🥩", color: "#F1ECFF", desc: "부드럽게 삶은 수육과 김치, 무말랭이" },
  { id: 6, category: "족발·보쌈", name: "마늘 보쌈 (중)", price: 35000, kcal: 1750, emoji: "🧄", color: "#FFF6DE", desc: "수육 위에 달콤한 마늘 소스를 듬뿍 올린 보쌈" },
  { id: 7, category: "족발·보쌈", name: "족발 + 보쌈 세트", price: 45000, kcal: 2600, emoji: "🍖", color: "#FFF1E7", desc: "족발과 보쌈을 한 번에 즐기는 2~3인 세트" },
  { id: 8, category: "족발·보쌈", name: "1인 미니 족발", price: 15900, kcal: 950, emoji: "🍖", color: "#FFF0F2", desc: "혼자 먹기 좋은 양으로 담은 미니 족발" },
  { id: 9, category: "족발·보쌈", name: "비빔 막국수", price: 8000, kcal: 520, emoji: "🍜", color: "#E9F7E9", desc: "족발, 보쌈과 잘 어울리는 새콤한 막국수" },
  { id: 10, category: "족발·보쌈", name: "김치 주먹밥", price: 4000, kcal: 350, emoji: "🍙", color: "#F1ECFF", desc: "김치와 김가루를 넣어 뭉친 한입 주먹밥" },

  // ---------- 패스트푸드 ----------
  { id: 1, category: "패스트푸드", name: "치즈버거 세트", price: 7900, kcal: 1050, emoji: "🍔", color: "#FFF6DE", desc: "치즈버거와 감자튀김, 콜라가 함께 나오는 세트" },
  { id: 2, category: "패스트푸드", name: "불고기버거 세트", price: 7500, kcal: 980, emoji: "🍔", color: "#FFF1E7", desc: "달콤한 불고기 소스 버거와 감자튀김, 콜라" },
  { id: 3, category: "패스트푸드", name: "더블 패티 버거 세트", price: 9900, kcal: 1350, emoji: "🍔", color: "#FFF0F2", desc: "두툼한 패티를 두 장 넣은 든든한 버거 세트" },
  { id: 4, category: "패스트푸드", name: "크리스피 치킨버거 세트", price: 7900, kcal: 1000, emoji: "🍗", color: "#FFF6DE", desc: "바삭한 통닭다리살 패티를 넣은 버거 세트" },
  { id: 5, category: "패스트푸드", name: "새우버거 세트", price: 7500, kcal: 920, emoji: "🍤", color: "#FFF1E7", desc: "통새우 패티와 타르타르 소스를 넣은 버거 세트" },
  { id: 6, category: "패스트푸드", name: "칠리 핫도그", price: 4500, kcal: 410, emoji: "🌭", color: "#FFF0F2", desc: "소시지 위에 매콤한 칠리 소스를 올린 핫도그" },
  { id: 7, category: "패스트푸드", name: "감자튀김 (L)", price: 3500, kcal: 480, emoji: "🍟", color: "#FFF6DE", desc: "갓 튀겨 바삭한 큰 사이즈 감자튀김" },
  { id: 8, category: "패스트푸드", name: "치킨너겟 6조각", price: 4000, kcal: 290, emoji: "🍗", color: "#E9F7E9", desc: "한입 크기 치킨너겟과 소스 2종" },
  { id: 9, category: "패스트푸드", name: "비프 타코 2개", price: 7900, kcal: 560, emoji: "🌮", color: "#F1ECFF", desc: "양념 소고기와 채소, 살사 소스를 넣은 타코" },
  { id: 10, category: "패스트푸드", name: "모짜렐라 치즈스틱 4개", price: 4500, kcal: 440, emoji: "🧀", color: "#FFF6DE", desc: "쭉 늘어나는 모짜렐라 치즈스틱" },

  // ---------- 카페·디저트 ----------
  { id: 1, category: "카페·디저트", name: "아이스 아메리카노", price: 4500, kcal: 15, emoji: "☕", color: "#FFF6DE", desc: "고소한 원두로 내린 시원한 아메리카노" },
  { id: 2, category: "카페·디저트", name: "바닐라 크림 콜드브루", price: 6300, kcal: 210, emoji: "🥤", color: "#FFF1E7", desc: "콜드브루 위에 달콤한 바닐라 크림을 올린 음료" },
  { id: 3, category: "카페·디저트", name: "흑당 버블 밀크티", price: 6800, kcal: 420, emoji: "🧋", color: "#F1ECFF", desc: "쫀득한 타피오카 펄과 진한 흑당 시럽의 밀크티" },
  { id: 4, category: "카페·디저트", name: "딸기 생크림 라떼", price: 6500, kcal: 340, emoji: "🍓", color: "#FFF0F2", desc: "생딸기 청과 우유, 생크림을 올린 딸기 라떼" },
  { id: 5, category: "카페·디저트", name: "말차 오트 라떼", price: 6200, kcal: 230, emoji: "🍵", color: "#E9F7E9", desc: "쌉싸름한 말차에 고소한 귀리 우유를 더한 라떼" },
  { id: 6, category: "카페·디저트", name: "자몽 허니 블랙티", price: 5800, kcal: 190, emoji: "🍹", color: "#FFF0F2", desc: "자몽과 꿀을 넣은 상큼한 홍차" },
  { id: 7, category: "카페·디저트", name: "크로플 & 바닐라 아이스크림", price: 7500, kcal: 520, emoji: "🧇", color: "#FFF6DE", desc: "바삭한 크로플 위에 바닐라 아이스크림 한 스쿱" },
  { id: 8, category: "카페·디저트", name: "뉴욕 치즈케이크 (조각)", price: 6900, kcal: 450, emoji: "🍰", color: "#FFF1E7", desc: "꾸덕하고 진한 정통 뉴욕 치즈케이크 한 조각" },
  { id: 9, category: "카페·디저트", name: "컵 티라미수", price: 6500, kcal: 390, emoji: "🍮", color: "#F1ECFF", desc: "마스카포네 크림과 에스프레소 시트를 층층이 쌓은 디저트" },
  { id: 10, category: "카페·디저트", name: "클럽 샌드위치", price: 8900, kcal: 560, emoji: "🥪", color: "#E9F7E9", desc: "햄, 베이컨, 치즈, 채소를 겹겹이 넣은 샌드위치" }
];

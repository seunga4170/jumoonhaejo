// ===============================================
// 주문해조 - 카테고리별 화면 스크립트
// category.html / menu.html / detail.html 세 화면이 같이 사용합니다.
// 각 HTML의 <body data-page="..."> 값을 보고 알맞은 화면을 그려요.
// ===============================================

// 1. 다른 조원 화면 경로 (파일 이름이 정해지면 여기만 바꾸면 돼요)
const HOME_PAGE = "../index.html";     // 메인 홈
const CART_PAGE = "../cart.html";      // 장바구니 화면
const PAYMENT_PAGE = "../payment.html"; // 결제 화면 (저금하기)

// 2. localStorage 키 이름 (장바구니·결제 담당 조원과 맞춰야 해요)
const CART_KEY = "cart";
const ORDER_KEY = "order";

// ---------- 공통으로 쓰는 작은 함수들 ----------

// 주소창의 ?cat=분식&id=3 같은 값을 꺼내요.
function getParam(name) {
  return new URLSearchParams(window.location.search).get(name);
}

// 14500 → "14,500원"
function won(number) {
  return number.toLocaleString("ko-KR") + "원";
}

// 1950 → "1,950kcal"
function kcal(number) {
  return number.toLocaleString("ko-KR") + "kcal";
}

// 카테고리 이름으로 카테고리 정보를 찾아요. 없으면 첫 번째 카테고리를 돌려줘요.
function findCategory(name) {
  return CATEGORIES.find((category) => category.name === name) || CATEGORIES[0];
}

// 특정 카테고리의 메뉴만 골라요.
function menusOf(categoryName) {
  return MENUS.filter((menu) => menu.category === categoryName);
}

// 각 화면으로 가는 주소를 만들어요.
function menuUrl(categoryName) {
  return `menu.html?cat=${encodeURIComponent(categoryName)}`;
}
function detailUrl(categoryName, id) {
  return `detail.html?cat=${encodeURIComponent(categoryName)}&id=${id}`;
}

// localStorage를 안전하게 읽고 써요. (사생활 보호 모드 등에서 오류가 나도 화면은 동작하게)
function readList(key) {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    return [];
  }
}
function writeList(key, list) {
  try {
    localStorage.setItem(key, JSON.stringify(list));
    return true;
  } catch (error) {
    alert("저장 공간을 사용할 수 없어요. 브라우저 설정을 확인해 주세요.");
    return false;
  }
}

// 카테고리 아이콘 버튼 하나를 만들어요. (메인 화면과 같은 .category 디자인)
function createCategoryButton(category, selectedName) {
  const button = document.createElement("button");
  const isSelected = category.name === selectedName;
  button.type = "button";
  button.className = "category" + (isSelected ? " selected" : "");
  button.setAttribute("aria-pressed", String(isSelected));
  button.innerHTML = `
    <span class="category-emoji" aria-hidden="true">${category.emoji}</span>
    <span class="category-name">${category.name}</span>`;
  // 가게 목록이 아니라 바로 "메뉴 목록"으로 이동해요.
  button.addEventListener("click", () => {
    window.location.href = menuUrl(category.name);
  });
  return button;
}

// 화면 아래쪽에 잠깐 떴다 사라지는 안내 메시지
function showToast(message, actionText, onAction) {
  const toast = document.querySelector("#toast");
  if (!toast) return;
  toast.innerHTML = `<span>${message}</span>`;
  if (actionText) {
    const actionButton = document.createElement("button");
    actionButton.type = "button";
    actionButton.textContent = actionText;
    actionButton.addEventListener("click", onAction);
    toast.appendChild(actionButton);
  }
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 3000);
}

// ---------- 화면 1. 카테고리 화면 ----------
function renderCategoryPage() {
  const list = document.querySelector("#categoryList");
  CATEGORIES.forEach((category) => {
    list.appendChild(createCategoryButton(category, null));
  });
}

// ---------- 화면 2. 메뉴 목록 화면 ----------
function renderMenuPage() {
  const category = findCategory(getParam("cat"));
  const menus = menusOf(category.name);
  let sortType = "default";

  // 제목, 메뉴 개수, 브라우저 탭 제목
  document.querySelector("#pageTitle").textContent = `${category.emoji} ${category.name}`;
  document.querySelector("#menuCount").textContent = `메뉴 ${menus.length}개`;
  document.title = `${category.name} | 주문해조`;

  // 위쪽 가로 스크롤 카테고리 (현재 카테고리는 선택 상태)
  const scroll = document.querySelector("#categoryScroll");
  CATEGORIES.forEach((item) => {
    scroll.appendChild(createCategoryButton(item, category.name));
  });
  // 선택된 카테고리가 화면 가운데쯤 보이도록 스크롤
  const selected = scroll.querySelector(".selected");
  if (selected) {
    const left = selected.getBoundingClientRect().left - scroll.getBoundingClientRect().left;
    scroll.scrollLeft += left - scroll.clientWidth / 2 + selected.clientWidth / 2;
  }

  // 정렬 방법
  const sorters = {
    default: (a, b) => a.id - b.id,
    priceLow: (a, b) => a.price - b.price,
    priceHigh: (a, b) => b.price - a.price,
    kcalLow: (a, b) => a.kcal - b.kcal
  };

  // 메뉴 카드 그리기
  function drawMenus() {
    const list = document.querySelector("#menuList");
    list.innerHTML = "";
    [...menus].sort(sorters[sortType]).forEach((menu) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "restaurant-card menu-card";
      card.innerHTML = `
        <span class="restaurant-image" style="background:${menu.color}" aria-hidden="true">${menu.emoji}</span>
        <span class="restaurant-info">
          <strong>${menu.name}</strong>
          <span class="restaurant-menu">${menu.desc}</span>
          <span class="menu-price">${won(menu.price)}</span>
          <span class="menu-kcal">🔥 ${kcal(menu.kcal)}</span>
        </span>`;
      card.addEventListener("click", () => {
        window.location.href = detailUrl(menu.category, menu.id);
      });
      list.appendChild(card);
    });
    document.querySelector("#emptyMessage").hidden = menus.length > 0;
  }

  // 정렬 칩 버튼 클릭
  document.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      sortType = chip.dataset.sort;
      document.querySelectorAll(".chip").forEach((other) => {
        other.classList.toggle("active", other === chip);
        other.setAttribute("aria-pressed", String(other === chip));
      });
      drawMenus();
    });
  });

  // 뒤로가기 → 카테고리 화면
  document.querySelector("#backButton").addEventListener("click", () => {
    window.location.href = "category.html";
  });

  drawMenus();
}

// ---------- 화면 3. 메뉴 선택 화면 ----------
function renderDetailPage() {
  const category = findCategory(getParam("cat"));
  const id = Number(getParam("id"));
  const menu = MENUS.find((item) => item.category === category.name && item.id === id);

  // 뒤로가기 → 같은 카테고리의 메뉴 목록
  document.querySelector("#backButton").addEventListener("click", () => {
    window.location.href = menuUrl(category.name);
  });

  // 메뉴를 못 찾으면 안내만 보여줘요.
  if (!menu) {
    document.querySelector("#detailContent").hidden = true;
    document.querySelector("#actionBar").hidden = true;
    document.querySelector("#notFound").hidden = false;
    return;
  }

  let quantity = 1;
  document.title = `${menu.name} | 주문해조`;
  document.querySelector("#pageTitle").textContent = category.name;
  document.querySelector("#detailHero").style.background = menu.color;
  document.querySelector("#detailEmoji").textContent = menu.emoji;
  document.querySelector("#detailCategory").textContent = `${category.emoji} ${category.name}`;
  document.querySelector("#detailName").textContent = menu.name;
  document.querySelector("#detailDesc").textContent = menu.desc;
  document.querySelector("#detailPrice").textContent = won(menu.price);
  document.querySelector("#detailKcal").textContent = kcal(menu.kcal);

  const minusButton = document.querySelector("#minusButton");
  const plusButton = document.querySelector("#plusButton");

  // 수량이 바뀔 때마다 총 금액·총 칼로리·버튼 문구를 다시 계산해요.
  function updateTotals() {
    document.querySelector("#quantity").textContent = quantity;
    document.querySelector("#totalPrice").textContent = won(menu.price * quantity);
    document.querySelector("#totalKcal").textContent = kcal(menu.kcal * quantity);
    document.querySelector("#payButton").textContent = `${won(menu.price * quantity)} 결제하기`;
    minusButton.disabled = quantity <= 1;
    plusButton.disabled = quantity >= 99;
  }

  minusButton.addEventListener("click", () => {
    if (quantity > 1) quantity -= 1;
    updateTotals();
  });
  plusButton.addEventListener("click", () => {
    if (quantity < 99) quantity += 1;
    updateTotals();
  });

  // 다른 조원 화면으로 넘겨줄 메뉴 정보 (가게 정보는 넣지 않아요)
  function makeItem() {
    return {
      id: menu.id,
      category: menu.category,
      name: menu.name,
      emoji: menu.emoji,
      price: menu.price,
      quantity: quantity,
      total: menu.price * quantity,
      kcal: menu.kcal,
      totalKcal: menu.kcal * quantity
    };
  }

  // [장바구니 담기] 같은 메뉴가 있으면 수량만 더해요.
  document.querySelector("#cartButton").addEventListener("click", () => {
    const cart = readList(CART_KEY);
    const item = makeItem();
    const same = cart.find((saved) => saved.category === item.category && saved.id === item.id);
    if (same) {
      same.quantity += item.quantity;
      same.total = same.price * same.quantity;
      same.totalKcal = same.kcal * same.quantity;
    } else {
      cart.push(item);
    }
    if (writeList(CART_KEY, cart)) {
      showToast("장바구니에 담았어요! 🛒", "장바구니 보기", () => {
        window.location.href = CART_PAGE;
      });
    }
  });

  // [바로 결제하기] 메뉴 1개짜리 배열로 저장하고 결제 화면으로 이동해요.
  document.querySelector("#payButton").addEventListener("click", () => {
    if (writeList(ORDER_KEY, [makeItem()])) {
      window.location.href = PAYMENT_PAGE;
    }
  });

  updateTotals();
}

// ---------- 하단 네비게이션 + 상단 장바구니 버튼 ----------
function setupBottomNav() {
  document.querySelectorAll(".nav-item, .icon-button[data-page]").forEach((button) => {
    button.addEventListener("click", () => {
      const page = button.dataset.page;
      if (page === "홈") {
        window.location.href = HOME_PAGE;
      } else if (page === "장바구니") {
        window.location.href = CART_PAGE;
      } else {
        alert(`${page} 화면은 준비 중이에요!`);
      }
    });
  });
}

// ---------- 시작 ----------
const currentPage = document.body.dataset.page;
if (currentPage === "category") renderCategoryPage();
if (currentPage === "menu") renderMenuPage();
if (currentPage === "detail") renderDetailPage();
setupBottomNav();

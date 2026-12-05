// =========================================================
// 주문해조 - 카테고리 파트 공통 스크립트 (category/category.js)
// 담당 흐름: 카테고리 선택(category.html) → 메뉴 목록(menu.html) → 메뉴 선택(detail.html)
// =========================================================

// [경로 상수] 다른 조원 화면 파일명과 맞출 때 여기만 수정하면 됩니다.
const CART_PAGE_URL = "../cart.html";       // 장바구니 화면 경로
const PAYMENT_PAGE_URL = "../payment.html"; // 결제(저금하기) 화면 경로
const HOME_PAGE_URL = "../index.html";      // 메인 홈 경로
const FAVORITES_PAGE_URL = "../myPage/index.html#favorites"; // 찜 목록 (마이페이지)
const MYPAGE_URL = "../myPage/index.html";  // 마이페이지 경로

// localStorage 키 상수
const STORAGE_CART_KEY = "cart";
const STORAGE_ORDER_KEY = "order";

// 금액 천 단위 콤마 포맷 함수
function formatPrice(num) {
  return Number(num).toLocaleString("ko-KR") + "원";
}

// 칼로리 천 단위 콤마 포맷 함수
function formatKcal(num) {
  return Number(num).toLocaleString("ko-KR") + "kcal";
}

// URL 쿼리스트링 파싱 헬퍼
function getQueryParam(key) {
  const params = new URLSearchParams(window.location.search);
  return params.get(key);
}

// localStorage 장바구니 배열 안전하게 불러오기
function getCartItems() {
  try {
    const raw = localStorage.getItem(STORAGE_CART_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) {
    return [];
  }
}

// localStorage에 안전하게 저장 (사생활 보호 모드 등에서 실패해도 화면이 멈추지 않도록)
function saveList(key, list) {
  try {
    localStorage.setItem(key, JSON.stringify(list));
    return true;
  } catch (e) {
    alert("저장 공간을 사용할 수 없어요. 브라우저 설정을 확인해 주세요.");
    return false;
  }
}

// 하단 네비게이션 장바구니 수량 뱃지 업데이트
function updateNavCartBadge() {
  const badge = document.getElementById("navCartBadge");
  if (!badge) return;

  const cartItems = getCartItems();
  const totalCount = cartItems.reduce((sum, item) => sum + (Number(item.quantity) || 1), 0);

  if (totalCount > 0) {
    badge.textContent = totalCount > 99 ? "99+" : String(totalCount);
    badge.hidden = false;
  } else {
    badge.hidden = true;
  }
}

// 하단 네비게이션 경로 동기화 (상수 기준으로 일괄 연결)
function syncBottomNavLinks() {
  const navMap = {
    home: HOME_PAGE_URL,
    favorites: FAVORITES_PAGE_URL,
    cart: CART_PAGE_URL,
    mypage: MYPAGE_URL
  };

  document.querySelectorAll(".bottom-nav .nav-item[data-nav]").forEach((link) => {
    const key = link.dataset.nav;
    if (navMap[key]) {
      link.setAttribute("href", navMap[key]);
    }
  });
}

// =========================================================
// [화면 1] 카테고리 선택 화면 (category.html)
// =========================================================
function initCategoryPage() {
  const gridEl = document.getElementById("categoryGrid");
  if (!gridEl) return;

  // 10개 카테고리를 5열 격자로 렌더링 (누르면 가게가 아니라 메뉴 목록으로 바로 이동)
  gridEl.innerHTML = CATEGORIES.map((cat) => {
    const targetUrl = `menu.html?cat=${encodeURIComponent(cat.name)}`;
    return `
      <a href="${targetUrl}" class="category-item" role="listitem">
        <div class="category-icon-box">${cat.emoji}</div>
        <span class="category-label">${cat.name}</span>
      </a>
    `;
  }).join("");
}

// =========================================================
// [화면 2] 메뉴 목록 화면 (menu.html?cat=카테고리명)
// =========================================================
function initMenuPage() {
  const titleEl = document.getElementById("currentCategoryTitle");
  const countEl = document.getElementById("menuCount");
  const stripEl = document.getElementById("categoryStrip");
  const listEl = document.getElementById("menuList");
  const sortChips = document.querySelectorAll(".sort-chip");

  if (!listEl || !stripEl) return;

  // 유효한 카테고리 확인 (없거나 잘못된 값이면 기본값 "한식")
  const validNames = CATEGORIES.map((c) => c.name);
  let selectedCategory = getQueryParam("cat");
  if (!validNames.includes(selectedCategory)) {
    selectedCategory = CATEGORIES[0].name;
  }

  let currentSort = "default";

  // 상단 가로 스크롤 카테고리 스트립 렌더링
  function renderCategoryStrip() {
    stripEl.innerHTML = CATEGORIES.map((cat) => {
      const isActive = cat.name === selectedCategory;
      return `
        <button
          type="button"
          class="category-item ${isActive ? "active" : ""}"
          data-cat="${cat.name}"
          role="tab"
          aria-selected="${isActive}"
        >
          <div class="category-icon-box">${cat.emoji}</div>
          <span class="category-label">${cat.name}</span>
        </button>
      `;
    }).join("");

    // 선택된 카테고리 아이콘이 가로 스크롤 중앙에 보이도록 자동 이동
    const activeBtn = stripEl.querySelector(".category-item.active");
    if (activeBtn) {
      activeBtn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
  }

  // 선택된 카테고리 + 정렬 기준에 맞춰 메뉴 카드 렌더링
  function renderMenuList() {
    titleEl.textContent = selectedCategory;
    document.title = `${selectedCategory} 메뉴 - 주문해조`;

    // 해당 카테고리의 메뉴만 필터링
    let filtered = MENU_DATA.filter((item) => item.category === selectedCategory);

    // 정렬 조건 적용
    if (currentSort === "price-asc") {
      filtered = [...filtered].sort((a, b) => a.price - b.price);
    } else if (currentSort === "price-desc") {
      filtered = [...filtered].sort((a, b) => b.price - a.price);
    } else if (currentSort === "kcal-asc") {
      filtered = [...filtered].sort((a, b) => a.kcal - b.kcal);
    }

    countEl.textContent = `메뉴 ${filtered.length}개`;

    // 메뉴 카드 렌더링 (왼쪽 100px 파스텔 이모지 + 오른쪽 메뉴명/설명/가격/칼로리)
    listEl.innerHTML = filtered.map((item) => {
      const detailUrl = `detail.html?cat=${encodeURIComponent(item.category)}&id=${item.id}`;
      return `
        <a href="${detailUrl}" class="menu-card">
          <div class="menu-thumb" style="background-color: ${item.color};">
            <span>${item.emoji}</span>
          </div>
          <div class="menu-info">
            <h2 class="menu-name">${item.name}</h2>
            <p class="menu-desc">${item.desc}</p>
            <div class="menu-bottom-row">
              <span class="menu-price">${formatPrice(item.price)}</span>
              <span class="kcal-pill">${formatKcal(item.kcal)}</span>
            </div>
          </div>
        </a>
      `;
    }).join("");
  }

  // 가로 스크롤 카테고리 클릭 시 새로고침 없이 즉시 전환 + URL 파라미터 갱신
  stripEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".category-item");
    if (!btn) return;

    const nextCat = btn.dataset.cat;
    if (!nextCat || nextCat === selectedCategory) return;

    selectedCategory = nextCat;
    const nextUrl = `menu.html?cat=${encodeURIComponent(selectedCategory)}`;
    window.history.replaceState(null, "", nextUrl);

    renderCategoryStrip();
    renderMenuList();
  });

  // 정렬 칩 버튼 클릭 이벤트
  sortChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      sortChips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      currentSort = chip.dataset.sort || "default";
      renderMenuList();
    });
  });

  renderCategoryStrip();
  renderMenuList();
}

// =========================================================
// [화면 3] 메뉴 선택 화면 (detail.html?cat=카테고리명&id=번호)
// =========================================================
function initDetailPage() {
  const catParam = getQueryParam("cat");
  const idParam = Number(getQueryParam("id"));

  // 카테고리와 id로 메뉴 찾기 (직접 접속 시에도 깨지지 않도록 기본 메뉴 폴백)
  const selectedMenu =
    MENU_DATA.find((item) => item.category === catParam && item.id === idParam) ||
    MENU_DATA.find((item) => item.category === catParam) ||
    MENU_DATA[0];

  // 상단 뒤로가기 링크를 해당 카테고리 메뉴 목록으로 설정
  const backBtn = document.getElementById("detailBackBtn");
  const headerCatEl = document.getElementById("detailHeaderCategory");
  if (backBtn) {
    backBtn.href = `menu.html?cat=${encodeURIComponent(selectedMenu.category)}`;
  }
  if (headerCatEl) {
    headerCatEl.textContent = selectedMenu.category;
  }

  // 메뉴 기본 정보 바인딩
  document.title = `${selectedMenu.name} - 주문해조`;
  document.getElementById("detailHeroBox").style.backgroundColor = selectedMenu.color;
  document.getElementById("detailEmoji").textContent = selectedMenu.emoji;
  document.getElementById("detailCategoryBadge").textContent = selectedMenu.category;
  document.getElementById("detailName").textContent = selectedMenu.name;
  document.getElementById("detailDesc").textContent = selectedMenu.desc;
  document.getElementById("detailUnitPrice").textContent = formatPrice(selectedMenu.price);
  document.getElementById("detailUnitKcal").textContent = formatKcal(selectedMenu.kcal);

  // 수량 상태 및 UI 업데이트
  let quantity = 1;
  const minusBtn = document.getElementById("qtyMinusBtn");
  const plusBtn = document.getElementById("qtyPlusBtn");
  const qtyValueEl = document.getElementById("qtyValue");
  const totalKcalEl = document.getElementById("totalKcalValue");
  const totalPriceEl = document.getElementById("totalPriceValue");
  const directPayBtn = document.getElementById("directPayBtn");
  const addToCartBtn = document.getElementById("addToCartBtn");
  const cartToast = document.getElementById("cartToast");
  const goCartBtn = document.getElementById("goCartBtn");

  function updateQuantityUI() {
    const total = selectedMenu.price * quantity;
    const totalKcal = selectedMenu.kcal * quantity;

    qtyValueEl.textContent = String(quantity);
    minusBtn.disabled = quantity <= 1;
    totalKcalEl.textContent = formatKcal(totalKcal);
    totalPriceEl.textContent = formatPrice(total);
    directPayBtn.textContent = `${formatPrice(total)} 결제하기`;
  }

  // 다른 조원 화면으로 넘길 표준 메뉴 객체 생성 (가게 정보 없음)
  function buildPayloadItem() {
    return {
      id: selectedMenu.id,
      category: selectedMenu.category,
      name: selectedMenu.name,
      emoji: selectedMenu.emoji,
      price: selectedMenu.price,
      quantity: quantity,
      total: selectedMenu.price * quantity,
      kcal: selectedMenu.kcal,
      totalKcal: selectedMenu.kcal * quantity
    };
  }

  // 수량 감소 (최소 1개)
  minusBtn.addEventListener("click", () => {
    if (quantity > 1) {
      quantity -= 1;
      updateQuantityUI();
    }
  });

  // 수량 증가
  plusBtn.addEventListener("click", () => {
    quantity += 1;
    updateQuantityUI();
  });

  // [장바구니 담기] 클릭: localStorage "cart" 배열에 추가 (동일 메뉴면 수량·합계만 누적)
  let toastTimer = null;
  addToCartBtn.addEventListener("click", () => {
    const newItem = buildPayloadItem();
    const cartList = getCartItems();

    // 카테고리별로 id가 1~10이므로 category와 id를 함께 비교
    const existingIndex = cartList.findIndex(
      (item) => item.category === newItem.category && item.id === newItem.id
    );

    if (existingIndex > -1) {
      const prev = cartList[existingIndex];
      const nextQty = (Number(prev.quantity) || 0) + newItem.quantity;
      cartList[existingIndex] = {
        ...prev,
        quantity: nextQty,
        total: newItem.price * nextQty,
        totalKcal: newItem.kcal * nextQty
      };
    } else {
      cartList.push(newItem);
    }

    if (!saveList(STORAGE_CART_KEY, cartList)) return;
    updateNavCartBadge();

    // 토스트 알림 표시
    cartToast.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      cartToast.hidden = true;
    }, 3500);
  });

  // 토스트 내 [장바구니 보기] 버튼 클릭 시 장바구니 화면으로 이동
  goCartBtn.addEventListener("click", () => {
    window.location.href = CART_PAGE_URL;
  });

  // [바로 결제하기] 클릭: localStorage "order" 키에 메뉴 1개짜리 배열로 저장 후 결제 화면 이동
  directPayBtn.addEventListener("click", () => {
    const orderPayload = [buildPayloadItem()];
    if (!saveList(STORAGE_ORDER_KEY, orderPayload)) return;
    // 바로 결제임을 표시 (결제 화면이 장바구니를 비우지 않도록)
    try { localStorage.setItem("orderSource", "direct"); } catch (e) { /* 무시 */ }
    window.location.href = PAYMENT_PAGE_URL;
  });

  updateQuantityUI();
}

// =========================================================
// 페이지 로드 시 현재 화면에 맞는 초기화 함수 실행
// =========================================================
document.addEventListener("DOMContentLoaded", () => {
  syncBottomNavLinks();
  updateNavCartBadge();

  const pageType = document.body.dataset.page;
  if (pageType === "category") {
    initCategoryPage();
  } else if (pageType === "menu") {
    initMenuPage();
  } else if (pageType === "detail") {
    initDetailPage();
  }
});
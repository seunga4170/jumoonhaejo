// =========================================================
// 주문해조 - 결제(저금하기) 화면 (payment.js)
// 1) 카테고리 화면의 [바로 결제하기] 또는 장바구니의 [결제하러 가기]가
//    localStorage "order"에 저장한 메뉴 배열을 읽어요.
// 2) [저금하기]를 누르면 그 금액을 마이페이지 저장소의 deposits에 추가해서
//    마이페이지 "저금현황"에 바로 쌓이게 해요.
// =========================================================

const ORDER_KEY = "order";
const CART_KEY = "cart";
const ORDER_SOURCE_KEY = "orderSource"; // "cart"면 저금 후 장바구니를 비워요

function won(number) {
  return Number(number).toLocaleString("ko-KR") + "원";
}

function kcal(number) {
  return Number(number).toLocaleString("ko-KR") + "kcal";
}

// 마이페이지와 같은 날짜 형식 (YYYY-MM-DD)
function today() {
  const date = new Date();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

// localStorage "order" 안전하게 읽기
function readOrder() {
  try {
    const saved = JSON.parse(localStorage.getItem(ORDER_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch (e) {
    return [];
  }
}

function removeKey(key) {
  try { localStorage.removeItem(key); } catch (e) { /* 지워지지 않아도 화면은 계속 */ }
}

function show(id, visible) {
  document.getElementById(id).hidden = !visible;
}

// 주문 메뉴와 합계 그리기
function renderOrder(order) {
  const listEl = document.getElementById("payList");
  listEl.innerHTML = "";

  order.forEach((item) => {
    const row = document.createElement("div");
    row.className = "pay-item";
    row.innerHTML = `
      <span class="pay-item-emoji" aria-hidden="true">${item.emoji || "🍽️"}</span>
      <span class="pay-item-info">
        <strong>${item.name}</strong>
        <small>${item.category} · ${item.quantity}개 · ${kcal(item.totalKcal)}</small>
      </span>
      <span class="pay-item-price">${won(item.total)}</span>`;
    listEl.appendChild(row);
  });

  const total = order.reduce((sum, item) => sum + Number(item.total), 0);
  const totalKcal = order.reduce((sum, item) => sum + Number(item.totalKcal), 0);
  document.getElementById("payOrderTotal").textContent = won(total);
  document.getElementById("payTotalKcal").textContent = kcal(totalKcal);
  document.getElementById("payFinalTotal").textContent = won(total);
  document.getElementById("paySaveMoney").textContent = won(total);
  document.getElementById("paySaveKcal").textContent = kcal(totalKcal);
  document.getElementById("saveBtn").textContent = `${won(total)} 저금하기`;
  return total;
}

async function initPayment() {
  document.getElementById("payBackBtn").addEventListener("click", () => history.back());

  // 1. 로그인 확인 (마이페이지 저금 기록은 사용자별로 저장되기 때문)
  try {
    const session = await getAuthSession();
    if (!session) {
      location.replace("login.html");
      return;
    }
    myPageStorage.userId = session.user.id;
  } catch (e) {
    document.getElementById("paySession").textContent = "로그인 상태를 확인하지 못했어요.";
    show("payLoginLink", true);
    return;
  }
  show("paySession", false);

  // 2. 결제할 메뉴 불러오기
  const order = readOrder();
  if (order.length === 0) {
    show("payEmpty", true);
    return;
  }
  const total = renderOrder(order);
  show("payMain", true);
  show("payBar", true);

  // 3. 저금하기: 마이페이지 deposits에 기록
  const saveBtn = document.getElementById("saveBtn");
  saveBtn.addEventListener("click", () => {
    saveBtn.disabled = true;
    const state = myPageStorage.read();
    state.deposits.push({ date: today(), amount: total });
    if (!myPageStorage.write(state)) {
      alert("저금 기록을 저장하지 못했어요. 브라우저 설정을 확인해 주세요.");
      saveBtn.disabled = false;
      return;
    }

    // 장바구니에서 온 주문이면 장바구니도 비워요
    let source = null;
    try { source = localStorage.getItem(ORDER_SOURCE_KEY); } catch (e) { /* 무시 */ }
    if (source === "cart") removeKey(CART_KEY);
    removeKey(ORDER_KEY);
    removeKey(ORDER_SOURCE_KEY);

    // 완료 화면
    document.getElementById("payDoneAmount").textContent = won(total);
    show("payMain", false);
    show("payBar", false);
    show("payDone", true);
    window.scrollTo(0, 0);
  });
}

document.addEventListener("DOMContentLoaded", initPayment);

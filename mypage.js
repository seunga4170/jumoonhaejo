// 1. 샘플 주문(참기) 내역 데이터 (주문서 '입금하기' 버튼과 localStorage로 연결)
const defaultOrders = [
  { id: 1, menu: "직화 떡볶이 + 모둠튀김", price: 18500, kcal: 1250, date: "오늘 · 입금 완료", emoji: "🌶️" },
  { id: 2, menu: "황금 반반 치킨 + 콜라", price: 23000, kcal: 1900, date: "어제 · 입금 완료", emoji: "🍗" },
  { id: 3, menu: "분모자 듬뿍 마라탕", price: 16000, kcal: 1100, date: "3일 전 · 입금 완료", emoji: "🥘" }
];

// 2. 저장된 데이터 불러오기
let userProfile = JSON.parse(localStorage.getItem("jumoon_profile")) || {
  nickname: "건강한 주문러",
  address: "서울시 구로구",
  currentWeight: 65,
  targetWeight: 58,
  goalAmount: 100000,
  wish: "가을 자켓 사기 🧥"
};

let orderHistory = JSON.parse(localStorage.getItem("jumoon_orders")) || defaultOrders;

// 3. 화면 업데이트 함수
function renderMyPage() {
  // 입력창 값 채우기
  document.getElementById("nicknameInput").value = userProfile.nickname;
  document.getElementById("addressInput").value = userProfile.address;
  document.getElementById("currentWeightInput").value = userProfile.currentWeight;
  document.getElementById("targetWeightInput").value = userProfile.targetWeight;
  document.getElementById("goalAmountInput").value = userProfile.goalAmount;
  document.getElementById("wishInput").value = userProfile.wish;

  // 상단 프로필 표시
  document.getElementById("displayNickname").textContent = `${userProfile.nickname} 님`;
  const diff = (userProfile.currentWeight - userProfile.targetWeight).toFixed(1);
  const diffText = diff > 0 ? `(-${diff}kg 도전!)` : `(목표 달성 🎉)`;
  document.getElementById("displayWeight").textContent =
    `현재 ${userProfile.currentWeight}kg → 목표 ${userProfile.targetWeight}kg ${diffText}`;

  // 총 저금액 및 총 아낀 칼로리 계산
  const totalSaved = orderHistory.reduce((sum, item) => sum + item.price, 0);
  const totalKcal = orderHistory.reduce((sum, item) => sum + item.kcal, 0);
  const riceBowls = (totalKcal / 300).toFixed(1); // 밥 1공기 = 약 300kcal 기준

  document.getElementById("wishText").textContent =
    `🎯 ${userProfile.wish} (목표 ${Number(userProfile.goalAmount).toLocaleString()}원)`;
  document.getElementById("totalSaved").textContent = totalSaved.toLocaleString();
  document.getElementById("kcalSummary").textContent =
    `🔥 총 ${totalKcal.toLocaleString()} kcal 방어 (밥 약 ${riceBowls}공기!)`;

  // 달성률 프로그레스 바 계산
  const percent = Math.min(100, Math.round((totalSaved / userProfile.goalAmount) * 100)) || 0;
  document.getElementById("progressPercent").textContent = `${percent}%`;
  document.getElementById("progressFill").style.width = `${percent}%`;

  // 등급(칭호) 자동 변경
  const rankEmoji = document.getElementById("rankEmoji");
  const rankBadge = document.getElementById("rankBadge");
  if (totalKcal >= 4000) {
    rankEmoji.textContent = "👑";
    rankBadge.textContent = "야식 참기 제왕";
  } else if (totalKcal >= 2000) {
    rankEmoji.textContent = "🥗";
    rankBadge.textContent = "풀때기 마스터";
  } else {
    rankEmoji.textContent = "🌱";
    rankBadge.textContent = "새싹 다이어터";
  }

  // 주문(참기) 내역 렌더링
  const historyList = document.getElementById("historyList");
  document.getElementById("historyCount").textContent = `${orderHistory.length}건`;
  historyList.innerHTML = "";

  if (orderHistory.length === 0) {
    historyList.innerHTML = `<p class="empty-message">아직 참아낸 주문 내역이 없어요! 🌱</p>`;
    return;
  }

  orderHistory.forEach((item) => {
    const card = document.createElement("div");
    card.className = "history-card";
    card.innerHTML = `
      <div class="history-left">
        <div class="history-emoji">${item.emoji}</div>
        <div>
          <strong class="history-title">${item.menu}</strong>
          <span class="history-date">${item.date}</span>
        </div>
      </div>
      <div class="history-right">
        <strong class="history-price">+${item.price.toLocaleString()}원</strong>
        <span class="history-kcal">-${item.kcal.toLocaleString()} kcal</span>
      </div>
    `;
    historyList.appendChild(card);
  });
}

// 4. 내 정보 & 목표 저장 이벤트
document.getElementById("profileForm").addEventListener("submit", (e) => {
  e.preventDefault();
  userProfile = {
    nickname: document.getElementById("nicknameInput").value.trim() || "건강한 주문러",
    address: document.getElementById("addressInput").value.trim() || "서울시 구로구",
    currentWeight: Number(document.getElementById("currentWeightInput").value),
    targetWeight: Number(document.getElementById("targetWeightInput").value),
    goalAmount: Number(document.getElementById("goalAmountInput").value) || 100000,
    wish: document.getElementById("wishInput").value.trim() || "목표 달성하기"
  };
  localStorage.setItem("jumoon_profile", JSON.stringify(userProfile));
  renderMyPage();
  alert("목표와 내 정보가 저장되었습니다! 💚");
});

// 5. 기록 초기화 버튼 (테스트/시연용)
document.getElementById("resetBtn").addEventListener("click", () => {
  if (confirm("저금 및 주문 내역을 모두 0으로 초기화할까요?")) {
    orderHistory = [];
    localStorage.setItem("jumoon_orders", JSON.stringify(orderHistory));
    renderMyPage();
  }
});

// 6. 하단 네비게이션 이동
document.querySelectorAll("[data-link]").forEach((btn) => {
  btn.addEventListener("click", () => {
    window.location.href = btn.dataset.link;
  });
});

document.getElementById("cartNavBtn").addEventListener("click", () => {
  alert("장바구니 화면은 준비 중이에요!");
});

// 초기 실행
renderMyPage();

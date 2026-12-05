// =========================================================
// 주문해조 - 장바구니 (cart.js)
// 카테고리 화면(category/detail.html)에서 [장바구니 담기]로 저장한
// localStorage "cart" 데이터를 읽어서 보여주고, 결제 화면으로 넘겨요.
// 메뉴 1개 형식: { id, category, name, emoji, price, quantity, total, kcal, totalKcal }
// =========================================================

const CART_KEY = "cart";           // 카테고리 화면이 쓰는 키와 같아야 해요
const ORDER_KEY = "order";         // 결제 화면이 읽는 키
const ORDER_SOURCE_KEY = "orderSource"; // 장바구니에서 결제했는지 표시 (결제 후 장바구니 비우기용)
const PAYMENT_PAGE = "payment.html";

function won(number) {
    return Number(number).toLocaleString("ko-KR") + "원";
}

function kcal(number) {
    return Number(number).toLocaleString("ko-KR") + "kcal";
}

// localStorage 안전하게 읽기/쓰기
function readCart() {
    try {
        const saved = JSON.parse(localStorage.getItem(CART_KEY));
        return Array.isArray(saved) ? saved : [];
    } catch (e) {
        return [];
    }
}

function saveItem(key, value) {
    try {
        localStorage.setItem(key, typeof value === "string" ? value : JSON.stringify(value));
        return true;
    } catch (e) {
        alert("저장 공간을 사용할 수 없어요. 브라우저 설정을 확인해 주세요.");
        return false;
    }
}

// 수량이 바뀌면 합계 금액·칼로리도 다시 계산
function recalc(item) {
    item.total = item.price * item.quantity;
    item.totalKcal = item.kcal * item.quantity;
}

document.addEventListener("DOMContentLoaded", function () {
    const listEl = document.getElementById("cartList");
    const emptyEl = document.getElementById("cartEmpty");
    const orderBtn = document.getElementById("orderBtn");
    let cart = readCart();

    function render() {
        listEl.innerHTML = "";
        emptyEl.hidden = cart.length > 0;
        orderBtn.disabled = cart.length === 0;

        cart.forEach(function (item, index) {
            const card = document.createElement("div");
            card.className = "cart-card";
            card.innerHTML = `
                <div class="card-header">
                    <div class="item-title-wrap">
                        <span class="item-emoji" aria-hidden="true">${item.emoji || "🍽️"}</span>
                        <h2 class="item-name">${item.name}</h2>
                    </div>
                    <button type="button" class="delete-btn" aria-label="${item.name} 삭제">❌</button>
                </div>
                <p class="item-desc">${item.category} · 1개 ${won(item.price)} · ${kcal(item.kcal)}</p>
                <div class="price-qty-row">
                    <span class="price">${won(item.total)}</span>
                    <div class="qty-control">
                        <button type="button" class="qty-btn minus" aria-label="수량 빼기">-</button>
                        <span class="qty">${item.quantity}</span>
                        <button type="button" class="qty-btn plus" aria-label="수량 더하기">+</button>
                    </div>
                </div>`;

            // 수량 빼기 (최소 1개)
            card.querySelector(".minus").addEventListener("click", function () {
                if (item.quantity > 1) {
                    item.quantity--;
                    recalc(item);
                    update();
                }
            });

            // 수량 더하기
            card.querySelector(".plus").addEventListener("click", function () {
                item.quantity++;
                recalc(item);
                update();
            });

            // 메뉴 삭제
            card.querySelector(".delete-btn").addEventListener("click", function () {
                cart.splice(index, 1);
                update();
            });

            listEl.appendChild(card);
        });

        // 합계 (저금 앱이라 배달팁은 없어요)
        const orderTotal = cart.reduce(function (sum, item) { return sum + item.total; }, 0);
        const totalKcal = cart.reduce(function (sum, item) { return sum + item.totalKcal; }, 0);
        document.getElementById("orderTotal").textContent = won(orderTotal);
        document.getElementById("totalKcal").textContent = kcal(totalKcal);
        document.getElementById("finalTotal").textContent = won(orderTotal);
    }

    // 바뀐 내용을 저장하고 다시 그리기
    function update() {
        saveItem(CART_KEY, cart);
        render();
    }

    // 결제하러 가기: 장바구니 전체를 "order"로 넘기고 결제 화면으로 이동
    orderBtn.addEventListener("click", function () {
        if (cart.length === 0) {
            alert("장바구니가 비어있습니다. 메뉴를 담아주세요!");
            return;
        }
        if (saveItem(ORDER_KEY, cart) && saveItem(ORDER_SOURCE_KEY, "cart")) {
            window.location.href = PAYMENT_PAGE;
        }
    });

    render();
});

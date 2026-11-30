const demoOrders = [
  { id: "demo-poke", restaurant: "포케로운 하루", name: "연어 포케", quantity: 1, calories: 480, price: 11900 },
  { id: "demo-salad", restaurant: "초록한끼", name: "닭가슴살 샐러드", quantity: 1, calories: 360, price: 9900 }
];

const won = new Intl.NumberFormat("ko-KR");
const byId = (id) => document.getElementById(id);
let editingAddress = null;
let statusTimer;
let accountProfile = null;

function today() {
  const date = new Date();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function announce(message) {
  byId("status").textContent = message;
  clearTimeout(statusTimer);
  statusTimer = setTimeout(() => { byId("status").textContent = ""; }, 4000);
}

function save(change, message) {
  const state = myPageStorage.read();
  change(state);
  if (!myPageStorage.write(state)) {
    announce("브라우저에 저장할 수 없어요. 저장소 설정을 확인해 주세요.");
    return false;
  }
  render(state);
  if (message) announce(message);
  return true;
}

function onSubmit(id, handler) {
  const form = byId(id);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    handler(Object.fromEntries(new FormData(form)), form);
  });
}

function showList(id, entries, renderEntry, emptyText) {
  const list = byId(id);
  list.replaceChildren(...entries.map(renderEntry));
  if (!entries.length) list.append(makeEntry(emptyText));
}

function makeEntry(title, subtitle, actions = []) {
  const item = document.createElement("li");
  const heading = document.createElement("strong");
  heading.textContent = title;
  item.append(heading);
  if (subtitle) {
    const description = document.createElement("span");
    description.className = "muted";
    description.textContent = subtitle;
    item.append(description);
  }
  if (actions.length) {
    const buttons = document.createElement("div");
    buttons.className = "entry-actions";
    actions.forEach(([label, action]) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "secondary-button";
      button.textContent = label;
      button.disabled = !action;
      if (action) button.addEventListener("click", action);
      buttons.append(button);
    });
    item.append(buttons);
  }
  return item;
}

function updateProgress(id, value, max) {
  const progress = byId(id);
  progress.hidden = !max;
  if (max) {
    progress.max = max;
    progress.value = Math.min(value, max);
  }
}

function calorieTarget(goal) {
  if (!goal) return 0;
  // Mifflin–St Jeor 휴식 에너지에 활동계수를 곱해 유지 칼로리를 추정합니다.
  const offset = goal.sex === "male" ? 5 : -161;
  const resting = 10 * goal.weight + 6.25 * goal.height - 5 * goal.age + offset;
  return Math.round(resting * goal.activity);
}

function caloriesIn(entries) {
  return entries.reduce((total, entry) => total + entry.calories, 0);
}

function addOrderToFood(order) {
  const date = today();
  const state = myPageStorage.read();
  if (state.meals[date]?.some((entry) => entry.orderId === order.id)) {
    announce("이미 오늘 식단에 추가했어요.");
    return;
  }
  const added = save((draft) => {
    draft.meals[date] ??= [];
    draft.meals[date].push({
      id: order.id, orderId: order.id, name: order.name,
      calories: order.calories * order.quantity
    });
  }, "오늘 식단에 추가했어요.");
  if (added) {
    byId("food-date").value = date;
    render(myPageStorage.read());
  }
}

function addReorder(order) {
  const added = save((state) => {
    const item = state.reorderItems.find((item) => item.id === order.id);
    if (item) item.quantity += order.quantity;
    else state.reorderItems.push({ ...order });
  }, "모의 장바구니에 담았어요.");
  if (added) navigateToScreen("reorder");
}

function renderFood(state) {
  const date = byId("food-date").value || today();
  const todayMeals = state.meals[today()] || [];
  const selectedMeals = state.meals[date] || [];
  const calories = caloriesIn(todayMeals);
  const target = calorieTarget(state.goal);
  byId("today-calories").textContent = `${won.format(calories)} kcal`;
  byId("today-target").textContent = target
    ? `체중 유지 추정치 ${won.format(target)} kcal · 성인 기준`
    : "내 목표에서 신체 정보를 등록해 보세요.";
  updateProgress("calorie-progress", calories, target);
  byId("food-total").textContent = `이날 섭취량 ${won.format(caloriesIn(selectedMeals))} kcal`;
  showList("food-list", selectedMeals, (entry) => makeEntry(entry.name, `${won.format(entry.calories)} kcal`, [
    ["삭제", () => save((draft) => {
      draft.meals[date] = draft.meals[date].filter((item) => item.id !== entry.id);
    }, "식단 기록을 삭제했어요.")]
  ]), "이날 식단 기록이 없어요.");

  showList("order-list", demoOrders, (order) => {
    const logged = todayMeals.some((entry) => entry.orderId === order.id);
    return makeEntry(order.restaurant, `${order.name} · ${order.calories} kcal · ${won.format(order.price)}원`, [
      [logged ? "오늘 식단에 추가됨" : "식단에 추가", logged ? null : () => addOrderToFood(order)],
      ["다시 주문하기", () => addReorder(order)]
    ]);
  });
}

function renderWeight(state) {
  const weights = Object.entries(state.weights).sort(([a], [b]) => b.localeCompare(a));
  byId("weight-summary").textContent = state.goal
    ? `시작 ${weights.at(-1)?.[1] ?? state.goal.weight} kg · 현재 ${state.goal.weight} kg · 목표 ${state.goal.target} kg`
    : "아직 저장된 목표가 없어요.";
  showList("weight-list", weights, ([date, weight]) => makeEntry(`${weight} kg`, date), "체중을 저장하면 날짜별로 표시돼요.");
}

function renderSavings(state) {
  const total = state.deposits.reduce((sum, deposit) => sum + deposit.amount, 0);
  const goal = state.savingsGoal;
  byId("savings-total").textContent = `누적 ${won.format(total)}원${goal ? ` / 목표 ${won.format(goal)}원` : ""}`;
  updateProgress("savings-progress", total, goal);
  showList("savings-list", [...state.deposits].reverse(), (deposit) =>
    makeEntry(`+${won.format(deposit.amount)}원`, deposit.date), "저금 기록이 없어요.");
}

function resetAddressForm() {
  editingAddress = null;
  byId("address-form").reset();
  byId("addressform").dataset.title = "주소 추가";
  byId("address-save").textContent = "주소 저장";
}

function openAddressForm(entry) {
  resetAddressForm();
  if (entry) {
    editingAddress = entry.id;
    const fields = byId("address-form").elements;
    fields.label.value = entry.label;
    fields.address.value = entry.baseAddress ?? entry.address;
    fields.detailAddress.value = entry.detailAddress ?? "";
    byId("addressform").dataset.title = "주소 수정";
    byId("address-save").textContent = "수정 저장";
  }
  navigateToScreen("addressform");
}

function renderAddresses(state) {
  showList("address-list", state.addresses, (entry) => {
    const isDefault = entry.id === state.defaultAddress;
    return makeEntry(`${entry.label}${isDefault ? " · 기본 주소" : ""}`, entry.address, [
      ["기본 주소로", isDefault ? null : () => save((draft) => {
        draft.defaultAddress = entry.id;
      }, "기본 배달 주소로 설정했어요.")],
      ["수정", () => openAddressForm(entry)],
      ["삭제", () => save((draft) => {
        draft.addresses = draft.addresses.filter((address) => address.id !== entry.id);
        if (draft.defaultAddress === entry.id) draft.defaultAddress = draft.addresses[0]?.id ?? null;
      }, "주소를 삭제했어요.")]
    ]);
  }, "등록한 배달 주소가 없어요.");
}

function renderFavorites(state) {
  showList("favorite-list", state.favorites, (entry) => makeEntry(entry.name, entry.category, [
    ["찜 해제", () => save((draft) => {
      draft.favorites = draft.favorites.filter((favorite) => favorite.id !== entry.id);
    }, "찜 목록에서 뺐어요.")]
  ]), "찜한 음식점이 없어요.");
}

function renderReorder(state) {
  const subtotal = state.reorderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  byId("reorder-total").hidden = state.reorderItems.length === 0;
  byId("reorder-total").textContent = `상품 합계 ${won.format(subtotal)}원`;
  showList("reorder-list", state.reorderItems, (item) => makeEntry(item.name,
    `${item.restaurant} · ${item.quantity}개 · ${won.format(item.price * item.quantity)}원`, [
      ["삭제", () => save((draft) => {
        draft.reorderItems = draft.reorderItems.filter((entry) => entry.id !== item.id);
      }, "모의 장바구니에서 뺐어요.")]
    ]), "담긴 메뉴가 없어요.");
}

function render(state) {
  byId("profile-name").textContent = accountProfile?.nickname || state.nickname || "주문해조 회원";
  renderFood(state);
  renderWeight(state);
  renderSavings(state);
  renderAddresses(state);
  renderFavorites(state);
  renderReorder(state);
}

onSubmit("profile-form", async (values, form) => {
  const profile = readAccountProfile(values);
  if (!profile) return announce("닉네임, 키, 체중, 성별을 확인해 주세요.");
  const submit = form.querySelector("button[type='submit']");
  if (submit.disabled) return;
  submit.disabled = true;
  try {
    const { error } = await authClient.auth.updateUser({ data: profile });
    if (error) throw error;
    const isFirstSetup = !accountProfile;
    accountProfile = profile;
    if (isFirstSetup) {
      location.replace("../index.html");
      return;
    }
    const state = myPageStorage.read();
    if (!state.goal) fillFields(byId("goal-form"), profile);
    render(state);
    announce("내 정보를 저장했어요.");
  } catch {
    announce("내 정보를 저장하지 못했어요. 잠시 후 다시 시도해 주세요.");
  } finally {
    submit.disabled = false;
  }
});

onSubmit("goal-form", ({ height, weight, target, age, sex, activity }) => {
  save((state) => {
    state.goal = { height: Number(height), weight: Number(weight), target: Number(target), age: Number(age), sex, activity: Number(activity) };
    state.weights[today()] = Number(weight);
  }, "목표와 오늘 체중을 저장했어요.");
});

onSubmit("food-form", ({ name, calories }, form) => {
  const dateInput = byId("food-date");
  if (!dateInput.reportValidity()) return;
  const title = name.trim();
  if (!title) return announce("음식 이름을 입력해 주세요.");
  const date = dateInput.value;
  if (save((state) => {
    state.meals[date] ??= [];
    state.meals[date].push({ id: crypto.randomUUID(), name: title, calories: Number(calories) });
  }, "식단에 추가했어요.")) form.reset();
});
byId("food-date").addEventListener("change", () => renderFood(myPageStorage.read()));

onSubmit("savings-goal", ({ amount }) => {
  save((state) => { state.savingsGoal = Number(amount); }, "저금 목표를 저장했어요.");
});

onSubmit("savings-add", ({ amount }, form) => {
  if (save((state) => {
    state.deposits.push({ date: today(), amount: Number(amount) });
  }, "저금을 기록했어요.")) form.reset();
});

const addressSearchDialog = byId("address-search-dialog");
const addressSearchResults = byId("address-search-results");
const addressSearchButton = byId("address-search");
const addressInput = byId("address-form").elements.address;
const isLocalFile = location.protocol === "file:";
let postcodeScript;

if (isLocalFile) {
  addressInput.readOnly = false;
  addressInput.placeholder = "도로명 주소 또는 지번 주소";
  addressSearchButton.hidden = true;
  byId("local-address-hint").hidden = false;
}

function loadAddressSearch() {
  postcodeScript ??= new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "https://t1.kakaocdn.net/mapjsapi/bundle/postcode/prod/postcode.v2.js";
    script.onload = () => resolve(window.kakao?.Postcode ?? window.daum?.Postcode);
    script.onerror = () => {
      script.remove();
      reject(new Error("Address search unavailable"));
    };
    document.head.append(script);
  });
  return postcodeScript;
}

addressSearchButton.addEventListener("click", async () => {
  const status = byId("address-search-status");
  status.textContent = "주소 검색을 불러오고 있어요.";
  addressSearchDialog.showModal();
  try {
    const Postcode = await loadAddressSearch();
    if (!addressSearchDialog.open) return;
    new Postcode({
      width: "100%",
      height: "100%",
      oncomplete(data) {
        const address = data.address || data.roadAddress || data.jibunAddress;
        if (!address) return;
        const fields = byId("address-form").elements;
        if (fields.address.value !== address) fields.detailAddress.value = "";
        fields.address.value = address;
        addressSearchDialog.close();
        fields.detailAddress.focus();
      }
    }).embed(addressSearchResults, { autoClose: false });
    status.textContent = "";
  } catch {
    postcodeScript = undefined;
    status.textContent = "주소 검색을 불러오지 못했어요. 창을 닫고 다시 시도해 주세요.";
  }
});

addressSearchDialog.addEventListener("close", () => addressSearchResults.replaceChildren());
byId("address-add").addEventListener("click", () => openAddressForm());
byId("address-cancel").addEventListener("click", goBack);
onSubmit("address-form", ({ label, address, detailAddress }) => {
  if (currentScreen?.id !== "addressform") return;
  if (!label.trim()) return announce("주소 별명을 입력해 주세요.");
  if (!address.trim()) {
    if (isLocalFile) {
      announce("배달 주소를 입력해 주세요.");
      addressInput.focus();
    } else {
      announce("주소 검색에서 배달 주소를 선택해 주세요.");
      addressSearchButton.focus();
    }
    return;
  }
  const baseAddress = address.trim();
  const detail = detailAddress.trim();
  const id = editingAddress ?? crypto.randomUUID();
  const saved = save((state) => {
    const entry = { id, label: label.trim(), baseAddress, detailAddress: detail, address: [baseAddress, detail].filter(Boolean).join(" ") };
    const index = state.addresses.findIndex((saved) => saved.id === id);
    if (index >= 0) state.addresses[index] = entry;
    else state.addresses.push(entry);
    state.defaultAddress ??= id;
  });
  if (!saved) return;
  history.replaceState(null, "", "#addresses");
  showScreen();
  announce("저장되었습니다");
});

// 주소의 해시로 화면을 선택해 새로고침과 브라우저 뒤로가기를 지원합니다.
const screens = [...document.querySelectorAll(".my-content > [data-title]")];
const pageTitle = byId("page-title");
const pageBack = byId("page-back");
const bottomNav = byId("my-bottom-nav");
const screenTabs = bottomNav.querySelectorAll("[data-screen]");
let currentScreen;

function showScreen() {
  const screen = screens.find(({ id }) => `#${id}` === location.hash) ?? byId("overview");
  if (screen === currentScreen) return;
  if (currentScreen?.id === "addressform") {
    if (addressSearchDialog.open) addressSearchDialog.close();
    resetAddressForm();
  }
  const isDetail = screen.id !== "overview" && screen.id !== "favorites";
  const isTransition = Boolean(currentScreen);
  currentScreen = screen;

  screens.forEach((item) => { item.hidden = item !== screen; });
  document.querySelector(".my-page").classList.toggle("is-detail", isDetail);
  document.querySelector(".my-page").classList.toggle("is-address-list", screen.id === "addresses");
  pageBack.hidden = !isDetail;
  pageBack.href = screen.id === "addressform" ? "#addresses" : "#overview";
  bottomNav.hidden = isDetail;
  screenTabs.forEach((tab) => {
    if (tab.dataset.screen === screen.id) tab.setAttribute("aria-current", "page");
    else tab.removeAttribute("aria-current");
  });
  pageTitle.textContent = screen.dataset.title;
  document.title = `${screen.dataset.title} | 주문해조`;
  window.scrollTo(0, 0);
  if (isTransition) pageTitle.focus({ preventScroll: true });
}

function navigateToScreen(id) {
  if (id === currentScreen?.id) return;
  history.pushState({ myPageNavigation: true }, "", `#${id}`);
  showScreen();
}

function isPlainClick(event) {
  return event.button === 0 && !event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey;
}

document.querySelectorAll(".overview a[href^='#'], #my-bottom-nav [data-screen]").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (!isPlainClick(event)) return;
    event.preventDefault();
    navigateToScreen(link.hash.slice(1));
  });
});

function goBack() {
  if (history.state?.myPageNavigation) history.back();
  else location.replace(pageBack.hash);
}

pageBack.addEventListener("click", (event) => {
  if (!isPlainClick(event)) return;
  event.preventDefault();
  goBack();
});

function loginUrl() {
  const url = new URL("../login.html", location.href);
  url.searchParams.set("page", "mypage");
  const screen = location.hash.slice(1);
  if (screens.some(({ id }) => id === screen)) url.searchParams.set("screen", screen);
  return url.href;
}

function fillFields(form, values) {
  Object.entries(values).forEach(([name, value]) => {
    const field = form.elements.namedItem(name);
    if (field) field.value = value ?? "";
  });
}

byId("profile-signout").addEventListener("click", async (event) => {
  const button = event.currentTarget;
  button.disabled = true;
  try {
    const { error } = await authClient.auth.signOut({ scope: "local" });
    if (error) throw error;
    location.replace("../login.html");
  } catch {
    announce("로그아웃하지 못했어요. 잠시 후 다시 시도해 주세요.");
    button.disabled = false;
  }
});

async function initializeMyPage() {
  try {
    const session = await getAuthSession();
    if (!session) {
      location.replace(loginUrl());
      return;
    }
    myPageStorage.userId = session.user.id;
    accountProfile = readAccountProfile(session.user.user_metadata);
  } catch {
    byId("session-status").textContent = "로그인 상태를 확인하지 못했어요.";
    byId("session-login").href = loginUrl();
    byId("session-login").hidden = false;
    return;
  }

  byId("food-date").max = today();
  byId("food-date").value = today();
  const state = myPageStorage.read();
  fillFields(byId("profile-form"), accountProfile ?? { ...state.goal, nickname: state.nickname });
  byId("profile-setup-message").hidden = Boolean(accountProfile);
  fillFields(byId("goal-form"), state.goal ?? accountProfile ?? {});
  byId("savings-goal").elements.amount.value = state.savingsGoal || "";
  render(state);
  showScreen();
  byId("session-gate").hidden = true;
  document.querySelector(".my-page").hidden = false;
}

initializeMyPage();
window.addEventListener("pageshow", (event) => {
  if (event.persisted) location.reload();
});
window.addEventListener("popstate", showScreen);
window.addEventListener("hashchange", showScreen);

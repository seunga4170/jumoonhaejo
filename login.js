const form = document.querySelector("#auth-form");
const fields = document.querySelector("#auth-fields");
const signupFields = document.querySelector("#signup-profile");
const passwordInput = form.elements.namedItem("password");
const submit = document.querySelector("#auth-submit");
const statusMessage = document.querySelector("#auth-status");
const modeButtons = [...document.querySelectorAll("[data-mode]")];
const returnParams = new URLSearchParams(location.search);
let mode = "login";
let busy = false;

function showStatus(message, isError = false) {
  statusMessage.textContent = message;
  statusMessage.toggleAttribute("data-error", isError);
}

function openSignedInPage(user) {
  if (!readAccountProfile(user?.user_metadata)) {
    location.replace("myPage/index.html#profile");
    return;
  }
  const toMyPage = returnParams.get("page") === "mypage";
  const destination = new URL(toMyPage ? "myPage/index.html" : "index.html", location.href);
  const screen = returnParams.get("screen");
  if (toMyPage && screen && /^[a-z]+$/.test(screen)) destination.hash = screen;
  location.replace(destination.href);
}

function signupRedirect() {
  return "https://seunga4170.github.io/jumoonhaejo/login.html";
}

function errorMessage(error) {
  switch (error.code) {
    case "invalid_credentials": return "이메일 또는 비밀번호를 확인해 주세요.";
    case "email_not_confirmed": return "이메일 인증을 완료한 뒤 로그인해 주세요.";
    case "weak_password": return "다른 비밀번호를 사용해 주세요.";
    case "over_email_send_rate_limit": return "인증 메일을 너무 자주 요청했어요. 잠시 후 다시 시도해 주세요.";
    case "email_address_not_authorized": return "이 이메일 주소로는 인증 메일을 보낼 수 없어요.";
    default: return "요청을 처리하지 못했어요. 잠시 후 다시 시도해 주세요.";
  }
}

modeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (busy) return;
    mode = button.dataset.mode;
    const signup = mode === "signup";
    document.querySelector("#auth-title").textContent = signup ? "회원가입" : "로그인";
    document.title = signup ? "회원가입 | 주문해조" : "로그인 | 주문해조";
    submit.textContent = signup ? "회원가입" : "로그인";
    signupFields.hidden = !signup;
    signupFields.disabled = !signup;
    passwordInput.autocomplete = signup ? "new-password" : "current-password";
    passwordInput.minLength = signup ? 6 : 0;
    passwordInput.value = "";
    modeButtons.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
    showStatus("");
  });
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (busy || fields.disabled) return;
  const values = Object.fromEntries(new FormData(form));
  const { email, password } = values;
  const signup = mode === "signup";
  const profile = signup ? readAccountProfile(values) : null;
  if (signup && !profile) {
    showStatus("닉네임, 키, 체중, 성별을 확인해 주세요.", true);
    return;
  }
  const credentials = { email: email.trim(), password };
  busy = true;
  fields.disabled = true;
  showStatus("처리 중이에요.");

  try {
    const { data, error } = signup
      ? await authClient.auth.signUp({ ...credentials, options: { data: profile, emailRedirectTo: signupRedirect() } })
      : await authClient.auth.signInWithPassword(credentials);
    if (error) showStatus(errorMessage(error), true);
    else if (data.session) openSignedInPage(data.session.user);
    else {
      passwordInput.value = "";
      showStatus("이메일로 인증 링크를 보냈어요. 메일을 확인해 주세요.");
    }
  } catch {
    showStatus("로그인 서버에 연결하지 못했어요. 잠시 후 다시 시도해 주세요.", true);
  } finally {
    busy = false;
    fields.disabled = false;
  }
});

async function checkExistingSession() {
  try {
    const session = await getAuthSession();
    if (session) {
      openSignedInPage(session.user);
      return;
    }
  } catch {
    showStatus("로그인 연결을 확인하지 못했어요. 새로고침 후 다시 시도해 주세요.", true);
  }
  fields.disabled = !authClient;
  const callback = new URLSearchParams(location.hash.slice(1));
  if (callback.has("error_code")) {
    showStatus("이메일 인증 링크를 사용할 수 없어요. 다시 가입을 시도해 주세요.", true);
  }
}

checkExistingSession();

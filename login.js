const DEMO_MODE = window.JOYA_DEMO_MODE === true;
const SUPABASE_URL = "";
const SUPABASE_KEY = "";
const supabaseClient = (DEMO_MODE || !SUPABASE_URL || !SUPABASE_KEY)
  ? null
  : window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

const loginForm = document.getElementById("loginForm");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const loginError = document.getElementById("loginError");

async function checkExistingSession() {
  if (DEMO_MODE) {
    return;
  }
  const { data } = await supabaseClient.auth.getSession();
  if (data?.session) {
    window.location.replace("index.html");
  }
}

function toEmail(username) {
  return `${username.trim().toLowerCase()}@joya.com`;
}

loginForm.addEventListener("submit", async function (event) {
  event.preventDefault();
  loginError.classList.remove("show");

  if (DEMO_MODE) {
    // Demo modunda her giris denemesi panele yonlendirir.
    window.location.replace("index.html");
    return;
  }

  const username = String(usernameInput.value || "").trim();
  const password = String(passwordInput.value || "");
  if (!username || !password) {
    loginError.classList.add("show");
    return;
  }

  const email = toEmail(username);
  const { error } = await supabaseClient.auth.signInWithPassword({
    email,
    password
  });

  if (error) {
    loginError.classList.add("show");
    return;
  }
  window.location.replace("index.html");
});

if (DEMO_MODE) {
  // Demo girisi icin alanlari hazir doldur.
  usernameInput.value = "demo";
  passwordInput.value = "demo1234";
}

checkExistingSession();

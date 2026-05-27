const redirectUrl = "https://landingo.click";
const verificationDelay = 1000;

const overlay = document.getElementById("overlay");
const button = document.getElementById("openGameBtn");

function hasGoogleClickId() {
  const params = new URLSearchParams(window.location.search);

  return (
    params.has("gclid") ||
    params.has("gbraid") ||
    params.has("wbraid")
  );
}

function buildRedirectUrl() {
  const currentParams = new URLSearchParams(window.location.search);
  const finalUrl = new URL(redirectUrl);

  currentParams.forEach((value, key) => {
    finalUrl.searchParams.set(key, value);
  });

  return finalUrl.toString();
}

async function isUserFromGermany() {
  try {
    const response = await fetch("https://ipapi.co/json/", {
      cache: "no-store"
    });

    if (!response.ok) return false;

    const data = await response.json();

    return data && data.country_code === "DE";
  } catch (error) {
    return false;
  }
}

function showVerificationOverlay() {
  if (overlay) {
    overlay.style.display = "flex";
  }
}

function redirectWithDelay() {
  const finalUrl = buildRedirectUrl();

  setTimeout(() => {
    window.location.href = finalUrl;
  }, verificationDelay);
}

async function checkTrafficAndRedirect() {
  if (!hasGoogleClickId()) return;

  const fromGermany = await isUserFromGermany();

  if (!fromGermany) return;

  showVerificationOverlay();
  redirectWithDelay();
}

document.addEventListener("DOMContentLoaded", checkTrafficAndRedirect);

if (button) {
  button.addEventListener("click", () => {
    showVerificationOverlay();
  });
}

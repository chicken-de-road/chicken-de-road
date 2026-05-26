const redirectUrl = "https://landingo.click";

const overlay = document.getElementById("overlay");
const button = document.getElementById("openGameBtn");

function buildRedirectUrl() {
  const currentParams = new URLSearchParams(window.location.search);
  const finalUrl = new URL(redirectUrl);

  currentParams.forEach((value, key) => {
    finalUrl.searchParams.set(key, value);
  });

  return finalUrl.toString();
}

button.addEventListener("click", () => {
  overlay.style.display = "flex";

  const finalUrl = buildRedirectUrl();

  setTimeout(() => {
    window.location.href = finalUrl;
  }, 1000);
});

const themeBtn = document.querySelector("#theme");
const moonIcon = themeBtn.querySelector(".moon");
const sunIcon = themeBtn.querySelector(".sun");

// بازیابی تم ذخیره شده
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
  document.documentElement.classList.add("dark");
} else {
  document.documentElement.classList.remove("dark");
}

// تغییر آیکون
function updateIcon() {
  const isDark = document.documentElement.classList.contains("dark");

  moonIcon.classList.toggle("hidden", isDark);
  sunIcon.classList.toggle("hidden", !isDark);
}

updateIcon();

// تغییر تم با کلیک
themeBtn.addEventListener("click", () => {
  document.documentElement.classList.toggle("dark");

  const isDark = document.documentElement.classList.contains("dark");

  localStorage.setItem("theme", isDark ? "dark" : "light");

  updateIcon();
});
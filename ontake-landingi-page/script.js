const topBar = document.getElementById("topBar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 120) {
    topBar.classList.add("scrolled");
  } else {
    topBar.classList.remove("scrolled");
  }
});

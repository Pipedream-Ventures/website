const about = document.querySelector("dialog");
document.querySelector(".about").addEventListener("click", () => about.showModal());
about.addEventListener("click", event => {
  if (event.target !== about) return;
  const rect = about.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom) about.close();
});
about.addEventListener("close", () => {
  if (location.hash === "#consulting") history.replaceState(null, "", location.pathname);
});
if (location.hash === "#consulting") about.showModal();

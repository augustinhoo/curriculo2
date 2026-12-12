(() => {
  const frame = document.getElementById("conteudo");
  const items = [...document.querySelectorAll(".chat-item")];
  const links = [...document.querySelectorAll(".icon-chat a")];

  const setActive = (link) => {
    items.forEach((item) => item.classList.remove("active"));
    links.forEach((a) => a.removeAttribute("aria-current"));
    const item = link.closest(".chat-item");
    if (item) item.classList.add("active");
    link.setAttribute("aria-current", "page");
  };

  links.forEach((link) => {
    link.addEventListener("click", () => {
      frame.classList.add("is-fading");
      setActive(link);
    });
  });

  frame.addEventListener("load", () => {
    requestAnimationFrame(() => frame.classList.remove("is-fading"));
  });
})();

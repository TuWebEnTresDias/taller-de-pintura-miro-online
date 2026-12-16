const viewer = document.querySelector(".viewer");
const viewerImage = viewer.querySelector("img");
const viewerCaption = viewer.querySelector("figcaption");

if (typeof viewer.showModal === "function") {
  for (const work of document.querySelectorAll(".work")) {
    work.addEventListener("click", (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      viewerImage.src = work.href;
      viewerImage.alt = work.querySelector("img").alt;
      viewerCaption.textContent = work.nextElementSibling.textContent;
      viewer.showModal();
    });
  }
}

const paperIndex = document.querySelector(".paper-index details");
const indexLinks = paperIndex.querySelectorAll("a");
const compactLayout = window.matchMedia("(max-width: 46rem)");

function sizePaperIndex() {
  paperIndex.open = !compactLayout.matches;
}

function showLinkedPaper(hash) {
  const paper = document.getElementById(hash.slice(1));
  if (paper && paper.classList.contains("paper")) {
    paper.querySelector(".abstract").open = true;
  }
  for (const link of indexLinks) {
    if (link.hash === hash) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  }
}

function followLocation() {
  showLinkedPaper(window.location.hash);
}

paperIndex.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  if (compactLayout.matches) paperIndex.open = false;
  showLinkedPaper(link.hash);
});

sizePaperIndex();
followLocation();
compactLayout.addEventListener("change", sizePaperIndex);
window.addEventListener("hashchange", followLocation);
window.addEventListener("pageshow", followLocation);

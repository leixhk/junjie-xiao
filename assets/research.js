function showLinkedPaper() {
  const paper = document.getElementById(window.location.hash.slice(1));
  if (paper && paper.classList.contains("paper")) {
    paper.querySelector(".abstract").open = true;
  }
}

showLinkedPaper();
window.addEventListener("hashchange", showLinkedPaper);
window.addEventListener("pageshow", showLinkedPaper);

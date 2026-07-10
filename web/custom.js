function getMiddlePageNumber(pagesCount) {
  return Math.ceil(pagesCount / 2);
}

function initMiddlePageButton(app) {
  const button = document.getElementById("jumpToMiddleButton");
  if (!button) {
    return;
  }

  const { eventBus } = app;

  function updateButtonState() {
    const pagesCount = app.pagesCount;
    button.disabled = !pagesCount || pagesCount <= 1;
  }

  button.addEventListener("click", () => {
    const pagesCount = app.pagesCount;
    if (!pagesCount) {
      return;
    }
    app.pdfViewer.currentPageNumber = getMiddlePageNumber(pagesCount);
  });

  eventBus.on("pagesinit", updateButtonState);

  updateButtonState();
}

window.PDFViewerApplication.initializedPromise.then(() => {
  initMiddlePageButton(window.PDFViewerApplication);
});

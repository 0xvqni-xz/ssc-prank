const TabPrank = (() => {
  const ORIGINAL_TITLE = document.title;
  let titleInterval = null;

  const NEWS_TITLES = [
    "SSC Results 2026",
    "Windows Security",
    "mara tumi amnio khaba...",
    "news deikha lav nai ☝️",
    "⚠️ System Alert",
  ];

  const RICK_TITLES = [
    "SSC Results 2026",
    "YOU GOT RICK ROLLED",
    "Analyzing your marks...",
    "GPA: ∞",
    "Never Gonna Give You Up",
    "Results loading...",
    "Grade: A+++",
  ];

  function start(titles) {
    stop();
    let i = 0;
    titleInterval = setInterval(() => {
      document.title = titles[i % titles.length];
      i += 1;
    }, 450);
  }

  function startNews() {
    start(NEWS_TITLES);
  }

  function startRick() {
    start(RICK_TITLES);
  }

  function stop() {
    if (titleInterval) {
      clearInterval(titleInterval);
      titleInterval = null;
    }
    document.title = ORIGINAL_TITLE;
  }

  window.addEventListener("beforeunload", stop);
  window.addEventListener("pagehide", stop);

  return { startNews, startRick, stop };
})();

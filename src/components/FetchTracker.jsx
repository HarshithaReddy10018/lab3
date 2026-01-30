// fetchTracker.js
export const fetchTracker = (() => {
  let fetchCount = 0;
  let lastFetchTime = null;

  return () => {
    fetchCount++;
    lastFetchTime = new Date().toLocaleTimeString();
    return { fetchCount, lastFetchTime };
  };
})();

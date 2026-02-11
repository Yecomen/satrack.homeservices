export function getCid(): string {
  // Try to get from URL first
  const urlParams = new URLSearchParams(window.location.search);
  const cidFromUrl = urlParams.get('cid');

  if (cidFromUrl) {
    sessionStorage.setItem('satrack_cid', cidFromUrl);
    return cidFromUrl;
  }

  // Try to get from session storage
  const cidFromStorage = sessionStorage.getItem('satrack_cid');
  if (cidFromStorage) {
    return cidFromStorage;
  }

  // Fallback
  return 'unknown';
}
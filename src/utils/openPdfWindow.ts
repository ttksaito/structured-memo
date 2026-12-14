// PDFをタブではなく別ウインドウで開く(サイズ指定があるとブラウザはポップアップウインドウとして開く)
export function openPdfWindow(url: string) {
  const width = Math.min(900, window.screen.availWidth);
  const height = window.screen.availHeight;
  const left = window.screen.availWidth - width;
  window.open(url, '_blank', `popup,width=${width},height=${height},left=${left},top=0,noopener,noreferrer`);
}

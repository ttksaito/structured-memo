// PDFをタブではなく別ウインドウで開く(サイズ指定があるとブラウザはポップアップウインドウとして開く)
// noopener を features に含めるとサイズ指定が無視されてタブで開くブラウザがあるため、開いた後に opener を切る
export function openPdfWindow(url: string) {
  const width = Math.min(900, window.screen.availWidth);
  const height = window.screen.availHeight;
  const left = window.screen.availWidth - width;
  const win = window.open(url, '_blank', `popup=yes,width=${width},height=${height},left=${left},top=0`);
  if (win) win.opener = null;
}

export async function getRemoteLayout() {
  const userAgent = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';
  
  try {
    const [headerRes, footerRes] = await Promise.all([
      fetch('https://includepages.lpu.in/newlpu/header.php', { headers: { 'User-Agent': userAgent } }),
      fetch('https://includepages.lpu.in/newlpu/footer.php', { headers: { 'User-Agent': userAgent } })
    ]);

    return {
      headerHtml: headerRes.ok ? await headerRes.text() : '',
      footerHtml: footerRes.ok ? await footerRes.text() : ''
    };
  } catch (error) {
    console.error("Layout fetch failed:", error);
    return { headerHtml: '', footerHtml: '' };
  }
}
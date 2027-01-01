let cachedDomain = "https://kuramanime.bet";
let lastFetched = 0;
const CACHE_TTL = 60 * 60 * 1000; // Cache 1 jam agar server cepat

export async function getKuramanimeDomain(): Promise<string> {
  const now = Date.now();
  if (now - lastFetched < CACHE_TTL && cachedDomain) {
    return cachedDomain;
  }

  try {
    const response = await fetch("https://shortku.in", {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      },
    });
    const html = await response.text();

    // Cari link href pertama yang mengarah ke domain kuramanime (misal https://kuramanime.bet)
    const match = html.match(/href=["'](https?:\/\/[^"']*kuramanime[^"']+)["']/i);
    if (match && match[1]) {
      const parsedUrl = new URL(match[1]);
      cachedDomain = parsedUrl.origin;
      lastFetched = now;
    }
  } catch (error) {
    console.error("Gagal mengambil domain dari shortku.in, memakai fallback:", error);
  }

  return cachedDomain;
}

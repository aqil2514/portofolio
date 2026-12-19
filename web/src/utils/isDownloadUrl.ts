/** Tautan rilis GitHub (berkas unduhan aplikasi), bukan situs yang bisa dikunjungi. */
export function isDownloadUrl(url: string | null | undefined): boolean {
  return Boolean(url && /^https:\/\/github\.com\/[^/]+\/[^/]+\/releases(\/|$)/.test(url));
}

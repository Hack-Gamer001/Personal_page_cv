/**
 * Fetch server-side de repositorios GitHub (Projects.tsx los renderiza en el servidor).
 * Con revalidate: 3600 el build no depende de la red de forma frágil: si el fetch
 * falla, se devuelve un fallback estático con el enlace al perfil.
 */

export interface GithubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  language: string | null;
  updated_at: string;
}

const GITHUB_USER = "Hack-Gamer001";
const API_URL = `https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=6`;

export async function getGithubRepos(): Promise<GithubRepo[]> {
  try {
    const res = await fetch(API_URL, {
      headers: { Accept: "application/vnd.github+json" },
      next: { revalidate: 3600 },
    });
    if (!res.ok) return [];
    const data: unknown = await res.json();
    if (!Array.isArray(data)) return [];
    return data
      .filter(
        (r): r is GithubRepo =>
          typeof r === "object" &&
          r !== null &&
          typeof (r as GithubRepo).id === "number" &&
          typeof (r as GithubRepo).name === "string"
      )
      .slice(0, 6);
  } catch {
    return [];
  }
}
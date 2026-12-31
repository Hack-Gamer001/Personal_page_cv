import { chromium } from "playwright-core";
const browser = await chromium.launch({ args: ["--no-sandbox", "--disable-gpu", "--hide-scrollbars"] });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto("http://localhost:3000", { waitUntil: "networkidle", timeout: 60000 });
await page.waitForTimeout(1000);
await page.screenshot({ path: "/home/lucky/Projects/pagina personal/docs/rediseno/capturas-v2/live-full-1440.png", fullPage: true });
await page.screenshot({ path: "/home/lucky/Projects/pagina personal/docs/rediseno/capturas-v2/live-hero-1440.png" });
// Recorrer pestañas
const tabs = ["inicio", "perfil", "habilidades", "proyectos", "certificaciones", "contacto"];
for (const slug of tabs) {
  await page.getByRole("button", { name: slug, exact: true }).first().click();
  await page.waitForTimeout(600);
  await page.screenshot({ path: "/home/lucky/Projects/pagina personal/docs/rediseno/capturas-v2/" + slug + "-1440.png" });
}
await page.close();
await browser.close();
console.log("capturas OK");

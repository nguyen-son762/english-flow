import { test } from "@playwright/test";

test("register browser flow", async ({ page }) => {
  const events: Array<{ method: string; status: number; url: string }> = [];

  page.on("response", (response) => {
    const url = response.url();

    if (url.includes("/register") || url.includes("/login") || url.includes("supabase.co")) {
      events.push({
        method: response.request().method(),
        status: response.status(),
        url
      });
    }
  });

  const email = `englishflow-${Date.now()}@example.com`;

  await page.goto("http://localhost:3000/register", { waitUntil: "networkidle" });
  await page.fill("#register-name", "Playwright Test");
  await page.fill("#register-email", email);
  await page.fill("#register-password", "TestPassword123!");
  await page.fill("#register-confirm-password", "TestPassword123!");

  await Promise.all([
    page.waitForURL(/register\?error=|login\?message=|dashboard/, { timeout: 12_000 }).catch(() => null),
    page.click('button[type="submit"]')
  ]);

  await page.waitForLoadState("networkidle").catch(() => null);

  const visibleText = await page.locator("body").innerText();

  console.log(
    JSON.stringify(
      {
        email,
        events,
        finalUrl: page.url(),
        visibleText: visibleText.slice(0, 1000)
      },
      null,
      2
    )
  );
});

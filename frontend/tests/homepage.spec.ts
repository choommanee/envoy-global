import { test, expect } from "@playwright/test";

test("homepage shows masthead, hero headline, and Consul feature", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { name: /The Envoy Global/i })).toBeVisible();
  await expect(page.getByText(/ASEAN-EU Trade Talks Resume/i)).toBeVisible();
  await expect(page.getByText(/Consul of the Month/i).first()).toBeVisible();
  await expect(page.getByText(/Maria Schmidt/i)).toBeVisible();
});

import { expect, test } from '@playwright/test'

test("Keys", async ({ page }) => {
  await page.goto("/keys")

  await page.getByText("Length: 0").waitFor()
  await page.getByRole("button", { name: "Populate" }).click()

  await page.getByText("Length: 2").waitFor()
  await page.getByText('{"a":1,"b":2}').waitFor()
  await expect(page.getByText('{"b":2,"a":1}')).toHaveCount(0)
})

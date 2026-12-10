import { test, expect } from "@playwright/test";

const LINKS = {
  linkedin: "https://www.linkedin.com/in/benjamin-odhiambo-956405344/",
  github: "https://github.com/bao2190",
  tee: "https://github.com/bao2190/IS117-Brand-Studio",
  sneaks: "https://github.com/bao2190/just-sneaks",
  portfolio: "https://github.com/bao2190/bao2190.github.io",
};

const hasLink = (page, href) => page.locator(`a[href="${href}"]`).first();

test.describe("phone", () => {
  test.use({ viewport: { width: 375, height: 812 } });

  for (const route of ["/", "/b.html"]) {
    test(`story 1: the target role is in the first screen (${route})`, async ({
      page,
    }) => {
      await page.goto(route);
      const role = page.getByText("Business Analyst internship");
      await expect(role).toBeInViewport();
    });
  }

  test("story 3: code links work from a case study on a phone", async ({
    page,
  }) => {
    await page.goto("/work-just-sneaks.html");
    await expect(
      page.getByRole("link", { name: "View the code" }),
    ).toHaveAttribute("href", LINKS.sneaks);
    await page.goto("/#forever-tee");
    await expect(
      page.locator("#forever-tee").getByRole("link", { name: "View the code" }),
    ).toHaveAttribute("href", LINKS.tee);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBeTruthy();
  });
});

test("story 2: layout A shows both case studies with my part", async ({
  page,
}) => {
  await page.goto("/");
  for (const id of ["forever-tee", "just-sneaks"]) {
    const study = page.locator(`#${id}`);
    await expect(study.getByRole("heading", { name: "My part" })).toBeVisible();
    await expect(study.locator(".my-part")).toContainText("AI");
  }
});

test("story 2: layout B links to both case studies, each with my part", async ({
  page,
}) => {
  await page.goto("/b.html");
  for (const name of ["The Forever Tee", "Just Sneaks"]) {
    await page
      .getByRole("link", { name: `Read the case study: ${name}` })
      .click();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(name);
    await expect(page.getByRole("heading", { name: "My part" })).toBeVisible();
    await page.goBack();
  }
});

test("story 4: the résumé is one tap away and shares no email or phone", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Read my résumé" }).click();
  await expect(page).toHaveURL(/#resume$/);
  const resume = page.locator("#resume");
  await expect(resume).toContainText("Education");
  await expect(resume).toContainText("Just Sneaks");

  await page.goto("/b.html");
  await page.getByRole("link", { name: "Read my résumé" }).first().click();
  await expect(page).toHaveURL(/resume\.html$/);
  await expect(page.locator("main")).toContainText("Experience & leadership");

  for (const route of ["/", "/resume.html"]) {
    await page.goto(route);
    const text = await page.locator("body").innerText();
    expect(text).not.toMatch(/@[a-z0-9-]+\.[a-z]/i);
    expect(text).not.toMatch(/\(\d{3}\)|\d{3}-\d{3}-\d{4}/);
    expect(text).not.toContain("Rclips");
  }
});

test("story 5: profiles and all three repositories are linked in both layouts", async ({
  page,
}) => {
  for (const route of ["/", "/b.html"]) {
    await page.goto(route);
    for (const href of Object.values(LINKS)) {
      await expect(hasLink(page, href), `${route} ${href}`).toBeAttached();
    }
  }
});

test("keyboard: the menu reaches the résumé with Tab and Enter", async ({
  page,
}) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: /skip/i })).toBeFocused();
  for (let step = 0; step < 6; step += 1) {
    await page.keyboard.press("Tab");
    const name = await page.evaluate(() => document.activeElement.textContent);
    if (name.trim() === "Résumé") break;
  }
  await expect(
    page.getByRole("navigation").getByRole("link", { name: "Résumé" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#resume$/);
});

test("improve: the Contact menu link reaches LinkedIn and GitHub buttons", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("navigation")
    .getByRole("link", { name: "Contact" })
    .click();
  await expect(page).toHaveURL(/#contact$/);
  const contact = page.locator("#contact");
  await expect(
    contact.getByRole("link", { name: "Connect on LinkedIn" }),
  ).toHaveAttribute("href", LINKS.linkedin);
  await expect(
    contact.getByRole("link", { name: "GitHub: bao2190" }),
  ).toHaveAttribute("href", LINKS.github);
  await expect(
    contact.getByRole("link", { name: "Connect on LinkedIn" }),
  ).toBeInViewport();
});

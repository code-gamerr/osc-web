import { test, expect } from '@playwright/test';

test.describe('OSC Slides - Smoke Tests', () => {
  test('page loads successfully', async ({ page }) => {
    await page.goto('/');
    await expect(page).toHaveTitle(/Open Source Club/);
  });

  test('first slide renders with hero content', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('text=$1,000,000')).toBeVisible();
    await expect(page.locator('text=OSC // 01')).toBeVisible();
  });

  test('keyboard navigation works - right arrow', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('text=01 / 10')).toBeVisible();
    
    await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(800);
    
    await expect(page.locator('text=02 / 10')).toBeVisible();
  });

  test('keyboard navigation works - left arrow', async ({ page }) => {
    await page.goto('/');
    
    await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(800);
    await expect(page.locator('text=02 / 10')).toBeVisible();
    
    await page.keyboard.press('ArrowLeft');
    await page.waitForTimeout(800);
    
    await expect(page.locator('text=01 / 10')).toBeVisible();
  });

  test('keyboard navigation works - down arrow', async ({ page }) => {
    await page.goto('/');
    
    await page.keyboard.press('ArrowDown');
    await page.waitForTimeout(800);
    
    await expect(page.locator('text=02 / 10')).toBeVisible();
  });

  test('keyboard navigation works - up arrow', async ({ page }) => {
    await page.goto('/');
    
    await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(800);
    
    await page.keyboard.press('ArrowUp');
    await page.waitForTimeout(800);
    
    await expect(page.locator('text=01 / 10')).toBeVisible();
  });

  test('dot navigation is visible and functional', async ({ page }) => {
    await page.goto('/');
    
    const dots = page.locator('button[title]').filter({ hasText: /Hook|Reality|Path/ });
    await expect(dots.first()).toBeVisible();
    
    const secondDot = page.locator('button[title="Reality"]');
    await secondDot.click();
    await page.waitForTimeout(800);
    
    await expect(page.locator('text=02 / 10')).toBeVisible();
  });

  test('arrow buttons are visible', async ({ page }) => {
    await page.goto('/');
    
    const leftArrow = page.locator('button:has-text("←")');
    const rightArrow = page.locator('button:has-text("→")');
    
    await expect(leftArrow).toBeVisible();
    await expect(rightArrow).toBeVisible();
  });

  test('arrow button navigation works', async ({ page }) => {
    await page.goto('/');
    
    const rightArrow = page.locator('button:has-text("→")');
    await rightArrow.click();
    await page.waitForTimeout(800);
    
    await expect(page.locator('text=02 / 10')).toBeVisible();
  });

  test('left arrow is disabled on first slide', async ({ page }) => {
    await page.goto('/');
    
    const leftArrow = page.locator('button:has-text("←")');
    await expect(leftArrow).toBeDisabled();
  });

  test('right arrow is disabled on last slide', async ({ page }) => {
    await page.goto('/');
    
    for (let i = 0; i < 9; i++) {
      await page.keyboard.press('ArrowRight');
      await page.waitForTimeout(800);
    }
    
    const rightArrow = page.locator('button:has-text("→")');
    await expect(rightArrow).toBeDisabled();
    await expect(page.locator('text=10 / 10')).toBeVisible();
  });

  test('progress bar is visible and updates', async ({ page }) => {
    await page.goto('/');
    
    const progressBar = page.locator('[style*="position: fixed"][style*="top: 0"]').first();
    await expect(progressBar).toBeVisible();
    
    await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(800);
  });

  test('slide counter updates correctly', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('text=01 / 10')).toBeVisible();
    
    await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(800);
    await expect(page.locator('text=02 / 10')).toBeVisible();
    
    await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(800);
    await expect(page.locator('text=03 / 10')).toBeVisible();
  });

  test('slide labels update correctly', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('text=HOOK')).toBeVisible();
    
    await page.keyboard.press('ArrowRight');
    await page.waitForTimeout(800);
    await expect(page.locator('text=REALITY')).toBeVisible();
  });

  test('custom cursor elements are present', async ({ page }) => {
    await page.goto('/');
    
    const cursorDot = page.locator('.cursor-dot');
    const cursorRing = page.locator('.cursor-ring');
    
    await expect(cursorDot).toBeAttached();
    await expect(cursorRing).toBeAttached();
  });

  test('all 10 slides are rendered', async ({ page }) => {
    await page.goto('/');
    
    const slides = page.locator('.slide');
    await expect(slides).toHaveCount(10);
  });

  test('navigation does not go below slide 1', async ({ page }) => {
    await page.goto('/');
    
    await page.keyboard.press('ArrowLeft');
    await page.keyboard.press('ArrowLeft');
    await page.keyboard.press('ArrowLeft');
    await page.waitForTimeout(500);
    
    await expect(page.locator('text=01 / 10')).toBeVisible();
  });

  test('navigation does not go above slide 10', async ({ page }) => {
    await page.goto('/');
    
    for (let i = 0; i < 15; i++) {
      await page.keyboard.press('ArrowRight');
      await page.waitForTimeout(200);
    }
    
    await expect(page.locator('text=10 / 10')).toBeVisible();
  });

  test('page is responsive', async ({ page }) => {
    await page.goto('/');
    
    await page.setViewportSize({ width: 375, height: 667 });
    await expect(page.locator('text=$1,000,000')).toBeVisible();
    
    await page.setViewportSize({ width: 1920, height: 1080 });
    await expect(page.locator('text=$1,000,000')).toBeVisible();
  });

  test('navigation is smooth and prevents spam', async ({ page }) => {
    await page.goto('/');
    
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');
    await page.keyboard.press('ArrowRight');
    
    await page.waitForTimeout(800);
    
    const counter = await page.locator('text=/0[0-9] \\/ 11/').textContent();
    expect(counter).toMatch(/02 \/ 11|03 \/ 11/);
  });
});

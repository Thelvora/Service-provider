from playwright.sync_api import sync_playwright, Page, expect

def run(playwright):
    browser = playwright.chromium.launch(headless=True)
    page = browser.new_page()

    # Go to the homepage
    page.goto("http://localhost:3000")

    # Wait for the hero section to be visible to ensure the page has loaded
    expect(page.get_by_role("heading", name="Your Trusted Electrical Partner")).to_be_visible(timeout=10000)

    # Take a screenshot
    page.screenshot(path="jules-scratch/verification/verification.png", full_page=True)

    browser.close()

with sync_playwright() as playwright:
    run(playwright)

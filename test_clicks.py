from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page()
    
    def handle_page_error(err):
        print(f"PAGE ERROR: {err}")
    page.on("pageerror", handle_page_error)
    
    page.goto("http://127.0.0.1:5173/")
    page.wait_for_timeout(2000)
    
    print("Clicking buttons...")
    buttons = page.locator("button").all()
    for btn in buttons:
        try:
            btn.click(timeout=500, force=True)
            page.wait_for_timeout(200)
        except Exception as e:
            pass
            
    page.wait_for_timeout(1000)
    browser.close()

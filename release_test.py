"""Loopback-only release smoke checks. Optionally point AXE_JS at a local axe.min.js."""
import os
import shutil
import threading
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from playwright.sync_api import sync_playwright


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def review(engine, url):
    browser = engine.launch(executable_path=shutil.which("chromium")
                            if engine.name == "chromium" else engine.executable_path)
    page = browser.new_page(viewport={"width": 390, "height": 844}, has_touch=True,
                            reduced_motion="reduce")
    page.set_default_timeout(5000)
    errors, requests, violations = [], [], []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("request", lambda r: requests.append((r.method, r.url)))
    page.goto(url)
    page.evaluate("navigator.serviceWorker.ready.then(()=>true)")
    axe = os.getenv("AXE_JS") if engine.name == "chromium" else None
    if axe:
        page.add_script_tag(path=axe)

    def audit(label):
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), label
        if axe:
            issues = page.evaluate("""async()=> (await axe.run({runOnly:{type:'tag',
                values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations
                .map(v=>[v.id,v.nodes[0].target,v.nodes[0].failureSummary])""")
            if issues:
                violations.append((label, issues))

    def tap(key):
        page.locator(f'[data-id="{key}"]').tap()

    for i in range(10):
        tap("station"+str(i))
        audit("station "+str(i))
    tap("newRidge")
    audit("plan")
    assert "What daily quantity" in page.locator("main").aria_snapshot()
    page.fill("#eng-target", "Daily temperature")
    page.fill("#eng-reason", "Trend")
    page.fill("#eng-assumptions", "Daily observations")
    tap("advanceWork")
    audit("diagnose")
    page.fill("#eng-diagnosis", "Temperature fell")
    page.fill("#eng-revision", "Longer mean")
    tap("advanceWork")
    audit("choose")
    page.fill("#eng-choice", "Lower validation MAE")
    page.fill("#eng-math", "One degree")
    page.fill("#eng-code", "</textarea><img src=x onerror=alert(1)>")
    tap("advanceWork")
    assert page.locator("main img").count() == 0
    audit("explain")
    page.fill("#eng-explanation", "Test error increased")
    page.fill("#eng-limits", "Only one ridge")
    tap("advanceWork")
    audit("report")
    tap("tab2")
    audit("progress")
    tap("tab1")
    assert page.locator("#lessons option").count() == 108
    for lesson in range(108):
        page.select_option("#lessons", str(lesson))
        audit("lesson "+str(lesson+1))
    assert not errors, errors
    assert all(method == "GET" and uri.startswith(url) for method, uri in requests), requests
    print(engine.name, "touch and local requests passed", flush=True)
    browser.close()
    return violations


if __name__ == "__main__":
    with ThreadingHTTPServer(("127.0.0.1", 0), Quiet) as server, sync_playwright() as pw:
        threading.Thread(target=server.serve_forever, daemon=True).start()
        url = f"http://127.0.0.1:{server.server_port}/"
        issues = review(pw.chromium, url)
        review(pw.webkit, url)
        server.shutdown()
        assert not issues, issues

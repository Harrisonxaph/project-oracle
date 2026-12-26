from playwright.sync_api import sync_playwright
import shutil
import threading
from http.server import ThreadingHTTPServer,SimpleHTTPRequestHandler

class Quiet(SimpleHTTPRequestHandler):
 def log_message(self,*args):
  pass


with sync_playwright() as p:
 for engine in (p.chromium,p.webkit):
  server=ThreadingHTTPServer(('127.0.0.1',0),Quiet)
  threading.Thread(target=server.serve_forever,daemon=True).start()
  browser=engine.launch(executable_path=shutil.which("chromium") if engine==p.chromium else engine.executable_path)
  page=browser.new_page(reduced_motion="reduce")
  errors=[]
  page.on("pageerror",lambda e: errors.append(e))
  page.on('dialog',lambda d:d.accept())
  page.set_default_timeout(3000)
  page.goto(f"http://127.0.0.1:{server.server_port}")
  def click(name):
   page.locator(f'[data-id="{name}"]').click()
  def widths(view):
   for w in [1440,375,390,430,768,820,1024,844]:
    page.set_viewport_size(dict(width=w,height=390 if w==844 else 960))
    page.evaluate('new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve(true))))')
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth'),(view,w)
    if w in [1440,375,820]:
     page.screenshot(path=f'/tmp/{engine.name}-{view}-{w}.jpg',full_page=True,quality=82)
  widths("lab")
  page.set_viewport_size(dict(width=390,height=844))
  page.on("console",lambda msg: print(msg.text) if msg.type=="error" else None)
  page.locator('[data-id=pt0]').focus()
  page.keyboard.press('Enter')
  assert '[0] or [-5]' in page.locator('.readout').inner_text()
  assert page.locator('[data-id=reveal]').count()==0
  page.fill('#guess','22')
  click('submit')
  page.locator('[data-id=reveal]').wait_for()
  page.reload()
  assert '22°C' in page.locator('.panel').inner_text()
  click('reveal')
  page.locator('.big').wait_for()
  page.reload()
  assert '21°C' in page.locator('.big').inner_text()
  widths("results")
  click('next')
  click('submit')
  click('reveal')
  assert '2 scored' in page.inner_text('body')
  click('reset')
  assert 'Round 01' in page.inner_text('body')
  click('mode1')
  page.fill('#d4','-3')
  click('edit')
  click('submit')
  assert '-5°C' in page.locator('.big').inner_text()
  click('tab1')
  page.select_option('#lessons','2')
  click('step')
  click('step')
  assert 'prediction · int 20' in page.inner_text('body')
  click('step')
  widths('studio')
  assert 'Output · 20' in page.inner_text('body')
  click('back')
  click('restart')
  click('play')
  click('play')
  click('later')
  click('check')
  assert 'IndexError' in page.inner_text('body')
  for name in ['temperatures','temperatures','speeds']:
   page.fill('textarea',f'prediction = {name}[-1]')
   click('check')
   assert 'Correct structure' in page.inner_text('body')
   click('later')
  widths('progress')
  with page.expect_download() as download:
   click('export')
  path=download.value.path()
  page.evaluate('localStorage.clear()')
  page.reload()
  click('tab2')
  page.set_input_files('#import',path)
  page.get_by_text('Activity & attempts',exact=False).wait_for()
  page.wait_for_function("document.body.innerText.includes('4 code checks')")
  page.evaluate('navigator.serviceWorker.ready.then(()=>true)')
  print(engine.name,page.evaluate('Boolean(navigator.serviceWorker.controller)'),flush=True)
  server.shutdown()
  server.server_close()
  page.reload()
  click('tab1')
  assert 'Transfer to robotics' in page.inner_text('body')
  assert not errors, errors
  print(engine.name,"passed",flush=True)
  browser.close()

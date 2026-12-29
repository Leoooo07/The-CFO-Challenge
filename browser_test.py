# Run with a local server on 127.0.0.1:8000 and Playwright Chromium installed.
from playwright.sync_api import sync_playwright
p=sync_playwright().start()
browser=p.chromium.launch()
page=browser.new_page()
page.set_default_timeout(5000)
url='http://127.0.0.1:8000/'
errors=[]
page.on('pageerror',lambda e:errors.append(str(e)))
def check():
 assert not errors,errors
 assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
def memo(option):
 page.locator('[name=stance]').nth(option).check()
 page.fill('#memo','<b>Hold</b> ₹10,000')
 page.reload()
 assert page.input_value('#memo')=='<b>Hold</b> ₹10,000'
 assert page.locator('[name=stance]').nth(option).is_checked()
 check()
def report():
 page.reload()
 assert page.inner_text('#written')=='<b>Hold</b> ₹10,000'
 assert not page.locator('#written b').count()
 assert page.locator('.track').count()==3
 assert 'Sound recommendation' in page.inner_text('body')
 assert len(page.pdf(format='A4'))>5000
 check()
for width in (375,1280):
 page.set_viewport_size({'width':width,'height':830})
 page.goto(url)
 print(page.inner_text('footer'),errors)
 for i,ans in enumerate('214314'):
  page.select_option('#choice',ans)
  page.click('#next')
  if i==0:page.reload()
 page.select_option('#fund','1')
 memo(1)
 page.get_by_text('Submit to board',exact=False).click()
 report()
 page.get_by_text('Play again').click()
 page.reload()
 assert page.locator('#next').is_disabled()
 page.goto(url+'investigation.html')
 page.select_option('#level','1')
 page.click('#theme')
 page.locator('.case').first.click()
 for i,(ref,amt,act) in enumerate(zip(['AP-41','V-17','D-19','E-09','S-30','G-68'],[300000,240000,180000,60000,150000,270000],[3,5,1,6,2,4])):
  page.select_option('[name=ref]',label=ref)
  page.fill('[name=amt]',str(amt))
  page.select_option('[name=act]',str(act))
  page.click('form button')
  if i==0:
   page.reload()
   assert page.input_value('#level')=='1'
   assert page.locator('body.night').count()
  page.locator('#view .primary').click()
 memo(2)
 page.get_by_text('Submit final',exact=False).click()
 report()
 assert '100/100' in page.inner_text('body')
 page.once('dialog',lambda d:d.accept())
 page.get_by_text('Try again').click()
 page.reload()
 assert page.locator('#level').is_enabled()
 page.evaluate('localStorage.removeItem(key)')
 print('passed',width)
errors=[]
page.on('pageerror',lambda e:errors.append(str(e)))
def check():
 assert not errors,errors
 assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
def memo(option):
 page.locator('[name=stance]').nth(option).check()
 page.fill('#memo','<b>Hold</b> ₹10,000')
 page.reload()
 assert page.input_value('#memo')=='<b>Hold</b> ₹10,000'
 assert page.locator('[name=stance]').nth(option).is_checked()
 check()
def report():
 page.reload()
 assert page.inner_text('#written')=='<b>Hold</b> ₹10,000'
 assert not page.locator('#written b').count()
 assert page.locator('.track').count()==3
 assert 'Sound recommendation' in page.inner_text('body')
 assert len(page.pdf(format='A4'))>5000
 check()
page.goto(url+'investigation.html')
page.evaluate('''answers=records.map(r=>({ref:r.rows.find(x=>x[2]!==x[3])[0],amt:expected(r),act:r.action}));answers[0].act=7;go("Review")''')
page.get_by_text('Submit final',exact=False).click()
assert '85/100' in page.inner_text('body')
page.once('dialog',lambda d:d.accept())
page.get_by_text("Retry missed",exact=False).click()
assert page.evaluate('answers.filter(Boolean).length')==5
assert page.input_value('[name=ref]')==''
page.reload()
assert '5/6' in page.inner_text('nav')
page.add_init_script("Object.defineProperty(window,'localStorage',{get(){throw Error('blocked')}})")
for path in ['index.html','investigation.html']:
 page.goto(url+path)
 assert 'Storage unavailable' in page.inner_text('footer')
 check()
print('retry and blocked storage passed')
browser.close()
p.stop()

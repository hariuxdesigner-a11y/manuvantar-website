import asyncio, json, sys
from playwright.async_api import async_playwright
from timing import plan
shots = json.loads(sys.argv[1])  # [[scene, t], ...]
async def m():
    P = {s['name']: s for s in plan()}
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox','--allow-file-access-from-files'])
        pg = await b.new_page(viewport={'width':1920,'height':1080})
        errs=[]; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('file:///home/claude/video/stage.html'); await pg.evaluate('window.ready')
        for name, t in shots:
            await pg.evaluate(f'render("{name}", {t}, {P[name]["D"]})')
            await pg.screenshot(path=f'/home/claude/video/pv_{name}_{t}.jpg', type='jpeg', quality=80)
        print('errors', errs)
        await b.close()
asyncio.run(m())

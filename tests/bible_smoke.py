#!/usr/bin/env python3
"""0.18.0 / 0.19.0: permanent dictionary ids, Immersion, the Bible reader, vosotros helper, questions, prayer card. Usage: python3 tests/bible_smoke.py [site root]"""
import json, sys
from playwright.sync_api import sync_playwright
B = (sys.argv[1] if len(sys.argv) > 1 else 'http://localhost:8767').rstrip('/')
errs = []
def ok(c, m):
    if not c: errs.append(m); print('FAIL', m)
with sync_playwright() as p:
    b = p.chromium.launch()
    for w in (390, 1280):
        for th in ('light', 'dark'):
            c = b.new_context(viewport={'width': w, 'height': 844}); pg = c.new_page()
            pg.on('pageerror', lambda e: errs.append('pageerror ' + str(e)))
            pg.goto(B + '/index.html'); pg.wait_for_function('window.App&&App.DICT')
            pg.evaluate("t=>{App.state.settings.textSize=125;App.state.settings.theme=t;App.save()}", th); pg.reload(); pg.wait_for_function('window.App&&App.DICT')
            def go(h, sel='h1'):
                pg.goto(B + '/index.html' + h); pg.wait_for_selector(sel); pg.wait_for_timeout(150)
                ok(pg.evaluate('document.documentElement.scrollWidth<=innerWidth+1'), f'overflow {h} {w} {th}')
            # ids fixed in 0.17.0
            if w == 390 and th == 'light':
                ok(pg.evaluate("App.DICT.length===2334 && new Set(App.DICT.map(e=>e.id)).size===2334"), 'dict size / unique ids')
                ok(pg.evaluate("DICT_IDS.length===2320 && Math.max(...DICT_IDS)===2319"), 'id table')
                for t, r in (('Salmo 23', 'PSA|23|'), ('Juan 3:16', 'JHN|3|16'), ('1 cor 13,4-7', '1CO|13|4-7'), ('Sirach 38', 'SIR|38|'), ('mt 5', 'MAT|5|'), ('Apocalipsis 99', 'REV|22|'), ('Psalms 51:1-12', 'PSA|51|1-12'), ('jueces', 'JDG|1|'), ('judas 1', 'JUD|1|'), ('Cantar 2', 'SNG|2|')):
                    ok(pg.evaluate("t=>{const r=App.bibleRef(t);return r&&[r.id,r.ch,r.v].join('|')}", t) == r, 'ref ' + t)
                ok(pg.evaluate("App.bibleRef('zzz 3')") is None, 'bad ref')
                n = pg.evaluate("""async()=>{let bad=[];for(const b of BIBLE_BOOKS){const d=await (await fetch('immersion/bible/'+b[0]+'.json')).json();
                  if(d.es.length!==b[5].length||d.es.some((c,i)=>c.length!==b[5][i]||d.en[i].length!==b[5][i]))bad.push(b[0]);}
                  for(const g of FAITH.passages)for(const x of g.items){const m=/^(\\w{3}) (\\d+):(\\d+)(?:-(\\d+))?$/.exec(x.ref);const b=m&&BIBLE_BOOKS.find(y=>y[0]===m[1]);if(!b||+(m[4]||m[3])>b[5][m[2]-1])bad.push(x.ref);}return bad;}""")
                ok(not n, 'book files ' + json.dumps(n))
            for h in ('#/immersion', '#/immersion?tab=listen', '#/immersion?tab=read', '#/immersion?tab=captions', '#/immersion/bible', '#/immersion/bible?tab=passages', '#/immersion/bible?tab=prayers', '#/immersion/bible?tab=ask', '#/immersion/bible?tab=vos', '#/immersion/bible/card'): go(h)
            go('#/immersion/bible/PSA/23', '.bb-v'); ok(pg.locator('.bb-v').count() == 6, 'psalm 23 verses')
            pg.click('[data-mode=hide]'); ok(not pg.locator('.bb-en').first.is_visible(), 'hide mode')
            pg.locator('[data-showen]').first.click(); ok(pg.locator('.bb-en').first.is_visible(), 'show one verse')
            pg.click('[data-mode=side]'); a = pg.locator('.bb-es').first.bounding_box(); e = pg.locator('.bb-en').first.bounding_box(); ok(abs(a['y'] - e['y']) < 3 and e['x'] > a['x'], 'side by side')
            pg.locator('.bb-es').first.click(position={'x': 12, 'y': 12}); ok(pg.locator('.bb-word').count() == 1, 'word look-up'); pg.click('.bb-word [data-x]')
            pg.locator('[data-star]').first.click(); ok(pg.evaluate("App.state.bible.fav[0]") == 'PSA 23:1', 'star')
            go('#/immersion/bible/SIR/38?v=1-8', '.bb-v.hit'); ok(pg.locator('.bb-v.hit').count() == 8, 'highlight')
            go('#/immersion/bible'); ok('Eclesiástico 38' in pg.inner_text('#view'), 'continue'); ok('Salmo 23:1' in pg.inner_text('#view'), 'starred list')
            pg.fill('#bbq', 'Juan 3:16'); pg.press('#bbq', 'Enter'); pg.wait_for_selector('.bb-v.hit'); ok('Juan 3' in pg.inner_text('h1'), 'go to')
            # 0.19.0
            go('#/immersion/bible/MAT/11?v=28-30', '.bb-v.hit')
            ok(pg.locator('.bb-ust').count() == 2, 'ustedes lines'); ok(pg.locator('.bb-vos').count() > 4, 'vosotros marks')
            i = pg.evaluate("[...document.querySelectorAll('.bb-vos')].findIndex(e=>e.textContent.toLowerCase()==='venid')"); ok(i >= 0, 'venid marked')
            pg.locator('.bb-vos').nth(i).click(); ok('vengan' in pg.inner_text('.bb-word'), 'venid -> vengan'); pg.click('.bb-word [data-x]')
            pg.uncheck('#bbvos'); ok(pg.locator('#bbbody.bb-novos').count() == 1, 'marks off'); pg.check('#bbvos')
            for _ in range(3):
                q = pg.inner_text('#bbquiz .card'); pg.evaluate("""()=>{const t=document.querySelector('#bbquiz').innerText;const q=FAITH.questions['MAT 11:28-30'].find(x=>t.includes(x[0]));[...document.querySelectorAll('#bbquiz .opt')].find(b=>b.textContent===q[1][q[2]]).click()}"""); pg.click('#bbquiz [data-act=next]')
            ok('3 / 3' in pg.inner_text('#bbquiz') and pg.evaluate("App.state.done.bible['MAT 11:28-30']") == 100, 'quiz score')
            go('#/immersion/bible/card'); n0 = pg.locator('.pc-card').count(); pg.check('[data-p=serenidad]'); ok(pg.locator('.pc-card').count() == n0 + 1, 'card add')
            pg.click('[data-k=en][data-v=false]'); ok(pg.locator('.pc-en').count() == 0, 'card English off'); pg.click('[data-k=size][data-v=large]'); ok(pg.locator('.pc-large').count() == 1, 'large'); pg.click('[data-k=en][data-v=true]'); pg.click('[data-k=size][data-v=pocket]')
            if w == 390 and th == 'light':
                ok(pg.evaluate("Object.keys(FAITH.questions).every(k=>FAITH.passages.some(g=>g.items.some(x=>x.ref===k))&&FAITH.questions[k].every(q=>q[1].length===4&&new Set(q[1]).size===4&&q[2]<4&&q[3]))"), 'question shapes')
                miss = pg.evaluate("""async()=>{const re=/\\b(vosotr[oa]s|vuestr[oa]s?|os)\\b/i,bad=[];for(const g of FAITH.passages)for(const x of g.items){const m=/^(\\w{3}) (\\d+):(\\d+)(?:-(\\d+))?$/.exec(x.ref),d=await (await fetch('immersion/bible/'+m[1]+'.json')).json();for(let v=+m[3];v<=+(m[4]||m[3]);v++){const t=d.es[m[2]-1][v-1],k=m[1]+' '+m[2]+':'+v,has=(t.match(/[\\p{L}]+/gu)||[]).some(z=>BIBLE_VOS[z.toLowerCase()]);if(has!==!!FAITH.ustedes[k])bad.push(k+' '+has);}}return bad;}""")
                ok(not miss, 'ustedes coverage ' + json.dumps(miss))
            go('#/immersion/bible/XXX/1'); go('#/dict')
            ok(pg.locator('.letters [data-l="ñ"]').count() == 1, 'letter ñ')
            c.close()
    b.close()
print('BIBLE SMOKE ' + ('OK' if not errs else 'FAIL ' + '; '.join(errs[:20])))

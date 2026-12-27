import { expect, test } from '@playwright/test'

for (const width of [375,390,430,768,1280,1440]) {
  test(`renders without horizontal overflow or runtime errors at ${width}px`, async ({page}) => {
    await page.setViewportSize({width,height:900})
    const errors: string[] = []
    page.on('pageerror', error => errors.push(error.message))
    page.on('console', message => { if (message.type() === 'error') errors.push(message.text()) })
    page.on('response', response => { if (response.status() >= 400) errors.push(response.url()) })
    const response = await page.goto('./')
    expect(response?.ok()).toBeTruthy()
    await expect(page.getByRole('heading',{name:'NIKA QUEST',exact:true})).toBeVisible()
    await expect(page.locator('.quest-card')).toHaveCount(6)
    const links = await page.locator('a[href^="#"]').evaluateAll(anchors => anchors.map(anchor => anchor.getAttribute('href')))
    for (const href of links) expect(await page.locator(href!).count()).toBe(1)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
    expect(errors).toEqual([])
    if (process.env.NIKA_SCREENSHOTS && [390,1440].includes(width)) {
      await page.evaluate(() => document.fonts.ready)
      await page.screenshot({path:`${process.env.NIKA_SCREENSHOTS}/nika-quest-${width}.png`,fullPage:true,animations:'disabled'})
    }
  })
}

test('building navigation, dialogs, exploration, motion and treasure', async ({page}) => {
  await page.goto('./')
  await page.getByRole('button',{name:'モーション ON'}).click()
  await expect(page.locator('.site')).toHaveClass(/no-motion/)
  await page.getByRole('link',{name:/LAB —/}).click()
  await expect(page).toHaveURL(/#lab$/)
  await expect(page.locator('#lab')).toBeFocused()
  const python = page.getByRole('button',{name:'Python',exact:true})
  await python.click()
  await expect(page.getByRole('dialog',{name:'Python'})).toBeVisible()
  await page.keyboard.press('Escape')
  await expect(page.getByRole('dialog')).toHaveCount(0)
  await expect(python).toBeFocused()
  for (const [label,id] of [['HOME','home'],['GUILD','guild'],['FORGE','forge'],['INN','inn']]) {
    await page.getByRole('link',{name:new RegExp(label + ' —')}).click()
    await expect(page).toHaveURL(new RegExp('#' + id + '$'))
  }
  await expect(page.getByRole('button',{name:/QUEST CLEAR!/})).toBeVisible()
  await page.getByText('対話型AIサイネージ',{exact:true}).click()
  await expect(page.getByRole('dialog')).toContainText('担当領域')
  await page.getByRole('button',{name:'閉じる'}).click()
  await page.getByRole('button',{name:'隠し宝箱を開ける'}).click()
  await expect(page.getByRole('dialog')).toContainText('旅人のしおり')
  await page.keyboard.press('Escape')
  await page.getByRole('button',{name:'白い猫をなでる'}).click()
  await expect(page.locator('.cat-react')).toHaveCount(1)
  await page.reload()
  await expect(page.getByRole('button',{name:'モーション OFF'})).toHaveAttribute('aria-pressed','false')
  await expect(page.getByRole('button',{name:'発見した宝箱を見る'})).toHaveCount(0)
  await page.getByRole('button',{name:'隠し宝箱を開ける'}).click()
  await expect(page.getByRole('dialog')).toContainText('旅人のしおり')
  await page.keyboard.press('Escape')
  expect(await page.evaluate(() => localStorage.getItem('nika-quest:chest'))).toBeNull()
  await expect(page.getByRole('status',{name:'探索進捗 0/5'})).toBeVisible()
  await expect(page).not.toHaveURL(/#/)
  await expect(page.getByRole('button',{name:/QUEST CLEAR!/})).toHaveCount(0)
  await page.getByRole('link',{name:/INN —/}).click()
  await expect(page.getByRole('button',{name:/探索進捗 [1-9][0-9]+%/})).toBeVisible()
  expect(await page.evaluate(() => localStorage.getItem('nika-quest:visited'))).toBeNull()
})

test('honors reduced motion and opens the career chapter', async ({page}) => {
  await page.emulateMedia({reducedMotion:'reduce'})
  await page.goto('./#guild')
  await expect(page.getByRole('button',{name:'モーション OFF'})).toBeDisabled()
  await page.getByText('エンジニアリングマネージャー',{exact:true}).click()
  await expect(page.getByText(/開発チームとプロジェクトの横断支援/)).toBeVisible()
})

test('both companions animate and honor the motion toggle', async ({page}) => {
  await page.goto('./')
  const hero = page.locator('.hero-sprite')
  const cat = page.locator('.cat-sprite')
  const tail = page.locator('.cat-tail')
  await expect(hero).toHaveCSS('animation-name','hero-idle')
  await expect(cat).toHaveCSS('animation-name','cat-idle')
  await expect(tail).toHaveCSS('animation-name','tail-swish')
  await page.getByRole('button',{name:'白い猫をなでる'}).click()
  await expect(page.locator('.cat-react')).toHaveCSS('animation-name','cat-pounce')
  await page.getByRole('button',{name:'ニカさんに話しかける'}).click()
  await expect(hero).toHaveCSS('animation-name','jump, hero-idle')
  await page.keyboard.press('Escape')
  await page.getByRole('button',{name:'モーション ON'}).click()
  for (const sprite of [hero,cat,tail]) await expect(sprite).toHaveCSS('animation-name','none')
})

test('floating return follows exploration progress and returns focus to the top', async ({page}) => {
  await page.setViewportSize({width:390,height:720})
  await page.emulateMedia({reducedMotion:'reduce'})
  await page.goto('./')
  const back = page.getByRole('button',{name:/ページ上部へ戻る/})
  await expect(back).toHaveCount(0)
  await page.getByRole('link',{name:/HOME —/}).click()
  await expect(back).toBeVisible()
  const readProgress = async () => Number((await back.locator('strong').textContent())?.replace('%',''))
  const homeProgress = await readProgress()
  expect(homeProgress).toBeGreaterThanOrEqual(20)
  await page.getByRole('link',{name:/INN —/}).click()
  await expect.poll(readProgress).toBeGreaterThan(homeProgress)
  const visitedCount = await readProgress() / 20
  await back.click()
  await expect(page).toHaveURL(/#top$/)
  await expect(page.locator('.brand')).toBeFocused()
  await expect(back).toHaveCount(0)
  await expect(page.getByRole('status',{name:`探索進捗 ${visitedCount}/5`})).toBeVisible()
})

test('reload starts at zero even when the profile fits on the opening screen', async ({page}) => {
  await page.setViewportSize({width:1440,height:1800})
  await page.goto('./#inn')
  await expect(page.getByRole('status',{name:/探索進捗 [1-5]\/5/})).toHaveCount(1)
  await page.reload()
  await expect(page.getByRole('status',{name:'探索進捗 0/5'})).toBeVisible()
  expect(await page.evaluate(() => window.scrollY)).toBe(0)
})

test('scrolling the desktop page to the bottom completes exploration', async ({page}) => {
  await page.setViewportSize({width:1920,height:1080})
  await page.emulateMedia({reducedMotion:'reduce'})
  await page.goto('./')
  const progress = page.getByRole('status',{name:'探索進捗 0/5'})
  await expect(progress).toHaveCount(1)
  await page.evaluate(() => document.fonts.ready)

  await page.evaluate(async () => {
    const bottom = document.documentElement.scrollHeight - window.innerHeight
    for (let offset = 150; offset < bottom + 150; offset += 150) {
      window.scrollTo(0,offset)
      await new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve())))
    }
  })
  await expect(page.locator('#inn-title')).toBeInViewport()
  await expect(page.getByRole('button',{name:/ページ上部へ戻る。探索進捗 100%/})).toBeVisible()
})

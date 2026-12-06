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
  await expect(page.getByRole('button',{name:'発見した宝箱を見る'})).toHaveCount(1)
  await expect(page.getByRole('status',{name:'探索進捗 5/5'})).toHaveCount(1)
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

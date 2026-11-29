import { chromium } from '@playwright/test';
const browser=await chromium.launch({channel:'chrome'});const page=await browser.newPage({viewport:{width:1440,height:1000}});
const errors=[];page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text())});
await page.goto('http://localhost:3000');await page.waitForTimeout(1800);await page.screenshot({path:'test-results/home-desktop.png'});
for(let y=0;y<await page.locator('body').evaluate(el=>el.scrollHeight);y+=700){await page.evaluate(v=>scrollTo(0,v),y);await page.waitForTimeout(70)}await page.waitForTimeout(1000);await page.evaluate(()=>scrollTo(0,0));await page.waitForTimeout(300);await page.screenshot({path:'test-results/home-desktop-full.png',fullPage:true});
await page.setViewportSize({width:390,height:844});await page.goto('http://localhost:3000');await page.waitForTimeout(1000);await page.screenshot({path:'test-results/home-mobile.png'});
for(let y=0;y<await page.locator('body').evaluate(el=>el.scrollHeight);y+=600){await page.evaluate(v=>scrollTo(0,v),y);await page.waitForTimeout(60)}await page.waitForTimeout(1000);await page.screenshot({path:'test-results/home-mobile-full.png',fullPage:true});
console.log(JSON.stringify({consoleErrors:errors}));await browser.close();

import { chromium } from '@playwright/test';
const browser=await chromium.launch({channel:'chrome'});const page=await browser.newPage({viewport:{width:1440,height:1000}});
const errors=[];page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text())});
await page.goto('http://localhost:3000');await page.waitForTimeout(1800);await page.screenshot({path:'test-results/home-desktop.png'});
await page.setViewportSize({width:390,height:844});await page.goto('http://localhost:3000');await page.waitForTimeout(1000);await page.screenshot({path:'test-results/home-mobile.png'});
console.log(JSON.stringify({consoleErrors:errors}));await browser.close();

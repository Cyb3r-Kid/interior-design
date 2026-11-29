import { chromium } from '@playwright/test';
const browser=await chromium.launch({channel:'chrome'});const page=await browser.newPage({viewport:{width:1440,height:1000}});let errors=[];page.on('console',msg=>{if(msg.type()==='error')errors.push(msg.text())});
for(const [route,name] of [['/','hero-final'],['/about/','studio'],['/projects/','portfolio'],['/contact/','contact']]){await page.goto(`http://localhost:3000${route}`);await page.waitForTimeout(1600);await page.screenshot({path:`test-results/${name}-desktop.png`})}
await page.setViewportSize({width:390,height:844});for(const [route,name] of [['/','hero-final'],['/contact/','contact']]){await page.goto(`http://localhost:3000${route}`);await page.waitForTimeout(1200);await page.screenshot({path:`test-results/${name}-mobile.png`})}
console.log(JSON.stringify({consoleErrors:errors}));await browser.close();

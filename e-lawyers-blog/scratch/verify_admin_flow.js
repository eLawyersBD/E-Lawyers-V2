import puppeteer from 'puppeteer-core';
import fs from 'fs';
import path from 'path';

const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const artifactDir = 'C:\\Users\\Ekram\\.gemini\\antigravity-ide\\brain\\ef41ffed-af34-423c-a73e-edaebe0bdfcb';

async function run() {
  console.log("Launching Chrome...");
  const browser = await puppeteer.launch({
    executablePath: chromePath,
    headless: true,
    defaultViewport: { width: 1366, height: 768 }
  });

  const page = await browser.newPage();
  
  // Accept dialogs automatically
  page.on('dialog', async dialog => {
    console.log(`[DIALOG] ${dialog.type()}: ${dialog.message()}`);
    await dialog.accept();
  });

  const status = {};

  try {
    // 1. Navigate to http://localhost:3005
    console.log("Step 1: Navigating to http://localhost:3005...");
    await page.goto('http://localhost:3005', { waitUntil: 'networkidle2' });
    status['1'] = 'SUCCESS';

    // 2. Find and click 'Admin' / 'Start Writing'
    console.log("Step 2: Clicks 'Admin' / 'Start Writing'...");
    await page.evaluate(() => {
      const buttons = [...document.querySelectorAll('button, a')];
      const startWriting = buttons.find(b => b.textContent.includes('Start Writing') || b.textContent.includes('Write'));
      if (startWriting) {
        startWriting.click();
      } else {
        window.location.href = '/admin';
      }
    });
    
    // Wait for either the login form or the admin panel select to be present
    await page.waitForFunction(() => {
      return !!document.querySelector('input[placeholder="Enter User ID"]') || !!document.querySelector('select');
    }, { timeout: 10000 });
    
    // If not authenticated, login
    const loginFormVisible = await page.evaluate(() => {
      return !!document.querySelector('input[placeholder="Enter User ID"]');
    });

    if (loginFormVisible) {
      console.log("Admin Login form visible. Logging in...");
      await page.type('input[placeholder="Enter User ID"]', 'ekram');
      await page.type('input[placeholder="••••••"]', '123456');
      await page.click('button[type="submit"]');
      // Wait for login to complete and the select dropdown to appear
      await page.waitForSelector('select', { timeout: 10000 });
    }
    status['2'] = 'SUCCESS';

    // Diagnosing: print select options
    const selectOptions = await page.evaluate(() => {
      const select = document.querySelector('select');
      if (select) {
        return [...select.options].map(o => ({ value: o.value, text: o.text }));
      }
      return null;
    });
    console.log("Select options found on page:", JSON.stringify(selectOptions));

    // 3. Locate 'Edit Existing Post' dropdown. Select 'Civil Litigation Assistance' (id 1).
    console.log("Step 3: Selecting Civil Litigation Assistance...");
    const selected = await page.evaluate(() => {
      const select = document.querySelector('select');
      if (select) {
        // Find if option value '1' exists
        const opt = [...select.options].find(o => o.value === "1");
        if (opt) {
          select.value = "1";
          const event = new Event('change', { bubbles: true });
          select.dispatchEvent(event);
          return true;
        }
      }
      return false;
    });
    
    if (!selected) {
      console.log("WARNING: Option value '1' not selected or dropdown not found.");
    }
    
    // Take a diagnostic screenshot
    await page.screenshot({ path: path.join(artifactDir, 'debug_select.png') });
    console.log(`Saved screenshot after select trigger to: debug_select.png`);

    // Let's print all input values on the page to see what's loaded
    const inputsInfo = await page.evaluate(() => {
      return [...document.querySelectorAll('input')].map(i => ({ type: i.type, value: i.value }));
    });
    console.log("Inputs info:", JSON.stringify(inputsInfo));

    // Wait for the input with value 'Civil Litigation Assistance' to be loaded
    console.log("Waiting for Civil Litigation Assistance to load into input...");
    await page.waitForFunction(() => {
      const inputs = [...document.querySelectorAll('input')];
      return inputs.some(i => i.value && i.value.includes('Civil Litigation Assistance'));
    }, { timeout: 10000 });
    status['3'] = 'SUCCESS';

    // 4. Verify Bilingual Inline Editor loads and displays title 'Civil Litigation Assistance'
    console.log("Step 4: Verifying inline editor title...");
    const englishTitle = await page.evaluate(() => {
      const inputs = [...document.querySelectorAll('input')];
      const titleInput = inputs.find(i => i.value && i.value.includes('Civil Litigation Assistance'));
      return titleInput ? titleInput.value : null;
    });
    console.log(`Loaded English Title: ${englishTitle}`);
    if (englishTitle && englishTitle.includes('Civil Litigation Assistance')) {
      status['4'] = 'SUCCESS';
    } else {
      status['4'] = `FAILED (Found title: ${englishTitle})`;
    }

    // 5. Change English title to 'Civil Litigation Assistance (Edited)'
    console.log("Step 5: Updating English title...");
    await page.evaluate((newVal) => {
      const inputs = [...document.querySelectorAll('input')];
      const titleInput = inputs.find(i => i.value && i.value.includes('Civil Litigation Assistance'));
      if (titleInput) {
        const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set;
        setter.call(titleInput, newVal);
        titleInput.dispatchEvent(new Event('input', { bubbles: true }));
      }
    }, 'Civil Litigation Assistance (Edited)');
    
    // Wait for title input value to be updated
    await page.waitForFunction(() => {
      const inputs = [...document.querySelectorAll('input')];
      return inputs.some(i => i.value === 'Civil Litigation Assistance (Edited)');
    }, { timeout: 5000 });
    status['5'] = 'SUCCESS';

    // 6. Scroll down to process steps in English, add a step or change one step slightly
    console.log("Step 6: Editing a process step...");
    const processStepEdited = await page.evaluate(() => {
      const labels = [...document.querySelectorAll('label')];
      const processLabel = labels.find(l => l.textContent.includes('Process Steps'));
      if (processLabel) {
        const container = processLabel.nextElementSibling;
        if (container) {
          const editor = container.querySelector('div[contenteditable="true"]');
          if (editor) {
            editor.innerHTML = "Step 1: Consult with E-Lawyers (Edited Step)";
            editor.dispatchEvent(new Event('input', { bubbles: true }));
            editor.dispatchEvent(new Event('blur', { bubbles: true }));
            return true;
          }
        }
      }
      return false;
    });
    console.log(`Process step edit: ${processStepEdited ? 'SUCCESS' : 'FAILED'}`);
    status['6'] = processStepEdited ? 'SUCCESS' : 'FAILED';

    // 7. Click 'Edit Bengali' tab. Verify Bengali title input displays 'দেওয়ানি মামলা সহায়তা'.
    console.log("Step 7: Toggling Edit Bengali tab...");
    await page.evaluate(() => {
      const btn = [...document.querySelectorAll('button')].find(b => b.textContent.includes('Edit Bengali'));
      if (btn) btn.click();
    });
    
    // Wait for Bengali title to appear in the inputs
    await page.waitForFunction(() => {
      const inputs = [...document.querySelectorAll('input')];
      return inputs.some(i => i.value === 'দেওয়ানি মামলা সহায়তা');
    }, { timeout: 5000 });

    const bnTitle = await page.evaluate(() => {
      const inputs = [...document.querySelectorAll('input')];
      const titleInput = inputs.find(i => i.value === 'দেওয়ানি মামলা সহায়তা');
      return titleInput ? titleInput.value : null;
    });
    console.log(`Loaded Bengali Title: ${bnTitle}`);
    if (bnTitle === 'দেওয়ানি মামলা সহায়তা') {
      status['7'] = 'SUCCESS';
    } else {
      status['7'] = `FAILED (Found title: ${bnTitle})`;
    }

    // 8. Change the Bengali title to 'দেওয়ানি মামলা সহায়তা (সম্পাদিত)'
    console.log("Step 8: Updating Bengali title...");
    await page.evaluate((newVal) => {
      const inputs = [...document.querySelectorAll('input')];
      const titleInput = inputs.find(i => i.value === 'দেওয়ানি মামলা সহায়তা');
      if (titleInput) {
        const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value").set;
        setter.call(titleInput, newVal);
        titleInput.dispatchEvent(new Event('input', { bubbles: true }));
      }
    }, 'দেওয়ানি মামলা সহায়তা (সম্পাদিত)');
    
    // Wait for the value to update
    await page.waitForFunction(() => {
      const inputs = [...document.querySelectorAll('input')];
      return inputs.some(i => i.value === 'দেওয়ানি মামলা সহায়তা (সম্পাদিত)');
    }, { timeout: 5000 });
    status['8'] = 'SUCCESS';

    // 9. Click 'Save Draft' button under Editorial Action Panel
    console.log("Step 9: Clicking Save Draft...");
    await page.evaluate(() => {
      const btn = [...document.querySelectorAll('button')].find(b => b.textContent.includes('Save Draft'));
      if (btn) btn.click();
    });
    // Wait a brief moment for state save
    await new Promise(r => setTimeout(r, 2000));
    status['9'] = 'SUCCESS';

    // 10. Click 'E-Lawyers Blog' logo or Home tab to return to public feed
    console.log("Step 10: Navigating back to Home...");
    await page.evaluate(() => {
      const links = [...document.querySelectorAll('a, button')];
      const homeLink = links.find(l => l.textContent.includes('Home') || l.textContent.includes('E-LAWYERS'));
      if (homeLink) {
        homeLink.click();
      } else {
        window.location.href = '/';
      }
    });
    
    // Wait for home page elements to load
    await page.waitForSelector('h3', { timeout: 10000 });
    status['10'] = 'SUCCESS';

    // 11. Confirm card still shows original title 'Civil Litigation Assistance' (Draft status)
    console.log("Step 11: Verifying Home card is still original...");
    const cardTitleDraft = await page.evaluate(() => {
      const cardTitles = [...document.querySelectorAll('h3')].map(h => h.textContent.trim());
      return cardTitles.includes('Civil Litigation Assistance') && !cardTitles.includes('Civil Litigation Assistance (Edited)');
    });
    console.log(`Original title displayed: ${cardTitleDraft}`);
    status['11'] = cardTitleDraft ? 'SUCCESS' : 'FAILED (Card title was updated prematurely)';

    // Take screenshot of draft state
    const draftScreenshotPath = path.join(artifactDir, 'draft_step.png');
    await page.screenshot({ path: draftScreenshotPath });
    console.log(`Saved screenshot of draft state to: ${draftScreenshotPath}`);

    // 12. Go back to 'Admin Panel' and select 'Civil Litigation Assistance' (should display '[Static Override] Civil Litigation Assistance (Draft)')
    console.log("Step 12: Going back to Admin Panel and selecting the draft post...");
    await page.evaluate(() => {
      window.location.href = '/admin';
    });
    await page.waitForSelector('select', { timeout: 10000 });

    await page.evaluate(() => {
      const select = document.querySelector('select');
      if (select) {
        const options = [...select.options];
        const draftOpt = options.find(o => o.text.includes('Civil Litigation Assistance') && o.text.includes('(Draft)'));
        if (draftOpt) {
          select.value = draftOpt.value;
          select.dispatchEvent(new Event('change', { bubbles: true }));
        }
      }
    });
    
    // Wait for editor loading
    await page.waitForFunction(() => {
      const inputs = [...document.querySelectorAll('input')];
      return inputs.some(i => i.value === 'Civil Litigation Assistance (Edited)');
    }, { timeout: 10000 });
    status['12'] = 'SUCCESS';

    // 13. Click 'Submit for Review'. Verify status updates to 'Pending Review'
    console.log("Step 13: Submitting for review...");
    await page.evaluate(() => {
      const btn = [...document.querySelectorAll('button')].find(b => b.textContent.includes('Submit for Review'));
      if (btn) btn.click();
    });
    
    // Wait for the status area or action panel to show the "Supervisor Review Feedback" textarea
    await page.waitForSelector('textarea[placeholder="Add review notes here before accepting or requesting changes..."]', { timeout: 10000 });
    status['13'] = 'SUCCESS';

    // 14. Write feedback 'Approved for publication' and click 'Approve & Publish'
    console.log("Step 14: Approving and publishing...");
    await page.type('textarea[placeholder="Add review notes here before accepting or requesting changes..."]', 'Approved for publication');
    await page.evaluate(() => {
      const btn = [...document.querySelectorAll('button')].find(b => b.textContent.includes('Approve & Publish'));
      if (btn) btn.click();
    });
    // Wait for status to show "Published" or action panel to change
    await page.waitForFunction(() => {
      const text = document.body.textContent;
      return text.includes('Post is Published & Live');
    }, { timeout: 10000 });
    status['14'] = 'SUCCESS';

    // 15. Return to public feed and verify that card displays 'Civil Litigation Assistance (Edited)'
    console.log("Step 15: Returning to Home to verify publication...");
    await page.evaluate(() => {
      window.location.href = '/';
    });
    await page.waitForSelector('h3', { timeout: 10000 });

    const cardTitlePublished = await page.evaluate(() => {
      const cardTitles = [...document.querySelectorAll('h3')].map(h => h.textContent.trim());
      return cardTitles.includes('Civil Litigation Assistance (Edited)') && !cardTitles.includes('Civil Litigation Assistance');
    });
    console.log(`Edited title displayed: ${cardTitlePublished}`);
    status['15'] = cardTitlePublished ? 'SUCCESS' : 'FAILED (Card title was not updated to published title)';

    // Take screenshot of published state
    const publishedScreenshotPath = path.join(artifactDir, 'published_step.png');
    await page.screenshot({ path: publishedScreenshotPath });
    console.log(`Saved screenshot of published state to: ${publishedScreenshotPath}`);

    status['16'] = 'SUCCESS';

  } catch (err) {
    console.error("Puppeteer Execution Error:", err);
    // Take an error screenshot
    try {
      await page.screenshot({ path: path.join(artifactDir, 'error_step.png') });
      console.log("Saved screenshot of error state to: error_step.png");
    } catch (e) {
      console.error("Could not take error screenshot:", e.message);
    }
  } finally {
    await browser.close();
    console.log("\n==================================");
    console.log("VERIFICATION STATUS REPORT:");
    console.log(JSON.stringify(status, null, 2));
    console.log("==================================");
  }
}

run();

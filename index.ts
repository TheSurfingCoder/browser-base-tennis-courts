/**
 * 🤘 Welcome to Stagehand!
 *
 * This is a simple example of how to persist a context session using Stagehand and Browserbase.
 *
 * PROCESS FLOW:
 * 1. Check if context.txt exists with saved login session
 * 2. IF NO CONTEXT: Create new browser context → Open login page → Wait for manual login → Persist session
 * 3. IF CONTEXT EXISTS: Skip login and run full automation workflow directly
 * 4. Automation: Navigate to SF Rec → Select dates → Choose time → Pick participant → Book → Send code
 * 5. Save context ID for future runs
 *
 * TO RUN THIS PROJECT:
 * ```
 * npm install
 * npm run start
 * ```
 *
 */

import StagehandConfig from "./stagehand.config.js"; //imports my stagehand config file which 
import { Stagehand } from "@browserbasehq/stagehand";
import { Browserbase } from "@browserbasehq/sdk";
import chalk from "chalk";
import dotenv from "dotenv";
import { announce } from "./utils.js";
import { promises as fs } from "fs";

dotenv.config(); //loads in my environment variables from .env

let BROWSERBASE_PROJECT_ID: string;
let BROWSERBASE_API_KEY: string;
try {
  //loads in my browserbase project id and api key
  BROWSERBASE_PROJECT_ID = process.env.BROWSERBASE_PROJECT_ID!; 
  BROWSERBASE_API_KEY = process.env.BROWSERBASE_API_KEY!;
} catch (e) {
  throw new Error(
    //throws error if no project id or api key
    "BROWSERBASE_PROJECT_ID and BROWSERBASE_API_KEY must be set in environment variables to run this example. Please check your .env file.",
  );
}
//creates new browserbase obkect
const browserbase = new Browserbase({
  apiKey: BROWSERBASE_API_KEY,
});

const URL_TO_LOGIN_TO = "https://www.rec.us/alicemarble";

/**
 * Creates a new session with a context ID and adds session cookies to the context
 * @param contextId - The ID of the context to persist
 */
async function persistContextSession(
  contextId: string,
  urlToLoginTo: string = URL_TO_LOGIN_TO,
) {
  const stagehand = new Stagehand({
    ...StagehandConfig,
    browserbaseSessionCreateParams: {
      projectId: BROWSERBASE_PROJECT_ID,
      browserSettings: {
        context: {
          id: contextId,
          persist: true,
        },
      },
    },
  });
  await stagehand.init(); //initializes this new stagehand session
  announce(
    `Session created with ID: ${stagehand.browserbaseSessionID}.\n\nSession URL: https://browserbase.com/sessions/${stagehand.browserbaseSessionID}`,
  );
  const page = stagehand.page;
  await page.goto(urlToLoginTo);

  announce(
    `Opening the debugger URL in your default browser. When you login, the following session will remember your authentication. Once you're logged in, press enter to continue...`,
  );

  console.log(
    chalk.yellow("\n\nOnce you're logged in, press enter to continue...\n\n"),
  );
  await openDebuggerUrl(stagehand.browserbaseSessionID!);
  await waitForEnter();
  await stagehand.close();
  console.log("Waiting 10 seconds for the context to be persisted...");
  await new Promise((resolve) => setTimeout(resolve, 10000));
  console.log(
    chalk.green("Ready to open a new session with the persisted context!"),
  );
}

/**
 * Opens a new session with a context ID and uses the cookies from the context to automatically login
 * @param contextId - The ID of the persisted context
 */
async function openPersistedContextSession(
  contextId: string,
  urlToLoginTo: string = URL_TO_LOGIN_TO,
) {
  const stagehand = new Stagehand({
    ...StagehandConfig,
    browserbaseSessionCreateParams: {
      projectId: BROWSERBASE_PROJECT_ID,
      browserSettings: {
        context: {
          id: contextId,
          persist: false, // We don't need to persist this context since we're already logged in
        },
      },
    },
  });
  await stagehand.init();
  const page = stagehand.page;
  
  try {
    // Step 1: Navigate to URL
    console.log("Navigating to: https://www.rec.us/alicemarble");
    await page.goto("https://www.rec.us/alicemarble");
        
    // Step 2: Perform action
    console.log("Performing action: click the date picker showing \"Tue, August 19\"");
    await page.act({
      description: `click the date picker showing "Tue, August 19"`,
      method: "click",
      arguments: [],
      
      selector: "xpath=/html[1]/body[1]/div[1]/main[1]/div[2]/section[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/input[1]"
    });

    // Step 3: Perform action
    console.log("Performing action: click on Saturday the 23rd");
    await page.act({
      description: `click on Saturday the 23rd`,
      method: "click",
      arguments: [],
      selector: "xpath=/html[1]/body[1]/div[1]/main[1]/div[2]/section[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/div[2]/div[4]/div[7]"
    });

    // Step 4: Perform action
    console.log("Performing action: click the date picker showing \"Sat, August 23\"");
    await page.act({
      description: `click the date picker showing "Sat, August 23"`,
      method: "click",
      arguments: [],
      selector: "xpath=/html[1]/body[1]/div[1]/main[1]/div[2]/section[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/input[1]"
    });

    // Step 5: Perform action
    console.log("Performing action: click on Friday the 22nd");
    await page.act({
      description: `click on Friday the 22nd`,
      method: "click",
      arguments: [],
      selector: "xpath=/html[1]/body[1]/div[1]/main[1]/div[2]/section[1]/div[1]/div[1]/div[3]/div[1]/div[1]/div[1]/div[1]/div[2]/div[2]/div[1]/div[1]/div[2]/div[2]/div[4]/div[6]"
    });

    // Step 6: Perform action
    console.log("Performing action: click the 9:00 AM 90 button");
    await page.act({
      description: `click the 9:00 AM 90 button`,
      method: "click",
      arguments: [],
      selector: "xpath=/html[1]/body[1]/div[1]/main[1]/div[2]/section[1]/div[1]/div[1]/div[3]/div[1]/div[2]/div[1]/div[1]/div[1]/div[1]/div[1]/div[1]/button[1]"
    });

    // Step 7: Perform action
    console.log("Performing action: click the Select participant dropdown");
    await page.act({
      description: `click the Select participant dropdown`,
      method: "click",
      arguments: [],
      selector: "xpath=/html[1]/body[1]/div[3]/div[1]/div[1]/div[2]/div[1]/button[1]"
    });

    // Step 8: Perform action
    console.log("Performing action: click the MM Matthew McTighe Account Owner option");
    await page.act({
      description: `click the MM Matthew McTighe Account Owner option`,
      method: "click",
      arguments: [],
      selector: "xpath=/html[1]/body[1]/div[3]/div[1]/div[1]/div[2]/div[1]/div[1]/ul[1]/li[1]"
    });

    // Step 9: Perform action
    console.log("Performing action: click the BOOK button");
    await page.act({
      description: `click the BOOK button`,
      method: "click",
      arguments: [],
      selector: "xpath=/html[1]/body[1]/div[3]/div[2]/div[1]/button[1]"
    });

    // Step 10: Perform action
    console.log("Performing action: click the SEND CODE button");
    await page.act({
      description: `click the SEND CODE button`,
      method: "click",
      arguments: [],
      selector: "xpath=/html[1]/body[1]/div[3]/div[1]/div[1]/div[2]/button[1]"
    });

    console.log("Workflow completed successfully");
    
    announce(
      `Opening the debugger URL in your default browser. This session should take you to the logged in page if the context was persisted. ${chalk.red(
        "If not, try deleting context.txt and running npm run start again.",
      )}`,
    );
    await openDebuggerUrl(stagehand.browserbaseSessionID!);
    await waitForEnter();
    
  } catch (error) {
    console.error("Workflow failed:", error);
    announce(
      `Workflow failed with error: ${error}. Opening debugger URL to investigate...`,
    );
    await openDebuggerUrl(stagehand.browserbaseSessionID!);
    await waitForEnter();
  }
  
  await stagehand.close();
}

/*
 * MAIN FUNCTION
 */
async function main() {
  if (StagehandConfig.env === "LOCAL") {
    throw new Error(
      "Your Stagehand config is set to LOCAL mode. Please set env to BROWSERBASE in stagehand.config.ts to use this feature.",
    );
  }
  // Check for existing context ID
  const existingContextId = await loadContextId();

  if (existingContextId) {
    console.log("Found existing context ID:", existingContextId);
    // Open the persisted context session directly
    await openPersistedContextSession(existingContextId);
    return;
  }

  // Create a new context if none exists
  const bbContext = await browserbase.contexts.create({
    projectId: BROWSERBASE_PROJECT_ID,
  });
  console.log("Created new context:", bbContext.id);

  // Save the context ID
  await saveContextId(bbContext.id);

  // Create a new session with the context
  await persistContextSession(bbContext.id);
  announce(
    "Waiting 10 seconds before opening the persisted context session...",
  );
  await new Promise((resolve) => setTimeout(resolve, 10000));

  // Open the persisted context session
  await openPersistedContextSession(bbContext.id);
}


//first operational thing that gets called
(async () => {
  await main();
})();

// Wait for enter key press
async function waitForEnter() {
  await new Promise<void>((resolve) => {
    process.stdin.once("data", () => resolve());
  });
}

// Open debugger URL in default browser
async function openDebuggerUrl(sessionId: string) {
  const { debuggerFullscreenUrl } = await browserbase.sessions.debug(sessionId);
  const { exec } = await import("child_process");
  const platform = process.platform;
  const command =
    platform === "win32"
      ? "start"
      : platform === "darwin"
        ? "open"
        : "xdg-open";
  exec(`${command} ${debuggerFullscreenUrl}`);
}

async function saveContextId(contextId: string) {
  await fs.writeFile("context.txt", contextId);
}

async function loadContextId(): Promise<string | null> {
  try {
    return await fs.readFile("context.txt", "utf-8");
  } catch (error) {
    return null;
  }
}

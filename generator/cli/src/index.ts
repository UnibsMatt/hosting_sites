#!/usr/bin/env node
import fs from "node:fs";
import * as p from "@clack/prompts";
import pc from "picocolors";
import { runPrompts } from "./prompts.js";
import { businessConfigSchema } from "./schema.js";
import { generateProject, type StepReporter } from "./generate/index.js";

function parseArgs(argv: string[]) {
  const configIndex = argv.indexOf("--config");
  const configPath = configIndex >= 0 ? argv[configIndex + 1] : undefined;
  return {
    configPath,
    skipInstall: argv.includes("--skip-install"),
    skipGit: argv.includes("--skip-git"),
  };
}

function spinnerReporter(): StepReporter {
  const spinner = p.spinner();
  return {
    start: (message) => spinner.start(message),
    succeed: (message) => spinner.stop(`${pc.green("✔")} ${message}`),
    fail: (message) => spinner.stop(`${pc.yellow("!")} ${message}`),
  };
}

async function main() {
  const args = parseArgs(process.argv.slice(2));

  const config = args.configPath
    ? businessConfigSchema.parse(JSON.parse(fs.readFileSync(args.configPath, "utf-8")))
    : await runPrompts();

  const reporter = spinnerReporter();

  try {
    const destDir = await generateProject(config, reporter, {
      skipInstall: args.skipInstall,
      skipGit: args.skipGit,
    });
    p.outro(`${pc.green("Finished.")} Project created at ${pc.bold(destDir)}`);
  } catch (error) {
    p.log.error(error instanceof Error ? error.message : String(error));
    process.exitCode = 1;
  }
}

main();

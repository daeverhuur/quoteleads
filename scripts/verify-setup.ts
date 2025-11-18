#!/usr/bin/env ts-node
/**
 * Verify that all required services and environment variables are configured
 * Usage: npx ts-node scripts/verify-setup.ts
 */

import * as fs from "fs";
import * as path from "path";

const requiredEnvVars = [
  "NEXT_PUBLIC_SUPABASE_URL",
  "NEXT_PUBLIC_SUPABASE_ANON_KEY",
  "SUPABASE_SERVICE_ROLE_KEY",
  "NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY",
  "STRIPE_SECRET_KEY",
  "STRIPE_WEBHOOK_SECRET",
  "STRIPE_LTD_PRICE_ID",
  "RESEND_API_KEY",
  "OPENAI_API_KEY",
  "GOOGLE_CLIENT_ID",
  "GOOGLE_CLIENT_SECRET",
  "NEXT_PUBLIC_APP_URL",
];

function checkEnvVars(): boolean {
  const envFile = path.resolve(".env.local");
  
  if (!fs.existsSync(envFile)) {
    console.error("❌ .env.local file not found");
    return false;
  }

  const envContent = fs.readFileSync(envFile, "utf-8");
  const envLines = envContent.split("\n");
  const definedVars = new Set(
    envLines
      .filter((line) => line && !line.startsWith("#"))
      .map((line) => line.split("=")[0])
  );

  let allPresent = true;
  console.log("\n📋 Checking environment variables:");

  for (const varName of requiredEnvVars) {
    if (definedVars.has(varName)) {
      console.log(`  ✅ ${varName}`);
    } else {
      console.log(`  ❌ ${varName}`);
      allPresent = false;
    }
  }

  return allPresent;
}

function checkDependencies(): boolean {
  console.log("\n📦 Checking dependencies:");
  
  const packageJsonPath = path.resolve("apps/web/package.json");
  if (!fs.existsSync(packageJsonPath)) {
    console.error("  ❌ package.json not found");
    return false;
  }

  const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, "utf-8"));
  const requiredDeps = [
    "next",
    "react",
    "supabase-js",
    "stripe",
    "resend",
    "openai",
    "zod",
    "framer-motion",
  ];

  let allPresent = true;
  for (const dep of requiredDeps) {
    const isDep =
      packageJson.dependencies?.[dep] ||
      packageJson.devDependencies?.[dep];
    if (isDep) {
      console.log(`  ✅ ${dep}`);
    } else {
      console.log(`  ❌ ${dep}`);
      allPresent = false;
    }
  }

  return allPresent;
}

function checkDirectories(): boolean {
  console.log("\n📁 Checking directory structure:");

  const requiredDirs = [
    "apps/web/src/app",
    "apps/web/src/components",
    "apps/web/src/lib",
    "apps/web/src/types",
    "supabase/migrations",
  ];

  let allPresent = true;
  for (const dir of requiredDirs) {
    if (fs.existsSync(dir)) {
      console.log(`  ✅ ${dir}`);
    } else {
      console.log(`  ❌ ${dir}`);
      allPresent = false;
    }
  }

  return allPresent;
}

function main() {
  console.log("🔍 QuoteLeads V1 Setup Verification\n");
  console.log("=" .repeat(50));

  const envOk = checkEnvVars();
  const depsOk = checkDependencies();
  const dirsOk = checkDirectories();

  console.log("\n" + "=".repeat(50));

  if (envOk && depsOk && dirsOk) {
    console.log("\n✅ All checks passed! Setup is complete.");
    console.log("\n🚀 Next steps:");
    console.log("  1. npm run dev          # Start development server");
    console.log("  2. Open http://localhost:3000");
    process.exit(0);
  } else {
    console.log("\n❌ Some checks failed. Please fix the issues above.");
    console.log("\n📖 See ENV_SETUP_GUIDE.md for help.");
    process.exit(1);
  }
}

main();


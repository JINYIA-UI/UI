#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const TEMPLATE_DIR = path.resolve(__dirname, '../../template')

const DEFAULT_DEV_DEPS = {
  '@jinyia-ui/ui': '^0.6.1',
  '@jinyia-ui/vuepress-theme-jinyia': '^0.1.2',
  '@vuepress/bundler-vite': '^2.0.0-rc.33',
  vue: '^3.5.0',
  vuepress: '^2.0.0-rc.33',
}

function copyDir(src, dest, force, created, skipped) {
  fs.mkdirSync(dest, { recursive: true })
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name)
    const outName = entry.name === '_gitignore' ? '.gitignore' : entry.name
    const destPath = path.join(dest, outName)
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath, force, created, skipped)
      continue
    }
    if (fs.existsSync(destPath) && !force) {
      skipped.push(destPath)
      continue
    }
    fs.copyFileSync(srcPath, destPath)
    created.push(destPath)
  }
}

function mergePackageJson(targetDir) {
  const pkgPath = path.join(targetDir, 'package.json')
  const folderName = path.basename(targetDir) || 'jinyia-docs'
  let pkg = {
    name: folderName.toLowerCase().replace(/[^a-z0-9._-]+/g, '-'),
    private: true,
    version: '0.1.0',
    type: 'module',
    scripts: {},
    devDependencies: {},
  }

  if (fs.existsSync(pkgPath)) {
    try {
      const existing = JSON.parse(fs.readFileSync(pkgPath, 'utf8'))
      pkg = {
        ...existing,
        type: 'module',
        scripts: { ...(existing.scripts || {}) },
        devDependencies: { ...(existing.devDependencies || {}) },
      }
    } catch {
      console.warn('Warning: existing package.json could not be parsed, overwriting.')
    }
  }

  pkg.scripts.dev = pkg.scripts.dev || 'vuepress dev docs --host 0.0.0.0'
  pkg.scripts.build = pkg.scripts.build || 'vuepress build docs'
  for (const [name, version] of Object.entries(DEFAULT_DEV_DEPS)) {
    if (!pkg.devDependencies[name] && !(pkg.dependencies && pkg.dependencies[name])) {
      pkg.devDependencies[name] = version
    }
  }

  fs.writeFileSync(pkgPath, `${JSON.stringify(pkg, null, 2)}\n`, 'utf8')
}

function main() {
  const args = process.argv.slice(2)
  const force = args.includes('--force')
  const positional = args.filter((a) => !a.startsWith('-'))

  const sub = positional[0]
  if (sub === 'help' || args.includes('-h') || args.includes('--help')) {
    console.log('Usage: jinyia-docs init [dir] [--force]')
    return
  }

  const rawDir = sub === 'init' ? (positional[1] || '.') : (positional[0] || '.')
  const targetDir = path.resolve(process.cwd(), rawDir)

  fs.mkdirSync(targetDir, { recursive: true })
  const created = []
  const skipped = []
  copyDir(TEMPLATE_DIR, targetDir, force, created, skipped)
  mergePackageJson(targetDir)

  const rel = path.relative(process.cwd(), targetDir)
  console.log(`\nInitialized JINYIA Docs in ${targetDir}`)
  console.log(`  Created ${created.length} file(s)${skipped.length ? `, skipped ${skipped.length} existing` : ''}`)
  console.log('\nNext steps:')
  if (rel && rel !== '.') console.log(`  cd ${rel}`)
  console.log('  npm install   (or pnpm install)')
  console.log('  npm run dev   (or pnpm dev)\n')
}

main()

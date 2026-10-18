/**
 * 种子脚本：把前端 src/data/*.ts 的内容灌入 SQLite。
 * 数据文件是 TS 且引用了 import.meta.env.BASE_URL，这里做最小转换后动态导入。
 */
import { readFile, writeFile, mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createDb } from '../src/db.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const siteRoot = path.join(__dirname, '..', '..')

/** 去掉 import/type 标注，替换 import.meta.env.BASE_URL，转成可导入的 .mjs */
async function loadTsData(relPath, exportName) {
  const source = await readFile(path.join(siteRoot, relPath), 'utf-8')
  const transformed = source
    .replace(/^import[^\n]*\n/gm, '')
    .replace(/import\.meta\.env\.BASE_URL/g, `'/FreeCast/'`)
    .replace(/: \w+(\[\])?\s*=/g, ' =') // 去掉 ": Project[] =" 类型标注
  const dir = await mkdtemp(path.join(tmpdir(), 'podcast-seed-'))
  const file = path.join(dir, 'data.mjs')
  await writeFile(file, transformed)
  try {
    return (await import(file))[exportName]
  } finally {
    await rm(dir, { recursive: true, force: true })
  }
}

const projects = await loadTsData('src/data/projects.ts', 'projects')
const aiPractices = await loadTsData('src/data/aiPractice.ts', 'aiPractices')

const db = createDb()

const insertProject = db.prepare(`
  INSERT OR REPLACE INTO projects
    (id, title, description, date, meta, category, coverUrl, coverColor, coverLabel, projectUrl, projectLinks, showNotes)
  VALUES
    (@id, @title, @description, @date, @meta, @category, @coverUrl, @coverColor, @coverLabel, @projectUrl, @projectLinks, @showNotes)
`)

const insertAi = db.prepare(`
  INSERT OR REPLACE INTO ai_practices
    (id, title, description, date, meta, category, coverColor, coverLabel, tools, scenario, notes, projectUrl)
  VALUES
    (@id, @title, @description, @date, @meta, @category, @coverColor, @coverLabel, @tools, @scenario, @notes, @projectUrl)
`)

const seedAll = db.transaction(() => {
  for (const p of projects) {
    insertProject.run({
      ...p,
      coverUrl: p.coverUrl ?? null,
      coverColor: p.coverColor ?? null,
      coverLabel: p.coverLabel ?? null,
      projectUrl: p.projectUrl ?? null,
      projectLinks: p.projectLinks ? JSON.stringify(p.projectLinks) : null,
    })
  }
  for (const a of aiPractices) {
    insertAi.run({
      ...a,
      coverColor: a.coverColor ?? null,
      coverLabel: a.coverLabel ?? null,
      tools: JSON.stringify(a.tools),
      projectUrl: a.projectUrl ?? null,
    })
  }
})

seedAll()

console.log(`seed 完成：${projects.length} 个项目，${aiPractices.length} 条 AI 实践`)

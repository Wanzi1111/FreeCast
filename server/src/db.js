import Database from 'better-sqlite3'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import fs from 'node:fs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

/** 默认库文件：server/data/podcast.db；测试用 ':memory:' */
const DB_PATH = process.env.DB_PATH || path.join(__dirname, '..', 'data', 'podcast.db')

export function createDb(dbPath = DB_PATH) {
  if (dbPath !== ':memory:') {
    fs.mkdirSync(path.dirname(dbPath), { recursive: true })
  }
  const db = new Database(dbPath)
  db.pragma('journal_mode = WAL')
  db.exec(`
    CREATE TABLE IF NOT EXISTS projects (
      id INTEGER PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      date TEXT NOT NULL,
      meta TEXT NOT NULL,
      category TEXT NOT NULL,
      coverUrl TEXT,
      coverColor TEXT,
      coverLabel TEXT,
      projectUrl TEXT,
      projectLinks TEXT,
      showNotes TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS ai_practices (
      id INTEGER PRIMARY KEY,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      date TEXT NOT NULL,
      meta TEXT NOT NULL,
      category TEXT NOT NULL,
      coverColor TEXT,
      coverLabel TEXT,
      tools TEXT NOT NULL,
      scenario TEXT NOT NULL,
      notes TEXT NOT NULL,
      projectUrl TEXT
    );
  `)
  return db
}

/** JSON 字段序列化/反序列化 */
export function rowToProject(row) {
  if (!row) return null
  return {
    ...row,
    projectLinks: row.projectLinks ? JSON.parse(row.projectLinks) : undefined,
  }
}

export function rowToAiPractice(row) {
  if (!row) return null
  return { ...row, tools: JSON.parse(row.tools) }
}

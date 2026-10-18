import express from 'express'
import { rowToProject, rowToAiPractice } from './db.js'

/** 统一错误响应：{ code, message } */
function notFound(res, what) {
  res.status(404).json({ code: 'NOT_FOUND', message: `${what} 不存在` })
}

export function createApp(db) {
  const app = express()
  app.use(express.json())

  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', uptime: process.uptime() })
  })

  app.get('/api/projects', (req, res) => {
    const { category } = req.query
    const rows = category
      ? db.prepare('SELECT * FROM projects WHERE category = ?').all(category)
      : db.prepare('SELECT * FROM projects').all()
    res.json({ data: rows.map(rowToProject), total: rows.length })
  })

  app.get('/api/projects/:id', (req, res) => {
    const row = db.prepare('SELECT * FROM projects WHERE id = ?').get(Number(req.params.id))
    if (!row) return notFound(res, '项目')
    res.json({ data: rowToProject(row) })
  })

  app.get('/api/ai-practices', (req, res) => {
    const { category } = req.query
    const rows = category
      ? db.prepare('SELECT * FROM ai_practices WHERE category = ?').all(category)
      : db.prepare('SELECT * FROM ai_practices').all()
    res.json({ data: rows.map(rowToAiPractice), total: rows.length })
  })

  app.get('/api/ai-practices/:id', (req, res) => {
    const row = db.prepare('SELECT * FROM ai_practices WHERE id = ?').get(Number(req.params.id))
    if (!row) return notFound(res, 'AI 实践')
    res.json({ data: rowToAiPractice(row) })
  })

  // 统一错误处理中间件
  app.use((err, req, res, next) => {
    console.error('[api error]', err)
    res.status(500).json({ code: 'INTERNAL_ERROR', message: '服务器内部错误' })
  })

  return app
}

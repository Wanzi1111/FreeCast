import { describe, it, expect, beforeAll } from 'vitest'
import request from 'supertest'
import { createDb } from '../src/db.js'
import { createApp } from '../src/app.js'

let app

beforeAll(() => {
  const db = createDb(':memory:')
  db.prepare(
    `INSERT INTO projects (id, title, description, date, meta, category, showNotes)
     VALUES (1, '测试项目', '描述', '2026-01-01', 'meta', '项目', 'notes')`,
  ).run()
  db.prepare(
    `INSERT INTO projects (id, title, description, date, meta, category, showNotes)
     VALUES (2, '技术文章', '描述', '2026-01-02', 'meta', '技术', 'notes')`,
  ).run()
  db.prepare(
    `INSERT INTO ai_practices (id, title, description, date, meta, category, tools, scenario, notes)
     VALUES (1, 'AI 测试', '描述', '2026-01-01', 'meta', 'AI Coding', '["Claude Code"]', '场景', 'notes')`,
  ).run()
  app = createApp(db)
})

describe('GET /api/health', () => {
  it('返回 ok', async () => {
    const res = await request(app).get('/api/health')
    expect(res.status).toBe(200)
    expect(res.body.status).toBe('ok')
  })
})

describe('GET /api/projects', () => {
  it('返回全部项目', async () => {
    const res = await request(app).get('/api/projects')
    expect(res.status).toBe(200)
    expect(res.body.total).toBe(2)
    expect(res.body.data).toHaveLength(2)
  })

  it('支持 category 筛选', async () => {
    const res = await request(app).get('/api/projects?category=技术')
    expect(res.status).toBe(200)
    expect(res.body.data).toHaveLength(1)
    expect(res.body.data[0].title).toBe('技术文章')
  })
})

describe('GET /api/projects/:id', () => {
  it('返回单个项目', async () => {
    const res = await request(app).get('/api/projects/1')
    expect(res.status).toBe(200)
    expect(res.body.data.title).toBe('测试项目')
  })

  it('不存在返回 404 统一格式', async () => {
    const res = await request(app).get('/api/projects/999')
    expect(res.status).toBe(404)
    expect(res.body).toMatchObject({ code: 'NOT_FOUND' })
    expect(typeof res.body.message).toBe('string')
  })
})

describe('GET /api/ai-practices', () => {
  it('返回列表并解析 tools JSON', async () => {
    const res = await request(app).get('/api/ai-practices')
    expect(res.status).toBe(200)
    expect(res.body.data[0].tools).toEqual(['Claude Code'])
  })
})

describe('GET /api/ai-practices/:id', () => {
  it('不存在返回 404', async () => {
    const res = await request(app).get('/api/ai-practices/999')
    expect(res.status).toBe(404)
    expect(res.body.code).toBe('NOT_FOUND')
  })
})

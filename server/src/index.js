import { createDb } from './db.js'
import { createApp } from './app.js'

const PORT = process.env.PORT || 3001

const db = createDb()
const app = createApp(db)

app.listen(PORT, () => {
  console.log(`podcast-server listening on http://localhost:${PORT}`)
})

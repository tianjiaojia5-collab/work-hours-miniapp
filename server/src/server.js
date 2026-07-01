const http = require('http')
const { URL } = require('url')
const { projects, members, records } = require('./data')

const PORT = Number(process.env.PORT || 3000)
const ALLOW_ORIGIN = process.env.ALLOW_ORIGIN || '*'

function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': ALLOW_ORIGIN,
    'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type,Authorization'
  })
  res.end(JSON.stringify(data))
}

function sendNotFound(res) {
  sendJson(res, 404, {
    code: 404,
    message: '接口不存在'
  })
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = ''

    req.on('data', (chunk) => {
      body += chunk
    })

    req.on('end', () => {
      if (!body) {
        resolve({})
        return
      }

      try {
        resolve(JSON.parse(body))
      } catch (error) {
        reject(error)
      }
    })

    req.on('error', reject)
  })
}

function getProjectById(id) {
  return projects.find((project) => project.id === Number(id))
}

function listProjects(searchParams) {
  const status = searchParams.get('status') || ''
  const keyword = searchParams.get('keyword') || ''

  return projects.filter((project) => {
    const statusMatched = !status || project.tab === status
    const keywordMatched = !keyword || project.name.includes(keyword)
    return statusMatched && keywordMatched
  })
}

async function handlePostWorklog(req, res, projectId) {
  const project = getProjectById(projectId)

  if (!project) {
    sendJson(res, 404, {
      code: 404,
      message: '项目不存在'
    })
    return
  }

  try {
    const body = await readBody(req)
    const hours = Number(body.hours)

    if (!body.date || !hours || hours <= 0) {
      sendJson(res, 400, {
        code: 400,
        message: '请提供有效的申报日期和工时'
      })
      return
    }

    sendJson(res, 201, {
      code: 0,
      message: '工时申报成功',
      data: {
        id: Date.now(),
        projectId: project.id,
        date: body.date,
        hours,
        remark: body.remark || ''
      }
    })
  } catch (error) {
    sendJson(res, 400, {
      code: 400,
      message: '请求体不是有效 JSON'
    })
  }
}

async function handleRequest(req, res) {
  const url = new URL(req.url, `http://${req.headers.host}`)
  const pathname = url.pathname
  const projectMatch = pathname.match(/^\/api\/projects\/(\d+)(?:\/([^/]+))?$/)

  if (req.method === 'OPTIONS') {
    sendJson(res, 204, null)
    return
  }

  if (req.method === 'GET' && pathname === '/health') {
    sendJson(res, 200, {
      code: 0,
      message: 'ok'
    })
    return
  }

  if (req.method === 'GET' && pathname === '/api/projects') {
    sendJson(res, 200, {
      code: 0,
      data: listProjects(url.searchParams)
    })
    return
  }

  if (projectMatch && req.method === 'GET') {
    const [, projectId, resource] = projectMatch
    const project = getProjectById(projectId)

    if (!project) {
      sendJson(res, 404, {
        code: 404,
        message: '项目不存在'
      })
      return
    }

    if (!resource) {
      sendJson(res, 200, {
        code: 0,
        data: project
      })
      return
    }

    if (resource === 'members') {
      sendJson(res, 200, {
        code: 0,
        data: members[projectId] || []
      })
      return
    }

    if (resource === 'work-summary') {
      sendJson(res, 200, {
        code: 0,
        data: project.workSummary
      })
      return
    }

    if (resource === 'records') {
      const type = url.searchParams.get('type') === 'miss' ? 'miss' : 'report'
      sendJson(res, 200, {
        code: 0,
        data: records[projectId]?.[type] || []
      })
      return
    }
  }

  if (projectMatch && req.method === 'POST') {
    const [, projectId, resource] = projectMatch

    if (resource === 'worklogs') {
      await handlePostWorklog(req, res, projectId)
      return
    }
  }

  sendNotFound(res)
}

const server = http.createServer((req, res) => {
  handleRequest(req, res).catch((error) => {
    console.error(error)
    sendJson(res, 500, {
      code: 500,
      message: '服务器内部错误'
    })
  })
})

server.listen(PORT, () => {
  console.log(`Work hours API server is running at http://localhost:${PORT}`)
})

var express = require('express')
var app = express()

// Request monitoring
app.use(function (req, res, next) {
  var start = Date.now()

  res.on('finish', function () {
    var responseTime = Date.now() - start

    console.log(JSON.stringify({
      timestamp: new Date().toISOString(),
      method: req.method,
      path: req.originalUrl,
      statusCode: res.statusCode,
      responseTimeMs: responseTime
    }))
  })

  next()
})

app.get('/', function (req, res) {
  res.send('Hello World!')
})

// Test endpoint for 500 error monitoring
app.get('/error', function (req, res) {
  res.status(500).json({
    error: 'Test server error'
  })
})

app.listen(3000, '0.0.0.0', function () {
  console.log('Listening on port 3000...')
})

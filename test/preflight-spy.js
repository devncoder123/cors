'use strict'

var assert = require('assert')
var sinon = require('sinon')
var cors = require('..')

describe('preflight headers (spy)', function () {
  it('sets Access-Control-Max-Age to "600" exactly once', function () {
    var req = {
      method: 'OPTIONS',
      headers: {
        'origin': 'http://example.com',
        'access-control-request-headers': 'x-header-1, x-header-2'
      }
    }
    var headers = {}
    var res = {
      statusCode: 200,
      getHeader: function (name) {
        return headers[name.toLowerCase()]
      },
      setHeader: function (name, value) {
        headers[name.toLowerCase()] = value
      },
      end: function () {}
    }
    var setHeader = sinon.spy(res, 'setHeader')
    var next = sinon.spy()

    cors({ maxAge: 600 })(req, res, next)

    // the middleware also sets other headers (e.g. Content-Length), so
    // only the calls for the header under test are counted
    var maxAgeCalls = setHeader.getCalls().filter(function (call) {
      return call.args[0] === 'Access-Control-Max-Age'
    })

    assert.strictEqual(maxAgeCalls.length, 1)
    assert.strictEqual(maxAgeCalls[0].args[1], '600')
    assert.strictEqual(next.called, false)
  })
})

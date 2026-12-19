'use strict';

var assert = require('assert');
var sinon = require('sinon');
var cors = require('..');

describe('cors preflight headers (spy)', function () {
  it('sets Access-Control-Max-Age to "600" exactly once', function () {
    var req = { method: 'OPTIONS', headers: {} };
    var res = {
      statusCode: 200,
      setHeader: function () {},
      getHeader: function () {},
      end: function () {},
    };
    var setHeader = sinon.spy(res, 'setHeader');
    var next = sinon.spy();

    cors({ maxAge: 600 })(req, res, next);

    var maxAgeCalls = setHeader.getCalls().filter(function (call) {
      return call.args[0] === 'Access-Control-Max-Age';
    });
    assert.strictEqual(maxAgeCalls.length, 1);
    assert.strictEqual(maxAgeCalls[0].args[1], '600');
    assert.strictEqual(next.called, false);
  });
});

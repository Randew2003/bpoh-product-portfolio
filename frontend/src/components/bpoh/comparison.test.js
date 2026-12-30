import { test } from 'node:test';
import assert from 'node:assert/strict';
import { remapComparison } from './comparison.js';
test('comparison follows workspace IDs, not array positions', () => {
  const a={id:'a'}, b={id:'b'}, c={id:'c'};
  assert.deepEqual(remapComparison([['Feature',true,'MVP']],[a,b],[b,c,a]), [['Feature','MVP',false,true]]);
  assert.deepEqual(remapComparison([['Feature',true,'MVP']],[a,b],[b]), [['Feature','MVP']]);
  assert.deepEqual(remapComparison([['Feature',true]],[a,b],[b,a]), [['Feature',false,true]]);
});

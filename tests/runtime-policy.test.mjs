import test from 'node:test';
import assert from 'node:assert/strict';
import {isPublicDemo,canUseAi} from '../lib/runtime-policy.mjs';
test('public deployment never enables paid AI, even if a key is present',()=>{assert.equal(canUseAi({VERCEL:'1',OPENAI_API_KEY:'test-only'}),false);assert.equal(canUseAi({SIGNALDESK_PUBLIC_DEMO:'1',OPENAI_API_KEY:'test-only'}),false);});
test('private deployment requires an API key',()=>{assert.equal(canUseAi({}),false);assert.equal(canUseAi({OPENAI_API_KEY:'test-only'}),true);assert.equal(isPublicDemo({}),false);});

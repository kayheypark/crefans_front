// 2026-12-07 user decision: the '모두가 편안한 피드를 위해' notice snoozes for 1 hour, not 30 minutes.
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
test('guest post notice snoozes for one hour and says so',()=>{
 const src=fs.readFileSync('components/crefans/GuestPostNotice.tsx','utf8');
 assert.match(src,/const snoozeMinutes=60;/);assert.match(src,/snoozeMinutes\*60\*1000/);
 assert.ok(src.includes('>1시간 동안 보지 않기<'));assert.ok(!src.includes('분 동안 보지 않기'));
});

const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs');
test('daily-limit modal: guest signup button is the colored primary action, calendar link steps back',()=>{
 const tsx=fs.readFileSync('components/crefans/studio/AiPhotoDialog.tsx','utf8'),css=fs.readFileSync('components/crefans/studio/ai-photo.module.css','utf8');
 assert.match(tsx,/<ActionLink href=\{signupLink\} variant="primary">회원가입하면 하루 10장<\/ActionLink>/);
 assert.match(tsx,/className=\{`\$\{s\.refillCalendar\} \$\{noHearts\?s\.refillCalendarQuiet:''\}`\}/);
 assert.match(css,/\.refillCalendar\.refillCalendarQuiet\{background:var\(--cf-color-surface\)/);
});

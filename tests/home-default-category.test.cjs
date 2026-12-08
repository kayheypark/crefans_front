const test=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs");
test("home feed starts on the all category",()=>{
 const src=fs.readFileSync("features/service/useServiceModel.ts","utf8");
 assert.match(src,/const \[feedCategory,setFeedCategory\]=useState\(\x27전체\x27\);/);
});

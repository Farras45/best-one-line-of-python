import { mkdirSync, writeFileSync } from "node:fs";

// A complete regular-expression engine (. and *) in one line, plus a demo.
// MATCHER: recursive backtracking matcher — '' matches '', 'x*' matches zero
// or more of x, '.' matches any single character; full-match semantics.
const MATCHER = "m=lambda p,s:bool((p==''and s=='')or(p[1:2]=='*'and(m(p[2:],s)or(s and p[0]in(s[0],'.')and m(p,s[1:]))))or(p and s and p[0]in(s[0],'.')and m(p[1:],s[1:])))";
// DEMO: proves the engine — '*' spans, '.' is a wildcard, and it rejects
// too-short strings and partial matches. Prints: True True False False
const DEMO = "print(m('a.*c','abbbc'),m('a.c','axc'),m('a.c','ab'),m('ab','aab'))";
const ENTRY = MATCHER + ";" + DEMO;

if (ENTRY.length !== 223) {
  throw new Error(`entry length ${ENTRY.length} is not the expected 223`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");

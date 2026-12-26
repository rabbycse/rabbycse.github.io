import fs from "node:fs";
import assert from "node:assert/strict";
const read = f => JSON.parse(fs.readFileSync("content/"+f+".json","utf8"));
const projects=read("projects"), profile=read("profile"), education=read("education");
assert(projects.length>0,"No projects");
assert.equal(new Set(projects.map(p=>p.slug)).size,projects.length,"Duplicate project slugs");
function asset(path){if(path)assert(fs.existsSync("public"+path),"Missing asset: "+path)}
function link(url){if(url)assert(["https:","mailto:"].includes(new URL(url).protocol),"Unexpected protocol: "+url)}
for(const p of projects){assert(/^[a-z0-9-]+$/.test(p.slug),"Bad slug");assert(p.title&&p.summary&&p.role&&p.highlights.length&&p.stack.length,"Incomplete project: "+p.slug);asset(p.image);link(p.github)}
for(const p of read("gallery"))asset(p.image);
for(const p of read("certificates")){asset(p.image);link(p.url)}
for(const s of read("socials"))link(s.url);
for(const f of ["research","experience"]){const d=read(f);assert(typeof d.enabled==="boolean"&&Array.isArray(d.items));for(const i of d.items){assert(i.title&&i.detail);link(i.url)}}
asset(profile.portrait);asset(profile.aboutPhoto);asset(profile.resume);link(profile.video);
for(const s of education.semesters)assert(s.gpa>=0&&s.gpa<=4);
const avg=education.semesters.reduce((a,b)=>a+b.gpa,0)/education.semesters.length;
console.log("Validated "+projects.length+" projects, all local assets and links. Average SGPA: "+avg.toFixed(2));

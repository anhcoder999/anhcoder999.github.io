import{writeFile}from'node:fs/promises';
const user='anhcoder999';
const res=await fetch(`https://api.github.com/users/${user}/repos?per_page=100&sort=pushed&direction=desc`,{headers:{Authorization:`Bearer ${process.env.GH_TOKEN}`,Accept:'application/vnd.github+json','User-Agent':'sync-repos'}});
if(!res.ok)throw new Error(`GitHub API ${res.status}`);
const repos=(await res.json()).filter(r=>!r.fork&&!r.archived).map(r=>({name:r.name,url:r.html_url}));
await writeFile('repos.json',JSON.stringify({user,count:repos.length,updated:new Date().toISOString(),repos}));
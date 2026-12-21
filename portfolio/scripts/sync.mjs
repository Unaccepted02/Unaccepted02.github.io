import { writeFile, rename } from 'node:fs/promises'
import { Buffer } from 'node:buffer'

const owner = 'Unaccepted02'
const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'astro-portfolio' }
if (process.env.GITHUB_TOKEN) headers.Authorization = 'Bearer ' + process.env.GITHUB_TOKEN

async function api(path, optional = false) {
  const response = await fetch('https://api.github.com' + path, { headers, signal: AbortSignal.timeout(20000) })
  if (optional && response.status === 404) return null
  if (!response.ok) throw new Error('GitHub API ' + response.status + ' · ' + path)
  return response.json()
}

const profile = await api('/users/' + owner)
const repositories = []
for (let page = 1; ; page++) {
  const batch = await api('/users/' + owner + '/repos?per_page=100&page=' + page)
  repositories.push(...batch)
  if (batch.length < 100) break
}
const selected = repositories
  .filter(repo => !repo.fork && !repo.archived && !repo.private)
  .filter(repo => ![owner.toLowerCase(), owner.toLowerCase() + '.github.io'].includes(repo.name.toLowerCase()))
  .sort((a, b) => b.stargazers_count - a.stargazers_count || b.pushed_at.localeCompare(a.pushed_at))
  .slice(0, 3)
const projects = await Promise.all(selected.map(async repo => {
  const readme = await api('/repos/' + repo.full_name + '/readme', true)
  return {
    name: repo.name, description: repo.description, language: repo.language,
    topics: repo.topics, url: repo.html_url, homepage: repo.homepage,
    branch: repo.default_branch, readmePath: readme?.path || 'README.md',
    readme: readme?.encoding === 'base64' ? Buffer.from(readme.content, 'base64').toString('utf8') : '',
  }
}))
const { name, bio, avatar_url, blog, email } = profile
const target = new URL('../src/github.json', import.meta.url)
const temporary = new URL('../src/github.json.tmp', import.meta.url)
await writeFile(temporary, JSON.stringify({ profile: { name, bio, avatar_url, blog, email }, projects }, null, 2) + '\n')
await rename(temporary, target)
console.log('已同步 ' + projects.length + ' 个项目')

import assert from 'node:assert/strict'
import { readFileSync, statSync } from 'node:fs'
import test from 'node:test'

const file = path => new URL(path, import.meta.url)
const text = path => readFileSync(file(path), 'utf8')
const manifest = JSON.parse(text('orca-plugin.json'))
const theme = kind => JSON.parse(text(manifest.contributes[kind][0].path))

test('清单只注册三类主题，所有展示素材与说明链接可用', () => {
  assert.equal(manifest.manifestVersion, 2)
  assert.equal(manifest.execution, 'data')
  assert.ok(!manifest.main && !manifest.capabilities)
  assert.deepEqual(Object.keys(manifest.contributes).sort(), ['iconThemes', 'terminalThemes', 'themes'])
  const shots = manifest.screenshots.map(item => item.path)
  assert.deepEqual(shots, ['assets/workspace.webp', 'assets/icons-preview.webp'])
  const readme = text('README.md')
  const links = [...readme.matchAll(/\]\(([^)]+)\)/g)].map(match => match[1])
  for (const shot of shots) assert.ok(links.includes(shot), shot)
  for (const path of [manifest.icon, manifest.cover.path, ...shots, ...links]) {
    const stat = statSync(file(path))
    assert.ok(stat.isFile() && stat.size > 0, path)
  }
  assert.ok(statSync(file(manifest.icon)).size <= 256 * 1024)
})

test('图标映射指向独立 SVG，文件夹开合成对', () => {
  const { icons, fileNames, fileExtensions, folderNames, folderNamesExpanded } = theme('iconThemes')
  assert.deepEqual(Object.keys(icons).sort(), ['file', 'folder', 'folder-open'])
  assert.deepEqual(Object.keys(folderNames).sort(), Object.keys(folderNamesExpanded).sort())
  assert.ok(new Set(Object.values(folderNames)).size >= 27)
  for (const [name, path] of Object.entries(folderNames)) {
    assert.equal(folderNamesExpanded[name], path.replace(/\.svg$/, '-open.svg'), name)
  }
  for (const key of ['agents.md', 'claude.md', 'gemini.md', 'skill.md', 'readme.md', 'orca-plugin.json', 'package.json']) {
    assert.ok(fileNames[key], key)
  }
  const paths = [icons, fileNames, fileExtensions, folderNames, folderNamesExpanded].flatMap(Object.values)
  assert.ok(paths.length <= 512)
  const unique = new Set(paths)
  const sources = new Set()
  for (const path of unique) {
    assert.match(path, /^icons\/[a-z0-9-]+\.svg$/)
    const svg = text(path)
    assert.match(svg, /<svg\b/)
    assert.doesNotMatch(svg, /<script|\bhref\s*=|url\((?!#)/i)
    sources.add(svg)
  }
  assert.ok(unique.size >= 132)
  assert.equal(sources.size, unique.size)
})

test('暗色工作区有语法色、聊天和侧栏配色，壁纸文件齐全', () => {
  const { schemaVersion, base, tokens, tokenColors, background } = theme('themes')
  assert.equal(schemaVersion, 1)
  assert.equal(base, 'dark')
  assert.ok(Object.keys(tokens).length >= 78 && tokenColors.length >= 13)
  for (const key of ['worktree-sidebar', 'worktree-sidebar-active-border', 'card', 'input', 'border',
    'primary', 'chat-user-message', 'chat-bold-foreground', 'chat-inline-code', 'chat-code-block', 'tab-bar']) {
    assert.match(tokens['--' + key], /^#[0-9a-f]{6}$/i, key)
  }
  assert.deepEqual(background, {
    path: 'assets/lanterns.webp', videoPath: 'assets/lanterns.mp4', opacity: 1, size: 'cover', position: 'center'
  })
  for (const path of [background.path, background.videoPath]) assert.ok(statSync(file(path)).size > 0)
})

test('终端包含完整的 16 个 ANSI 色、前景背景、光标与选区', () => {
  const { schemaVersion, mode, terminal } = theme('terminalThemes')
  assert.equal(schemaVersion, 1)
  assert.equal(mode, 'dark')
  const colors = ['black', 'red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white']
  const bright = colors.map(s => 'bright' + s[0].toUpperCase() + s.slice(1))
  for (const key of [...colors, ...bright, 'foreground', 'background', 'cursor', 'cursorAccent',
    'selectionBackground', 'selectionForeground']) {
    assert.match(terminal[key], /^#[0-9a-f]{6}$/i, key)
  }
})

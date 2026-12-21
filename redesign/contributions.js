const section = document.querySelector('#contributions')
const list = section.querySelector('#repositories')
const toggle = section.querySelector('button')
const limit = 5

function element(tag, text) {
  const node = document.createElement(tag)
  if (text) node.textContent = text
  return node
}

function repository({ name, avatar, count, pulls }, index) {
  const url = 'https://github.com/' + name
  const row = element('details')
  row.hidden = index >= limit
  const summary = element('summary')
  const icon = element('img')
  icon.src = avatar
  icon.alt = ''
  icon.referrerPolicy = 'no-referrer'
  icon.onerror = () => icon.hidden = true
  const [owner, project] = name.split('/')
  const title = element('span', project)
  title.append(element('small', owner))
  summary.append(icon, title, element('small', count + (count === 1 ? ' merged PR' : ' merged PRs')))
  row.append(summary)
  for (const pull of pulls) {
    const link = element('a', pull.title)
    link.href = url + '/pull/' + pull.number
    link.prepend(element('small', '#' + pull.number))
    row.append(link)
  }
  const more = count > pulls.length
  const link = element('a', more ? 'All ' + count + ' merged PRs ↗' : 'View repository ↗')
  link.href = more ? url + '/pulls?q=is%3Apr+is%3Amerged+author%3Ah4rz' : url
  row.append(link)
  return row
}

async function loadContributions() {
  const response = await fetch('contributions.json')
  if (!response.ok) return
  const repos = await response.json()
  if (!repos.length) return
  const rows = repos.map(repository)
  list.append(...rows)
  section.querySelector('.fallback').hidden = true
  toggle.hidden = rows.length <= limit
  toggle.onclick = () => {
    const expanded = toggle.getAttribute('aria-expanded') === 'true'
    for (const row of rows.slice(limit)) row.hidden = expanded
    toggle.setAttribute('aria-expanded', String(!expanded))
    toggle.textContent = expanded ? 'View all repositories' : 'Show fewer repositories'
  }
}

// Keep the GitHub link available if the snapshot cannot load.
loadContributions().catch(() => {})

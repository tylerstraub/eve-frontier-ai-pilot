const get = id => document.getElementById(id)
const docs = 'https://github.com/tylerstraub/eve-frontier-ghost-protocol/blob/main/docs/'
for (const a of document.querySelectorAll('[data-doc]')) a.href = docs + a.dataset.doc + '.md'

const choices = [...document.querySelectorAll('[data-choice]')]
function showChoice(id) {
  for (const button of choices) {
    const selected = id === button.dataset.choice
    button.setAttribute('aria-pressed', String(selected))
    get(button.dataset.choice).hidden = !selected
  }
}
for (const button of choices) button.onclick = () => {
  showChoice(button.dataset.choice)
  if (matchMedia('(max-width:760px)').matches) get('setup').scrollIntoView({block:'nearest'})
}
function reveal() {
  const id = location.hash.slice(1)
  if (choices.some(b => b.dataset.choice === id)) {
    showChoice(id)
    get('models').scrollIntoView()
  }
  if (id === 'mining-project') {
    get('project').selectedIndex = 3
    refreshBrief()
  }
  if (id === 'connect') get('connect').open = true
}
addEventListener('hashchange', reveal)

function updateCargo() {
  const used = Number(get('load').value)
  const stale = get('stale').checked
  get('count').textContent = used + ' / 50'
  get('verdict').textContent = stale ? 'Unknown' : (used >= 45 ? 'Alert' : 'OK') + ' · ' + used * 2 + '%'
  get('reason').textContent = stale ? 'Get a fresh reading before deciding.' :
    used + ' out of 50 ' + (used >= 45 ? 'reaches' : 'is below') + ' the alert threshold.'
}
get('load').oninput = get('stale').onchange = updateCargo
updateCargo()

const briefs = [
  ['Build a local cargo alert with Python 3 and the standard library. Use fictional cargo_used, cargo_capacity and age in seconds. Alert at 90% or higher. Treat missing, invalid or older-than-15-second data as unknown. Show tests for 44/50, 45/50, no capacity and stale data. Keep thresholds in code. Optionally let Gemma explain the labels through an already running local-only Ollama service, only with my approval. Use a fixed loopback address and installed tag. Never send live data. Keep this working without a model.', 'local-pilot'],
  ['Build an offline task monitor. Simulate MCP pilot_task, pilot_task_status and pilot_task_stop with fictional data. Track the task ID and next_since cursor in one server session. Test duplicate events, a failed step inside done, a late step after stopping, and missing final state. Display uncertainty and require a fresh independent observation. Never replay a command. Explain the difference from the pilot-task CLI JSON lines. Exclude live calls.', 'pilot-tasks'],
  ['Build a local fuel and heat dashboard with fictional snapshots. Use fuel_minutes_left, internal and overheat_at. Show fuel under 10 minutes and temperature at or above its limit as separate warnings. Only compare matching units. Treat missing, stale or mixed-ship samples as unknown. Test a ship change and a missing fuel estimate. Suggest an optional explanation from a local model using labels only. No command access.', 'swarm'],
  ['Build a Python 3 mining checker with fictional data only. Start with an empty hold, one laser and a rock 3,000 m away. Use 1,000 m as the simulated range. Track in range, beam hitting and ore gained separately. Compare fresh readings for the same ship, hold and ore type. Show unknown when evidence is stale or missing. Test approach without firing, a start request with no hits, a beam hit with five new units, a ship change and a task marked done with no ore. Show why cargo alone cannot prove the source. No game connection or model required.', 'mining-lab']
]
function refreshBrief() {
  const [project, page] = briefs[get('project').selectedIndex]
  get('briefText').textContent = [
    '# EVE Frontier AI pilot experiment',
    project,
    'Start offline. Show the smallest working example, run the tests, explain the results and stop. Do not start the game, install models, pair, change settings, contact a model provider or send game commands without separate approval. Keep private output and credentials out of prompts.',
    'The +634 Windows companion uses ghostprotocol.exe. Cockpit provider selection did not redirect the built-in task runner in tests. Observe scope can include actions. For future read-only designs, enforce an explicit allowlist of permitted reads. Never trust model text as a command or done as proof of success.',
    'Reference for this project (check the installed version separately)\n' + docs + page + '.md'
  ].join('\n\n')
  get('download').href = 'data:text/markdown;charset=utf-8,' + encodeURIComponent(get('briefText').textContent + '\n')
  get('download').download = page + '.md'
}
get('project').onchange = refreshBrief
refreshBrief()
reveal()

let timer
function copyButton(button, target) {
  button.onclick = async () => {
    let message
    try {
      await navigator.clipboard.writeText(target.textContent)
      message = button.id === 'copyBrief' ? 'Agent brief copied' : 'Copied to clipboard'
    } catch {
      const range = document.createRange()
      range.selectNodeContents(target)
      const selection = window.getSelection()
      selection.removeAllRanges()
      selection.addRange(range)
      message = 'Text selected. Use your device’s Copy command.'
    }
    get('notice').textContent = message
    clearTimeout(timer)
    timer = setTimeout(() => { get('notice').textContent = '' }, 2800)
  }
}
copyButton(get('copyBrief'), get('briefText'))
for (const code of document.querySelectorAll('pre code')) {
  const button = document.createElement('button')
  button.className = 'copy'
  button.innerHTML = '<svg aria-hidden="true"><use href="#copy"/></svg>Copy'
  code.parentElement.append(button)
  copyButton(button, code)
}

const replay = [
  [get('phase').textContent, get('event').textContent],
  ['Chista chooses a tool', 'The pilot calls read_hold, the only command offered for this job. The fictional hold contains 45 out of 50 units. The service supplies a tag along with the reading.'],
  ['The pilot reads again', 'The same read succeeds twice in total. The tag is now in the model’s context. Code can already tell that 45 ÷ 50 reaches 90%.'],
  ['Done, with two facts missing', 'The task ends with zero refusals. The summary leaves out both the tag and ALERT. Always check the requested facts independently, even when every step succeeds.']
]
let step = 0
function renderStep(index) {
  step = index
  get('phase').textContent = replay[step][0]
  get('event').textContent = replay[step][1]
  get('progress').textContent = (step + 1) + ' / ' + replay.length
  get('prev').disabled = step === 0
  get('next').textContent = step === replay.length - 1 ? 'Replay ↻' : 'Next step →'
}
get('next').onclick = () => renderStep((step + 1) % replay.length)
get('prev').onclick = () => renderStep(Math.max(0, step - 1))

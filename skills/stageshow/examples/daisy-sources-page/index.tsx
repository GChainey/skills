import { Check, ChevronRight, ArrowUp, Paperclip, PanelRight, X } from 'lucide-react'
import { ThinkingOrb, type OrbState } from 'thinking-orbs'
import { Bar, Collapse, Stage, Text, Window, type Act } from '../../kit'
import './page.css'

// Daisy Assess, chat on the case page: the Properties panel docked as a full
// height right column (src/components/case/case-shell.tsx and
// case-properties-sheet.tsx) with its Chat tab open. A planner asks a
// suggested question; Daisy's orb works through the real captions; the answer
// lands, then its sources, each led by the excerpt it drew on. View opens
// the one document dialog (Paper G1) over the page: no dialog on a dialog.
//
// Real strings: the breadcrumb, the case title, the stepper labels, the panel
// (Properties, its tabs), the chat (question, answer, excerpts and citations),
// and the document dialog. The page's body is filler.

const Q = 'Is the rear setback variation acceptable?'
const A =
  "Probably. The secondary dwelling sits 2.5 m from the rear boundary against the DCP's 3 m control, a 0.5 m shortfall."

// Daisy's working state, as the product (src/components/ui/agent-orb.tsx):
// 0 searching, 900ms checking, 1800ms writing; the answer at 2200ms
type AgentStatus = 'searching' | 'checking' | 'writing'
const STATUS_TO_ORB: Record<AgentStatus, OrbState> = { searching: 'searching', checking: 'solving', writing: 'composing' }
const STATUS_CAPTION: Record<AgentStatus, string> = {
  searching: 'Searching the case documents…',
  checking: 'Checking the planning controls…',
  writing: 'Writing the answer…',
}

const SOURCES = [
  {
    excerpt: 'The secondary dwelling is set back 2.5 m from the rear boundary, 0.5 m short of the 3 m control in Part B3 of the Cumberland DCP 2021.',
    cite: 'Statement of Environmental Effects · p. 4',
    target: 'view-see',
  },
  {
    excerpt: 'Rear boundary 2,500 mm to the secondary dwelling wall; existing planting along the rear fence.',
    cite: 'Site Survey Plan · p. 1',
    target: undefined,
  },
]

// The passage, broken where the page's measure breaks it, so the highlight
// sweeps a line at a time
const PASSAGE_LINES = [
  'The secondary dwelling is set back 2.5 m from the rear boundary, 0.5 m short',
  'of the 3 m control in Part B3 of the Cumberland DCP 2021.',
]

// Page thumbnails, as the G1 frame draws them: [width, kind] per line
type TL = [number, 'h' | 'l' | 'fig' | 'mark']
const THUMBS: TL[][] = [
  [[26, 'h'], [18, 'l'], [22, 'l']],
  [[18, 'h'], [32, 'l'], [30, 'l'], [32, 'l'], [14, 'h'], [32, 'l'], [24, 'l']],
  [[20, 'h'], [32, 'l'], [30, 'l'], [32, 'fig'], [28, 'l'], [32, 'l']],
  [[16, 'h'], [32, 'l'], [26, 'l'], [32, 'l'], [32, 'mark'], [32, 'l'], [24, 'l']],
  [[14, 'h'], [32, 'l'], [22, 'l']],
]

const STEPS: Array<{ label: string; state: 'done' | 'active' | 'todo' | 'locked' }> = [
  { label: 'Clearance', state: 'done' },
  { label: 'External', state: 'done' },
  { label: 'Assessment', state: 'active' },
  { label: 'Conditions', state: 'todo' },
  { label: 'Review', state: 'locked' },
]

type S = {
  asked: boolean
  phase: 'idle' | 'thinking' | 'answer'
  status: AgentStatus
  doc: boolean
  found: boolean
}

const initial: S = { asked: false, phase: 'idle', status: 'searching', doc: false, found: false }
const poster: S = { asked: true, phase: 'answer', status: 'writing', doc: true, found: true }

const REST = { x: 684, y: 420 }

async function script(a: Act<S>) {
  await a.wait(900)
  a.mark('ask')
  await a.move({ at: 'q1', x: 0.82, y: 0.55 })
  await a.wait(200)
  await a.click()
  // As the product: the question and Daisy's orb arrive together
  a.mark('thinking')
  await a.set({ asked: true, phase: 'thinking', status: 'searching' })
  a.move('rest')
  await a.wait(900)
  await a.set({ status: 'checking' })
  await a.wait(900)
  await a.set({ status: 'writing' })
  await a.wait(400)
  // DEMO_THINKING_MS: the answer lands whole, its sources 500ms behind
  a.mark('answer')
  await a.set({ phase: 'answer' })
  await a.wait(1000)
  a.mark('sources')
  // Time to read the excerpt: the evidence is on the card
  await a.wait(1600)
  a.mark('view')
  await a.move({ at: 'view-see', x: 0.7, y: 0.6 })
  await a.wait(200)
  await a.click()
  // One dialog, over the page
  await a.set({ doc: true })
  await a.move('rest-doc')
  await a.wait(250)
  a.mark('found')
  await a.set({ found: true })
  await a.wait(2600)
  a.mark('close')
  await a.move({ at: 'close-doc', x: 0.5, y: 0.5 })
  await a.wait(150)
  await a.click()
  await a.set({ doc: false })
  await a.move('rest')
  await a.wait(1600)
}

export default function DaisySourcesPage() {
  return (
    <Stage width={1120} height={820} initial={initial} poster={poster} script={script} play="once" cursor={{ at: REST }} className="dsp">
      {(s) => (
        <>
          <Window url="daisy.cumberland.nsw.gov.au/daisy-assess" urlShape="pill" className="ds-app">
            <div className="sp-shell">
              {/* App nav: filler */}
              <div className="sp-nav">
                <Bar w={20} h={20} r={10} tone={3} />
                <Bar w={16} h={16} r={4} tone={2} />
                <Bar w={16} h={16} r={4} tone={2} />
                <Bar w={16} h={16} r={4} tone={2} />
              </div>

              {/* The case page */}
              <div className="sp-page">
                <div className="sp-topbar">
                  <span className="sp-crumb">Caseload</span>
                  <ChevronRight className="sp-crumb-sep" size={14} />
                  <span className="sp-crumb sp-crumb--here">7 Station Street, Guildford</span>
                  {/* The panel toggle, pressed while Properties is open */}
                  <span className="sp-toggle" data-on>
                    <PanelRight size={16} strokeWidth={2} />
                  </span>
                </div>
                <div className="sp-body">
                  <div className="sp-head">
                    <span className="sp-title">7 Station Street, Guildford NSW 2161</span>
                    <div className="sp-meta">
                      <Bar w={68} h={6} tone={3} />
                      <Bar w={110} h={6} tone={2} />
                      <Bar w={72} h={6} tone={2} />
                    </div>
                  </div>
                  <div className="sp-tabs">
                    <span className="sp-tab" data-on>Status</span>
                    <span className="sp-tab">All documents</span>
                    <span className="sp-tab">RFI</span>
                  </div>
                  <div className="sp-stepper">
                    {STEPS.map((step, i) => (
                      <div key={step.label} className="sp-pill" data-state={step.state}>
                        <span className="sp-ring">{step.state === 'done' ? <Check size={10} strokeWidth={3} /> : i + 1}</span>
                        <span className="sp-pill-label">{step.label}</span>
                      </div>
                    ))}
                  </div>
                  <div className="sp-card">
                    <div className="sp-card-head">
                      <div className="sp-card-title">
                        <Bar w={92} h={8} tone={4} />
                        <Bar w={220} h={6} tone={2} />
                      </div>
                      <Bar w={44} h={28} r={8} tone={1} />
                    </div>
                    {[150, 176, 120, 168, 140, 160].map((w, i) => (
                      <div key={i} className="sp-row">
                        <Bar w={w} h={7} tone={3} />
                        <Bar w={72} h={16} r={8} tone={1} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Properties, docked full height: its title row is the top
                  bar's height so the line runs on across the page */}
              <aside className="sp-panel" aria-label="Properties">
                <div className="sp-panel-title">
                  <span>Properties</span>
                  <X className="ds-icon" size={16} strokeWidth={2} />
                </div>
                <div className="sp-panel-tabs">
                  <div className="ds-tabs">
                    <span className="ds-tab">Summary</span>
                    <span className="ds-tab">Activity</span>
                    <span className="ds-tab" data-on>Chat</span>
                    <span className="ds-tab">Documents</span>
                  </div>
                </div>

                <div className="ds-thread">
                  <Collapse open={!s.asked}>
                    <div className="ds-empty">
                      <span className="ds-empty-title">Ask about this case</span>
                      <div className="ds-suggestions">
                        <div className="ds-suggestion" data-target="q1" data-cursor="pointer">
                          <span>{Q}</span>
                          <ChevronRight className="ds-chev" size={16} />
                        </div>
                        <div className="ds-suggestion">
                          <Text filler>Which controls does this need to meet?</Text>
                          <ChevronRight className="ds-chev" size={16} />
                        </div>
                        <div className="ds-suggestion">
                          <Text filler>What conditions should I add?</Text>
                          <ChevronRight className="ds-chev" size={16} />
                        </div>
                      </div>
                    </div>
                  </Collapse>

                  {/* The question and Daisy's orb arrive together */}
                  <Collapse open={s.asked} reveal="drop" from="below">
                    <div className="ds-q ds-turn">
                      <span>{Q}</span>
                    </div>
                    {s.phase === 'thinking' && (
                      <div className="ds-turn" data-snap>
                        <span className="ds-orb" role="status" aria-label={STATUS_CAPTION[s.status]}>
                          <ThinkingOrb state={STATUS_TO_ORB[s.status]} size={20} theme="auto" aria-hidden className="ds-orb-canvas" />
                          <span className="ds-orb-caption" data-snap>{STATUS_CAPTION[s.status]}</span>
                        </span>
                      </div>
                    )}
                  </Collapse>

                  {/* The answer whole; its sources 500ms behind, each with the
                      excerpt it drew on */}
                  {s.phase === 'answer' && (
                    <div className="ds-turn ds-answer">
                      <p className="ds-stream">{A}</p>
                      <div className="ds-sources">
                        <div className="ds-shell">
                          {/* Excerpt first (Paper H, option E): the quote leads,
                              the document becomes its citation */}
                          {SOURCES.map((src) => (
                            <div key={src.cite} className="sp-source">
                              <span className="sp-excerpt">“{src.excerpt}”</span>
                              <div className="sp-cite-row">
                                <span className="sp-cite">{src.cite}</span>
                                <span className="ds-view sp-view" data-target={src.target} data-cursor={src.target ? 'pointer' : undefined}>
                                  View
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                <div className="ds-composer">
                  {/* The product swaps its placeholder the moment a chat starts */}
                  <span className="ds-placeholder" data-snap>{s.asked ? 'Ask a follow-up' : 'Ask a question'}</span>
                  <div className="ds-composer-row">
                    <Paperclip className="ds-icon" size={16} />
                    <span className="ds-send">
                      <ArrowUp size={14} strokeWidth={2.25} />
                    </span>
                  </div>
                </div>
              </aside>

              {/* View: the one document dialog, over the page (Paper G1) */}
              <div className="dd-scrim" data-show={s.doc || undefined} />
              <div className="dd-doc" role="dialog" aria-label="Statement of Environmental Effects" data-show={s.doc || undefined}>
                <div className="dd-head">
                  <div className="dd-title">
                    <span className="dd-name">Statement of Environmental Effects</span>
                    <span className="dd-sub">Page 4 of 5</span>
                  </div>
                  <span className="dd-chip">
                    <span className="dd-chip-mark" />
                    Cited passage · page 4
                  </span>
                  <span className="dd-seg">
                    <span className="dd-seg-item" data-on>Fit page</span>
                    <span className="dd-seg-item">Fit width</span>
                  </span>
                  <span className="dd-btn">New tab</span>
                  <span className="dd-close" data-target="close-doc" data-cursor="pointer">
                    <X size={16} strokeWidth={2} />
                  </span>
                </div>
                <div className="dd-body">
                  <div className="dd-rail">
                    {THUMBS.map((lines, i) => (
                      <div key={i} className="dd-thumb-wrap" data-on={i === 3 || undefined}>
                        <div className="dd-thumb">
                          {lines.map(([w, kind], j) => (
                            <span key={j} className={`dd-tl dd-tl--${kind}`} style={{ width: Math.round(w * 1.3) }} />
                          ))}
                        </div>
                        <span className="dd-thumb-n">{i + 1}</span>
                      </div>
                    ))}
                  </div>
                  <div className="dd-stage">
                    <div className="dd-page">
                      <span className="dd-runhead">Statement of Environmental Effects · 45 Pitt Street, Merrylands NSW 2160 · DA2025/0579</span>
                      <span className="dd-h1">5 Assessment</span>
                      <span className="dd-h2">5.1 Height and floor space</span>
                      <span className="dd-p">At 4.8 m the dwelling is well under the 9 m height standard, and the floor space ratio of 0.47:1 is under the 0.5:1 standard.</span>
                      <span className="dd-h2">5.2 Front and side setbacks</span>
                      <span className="dd-p">The front setback of the existing dwelling is unchanged at 6.5 m. The secondary dwelling sits 1.2 m from the eastern boundary and 1.5 m from the western boundary, above the 0.9 m control.</span>
                      <span className="dd-h2">5.3 Rear setback</span>
                      <span className="dd-passage">
                        {PASSAGE_LINES.map((line, i) => (
                          <span key={i} className="dd-line" data-on={s.found || undefined} style={{ transitionDelay: s.found ? `${i * 220}ms` : '0ms' }}>
                            {line}
                          </span>
                        ))}
                      </span>
                      <span className="dd-p">The variation is reasonable because the dwelling is single storey, its rear wall has no windows, and the existing boundary planting screens it from the neighbour's private open space. Shadow diagrams show the neighbour keeps more than three hours of sun to half its private open space on 21 June.</span>
                      <span className="dd-spacer" />
                      <span className="dd-foot">
                        <span>Planning Solutions · December 2025</span>
                        <span>Page 4</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Window>

          <span data-target="rest" className="ds-rest" style={{ left: REST.x, top: REST.y }} />
          <span data-target="rest-doc" className="ds-rest ds-rest--doc" />
        </>
      )}
    </Stage>
  )
}

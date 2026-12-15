import { ArrowUp, ArrowUpRight, ChevronRight, Paperclip, X } from 'lucide-react'
import { ThinkingOrb, type OrbState } from 'thinking-orbs'
import { Bar, Collapse, Stage, States, Text, Window, type Act } from '../../kit'
import './daisy.css'

// Daisy Assess: a planner asks the assessment's AI assistant a question, the
// answer streams in with its sources grouped in one grey shell, and View opens
// the source in a new tab at the page, the passage highlighted. The assessment
// form behind stays exactly as it was: that is the point.
//
// Beats: click a suggested question; it sends, Thinking, the answer streams;
// the sources arrive last; View on the first source; the document's tab comes
// forward and the passage highlights. Plays once; the payoff holds.
//
// Real strings: AI assistant and its tabs, the question, the answer, the two
// sources, the document's title and status, its heading and the passage.
// The form is filler: it only has to read as "the form is still there".

const Q = 'Is the rear setback variation acceptable?'
const A =
  "Probably. The secondary dwelling sits 2.5 m from the rear boundary against the DCP's 3 m control, a 0.5 m shortfall."

// Daisy's working state, copied from the product (src/components/ui/agent-orb.tsx):
// the thinking-orbs canvas at its 20px preset beside a muted caption that steps
// on a timer (0 searching, 900ms checking, 1800ms writing) until the answer
// lands at DEMO_THINKING_MS (2200ms, src/data/demo-chat-answers.ts).
type AgentStatus = 'searching' | 'checking' | 'writing'
const STATUS_TO_ORB: Record<AgentStatus, OrbState> = { searching: 'searching', checking: 'solving', writing: 'composing' }
const STATUS_CAPTION: Record<AgentStatus, string> = {
  searching: 'Searching the case documents…',
  checking: 'Checking the planning controls…',
  writing: 'Writing the answer…',
}
const PASSAGE =
  'The secondary dwelling is set back 2.5 m from the rear boundary, 0.5 m short of the 3 m control in Part B3 of the Cumberland DCP 2021.'

type S = {
  asked: boolean
  phase: 'idle' | 'thinking' | 'answer'
  status: AgentStatus
  doc: boolean
  found: boolean
}

const initial: S = { asked: false, phase: 'idle', status: 'searching', doc: false, found: false }
const poster: S = { asked: true, phase: 'answer', status: 'writing', doc: true, found: true }

const REST = { x: 392, y: 176 }

async function script(a: Act<S>) {
  await a.wait(900)
  a.mark('ask')
  await a.move({ at: 'q1', x: 0.82, y: 0.55 })
  await a.wait(200)
  await a.click()
  // As the product: the question and Daisy's orb arrive together
  a.mark('thinking')
  await a.set({ asked: true, phase: 'thinking', status: 'searching' })
  // Clear of the thread while it grows
  a.move('rest')
  await a.wait(900)
  await a.set({ status: 'checking' })
  await a.wait(900)
  await a.set({ status: 'writing' })
  await a.wait(400)
  // DEMO_THINKING_MS: the answer lands whole (fade, 8px rise, 500ms ease),
  // its sources 500ms behind it
  a.mark('answer')
  await a.set({ phase: 'answer' })
  await a.wait(1000)
  a.mark('sources')
  await a.wait(1100)
  a.mark('view')
  await a.move({ at: 'view-see', x: 0.78, y: 0.6 })
  await a.wait(200)
  await a.click()
  await a.set({ doc: true })
  await a.move('rest-doc')
  await a.wait(500)
  a.mark('found')
  await a.set({ found: true })
  await a.wait(2600)
}

export default function DaisySources() {
  return (
    <Stage
      width={800}
      height={680}
      initial={initial}
      poster={poster}
      script={script}
      play="once"
      cursor={{ at: REST }}
      className="ds"
    >
      {(s) => {
        // The AI assistant column: the subject
        const ai = (
          <div className="ds-ai">
            <div className="ds-ai-head">
              <div className="ds-ai-title">
                <span>AI assistant</span>
                <X className="ds-icon" size={16} strokeWidth={2} />
              </div>
              <div className="ds-tabs">
                <span className="ds-tab" data-on>Chat</span>
                <span className="ds-tab">Suggestions</span>
                <span className="ds-tab">Details</span>
                <span className="ds-tab">Documents</span>
              </div>
            </div>

            <div className="ds-thread">
              {/* Empty state: closes as the question sends */}
              <Collapse open={!s.asked}>
                <div className="ds-empty">
                  <span className="ds-empty-title">Ask about this assessment</span>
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

              {/* The question and Daisy's orb arrive together, as one block, while
                  the empty state closes */}
              <Collapse open={s.asked} reveal="drop" from="below">
                <div className="ds-q ds-turn">
                  <span>{Q}</span>
                </div>
                {/* AgentOrb: in the product it is appended to the thread and
                    removed when the answer lands, both in one frame */}
                {s.phase === 'thinking' && (
                  <div className="ds-turn" data-snap>
                    <span className="ds-orb" role="status" aria-label={STATUS_CAPTION[s.status]}>
                      <ThinkingOrb state={STATUS_TO_ORB[s.status]} size={20} theme="auto" aria-hidden className="ds-orb-canvas" />
                      <span className="ds-orb-caption" data-snap>{STATUS_CAPTION[s.status]}</span>
                    </span>
                  </div>
                )}
              </Collapse>
              {/* The answer arrives whole, as the product's animate-in fade-in
                  slide-in-from-bottom-2 duration-500; its sources the same,
                  delay-500 fill-mode-backwards */}
              {s.phase === 'answer' && (
                <div className="ds-turn ds-answer">
                  <p className="ds-stream">{A}</p>
                  {/* One grey shell, two white cards, no title */}
                  <div className="ds-sources">
                    <div className="ds-shell">
                      <div className="ds-source">
                        <span className="ds-source-name">Statement of Environmental Effects</span>
                        <span className="ds-source-meta">Page 4 · Section 5.3 Rear setback</span>
                        <span className="ds-view" data-target="view-see" data-cursor="pointer">
                          View
                          <ArrowUpRight size={12} strokeWidth={2.25} />
                        </span>
                      </div>
                      <div className="ds-source">
                        <span className="ds-source-name">Site Survey Plan (1:200 or 1:500 scale)</span>
                        <span className="ds-source-meta">Page 1 · Boundaries and the existing rear yard</span>
                        <span className="ds-view">
                          View
                          <ArrowUpRight size={12} strokeWidth={2.25} />
                        </span>
                      </div>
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
          </div>
        )
        return (
        <>
          <Window url="daisy.cumberland.nsw.gov.au/daisy-assess" urlShape="pill" className="ds-app">
            <div className="ds-dialog">
              {/* The assessment form: filler, but plainly a form */}
              <div className="ds-form">
                <div className="ds-form-head">
                  <span className="ds-title">Assessment</span>
                  <Bar w={170} h={6} tone={2} />
                </div>
                <div className="ds-form-body">
                  {[132, 168, 112].map((w, i) => (
                    <div key={i} className="ds-section">
                      <Bar w={w} h={7} tone={3} />
                      <Bar w={72} h={16} r={8} tone={1} />
                    </div>
                  ))}
                  <div className="ds-section ds-section--open">
                    <div className="ds-section-head">
                      <Bar w={150} h={7} tone={3} />
                      <Bar w={64} h={16} r={8} tone={1} />
                    </div>
                    <div className="ds-table">
                      {[[120, 150], [128, 190], [118, 160]].map(([t, d], i) => (
                        <div key={i} className="ds-trow">
                          <div className="ds-tcell">
                            <Bar w={t} h={7} tone={3} />
                            <Bar w={d} h={5} tone={2} />
                          </div>
                          <Bar w={44} h={6} tone={2} />
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="ds-section">
                    <Bar w={118} h={7} tone={3} />
                    <Bar w={72} h={16} r={8} tone={1} />
                  </div>
                </div>
              </div>

              {ai}
            </div>
          </Window>

          {/* The source, in its own tab: the in-app viewer, at the page,
              the passage highlighted */}
          <Window url="daisy.cumberland.nsw.gov.au/document" urlShape="pill" className="ds-doc" data-show={s.doc || undefined}>
            <div className="ds-doc-body">
              <div className="ds-doc-head">
                <span className="ds-doc-name">Statement of Environmental Effects</span>
                <States
                  className="ds-doc-status"
                  align="start"
                  value={s.found ? 'found' : 'finding'}
                  states={{ finding: 'Finding the passage…', found: 'Highlighted the passage on page 4' }}
                />
              </div>
              <div className="ds-page-wrap">
                <div className="ds-page">
                  <div className="ds-para">
                    <Bar w="94%" h={6} tone={2} />
                    <Bar w="88%" h={6} tone={2} />
                    <Bar w="52%" h={6} tone={2} />
                  </div>
                  <span className="ds-h">5.3 Rear setback</span>
                  <p className="ds-passage">
                    <span className="ds-mark" data-on={s.found || undefined}>{PASSAGE}</span>
                  </p>
                  <div className="ds-para">
                    <Bar w="96%" h={6} tone={2} />
                    <Bar w="90%" h={6} tone={2} />
                    <Bar w="93%" h={6} tone={2} />
                    <Bar w="40%" h={6} tone={2} />
                  </div>
                  <Bar w={120} h={8} tone={3} />
                  <div className="ds-para">
                    <Bar w="92%" h={6} tone={2} />
                    <Bar w="95%" h={6} tone={2} />
                    <Bar w="88%" h={6} tone={2} />
                    <Bar w="62%" h={6} tone={2} />
                  </div>
                  <div className="ds-para">
                    <Bar w="90%" h={6} tone={2} />
                    <Bar w="94%" h={6} tone={2} />
                    <Bar w="86%" h={6} tone={2} />
                  </div>
                </div>
              </div>
            </div>
          </Window>

          <span data-target="rest" className="ds-rest" style={{ left: REST.x, top: REST.y }} />
          <span data-target="rest-doc" className="ds-rest ds-rest--doc" />
        </>
        )
      }}
    </Stage>
  )
}

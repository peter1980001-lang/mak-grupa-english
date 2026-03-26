// src/pages/HomePage.jsx  — full presentation, all 43 PDF pages covered
import SmoothScroll      from '../components/SmoothScroll'
import HeroScroll        from '../components/HeroScroll'
import AquaCityIntro     from '../components/AquaCityIntro'
import AquaCityProblem   from '../components/AquaCityProblem'
import AquaCityLocation  from '../components/AquaCityLocation'
import AquaCityVision    from '../components/AquaCityVision'
import AquaCityPhase1    from '../components/AquaCityPhase1'
import AquaCityPhase2    from '../components/AquaCityPhase2'
import AquaCityPhase3    from '../components/AquaCityPhase3'
import AquaCityPhase4    from '../components/AquaCityPhase4'
import AquaCityPhase5    from '../components/AquaCityPhase5'
import StaticSlide       from '../components/StaticSlide'
import GlassBox          from '../components/GlassBox'
import logoSrc           from '../assets/logo.jpeg'
import AudioManager      from '../components/AudioManager'
import AutoPlay         from '../components/AutoPlay'

// ─── shared typography tokens ─────────────────────────────────────────────────
const T = {
  label: {
    color: '#c9a84c', fontSize: 'clamp(0.6rem, 0.95vw, 0.78rem)',
    fontFamily: 'system-ui, sans-serif', fontWeight: 400,
    letterSpacing: '0.3em', textTransform: 'uppercase', margin: '0 0 1rem 0',
  },
  h2: {
    color: '#ffffff', fontSize: 'clamp(2rem, 3.8vw, 3.2rem)',
    fontFamily: 'system-ui, sans-serif', fontWeight: 300,
    lineHeight: 1.2, letterSpacing: '-0.02em', margin: '0 0 1.4rem 0',
  },
  h3: {
    color: '#ffffff', fontSize: 'clamp(1rem, 1.6vw, 1.2rem)',
    fontFamily: 'system-ui, sans-serif', fontWeight: 500, margin: '0 0 0.5rem 0',
  },
  body: {
    color: 'rgba(255,255,255,0.6)', fontSize: 'clamp(0.82rem, 1.25vw, 0.96rem)',
    fontFamily: 'system-ui, sans-serif', fontWeight: 300,
    lineHeight: 1.7, margin: 0,
  },
  gold: { color: '#c9a84c' },
  divider: { borderTop: '1px solid rgba(201,168,76,0.25)', margin: '1.4rem 0' },
}

function Bullet({ children }) {
  return (
    <li style={{
      color: 'rgba(255,255,255,0.7)', fontSize: 'clamp(0.88rem, 1.35vw, 1.02rem)',
      fontFamily: 'system-ui, sans-serif', fontWeight: 300, marginBottom: '0.55rem',
      display: 'flex', alignItems: 'flex-start', gap: '0.75rem', listStyle: 'none',
    }}>
      <span style={{ color: '#c9a84c', fontSize: '0.55em', marginTop: '0.45em', flexShrink: 0 }}>■</span>
      {children}
    </li>
  )
}

function Card({ title, body }) {
  return (
    <div style={{ borderLeft: '2px solid rgba(201,168,76,0.35)', paddingLeft: '1rem' }}>
      <p style={T.h3}>{title}</p>
      <p style={T.body}>{body}</p>
    </div>
  )
}

export default function HomePage() {
  return (
    <SmoothScroll>
      <AudioManager />
      <AutoPlay />

      {/* ══════════════════════════════════════════════════════════════════════
          SLIDE 1–2  |  Hero + Intro cinematic  |  z 0–2
      ══════════════════════════════════════════════════════════════════════ */}
      <HeroScroll />
      <AquaCityIntro />

      {/* ══════════════════════════════════════════════════════════════════════
          SLIDE 3  |  AquaCity – mjesto koje generacije poznaju  |  z 3
          PDF p.3
      ══════════════════════════════════════════════════════════════════════ */}
      <StaticSlide id="static-identity" zIndex={3} height="150vh">
        <GlassBox style={{ maxWidth: '700px', textAlign: 'center', padding: '3rem 3.5rem' }}>
          <p style={T.label}>AquaCity Varaždin</p>
          <h2 style={{ ...T.h2, fontSize: 'clamp(2.2rem, 4vw, 3.4rem)', marginBottom: '1.6rem' }}>
            A place generations<br />
            <span style={T.gold}>already know</span>
          </h2>
          <p style={{ ...T.body, marginBottom: '2rem', fontSize: 'clamp(0.9rem, 1.4vw, 1.05rem)' }}>
            For decades, AquaCity has been one of the main gathering places in Varaždin.
            Generations come here to swim, relax, and spend time with their families.
          </p>
          <div style={T.divider} />
          <p style={{ ...T.body, fontSize: 'clamp(1rem, 1.5vw, 1.1rem)', color: 'rgba(255,255,255,0.85)', fontStyle: 'italic' }}>
            "AquaCity is not just a location. It is part of Varaždin."
          </p>
        </GlassBox>
      </StaticSlide>

      {/* ══════════════════════════════════════════════════════════════════════
          SLIDE 4–5  |  Problem cinematic  |  z 4
          PDF p.4–5
      ══════════════════════════════════════════════════════════════════════ */}
      <AquaCityProblem />

      {/* ══════════════════════════════════════════════════════════════════════
          SLIDE 6  |  Location cinematic  |  z 5
          PDF p.6
      ══════════════════════════════════════════════════════════════════════ */}
      <AquaCityLocation />

      {/* ══════════════════════════════════════════════════════════════════════
          SLIDE 7–8  |  Varaždin: Strateška točka  |  z 6
          PDF p.7–8
      ══════════════════════════════════════════════════════════════════════ */}
      <StaticSlide id="static-varazdin-transit" zIndex={6} height="160vh">
        <GlassBox style={{ maxWidth: '760px', padding: '3rem 3.5rem' }}>
          <p style={T.label}>Strategic Position</p>
          <h2 style={{ ...T.h2, marginBottom: '2rem' }}>
            Varaždin as a gateway<br />
            <span style={T.gold}>and transit point</span>
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
            <div>
              <p style={{ ...T.h3, color: '#c9a84c', marginBottom: '0.8rem' }}>Transport Network</p>
              <ul style={{ padding: 0, margin: 0 }}>
                {[
                  'Between Zagreb and northern Croatia',
                  'Towards Slovenia and Austria',
                  'Regional tourist routes',
                ].map(t => <Bullet key={t}>{t}</Bullet>)}
              </ul>
            </div>
            <div>
              <p style={{ ...T.h3, color: '#c9a84c', marginBottom: '0.8rem' }}>Untapped Potential</p>
              <ul style={{ padding: 0, margin: 0 }}>
                {[
                  'Stays in the city remain short',
                  'Visitor potential is not being utilised',
                  'Goal: turn transit into a reason to stay',
                ].map(t => <Bullet key={t}>{t}</Bullet>)}
              </ul>
            </div>
          </div>
          <div style={T.divider} />
          <p style={{ ...T.body, color: 'rgba(255,255,255,0.8)', textAlign: 'center', fontSize: 'clamp(0.95rem, 1.4vw, 1.05rem)' }}>
            AquaCity has all the elements —<br />
            <span style={T.gold}>what's missing is the content that extends the stay.</span>
          </p>
        </GlassBox>
      </StaticSlide>

      {/* ══════════════════════════════════════════════════════════════════════
          SLIDE 9–10  |  Vision cinematic  |  z 7
          PDF p.9–10
      ══════════════════════════════════════════════════════════════════════ */}
      <AquaCityVision />

      {/* ══════════════════════════════════════════════════════════════════════
          SLIDE 11–17  |  Model, zaštita i kontrola  |  z 8
          PDF p.11–17
      ══════════════════════════════════════════════════════════════════════ */}
      <StaticSlide id="static-model" zIndex={8} height="180vh">
        <GlassBox style={{ maxWidth: '820px', padding: '3rem 3.5rem' }}>
          <p style={T.label}>Development Model</p>
          <h2 style={{ ...T.h2, marginBottom: '2.2rem' }}>
            Controlled, safe<br />
            <span style={T.gold}>and risk-free for the City</span>
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.6rem', marginBottom: '1.8rem' }}>
            <div style={{ background: 'rgba(201,168,76,0.06)', borderRadius: '12px', padding: '1.4rem 1.2rem' }}>
              <p style={{ ...T.h3, color: '#c9a84c', marginBottom: '0.7rem' }}>Environmental Protection</p>
              <ul style={{ padding: 0, margin: 0 }}>
                {[
                  'Removable, reversible systems',
                  'Electric, noise-free solutions',
                  'Clearly defined usage zones',
                  'Compliance with ecological standards',
                ].map(t => <Bullet key={t}>{t}</Bullet>)}
              </ul>
            </div>
            <div style={{ background: 'rgba(201,168,76,0.06)', borderRadius: '12px', padding: '1.4rem 1.2rem' }}>
              <p style={{ ...T.h3, color: '#c9a84c', marginBottom: '0.7rem' }}>City Without Investment</p>
              <ul style={{ padding: 0, margin: 0 }}>
                {[
                  'Private capital and investors',
                  'M.A.K Group develops and manages',
                  'All elements are removable',
                  'The City retains regulatory control',
                ].map(t => <Bullet key={t}>{t}</Bullet>)}
              </ul>
            </div>
            <div style={{ background: 'rgba(201,168,76,0.06)', borderRadius: '12px', padding: '1.4rem 1.2rem' }}>
              <p style={{ ...T.h3, color: '#c9a84c', marginBottom: '0.7rem' }}>Phased Approach</p>
              <ul style={{ padding: 0, margin: 0 }}>
                {[
                  'Each phase operates independently',
                  'Delivers value immediately',
                  'Creates no long-term obligations',
                  'Development is driven by results',
                ].map(t => <Bullet key={t}>{t}</Bullet>)}
              </ul>
            </div>
          </div>
          <div style={T.divider} />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.4rem' }}>
            <Card
              title="Implementation Framework"
              body="Phases are clearly structured and time-defined. Each step has a limited scope and measurable outcome. The project is based on real data, not assumptions."
            />
            <Card
              title="Why This Model Works"
              body="No large initial investment is required. Risk is reduced through the phased approach. Each phase validates the next — development happens with ongoing adaptability."
            />
          </div>
        </GlassBox>
      </StaticSlide>

      {/* ══════════════════════════════════════════════════════════════════════
          SLIDE 14  |  5-phase timeline  |  z 9
          PDF p.14
      ══════════════════════════════════════════════════════════════════════ */}
      <StaticSlide id="static-phases" zIndex={9} height="170vh">
        <GlassBox style={{ maxWidth: '800px', padding: '3rem 3.5rem' }}>
          <p style={{ ...T.label, textAlign: 'center', marginBottom: '1.6rem' }}>Development Plan</p>
          <h2 style={{ ...T.h2, textAlign: 'center', marginBottom: '2.4rem', fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}>
            Five phases of <span style={T.gold}>transformation</span>
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
            {[
              { faza: 'Phase 1', year: '2027', title: 'Water & social activation', desc: 'Electric PLJUS boats, floating platforms — the lake becomes an active living space' },
              { faza: 'Phase 2', year: '2028', title: 'Evening entertainment & cinema', desc: 'LED screen on the water, films, sports and cultural events — AquaCity active day and night' },
              { faza: 'Phase 3', year: '2029', title: 'Active water attractions', desc: 'Inflatable water park, 30+ attractions — a new level of appeal and repeat visits' },
              { faza: 'Phase 4', year: '2030', title: 'Wellness & Fitness', desc: 'Sauna, spa, outdoor fitness by the lake — year-round routine, not just a seasonal visit' },
              { faza: 'Phase 5', year: '2031', title: 'Lakeside accommodation', desc: 'Glamping, floating bungalows — a visit becomes a stay, higher value per guest' },
            ].map(({ faza, year, title, desc }, i) => (
              <div key={faza} style={{
                display: 'flex', alignItems: 'flex-start', gap: '1.5rem',
                paddingBottom: '0.9rem',
                borderBottom: i < 4 ? '1px solid rgba(255,255,255,0.06)' : 'none',
              }}>
                <div style={{ minWidth: '88px', paddingTop: '0.1rem' }}>
                  <span style={{ color: '#c9a84c', fontSize: 'clamp(0.55rem, 0.85vw, 0.7rem)', fontFamily: 'system-ui, sans-serif', fontWeight: 400, letterSpacing: '0.25em', textTransform: 'uppercase', display: 'block' }}>{faza}</span>
                  <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: 'clamp(0.65rem, 0.95vw, 0.8rem)', fontFamily: 'system-ui, sans-serif', fontWeight: 300, margin: '0.15rem 0 0 0' }}>{year}</p>
                </div>
                <div>
                  <p style={{ color: '#ffffff', fontSize: 'clamp(0.9rem, 1.35vw, 1.02rem)', fontFamily: 'system-ui, sans-serif', fontWeight: 500, margin: '0 0 0.25rem 0' }}>{title}</p>
                  <p style={{ ...T.body, fontSize: 'clamp(0.78rem, 1.1vw, 0.9rem)' }}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div style={T.divider} />
          <p style={{ ...T.body, textAlign: 'center', color: 'rgba(255,255,255,0.5)', fontSize: 'clamp(0.78rem, 1.1vw, 0.9rem)' }}>
            Development progresses from simpler to more complex offerings — accommodation comes only as the final step, once the destination is already working.
          </p>
        </GlassBox>
      </StaticSlide>

      {/* ══════════════════════════════════════════════════════════════════════
          SLIDE 18–23  |  Phase 1 & 2 cinematics  |  z 10–11
          PDF p.18–23
      ══════════════════════════════════════════════════════════════════════ */}
      <AquaCityPhase1 />
      <AquaCityPhase2 />

      {/* ══════════════════════════════════════════════════════════════════════
          SLIDE 24–26  |  Phase 3 cinematic  |  z 12
          PDF p.24–26
      ══════════════════════════════════════════════════════════════════════ */}
      <AquaCityPhase3 />

      {/* ══════════════════════════════════════════════════════════════════════
          SLIDE 27–30  |  Phase 4 cinematic  |  z 13
          PDF p.27–30
      ══════════════════════════════════════════════════════════════════════ */}
      <AquaCityPhase4 />

      {/* ══════════════════════════════════════════════════════════════════════
          SLIDE 31–34  |  Phase 5 cinematic  |  z 14
          PDF p.31–34
      ══════════════════════════════════════════════════════════════════════ */}
      <AquaCityPhase5 />

      {/* ══════════════════════════════════════════════════════════════════════
          SLIDE 35–36  |  Cjelovita vizija  |  z 15
          PDF p.35–36
      ══════════════════════════════════════════════════════════════════════ */}
      <StaticSlide id="static-full-vision" zIndex={15} height="160vh">
        <GlassBox style={{ maxWidth: '720px', textAlign: 'center', padding: '3rem 3.5rem' }}>
          <p style={T.label}>Complete Vision</p>
          <h2 style={{ ...T.h2, fontSize: 'clamp(2.2rem, 4vw, 3.4rem)', marginBottom: '1.8rem' }}>
            AquaCity becomes<br />
            <span style={T.gold}>a destination to stay</span>
          </h2>
          <p style={{ ...T.body, marginBottom: '2rem', fontSize: 'clamp(0.9rem, 1.4vw, 1.05rem)', color: 'rgba(255,255,255,0.8)' }}>
            Through the combination of all five phases, AquaCity becomes a space of continuous use —
            active day, evening and all year round.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.2rem', marginBottom: '1.8rem' }}>
            {[
              { icon: '◈', title: 'Regular Visits', desc: 'A routine, not just a seasonal visit' },
              { icon: '◈', title: 'Longer Stays', desc: 'Content that justifies extending the stay' },
              { icon: '◈', title: 'They Return', desc: 'A destination that becomes a habit' },
            ].map(({ icon, title, desc }) => (
              <div key={title} style={{ textAlign: 'center' }}>
                <span style={{ color: '#c9a84c', fontSize: '1.4rem', display: 'block', marginBottom: '0.5rem' }}>{icon}</span>
                <p style={{ ...T.h3, fontSize: 'clamp(0.85rem, 1.2vw, 0.95rem)', marginBottom: '0.35rem' }}>{title}</p>
                <p style={{ ...T.body, fontSize: 'clamp(0.75rem, 1.05vw, 0.88rem)' }}>{desc}</p>
              </div>
            ))}
          </div>
          <div style={T.divider} />
          <p style={{ ...T.body, color: '#c9a84c', fontSize: 'clamp(1rem, 1.6vw, 1.2rem)', fontWeight: 400, letterSpacing: '0.05em' }}>
            Nature meets experience. No longer just a place to visit — it becomes a place to stay.
          </p>
        </GlassBox>
      </StaticSlide>

      {/* ══════════════════════════════════════════════════════════════════════
          SLIDE 37–41  |  Partnerstvo + koristi za Grad + regija + zajednica  |  z 16
          PDF p.37–41
      ══════════════════════════════════════════════════════════════════════ */}
      <StaticSlide id="static-partnership" zIndex={16} height="200vh">
        <GlassBox className="mobile-scroll" style={{ maxWidth: '860px', padding: '3rem 3.5rem' }}>
          <p style={T.label}>Public-Private Partnership Model</p>
          <h2 style={{ ...T.h2, marginBottom: '2.2rem' }}>
            Together we build<br />
            <span style={T.gold}>a regional destination</span>
          </h2>

          {/* PPP structure */}
          <div style={{ background: 'rgba(201,168,76,0.05)', borderRadius: '12px', padding: '1.4rem 1.6rem', marginBottom: '1.8rem' }}>
            <p style={{ ...T.h3, color: '#c9a84c', marginBottom: '1rem' }}>Role Allocation</p>
            <div className="mobile-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1.2rem' }}>
              {[
                { role: 'City of Varaždin', items: ['Provides the space', 'Regulatory framework and oversight', 'No financial exposure'] },
                { role: 'M.A.K Group', items: ['Development and financing', 'Operational management', 'Takes on all operational risk'] },
                { role: 'Investors', items: ['Private capital', 'Phased investment', 'Controlled risk'] },
              ].map(({ role, items }) => (
                <div key={role}>
                  <p style={{ ...T.body, color: 'rgba(255,255,255,0.4)', fontSize: 'clamp(0.6rem, 0.85vw, 0.72rem)', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>{role}</p>
                  <ul style={{ padding: 0, margin: 0 }}>
                    {items.map(i => <Bullet key={i}>{i}</Bullet>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* City benefits */}
          <p style={{ ...T.h3, color: '#c9a84c', marginBottom: '1rem' }}>Benefits for the City of Varaždin</p>
          <div className="mobile-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginBottom: '1.8rem' }}>
            {[
              { title: 'Economic Impact', items: ['Growth in local spending', 'Stimulation of entrepreneurship', 'New jobs created'] },
              { title: 'Tourism Impact', items: ["Strengthening Varaždin's position", 'Attracting regional visitors', 'Longer guest stays'] },
              { title: 'Social Impact', items: ['New amenities for residents', 'Year-round activity', 'Preservation of the natural character'] },
            ].map(({ title, items }) => (
              <div key={title} style={{ borderLeft: '2px solid rgba(201,168,76,0.3)', paddingLeft: '1rem' }}>
                <p style={T.h3}>{title}</p>
                <ul style={{ padding: 0, margin: 0 }}>
                  {items.map(i => <Bullet key={i}>{i}</Bullet>)}
                </ul>
              </div>
            ))}
          </div>

          <div style={T.divider} />

          {/* Regional + community */}
          <div className="mobile-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.4rem' }}>
            <div>
              <p style={{ ...T.h3, marginBottom: '0.7rem' }}>Varaždin as a Regional Destination</p>
              <p style={{ ...T.body, marginBottom: '0.8rem' }}>Primary market: Zagreb · Northern Croatia · Slovenia · Austria</p>
              <p style={T.body}>The location already has traffic and visibility. The project turns transit into arrival.</p>
            </div>
            <div>
              <p style={{ ...T.h3, marginBottom: '0.7rem' }}>The Space Remains for the Community</p>
              <ul style={{ padding: 0, margin: 0 }}>
                {['Swimming and water access remain free', 'Outdoor leisure — without compromise', 'The natural setting is preserved', 'New reasons to visit are added'].map(i => <Bullet key={i}>{i}</Bullet>)}
              </ul>
            </div>
          </div>
        </GlassBox>
      </StaticSlide>

      {/* ══════════════════════════════════════════════════════════════════════
          SLIDE 42  |  Sljedeći korak — pokretanje Faze 1  |  z 17
          PDF p.42
      ══════════════════════════════════════════════════════════════════════ */}
      <StaticSlide id="static-nextstep" zIndex={17} height="150vh">
        <GlassBox style={{ maxWidth: '680px', textAlign: 'center', padding: '3rem 3.5rem' }}>
          <p style={T.label}>Next Step</p>
          <h2 style={{ ...T.h2, fontSize: 'clamp(2.2rem, 4vw, 3.4rem)', marginBottom: '1.6rem' }}>
            Launching<br />
            <span style={T.gold}>Phase 1</span>
          </h2>
          <p style={{ ...T.body, marginBottom: '2rem', fontSize: 'clamp(0.9rem, 1.4vw, 1.05rem)', color: 'rgba(255,255,255,0.8)' }}>
            The project is ready to move from concept to implementation.
            The next step is launching the first, limited phase.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem', textAlign: 'left' }}>
            {[
              { title: 'This includes', items: ['Technical and operational development of Phase 1', 'Defining the implementation model', 'Alignment with the City and stakeholders'] },
              { title: 'Phase 1 is', items: ['Limited and controlled', 'Reversible — with no long-term obligations', 'A foundation for decisions based on results'] },
            ].map(({ title, items }) => (
              <div key={title} style={{ background: 'rgba(201,168,76,0.06)', borderRadius: '10px', padding: '1.2rem' }}>
                <p style={{ ...T.h3, color: '#c9a84c', marginBottom: '0.6rem', fontSize: 'clamp(0.75rem, 1.1vw, 0.9rem)' }}>{title}</p>
                <ul style={{ padding: 0, margin: 0 }}>
                  {items.map(i => <Bullet key={i}>{i}</Bullet>)}
                </ul>
              </div>
            ))}
          </div>
          <div style={T.divider} />
          <p style={{ ...T.body, color: '#c9a84c', fontSize: 'clamp(0.95rem, 1.4vw, 1.05rem)', fontWeight: 400 }}>
            This is not a decision about the whole project.<br />It is a decision about the first step.
          </p>
        </GlassBox>
      </StaticSlide>

      {/* ══════════════════════════════════════════════════════════════════════
          SLIDE 43  |  Zaključak + Kontakt  |  z 18
          PDF p.43
      ══════════════════════════════════════════════════════════════════════ */}
      <StaticSlide id="static-contact" zIndex={18} height="150vh">
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2.8rem', width: '100%', maxWidth: '700px', padding: '0 2rem' }}>

          {/* Logo — prominent, same treatment as hero */}
          <img
            src={logoSrc}
            alt="MAK Grupa"
            style={{
              width: 'clamp(220px, 32vw, 420px)',
              userSelect: 'none',
              pointerEvents: 'none',
              maskImage: 'radial-gradient(ellipse 62% 68% at 50% 50%, black 35%, transparent 80%)',
              WebkitMaskImage: 'radial-gradient(ellipse 62% 68% at 50% 50%, black 35%, transparent 80%)',
            }}
          />

          {/* Conclusion card */}
          <GlassBox style={{ width: '100%', textAlign: 'center', padding: '2.4rem 3rem' }}>
            <p style={T.label}>Conclusion</p>
            <h2 style={{ ...T.h2, fontSize: 'clamp(1.8rem, 3.2vw, 2.8rem)', marginBottom: '1.4rem' }}>
              AquaCity has the potential to become<br />
              <span style={T.gold}>the key development point for Varaždin</span>
            </h2>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '2.5rem', marginBottom: '1.8rem' }}>
              {['Phased', 'Controlled', 'Financially Sustainable'].map(t => (
                <div key={t} style={{ textAlign: 'center' }}>
                  <span style={{ color: '#c9a84c', fontSize: '1rem', display: 'block', marginBottom: '0.3rem' }}>◈</span>
                  <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 'clamp(0.75rem, 1.1vw, 0.9rem)', fontFamily: 'system-ui, sans-serif', fontWeight: 300, margin: 0 }}>{t}</p>
                </div>
              ))}
            </div>
            <div style={{ borderTop: '1px solid rgba(201,168,76,0.3)', paddingTop: '1.6rem' }}>
              <p style={{ color: '#ffffff', fontSize: 'clamp(1rem, 1.6vw, 1.2rem)', fontFamily: 'system-ui, sans-serif', fontWeight: 400, margin: '0 0 0.25rem 0' }}>Mario Kukec</p>
              <p style={{ ...T.body, letterSpacing: '0.2em', textTransform: 'uppercase', fontSize: 'clamp(0.6rem, 0.9vw, 0.75rem)', marginBottom: '1.1rem' }}>Director · M.A.K Group d.o.o.</p>
              <p style={{ ...T.body, lineHeight: 2.2, color: 'rgba(255,255,255,0.65)' }}>
                <span style={T.gold}>mario@makgrupa.com</span><br />
                +971 55 129 1080 · www.makgrupa.com
              </p>
            </div>
            <p style={{ ...T.body, fontSize: 'clamp(0.55rem, 0.8vw, 0.68rem)', color: 'rgba(255,255,255,0.2)', letterSpacing: '0.1em', marginTop: '1.4rem' }}>
              Concept, design and development rights owned by M.A.K Group | 2026
            </p>
          </GlassBox>

        </div>
      </StaticSlide>

    </SmoothScroll>
  )
}

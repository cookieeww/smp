import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SkinStage } from './SkinStage'

gsap.registerPlugin(ScrollTrigger)

const youtubeEmbed =
  'https://www.youtube.com/embed/8BKykJ05iPA?autoplay=1&mute=1&controls=0&loop=1&playlist=8BKykJ05iPA&playsinline=1&rel=0&modestbranding=1'

const characters = [
  {
    name: 'Cookie',
    role: 'Wanted Outlaw',
    title: 'The traitor who turned exile into a weapon.',
    summary:
      'Kicked out after betrayal, feared in PvP, and now hunted across the server. Cookie moves like a rumor and hits like a disaster.',
    detail: 'Wanted by the police of SSP SMP. Every sighting becomes a story. Every silence feels like preparation.',
    accent: 'from-[#a54a34]/70 via-[#74251d]/50 to-transparent',
    border: 'border-[#b85c3b]/40',
    mark: 'WANTED',
    skinUrl: '/skins/cookie-custom.png',
    model: 'default' as const,
    glow: 'rgba(191, 82, 48, 0.38)',
    chips: ['PvP menace', 'Exiled', 'Under watch'],
    note: 'Threat Index 99',
  },
  {
    name: 'Bumpertod',
    role: 'Master Builder',
    title: 'The only one still trying to keep the world intact.',
    summary:
      'Where others bring war, Shreyansh brings structure. He is the architect of peace in a world that keeps rewarding chaos.',
    detail: 'He represents calm hands, finished walls, and the stubborn belief that not every story has to end in fire.',
    accent: 'from-[#d4b06a]/55 via-[#8d6f3f]/35 to-transparent',
    border: 'border-[#c4a15b]/35',
    mark: 'ARCHIVE',
    skinUrl: '/skins/bumpertod-custom.png',
    model: 'default' as const,
    glow: 'rgba(212, 176, 106, 0.3)',
    chips: ['Keeps the peace', 'Architect', 'Last optimist'],
    note: 'Structure Rating A+',
  },
  {
    name: 'PrakharTheKing',
    role: 'The Hunter',
    title: 'A ruler stripped of empire and pushed toward revenge.',
    summary:
      'After the obsidian trap, the death, and the collapse of his empire, Prakhar became something colder: a man with a target.',
    detail: 'He is no longer chasing peace. He is chasing answers, justice, and the one player who turned trust into a weapon.',
    accent: 'from-[#6d3744]/65 via-[#311317]/45 to-transparent',
    border: 'border-[#925161]/35',
    mark: 'CASE FILE',
    skinUrl: '/skins/sunny.png',
    model: 'default' as const,
    glow: 'rgba(138, 79, 92, 0.32)',
    chips: ['Empire fallen', 'Relentless', 'On the hunt'],
    note: 'Pursuit Active',
  },
]

const incidents = [
  {
    chapter: 'I',
    title: 'The Obsidian Killing',
    text: 'Prakhartheking was trapped in obsidian, brutally killed, and publicly trolled. That moment rewrote the tone of the SMP.',
  },
  {
    chapter: 'II',
    title: 'The Isolation',
    text: 'Cookie was pushed away from the group after the trap. Trust cracked. Alliances became conditional.',
  },
  {
    chapter: 'III',
    title: 'The Manipulation',
    text: 'Bumpertod turned the tension sharper, manipulating Cookie against Prakhar and widening the fracture.',
  },
  {
    chapter: 'IV',
    title: 'The Fire',
    text: "In return, Bumpertod's house burned. Revenge stopped being private and became part of the landscape.",
  },
  {
    chapter: 'V',
    title: 'The Fall Of The Empire',
    text: 'Prakhar and Cookie fought. Prakhar lost his empire, and the world lost the illusion that this was just another survival server.',
  },
  {
    chapter: 'VI',
    title: 'The Public Pressure',
    text: 'As the server closed ranks, pressure from the group pushed Cookie further into exile. The story is still moving.',
  },
]

const realms = [
  {
    name: 'The End',
    copy:
      'Cold voids, floating silence, ancient stone, and the feeling that something enormous already happened here before anyone arrived.',
  },
  {
    name: 'The Nether',
    copy:
      'Heat, ash, blood-red horizons, blackstone scars, and the constant impression that revenge can become architecture.',
  },
]

const stats = [
  { value: '03', label: 'Core legends' },
  { value: '06', label: 'Recorded betrayals and turning points' },
  { value: '01', label: 'Outlaw still being hunted' },
]

function App() {
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) {
      return
    }

    const reveals = gsap.utils.toArray<HTMLElement>('[data-reveal]')
    reveals.forEach((node) => {
      gsap.fromTo(
        node,
        { opacity: 0, y: 60, filter: 'blur(10px)' },
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: node,
            start: 'top 82%',
          },
        },
      )
    })

    const glow = gsap.to('.hero-orb', {
      yPercent: -12,
      xPercent: 8,
      scale: 1.08,
      duration: 6,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    })

    return () => {
      glow.kill()
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
    }
  }, [])

  return (
    <div id="top" className="min-h-screen bg-[#080507] text-[#f3ecdf]">
      <div id="scroll-progress" />
      <div className="noise" />
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(126,33,18,0.22),transparent_32%),radial-gradient(circle_at_80%_20%,rgba(108,76,133,0.16),transparent_28%),linear-gradient(180deg,#120b0d_0%,#080507_40%,#050405_100%)]" />

      <header className="fixed inset-x-0 top-0 z-40">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8">
          <div className="rounded-full border border-white/10 bg-black/35 px-4 py-2 backdrop-blur-xl">
            <p className="font-display text-lg tracking-[0.35em] text-[#f5e8cf]">SSP SMP</p>
          </div>
          <nav className="hidden items-center gap-6 rounded-full border border-white/10 bg-black/25 px-6 py-3 text-[0.68rem] uppercase tracking-[0.28em] text-[#cabda8]/88 backdrop-blur-xl md:flex">
            <a href="#story" className="transition hover:text-[#f5e8cf]">Story</a>
            <a href="#figures" className="transition hover:text-[#f5e8cf]">Figures</a>
            <a href="#archive" className="transition hover:text-[#f5e8cf]">Archive</a>
            <a href="#world" className="transition hover:text-[#f5e8cf]">World</a>
          </nav>
          <a
            href="#finale"
            className="hidden rounded-full border border-[#c49852]/35 bg-[#1a1110]/70 px-5 py-3 text-[0.68rem] font-medium uppercase tracking-[0.25em] text-[#f5dfb9] transition hover:border-[#d9b370]/60 hover:bg-[#251716]/90 md:inline-flex"
          >
            Enter Chronicle
          </a>
        </div>
      </header>

      <main>
        <section className="relative flex min-h-screen items-end overflow-hidden">
          <div className="absolute inset-0">
            <div className="video-shell absolute inset-0">
              <iframe
                className="video-frame"
                src={youtubeEmbed}
                title="SSP SMP Background Video"
                allow="autoplay; encrypted-media; picture-in-picture"
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,5,7,0.18)_0%,rgba(8,5,7,0.34)_38%,rgba(8,5,7,0.92)_100%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(240,191,116,0.18),transparent_25%),radial-gradient(circle_at_82%_18%,rgba(122,64,36,0.24),transparent_30%)]" />
          </div>

          <div className="hero-orb pointer-events-none absolute left-[-14rem] top-[18vh] h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(240,170,81,0.16),rgba(240,170,81,0.03)_55%,transparent_72%)] blur-3xl" />

          <div className="section-shell relative z-10 grid min-h-screen items-end pb-16 pt-32 md:pb-24">
            <motion.div
              initial={{ opacity: 0, y: 32 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-5xl"
            >
              <p className="mb-6 inline-flex rounded-full border border-white/12 bg-black/25 px-4 py-2 text-[0.62rem] uppercase tracking-[0.36em] text-[#d1c2ad] backdrop-blur-xl">
                Private Survival World
              </p>
              <div className="mb-6 max-w-4xl">
                <h1 className="font-display text-[clamp(4.5rem,16vw,12rem)] uppercase leading-[0.82] tracking-[0.08em] text-[#f7efdf]">
                  SSP
                  <span className="block text-[#d2a15d]">SMP</span>
                </h1>
              </div>
              <p className="max-w-xl text-sm uppercase tracking-[0.4em] text-[#c9b9a2] md:text-base">
                Rules Were Meant To Be Broken
              </p>
              <p className="mt-6 max-w-2xl text-balance text-lg leading-8 text-[#efe4d0]/88 md:text-2xl md:leading-10">
                A luxury chronicle of betrayal, revenge, ruined empires, and the silence that follows after trust is broken.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <a href="#figures" className="premium-button">
                  Meet The Legends
                </a>
                <a href="#archive" className="premium-button premium-button--ghost">
                  Open The Archive
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="story" className="section-shell relative py-24 md:py-36">
          <div data-reveal className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <div>
              <p className="section-kicker">The Premise</p>
              <h2 className="section-title max-w-3xl">
                This was never just a server. It became a crime scene, a memoir, and a war map.
              </h2>
            </div>
            <div className="space-y-6 text-base leading-8 text-[#dbcdb9]/82 md:text-lg">
              <p>
                SSP SMP lives between two Minecraft worlds: the cold mythology of The End and the brutal heat of the Nether. That contrast should shape the whole experience.
              </p>
              <p>
                The website must feel restrained and expensive, with cinematic pacing, editorial typography, and just enough motion to make each section feel like the next chapter of an unfolding case file.
              </p>
            </div>
          </div>
        </section>

        <section id="figures" className="section-shell py-14 md:py-24">
          <div data-reveal className="mb-14 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="section-kicker">Key Figures</p>
              <h2 className="section-title max-w-3xl">Three names. One broken alliance.</h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-[#d5c7b4]/76 md:text-base">
              No generic player cards. Each presence reads like a premium dossier pulled from a world where peace already failed.
            </p>
          </div>

          <div className="space-y-6">
            {characters.map((character, index) => (
              <motion.article
                data-reveal
                key={character.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-12%' }}
                transition={{ duration: 0.8, delay: index * 0.08 }}
                className={`figure-card group relative overflow-hidden border bg-[rgba(15,10,11,0.78)] p-6 backdrop-blur-xl transition duration-500 hover:-translate-y-1 hover:border-white/15 md:p-10 ${character.border} ${index % 2 === 1 ? 'figure-card--reverse' : ''}`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${character.accent} opacity-80 transition duration-500 group-hover:opacity-100`} />
                <div className="figure-card__mesh" aria-hidden="true" />
                <div className="relative grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:gap-14">
                  <div className="figure-card__visual">
                    <div className="figure-card__visual-copy">
                      <p className="text-[0.64rem] uppercase tracking-[0.38em] text-[#f2dfbf]/64">{character.mark}</p>
                      <p className={`mt-3 font-display uppercase tracking-[0.16em] text-[#fbf4e6] ${character.name === 'PrakharTheKing' ? 'text-[2.6rem] leading-[0.9] md:text-[3rem]' : 'text-4xl md:text-[3.6rem]'}`}>
                        {character.name === 'PrakharTheKing' ? 'Prakhar' : character.name}
                        {character.name === 'PrakharTheKing' ? <span className="block">TheKing</span> : null}
                      </p>
                      <p className="mt-2 text-sm uppercase tracking-[0.28em] text-[#e6c28f]">{character.role}</p>
                    </div>
                    <div className="figure-card__stage-wrap">
                      <SkinStage
                        name={character.name}
                        skinUrl={character.skinUrl}
                        model={character.model}
                        glow={character.glow}
                      />
                    </div>
                  </div>
                  <div className="flex flex-col justify-between">
                    <div>
                      <h3 className="max-w-2xl text-2xl leading-tight text-[#fff5e5] md:text-[2.25rem]">{character.title}</h3>
                      <p className="mt-5 max-w-2xl text-base leading-8 text-[#ecdcc4]/82 md:text-lg">{character.summary}</p>
                      <div className="mt-6 flex flex-wrap gap-3">
                        {character.chips.map((chip) => (
                          <span key={chip} className="figure-chip">
                            {chip}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="mt-6 grid gap-4 border-t border-white/10 pt-6 md:grid-cols-[1fr_auto] md:items-end">
                      <p className="max-w-2xl text-sm uppercase tracking-[0.22em] text-[#d1c2af]/72 md:text-[0.82rem]">
                        {character.detail}
                      </p>
                      <div className="figure-note">{character.note}</div>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="archive" className="section-shell py-24 md:py-36">
          <div className="grid gap-16 lg:grid-cols-[0.95fr_1.05fr]">
            <div data-reveal className="lg:sticky lg:top-28 lg:self-start">
              <p className="section-kicker">Conflict Archive</p>
              <h2 className="section-title max-w-xl">Every chapter left a stain on the map.</h2>
              <p className="mt-6 max-w-xl text-base leading-8 text-[#d5c7b4]/78 md:text-lg">
                The story should not read like patch notes. It should unfold like a sequence of incidents that changed the balance of the SMP forever.
              </p>

              <div className="mt-10 grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
                {stats.map((stat) => (
                  <div key={stat.label} className="rounded-[1.5rem] border border-white/8 bg-white/[0.03] p-5 backdrop-blur-lg">
                    <p className="font-display text-4xl tracking-[0.18em] text-[#e4b05f]">{stat.value}</p>
                    <p className="mt-2 text-[0.68rem] uppercase tracking-[0.32em] text-[#d4c6b2]/70">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-5">
              {incidents.map((incident, index) => (
                <motion.article
                  data-reveal
                  key={incident.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-10%' }}
                  transition={{ duration: 0.75, delay: index * 0.06 }}
                  className="timeline-entry"
                >
                  <div className="timeline-chip">{incident.chapter}</div>
                  <div>
                    <h3 className="text-2xl text-[#f7efdf] md:text-[2rem]">{incident.title}</h3>
                    <p className="mt-3 max-w-2xl text-base leading-8 text-[#ddcfbc]/78 md:text-lg">{incident.text}</p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="world" className="section-shell py-20 md:py-32">
          <div data-reveal className="mb-12">
            <p className="section-kicker">World Tone</p>
            <h2 className="section-title max-w-4xl">The End gives it myth. The Nether gives it heat.</h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            {realms.map((realm) => (
              <article
                key={realm.name}
                data-reveal
                className="realm-panel min-h-[22rem] rounded-[2rem] border border-white/8 p-8 md:p-10"
              >
                <p className="text-[0.64rem] uppercase tracking-[0.38em] text-[#d9ccb7]/65">Environmental Direction</p>
                <h3 className="mt-8 font-display text-5xl uppercase tracking-[0.16em] text-[#fbf3e4] md:text-6xl">{realm.name}</h3>
                <p className="mt-8 max-w-lg text-base leading-8 text-[#e2d5c3]/80 md:text-lg">{realm.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="finale" className="section-shell pb-20 pt-20 md:pb-28 md:pt-28">
          <motion.div
            data-reveal
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="overflow-hidden rounded-[2.5rem] border border-[#b78f51]/18 bg-[linear-gradient(135deg,rgba(34,19,16,0.92),rgba(11,8,10,0.96))] p-8 shadow-[0_30px_120px_rgba(0,0,0,0.45)] md:p-14"
          >
            <p className="section-kicker">Final Chapter</p>
            <h2 className="section-title max-w-4xl">
              Every block keeps the evidence. Every silence keeps the threat.
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-8 text-[#dccfbc]/78 md:text-lg">
              SSP SMP should feel like a world where memory is part architecture and part warning. The legend is not finished. It is only getting sharper.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <a href="#top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="premium-button">
                Watch From The Beginning
              </a>
              <a href="#archive" className="premium-button premium-button--ghost">
                Reopen The Files
              </a>
            </div>
          </motion.div>
        </section>
      </main>
    </div>
  )
}

export default App

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  CAKE,
  FINALE,
  GALLERY,
  HEART_NOTE,
  HERO,
  LETTER,
  LOVE_NOTES,
  MUSIC,
  RECIPIENT,
  SENDER,
  SITE,
} from './config'
import './App.css'

function randomBetween(min, max) {
  return Math.random() * (max - min) + min
}

function pickDifferent(items, current) {
  if (items.length <= 1) return items[0] || ''
  let next = current
  let guard = 0
  while (next === current && guard < 8) {
    next = items[Math.floor(Math.random() * items.length)]
    guard += 1
  }
  return next
}

const easeLux = [0.22, 1, 0.36, 1]

function Reveal({ children, delay = 0, y = 28, className = '', amount = 0.2 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.9, delay, ease: easeLux }}
    >
      {children}
    </motion.div>
  )
}

function SectionHeading({ kicker, title, subtitle, light = false }) {
  return (
    <div className={`section-heading ${light ? 'is-light' : ''}`}>
      <Reveal>
        <p className="section-kicker">{kicker}</p>
      </Reveal>
      <Reveal delay={0.08}>
        <h2 className="section-title">{title}</h2>
      </Reveal>
      {subtitle ? (
        <Reveal delay={0.16}>
          <p className="section-subtitle">{subtitle}</p>
        </Reveal>
      ) : null}
    </div>
  )
}

/* =========================
   AMBIENT BACKGROUND
   ========================= */
function AmbientBackground() {
  const petals = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        id: i,
        left: randomBetween(2, 98),
        size: randomBetween(14, 28),
        duration: randomBetween(16, 26),
        delay: randomBetween(0, 18),
        drift: randomBetween(-70, 70),
        rotate: randomBetween(-40, 40),
        opacity: randomBetween(0.16, 0.32),
      })),
    [],
  )

  const gold = useMemo(
    () =>
      Array.from({ length: 20 }, (_, i) => ({
        id: i,
        top: randomBetween(6, 94),
        left: randomBetween(4, 96),
        size: randomBetween(3, 7),
        duration: randomBetween(3.2, 6.2),
        delay: randomBetween(0, 6),
      })),
    [],
  )

  return (
    <div className="ambient" aria-hidden="true">
      <div className="ambient-gradient" />
      <div className="ambient-halo ambient-halo-a" />
      <div className="ambient-halo ambient-halo-b" />
      <div className="ambient-halo ambient-halo-c" />
      <div className="ambient-noise" />

      <div className="petal-field">
        {petals.map((p) => (
          <span
            key={p.id}
            className="petal"
            style={{
              left: `${p.left}%`,
              width: `${p.size}px`,
              height: `${p.size * 0.72}px`,
              animationDuration: `${p.duration}s`,
              animationDelay: `-${p.delay}s`,
              '--drift': `${p.drift}px`,
              '--petal-rotate': `${p.rotate}deg`,
              '--petal-opacity': p.opacity,
            }}
          />
        ))}
      </div>

      <div className="gold-field">
        {gold.map((g) => (
          <span
            key={g.id}
            className="gold-dot"
            style={{
              top: `${g.top}%`,
              left: `${g.left}%`,
              width: `${g.size}px`,
              height: `${g.size}px`,
              animationDuration: `${g.duration}s`,
              animationDelay: `${g.delay}s`,
            }}
          />
        ))}
      </div>
    </div>
  )
}

/* =========================
   HEART BURST
   ========================= */
function HeartBurst({ burst }) {
  const reduceMotion = useReducedMotion()
  if (!burst || reduceMotion) return null
  const hearts = Array.from({ length: 12 }, (_, i) => {
    const angle = (i / 12) * Math.PI * 2
    const distance = randomBetween(40, 110)
    return {
      id: i,
      x: Math.cos(angle) * distance,
      y: Math.sin(angle) * distance - randomBetween(10, 50),
      scale: randomBetween(0.7, 1.3),
      rotate: randomBetween(-25, 25),
      char: i % 3 === 0 ? '✦' : '♥',
      color: ['#C76B88', '#E7B8C8', '#D5B36A', '#F4C9D2'][i % 4],
    }
  })

  return (
    <div className="heart-burst-layer" aria-hidden="true">
      <div className="heart-burst" style={{ left: burst.x, top: burst.y }} key={burst.id}>
        {hearts.map((h) => (
          <motion.span
            key={h.id}
            className="heart-burst-item"
            style={{ color: h.color }}
            initial={{ opacity: 0, x: 0, y: 0, scale: 0.2, rotate: 0 }}
            animate={{ opacity: [0, 1, 1, 0], x: h.x, y: h.y, scale: [0.2, h.scale, h.scale * 0.9], rotate: h.rotate }}
            transition={{ duration: 1.5, ease: easeLux }}
          >
            {h.char}
          </motion.span>
        ))}
      </div>
    </div>
  )
}

/* =========================
   CONFETTI CANVAS
   ========================= */
function ConfettiCanvas({ burst }) {
  const canvasRef = useRef(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    if (!burst || reduceMotion) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)
    let raf
    let running = true

    const colors = ['#F4C9D2', '#E7B8C8', '#D5B36A', '#EAD6B5', '#FFF9F5', '#C76B88', '#f3d9a6', '#f7e6ea']
    const originY = typeof burst.y === 'number' ? burst.y : height * 0.35
    const originX = typeof burst.x === 'number' ? burst.x : width * 0.5
    const count = burst.count || 180

    const pieces = Array.from({ length: count }, (_, i) => {
      const angle = randomBetween(-Math.PI, 0)
      const velocity = randomBetween(3, 11)
      return {
        x: originX + randomBetween(-80, 80),
        y: originY + randomBetween(-30, 30),
        vx: Math.cos(angle) * velocity * randomBetween(0.7, 1.4) + randomBetween(-2.5, 2.5),
        vy: Math.sin(angle) * velocity * randomBetween(0.8, 1.2) - randomBetween(2, 7),
        size: randomBetween(6, 13),
        color: colors[i % colors.length],
        rotation: randomBetween(0, Math.PI * 2),
        rotationSpeed: randomBetween(-0.16, 0.16),
        wobble: randomBetween(0, Math.PI * 2),
        wobbleSpeed: randomBetween(0.02, 0.08),
        opacity: 1,
        gravity: randomBetween(0.1, 0.18),
        shape: i % 4 === 0 ? 'circle' : 'rect',
      }
    })

    const resize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }
    window.addEventListener('resize', resize)

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      let alive = 0
      for (const p of pieces) {
        if (p.opacity <= 0) continue
        p.wobble += p.wobbleSpeed
        p.x += p.vx + Math.sin(p.wobble) * 1.1
        p.y += p.vy
        p.vy += p.gravity
        p.vx *= 0.992
        p.rotation += p.rotationSpeed
        if (p.y > height * 0.72) p.opacity -= 0.006
        if (p.y > height + 50) p.opacity = 0
        if (p.opacity > 0) {
          alive += 1
          ctx.save()
          ctx.translate(p.x, p.y)
          ctx.rotate(p.rotation)
          ctx.globalAlpha = Math.max(0, p.opacity)
          ctx.fillStyle = p.color
          if (p.shape === 'circle') {
            ctx.beginPath()
            ctx.arc(0, 0, p.size * 0.42, 0, Math.PI * 2)
            ctx.fill()
          } else {
            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.58)
          }
          ctx.restore()
        }
      }
      if (alive > 0 && running) raf = requestAnimationFrame(draw)
      else ctx.clearRect(0, 0, width, height)
    }

    draw()
    return () => {
      running = false
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      ctx.clearRect(0, 0, width, height)
    }
  }, [burst, reduceMotion])

  return <canvas ref={canvasRef} className="confetti-canvas" aria-hidden="true" />
}

/* =========================
   MUSIC PLAYER
   ========================= */
function MusicPlayer() {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [volume, setVolume] = useState(0.7)
  const hasSource = Boolean(MUSIC.src)

  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume
  }, [volume])

  useEffect(() => {
    const audio = audioRef.current
    if (!audio || !hasSource) return

    let cancelled = false

    const tryPlay = async () => {
      try {
        await audio.play()
        if (!cancelled) setPlaying(true)
        return true
      } catch {
        return false
      }
    }

    const startOnFirstInteraction = async () => {
      const ok = await tryPlay()
      if (ok) {
        window.removeEventListener('pointerdown', startOnFirstInteraction)
        window.removeEventListener('keydown', startOnFirstInteraction)
        window.removeEventListener('touchstart', startOnFirstInteraction)
      }
    }

    // Tentative de lecture automatique à l'ouverture du lien.
    tryPlay().then((ok) => {
      if (!ok && !cancelled) {
        // Si le navigateur bloque l'autoplay, on lance à la première interaction.
        window.addEventListener('pointerdown', startOnFirstInteraction)
        window.addEventListener('keydown', startOnFirstInteraction)
        window.addEventListener('touchstart', startOnFirstInteraction)
      }
    })

    return () => {
      cancelled = true
      window.removeEventListener('pointerdown', startOnFirstInteraction)
      window.removeEventListener('keydown', startOnFirstInteraction)
      window.removeEventListener('touchstart', startOnFirstInteraction)
    }
  }, [hasSource])

  const toggle = async () => {
    const audio = audioRef.current
    if (!audio || !hasSource) return
    if (playing) {
      audio.pause()
      setPlaying(false)
    } else {
      try {
        await audio.play()
        setPlaying(true)
      } catch {
        setPlaying(false)
      }
    }
  }

  return (
    <div className="music-player">
      <audio ref={audioRef} src={MUSIC.src || undefined} loop preload="auto" onEnded={() => setPlaying(false)} />
      <button
        type="button"
        className={`music-toggle ${playing ? 'is-playing' : ''}`}
        onClick={toggle}
        aria-label={playing ? 'Mettre la musique en pause' : 'Lancer la musique'}
        title={hasSource ? (playing ? 'Pause' : 'Lecture') : 'Ajoute une musique dans src/config.js'}
      >
        <span className="music-icon" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <span className="music-label">{hasSource ? (playing ? 'Pause' : MUSIC.label) : 'Musique'}</span>
      </button>
      <label className="music-volume" aria-label="Volume de la musique">
        <input
          type="range"
          min="0"
          max="1"
          step="0.05"
          value={volume}
          onChange={(e) => setVolume(Number(e.target.value))}
        />
      </label>
    </div>
  )
}


/* =========================
   HERO
   ========================= */
function Hero() {
  return (
    <header className="hero" id="accueil">
      <div className="hero-inner">
        <motion.p
          className="eyebrow hero-eyebrow"
          initial={{ opacity: 0, y: -18, letterSpacing: '0.12em' }}
          animate={{ opacity: 1, y: 0, letterSpacing: '0.42em' }}
          transition={{ duration: 1.2, ease: easeLux }}
        >
          <span className="eyebrow-line" />
          <span>{HERO.eyebrow}</span>
          <span className="eyebrow-line" />
        </motion.p>

        <div className="hero-title-block">
          <motion.p
            className="hero-title-top"
            initial={{ opacity: 0, y: 40, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1.1, delay: 0.25, ease: easeLux }}
          >
            {HERO.title}
          </motion.p>
          <motion.h1
            className="hero-title-main"
            initial={{ opacity: 0, y: 60, filter: 'blur(12px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1.2, delay: 0.45, ease: easeLux }}
          >
            {HERO.titleLine2}
          </motion.h1>
          <motion.div
            className="hero-rule"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.95, ease: easeLux }}
          />
        </div>

        <motion.p
          className="hero-name"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.05, ease: easeLux }}
        >
          {RECIPIENT.fullName}
        </motion.p>

        <motion.p
          className="hero-subline"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.25, ease: easeLux }}
        >
          {RECIPIENT.titleLine}
          <br />
          <span className="hero-subline-accent">{RECIPIENT.titleLine2}</span>
        </motion.p>

        <motion.div
          className="hero-date"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 1.5, ease: easeLux }}
        >
          <span className="hero-date-line" aria-hidden="true" />
          <span className="hero-date-text">{SITE.dateLabel}</span>
          <span className="hero-date-line" aria-hidden="true" />
        </motion.div>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.75, ease: easeLux }}
        >
          <a className="btn-luxury" href="#coeur">
            <span>{HERO.cta}</span>
            <svg className="btn-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </motion.div>
      </div>

      <motion.a
        className="scroll-cue"
        href="#coeur"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
        aria-label="Descendre vers la surprise"
      >
        <span className="scroll-cue-label">Défiler</span>
        <span className="scroll-cue-line">
          <span className="scroll-cue-dot" />
        </span>
      </motion.a>
    </header>
  )
}

/* =========================
   HEART NOTE
   ========================= */
function HeartNoteSection({ onCelebrate }) {
  const [note, setNote] = useState('')
  const [pulseKey, setPulseKey] = useState(0)
  const noteRef = useRef(null)

  const handleClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = rect.left + rect.width / 2
    const y = rect.top + rect.height / 2
    onCelebrate({ x, y, count: 140 })
    setNote((prev) => pickDifferent(LOVE_NOTES, prev))
    setPulseKey((k) => k + 1)
  }

  useEffect(() => {
    if (!note) return
    noteRef.current?.scrollIntoView?.({ behavior: 'smooth', block: 'nearest' })
  }, [note])

  return (
    <section className="section section-heart" id="coeur">
      <div className="container">
        <SectionHeading kicker={HEART_NOTE.kicker} title={HEART_NOTE.title} />

        <Reveal delay={0.12}>
          <div className="lux-card heart-card">
            <div className="lux-card-glow" aria-hidden="true" />
            <div className="heart-card-top">
              <span className="ornament-line" />
              <span className="ornament-gem" aria-hidden="true">✦</span>
              <span className="ornament-line" />
            </div>

            <p className="heart-card-to">{HEART_NOTE.cardTo}</p>
            <p className="heart-greeting">{HEART_NOTE.greeting}</p>

            <div className="heart-paragraphs">
              {HEART_NOTE.paragraphs.map((text, i) => (
                <p key={i} className="heart-paragraph">{text}</p>
              ))}
            </div>

            <div className="heart-signature-block">
              <p className="heart-closing">{HEART_NOTE.closing}</p>
              <p className="heart-from">{HEART_NOTE.from}</p>
            </div>

            <div className="heart-action">
              <motion.button
                type="button"
                className={`btn-soft ${pulseKey > 0 ? 'is-pulsing' : ''}`}
                onClick={handleClick}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                key={pulseKey}
              >
                <span className="btn-soft-icon" aria-hidden="true">♥</span>
                <span>{HEART_NOTE.button}</span>
              </motion.button>
              <p className="heart-action-hint">Clique pour une petite pluie d'amour</p>
            </div>

            <AnimatePresence mode="wait">
              {note && (
                <motion.div
                  key={note}
                  ref={noteRef}
                  className="love-note"
                  initial={{ opacity: 0, y: 14, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.98 }}
                  transition={{ duration: 0.55, ease: easeLux }}
                >
                  <span className="love-note-mark" aria-hidden="true">“</span>
                  <p>{note}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}


/* =========================
   GALLERY
   ========================= */
function GallerySection() {
  return (
    <section className="section section-gallery" id="souvenirs">
      <div className="container">
        <SectionHeading kicker={GALLERY.kicker} title={GALLERY.title} subtitle={GALLERY.subtitle} />

        <div className="gallery-grid">
          {GALLERY.items.map((item, i) => (
            <Reveal key={`${item.caption}-${i}`} delay={i * 0.08} className="gallery-reveal">
              <motion.figure className="polaroid" whileHover={{ y: -8, rotate: i % 2 === 0 ? -1.2 : 1.2 }} transition={{ type: 'spring', stiffness: 220, damping: 20 }}>
                <div className="polaroid-media">
                  {item.src ? (
                    <img src={item.src} alt={item.caption || `Souvenir ${i + 1}`} loading="lazy" />
                  ) : (
                    <div className="polaroid-placeholder">
                      <div className="polaroid-placeholder-inner">
                        <span className="polaroid-placeholder-icon" aria-hidden="true">
                          <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                            <path d="M4 7h3l1.2-2h7.6L17 7h3a1 1 0 0 1 1 1v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a1 1 0 0 1 1-1Z" stroke="currentColor" strokeWidth="1.2" />
                            <circle cx="12" cy="13" r="3.2" stroke="currentColor" strokeWidth="1.2" />
                          </svg>
                        </span>
                        <span className="polaroid-placeholder-title">Ajoute ta photo</span>
                        <span className="polaroid-placeholder-text">dans <code>public/photos</code></span>
                      </div>
                    </div>
                  )}
                </div>
                <figcaption className="polaroid-caption">{item.caption}</figcaption>
              </motion.figure>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <p className="gallery-note">
            Astuce : remplace les images dans <code>src/config.js</code> (section <code>GALLERY</code>) pour afficher tes propres souvenirs.
          </p>
        </Reveal>
      </div>
    </section>
  )
}

/* =========================
   LETTER / ENVELOPE
   ========================= */
function LetterSection() {
  const [open, setOpen] = useState(false)

  return (
    <section className="section section-letter" id="lettre">
      <div className="container">
        <SectionHeading kicker={LETTER.kicker} title={LETTER.title} />

        <Reveal delay={0.1}>
          <div className="envelope-scene">
            <button
              type="button"
              className={`envelope ${open ? 'is-open' : ''}`}
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? 'Refermer la lettre' : 'Ouvrir la lettre'}
            >
              <div className="envelope-shadow" aria-hidden="true" />
              <div className="envelope-back" aria-hidden="true">
                <div className="envelope-back-inner" />
              </div>
              <div className="envelope-letter-preview" aria-hidden="true">
                <div className="preview-lines">
                  <span />
                  <span />
                  <span />
                  <span className="short" />
                </div>
              </div>
              <div className="envelope-front" aria-hidden="true">
                <div className="envelope-front-left" />
                <div className="envelope-front-right" />
                <div className="envelope-front-bottom" />
              </div>
              <div className="envelope-flap" aria-hidden="true">
                <div className="envelope-flap-inner" />
              </div>
              <div className="envelope-seal" aria-hidden="true">
                <span className="envelope-seal-heart">♥</span>
              </div>
              <div className="envelope-labels">
                <span className="envelope-to">{LETTER.envelopeTo}</span>
                <span className="envelope-from">{LETTER.envelopeFrom}</span>
              </div>
            </button>
            <p className="envelope-hint">{open ? 'Clique sur l’enveloppe pour la refermer' : 'Clique sur l’enveloppe pour l’ouvrir'}</p>
          </div>
        </Reveal>

        <AnimatePresence>
          {open && (
            <motion.div
              className="letter-paper-wrap"
              initial={{ opacity: 0, y: 30, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: 20, height: 0 }}
              transition={{ duration: 0.9, ease: easeLux }}
            >
              <div className="letter-paper">
                <div className="letter-paper-top">
                  <span className="paper-ornament-line" />
                  <span className="paper-ornament-gem">❦</span>
                  <span className="paper-ornament-line" />
                </div>
                {LETTER.body.map((p, i) => (
                  <motion.p
                    key={i}
                    className={`letter-paragraph ${i === 0 ? 'is-greeting' : ''}`}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.15 + i * 0.12, ease: easeLux }}
                  >
                    {p}
                  </motion.p>
                ))}
                <motion.div
                  className="letter-signature"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.7 }}
                >
                  <p className="letter-signature-text">{LETTER.signature}</p>
                  <p className="letter-signature-name">{LETTER.signatureName}</p>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}


/* =========================
   CAKE / WISH
   ========================= */
function CakeSection({ onCelebrate }) {
  const [blown, setBlown] = useState(false)
  const [wishMade, setWishMade] = useState(false)

  const handleWish = (e) => {
    if (!blown) {
      const rect = e.currentTarget.getBoundingClientRect()
      onCelebrate({ x: rect.left + rect.width / 2, y: rect.top, count: 160 })
      setBlown(true)
      setWishMade(true)
    } else {
      setBlown(false)
    }
  }

  return (
    <section className="section section-cake" id="surprise">
      <div className="container">
        <SectionHeading kicker={CAKE.kicker} title={CAKE.title} subtitle={CAKE.subtitle} />

        <Reveal delay={0.1}>
          <div className="cake-stage">
            <div className="cake-aura" aria-hidden="true" />
            <div className={`cake ${blown ? 'is-blown' : ''}`} role="img" aria-label="Gâteau d'anniversaire élégant avec des bougies">
              <div className="cake-plate" />
              <div className="cake-tier cake-tier-bottom">
                <div className="cake-icing-drips">
                  <span /><span /><span /><span /><span />
                </div>
              </div>
              <div className="cake-tier cake-tier-top">
                <div className="cake-top-shine" />
              </div>
              <div className="cake-candles">
                {[0, 1, 2, 3, 4].map((i) => (
                  <div className="candle" key={i} style={{ '--i': i }}>
                    <div className="candle-flame-wrap">
                      <span className="candle-flame" />
                      <span className="candle-glow" />
                      <span className="candle-smoke candle-smoke-a" />
                      <span className="candle-smoke candle-smoke-b" />
                    </div>
                    <div className="candle-stick">
                      <span className="candle-stripe" />
                    </div>
                  </div>
                ))}
              </div>
              <div className="cake-decor cake-decor-left">❀</div>
              <div className="cake-decor cake-decor-right">❀</div>
            </div>

            <div className="cake-actions">
              <motion.button
                type="button"
                className="btn-luxury btn-luxury-primary"
                onClick={handleWish}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <span>{blown ? CAKE.blownButton : CAKE.button}</span>
              </motion.button>
            </div>

            <AnimatePresence>
              {wishMade && (
                <motion.p
                  className="cake-wish-message"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.8, ease: easeLux }}
                >
                  {CAKE.afterWish}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

/* =========================
   FINALE
   ========================= */
function FinaleSection() {
  return (
    <section className="section section-finale" id="finale">
      <div className="finale-glow finale-glow-a" aria-hidden="true" />
      <div className="finale-glow finale-glow-b" aria-hidden="true" />
      <div className="container finale-inner">
        <Reveal>
          <p className="section-kicker">AVEC TOUT MON AMOUR</p>
        </Reveal>
        <Reveal delay={0.1}>
          <h2 className="finale-title">{FINALE.title}</h2>
        </Reveal>
        <Reveal delay={0.2}>
          <p className="finale-message">{FINALE.message}</p>
        </Reveal>
        <Reveal delay={0.32}>
          <div className="finale-signature">
            <span className="finale-signature-line" aria-hidden="true" />
            <p className="finale-signature-text">{FINALE.signature}</p>
            <span className="finale-signature-line" aria-hidden="true" />
          </div>
        </Reveal>
        <Reveal delay={0.4}>
          <p className="finale-date">{SITE.dateSignature}</p>
        </Reveal>
      </div>
    </section>
  )
}

/* =========================
   APP
   ========================= */
export default function App() {
  const [confettiBurst, setConfettiBurst] = useState(null)

  const celebrate = useCallback((payload = {}) => {
    setConfettiBurst({ id: Date.now() + Math.random(), ...payload })
  }, [])

  useEffect(() => {
    const t = setTimeout(() => celebrate({ x: window.innerWidth * 0.5, y: window.innerHeight * 0.32, count: 120 }), 1400)
    return () => clearTimeout(t)
  }, [celebrate])

  return (
    <div className="app">
      <AmbientBackground />
      <ConfettiCanvas burst={confettiBurst} />
      <HeartBurst burst={confettiBurst} />
      <MusicPlayer />

      <main>
        <Hero />
        <HeartNoteSection onCelebrate={celebrate} />
        <GallerySection />
        <LetterSection />
        <CakeSection onCelebrate={celebrate} />
        <FinaleSection />
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <p className="footer-brand">Pour Dr {RECIPIENT.shortName}</p>
          <p className="footer-text">{SENDER.footer}</p>
        </div>
      </footer>
    </div>
  )
}

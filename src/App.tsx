import { FormEvent, useEffect, useRef, useState } from 'react';

// ── Floating code tokens ─────────────────────────────────────
const CODE_FLOATS = [
  { text: 'const',    x: '5%',  y: '15%', delay: 0    },
  { text: '=>',       x: '88%', y: '20%', delay: 1.1  },
  { text: 'async',   x: '3%',  y: '58%', delay: 0.7  },
  { text: '{ }',     x: '91%', y: '54%', delay: 0.3  },
  { text: '//',      x: '11%', y: '36%', delay: 1.5  },
  { text: 'return',  x: '83%', y: '68%', delay: 0.5  },
  { text: '</>',     x: '7%',  y: '78%', delay: 1.9  },
  { text: '[ ]',     x: '79%', y: '10%', delay: 1.3  },
  { text: '===',     x: '18%', y: '7%',  delay: 2.2  },
  { text: 'await',   x: '75%', y: '83%', delay: 1.7  },
  { text: '()',      x: '2%',  y: '88%', delay: 0.9  },
  { text: 'import',  x: '90%', y: '37%', delay: 2.5  },
];

// ── Services ─────────────────────────────────────────────────
const SERVICES = [
  {
    num: '01',
    title: 'Desarrollo de Software',
    desc: 'Aplicaciones web y móviles hechas para escalar. Desde el primer commit hasta producción — código limpio, arquitectura sólida y sin deuda técnica.',
  },
  {
    num: '02',
    title: 'Business Analytics',
    desc: 'Tus datos ya valen más de lo que crees. Los convertimos en dashboards en tiempo real y reportes que eliminan la intuición y aceleran decisiones.',
  },
  {
    num: '03',
    title: 'Automatización de Procesos',
    desc: 'Cada proceso manual es un costo oculto. Lo identificamos, lo automatizamos y liberamos a tu equipo para el trabajo que sí genera valor real.',
  },
  {
    num: '04',
    title: 'Integraciones Empresariales',
    desc: '¿Tus herramientas no se hablan? Las conectamos. APIs, ERPs, CRMs, plataformas externas — todo en un ecosistema que funciona como uno solo.',
  },
];

// ── Why ───────────────────────────────────────────────────────
const REASONS = [
  {
    num: '01',
    title: 'Sin excusas, solo resultados',
    desc: 'Definimos entregables claros desde el día uno. Si algo no funciona, lo decimos. Si algo puede mejorar, lo hacemos — sin rodeos.',
  },
  {
    num: '02',
    title: 'Velocidad desde la semana uno',
    desc: 'No esperamos terminar todo para mostrarte algo. Cada sprint tiene valor visible. Ves el progreso, no solo facturas.',
  },
  {
    num: '03',
    title: 'Tecnología que escala contigo',
    desc: 'Lo que construimos hoy sigue siendo útil en tres años. Decisiones técnicas pensadas para tu crecimiento, no para el nuestro.',
  },
];

// ── WhatsApp icon ─────────────────────────────────────────────
function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  );
}

// ── Component ─────────────────────────────────────────────────
function App() {
  const [menuOpen,   setMenuOpen]   = useState(false);
  const [scrolled,   setScrolled]   = useState(false);
  const [heroAnim,   setHeroAnim]   = useState({ opacity: 1, scale: 1 });
  const [form,       setForm]       = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const yr = document.getElementById('yr');
    if (yr) yr.textContent = String(new Date().getFullYear());

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('revealed');
            observer.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
    );
    document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el));

    const onScroll = () => {
      const sy = window.scrollY;
      setScrolled(sy > 50);
      const vh = window.innerHeight;
      const progress = Math.max(0, Math.min(1, sy / (vh * 0.55)));
      setHeroAnim({
        opacity: Math.max(0, 1 - progress * 1.3),
        scale: 1 + progress * 0.055,
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    const onMouseMove = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`;
        cursorRef.current.style.top  = `${e.clientY}px`;
      }
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus('sending');
    // TODO: conectar a la API de envío de correo
    // Ejemplo: await fetch('/api/contact', { method: 'POST', body: JSON.stringify(form) })
    await new Promise(r => setTimeout(r, 1200)); // simulación temporal
    setFormStatus('sent');
  };

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <div className="cursor-rgb" ref={cursorRef} aria-hidden="true" />

      {/* ── Header ─────────────────────────────────── */}
      <header className={`header ${scrolled ? 'header--scrolled' : ''}`}>
        <div className="container header-inner">
          <a href="/" className="logo" aria-label="CTRLXCORE inicio">
            <img src="/logo.png" alt="" width="30" height="30" />
            <span>CTRLXCORE</span>
          </a>

          <nav className={`nav ${menuOpen ? 'nav--open' : ''}`} aria-label="Navegación principal">
            <a href="#servicios" onClick={closeMenu}>Servicios</a>
            <a href="#nosotros"  onClick={closeMenu}>Nosotros</a>
            <a href="#contacto"  onClick={closeMenu}>Contacto</a>
            <a href="#" onClick={closeMenu} className="nav-portal" target="_blank" rel="noopener noreferrer">Portal</a>
          </nav>

          <div className="header-right">
            <a href="#contacto" className="btn btn--accent header-cta">Iniciar proyecto</a>
            <button
              className={`hamburger ${menuOpen ? 'hamburger--open' : ''}`}
              aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(v => !v)}
            >
              <span /><span /><span />
            </button>
          </div>
        </div>
      </header>

      {/* ── Hero ───────────────────────────────────── */}
      <section className="hero" id="inicio">
        <div className="hero-floats" aria-hidden="true">
          {CODE_FLOATS.map((f, i) => (
            <span key={i} className="hero-float"
              style={{ left: f.x, top: f.y, '--float-delay': `${f.delay}s` } as React.CSSProperties}>
              {f.text}
            </span>
          ))}
        </div>

        <div className="hero-crt" aria-hidden="true">
          <div className="crt-frame" />
          <div className="crt-corner crt-corner--tl" />
          <div className="crt-corner crt-corner--tr" />
          <div className="crt-corner crt-corner--bl" />
          <div className="crt-corner crt-corner--br" />
          <div className="crt-scanlines" />
          <div className="crt-vignette" />
          <div className="crt-sweep" />
        </div>

        <div className="container hero-inner"
          style={{ opacity: heroAnim.opacity, transform: `scale(${heroAnim.scale})` }}>

          <p className="eyebrow hero-eyebrow">Software Development Studio</p>

          <h1 className="hero-title">
            Tecnología<br />
            <em>a tu medida.</em>
          </h1>

          <p className="hero-sub">
            Tu negocio tiene problemas que el software genérico no resuelve.
            Nosotros construimos la solución exacta — desde cero, para ti.
          </p>

          <div className="hero-actions">
            <a href="#servicios" className="btn btn--outline">Ver servicios</a>
            <a href="#contacto"  className="btn btn--accent">
              Iniciar proyecto
              <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
                <path d="M2.5 7.5H12.5M8 3L12.5 7.5L8 12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>

        <div className="hero-rule" aria-hidden="true" />
      </section>

      {/* ── Services ───────────────────────────────── */}
      <section className="section" id="servicios">
        <div className="container">
          <header className="section-head" data-reveal>
            <p className="eyebrow">Servicios</p>
            <h2 className="section-title">Lo que<br />construimos</h2>
          </header>

          <div className="services-list">
            {SERVICES.map((s, i) => (
              <article className="service-row" key={s.num} data-reveal
                style={{ '--delay': `${i * 80}ms` } as React.CSSProperties}>
                <span className="service-num">{s.num}</span>
                <h3 className="service-title">{s.title}</h3>
                <p className="service-desc">{s.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Statement ──────────────────────────────── */}
      <section className="statement" id="nosotros">
        <div className="container">
          <blockquote className="statement-quote" data-reveal>
            "No somos una agencia. Somos el equipo técnico
            que tu empresa necesitaba desde el principio."
          </blockquote>
          <p className="statement-attr" data-reveal>— Ctrl X Core</p>
        </div>
      </section>

      {/* ── Why ────────────────────────────────────── */}
      <section className="section">
        <div className="container">
          <header className="section-head" data-reveal>
            <p className="eyebrow">Por qué elegirnos</p>
            <h2 className="section-title">Cómo<br />trabajamos</h2>
          </header>

          <div className="why-grid">
            {REASONS.map((r, i) => (
              <div className="why-item" key={r.num} data-reveal
                style={{ '--delay': `${i * 90}ms` } as React.CSSProperties}>
                <span className="why-num">{r.num}</span>
                <h3 className="why-title">{r.title}</h3>
                <p className="why-desc">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Contact ────────────────────────────────── */}
      <section className="contact-section" id="contacto">
        <div className="container contact-grid">

          {/* Left — copy + WhatsApp */}
          <div className="contact-copy" data-reveal>
            <p className="eyebrow">Contacto</p>
            <h2 className="contact-title">
              ¿Tu proyecto merece<br />
              <em>una solución real?</em>
            </h2>
            <p className="contact-sub">
              Cuéntanos qué necesitas. Respondemos en menos de 24 horas —
              sin formularios interminables, sin reuniones innecesarias.
            </p>

            <a
              href="https://wa.me/18094995583?text=Hola%2C%20me%20interesa%20hablar%20sobre%20un%20proyecto."
              className="btn btn--whatsapp"
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon />
              Escribir por WhatsApp
            </a>

            <p className="contact-or">o completa el formulario</p>
          </div>

          {/* Right — form */}
          <div className="contact-form-wrap" data-reveal
            style={{ '--delay': '140ms' } as React.CSSProperties}>

            {formStatus === 'sent' ? (
              <div className="form-success">
                <span className="form-success-icon">✓</span>
                <p className="form-success-title">Mensaje enviado</p>
                <p className="form-success-sub">Te contactamos pronto. Gracias por confiar en nosotros.</p>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="form-field">
                  <label htmlFor="name">Nombre</label>
                  <input
                    id="name" name="name" type="text" required
                    placeholder="Tu nombre"
                    value={form.name}
                    onChange={handleChange}
                    disabled={formStatus === 'sending'}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="email">Correo electrónico</label>
                  <input
                    id="email" name="email" type="email" required
                    placeholder="tu@empresa.com"
                    value={form.email}
                    onChange={handleChange}
                    disabled={formStatus === 'sending'}
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="message">¿En qué te ayudamos?</label>
                  <textarea
                    id="message" name="message" required rows={5}
                    placeholder="Cuéntanos sobre tu proyecto, el problema que quieres resolver o la idea que tienes..."
                    value={form.message}
                    onChange={handleChange}
                    disabled={formStatus === 'sending'}
                  />
                </div>

                {formStatus === 'error' && (
                  <p className="form-error">Ocurrió un error. Intenta nuevamente o escríbenos por WhatsApp.</p>
                )}

                <button
                  type="submit"
                  className="btn btn--accent btn--full"
                  disabled={formStatus === 'sending'}
                >
                  {formStatus === 'sending' ? 'Enviando...' : 'Enviar mensaje'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ── Footer ─────────────────────────────────── */}
      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-brand">
            <img src="/logo.png" alt="" width="26" height="26" />
            <span>CTRLXCORE</span>
          </div>
          <p className="footer-copy">© <span id="yr" /> CTRLXCORE — Todos los derechos reservados</p>
          <a href="https://wa.me/18094995583" className="footer-tel">+1 (809) 499-5583</a>
        </div>
      </footer>
    </>
  );
}

export default App;

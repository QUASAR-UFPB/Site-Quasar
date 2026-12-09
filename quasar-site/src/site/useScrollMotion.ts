import { useCallback, useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from 'gsap'
import { CustomEase } from 'gsap/CustomEase'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollSmoother } from 'gsap/ScrollSmoother'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'

gsap.registerPlugin(useGSAP, CustomEase, ScrollTrigger, ScrollSmoother, ScrollToPlugin)

const curvaRealce = CustomEase.create('realceHover', '0.4,0,0.2,1')

function vincularRealceAoPonteiro(alvo: HTMLElement, transicoes: gsap.core.Tween[], signal: AbortSignal) {
  const atualizarRealce = (evento: PointerEvent) => {
    if (evento.pointerType === 'touch') return
    const saiu = evento.type === 'pointerleave'
    for (const transicao of transicoes) transicao.reversed(saiu).resume()
  }
  alvo.addEventListener('pointerenter', atualizarRealce, { signal })
  alvo.addEventListener('pointerleave', atualizarRealce, { signal })
}

function alturaTopo() {
  return document.querySelector<HTMLElement>('.topbar')?.getBoundingClientRect().height ?? 76
}

function topoNoLayout(el: HTMLElement) {
  let topo = 0
  for (let atual: HTMLElement | null = el; atual && atual.id !== 'smooth-content'; atual = atual.offsetParent as HTMLElement | null) {
    topo += atual.offsetTop
  }
  return topo
}

export function useScrollMotion(secoes: string[], formatoMembros: 'lista' | 'grade', sobreComFoto: boolean) {
  const raiz = useRef<HTMLDivElement>(null)
  const smoother = useRef<ScrollSmoother | null>(null)
  const focoProgramatico = useRef(false)
  const rolandoProgramatico = useRef(false)
  const [ativa, setAtiva] = useState<string | null>(null)

  const { contextSafe } = useGSAP(() => {
    const el = raiz.current
    if (!el) return

    const topo = el.querySelector<HTMLElement>('.topbar')
    let ultimoOffset = -1
    const medirTopo = () => {
      const novoOffset = Math.round(alturaTopo())
      if (novoOffset === ultimoOffset) return
      ultimoOffset = novoOffset
      el.style.setProperty('--offset', `${novoOffset}px`)
      ScrollTrigger.refresh()
    }
    medirTopo()
    const observador = typeof ResizeObserver === 'function' ? new ResizeObserver(medirTopo) : null
    if (topo) observador?.observe(topo)

    smoother.current = ScrollSmoother.create({
      wrapper: '#smooth-wrapper',
      content: '#smooth-content',
      smooth: 1.2,
      effects: true,
      onFocusIn: () => (focoProgramatico.current ? false : undefined),
    })

    if (topo) {
      const fimTransparencia = () => `bottom top+=${alturaTopo() + 48}`
      const atualizarTopo = (trigger: ScrollTrigger) => {
        topo.toggleAttribute('data-rolado', trigger.progress > 0)
      }
      ScrollTrigger.create({
        trigger: '#inicio',
        start: fimTransparencia,
        end: 'max',
        onUpdate: atualizarTopo,
        onRefresh: atualizarTopo,
      })
    }

    ScrollTrigger.create({
      trigger: '#inicio',
      start: 'top 45%',
      end: 'bottom 45%',
      onToggle: (self) => {
        if (self.isActive && !rolandoProgramatico.current) setAtiva(null)
      },
    })

    secoes.forEach((id) => {
      ScrollTrigger.create({
        trigger: `#${id}`,
        start: 'top 45%',
        end: 'bottom 45%',
        onToggle: (self) => {
          if (self.isActive && !rolandoProgramatico.current) setAtiva(id)
        },
      })
    })

    const media = gsap.matchMedia()
    media.add('(any-hover: hover) and (any-pointer: fine)', () => {
      const eventos = new AbortController()
      const opcoesRealce = { ease: curvaRealce, paused: true }

      el.querySelectorAll<HTMLElement>('.membro').forEach((perfil) => {
        const cartao = perfil.querySelector<HTMLElement>('.membro-cartao')
        const moldura = perfil.querySelector<HTMLElement>('.membro-midia')
        if (!cartao || !moldura) return

        gsap.set(moldura, { '--escala-hover-retrato': 1, '--realce-hover-retrato': 0 })
        const transicoes = [
          gsap.to(cartao, {
            ...opcoesRealce,
            y: -8,
            duration: 0.3,
          }),
          gsap.to(moldura, {
            ...opcoesRealce,
            '--escala-hover-retrato': 1.1,
            duration: 0.7,
          }),
          gsap.to(moldura, {
            ...opcoesRealce,
            '--realce-hover-retrato': 1,
            duration: 0.5,
          }),
        ]
        vincularRealceAoPonteiro(perfil, transicoes, eventos.signal)
      })

      el.querySelectorAll<HTMLAnchorElement>('.assinatura a').forEach((link) => {
        const logo = link.querySelector<HTMLImageElement>('.assinatura-logo img')
        if (!logo) return

        const ampliacao = gsap.to(logo, { ...opcoesRealce, scale: 1.08, duration: 0.85 })
        vincularRealceAoPonteiro(link, [ampliacao], eventos.signal)
      })

      el.querySelectorAll<HTMLAnchorElement>('.contato-canais a').forEach((link) => {
        const logo = link.querySelector<SVGSVGElement>('.contato-logo')
        if (!logo) return

        const ampliacao = gsap.to(logo, { ...opcoesRealce, scale: 1.16, duration: 0.45 })
        vincularRealceAoPonteiro(link, [ampliacao], eventos.signal)
      })

      el.querySelectorAll<HTMLAnchorElement>('.hero-cta').forEach((cta) => {
        const linha = cta.querySelector<HTMLElement>('.hero-cta-linha')
        const seta = cta.querySelector<SVGSVGElement>('.icon')
        if (!linha || !seta) return

        gsap.set(linha, { scaleX: 0, transformOrigin: 'left center' })
        const transicoes = [
          gsap.to(linha, { ...opcoesRealce, scaleX: 1, duration: 0.42 }),
          gsap.to(seta, { ...opcoesRealce, y: 4, duration: 0.34 }),
        ]
        vincularRealceAoPonteiro(cta, transicoes, eventos.signal)
      })

      return () => eventos.abort()
    })

    el.querySelectorAll<HTMLElement>('.sobre-destaque').forEach((trecho) => {
      gsap.fromTo(trecho, { '--progresso-marca-texto': '0%' }, {
        '--progresso-marca-texto': '100%',
        ease: 'none',
        scrollTrigger: {
          trigger: trecho,
          start: 'clamp(top 88%)',
          end: 'clamp(bottom 54%)',
          scrub: true,
        },
      })
    })

    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('[data-intro]', {
        y: 24,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.09,
        delay: 0.08,
        clearProps: 'transform,opacity',
      })

      el.querySelectorAll<HTMLElement>('.liga h2').forEach((titulo) => {
        gsap.from(titulo, {
          y: 22,
          opacity: 0,
          duration: 0.65,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: titulo,
            start: 'clamp(top 86%)',
            once: true,
          },
        })
      })

      el.querySelectorAll<HTMLElement>('.liga h2').forEach((titulo) => {
        gsap.fromTo(
          titulo,
          { '--progresso-risco': 0 },
          {
            '--progresso-risco': 1,
            ease: 'none',
            scrollTrigger: {
              trigger: titulo,
              start: 'clamp(top 92%)',
              end: 'clamp(top 62%)',
              scrub: 0.4,
            },
          },
        )
      })

      const revelados = gsap.utils.toArray<HTMLElement>('[data-reveal]', el)
      if (revelados.length > 0) {
        gsap.set(revelados, { opacity: 0, y: 24 })
        ScrollTrigger.batch(revelados, {
          start: 'top 84%',
          once: true,
          onEnter: (lote) => {
            gsap.to(lote, {
              opacity: 1,
              y: 0,
              duration: 0.65,
              stagger: 0.08,
              ease: 'power3.out',
              overwrite: 'auto',
              clearProps: 'transform,opacity',
            })
          },
        })
      }

      el.querySelectorAll<HTMLElement>('.membro').forEach((perfil) => {
        gsap.from(perfil, {
          opacity: 0.2,
          duration: 0.5,
          ease: 'power2.out',
          clearProps: 'opacity',
          scrollTrigger: {
            trigger: perfil,
            start: 'clamp(top 84%)',
            once: true,
          },
        })
      })

      el.querySelectorAll<HTMLImageElement>('.membro .membro-midia img').forEach((retrato) => {
        const revelarComRecorte = retrato.hasAttribute('data-revelar-retrato')
        gsap.fromTo(retrato, {
          '--escala-entrada-retrato': 0.94,
          ...(revelarComRecorte && { clipPath: 'inset(0% 0% 100% 0%)' }),
        }, {
          '--escala-entrada-retrato': 1,
          ...(revelarComRecorte && { clipPath: 'inset(0% 0% 0% 0%)' }),
          clearProps: '--escala-entrada-retrato,clipPath',
          duration: 1.05,
          ease: 'sine.inOut',
          scrollTrigger: {
            trigger: retrato.parentElement ?? retrato,
            start: 'clamp(top 78%)',
            once: true,
          },
        })
      })

      const marca = el.querySelector<HTMLElement>('.lateq--hero')
      if (!marca) return

      const atualizarBrilho = ({ isActive }: ScrollTrigger) => {
        marca.toggleAttribute('data-brilho-ativo', isActive && !document.hidden)
      }
      const pulso = ScrollTrigger.create({
        trigger: marca,
        start: 'top bottom',
        end: 'bottom top',
        onToggle: atualizarBrilho,
        onRefresh: atualizarBrilho,
      })
      const atualizarVisibilidade = () => atualizarBrilho(pulso)
      document.addEventListener('visibilitychange', atualizarVisibilidade)

      return () => {
        document.removeEventListener('visibilitychange', atualizarVisibilidade)
        marca.removeAttribute('data-brilho-ativo')
      }
    })

    return () => {
      observador?.disconnect()
      topo?.removeAttribute('data-rolado')
      rolandoProgramatico.current = false
      smoother.current = null
    }
  }, { scope: raiz, dependencies: [secoes], revertOnUpdate: true })

  useGSAP(() => {
    const sobre = raiz.current?.querySelector<HTMLElement>('#sobre')
    const foto = sobre?.querySelector<HTMLImageElement>('[data-sobre-foto]')
    if (!sobre || !foto) return

    const media = gsap.matchMedia(sobre)
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(foto, { yPercent: -2.5 }, {
        yPercent: 2.5,
        ease: 'none',
        scrollTrigger: { trigger: sobre, start: 'top bottom', end: 'bottom top', scrub: true },
      })
    })
    return () => media.revert()
  }, { dependencies: [sobreComFoto], revertOnUpdate: true })

  useGSAP(() => {
    ScrollTrigger.refresh()
  }, { dependencies: [formatoMembros, sobreComFoto] })

  const irPara = useCallback((id: string, navegar = true) => {
    const alvo = document.getElementById(id)
    if (!alvo) return
    const focar = () => {
      focoProgramatico.current = true
      alvo.focus({ preventScroll: true })
      focoProgramatico.current = false
    }

    if (smoother.current) {
      const margem = Number.parseFloat(getComputedStyle(alvo).scrollMarginTop)
      const deslocamento = Number.isNaN(margem) ? alturaTopo() : margem
      const destino = Math.min(topoNoLayout(alvo) - deslocamento, ScrollTrigger.maxScroll(window))
      rolandoProgramatico.current = true
      const liberarRolagem = () => {
        rolandoProgramatico.current = false
      }
      contextSafe(() => {
        gsap.to(window, {
          duration: 1.05,
          ease: 'power3.inOut',
          overwrite: true,
          scrollTo: { y: Math.max(0, destino), autoKill: true },
          onComplete: liberarRolagem,
          onInterrupt: liberarRolagem,
        })
      })()
    } else {
      alvo.scrollIntoView?.({ block: 'start' })
    }
    if (navegar) {
      focar()
      window.history.replaceState(null, '', `#${id}`)
    }
  }, [contextSafe])

  return { raiz, ativa, setAtiva, irPara }
}

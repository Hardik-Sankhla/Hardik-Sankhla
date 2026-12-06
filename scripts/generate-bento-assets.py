#!/usr/bin/env python3
"""
Kinetic Bento SVG Asset Generator (Concept 3)
Generates self-contained, zero-JS, dark/light-adaptive SVG assets and static
fallbacks for the GitHub profile README.
"""
from __future__ import annotations

from html import escape
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ASSETS_DIR = ROOT / "assets" / "profile"
TECH_DIR = ASSETS_DIR / "tech"
PROJECTS_DIR = ASSETS_DIR / "projects"

FONT_UI = "'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"
FONT_MONO = "'Fira Code', 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace"

PALETTES = {
    "dark": {
        "canvas": "#09090B",
        "bento": "#18181B",
        "sub": "#121216",
        "border": "#27272A",
        "border_soft": "#3F3F46",
        "text": "#FAFAFA",
        "muted": "#A1A1AA",
        "subtle_text": "#71717A",
        "grad_start": "#8B5CF6",
        "grad_end": "#06B6D4",
        "cyan": "#06B6D4",
        "violet": "#8B5CF6",
        "amber": "#F59E0B",
        "emerald": "#10B981",
        "blue": "#3B82F6",
        "primary_text": "#FAFAFA",
        "ai_text": "#DDD6FE",
        "ml_text": "#FDE68A",
        "exp_fill": "#27272A",
        "exp_stroke": "#3F3F46",
        "exp_text": "#A1A1AA",
        "shadow_opacity": "0.35",
    },
    "light": {
        "canvas": "#FAFAFA",
        "bento": "#FFFFFF",
        "sub": "#F4F4F5",
        "border": "#E4E4E7",
        "border_soft": "#D4D4D8",
        "text": "#09090B",
        "muted": "#71717A",
        "subtle_text": "#52525B",
        "grad_start": "#7C3AED",
        "grad_end": "#0891B2",
        "cyan": "#0891B2",
        "violet": "#7C3AED",
        "amber": "#D97706",
        "emerald": "#059669",
        "blue": "#2563EB",
        "primary_text": "#09090B",
        "ai_text": "#6D28D9",
        "ml_text": "#B45309",
        "exp_fill": "#F4F4F5",
        "exp_stroke": "#E4E4E7",
        "exp_text": "#52525B",
        "shadow_opacity": "0.08",
    },
}


def adaptive_theme_css(include_animations: bool = True) -> str:
    """CSS variables and class bindings supporting dark/light + reduced motion."""
    anim_css = ""
    if include_animations:
        anim_css = """
    @keyframes shimmerSweep {
      0%, 100% { transform: translateX(-220px); opacity: 0.45; }
      50% { transform: translateX(620px); opacity: 0.95; }
    }
    @keyframes breatheGlow {
      0%, 100% { opacity: 0.65; }
      50% { opacity: 1; }
    }
    @keyframes pulseDot {
      0%, 100% { opacity: 0.45; transform: scale(0.92); }
      50% { opacity: 1; transform: scale(1.12); }
    }
    @keyframes cursorBlink {
      0%, 49% { opacity: 1; }
      50%, 100% { opacity: 0; }
    }
    @keyframes borderPulse {
      0%, 100% { opacity: 0.72; }
      50% { opacity: 1; }
    }
    .anim-shimmer { animation: shimmerSweep 6s ease-in-out infinite; }
    .anim-breathe { animation: breatheGlow 4s ease-in-out infinite; }
    .anim-pulse { transform-box: fill-box; transform-origin: center; animation: pulseDot 2.6s ease-in-out infinite; }
    .anim-cursor { animation: cursorBlink 1.1s step-end infinite; }
    .anim-border { animation: borderPulse 6s ease-in-out infinite; }
    @media (prefers-reduced-motion: reduce) {
      .anim-shimmer, .anim-breathe, .anim-pulse, .anim-cursor, .anim-border {
        animation: none !important;
      }
    }"""

    def vars_block(p: dict[str, str]) -> str:
        return (
            f"--canvas: {p['canvas']}; --bento: {p['bento']}; --sub: {p['sub']}; "
            f"--border: {p['border']}; --border-soft: {p['border_soft']}; "
            f"--text: {p['text']}; --muted: {p['muted']}; --subtle-text: {p['subtle_text']}; "
            f"--grad-start: {p['grad_start']}; --grad-end: {p['grad_end']}; "
            f"--cyan: {p['cyan']}; --violet: {p['violet']}; --amber: {p['amber']}; "
            f"--emerald: {p['emerald']}; --blue: {p['blue']}; "
            f"--primary-text: {p['primary_text']}; --ai-text: {p['ai_text']}; "
            f"--ml-text: {p['ml_text']}; --exp-fill: {p['exp_fill']}; "
            f"--exp-stroke: {p['exp_stroke']}; --exp-text: {p['exp_text']};"
        )

    return f"""  <style>
    :root {{
      {vars_block(PALETTES['light'])}
    }}
    @media (prefers-color-scheme: dark) {{
      :root {{
        {vars_block(PALETTES['dark'])}
      }}
    }}
    @media (prefers-color-scheme: light) {{
      :root {{
        {vars_block(PALETTES['light'])}
      }}
    }}
    .bg-canvas {{ fill: var(--canvas); }}
    .bg-bento {{ fill: var(--bento); stroke: var(--border); stroke-width: 1; }}
    .bg-bento-dashed {{ fill: var(--bento); stroke: var(--border-soft); stroke-width: 1; stroke-dasharray: 4 3; }}
    .bg-sub {{ fill: var(--sub); stroke: var(--border); stroke-width: 1; }}
    .text-main {{ fill: var(--text); font-family: {FONT_UI}; }}
    .text-muted {{ fill: var(--muted); font-family: {FONT_UI}; }}
    .text-mono {{ fill: var(--text); font-family: {FONT_MONO}; }}
    .text-mono-muted {{ fill: var(--muted); font-family: {FONT_MONO}; }}
    .divider {{ stroke: var(--border); stroke-width: 1; }}
    .pill-primary-bg {{ fill: url(#grad-pill); stroke: var(--grad-end); stroke-opacity: 0.55; stroke-width: 1; }}
    .pill-primary-txt {{ fill: var(--primary-text); font-family: {FONT_MONO}; font-weight: 600; }}
    .pill-ai-bg {{ fill: var(--violet); fill-opacity: 0.14; stroke: var(--violet); stroke-opacity: 0.50; stroke-width: 1; }}
    .pill-ai-txt {{ fill: var(--ai-text); font-family: {FONT_MONO}; font-weight: 500; }}
    .pill-ml-bg {{ fill: var(--amber); fill-opacity: 0.14; stroke: var(--amber); stroke-opacity: 0.50; stroke-width: 1; }}
    .pill-ml-txt {{ fill: var(--ml-text); font-family: {FONT_MONO}; font-weight: 500; }}
    .pill-exp-bg {{ fill: var(--exp-fill); fill-opacity: 0.65; stroke: var(--exp-stroke); stroke-width: 1; }}
    .pill-exp-txt {{ fill: var(--exp-text); font-family: {FONT_MONO}; font-weight: 500; }}
    .tile-card {{ transition: transform 0.2s ease; }}
    .tile-card:hover {{ transform: translateY(-2px); }}{anim_css}
  </style>"""


def fixed_theme_css(mode: str, include_animations: bool = True) -> str:
    """Explicit single-theme CSS for hero-dark / hero-light assets."""
    p = PALETTES[mode]
    anim_css = ""
    if include_animations:
        anim_css = """
    @keyframes shimmerSweep {
      0%, 100% { transform: translateX(-220px); opacity: 0.45; }
      50% { transform: translateX(620px); opacity: 0.95; }
    }
    @keyframes breatheGlow {
      0%, 100% { opacity: 0.65; }
      50% { opacity: 1; }
    }
    @keyframes pulseDot {
      0%, 100% { opacity: 0.45; transform: scale(0.92); }
      50% { opacity: 1; transform: scale(1.12); }
    }
    @keyframes cursorBlink {
      0%, 49% { opacity: 1; }
      50%, 100% { opacity: 0; }
    }
    @keyframes borderPulse {
      0%, 100% { opacity: 0.72; }
      50% { opacity: 1; }
    }
    .anim-shimmer { animation: shimmerSweep 6s ease-in-out infinite; }
    .anim-breathe { animation: breatheGlow 4s ease-in-out infinite; }
    .anim-pulse { transform-box: fill-box; transform-origin: center; animation: pulseDot 2.6s ease-in-out infinite; }
    .anim-cursor { animation: cursorBlink 1.1s step-end infinite; }
    .anim-border { animation: borderPulse 6s ease-in-out infinite; }
    @media (prefers-reduced-motion: reduce) {
      .anim-shimmer, .anim-breathe, .anim-pulse, .anim-cursor, .anim-border {
        animation: none !important;
      }
    }"""

    return f"""  <style>
    .bg-canvas {{ fill: {p['canvas']}; }}
    .bg-bento {{ fill: {p['bento']}; stroke: {p['border']}; stroke-width: 1; }}
    .bg-sub {{ fill: {p['sub']}; stroke: {p['border']}; stroke-width: 1; }}
    .text-main {{ fill: {p['text']}; font-family: {FONT_UI}; }}
    .text-muted {{ fill: {p['muted']}; font-family: {FONT_UI}; }}
    .text-mono {{ fill: {p['text']}; font-family: {FONT_MONO}; }}
    .text-mono-muted {{ fill: {p['muted']}; font-family: {FONT_MONO}; }}
    .divider {{ stroke: {p['border']}; stroke-width: 1; }}
    .pill-primary-bg {{ fill: url(#grad-pill); stroke: {p['grad_end']}; stroke-opacity: 0.55; stroke-width: 1; }}
    .pill-primary-txt {{ fill: {p['primary_text']}; font-family: {FONT_MONO}; font-weight: 600; }}
    .pill-ai-bg {{ fill: {p['violet']}; fill-opacity: 0.14; stroke: {p['violet']}; stroke-opacity: 0.50; stroke-width: 1; }}
    .pill-ai-txt {{ fill: {p['ai_text']}; font-family: {FONT_MONO}; font-weight: 500; }}
    .pill-ml-bg {{ fill: {p['amber']}; fill-opacity: 0.14; stroke: {p['amber']}; stroke-opacity: 0.50; stroke-width: 1; }}
    .pill-ml-txt {{ fill: {p['ml_text']}; font-family: {FONT_MONO}; font-weight: 500; }}
    .pill-exp-bg {{ fill: {p['exp_fill']}; fill-opacity: 0.65; stroke: {p['exp_stroke']}; stroke-width: 1; }}
    .pill-exp-txt {{ fill: {p['exp_text']}; font-family: {FONT_MONO}; font-weight: 500; }}{anim_css}
  </style>"""


def common_defs(mode: str | None = None, extra_defs: str = "") -> str:
    """Shared SVG gradients and subtle filters."""
    if mode is None:
        v_stop = "#8B5CF6"
        c_stop = "#06B6D4"
    else:
        p = PALETTES[mode]
        v_stop = p["grad_start"]
        c_stop = p["grad_end"]

    extra = f"\n{extra_defs}" if extra_defs else ""
    return f"""  <defs>
    <linearGradient id="grad-accent" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="{v_stop}"/>
      <stop offset="100%" stop-color="{c_stop}"/>
    </linearGradient>
    <linearGradient id="grad-pill" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="{v_stop}" stop-opacity="0.20"/>
      <stop offset="100%" stop-color="{c_stop}" stop-opacity="0.18"/>
    </linearGradient>
    <linearGradient id="grad-shimmer" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="{v_stop}" stop-opacity="0"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.75"/>
      <stop offset="100%" stop-color="{c_stop}" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="hero-glow-violet" cx="22%" cy="32%" r="55%">
      <stop offset="0%" stop-color="{v_stop}" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="{v_stop}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="hero-glow-cyan" cx="76%" cy="72%" r="50%">
      <stop offset="0%" stop-color="{c_stop}" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="{c_stop}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ribbon-grad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="{v_stop}" stop-opacity="0.10"/>
      <stop offset="50%" stop-color="{c_stop}" stop-opacity="0.10"/>
      <stop offset="100%" stop-color="{v_stop}" stop-opacity="0.10"/>
    </linearGradient>{extra}
  </defs>"""


def pill_width(label: str, font_size: float = 10.5) -> int:
    """Compute generous pill width for monospace labels without overflow."""
    return int(round(len(label) * (font_size * 0.62) + 20))


def render_pill(
    x: int,
    y: int,
    label: str,
    tier: str = "exposure",
    height: int = 24,
    font_size: float = 10.5,
) -> tuple[str, int]:
    """Render a consistent pill badge and return (svg_markup, width)."""
    w = pill_width(label, font_size)
    tier_map = {
        "primary": ("pill-primary-bg", "pill-primary-txt"),
        "ai": ("pill-ai-bg", "pill-ai-txt"),
        "ml": ("pill-ml-bg", "pill-ml-txt"),
        "exposure": ("pill-exp-bg", "pill-exp-txt"),
    }
    bg_cls, txt_cls = tier_map.get(tier, ("pill-exp-bg", "pill-exp-txt"))
    text_y = y + (height / 2) + (font_size * 0.35)
    svg = (
        f'<g>'
        f'<rect x="{x}" y="{y}" width="{w}" height="{height}" rx="6" class="{bg_cls}"/>'
        f'<text x="{x + w / 2:.1f}" y="{text_y:.1f}" text-anchor="middle" '
        f'font-size="{font_size}" class="{txt_cls}">{escape(label)}</text>'
        f'</g>'
    )
    return svg, w


def generate_hero_svg(mode: str | None, animated: bool) -> str:
    """Generate Kinetic Bento Hero (840x210, rx=16)."""
    style = (
        adaptive_theme_css(animated)
        if mode is None
        else fixed_theme_css(mode, animated)
    )
    defs = common_defs(
        mode,
        '    <clipPath id="hero-card-clip">\n      <rect x="2" y="2" width="836" height="206" rx="16"/>\n    </clipPath>',
    )
    if mode is None:
        grad_start = "var(--grad-start)"
        grad_end = "var(--grad-end)"
        emerald = "var(--emerald)"
        muted = "var(--muted)"
        cyan = "var(--cyan)"
        violet = "var(--violet)"
    else:
        p = PALETTES[mode]
        grad_start = p["grad_start"]
        grad_end = p["grad_end"]
        emerald = p["emerald"]
        muted = p["muted"]
        cyan = p["cyan"]
        violet = p["violet"]

    glow_cls = "anim-breathe" if animated else ""
    border_cls = "anim-border" if animated else ""
    pulse_cls = "anim-pulse" if animated else ""
    cursor_cls = "anim-cursor" if animated else ""
    shimmer_rect = (
        '<rect x="0" y="1" width="220" height="3" fill="url(#grad-shimmer)" class="anim-shimmer"/>'
        if animated
        else ""
    )

    pills = [
        ("Python", "primary"),
        ("LangGraph", "ai"),
        ("FastAPI", "primary"),
        ("OpenTelemetry", "ai"),
        ("PostgreSQL", "exposure"),
    ]
    pill_parts = []
    px = 30
    for label, tier in pills:
        markup, w = render_pill(px, 148, label, tier, height=26, font_size=10.5)
        pill_parts.append(markup)
        px += w + 8

    desc_suffix = "" if animated else " (static fallback)"
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 210" width="840" height="210" role="img" aria-labelledby="hero-title hero-desc">
  <title id="hero-title">Hardik Sankhla — AI Systems Engineer</title>
  <desc id="hero-desc">Kinetic Bento hero card for Hardik Sankhla, AI Systems Engineer specializing in LLM systems, agentic AI, backend infrastructure, and observability{desc_suffix}</desc>
{style}
{defs}

  <rect x="2" y="2" width="836" height="206" rx="16" class="bg-canvas"/>
  <rect x="2" y="2" width="836" height="206" rx="16" class="bg-bento"/>

  <g clip-path="url(#hero-card-clip)">
    <ellipse cx="190" cy="70" rx="280" ry="130" fill="url(#hero-glow-violet)" class="{glow_cls}"/>
    <ellipse cx="640" cy="150" rx="240" ry="120" fill="url(#hero-glow-cyan)" class="{glow_cls}"/>
    <rect x="2" y="2" width="836" height="3" fill="url(#grad-accent)" class="{border_cls}"/>
    {shimmer_rect}
  </g>

  <!-- Terminal command prompt -->
  <g font-family="{FONT_MONO}" font-size="11.5">
    <text x="30" y="42" fill="{emerald}" font-weight="600">hardik@systems</text>
    <text x="131" y="42" fill="{muted}">:</text>
    <text x="140" y="42" fill="{violet}" font-weight="500">~/ai-infra</text>
    <text x="213" y="42" fill="{muted}">$</text>
    <text x="225" y="42" class="text-mono">whoami --focus</text>
    <rect x="331" y="31" width="7" height="14" rx="1.5" fill="{cyan}" class="{cursor_cls}"/>
  </g>

  <!-- Main identity -->
  <text x="30" y="88" font-size="27" font-weight="700" letter-spacing="-0.6" class="text-main">Hardik Sankhla</text>
  <g>
    <rect x="276" y="65" width="156" height="26" rx="13" class="pill-primary-bg"/>
    <text x="354" y="81.5" text-anchor="middle" font-size="11" class="pill-primary-txt">AI Systems Engineer</text>
  </g>

  <text x="30" y="117" font-size="13" font-weight="500" class="text-muted">LLM Engineering · Agentic AI · Backend Infrastructure · Observability</text>

  <!-- Primary stack pills -->
  {"".join(pill_parts)}

  <!-- Right Bento Telemetry Panel -->
  <rect x="554" y="22" width="256" height="166" rx="12" class="bg-sub"/>
  <circle cx="574" cy="43" r="4" fill="{emerald}" class="{pulse_cls}"/>
  <text x="586" y="46.5" font-size="10" font-weight="600" letter-spacing="0.9" class="text-mono-muted">SYSTEMS · ACTIVE</text>
  <line x1="570" y1="58" x2="794" y2="58" class="divider"/>

  <g font-family="{FONT_MONO}" font-size="10.5">
    <text x="570" y="80" fill="{muted}">BASE</text>
    <text x="622" y="80" class="text-mono" font-weight="500">Jodhpur, IN · UTC+5:30</text>
    <text x="570" y="103" fill="{muted}">FOCUS</text>
    <text x="622" y="103" class="text-mono" font-weight="500">RAG · Agents · Eval</text>
    <text x="570" y="126" fill="{muted}">INFRA</text>
    <text x="622" y="126" class="text-mono" font-weight="500">FastAPI · OTel · LGTM</text>
  </g>

  <line x1="570" y1="143" x2="794" y2="143" class="divider"/>
  <text x="570" y="167" font-size="10" font-style="italic" class="text-muted">"Systems that think, models that evolve."</text>
</svg>
"""


def generate_architecture_svg(animated: bool) -> str:
    """Generate Kinetic Bento 4-pillar Architecture Flow (840x260)."""
    style = adaptive_theme_css(animated)
    defs = common_defs(None)

    pillars = [
        {
            "num": "01",
            "title": "INTERFACES",
            "dot": "var(--cyan)",
            "icon": '<rect x="0" y="1" width="14" height="10" rx="2" fill="none" stroke="var(--cyan)" stroke-width="1.5"/><line x1="3" y1="14" x2="11" y2="14" stroke="var(--cyan)" stroke-width="1.5" stroke-linecap="round"/>',
            "items": [
                ("Chat &amp; API Clients", "primary"),
                ("Webhooks &amp; Events", "exposure"),
                ("CLI / SDK / Cron", "exposure"),
            ],
            "delay": "0s",
        },
        {
            "num": "02",
            "title": "GATEWAY",
            "dot": "var(--blue)",
            "icon": '<circle cx="3" cy="8" r="2.2" fill="var(--blue)"/><circle cx="12" cy="3" r="2.2" fill="var(--blue)"/><circle cx="12" cy="13" r="2.2" fill="var(--blue)"/><path d="M5.2 7 L10 3.8 M5.2 9 L10 12.2" stroke="var(--blue)" stroke-width="1.3"/>',
            "items": [
                ("FastAPI Gateway", "primary"),
                ("Auth &amp; Rate Limit", "exposure"),
                ("LangGraph &amp; Celery", "ai"),
            ],
            "delay": "0.5s",
        },
        {
            "num": "03",
            "title": "AI / ML CORE",
            "dot": "var(--violet)",
            "icon": '<polygon points="8,1 10,6 15,8 10,10 8,15 6,10 1,8 6,6" fill="none" stroke="var(--violet)" stroke-width="1.4" stroke-linejoin="round"/>',
            "items": [
                ("RAG &amp; Grounding", "ai"),
                ("Agent Runtime", "ai"),
                ("Eval &amp; Guardrails", "ml"),
            ],
            "delay": "1.0s",
        },
        {
            "num": "04",
            "title": "DATA LAYER",
            "dot": "var(--emerald)",
            "icon": '<ellipse cx="8" cy="4" rx="5.5" ry="2.2" fill="none" stroke="var(--emerald)" stroke-width="1.4"/><path d="M2.5 4 V12 C2.5 13.2 5 14.2 8 14.2 C11 14.2 13.5 13.2 13.5 12 V4" fill="none" stroke="var(--emerald)" stroke-width="1.4"/>',
            "items": [
                ("PostgreSQL &amp; Redis", "primary"),
                ("ChromaDB Vectors", "ai"),
                ("RabbitMQ · Docker · AWS", "exposure"),
            ],
            "delay": "1.5s",
        },
    ]

    pillar_markup = []
    xs = [24, 230, 436, 642]
    for x, p in zip(xs, pillars):
        pulse_attr = (
            f' class="anim-pulse" style="animation-delay: {p["delay"]};"'
            if animated
            else ""
        )
        items_svg = []
        iy = 98
        for label, tier in p["items"]:
            bg_cls = {
                "primary": "pill-primary-bg",
                "ai": "pill-ai-bg",
                "ml": "pill-ml-bg",
                "exposure": "pill-exp-bg",
            }[tier]
            txt_cls = {
                "primary": "pill-primary-txt",
                "ai": "pill-ai-txt",
                "ml": "pill-ml-txt",
                "exposure": "pill-exp-txt",
            }[tier]
            items_svg.append(
                f'<rect x="{x + 12}" y="{iy}" width="150" height="28" rx="6" class="{bg_cls}"/>'
                f'<text x="{x + 87}" y="{iy + 17.3}" text-anchor="middle" font-size="9.5" class="{txt_cls}">{label}</text>'
            )
            iy += 34

        pillar_markup.append(f"""  <g>
    <rect x="{x}" y="48" width="174" height="158" rx="12" class="bg-bento"/>
    <g transform="translate({x + 14}, 63)">{p['icon']}</g>
    <text x="{x + 34}" y="73" font-size="10" font-weight="600" letter-spacing="0.5" class="text-mono-muted">{p['num']} · {p['title']}</text>
    <circle cx="{x + 158}" cy="70" r="3.5" fill="{p['dot']}"{pulse_attr}/>
    <line x1="{x + 12}" y1="86" x2="{x + 162}" y2="86" class="divider"/>
    {"".join(items_svg)}
  </g>""")

    connectors = []
    gaps = [(198, 230, "0s"), (404, 436, "0.7s"), (610, 642, "1.4s")]
    for x1, x2, delay in gaps:
        xm = (x1 + x2) / 2
        d_top = f"M {x1} 112 C {xm:.1f} 112, {xm:.1f} 146, {x2} 146"
        d_bot = f"M {x1} 146 C {xm:.1f} 146, {xm:.1f} 112, {x2} 112"
        if animated:
            particle_top = (
                f'<circle r="3" fill="var(--cyan)">'
                f'<animateMotion path="{d_top}" dur="2.4s" begin="{delay}" repeatCount="indefinite"/>'
                f"</circle>"
            )
            particle_bot = (
                f'<circle r="2.6" fill="var(--violet)">'
                f'<animateMotion path="{d_bot}" dur="2.8s" begin="{delay}" repeatCount="indefinite"/>'
                f"</circle>"
            )
        else:
            particle_top = f'<circle cx="{xm:.1f}" cy="129" r="3" fill="var(--cyan)"/>'
            particle_bot = ""

        connectors.append(
            f'<path d="{d_top}" fill="none" stroke="url(#grad-accent)" stroke-width="1.6" stroke-opacity="0.75"/>'
            f'<path d="{d_bot}" fill="none" stroke="var(--border-soft)" stroke-width="1.2" stroke-dasharray="3 3"/>'
            f"{particle_top}{particle_bot}"
        )

    desc_suffix = "" if animated else " (static fallback)"
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 260" width="840" height="260" role="img" aria-labelledby="arch-title arch-desc">
  <title id="arch-title">System Architecture — 4-Layer AI Engineering Stack</title>
  <desc id="arch-desc">Kinetic Bento 4-pillar architecture diagram connecting Interfaces, Orchestration, AI/ML Core, and Data &amp; Infrastructure with cross-cutting OpenTelemetry observability and security gates{desc_suffix}</desc>
{style}
{defs}
  <rect x="2" y="2" width="836" height="256" rx="16" class="bg-canvas"/>
  <rect x="2" y="2" width="836" height="256" rx="16" fill="none" stroke="var(--border)" stroke-width="1"/>

  <!-- Header -->
  <circle cx="30" cy="26" r="4" fill="var(--violet)"/>
  <text x="42" y="29.5" font-size="11" font-weight="600" letter-spacing="0.8" class="text-mono">SYSTEM ARCHITECTURE</text>
  <text x="198" y="29.5" font-size="11.5" class="text-muted">·  End-to-End Production AI Flow</text>
  <rect x="614" y="14" width="202" height="24" rx="12" class="pill-primary-bg"/>
  <text x="715" y="29.5" text-anchor="middle" font-size="10" class="pill-primary-txt">OTel + Guardrails Enabled</text>

  <!-- 4 Bento Pillars -->
{chr(10).join(pillar_markup)}

  <!-- Bezier Flow Connectors -->
  <g>
    {"".join(connectors)}
  </g>

  <!-- Cross-cutting bottom Bento bar -->
  <rect x="24" y="216" width="792" height="30" rx="8" fill="url(#ribbon-grad)" stroke="var(--border)" stroke-width="1"/>
  <circle cx="40" cy="231" r="3.5" fill="var(--cyan)"/>
  <text x="52" y="234.5" font-size="10.5" font-weight="600" class="text-mono">OBSERVABILITY</text>
  <text x="150" y="234.5" font-size="10.5" class="text-mono-muted">OpenTelemetry · Grafana · Loki · Prometheus</text>
  <text x="802" y="234.5" text-anchor="end" font-size="10.5" class="text-mono-muted">Release Gates · Policy &amp; Drift Checks</text>
</svg>
"""


TECH_TILES = [
    {
        "slug": "01-languages",
        "title": "Languages & Core",
        "meta": "CORE",
        "dot": "var(--cyan)",
        "dashed": False,
        "rows": [
            [("Python", "primary"), ("SQL", "exposure")],
            [("TypeScript", "exposure"), ("Bash", "exposure")],
        ],
    },
    {
        "slug": "02-llm-rag",
        "title": "LLM & RAG Systems",
        "meta": "LLM",
        "dot": "var(--violet)",
        "dashed": False,
        "rows": [
            [("LangChain", "ai"), ("ChromaDB", "ai")],
            [("OpenAI API", "exposure"), ("Ollama", "exposure")],
        ],
    },
    {
        "slug": "03-agentic-ai",
        "title": "Agentic AI",
        "meta": "AGENTS",
        "dot": "var(--violet)",
        "dashed": False,
        "rows": [
            [("LangGraph", "ai"), ("AutoGen", "ai")],
            [("CrewAI", "ai"), ("AutoGPT", "exposure")],
        ],
    },
    {
        "slug": "04-backend",
        "title": "Backend Systems",
        "meta": "API",
        "dot": "var(--cyan)",
        "dashed": False,
        "rows": [
            [("FastAPI", "primary"), ("Celery", "exposure")],
            [("RabbitMQ", "exposure"), ("Nginx", "exposure")],
        ],
    },
    {
        "slug": "05-databases",
        "title": "Databases & Cache",
        "meta": "DATA",
        "dot": "var(--emerald)",
        "dashed": False,
        "rows": [
            [("PostgreSQL", "primary"), ("Redis", "exposure")],
            [("ChromaDB", "exposure")],
        ],
    },
    {
        "slug": "06-ml-data",
        "title": "ML & Data Science",
        "meta": "ML",
        "dot": "var(--amber)",
        "dashed": False,
        "rows": [
            [("XGBoost", "ml"), ("PyTorch", "ai")],
            [("scikit-learn", "exposure"), ("Pandas", "exposure")],
        ],
    },
    {
        "slug": "07-observability",
        "title": "Observability & Eval",
        "meta": "OTEL",
        "dot": "var(--cyan)",
        "dashed": False,
        "rows": [
            [("OpenTelemetry", "primary"), ("Grafana", "exposure")],
            [("Loki", "exposure"), ("Prometheus", "exposure")],
        ],
    },
    {
        "slug": "08-cloud-infra",
        "title": "Cloud & Infra",
        "meta": "INFRA",
        "dot": "var(--blue)",
        "dashed": False,
        "rows": [
            [("Docker", "primary"), ("AWS", "exposure")],
            [("GitHub Actions", "exposure"), ("Linux", "exposure")],
        ],
    },
    {
        "slug": "09-exposure",
        "title": "Workflow & Exposure",
        "meta": "HANDS-ON",
        "dot": "var(--muted)",
        "dashed": True,
        "rows": [
            [("Airflow", "exposure"), ("Kubernetes", "exposure")],
            [("Kafka", "exposure"), ("MLflow", "exposure")],
        ],
    },
]


def render_tech_tile_inner(tile: dict, ox: int, oy: int, idx: int, animated: bool) -> str:
    """Render inner content of a 264x106 Bento tech tile at (ox, oy)."""
    card_cls = "bg-bento-dashed" if tile["dashed"] else "bg-bento"
    pulse_cls = (
        f' class="anim-pulse" style="animation-delay: {idx * 0.22:.2f}s;"'
        if animated
        else ""
    )
    rows_svg = []
    ry = oy + 40
    for row in tile["rows"]:
        rx = ox + 14
        for label, tier in row:
            markup, w = render_pill(rx, ry, label, tier, height=23, font_size=10.0)
            rows_svg.append(markup)
            rx += w + 7
        ry += 29

    return f"""  <g class="tile-card">
    <rect x="{ox}" y="{oy}" width="264" height="106" rx="14" class="{card_cls}"/>
    <circle cx="{ox + 18}" cy="{oy + 21}" r="4" fill="{tile['dot']}"{pulse_cls}/>
    <text x="{ox + 30}" y="{oy + 24.5}" font-size="12.5" font-weight="600" class="text-main">{escape(tile['title'])}</text>
    <text x="{ox + 250}" y="{oy + 24}" text-anchor="end" font-size="9.5" letter-spacing="0.7" class="text-mono-muted">{escape(tile['meta'])}</text>
    {"".join(rows_svg)}
  </g>"""


def generate_tech_tile_svg(tile: dict, idx: int, animated: bool) -> str:
    """Generate standalone 268x110 responsive Bento mosaic tile."""
    style = adaptive_theme_css(animated)
    defs = common_defs(None)
    inner = render_tech_tile_inner(tile, 2, 2, idx, animated)
    desc_suffix = "" if animated else " (static fallback)"
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 268 110" width="268" height="110" role="img" aria-labelledby="tile-title tile-desc">
  <title id="tile-title">{escape(tile['title'])}</title>
  <desc id="tile-desc">Kinetic Bento technology tile for {escape(tile['title'])}{desc_suffix}</desc>
{style}
{defs}
{inner}
</svg>
"""


def generate_composite_tech_svg(animated: bool) -> str:
    """Generate composite 840x388 3x3 Bento Mosaic for technology-stack.svg."""
    style = adaptive_theme_css(animated)
    defs = common_defs(None)
    tiles_svg = []
    for idx, tile in enumerate(TECH_TILES):
        col = idx % 3
        row = idx // 3
        ox = 12 + col * 276
        oy = 14 + row * 116
        tiles_svg.append(render_tech_tile_inner(tile, ox, oy, idx, animated))

    legend = []
    lx = 24
    for label, tier in [
        ("Primary", "primary"),
        ("AI/ML Core", "ai"),
        ("ML Specialized", "ml"),
        ("Exposure", "exposure"),
    ]:
        markup, w = render_pill(lx, 358, label, tier, height=20, font_size=9.5)
        legend.append(markup)
        lx += w + 10

    desc_suffix = "" if animated else " (static fallback)"
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 388" width="840" height="388" role="img" aria-labelledby="tech-title tech-desc">
  <title id="tech-title">Technical Ecosystem — 3x3 Kinetic Bento Mosaic</title>
  <desc id="tech-desc">3x3 Kinetic Bento grid categorizing languages, LLM/RAG, agentic AI, backend, databases, ML, observability, cloud, and exposure tools{desc_suffix}</desc>
{style}
{defs}
  <rect x="2" y="2" width="836" height="384" rx="16" class="bg-canvas"/>
  <rect x="2" y="2" width="836" height="384" rx="16" fill="none" stroke="var(--border)" stroke-width="1"/>
{chr(10).join(tiles_svg)}
  {"".join(legend)}
  <text x="816" y="371.5" text-anchor="end" font-size="10" class="text-mono-muted">9 Categories · Production-verified tiers</text>
</svg>
"""


PROJECTS = [
    {
        "slug": "01-llm-eval-observability",
        "layout": "flagship",
        "badge": "FLAGSHIP · PIPELINE",
        "badge_tier": "primary",
        "source": "Case Study ↗",
        "title": "LLM Evaluation & Observability Pipeline",
        "line1": "Offline evaluation harness with versioned test cases + OpenTelemetry production traces & semantic attributes.",
        "line2": "Quality scorecards, policy-compliance checks, and automated release gates blocking threshold regressions.",
        "flow": "Eval Runner → OTel → Scorecards → Release Gate",
        "pills": [
            ("Python", "primary"),
            ("FastAPI", "primary"),
            ("OpenTelemetry", "ai"),
            ("PostgreSQL", "exposure"),
            ("LangGraph", "ai"),
        ],
    },
    {
        "slug": "02-ai-powered-chatbot",
        "layout": "card",
        "badge": "ASSISTANT · RAG",
        "badge_tier": "ai",
        "source": "Case Study ↗",
        "title": "AI-Powered Chatbot",
        "line1": "Context-aware support assistant with query rewriting,",
        "line2": "session memory & guardrails (~35% faster pilot replies).",
        "pills": [
            ("Python", "primary"),
            ("LangChain", "ai"),
            ("OpenAI", "ai"),
            ("FastAPI", "exposure"),
            ("ChromaDB", "exposure"),
        ],
    },
    {
        "slug": "03-predictive-maintenance-mlops",
        "layout": "card",
        "badge": "PLATFORM · MLOPS",
        "badge_tier": "ml",
        "source": "Case Study ↗",
        "title": "Predictive Maintenance MLOps",
        "line1": "Failure-risk prediction with feature validation & drift",
        "line2": "checks, Airflow retraining, and containerized inference.",
        "pills": [
            ("Python", "primary"),
            ("XGBoost", "ml"),
            ("Airflow", "exposure"),
            ("Docker", "exposure"),
            ("FastAPI", "exposure"),
        ],
    },
    {
        "slug": "04-relay-connect",
        "layout": "card",
        "badge": "CLI · INFRA",
        "badge_tier": "primary",
        "source": "GitHub Repo ↗",
        "title": "relay-connect",
        "line1": "Dead-simple, secure remote connections & deploys with",
        "line2": "zero open ports, zero stored passwords, and gRPC mesh.",
        "pills": [
            ("Python", "primary"),
            ("FastAPI", "primary"),
            ("gRPC", "exposure"),
            ("Service Mesh", "exposure"),
        ],
    },
    {
        "slug": "05-agentic-design-patterns",
        "layout": "card",
        "badge": "ENGINE · AGENTS",
        "badge_tier": "ai",
        "source": "GitHub Repo ↗",
        "title": "Mastering Agentic Design Patterns",
        "line1": "Hands-on multi-agent orchestration, tool integration &",
        "line2": "evaluation across AutoGen, LangGraph, CrewAI & AutoGPT.",
        "pills": [
            ("AutoGen", "ai"),
            ("LangGraph", "ai"),
            ("CrewAI", "ai"),
            ("AutoGPT", "exposure"),
        ],
    },
]


def generate_project_card_svg(proj: dict, animated: bool) -> str:
    """Generate flagship (840x166) or 2x2 grid (408x174) Bento project card."""
    style = adaptive_theme_css(animated)
    defs = common_defs(None)
    desc_suffix = "" if animated else " (static fallback)"

    if proj["layout"] == "flagship":
        w, h = 840, 166
        defs = common_defs(
            None,
            f'    <clipPath id="proj-clip"><rect x="2" y="2" width="{w - 4}" height="{h - 4}" rx="16"/></clipPath>',
        )
        badge_svg, _ = render_pill(26, 20, proj["badge"], proj["badge_tier"], height=22, font_size=9.5)
        pills_svg = []
        px = 26
        for label, tier in proj["pills"]:
            m, pw = render_pill(px, 126, label, tier, height=23, font_size=10.0)
            pills_svg.append(m)
            px += pw + 8

        border_cls = "anim-border" if animated else ""
        pulse_cls = "anim-pulse" if animated else ""
        shimmer = (
            '<rect x="0" y="2" width="220" height="3" fill="url(#grad-shimmer)" class="anim-shimmer"/>'
            if animated
            else ""
        )

        return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" role="img" aria-labelledby="proj-title proj-desc">
  <title id="proj-title">{escape(proj['title'])}</title>
  <desc id="proj-desc">{escape(proj['line1'])} {escape(proj['line2'])}{desc_suffix}</desc>
{style}
{defs}
  <g class="tile-card">
    <rect x="2" y="2" width="{w - 4}" height="{h - 4}" rx="16" class="bg-bento"/>
    <g clip-path="url(#proj-clip)">
      <ellipse cx="140" cy="40" rx="260" ry="110" fill="url(#hero-glow-violet)"/>
      <rect x="2" y="2" width="{w - 4}" height="3" fill="url(#grad-accent)" class="{border_cls}"/>
      {shimmer}
    </g>
    {badge_svg}
    <circle cx="716" cy="31" r="3.5" fill="var(--emerald)" class="{pulse_cls}"/>
    <text x="814" y="34.5" text-anchor="end" font-size="10.5" class="text-mono-muted">{escape(proj['source'])}</text>
    <text x="26" y="68" font-size="18" font-weight="700" class="text-main">{escape(proj['title'])}</text>
    <text x="26" y="90" font-size="12" class="text-muted">{escape(proj['line1'])}</text>
    <text x="26" y="108" font-size="12" class="text-muted">{escape(proj['line2'])}</text>
    <line x1="26" y1="118" x2="814" y2="118" class="divider"/>
    {"".join(pills_svg)}
    <text x="814" y="141" text-anchor="end" font-size="10" class="text-mono-muted">{escape(proj['flow'])}</text>
  </g>
</svg>
"""

    # 2x2 Bento card (408x174)
    w, h = 408, 174
    defs = common_defs(
        None,
        f'    <clipPath id="proj-clip"><rect x="2" y="2" width="{w - 4}" height="{h - 4}" rx="14"/></clipPath>',
    )
    badge_svg, _ = render_pill(20, 18, proj["badge"], proj["badge_tier"], height=22, font_size=9.5)
    pills_svg = []
    px = 20
    for label, tier in proj["pills"]:
        m, pw = render_pill(px, 134, label, tier, height=22, font_size=9.5)
        pills_svg.append(m)
        px += pw + 6

    border_cls = "anim-border" if animated else ""
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" role="img" aria-labelledby="proj-title proj-desc">
  <title id="proj-title">{escape(proj['title'])}</title>
  <desc id="proj-desc">{escape(proj['line1'])} {escape(proj['line2'])}{desc_suffix}</desc>
{style}
{defs}
  <g class="tile-card">
    <rect x="2" y="2" width="{w - 4}" height="{h - 4}" rx="14" class="bg-bento"/>
    <g clip-path="url(#proj-clip)">
      <rect x="2" y="2" width="{w - 4}" height="2" fill="url(#grad-accent)" class="{border_cls}"/>
    </g>
    {badge_svg}
    <text x="388" y="32.5" text-anchor="end" font-size="10" class="text-mono-muted">{escape(proj['source'])}</text>
    <text x="20" y="64" font-size="15" font-weight="700" class="text-main">{escape(proj['title'])}</text>
    <text x="20" y="87" font-size="11.5" class="text-muted">{escape(proj['line1'])}</text>
    <text x="20" y="104" font-size="11.5" class="text-muted">{escape(proj['line2'])}</text>
    <line x1="20" y1="122" x2="388" y2="122" class="divider"/>
    {"".join(pills_svg)}
  </g>
</svg>
"""


def main() -> None:
    ASSETS_DIR.mkdir(parents=True, exist_ok=True)
    TECH_DIR.mkdir(parents=True, exist_ok=True)
    PROJECTS_DIR.mkdir(parents=True, exist_ok=True)

    outputs: dict[Path, str] = {
        ASSETS_DIR / "hero-dark.svg": generate_hero_svg("dark", animated=True),
        ASSETS_DIR / "hero-light.svg": generate_hero_svg("light", animated=True),
        ASSETS_DIR / "hero-static.svg": generate_hero_svg(None, animated=False),
        ASSETS_DIR / "hero-dark-static.svg": generate_hero_svg("dark", animated=False),
        ASSETS_DIR / "hero-light-static.svg": generate_hero_svg("light", animated=False),
        ASSETS_DIR / "architecture.svg": generate_architecture_svg(animated=True),
        ASSETS_DIR / "architecture-static.svg": generate_architecture_svg(animated=False),
        ASSETS_DIR / "technology-stack.svg": generate_composite_tech_svg(animated=True),
        ASSETS_DIR / "technology-stack-static.svg": generate_composite_tech_svg(animated=False),
    }

    for idx, tile in enumerate(TECH_TILES):
        outputs[TECH_DIR / f"{tile['slug']}.svg"] = generate_tech_tile_svg(tile, idx, animated=True)
        outputs[TECH_DIR / f"{tile['slug']}-static.svg"] = generate_tech_tile_svg(tile, idx, animated=False)

    for proj in PROJECTS:
        outputs[PROJECTS_DIR / f"{proj['slug']}.svg"] = generate_project_card_svg(proj, animated=True)
        outputs[PROJECTS_DIR / f"{proj['slug']}-static.svg"] = generate_project_card_svg(proj, animated=False)

    for path, content in outputs.items():
        cleaned = "\n".join(line.rstrip() for line in content.splitlines()) + "\n"
        path.write_text(cleaned, encoding="utf-8")

    print(f"Generated {len(outputs)} Kinetic Bento SVG assets.")


if __name__ == "__main__":
    main()

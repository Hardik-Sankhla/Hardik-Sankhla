#!/usr/bin/env python3
"""
Kinetic Telemetry Bento SVG Asset Generator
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
        "canvas": "#070A10",
        "bento": "#0E131D",
        "sub": "#131A26",
        "border": "#1E293B",
        "border_soft": "#334155",
        "specular": "#FFFFFF",
        "text": "#F8FAFC",
        "muted": "#94A3B8",
        "subtle_text": "#64748B",
        "grid_dot": "#38BDF8",
        "cyan": "#06B6D4",
        "sky": "#38BDF8",
        "indigo": "#818CF8",
        "violet": "#8B5CF6",
        "amber": "#F59E0B",
        "emerald": "#10B981",
        "mint": "#34D399",
        "primary_text": "#6EE7B7",
        "ai_text": "#67E8F9",
        "ml_text": "#DDD6FE",
        "exp_text": "#FDE68A",
        "exp_fill": "#F59E0B",
        "exp_stroke": "#F59E0B",
    },
    "light": {
        "canvas": "#F8FAFC",
        "bento": "#FFFFFF",
        "sub": "#F1F5F9",
        "border": "#E2E8F0",
        "border_soft": "#CBD5E1",
        "specular": "#0F172A",
        "text": "#0F172A",
        "muted": "#475569",
        "subtle_text": "#64748B",
        "grid_dot": "#0284C7",
        "cyan": "#0891B2",
        "sky": "#0284C7",
        "indigo": "#4F46E5",
        "violet": "#7C3AED",
        "amber": "#D97706",
        "emerald": "#059669",
        "mint": "#059669",
        "primary_text": "#065F46",
        "ai_text": "#0E7490",
        "ml_text": "#5B21B6",
        "exp_text": "#92400E",
        "exp_fill": "#D97706",
        "exp_stroke": "#D97706",
    },
}

TIER_STYLES = {
    "primary": ("pill-primary-bg", "pill-primary-txt", "var(--emerald)"),
    "ai": ("pill-ai-bg", "pill-ai-txt", "var(--cyan)"),
    "ml": ("pill-ml-bg", "pill-ml-txt", "var(--violet)"),
    "exposure": ("pill-exp-bg", "pill-exp-txt", "var(--amber)"),
}

FIXED_TIER_COLORS = {
    "primary": "emerald",
    "ai": "cyan",
    "ml": "violet",
    "exposure": "amber",
}


def _animation_css(include_animations: bool) -> str:
    if not include_animations:
        return ""
    return """
    @keyframes shimmerSweep {
      0%, 100% { transform: translateX(-240px); opacity: 0.35; }
      50% { transform: translateX(640px); opacity: 0.95; }
    }
    @keyframes breatheGlow {
      0%, 100% { opacity: 0.58; }
      50% { opacity: 1; }
    }
    @keyframes pulseDot {
      0%, 100% { opacity: 0.45; transform: scale(0.90); }
      50% { opacity: 1; transform: scale(1.15); }
    }
    @keyframes ringPulse {
      0% { opacity: 0.72; transform: scale(0.85); }
      75%, 100% { opacity: 0; transform: scale(2.15); }
    }
    @keyframes cursorBlink {
      0%, 49% { opacity: 1; }
      50%, 100% { opacity: 0; }
    }
    @keyframes borderPulse {
      0%, 100% { opacity: 0.72; }
      50% { opacity: 1; }
    }
    @keyframes dashFlow {
      from { stroke-dashoffset: 32; }
      to { stroke-dashoffset: 0; }
    }
    @keyframes sparkDraw {
      0% { stroke-dashoffset: 240; opacity: 0.45; }
      45%, 85% { stroke-dashoffset: 0; opacity: 1; }
      100% { stroke-dashoffset: 0; opacity: 0.85; }
    }
    @keyframes spanGrow {
      0% { transform: scaleX(0.35); opacity: 0.55; }
      40%, 85% { transform: scaleX(1); opacity: 1; }
      100% { transform: scaleX(0.92); opacity: 0.9; }
    }
    @keyframes bracketGlow {
      0%, 100% { stroke-opacity: 0.32; }
      50% { stroke-opacity: 0.88; }
    }
    .anim-shimmer { animation: shimmerSweep 6.2s ease-in-out infinite; }
    .anim-breathe { animation: breatheGlow 4.4s ease-in-out infinite; }
    .anim-pulse { transform-box: fill-box; transform-origin: center; animation: pulseDot 2.4s ease-in-out infinite; }
    .anim-ring { transform-box: fill-box; transform-origin: center; animation: ringPulse 2.6s cubic-bezier(0.2, 0.7, 0.3, 1) infinite; }
    .anim-cursor { animation: cursorBlink 1.05s step-end infinite; }
    .anim-border { animation: borderPulse 5.5s ease-in-out infinite; }
    .anim-flow { animation: dashFlow 1.6s linear infinite; }
    .anim-spark { stroke-dasharray: 240; animation: sparkDraw 4.2s ease-in-out infinite; }
    .anim-span { transform-box: fill-box; transform-origin: left center; animation: spanGrow 3.8s ease-in-out infinite; }
    .anim-bracket { animation: bracketGlow 3.6s ease-in-out infinite; }
    @media (prefers-reduced-motion: reduce) {
      .anim-shimmer, .anim-breathe, .anim-pulse, .anim-ring, .anim-cursor,
      .anim-border, .anim-flow, .anim-spark, .anim-span, .anim-bracket {
        animation: none !important;
      }
    }"""


def _theme_vars(p: dict[str, str]) -> str:
    return (
        f"--canvas: {p['canvas']}; --bento: {p['bento']}; --sub: {p['sub']}; "
        f"--border: {p['border']}; --border-soft: {p['border_soft']}; --specular: {p['specular']}; "
        f"--text: {p['text']}; --muted: {p['muted']}; --subtle-text: {p['subtle_text']}; "
        f"--grid-dot: {p['grid_dot']}; --cyan: {p['cyan']}; --sky: {p['sky']}; "
        f"--indigo: {p['indigo']}; --violet: {p['violet']}; --amber: {p['amber']}; "
        f"--emerald: {p['emerald']}; --mint: {p['mint']}; "
        f"--primary-text: {p['primary_text']}; --ai-text: {p['ai_text']}; "
        f"--ml-text: {p['ml_text']}; --exp-text: {p['exp_text']};"
    )


def adaptive_theme_css(include_animations: bool = True) -> str:
    """CSS variables and class bindings supporting dark/light + reduced motion."""
    anim_css = _animation_css(include_animations)
    return f"""  <style>
    :root {{
      {_theme_vars(PALETTES['light'])}
    }}
    @media (prefers-color-scheme: dark) {{
      :root {{
        {_theme_vars(PALETTES['dark'])}
      }}
    }}
    @media (prefers-color-scheme: light) {{
      :root {{
        {_theme_vars(PALETTES['light'])}
      }}
    }}
    .bg-canvas {{ fill: var(--canvas); }}
    .bg-bento {{ fill: var(--bento); stroke: var(--border); stroke-width: 1; }}
    .bg-bento-dashed {{ fill: var(--bento); stroke: var(--border-soft); stroke-width: 1; stroke-dasharray: 4 3; }}
    .bg-sub {{ fill: var(--sub); stroke: var(--border); stroke-width: 1; }}
    .glass-spec {{ fill: none; stroke: var(--specular); stroke-opacity: 0.14; stroke-width: 1; }}
    .grid-dot {{ fill: var(--grid-dot); fill-opacity: 0.20; }}
    .grid-line {{ stroke: var(--grid-dot); stroke-opacity: 0.07; stroke-width: 0.7; }}
    .grid-diag {{ stroke: var(--indigo); stroke-opacity: 0.05; stroke-width: 0.6; }}
    .vignette-edge {{ stop-color: var(--canvas); }}
    .text-main {{ fill: var(--text); font-family: {FONT_UI}; }}
    .text-muted {{ fill: var(--muted); font-family: {FONT_UI}; }}
    .text-mono {{ fill: var(--text); font-family: {FONT_MONO}; }}
    .text-mono-muted {{ fill: var(--muted); font-family: {FONT_MONO}; }}
    .text-mono-subtle {{ fill: var(--subtle-text); font-family: {FONT_MONO}; }}
    .divider {{ stroke: var(--border); stroke-width: 1; }}
    .pill-primary-bg {{ fill: var(--emerald); fill-opacity: 0.14; stroke: var(--emerald); stroke-opacity: 0.50; stroke-width: 1; }}
    .pill-primary-txt {{ fill: var(--primary-text); font-family: {FONT_MONO}; font-weight: 600; }}
    .pill-ai-bg {{ fill: var(--cyan); fill-opacity: 0.14; stroke: var(--cyan); stroke-opacity: 0.50; stroke-width: 1; }}
    .pill-ai-txt {{ fill: var(--ai-text); font-family: {FONT_MONO}; font-weight: 600; }}
    .pill-ml-bg {{ fill: var(--violet); fill-opacity: 0.14; stroke: var(--violet); stroke-opacity: 0.50; stroke-width: 1; }}
    .pill-ml-txt {{ fill: var(--ml-text); font-family: {FONT_MONO}; font-weight: 500; }}
    .pill-exp-bg {{ fill: var(--amber); fill-opacity: 0.12; stroke: var(--amber); stroke-opacity: 0.48; stroke-width: 1; }}
    .pill-exp-txt {{ fill: var(--exp-text); font-family: {FONT_MONO}; font-weight: 500; }}
    .tile-card {{ transition: transform 0.2s ease; }}
    .tile-card:hover {{ transform: translateY(-2px); }}{anim_css}
  </style>"""


def fixed_theme_css(mode: str, include_animations: bool = True) -> str:
    """Explicit single-theme CSS for hero-dark / hero-light assets."""
    p = PALETTES[mode]
    anim_css = _animation_css(include_animations)
    return f"""  <style>
    .bg-canvas {{ fill: {p['canvas']}; }}
    .bg-bento {{ fill: {p['bento']}; stroke: {p['border']}; stroke-width: 1; }}
    .bg-sub {{ fill: {p['sub']}; stroke: {p['border']}; stroke-width: 1; }}
    .glass-spec {{ fill: none; stroke: {p['specular']}; stroke-opacity: 0.18; stroke-width: 1; }}
    .grid-dot {{ fill: {p['grid_dot']}; fill-opacity: 0.22; }}
    .grid-line {{ stroke: {p['grid_dot']}; stroke-opacity: 0.07; stroke-width: 0.7; }}
    .grid-diag {{ stroke: {p['indigo']}; stroke-opacity: 0.05; stroke-width: 0.6; }}
    .vignette-edge {{ stop-color: {p['canvas']}; }}
    .text-main {{ fill: {p['text']}; font-family: {FONT_UI}; }}
    .text-muted {{ fill: {p['muted']}; font-family: {FONT_UI}; }}
    .text-mono {{ fill: {p['text']}; font-family: {FONT_MONO}; }}
    .text-mono-muted {{ fill: {p['muted']}; font-family: {FONT_MONO}; }}
    .text-mono-subtle {{ fill: {p['subtle_text']}; font-family: {FONT_MONO}; }}
    .divider {{ stroke: {p['border']}; stroke-width: 1; }}
    .pill-primary-bg {{ fill: {p['emerald']}; fill-opacity: 0.14; stroke: {p['emerald']}; stroke-opacity: 0.50; stroke-width: 1; }}
    .pill-primary-txt {{ fill: {p['primary_text']}; font-family: {FONT_MONO}; font-weight: 600; }}
    .pill-ai-bg {{ fill: {p['cyan']}; fill-opacity: 0.14; stroke: {p['cyan']}; stroke-opacity: 0.50; stroke-width: 1; }}
    .pill-ai-txt {{ fill: {p['ai_text']}; font-family: {FONT_MONO}; font-weight: 600; }}
    .pill-ml-bg {{ fill: {p['violet']}; fill-opacity: 0.14; stroke: {p['violet']}; stroke-opacity: 0.50; stroke-width: 1; }}
    .pill-ml-txt {{ fill: {p['ml_text']}; font-family: {FONT_MONO}; font-weight: 500; }}
    .pill-exp-bg {{ fill: {p['exp_fill']}; fill-opacity: 0.12; stroke: {p['exp_stroke']}; stroke-opacity: 0.48; stroke-width: 1; }}
    .pill-exp-txt {{ fill: {p['exp_text']}; font-family: {FONT_MONO}; font-weight: 500; }}{anim_css}
  </style>"""


def common_defs(mode: str | None = None, extra_defs: str = "") -> str:
    """Shared SVG gradients, dot-matrix blueprint patterns, and vignettes."""
    if mode is None:
        sky = "#38BDF8"
        indigo = "#818CF8"
        emerald = "#34D399"
        cyan = "#06B6D4"
        violet = "#8B5CF6"
    else:
        p = PALETTES[mode]
        sky = p["sky"]
        indigo = p["indigo"]
        emerald = p["emerald"]
        cyan = p["cyan"]
        violet = p["violet"]

    extra = f"\n{extra_defs}" if extra_defs else ""
    return f"""  <defs>
    <linearGradient id="grad-accent" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="{sky}"/>
      <stop offset="50%" stop-color="{indigo}"/>
      <stop offset="100%" stop-color="{emerald}"/>
    </linearGradient>
    <linearGradient id="grad-cyan-indigo" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="{cyan}"/>
      <stop offset="100%" stop-color="{violet}"/>
    </linearGradient>
    <linearGradient id="grad-shimmer" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="{sky}" stop-opacity="0"/>
      <stop offset="50%" stop-color="#FFFFFF" stop-opacity="0.82"/>
      <stop offset="100%" stop-color="{emerald}" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="aurora-sky" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="{sky}" stop-opacity="0.20"/>
      <stop offset="60%" stop-color="{sky}" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="{sky}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="aurora-indigo" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="{indigo}" stop-opacity="0.20"/>
      <stop offset="60%" stop-color="{indigo}" stop-opacity="0.06"/>
      <stop offset="100%" stop-color="{indigo}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="aurora-emerald" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="{emerald}" stop-opacity="0.16"/>
      <stop offset="60%" stop-color="{emerald}" stop-opacity="0.05"/>
      <stop offset="100%" stop-color="{emerald}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="ribbon-grad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="{sky}" stop-opacity="0.09"/>
      <stop offset="50%" stop-color="{indigo}" stop-opacity="0.09"/>
      <stop offset="100%" stop-color="{emerald}" stop-opacity="0.09"/>
    </linearGradient>
    <pattern id="dot-matrix" width="20" height="20" patternUnits="userSpaceOnUse">
      <circle cx="10" cy="10" r="0.95" class="grid-dot"/>
    </pattern>
    <pattern id="persp-grid" width="32" height="24" patternUnits="userSpaceOnUse">
      <path d="M 32 0 L 0 0 0 24" fill="none" class="grid-line"/>
      <path d="M 0 24 L 32 0" fill="none" class="grid-diag"/>
    </pattern>
    <radialGradient id="grid-vignette" cx="50%" cy="48%" r="62%">
      <stop offset="35%" class="vignette-edge" stop-opacity="0"/>
      <stop offset="100%" class="vignette-edge" stop-opacity="0.90"/>
    </radialGradient>{extra}
  </defs>"""


def pill_width(label: str, font_size: float = 10.0, with_dot: bool = False) -> int:
    """Compute generous pill width for monospace labels without overflow."""
    dot_pad = 12 if with_dot else 0
    return int(round(len(label) * (font_size * 0.62) + 18 + dot_pad))


def render_pill(
    x: int,
    y: int,
    label: str,
    tier: str = "exposure",
    height: int = 23,
    font_size: float = 10.0,
    with_dot: bool = False,
    dot_delay: float = 0.0,
    animated: bool = False,
    mode: str | None = None,
    rx: int = 6,
) -> tuple[str, int]:
    """Render a consistent pill badge (with optional micro-status dot) and return (svg, width)."""
    w = pill_width(label, font_size, with_dot=with_dot)
    bg_cls, txt_cls, var_dot = TIER_STYLES.get(tier, TIER_STYLES["exposure"])
    dot_color = (
        var_dot
        if mode is None
        else PALETTES[mode][FIXED_TIER_COLORS.get(tier, "amber")]
    )
    text_y = y + (height / 2) + (font_size * 0.35)
    if with_dot:
        dot_x = x + 10
        dot_y = y + height / 2
        dot_cls = (
            f' class="anim-pulse" style="animation-delay: {dot_delay:.2f}s;"'
            if animated
            else ""
        )
        text_x = x + 18 + (w - 18) / 2
        dot_markup = f'<circle cx="{dot_x}" cy="{dot_y:.1f}" r="2.3" fill="{dot_color}"{dot_cls}/>'
    else:
        text_x = x + w / 2
        dot_markup = ""

    svg = (
        f"<g>"
        f'<rect x="{x}" y="{y}" width="{w}" height="{height}" rx="{rx}" class="{bg_cls}"/>'
        f"{dot_markup}"
        f'<text x="{text_x:.1f}" y="{text_y:.1f}" text-anchor="middle" '
        f'font-size="{font_size}" class="{txt_cls}">{escape(label)}</text>'
        f"</g>"
    )
    return svg, w


def render_corner_brackets(
    x: int,
    y: int,
    w: int,
    h: int,
    color: str = "var(--sky)",
    size: int = 10,
    animated: bool = False,
) -> str:
    """Render delicate telemetry L-brackets at the four corners of a panel."""
    cls = ' class="anim-bracket"' if animated else ""
    x2 = x + w
    y2 = y + h
    d = (
        f"M {x} {y + size} L {x} {y} L {x + size} {y} "
        f"M {x2 - size} {y} L {x2} {y} L {x2} {y + size} "
        f"M {x} {y2 - size} L {x} {y2} L {x + size} {y2} "
        f"M {x2 - size} {y2} L {x2} {y2} L {x2} {y2 - size}"
    )
    return f'<path d="{d}" fill="none" stroke="{color}" stroke-width="1.4" stroke-opacity="0.45" stroke-linecap="round"{cls}/>'


def _theme_color(mode: str | None, key: str) -> str:
    return f"var(--{key.replace('_', '-')})" if mode is None else PALETTES[mode][key]


def generate_hero_svg(mode: str | None, animated: bool) -> str:
    """Generate Obsidian & Glassmorphic Hero Telemetry Canvas (840x240, rx=16)."""
    style = (
        adaptive_theme_css(animated)
        if mode is None
        else fixed_theme_css(mode, animated)
    )
    defs = common_defs(
        mode,
        '    <clipPath id="hero-card-clip">\n      <rect x="2" y="2" width="836" height="236" rx="16"/>\n    </clipPath>',
    )

    sky = _theme_color(mode, "sky")
    indigo = _theme_color(mode, "indigo")
    emerald = _theme_color(mode, "emerald")
    cyan = _theme_color(mode, "cyan")
    violet = _theme_color(mode, "violet")
    muted = _theme_color(mode, "muted")

    glow_cls = "anim-breathe" if animated else ""
    border_cls = "anim-border" if animated else ""
    pulse_cls = "anim-pulse" if animated else ""
    cursor_cls = "anim-cursor" if animated else ""
    shimmer_rect = (
        '<rect x="0" y="2" width="240" height="2.8" fill="url(#grad-shimmer)" class="anim-shimmer"/>'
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
    px = 26
    for idx, (label, tier) in enumerate(pills):
        markup, w = render_pill(
            px,
            122,
            label,
            tier,
            height=22,
            font_size=9.5,
            with_dot=True,
            dot_delay=idx * 0.25,
            animated=animated,
            mode=mode,
            rx=11,
        )
        pill_parts.append(markup)
        px += w + 7

    # ECG / Latency telemetry waveform path across x=38..516 inside bottom-left card
    ecg_path = (
        "M 38 198 L 96 198 L 106 198 L 112 190 L 118 206 L 125 182 L 132 208 "
        "L 138 198 L 210 198 L 218 192 L 224 204 L 231 180 L 238 207 L 244 198 "
        "L 328 198 L 336 191 L 343 205 L 350 183 L 357 206 L 363 198 "
        "L 442 198 L 449 192 L 456 204 L 463 181 L 470 206 L 476 198 L 516 198"
    )
    if animated:
        ecg_live = (
            f'<path d="{ecg_path}" fill="none" stroke="{sky}" stroke-width="1.6" '
            f'stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="110 420">'
            f'<animate attributeName="stroke-dashoffset" from="530" to="0" dur="3.4s" repeatCount="indefinite"/>'
            f"</path>"
            f'<circle r="3" fill="{emerald}">'
            f'<animateMotion path="{ecg_path}" dur="3.4s" repeatCount="indefinite"/>'
            f"</circle>"
        )
    else:
        ecg_live = (
            f'<path d="{ecg_path}" fill="none" stroke="{sky}" stroke-width="1.5" '
            f'stroke-linecap="round" stroke-linejoin="round" stroke-opacity="0.85"/>'
            f'<circle cx="463" cy="181" r="3" fill="{emerald}"/>'
        )

    # Orchestration orbital ring path connecting 4 nodes inside right panel
    orbit_path = (
        "M 682 70 C 728 70, 756 85, 756 115 "
        "C 756 145, 728 160, 682 160 "
        "C 636 160, 608 145, 608 115 "
        "C 608 85, 636 70, 682 70"
    )
    if animated:
        orbit_packets = (
            f'<circle r="3.2" fill="{sky}">'
            f'<animateMotion path="{orbit_path}" dur="4.6s" begin="0s" repeatCount="indefinite"/>'
            f"</circle>"
            f'<circle r="2.8" fill="{emerald}">'
            f'<animateMotion path="{orbit_path}" dur="4.6s" begin="2.3s" repeatCount="indefinite"/>'
            f"</circle>"
        )
    else:
        orbit_packets = (
            f'<circle cx="746" cy="92" r="3.2" fill="{sky}"/>'
            f'<circle cx="618" cy="138" r="2.8" fill="{emerald}"/>'
        )

    cursor_tspan = (
        f'<tspan class="{cursor_cls}" fill="{sky}"> ▋</tspan>'
        if animated
        else f'<tspan fill="{sky}"> ▋</tspan>'
    )

    desc_suffix = "" if animated else " (static fallback)"
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 240" width="840" height="240" role="img" aria-labelledby="hero-title hero-desc">
  <title id="hero-title">Hardik Sankhla — AI Systems Engineer</title>
  <desc id="hero-desc">Obsidian glassmorphic telemetry hero banner for Hardik Sankhla, AI Systems Engineer specializing in LLM Engineering, Agentic AI, and Observability{desc_suffix}</desc>
{style}
{defs}

  <rect x="2" y="2" width="836" height="236" rx="16" class="bg-canvas"/>
  <g clip-path="url(#hero-card-clip)">
    <rect x="2" y="2" width="836" height="236" fill="url(#persp-grid)"/>
    <rect x="2" y="2" width="836" height="236" fill="url(#dot-matrix)"/>
    <rect x="2" y="2" width="836" height="236" fill="url(#grid-vignette)"/>
    <g transform="translate(150 48) scale(2.08 1)">
      <circle cx="0" cy="0" r="120" fill="url(#aurora-sky)" class="{glow_cls}"/>
    </g>
    <g transform="translate(470 195) scale(2.16 1)">
      <circle cx="0" cy="0" r="120" fill="url(#aurora-indigo)" class="{glow_cls}"/>
    </g>
    <g transform="translate(735 70) scale(1.70 1)">
      <circle cx="0" cy="0" r="115" fill="url(#aurora-emerald)" class="{glow_cls}"/>
    </g>
    <rect x="2" y="2" width="836" height="2.6" fill="url(#grad-accent)" class="{border_cls}"/>
    {shimmer_rect}
  </g>
  <rect x="2" y="2" width="836" height="236" rx="16" fill="none" stroke="{_theme_color(mode, 'border')}" stroke-width="1"/>
  <rect x="3" y="3" width="834" height="234" rx="15" class="glass-spec"/>

  <!-- Terminal command prompt -->
  <text x="26" y="34" font-family="{FONT_MONO}" font-size="11">
    <tspan fill="{emerald}" font-weight="600">hardik@systems</tspan><tspan fill="{muted}">:</tspan><tspan fill="{indigo}" font-weight="500">~/ai-infra</tspan><tspan fill="{muted}"> $ </tspan><tspan class="text-mono">whoami --telemetry</tspan>
  </text>

  <!-- Main identity -->
  <text x="26" y="73" font-size="26" font-weight="700" letter-spacing="-0.6" class="text-main">Hardik Sankhla</text>
  <g>
    <rect x="254" y="51" width="150" height="24" rx="12" class="pill-primary-bg"/>
    <circle cx="268" cy="63" r="3" fill="{emerald}" class="{pulse_cls}"/>
    <text x="334" y="66.5" text-anchor="middle" font-size="10.2" class="pill-primary-txt">AI Systems Engineer</text>
  </g>

  <!-- Role subtitle with terminal typewriter cursor -->
  <text x="26" y="102" font-size="10.4" font-weight="500" class="text-mono-muted">AI Systems Engineer · LLM Engineering · Agentic AI · Observability{cursor_tspan}</text>

  <!-- Primary stack pills -->
  {"".join(pill_parts)}

  <!-- Bottom-left Live Telemetry Pulse Bento Panel -->
  <rect x="26" y="156" width="504" height="64" rx="11" class="bg-sub"/>
  <rect x="27" y="157" width="502" height="62" rx="10" class="glass-spec"/>
  <circle cx="42" cy="173" r="3.4" fill="{emerald}" class="{pulse_cls}"/>
  <text x="52" y="176" font-size="9.2" font-weight="600" letter-spacing="0.8" class="text-mono-muted">TELEMETRY PULSE</text>
  <text x="516" y="176" text-anchor="end" font-size="9.5" class="text-mono-muted">p99: <tspan fill="{sky}" font-weight="600">42ms</tspan> · OTEL: <tspan fill="{emerald}" font-weight="600">ACTIVE</tspan> · EVAL GATE: <tspan fill="{emerald}" font-weight="600">PASS</tspan></text>
  <line x1="38" y1="184" x2="516" y2="184" class="divider"/>
  <line x1="38" y1="198" x2="516" y2="198" stroke="{_theme_color(mode, 'border_soft')}" stroke-width="0.8" stroke-dasharray="3 3"/>
  <path d="{ecg_path}" fill="none" stroke="{sky}" stroke-opacity="0.22" stroke-width="1.2"/>
  {ecg_live}

  <!-- Right Glassmorphic Orchestration Node Ring Panel -->
  <rect x="546" y="20" width="270" height="200" rx="13" class="bg-sub"/>
  <rect x="547" y="21" width="268" height="198" rx="12" class="glass-spec"/>
  <circle cx="564" cy="37" r="3.5" fill="{sky}" class="{pulse_cls}"/>
  <text x="574" y="40" font-size="9.5" font-weight="600" letter-spacing="0.8" class="text-mono-muted">ORCHESTRATION RING</text>
  <rect x="748" y="28" width="54" height="18" rx="9" class="pill-ai-bg"/>
  <text x="775" y="40" text-anchor="middle" font-size="8.5" class="pill-ai-txt">4 NODES</text>
  <line x1="560" y1="50" x2="802" y2="50" class="divider"/>

  <!-- Orbital Bezier paths & nodes -->
  <path d="{orbit_path}" fill="none" stroke="url(#grad-cyan-indigo)" stroke-width="1.3" stroke-opacity="0.55" stroke-dasharray="4 3"/>
  <circle cx="682" cy="115" r="18" fill="none" stroke="{_theme_color(mode, 'border_soft')}" stroke-width="1" stroke-dasharray="2 2"/>
  <circle cx="682" cy="115" r="4.5" fill="{indigo}" class="{pulse_cls}"/>
  <text x="682" y="133" text-anchor="middle" font-size="8" letter-spacing="0.7" class="text-mono-subtle">TRACE SYNC</text>
  {orbit_packets}

  <!-- 4 Ring Nodes -->
  <g>
    <rect x="641" y="59" width="82" height="22" rx="11" class="pill-ai-bg"/>
    <text x="682" y="73.2" text-anchor="middle" font-size="9.2" class="pill-ai-txt">LLM Core</text>
    <rect x="716" y="104" width="84" height="22" rx="11" class="pill-ml-bg"/>
    <text x="758" y="118.2" text-anchor="middle" font-size="9.2" class="pill-ml-txt">Agent Graph</text>
    <rect x="637" y="149" width="90" height="22" rx="11" class="pill-primary-bg"/>
    <text x="682" y="163.2" text-anchor="middle" font-size="9.2" class="pill-primary-txt">OTel Tracing</text>
    <rect x="562" y="104" width="88" height="22" rx="11" class="pill-exp-bg"/>
    <text x="606" y="118.2" text-anchor="middle" font-size="9.2" class="pill-exp-txt">Release Gate</text>
  </g>

  <line x1="560" y1="181" x2="802" y2="181" class="divider"/>
  <text x="562" y="197" font-size="9.2" class="text-mono">BASE · <tspan fill="{muted}">Jodhpur, IN · UTC+5:30</tspan></text>
  <text x="562" y="211" font-size="9.2" class="text-mono">STACK · <tspan fill="{muted}">FastAPI · LangGraph · LGTM</tspan></text>
</svg>
"""


def generate_architecture_svg(animated: bool) -> str:
    """Generate High-Precision 3-Swimlane Data-Flow Blueprint (840x344)."""
    style = adaptive_theme_css(animated)
    defs = common_defs(
        None,
        '    <clipPath id="arch-clip"><rect x="2" y="2" width="836" height="340" rx="16"/></clipPath>',
    )

    pulse_cls = "anim-pulse" if animated else ""
    ring_cls = "anim-ring" if animated else ""
    flow_cls = "anim-flow" if animated else ""
    border_cls = "anim-border" if animated else ""

    swimlanes = [
        {
            "num": "LANE 01",
            "title": "Ingress & Orchestration",
            "sub": "API gateway & multi-agent graphs",
            "y": 54,
            "accent": "var(--sky)",
            "nodes": [
                ("FastAPI", 264, 120, "primary", True, 0.0),
                ("LangGraph", 398, 128, "ai", True, 0.6),
                ("AutoGen", 540, 120, "ai", False, 0.0),
                ("CrewAI", 674, 120, "ml", False, 0.0),
            ],
        },
        {
            "num": "LANE 02",
            "title": "Async Backbone & State",
            "sub": "Queues, workers, SQL & vectors",
            "y": 152,
            "accent": "var(--indigo)",
            "nodes": [
                ("Redis", 264, 92, "primary", False, 0.0),
                ("RabbitMQ", 366, 104, "exposure", False, 0.0),
                ("Celery", 480, 92, "exposure", False, 0.0),
                ("PostgreSQL", 582, 108, "primary", False, 0.0),
                ("ChromaDB", 700, 102, "ai", False, 0.0),
            ],
        },
        {
            "num": "LANE 03",
            "title": "Eval & Observability Plane",
            "sub": "LGTM tracing & release gates",
            "y": 250,
            "accent": "var(--emerald)",
            "nodes": [
                ("OpenTelemetry", 262, 114, "primary", True, 1.2),
                ("Prometheus", 384, 96, "exposure", False, 0.0),
                ("Loki", 488, 64, "exposure", False, 0.0),
                ("Grafana", 560, 82, "ai", False, 0.0),
                ("CI/CD Release Gates", 650, 152, "primary", False, 0.0),
            ],
        },
    ]

    lanes_markup = []
    for lane_idx, lane in enumerate(swimlanes):
        ly = lane["y"]
        nodes_svg = []
        for label, nx, nw, tier, heartbeat, delay in lane["nodes"]:
            bg_cls, txt_cls, dot_col = TIER_STYLES[tier]
            node_h = 38
            ny = ly + 19
            ring_svg = ""
            if heartbeat:
                ring_style = f' style="animation-delay: {delay:.1f}s;"'
                ring_svg = (
                    (
                        f'<circle cx="{nx + 13}" cy="{ny + 19}" r="4.5" fill="none" stroke="{dot_col}" '
                        f'stroke-width="1.3" class="{ring_cls}"{ring_style}/>'
                    )
                    if animated
                    else f'<circle cx="{nx + 13}" cy="{ny + 19}" r="5" fill="none" stroke="{dot_col}" stroke-opacity="0.35" stroke-width="1"/>'
                )
            dot_attr = (
                f' class="{pulse_cls}" style="animation-delay: {delay:.1f}s;"'
                if animated and heartbeat
                else ""
            )
            text_x = nx + 18 + (nw - 20) / 2
            nodes_svg.append(
                f"<g>"
                f'<rect x="{nx}" y="{ny}" width="{nw}" height="{node_h}" rx="8" class="{bg_cls}"/>'
                f"{ring_svg}"
                f'<circle cx="{nx + 13}" cy="{ny + 19}" r="2.8" fill="{dot_col}"{dot_attr}/>'
                f'<text x="{text_x:.1f}" y="{ny + 22.3}" text-anchor="middle" font-size="9.0" class="{txt_cls}">{escape(label)}</text>'
                f"</g>"
            )

        lanes_markup.append(f"""  <g>
    <rect x="22" y="{ly}" width="796" height="76" rx="12" class="bg-bento"/>
    <rect x="23" y="{ly + 1}" width="794" height="74" rx="11" class="glass-spec"/>
    <rect x="22" y="{ly + 12}" width="3" height="52" rx="1.5" fill="{lane['accent']}"/>
    <circle cx="40" cy="{ly + 21}" r="3" fill="{lane['accent']}" class="{pulse_cls if animated else ''}" style="animation-delay: {lane_idx * 0.4:.1f}s;"/>
    <text x="50" y="{ly + 24}" font-size="9" font-weight="600" letter-spacing="0.8" fill="{lane['accent']}" font-family="{FONT_MONO}">{lane['num']}</text>
    <text x="36" y="{ly + 44}" font-size="12.5" font-weight="700" class="text-main">{escape(lane['title'])}</text>
    <text x="36" y="{ly + 60}" font-size="9.3" class="text-muted">{escape(lane['sub'])}</text>
    <line x1="250" y1="{ly + 12}" x2="250" y2="{ly + 64}" class="divider"/>
    {"".join(nodes_svg)}
  </g>""")

    flow_paths = [
        ("M 324 130 C 324 140, 310 142, 310 152", "var(--sky)", "0s", "2.1s"),
        ("M 462 130 C 462 140, 418 142, 418 152", "var(--cyan)", "0.6s", "2.3s"),
        ("M 600 130 C 600 140, 636 142, 636 152", "var(--indigo)", "1.1s", "2.5s"),
        ("M 310 228 C 310 238, 325 240, 325 250", "var(--emerald)", "0.3s", "2.2s"),
        ("M 526 228 C 526 238, 447 240, 447 250", "var(--amber)", "0.9s", "2.4s"),
        ("M 636 228 C 636 238, 635 240, 635 250", "var(--cyan)", "1.4s", "2.2s"),
        ("M 726 250 C 792 250, 812 210, 812 150 C 812 104, 804 92, 794 92", "var(--emerald)", "0.4s", "3.8s"),
    ]
    connectors_svg = []
    for idx, (d, col, delay, dur) in enumerate(flow_paths):
        dash_attr = ' stroke-dasharray="5 3"' if idx < 6 else ' stroke-dasharray="4 4"'
        flow_style = f' class="{flow_cls}"' if animated else ""
        connectors_svg.append(
            f'<path d="{d}" fill="none" stroke="{col}" stroke-width="1.5" stroke-opacity="0.72"{dash_attr}{flow_style}/>'
        )
        if animated:
            connectors_svg.append(
                f'<circle r="2.8" fill="{col}">'
                f'<animateMotion path="{d}" dur="{dur}" begin="{delay}" repeatCount="indefinite"/>'
                f"</circle>"
            )
        else:
            # Place static indicator dots cleanly on the 3 main vertical gaps
            if idx in (0, 3, 6):
                px_pt = {"0": (317, 141), "3": (318, 239), "6": (812, 150)}[str(idx)]
                connectors_svg.append(f'<circle cx="{px_pt[0]}" cy="{px_pt[1]}" r="2.8" fill="{col}"/>')

    desc_suffix = "" if animated else " (static fallback)"
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 344" width="840" height="344" role="img" aria-labelledby="arch-title arch-desc">
  <title id="arch-title">System Architecture — Data-Flow Blueprint</title>
  <desc id="arch-desc">3-swimlane data-flow blueprint connecting Ingress and Orchestration, Async Backbone and State, and Evaluation and Observability Plane{desc_suffix}</desc>
{style}
{defs}
  <rect x="2" y="2" width="836" height="340" rx="16" class="bg-canvas"/>
  <g clip-path="url(#arch-clip)">
    <rect x="2" y="2" width="836" height="340" fill="url(#dot-matrix)"/>
    <rect x="2" y="2" width="836" height="340" fill="url(#grid-vignette)"/>
    <rect x="2" y="2" width="836" height="2.4" fill="url(#grad-accent)" class="{border_cls}"/>
  </g>
  <rect x="2" y="2" width="836" height="340" rx="16" fill="none" stroke="var(--border)" stroke-width="1"/>
  <rect x="3" y="3" width="834" height="338" rx="15" class="glass-spec"/>

  <!-- Header -->
  <circle cx="30" cy="27" r="4" fill="var(--sky)" class="{pulse_cls}"/>
  <text x="42" y="30.5" font-size="11" font-weight="700" letter-spacing="0.8" class="text-mono">DATA-FLOW BLUEPRINT</text>
  <text x="196" y="30.5" font-size="11" class="text-muted">·  Ingress → Async Backbone → Evaluation &amp; LGTM Plane</text>
  <rect x="634" y="15" width="184" height="24" rx="12" class="pill-primary-bg"/>
  <circle cx="649" cy="27" r="3" fill="var(--emerald)" class="{pulse_cls}"/>
  <text x="732" y="30.2" text-anchor="middle" font-size="9.5" class="pill-primary-txt">OTel · Release Gate Active</text>

  <!-- Swimlanes -->
{chr(10).join(lanes_markup)}

  <!-- Directional Data-Flow Connectors -->
  <g>
    {"".join(connectors_svg)}
  </g>
</svg>
"""


TECH_TILES = [
    {
        "slug": "01-languages",
        "num": "01",
        "title": "Languages & Core",
        "meta": "CORE",
        "tier": "primary",
        "accent": "var(--emerald)",
        "dashed": False,
        "rows": [
            [("Python", "primary"), ("SQL", "exposure")],
            [("TypeScript", "exposure"), ("Bash", "exposure")],
        ],
    },
    {
        "slug": "02-llm-rag",
        "num": "02",
        "title": "LLM & RAG Systems",
        "meta": "LLM",
        "tier": "ai",
        "accent": "var(--cyan)",
        "dashed": False,
        "rows": [
            [("LangChain", "ai"), ("ChromaDB", "ai")],
            [("OpenAI API", "exposure"), ("Ollama", "exposure")],
        ],
    },
    {
        "slug": "03-agentic-ai",
        "num": "03",
        "title": "Agentic AI",
        "meta": "AGENTS",
        "tier": "ai",
        "accent": "var(--cyan)",
        "dashed": False,
        "rows": [
            [("LangGraph", "ai"), ("AutoGen", "ai")],
            [("CrewAI", "ai"), ("AutoGPT", "exposure")],
        ],
    },
    {
        "slug": "04-backend",
        "num": "04",
        "title": "Backend Systems",
        "meta": "API",
        "tier": "primary",
        "accent": "var(--emerald)",
        "dashed": False,
        "rows": [
            [("FastAPI", "primary"), ("Celery", "exposure")],
            [("RabbitMQ", "exposure"), ("Nginx", "exposure")],
        ],
    },
    {
        "slug": "05-databases",
        "num": "05",
        "title": "Databases & Cache",
        "meta": "DATA",
        "tier": "primary",
        "accent": "var(--emerald)",
        "dashed": False,
        "rows": [
            [("PostgreSQL", "primary"), ("Redis", "exposure")],
            [("ChromaDB", "ai")],
        ],
    },
    {
        "slug": "06-ml-data",
        "num": "06",
        "title": "ML & Data Science",
        "meta": "ML",
        "tier": "ml",
        "accent": "var(--violet)",
        "dashed": False,
        "rows": [
            [("XGBoost", "ml"), ("PyTorch", "ml")],
            [("scikit-learn", "exposure"), ("Pandas", "exposure")],
        ],
    },
    {
        "slug": "07-observability",
        "num": "07",
        "title": "Observability & Eval",
        "meta": "OTEL",
        "tier": "primary",
        "accent": "var(--emerald)",
        "dashed": False,
        "rows": [
            [("OpenTelemetry", "primary"), ("Grafana", "ai")],
            [("Loki", "exposure"), ("Prometheus", "exposure")],
        ],
    },
    {
        "slug": "08-cloud-infra",
        "num": "08",
        "title": "Cloud & Infra",
        "meta": "INFRA",
        "tier": "primary",
        "accent": "var(--emerald)",
        "dashed": False,
        "rows": [
            [("Docker", "primary"), ("AWS", "exposure")],
            [("GitHub Actions", "exposure"), ("Linux", "exposure")],
        ],
    },
    {
        "slug": "09-exposure",
        "num": "09",
        "title": "Workflow & Exposure",
        "meta": "EXP",
        "tier": "exposure",
        "accent": "var(--amber)",
        "dashed": True,
        "rows": [
            [("Airflow", "exposure"), ("Kubernetes", "exposure")],
            [("Kafka", "exposure"), ("MLflow", "exposure")],
        ],
    },
]


def render_tech_tile_inner(tile: dict, ox: int, oy: int, idx: int, animated: bool) -> str:
    """Render inner content of a 264x112 Module Card at (ox, oy)."""
    card_cls = "bg-bento-dashed" if tile["dashed"] else "bg-bento"
    clip_id = f"tile-clip-{idx}"
    pulse_cls = (
        f' class="anim-pulse" style="animation-delay: {idx * 0.22:.2f}s;"'
        if animated
        else ""
    )
    rows_svg = []
    ry = oy + 44
    pill_idx = 0
    for row in tile["rows"]:
        rx = ox + 13
        for label, tier in row:
            delay = (idx * 0.18) + (pill_idx * 0.28)
            markup, w = render_pill(
                rx,
                ry,
                label,
                tier,
                height=23,
                font_size=9.5,
                with_dot=True,
                dot_delay=delay,
                animated=animated,
                rx=11,
            )
            rows_svg.append(markup)
            rx += w + 7
            pill_idx += 1
        ry += 29

    return f"""  <g class="tile-card">
    <rect x="{ox}" y="{oy}" width="264" height="112" rx="14" class="{card_cls}"/>
    <g clip-path="url(#{clip_id})">
      <rect x="{ox}" y="{oy}" width="264" height="3" fill="{tile['accent']}"/>
    </g>
    <rect x="{ox + 1}" y="{oy + 1}" width="262" height="110" rx="13" class="glass-spec"/>
    <circle cx="{ox + 17}" cy="{oy + 22}" r="3.6" fill="{tile['accent']}"{pulse_cls}/>
    <text x="{ox + 28}" y="{oy + 25.5}" font-size="12" font-weight="600" class="text-main">{escape(tile['title'])}</text>
    <text x="{ox + 250}" y="{oy + 25}" text-anchor="end" font-size="8.8" letter-spacing="0.7" class="text-mono-subtle">{tile['num']} · {escape(tile['meta'])}</text>
    <line x1="{ox + 12}" y1="{oy + 35}" x2="{ox + 252}" y2="{oy + 35}" class="divider"/>
    {"".join(rows_svg)}
  </g>"""


def generate_tech_tile_svg(tile: dict, idx: int, animated: bool) -> str:
    """Generate standalone 268x116 responsive Module Card."""
    style = adaptive_theme_css(animated)
    clip_def = f'    <clipPath id="tile-clip-{idx}"><rect x="2" y="2" width="264" height="112" rx="14"/></clipPath>'
    defs = common_defs(None, clip_def)
    inner = render_tech_tile_inner(tile, 2, 2, idx, animated)
    desc_suffix = "" if animated else " (static fallback)"
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 268 116" width="268" height="116" role="img" aria-labelledby="tile-title tile-desc">
  <title id="tile-title">{escape(tile['title'])}</title>
  <desc id="tile-desc">Kinetic Telemetry module card for {escape(tile['title'])}{desc_suffix}</desc>
{style}
{defs}
{inner}
</svg>
"""


def generate_composite_tech_svg(animated: bool) -> str:
    """Generate composite 840x408 3x3 Module Matrix for technology-stack.svg."""
    style = adaptive_theme_css(animated)
    clips = []
    tiles_svg = []
    for idx, tile in enumerate(TECH_TILES):
        col = idx % 3
        row = idx // 3
        ox = 12 + col * 276
        oy = 14 + row * 120
        clips.append(
            f'    <clipPath id="tile-clip-{idx}"><rect x="{ox}" y="{oy}" width="264" height="112" rx="14"/></clipPath>'
        )
        tiles_svg.append(render_tech_tile_inner(tile, ox, oy, idx, animated))

    defs = common_defs(None, "\n".join(clips))
    legend = []
    lx = 22
    for idx, (label, tier) in enumerate([
        ("Primary", "primary"),
        ("AI/ML Core", "ai"),
        ("ML Specialized", "ml"),
        ("Exposure", "exposure"),
    ]):
        markup, w = render_pill(
            lx,
            376,
            label,
            tier,
            height=21,
            font_size=9.2,
            with_dot=True,
            dot_delay=idx * 0.25,
            animated=animated,
            rx=10,
        )
        legend.append(markup)
        lx += w + 8

    desc_suffix = "" if animated else " (static fallback)"
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 840 408" width="840" height="408" role="img" aria-labelledby="tech-title tech-desc">
  <title id="tech-title">Technical Ecosystem — 3x3 Module Matrix</title>
  <desc id="tech-desc">3x3 Kinetic Telemetry matrix categorizing languages, LLM/RAG, agentic AI, backend, databases, ML, observability, cloud, and exposure tools{desc_suffix}</desc>
{style}
{defs}
  <rect x="2" y="2" width="836" height="404" rx="16" class="bg-canvas"/>
  <rect x="2" y="2" width="836" height="404" rx="16" fill="none" stroke="var(--border)" stroke-width="1"/>
{chr(10).join(tiles_svg)}
  {"".join(legend)}
  <text x="818" y="390" text-anchor="end" font-size="9.5" class="text-mono-muted">9 Modules · Color-coded proficiency tiers</text>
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
        "line1": "Offline evaluation harness with versioned test cases + OpenTelemetry traces.",
        "line2": "Policy scorecards & release gates blocking quality regressions.",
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
        "kind": "rag",
        "badge": "ASSISTANT · RAG",
        "badge_tier": "ai",
        "source": "Case Study ↗",
        "title": "AI-Powered Chatbot",
        "lines": [
            "Context-aware support assistant",
            "with query rewriting, session",
            "memory & guardrails (~35% faster).",
        ],
        "pills": [
            ("Python", "primary"),
            ("LangChain", "ai"),
            ("OpenAI", "ai"),
            ("FastAPI", "primary"),
            ("ChromaDB", "ai"),
        ],
    },
    {
        "slug": "03-predictive-maintenance-mlops",
        "layout": "card",
        "kind": "mlops",
        "badge": "PLATFORM · MLOPS",
        "badge_tier": "ml",
        "source": "Case Study ↗",
        "title": "Predictive Maintenance MLOps",
        "lines": [
            "Failure-risk prediction with",
            "validated sensor pipelines, drift",
            "checks & Airflow retraining.",
        ],
        "pills": [
            ("Python", "primary"),
            ("XGBoost", "ml"),
            ("Airflow", "exposure"),
            ("Docker", "primary"),
            ("FastAPI", "primary"),
        ],
    },
    {
        "slug": "04-relay-connect",
        "layout": "card",
        "kind": "tunnel",
        "badge": "CLI · INFRA",
        "badge_tier": "primary",
        "source": "GitHub Repo ↗",
        "title": "relay-connect",
        "lines": [
            "Secure remote connections and",
            "deploys with zero open ports,",
            "zero passwords & gRPC mesh.",
        ],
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
        "kind": "agents",
        "badge": "ENGINE · AGENTS",
        "badge_tier": "ai",
        "source": "GitHub Repo ↗",
        "title": "Mastering Agentic Design Patterns",
        "lines": [
            "Multi-agent orchestration, tool",
            "integration & evals across AutoGen,",
            "LangGraph, CrewAI & AutoGPT.",
        ],
        "pills": [
            ("AutoGen", "ai"),
            ("LangGraph", "ai"),
            ("CrewAI", "ai"),
            ("AutoGPT", "exposure"),
        ],
    },
]


def _render_project_micro_illustration(kind: str, animated: bool) -> str:
    """Render custom geometric telemetry micro-illustration on right side of 2x2 cards."""
    frame = (
        '<rect x="276" y="48" width="114" height="76" rx="9" class="bg-sub"/>'
        '<rect x="277" y="49" width="112" height="74" rx="8" class="glass-spec"/>'
    )
    pulse_cls = "anim-pulse" if animated else ""
    ring_cls = "anim-ring" if animated else ""

    if kind == "rag":
        bars = [
            (68, 52, "var(--emerald)", "0.94", "0s"),
            (82, 46, "var(--cyan)", "0.89", "0.3s"),
            (96, 38, "var(--indigo)", "0.81", "0.6s"),
            (110, 28, "var(--muted)", "0.67", "0.9s"),
        ]
        bar_svg = []
        for by, bw, col, score, delay in bars:
            anim_attr = f' class="anim-span" style="animation-delay: {delay};"' if animated else ""
            bar_svg.append(
                f'<rect x="304" y="{by}" width="54" height="5" rx="2.5" fill="var(--border)"/>'
                f'<rect x="304" y="{by}" width="{bw}" height="5" rx="2.5" fill="{col}"{anim_attr}/>'
                f'<text x="383" y="{by + 4.8}" text-anchor="end" font-size="7" class="text-mono-muted">{score}</text>'
            )
        return (
            frame
            + f'<text x="284" y="60" font-size="7.5" font-weight="600" letter-spacing="0.6" class="text-mono-muted">VECTOR SIM</text>'
            + f'<circle cx="290" cy="84" r="4" fill="var(--cyan)" class="{pulse_cls}"/>'
            + '<path d="M 294 84 Q 299 70 304 70.5 M 294 84 L 304 84.5 M 294 84 Q 299 98 304 98.5" fill="none" stroke="var(--cyan)" stroke-opacity="0.45" stroke-width="1"/>'
            + "".join(bar_svg)
        )

    if kind == "mlops":
        wave_d = "M 284 96 Q 296 86 308 93 T 330 88 T 350 67 T 368 89 T 383 84"
        wave_anim = (
            f'<path d="{wave_d}" fill="none" stroke="var(--amber)" stroke-width="1.7" stroke-linecap="round" stroke-dasharray="140">'
            f'<animate attributeName="stroke-dashoffset" from="140" to="0" dur="3.2s" repeatCount="indefinite"/>'
            f"</path>"
            f'<circle cx="350" cy="67" r="6" fill="none" stroke="var(--amber)" stroke-width="1.2" class="{ring_cls}"/>'
            if animated
            else f'<path d="{wave_d}" fill="none" stroke="var(--amber)" stroke-width="1.6" stroke-linecap="round"/>'
        )
        return (
            frame
            + '<text x="284" y="60" font-size="7.5" font-weight="600" letter-spacing="0.6" class="text-mono-muted">SENSOR DRIFT</text>'
            + '<line x1="284" y1="71" x2="383" y2="71" stroke="var(--amber)" stroke-opacity="0.45" stroke-width="0.9" stroke-dasharray="3 2"/>'
            + '<line x1="284" y1="106" x2="383" y2="106" stroke="var(--border-soft)" stroke-width="0.9" stroke-dasharray="3 2"/>'
            + f'<path d="{wave_d}" fill="none" stroke="var(--amber)" stroke-opacity="0.22" stroke-width="1.2"/>'
            + wave_anim
            + f'<circle cx="350" cy="67" r="3" fill="var(--amber)" class="{pulse_cls}"/>'
            + '<text x="383" y="118" text-anchor="end" font-size="7.2" fill="var(--amber)" font-family="' + FONT_MONO + '">ANOMALY</text>'
        )

    if kind == "tunnel":
        t_top = "M 307 83 L 359 83"
        t_bot = "M 359 91 L 307 91"
        packets = (
            f'<circle r="2.3" fill="var(--emerald)"><animateMotion path="{t_top}" dur="1.8s" repeatCount="indefinite"/></circle>'
            f'<circle r="2.3" fill="var(--sky)"><animateMotion path="{t_bot}" dur="1.8s" begin="0.9s" repeatCount="indefinite"/></circle>'
            if animated
            else '<circle cx="333" cy="83" r="2.3" fill="var(--emerald)"/><circle cx="333" cy="91" r="2.3" fill="var(--sky)"/>'
        )
        return (
            frame
            + '<text x="284" y="60" font-size="7.5" font-weight="600" letter-spacing="0.6" class="text-mono-muted">ZERO-PORT TUNNEL</text>'
            + '<rect x="284" y="77" width="23" height="20" rx="5" class="pill-primary-bg"/>'
            + '<text x="295.5" y="90" text-anchor="middle" font-size="7" class="pill-primary-txt">CLI</text>'
            + '<rect x="359" y="77" width="25" height="20" rx="5" class="pill-ai-bg"/>'
            + '<text x="371.5" y="90" text-anchor="middle" font-size="7" class="pill-ai-txt">MESH</text>'
            + f'<path d="{t_top}" fill="none" stroke="var(--emerald)" stroke-width="1.2" stroke-dasharray="3 2"/>'
            + f'<path d="{t_bot}" fill="none" stroke="var(--sky)" stroke-width="1.2" stroke-dasharray="3 2"/>'
            + packets
            + '<text x="333" y="116" text-anchor="middle" font-size="7.2" class="text-mono-muted">0 PORTS OPEN · TLS</text>'
        )

    # kind == "agents": Multi-agent node graph
    e1 = "M 333 91 L 300 78"
    e2 = "M 333 91 L 366 78"
    e3 = "M 333 91 L 333 110"
    agent_pkts = (
        f'<circle r="2.2" fill="var(--sky)"><animateMotion path="{e1}" dur="1.9s" repeatCount="indefinite"/></circle>'
        f'<circle r="2.2" fill="var(--violet)"><animateMotion path="{e2}" dur="2.1s" begin="0.5s" repeatCount="indefinite"/></circle>'
        f'<circle r="2.2" fill="var(--emerald)"><animateMotion path="{e3}" dur="1.7s" begin="1.0s" repeatCount="indefinite"/></circle>'
        if animated
        else '<circle cx="316" cy="84" r="2.2" fill="var(--sky)"/><circle cx="350" cy="84" r="2.2" fill="var(--violet)"/>'
    )
    return (
        frame
        + '<text x="284" y="59" font-size="7.2" font-weight="600" letter-spacing="0.5" class="text-mono-muted">AGENT GRAPH</text>'
        + f'<path d="{e1} {e2} {e3}" fill="none" stroke="var(--border-soft)" stroke-width="1.2"/>'
        + agent_pkts
        + f'<circle cx="333" cy="91" r="8.5" fill="none" stroke="var(--cyan)" stroke-opacity="0.45" stroke-width="1" class="{ring_cls if animated else ""}"/>'
        + '<circle cx="333" cy="91" r="6" fill="var(--cyan)" fill-opacity="0.22" stroke="var(--cyan)" stroke-width="1.2"/>'
        + '<circle cx="300" cy="78" r="4.2" fill="var(--sky)" fill-opacity="0.22" stroke="var(--sky)" stroke-width="1.1"/>'
        + '<circle cx="366" cy="78" r="4.2" fill="var(--violet)" fill-opacity="0.22" stroke="var(--violet)" stroke-width="1.1"/>'
        + '<circle cx="333" cy="110" r="4.2" fill="var(--emerald)" fill-opacity="0.22" stroke="var(--emerald)" stroke-width="1.1"/>'
        + '<text x="300" y="70" text-anchor="middle" font-size="6.4" class="text-mono-muted">PLAN</text>'
        + '<text x="366" y="70" text-anchor="middle" font-size="6.4" class="text-mono-muted">TOOL</text>'
        + '<text x="342" y="112.5" text-anchor="start" font-size="6.4" class="text-mono-muted">EVAL</text>'
    )


def generate_project_card_svg(proj: dict, animated: bool) -> str:
    """Generate flagship (840x194) or 2x2 grid (408x192) Kinetic Telemetry project card."""
    style = adaptive_theme_css(animated)
    desc_suffix = "" if animated else " (static fallback)"

    if proj["layout"] == "flagship":
        w, h = 840, 194
        defs = common_defs(
            None,
            f'    <clipPath id="proj-clip"><rect x="2" y="2" width="{w - 4}" height="{h - 4}" rx="16"/></clipPath>',
        )
        badge_svg, _ = render_pill(
            26, 20, proj["badge"], proj["badge_tier"], height=22, font_size=9.2, with_dot=True, animated=animated, rx=11
        )
        pills_svg = []
        px = 26
        for idx, (label, tier) in enumerate(proj["pills"]):
            m, pw = render_pill(
                px, 145, label, tier, height=23, font_size=9.5, with_dot=True, dot_delay=idx * 0.25, animated=animated, rx=11
            )
            pills_svg.append(m)
            px += pw + 7

        border_cls = "anim-border" if animated else ""
        pulse_cls = "anim-pulse" if animated else ""
        spark_cls = "anim-spark" if animated else ""
        shimmer = (
            '<rect x="0" y="2" width="240" height="2.6" fill="url(#grad-shimmer)" class="anim-shimmer"/>'
            if animated
            else ""
        )

        # Sparkline & Waterfall inside right mini-dashboard (x=524..816, y=18..176)
        spark_d = "M 594 84 L 620 80 L 646 82 L 672 72 L 698 74 L 726 64 L 754 66 L 788 57"
        spans = [
            ("eval.run", 614, 146, "var(--sky)", "0.0s", "94%"),
            ("rag.ctx", 622, 62, "var(--indigo)", "0.25s", "14ms"),
            ("llm.gen", 676, 68, "var(--violet)", "0.5s", "28ms"),
            ("rel.gate", 740, 26, "var(--emerald)", "0.75s", "PASS"),
        ]
        spans_svg = []
        sy = 123
        for s_name, sx, sw, scol, sdelay, sval in spans:
            span_attr = f' class="anim-span" style="animation-delay: {sdelay};"' if animated else ""
            spans_svg.append(
                f'<text x="546" y="{sy + 5}" font-size="7.5" class="text-mono-muted">{s_name}</text>'
                f'<rect x="612" y="{sy}" width="154" height="5.5" rx="2.7" fill="var(--border)"/>'
                f'<rect x="{sx}" y="{sy}" width="{sw}" height="5.5" rx="2.7" fill="{scol}"{span_attr}/>'
                f'<text x="798" y="{sy + 5}" text-anchor="end" font-size="7.5" fill="{scol}" font-family="{FONT_MONO}">{sval}</text>'
            )
            sy += 11.5

        brackets = render_corner_brackets(10, 10, w - 20, h - 20, "var(--sky)", 10, animated)

        return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" role="img" aria-labelledby="proj-title proj-desc">
  <title id="proj-title">{escape(proj['title'])}</title>
  <desc id="proj-desc">{escape(proj['line1'])} {escape(proj['line2'])}{desc_suffix}</desc>
{style}
{defs}
  <g class="tile-card">
    <rect x="2" y="2" width="{w - 4}" height="{h - 4}" rx="16" class="bg-bento"/>
    <g clip-path="url(#proj-clip)">
      <g transform="translate(145 48) scale(2.25 1)">
        <circle cx="0" cy="0" r="105" fill="url(#aurora-sky)"/>
      </g>
      <rect x="2" y="2" width="{w - 4}" height="2.6" fill="url(#grad-accent)" class="{border_cls}"/>
      {shimmer}
    </g>
    <rect x="3" y="3" width="{w - 6}" height="{h - 6}" rx="15" class="glass-spec"/>
    {brackets}
    {badge_svg}
    <text x="504" y="34" text-anchor="end" font-size="10" class="text-mono-muted">{escape(proj['source'])}</text>
    <text x="26" y="72" font-size="18.5" font-weight="700" class="text-main">{escape(proj['title'])}</text>
    <text x="26" y="96" font-size="11.5" class="text-muted">{escape(proj['line1'])}</text>
    <text x="26" y="114" font-size="11.5" class="text-muted">{escape(proj['line2'])}</text>
    <line x1="26" y1="131" x2="504" y2="131" class="divider"/>
    {"".join(pills_svg)}

    <!-- Mini Telemetry Dashboard -->
    <rect x="522" y="18" width="294" height="158" rx="12" class="bg-sub"/>
    <rect x="523" y="19" width="292" height="156" rx="11" class="glass-spec"/>
    <text x="536" y="36.5" font-size="9" font-weight="600" letter-spacing="0.7" class="text-mono-muted">EVAL SCORECARD</text>
    <rect x="698" y="24" width="106" height="19" rx="9.5" class="pill-primary-bg"/>
    <circle cx="711" cy="33.5" r="2.7" fill="var(--emerald)" class="{pulse_cls}"/>
    <text x="756" y="36.8" text-anchor="middle" font-size="8.5" class="pill-primary-txt">GATE: PASSED</text>

    <!-- Sparkline card -->
    <rect x="534" y="48" width="270" height="46" rx="8" class="bg-bento"/>
    <text x="546" y="63" font-size="8" font-weight="600" class="text-mono-muted">PASS RATE</text>
    <text x="546" y="81" font-size="13" font-weight="700" fill="var(--emerald)" font-family="{FONT_MONO}">0.94</text>
    <path d="{spark_d}" fill="none" stroke="var(--emerald)" stroke-opacity="0.22" stroke-width="1.3"/>
    <path d="{spark_d}" fill="none" stroke="var(--emerald)" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="{spark_cls}"/>
    <circle cx="788" cy="57" r="3" fill="var(--emerald)" class="{pulse_cls}"/>

    <!-- Trace Span Waterfall -->
    <rect x="534" y="101" width="270" height="64" rx="8" class="bg-bento"/>
    <text x="546" y="114" font-size="7.8" font-weight="600" letter-spacing="0.6" class="text-mono-muted">OTEL TRACE WATERFALL</text>
    {"".join(spans_svg)}
  </g>
</svg>
"""

    # 2x2 Bento Card (408x192)
    w, h = 408, 192
    defs = common_defs(
        None,
        f'    <clipPath id="proj-clip"><rect x="2" y="2" width="{w - 4}" height="{h - 4}" rx="14"/></clipPath>',
    )
    badge_svg, _ = render_pill(
        18, 17, proj["badge"], proj["badge_tier"], height=21, font_size=8.8, with_dot=True, animated=animated, rx=10.5
    )
    pills_svg = []
    px = 18
    for idx, (label, tier) in enumerate(proj["pills"]):
        m, pw = render_pill(
            px, 148, label, tier, height=22, font_size=9.0, with_dot=True, dot_delay=idx * 0.25, animated=animated, rx=11
        )
        pills_svg.append(m)
        px += pw + 5

    border_cls = "anim-border" if animated else ""
    shimmer = (
        '<rect x="0" y="2" width="160" height="2.2" fill="url(#grad-shimmer)" class="anim-shimmer"/>'
        if animated
        else ""
    )
    brackets = render_corner_brackets(9, 9, w - 18, h - 18, "var(--sky)", 8, animated)
    micro_art = _render_project_micro_illustration(proj["kind"], animated)
    title_size = 13.5 if len(proj["title"]) > 28 else 14.5
    lines_svg = "".join(
        f'<text x="18" y="{78 + i * 16}" font-size="10.8" class="text-muted">{escape(line)}</text>'
        for i, line in enumerate(proj["lines"])
    )

    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" role="img" aria-labelledby="proj-title proj-desc">
  <title id="proj-title">{escape(proj['title'])}</title>
  <desc id="proj-desc">{escape(' '.join(proj['lines']))}{desc_suffix}</desc>
{style}
{defs}
  <g class="tile-card">
    <rect x="2" y="2" width="{w - 4}" height="{h - 4}" rx="14" class="bg-bento"/>
    <g clip-path="url(#proj-clip)">
      <rect x="2" y="2" width="{w - 4}" height="2.2" fill="url(#grad-accent)" class="{border_cls}"/>
      {shimmer}
    </g>
    <rect x="3" y="3" width="{w - 6}" height="{h - 6}" rx="13" class="glass-spec"/>
    {brackets}
    {badge_svg}
    <text x="390" y="31" text-anchor="end" font-size="9.5" class="text-mono-muted">{escape(proj['source'])}</text>
    <text x="18" y="56" font-size="{title_size}" font-weight="700" class="text-main">{escape(proj['title'])}</text>
    {lines_svg}
    {micro_art}
    <line x1="18" y1="136" x2="390" y2="136" class="divider"/>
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

    print(f"Generated {len(outputs)} Kinetic Telemetry SVG assets.")


if __name__ == "__main__":
    main()

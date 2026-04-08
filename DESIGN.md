# Design Brief

## Direction
Soft, playful, emotional romance. Pastel pink and white aesthetic with warm undertones. Modern refinement with teasing interactions.

## Tone
Playful, teasing, emotionally resonant. Fake choices add charm; every interaction feels intentional and warm.

## Color Palette

| Token | OKLCH | Purpose |
| --- | --- | --- |
| Primary | L70 C35 H355 | Soft pink, main accent for buttons and highlights |
| Secondary | L85 C25 H20 | Warm blush, subtle text accents |
| Accent | L75 C40 H30 | Peachy coral, hover states and interactive feedback |
| Foreground | L15 C5 H260 | Deep charcoal, readable text on white |
| Background | L99 C0 H0 | Clean white |
| Muted | L92 C2 H270 | Soft grey, dividers and secondary backgrounds |
| Border | L93 C1 H270 | Subtle borders for depth |

## Typography
- **Display**: Bricolage Grotesque (bold, playful, distinctive)
- **Body**: DM Sans (clean, modern, warm)
- **Scale**: 16px base, 24px/32px headings, 14px labels

## Structural Zones
| Zone | Treatment |
| --- | --- |
| Page container | White (`bg-background`), centered, max-width with padding |
| Card/Message | `bg-white` with soft pink shadow (`shadow-md`), rounded-lg |
| Button base | `bg-primary`, rounded-lg, smooth transitions |
| Button hover | Scale +5%, `bg-accent`, shadow elevation |
| Button fake/disabled | Soft grey (`bg-muted`), disabled cursor |
| Popup overlay | Translucent dark backdrop, centered card with message |

## Motion & Animations
- **Screen transitions**: Fade in/out 0.5s ease
- **Scale entrance**: Scale 0.95→1 with fade-in 0.4s cubic-bezier
- **Button hover**: `scale-105` + `shadow-lg` 0.3s smooth
- **Confetti burst**: 2.5s ease-out from center, 30+ particles radiating
- **Popup appear**: Scale-in 0.3s, popup message displays for 2.5s then fades

## Component Patterns
- **Primary Button**: `bg-primary text-primary-foreground rounded-lg px-6 py-3 font-semibold hover:bg-accent hover:scale-105 transition-smooth`
- **Fake Button Response**: Popup overlay with emoji reaction, auto-dismiss after 2.5s
- **Card Content**: `bg-card p-8 rounded-lg shadow-md text-center`
- **Playful Text**: Emoji inline, warm tone, conversational voice

## Spacing & Rhythm
- Padding: 1.25rem standard (card internal), 2rem page sides
- Gap between screens: 2rem vertical, centered
- Line height: 1.6 for body text, 1.3 for headings
- Emoji spacing: Inline with 0.25em margin

## Constraints
- No dark mode in v1 (light only)
- No external libraries for animations (native CSS + React state)
- All colors via CSS tokens, no arbitrary hex values
- Confetti particles limited to 30 total for performance
- Fake buttons must not cause navigation; show popup instead

## Signature Detail
Every fake button interaction triggers a playful popup message with matching emoji tone, then auto-dismisses. This adds charm and surprise without breaking the narrative flow. Confetti bursts on celebration screens (screens 3, 4, 5) for emotional impact.

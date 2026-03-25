# BAGWORKER

## Current State
Full site with hero, lore, how-to-buy, tokenomics, live chart, Jupiter swap, meme gallery (6 images in 3-col grid), gem game, PFP maker, AI meme generator, leaderboard. Backend stores scores per Principal. Mobile menu exists but some sections not fully optimized.

## Requested Changes (Diff)

### Add
- Live price ticker bar (scrolling) at top of page using Dexscreener public API for BAGWORKER token price, 24h change, volume
- "How to Play" section directly above the game canvas with key controls and objective
- Twitter/X username login flow for leaderboard: before submitting score, user must tweet a pre-filled message with their X handle to verify intent; a button opens Twitter with pre-filled text, then they enter their @username which becomes their leaderboard name
- Nav update: remove Tokenomics link

### Modify
- Remove Tokenomics section entirely
- Meme gallery: change to small compact boxes, grid-cols-4 on desktop, grid-cols-3 on mobile, smaller aspect ratio (square small boxes ~120-150px), tighter gap
- Mobile friendliness: ensure all sections stack correctly, game canvas scales on mobile, iframes have proper mobile heights, all text/padding sizes responsive
- Leaderboard submit: replace plain name input with Twitter flow (tweet button + @username input)
- Nav links: remove TOKENOMICS

### Remove
- Tokenomics section (the StatCards with supply/tax/liquidity/holders)

## Implementation Plan
1. Add LivePriceTicker component that fetches Dexscreener API, shows scrolling ticker
2. Remove tokenomics from NAV_LINKS, remove TOKENOMICS section JSX, remove TOKENOMICS constant
3. Update meme gallery grid to cols-4/cols-3 small compact boxes
4. Add HowToPlay component above GemGame
5. Update LeaderboardSection to use Twitter flow: show tweet button, then @username input
6. General mobile improvements: responsive padding, iframe heights on mobile

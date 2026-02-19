# Avalanche Defense Event Contract

## Theme
Retro Tactical Hologrid

## Envelope Fields
- eventId: string
- eventTs: ISO timestamp
- gameId: string
- eventType: string
- playerId: string
- sessionId: string
- runId: string
- deviceType: desktop | tablet | mobile | unknown
- valueNum: number (optional)
- valueStr: string (optional)
- metadata: key-value object (optional)

## Primary Events
run_start, tower_place, tower_upgrade, wave_start, enemy_leak, wave_end, run_end

## KPI Mapping
wave drop-off, loadout win-rate, tower balance

## Validation
The API route /api/events validates payload shape using Zod before storing and optional forwarding.

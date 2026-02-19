# Avalanche Defense

## Theme
Retro Tactical Hologrid

## Core Loop
Place towers, upgrade loadouts, and survive escalating avalanche waves.

## Snowflake Analytics Story
Wave and tower events reveal loadout balance, leak points, and drop-off waves.

## Primary Events
run_start, tower_place, tower_upgrade, wave_start, enemy_leak, wave_end, run_end

## Quick Start
1. Install dependencies: npm install
2. Start dev server: npm run dev
3. Open http://localhost:3000
4. Hit game actions and inspect API summary at /api/analytics/summary?gameId=avalanche-defense

## Environment
Copy .env.example to .env.local and set:
- NEXT_PUBLIC_EVENTS_API_URL
- NEXT_PUBLIC_GAME_ID
- NEXT_PUBLIC_GAME_TITLE
- SNOWFLAKE_ACCOUNT
- SNOWFLAKE_USER
- SNOWFLAKE_PASSWORD
- SNOWFLAKE_ROLE (optional, defaults to account role)
- SNOWFLAKE_WAREHOUSE (optional, defaults to SNOW_GAMES_WH)
- SNOWFLAKE_DATABASE (optional, defaults to SNOW_GAMES_DB)
- SNOWFLAKE_SCHEMA (optional, defaults to TELEMETRY)

## Snowflake SQL
Run:
- snowflake/schema.sql
- snowflake/dashboard_queries.sql

## Plan
See IMPLEMENTATION_PLAN.md.

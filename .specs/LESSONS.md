# LESSONS - auto-maintained by scripts/lessons.py

> Machine-owned. Do NOT hand-edit. Changes are overwritten on the next `lessons.py` write.
> Canonical state lives in `.specs/lessons.json`. Edit lessons only via the script.
> promote_threshold=2 distinct features · window_days=45 · quarantine_threshold=2

## Confirmed (load these at Plan/Checks)

Corroborated across multiple features. Safe to apply as guidance.

_none_

## Candidates (under observation - do NOT load as guidance yet)

Seen once or not yet corroborated. Tracked, not trusted.

### L-001 - Para 'só as permissões que usa', compare o mapa exato de permissões por job em vez de barrar apenas escritas.
- signal: `weak_test` · recurrence: 1 feature(s) · scope: `ci` · harmful: 0
- features: fundacao
- evidence: C24 (ci)
- last seen: 2026-12-12T04:48:50Z

### L-002 - Um teste de portão de CI também afirma que nada o desliga: opções de checagem em false, continue-on-error e modo só de aviso.
- signal: `weak_test` · recurrence: 1 feature(s) · scope: `ci` · harmful: 0
- features: fundacao
- evidence: C26 (ci)
- last seen: 2026-12-12T04:48:50Z

### L-003 - Na revisão de dependências, declare fail-on-scopes com development, porque o padrão runtime deixa de fora as ferramentas que rodam código.
- signal: `ac_gap` · recurrence: 1 feature(s) · scope: `ci` · harmful: 0
- features: fundacao
- evidence: C26 (ci)
- last seen: 2026-12-12T04:48:51Z

### L-004 - Uma agenda como 'toda semana' se prova pela forma do cron, não pela presença de um schedule.
- signal: `weak_test` · recurrence: 1 feature(s) · scope: `ci` · harmful: 0
- features: fundacao
- evidence: C27 (ci)
- last seen: 2026-12-12T04:48:51Z

### L-005 - Imagem fixada por digest dentro de um run: de workflow fica fora do Dependabot; ponha-a num Dockerfile ou no Compose.
- signal: `ac_gap` · recurrence: 1 feature(s) · scope: `ci` · harmful: 0
- features: fundacao
- evidence: C29 (ci)
- last seen: 2026-12-12T04:48:52Z

## Quarantined (failed when applied - ignore)

A confirmed lesson that recurred alongside failure. Kept for the maintainer to review.

_none_

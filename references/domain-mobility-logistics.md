---
id: mobility-logistics
kind: domain
summary: Communicate location, handoff, timing, and exceptions under motion.
signals: [ride, delivery, fleet, courier, transport]
---

# Mobility and Logistics

Make origin, destination, current holder, live or stale state, ETA confidence, next event, contact, and recovery explicit. Status remains understandable without a map or color.

Support weak GPS, permissions, cancellation, rerouting, delay, offline use, and safe attention on mobile.

The domain does not require a fullscreen map, floating bottom card, large radius, moving vehicle icon, or constant animation.

## Apply to the task

Delivery example: current confirmed event → last update → expected next event → exception/contact. A route map supports this stack. Ask dispatcher vs recipient if unresolved; aggregate work and single-delivery tracking differ. Check stale/unknown estimates, denied location, narrow screens and textual status without color/map.

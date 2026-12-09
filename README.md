<p align="center">
  <img src="./assets/terminal.svg" alt="claude &quot;who is bruno duarte?&quot;" width="100%">
</p>

<h3 align="center">Senior full stack engineer. Agent-native builder.<br/>I ship with AI, and I know exactly where it breaks.</h3>

<p align="center">
  <a href="https://linkedin.com/in/bduarte10"><img src="https://img.shields.io/badge/LinkedIn-bduarte10-0A66C2?style=flat-square&logo=linkedin&logoColor=white" alt="LinkedIn"></a>
  <img src="https://img.shields.io/badge/based_in-São_Vicente,_BR-D97757?style=flat-square" alt="Based in São Vicente, BR">
  <img src="https://img.shields.io/badge/status-shipping-3fb950?style=flat-square" alt="Status: shipping">
</p>

---

### `> whoami`

5+ years shipping production software, started on the frontend and now going wall to wall: UI, APIs, data, infra.

Right now I'm building the **video player that powers products across [Globo](https://globo.com)**, one of the largest media companies in Latin America. Real traffic, real devices, zero patience for jank.

My edge is how I build. Agents do the typing, I do the thinking: specs, architecture, review and the final call. AI is my multiplier, not my crutch.

### `> cat receipts.log`

Talk is cheap, so this section updates itself every day from my public commit history.

<!-- AGENT-STATS:START -->
| | |
|---|---|
| 🤖 Commits co-authored with AI agents in 2026 | **57** |
| 📈 Share of my 136 public commits this year | **42%** |
| 🔨 Currently shipping | [hookpilot](https://github.com/bduarte10/hookpilot) · Customer Integration & Webhook Control Plane built 100% agentically with Next.js, FastAPI, PostgreSQL, OpenAPI codegen, Antigravity MCP App & multi-agent workflows |

<sub>Auto-updated by a GitHub Action. Last run: 2026-12-09</sub>
<!-- AGENT-STATS:END -->

### `> how --i-build`

```
 spec ──▶ plan ──▶ agents in parallel ──▶ verification gates ──▶ my review ──▶ ship
   ▲                                                                            │
   └──────────────────────── post-mortem: the harness learns ◀──────────────────┘
```

- **Spec first.** Nothing gets built without a written spec. Agents are fast; fast in the wrong direction is just expensive.
- **A real harness.** `CLAUDE.md` conventions, custom skills, hooks and MCP servers tuned to each codebase.
- **Parallel agents, strict gates.** Multiple agents on separate tasks, every PR through typed checks, tests and automated review before it reaches me.
- **Failures become rules.** When an agent screws up, I write the post-mortem and turn it into a harness rule so it never happens twice. See the [harness evolution log](https://github.com/bduarte10/hookpilot/blob/main/docs/HARNESS_EVOLUTION.md) in HookPilot.

### `> ls ./featured`

<table>
<tr>
<td colspan="2" valign="top">

<h3>🚗 Platewise</h3>

<img src="https://img.shields.io/badge/●_in_production-3fb950?style=for-the-badge" alt="In production"> <img src="https://img.shields.io/badge/💸_paying_customer-D97757?style=for-the-badge" alt="Paying customer"><br/><br/>
Pay-per-call B2B API that turns a Brazilian license plate into vehicle data and FIPE market value, with 12-month price history.<br/><br/>
Prepaid balance billed per lookup, Pix top-ups via Mercado Pago webhooks, 180-day cache with automatic monthly FIPE repricing, and graceful degradation: if the upstream provider is down, stale cache is served and the customer is never charged.<br/><br/>
<sub>Node 24 · TypeScript · PostgreSQL · Google Cloud Run · Pix · OpenAPI</sub>

</td>
</tr>
<tr>
<td width="50%" valign="top">

**[🪝 HookPilot](https://github.com/bduarte10/hookpilot)**<br/>
Webhook control plane for customer integrations, built end to end with AI agents as a reference architecture.<br/><br/>
HMAC verification with secret rotation, DB-enforced idempotency (proven under a 10-way concurrent race), retries with circuit breakers, dead-letter replay, schema drift detection and a built-in chaos simulator. 8-gate verification pipeline.<br/><br/>
<sub>Python · FastAPI · PostgreSQL · Next.js 15 · React 19 · MCP</sub>

</td>
<td width="50%" valign="top">

**[🔍 ATS Parsing Research](https://github.com/bduarte10/ats-parsing-research)**<br/>
Community research on how Workday, Greenhouse, Gupy, Lever and Affinda actually parse resumes, and why good candidates get filtered out by a robot.<br/><br/>
Hands-on tests on layouts, date formats and file exports, turned into practical rules anyone can apply today.<br/><br/>
<sub>Research · Portuguese · open to contributions</sub>

</td>
</tr>
</table>

### `> cat stack.ts`

```ts
const bruno = {
  home: ["TypeScript", "React", "Next.js", "Node.js"],
  alsoShippedWith: ["Python/FastAPI", "Java/Spring Boot", "C#/.NET", "PostgreSQL", "Kafka", "Redis"],
  newStack: (docs: string) => "productive in a weekend, dangerous in a week",
  belief: "stacks are tools. the product is the job.",
} as const;
```

### `> echo $CONTACT`

Open to ambitious teams, hard problems and a good PR review argument.<br/>
Best place to reach me: **[LinkedIn](https://linkedin.com/in/bduarte10)**.

<p align="center"><sub>Yes, an agent helped write this README. Obviously. I reviewed every line. 🇧🇷</sub></p>

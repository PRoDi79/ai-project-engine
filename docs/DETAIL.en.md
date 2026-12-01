# AI Project Engine

Stop rebuilding the same engineering discipline in every session and on every machine.

AI Project Engine collects rule documents for project analysis, research, coding, testing,
debugging, security, and project memory into a single Harness package and contributes them to
the agent's system prompt.

## Why

What an agent most often loses is not knowledge but **discipline**:

- evidence blurs with guesswork,
- something reported as "done" was never verified,
- a risky action runs before approval,
- the next session does not know where the project stopped.

This plugin ties those four failures to rules: evidence labels, acceptance-criteria reasoning,
risk levels with an approval record, and a project-memory layout.

## What it brings

**Five rule documents** are added as separate system-prompt sections; each can be toggled
independently:

| Document | Discipline it brings |
|---|---|
| `MASTER-RULES` | Evidence labels, requirement conversion, planning, final audit |
| `SAFETY-RULES` | L1/L2/L3 risk levels, explicit approval, data protection, credentials |
| `DEVELOPMENT-RULES` | Inspecting an existing project, change method, test strategy |
| `RESEARCH-RULES` | Source priority, verification duties, research report |
| `MODEL-ADAPTERS` | Per-model capability checks, loading order, task packages |

**Two project templates** arrive as invocable skills: a project definition and a project status.
Templates do not bloat the system prompt; they are called only when needed.

**Three commands:** `/proje` for status, `/proje-kurallari` for the rule inventory,
`/proje-sablonu` for the full template text.

## How it works

1. When installed, the plugin reads its rule documents from inside the package.
2. Each document is registered as its own system-prompt section.
3. A short header section states that these rules sit **below** platform rules.
4. Templates are registered as skills and status queries as commands.

Rules are context, not a lock. Whether the agent follows them depends on the model and on the
platform's tool permissions. The plugin neither measures nor enforces adherence.

## Boundaries

- No network calls, no file writes, no shell commands.
- The platform's security policy, approval mechanism, and permission model are not modified;
  these rules never weaken them.
- Rule texts are in Turkish.
- The plugin creates no project file by itself; filling a template and writing the file is the
  agent's job, and yours.

## Who it is for

- People running long projects with an agent and unwilling to lose **where the work stopped**.
- People who want **evidence** before hearing "done".
- People who want an **approval boundary** for risky actions.
- People keeping one working discipline across several machines and sessions.

## Configuration

Every setting is optional. One line selects a task package:

```yaml
- id: ai-project-engine
  config:
    taskPackage: development
```

See `docs/CONFIGURATION.md` for the full key list and examples.

## Installation

In the Plugins view, enter the package's absolute folder path (or the full path of its `.tgz`
file) in **Install bundle**. Verify with `/proje` in a new session.

Uninstalling removes the profile entry and the package folder; **user data is not deleted** —
because the plugin creates none.

## License

MIT.

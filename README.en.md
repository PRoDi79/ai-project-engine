# AI Project Engine

An independent DeepSeek Harness (DSH) plugin that gives agents a **shared engineering standard**.

AI Project Engine packages rule documents for project analysis, research, coding, testing,
debugging, security, and project memory, then contributes them to the agent's system prompt.
The goal is one working discipline across sessions and machines: the same evidence labels, the
same acceptance-criteria reasoning, the same risk and approval boundaries.

> This plugin **carries** rules; it does not invent them. The bundled documents are byte-identical
> copies of the source project's texts.

- Version: **1.1.1**
- License: **MIT** (see [LICENSE](LICENSE))
- Turkish documentation: [README.md](README.md)

---

## Contents

1. [What it does](#what-it-does)
2. [What it does not do](#what-it-does-not-do)
3. [Requirements](#requirements)
4. [Installation](#installation)
5. [Configuration](#configuration)
6. [Usage](#usage)
7. [Package layout](#package-layout)
8. [Tests and verification](#tests-and-verification)
9. [Uninstall](#uninstall)
10. [Update and rollback](#update-and-rollback)
11. [Known limitations](#known-limitations)
12. [Release status](#release-status)

---

## What it does

| Capability | Detail |
|---|---|
| Rule sections | Adds five rule documents as separate system-prompt sections; each can be toggled independently. |
| Authority header | States in the agent's context that these rules sit **below** platform rules and that platform rules win conflicts. |
| Project templates | Registers two templates as invocable skills: `ai-project-engine-proje-tanimi`, `ai-project-engine-proje-durumu`. |
| Commands | Three slash commands for status, rule inventory, and template text. |
| Task packages | Chooses which documents load for a task type (`auto`, `development`, `research`, `devops`, `continuation`). |
| Boundary control | Per-section character limit; when exceeded, a section is shortened **with an explicit truncation note**, never silently. |

Bundled documents:

| Document | Content |
|---|---|
| `MASTER-RULES` | Role and limits, evidence labels, requirement conversion, planning, final audit, report structure. |
| `SAFETY-RULES` | Authority limits, L1/L2/L3 risk levels, approval record, data protection, command safety, credentials. |
| `DEVELOPMENT-RULES` | Inspecting an existing project, change method, test strategy, dependencies, data migration, install/uninstall, version control. |
| `RESEARCH-RULES` | When to research, source priority, verification duties, research report structure. |
| `MODEL-ADAPTERS` | Per-model capability checks, rule loading order, recommended task packages. |
| `PROJECT-TEMPLATE` | New project definition template (exposed as a skill). |
| `PROJECT-STATE-TEMPLATE` | Project memory/status template (exposed as a skill). |

## What it does not do

- No **network calls**, no **file writes**, no **shell commands**.
- Does not change, weaken, or replace the platform's security policy, approval mechanism, or
  permission model.
- Does not **enforce** rules by itself: rules are context for the agent; adherence depends on the
  agent and on the platform's tools.
- Collects no user data, sends none, and logs none.
- Does not modify another plugin's rules.

## Requirements

- **DeepSeek Harness** `>=0.2.1-rc.3 <0.3.0` (desktop or web profile, Host side).
- Node.js **>=22.19.0** (the runtime shipped with Harness is sufficient).
- `@deepseek-ai/schemastery` — already present in a Harness profile; the plugin declares it as a
  dependency.

There is no browser-side component; there is no `dsh.client` declaration.

## Installation

### 1. Directly from GitHub (recommended)

- **Harness Plugin Manager (Desktop / Web):** Open **Plugins → Install bundle** and enter one of:
  - `https://github.com/PRoDi79/ai-project-engine`
  - `github:PRoDi79/ai-project-engine`
  - or the Release tarball URL: `https://github.com/PRoDi79/ai-project-engine/releases/latest/download/ai-project-engine-1.1.1.tgz`
- **CLI (`dsh`):**

  ```powershell
  # Web profile
  dsh plugin --profile web add github:PRoDi79/ai-project-engine

  # Desktop profile (while Harness Desktop is fully closed)
  dsh plugin --profile desktop add github:PRoDi79/ai-project-engine
  ```

### 2. From a local folder or `.tgz` file

1. Open **Plugins** (Plugin Manager) in Harness.
2. Enter the package's **absolute** folder path or `.tgz` file path in **Install bundle**.
   Relative paths are rejected; the `file:` or `link:` prefix is accepted.
3. Confirm. The profile adds the plugin to its bundle list and loads it.

### 3. From the profile files

Add the plugin name to `<profile>/package.json` in both `dependencies` and
`dsh.profile.bundles`, then restart Harness. Full steps: [docs/INSTALLATION.md](docs/INSTALLATION.md).

Verify after installing:

- `AI Project Engine` appears in the plugin list (Turkish/English title and description).
- `/proje` returns a status text in a new session.
- A new session's system prompt contains the `ai-project-engine:rule:*` sections.

## Configuration

Every setting is optional; with none of them the plugin works fully. Settings live in the
profile's `cordis.patch.yml`:

```yaml
- id: ai-project-engine
  config:
    taskPackage: development
    sectionOrder: 40
```

| Key | Type | Default | Meaning |
|---|---|---|---|
| `enabled` | boolean | `true` | Turns the whole plugin on or off. |
| `master` | boolean | `true` | Adds the `MASTER-RULES` document. |
| `safety` | boolean | `true` | Adds the `SAFETY-RULES` document. |
| `development` | boolean | `true` | Adds the `DEVELOPMENT-RULES` document. |
| `research` | boolean | `true` | Adds the `RESEARCH-RULES` document. |
| `modelAdapters` | boolean | `true` | Adds the `MODEL-ADAPTERS` document. |
| `taskPackage` | `auto` \| `development` \| `research` \| `devops` \| `continuation` | `auto` | Task package; outside `auto`, only that package's documents load. |
| `stance` | boolean | `true` | Adds the authority/priority header section. |
| `sectionOrder` | number ≥ 0 | `40` | System-prompt order of the rule sections. |
| `maxSectionChars` | number ≥ 0 | `0` | Per-section character limit; `0` means unlimited. |
| `skills` | boolean | `true` | Registers the templates as skills. |
| `commands` | boolean | `true` | Registers the commands. |

`config/default-config.json` is a readable copy of these defaults and is checked against the schema
by `test/consistency.mjs`. Details: [docs/CONFIGURATION.md](docs/CONFIGURATION.md).

## Usage

| Command | Returns |
|---|---|
| `/proje` | Version, number of active rule sections, selected task package. |
| `/proje-kurallari` | Per-document state (active/off), size, summary, and the template skills. |
| `/proje-sablonu <name>` | The **full text** of a template. Names: `proje-tanimi`, `proje-durumu`. |

The skills are also model-invocable:

- `ai-project-engine-proje-tanimi` — while writing a new project definition.
- `ai-project-engine-proje-durumu` — while keeping project memory/progress records.

Rules are not applied automatically; having them in the system prompt is what shapes the agent.
Detailed scenarios: [docs/USAGE.md](docs/USAGE.md).

## Package layout

```
AI-Project-Engine/
├── package.json            # DSH bundle declaration (dsh.bundle.patch)
├── cordis.patch.yml        # layer that mounts the plugin into a profile
├── icon.svg                # plugin icon
├── kodlama/
│   ├── kurallari/          # 5 rule documents (bundled, byte-identical to source)
│   └── sablonlar/          # 2 project templates
├── src/
│   ├── main.js             # Host entry (apply, Config, name)
│   ├── config.js           # Schemastery schema
│   ├── core/               # document loading, section/skill registration, manifest
│   ├── commands/           # /proje, /proje-kurallari, /proje-sablonu
│   └── adapters/           # service access and logger (tolerant of missing services)
├── config/default-config.json
├── locale/{tr,en}.json     # plugin title, description, detail page
├── docs/                   # installation, configuration, usage, detail pages
└── test/consistency.mjs    # consistency checks
```

The rule and template documents are **inside the package**; at runtime no external folder (for
example the source project directory) is needed. A copy of the package therefore works with the
same content in another Harness installation.

## Tests and verification

```powershell
# Package consistency: config ↔ schema, version ↔ CHANGELOG, files ↔ disk, documents ↔ source
& $env:DSH_NODE_EXECUTABLE test/consistency.mjs
```

`test/consistency.mjs` checks:

1. `config/default-config.json` has the same keys and values as the Config schema,
2. the `package.json` version matches `CHANGELOG.md` and the `/proje` output,
3. every path listed in `package.json` → `files` exists on disk,
4. the bundled rule/template documents are byte-identical to the source project files
   (prints `SKIP` instead of failing when the source is unavailable),
5. the icon and locale files have a sensible size.

## Uninstall

1. Use the remove action on the `AI Project Engine` row in **Plugins**, or delete the
   `ai-project-engine` entry from the profile `package.json` and restart Harness.
2. The plugin only uses its own package folder on disk; uninstalling removes the profile's package
   entry and that folder.
3. **User data is not deleted**: the plugin creates no user files, settings, or session records, so
   there is no user data to remove. Files you create in your own projects (such as
   `PROJECT-STATE.md`) belong to you and are **not** deleted.

Details: [docs/INSTALLATION.md](docs/INSTALLATION.md#kaldırma).

## Update and rollback

- **Update:** install the new version the same way; your configuration (the `config` block in
  `cordis.patch.yml`) is preserved. [CHANGELOG.md](CHANGELOG.md) tracks version changes.
- **Rollback:** reinstall the previous release's `.tgz`. Your settings keep working as long as the
  configuration keys are not removed. The plugin writes no persistent data, so a rollback has no
  state to clean up.

## Known limitations

- Rules are delivered as **context**; an agent following them is not guaranteed. Adherence depends
  on the model, and this plugin neither measures nor enforces it.
- The rule documents are Turkish; the plugin's UI metadata is provided in Turkish and English.
- Not tested against any third-party DSH release; the verified version is `0.2.2-rc.5`.
- `maxSectionChars` **shortens** a section; very small values can distort a rule's meaning.
- `taskPackage` only decides **which documents load**; the plugin does not classify tasks itself
  (under `auto`, the choice depends on the agent following `MODEL-ADAPTERS`).
- The plugin produces its own command output; if the Harness command-registration API changes, the
  commands are not added and the plugin keeps working through its rule sections (it logs that).

## Release status

- Published on GitHub: `https://github.com/PRoDi79/ai-project-engine`
- `.github/workflows/package.yml` runs consistency checks and packs `.tgz` on every push/PR, and attaches the tarball to GitHub Releases on `v*` tags.
- Installable directly from GitHub (`github:PRoDi79/ai-project-engine` or `https://github.com/PRoDi79/ai-project-engine`) or from Release `.tgz` assets.

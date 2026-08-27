---
name: Artifact build environment
description: Build-time environment requirements for Vite web artifacts in this workspace.
---

When building an artifact outside its managed workflow, provide the same PORT and BASE_PATH values that the artifact workflow injects.

**Why:** Managed preview workflows inject these values automatically, while direct package build commands do not, so a strict Vite configuration can otherwise fail before transforming application code.

**How to apply:** Use the configured artifact service port and base path for local verification builds; do not weaken the runtime configuration just to make an unconfigured standalone command pass.
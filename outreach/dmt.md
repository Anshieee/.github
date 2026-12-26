# DMT integration sequence

| Step | Verified target | Condition for proceeding | IPTO issue |
| --- | --- | --- | --- |
| 1 | [MCP Inspector](https://github.com/modelcontextprotocol/inspector) | Test stdio independently; upstream accepts detailed issues only. | [CLI #41](https://github.com/ipto-ai/dmt-cli/issues/41) |
| 1 | [PWABuilder](https://github.com/pwa-builder/PWABuilder) | Confirm subpath launch and icons; isolate analyzer bugs first. | [Mobile #61](https://github.com/ipto-ai/dmt-mobile/issues/61) |
| 1 | [Workbox](https://github.com/GoogleChrome/workbox) | Compare static assets locally; issue and owner response before fixes. | [Mobile #62](https://github.com/ipto-ai/dmt-mobile/issues/62) |
| 1 | [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci) | Establish local budgets; keep reports private. | [Mobile #64](https://github.com/ipto-ai/dmt-mobile/issues/64) |
| 1 | [Awesome Tauri](https://github.com/tauri-apps/awesome-tauri) | Independently runnable guide only; applications excluded. | [Desktop #78](https://github.com/ipto-ai/dmt/issues/78) |
| 2 | [Playwright](https://github.com/microsoft/playwright) | Prove offline upgrades; reduce browser failures before reporting. | [Mobile #63](https://github.com/ipto-ai/dmt-mobile/issues/63) |
| 2 | [Codex](https://github.com/openai/codex) | Test verification-only TOML; upstream accepts issues only. | [CLI #42](https://github.com/ipto-ai/dmt-cli/issues/42) |
| 2 | [Gemini CLI](https://github.com/google-gemini/gemini-cli) | Test profile-only permissions; check issue eligibility before fixes. | [CLI #43](https://github.com/ipto-ai/dmt-cli/issues/43) |
| 2 | [Zed](https://github.com/zed-industries/zed) | Isolate Agent tools; discuss new capabilities first. | [CLI #44](https://github.com/ipto-ai/dmt-cli/issues/44) |
| 2 | [WinGet](https://github.com/microsoft/winget-pkgs) | Validate one MSI version and unattended install/removal. | [Desktop #74](https://github.com/ipto-ai/dmt/issues/74) |
| 2 | [AppImage catalog](https://github.com/AppImage/appimage.github.io) | Pass offline X11 and metadata checks before a single-file PR. | [Desktop #75](https://github.com/ipto-ai/dmt/issues/75) |
| 3 | [Awesome PWA](https://github.com/hemanth/awesome-pwa) | Verify all five checks on the public standalone utility. | [Mobile #60](https://github.com/ipto-ai/dmt-mobile/issues/60) |
| 3 | [MCP Registry](https://github.com/modelcontextprotocol/registry) | Verify public package and namespace before authorized publisher use. | [CLI #40](https://github.com/ipto-ai/dmt-cli/issues/40) |
| 3 | [Flathub](https://github.com/flathub/flathub) | Offline build, minimal permissions and stable release; human submission only. | [Desktop #76](https://github.com/ipto-ai/dmt/issues/76) |
| 3 | [Homebrew Cask](https://github.com/Homebrew/homebrew-cask) | Wait for Gatekeeper, age, notability and audit checks. | [Desktop #77](https://github.com/ipto-ai/dmt/issues/77) |

# gateway_plaza

[![CI](https://github.com/diagmatrix/gateway_plaza/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/diagmatrix/gateway_plaza/actions/workflows/ci.yml?query=branch%3Amain)
[![Licences](https://img.shields.io/github/check-runs/diagmatrix/gateway_plaza/main?nameFilter=Licences&label=Licences)](https://github.com/diagmatrix/gateway_plaza/actions/workflows/ci.yml?query=branch%3Amain)
[![Format](https://img.shields.io/github/check-runs/diagmatrix/gateway_plaza/main?nameFilter=Format&label=Format)](https://github.com/diagmatrix/gateway_plaza/actions/workflows/ci.yml?query=branch%3Amain)
[![Lint](https://img.shields.io/github/check-runs/diagmatrix/gateway_plaza/main?nameFilter=Lint&label=Lint)](https://github.com/diagmatrix/gateway_plaza/actions/workflows/ci.yml?query=branch%3Amain)
[![Typecheck](https://img.shields.io/github/check-runs/diagmatrix/gateway_plaza/main?nameFilter=Typecheck&label=Typecheck)](https://github.com/diagmatrix/gateway_plaza/actions/workflows/ci.yml?query=branch%3Amain)
[![Unit tests](https://img.shields.io/github/check-runs/diagmatrix/gateway_plaza/main?nameFilter=Unit%20tests&label=Unit%20tests)](https://github.com/diagmatrix/gateway_plaza/actions/workflows/ci.yml?query=branch%3Amain)
[![E2E tests](https://img.shields.io/github/check-runs/diagmatrix/gateway_plaza/main?nameFilter=E2E%20tests&label=E2E%20tests)](https://github.com/diagmatrix/gateway_plaza/actions/workflows/ci.yml?query=branch%3Amain)

MTG Commander games logger and analyser

## Development

Every common task runs through [`just`](https://github.com/casey/just), a command runner.
The same recipes run locally, in CI and for coding agents. Install it once:

| OS | Command |
|---|---|
| Windows | `winget install --id Casey.Just --exact` (or `scoop install just`, `choco install just`) |
| macOS | `brew install just` |
| Linux | your package manager (e.g. `apt install just`, `pacman -S just`), or `cargo install just` |

Prebuilt binaries for every platform are on the
[releases page](https://github.com/casey/just/releases). Then, in the repo:

```sh
just setup   # install dependencies and agent skills
just         # list every recipe with a one-line description
```

On Windows, recipes run in Windows PowerShell, so you don't need Git Bash or WSL.
See [CONTRIBUTING.md](CONTRIBUTING.md) for the full setup.

Configuration comes from environment variables. [`.env.example`](.env.example) lists them
with no values; secrets never go in the repository.

## Licence

Gateway Plaza is free software, licensed under the
[GNU Affero General Public License v3.0 or later](LICENSE) (SPDX `AGPL-3.0-or-later`). You
may use, study, change and share it under those terms. If you run a modified version for
other people over a network, the AGPL requires you to offer them your modified source code,
for example through a "Source code" link like the one in the hosted app's footer.

Contributions are accepted under the same licence, with a
[DCO sign-off](CONTRIBUTING.md#sign-your-commits-dco) (`git commit -s`) on every commit.
Third-party dependencies keep their own licences, listed in
[`THIRD_PARTY_NOTICES`](THIRD_PARTY_NOTICES).

### Magic: The Gathering and Scryfall content

Gateway Plaza is unofficial Fan Content permitted under the
[Wizards of the Coast Fan Content Policy](https://company.wizards.com/en/legal/fancontentpolicy).
It is not approved or endorsed by Wizards. Portions of the materials used are property of
Wizards of the Coast. ©Wizards of the Coast LLC. Magic: The Gathering names, card names and
art, symbols, the Ravnica setting and its names belong to Wizards of the Coast.

Card data and images come from [Scryfall](https://scryfall.com) and are used under
[Scryfall's terms](https://scryfall.com/docs/terms) and
[API guidelines](https://scryfall.com/docs/api).

**The AGPL covers only this project's own code. It grants no rights to Wizards of the
Coast's or Scryfall's content.** Anyone who forks or hosts Gateway Plaza must follow the
Fan Content Policy and Scryfall's terms too, which means the fork must stay **free and
non-commercial**: no paywall, subscription or sale of access to it. The code
licence would allow charging for the software, but the Magic content it depends on does not.

# MacdroidBridge

**Your Android. Right in Finder.**

MacdroidBridge is in development. Development testing has demonstrated read-only USB browsing and Android-to-Mac file copies over Media Transfer Protocol (MTP). Device naming in Finder, Partial64 large-file reads, recovery acceptance and the public compatibility matrix are still being verified. Android writes are planned. Public downloads are pending.

This repository is the distribution website and support hub. See the [user guide](docs/guide.html), [changelog](CHANGELOG.md), [support policy](SUPPORT.md) and [security policy](SECURITY.md).

## Preview the website

Serve `docs/` with any static HTTP server. For example, from the repository root, run `python3 -m http.server --bind 127.0.0.1 --directory docs 8080` and open [the local preview](http://127.0.0.1:8080/). This command previews the website. The planned app installer is graphical and bundles its runtime.

## GitHub Pages

The site uses relative URLs and serves unchanged at either a Pages root or project subpath. The recommended Pages source is **Deploy from a branch → main → /docs**. The `docs/.nojekyll` marker supports serving the static files as authored. An optional manual Actions workflow supports deployments using **GitHub Actions** as the Pages source. Select one source.

Before enabling Pages, set absolute HTTPS values for each page’s canonical URL, `og:url` and `og:image` using the confirmed host. Link only the approved public repository. To enable support links set `data-repo` and the verified capabilities in `data-routes` in `docs/guide.html` (`discussions issues security`). To enable a download, set the public owner and repository in `data-repo` in `docs/index.html` and the approved tag in `data-release-stable` or `data-release-beta`. Each channel links to its exact release and checksums. Update the release status copy when activating a channel.

## Repository topics

Suggested topics are `macos`, `android`, `mtp`, `usb`, `finder`, `file-transfer` and `github-pages`.

## Rights

The final license decision is pending. See the [contribution draft](CONTRIBUTING.md). MacdroidBridge is an independent project. Apple and Google do not sponsor or endorse it.

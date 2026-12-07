# Deploying Rnest at rnest.bulla.io

ADR 0014 chose Netlify, and put the build in `netlify.toml` so that a change to how the site ships is
reviewed like any other. The domain cannot live there: Netlify learns which names belong to a site
in its own dashboard, and the record that points the name at it is in Cloudflare, where `bulla.io`
is hosted. Both halves are manual, so this file is the runbook: what to click, in what order. It
follows scratchpi's, which has been walked once already for `scratchpi.bulla.io`.

The target is **`rnest.bulla.io`**, a subdomain. The apex `bulla.io` is never pointed at Netlify.

## Where this stands

**The Netlify site exists**, as `rnest-circuits` (ADR 0018), building from `develop`. Sections 2
to 4, the domain and its certificate, are the owner's to do.

## The shape of it

Two systems have to agree on one name:

|            | Holds                                    | Says                                 |
| ---------- | ---------------------------------------- | ------------------------------------ |
| Netlify    | The site, its certificate, its redirects | "I will answer for `rnest.bulla.io`" |
| Cloudflare | The `bulla.io` zone                      | "`rnest.bulla.io` is over there"     |

**Tell Netlify first.** A record pointing at a Netlify site that has not been told the name resolves
and serves Netlify's "Not Found", because Netlify routes by the `Host` header.

## 1. Netlify: create the site

Netlify dashboard → **Add new site → Import an existing project** → GitHub →
`bulla/rnest-circuits`.

Netlify reads `netlify.toml`, so the build command (`bun run build`) and the folder it publishes
(`dist`) need no typing, and `BUN_VERSION` gives it the Bun the repository pins. Two settings it
cannot read from the file:

- **Site name → `rnest-circuits`** (ADR 0018: `rnest` was taken), so that its own address is
  `rnest-circuits.netlify.app`, which `netlify.toml` redirects. Another name means changing that rule
  to match.
- **Production branch → `develop`**, the only long-lived branch.
- **Deploy previews → enabled**, for pull requests.

## 2. Netlify: claim the name

Site → **Domain management** → **Add a domain** → `rnest.bulla.io`. Netlify sees that `bulla.io` is
not on Netlify DNS and offers to configure the record elsewhere: take that option. It shows
`rnest-circuits.netlify.app` as the target.

- **A verification TXT record** may be asked for, since `bulla.io` is already used by other Netlify
  sites of the owner's. Add it in Cloudflare, DNS only, as Netlify says, and delete it once the
  domain shows as verified.
- **Set `rnest.bulla.io` as primary** once it resolves. Netlify only adds a `rel="canonical"` header
  to the other name; the redirect from `rnest-circuits.netlify.app` is the rule in `netlify.toml`.

## 3. Cloudflare: point at it

Cloudflare dashboard → the `bulla.io` zone → **DNS → Records**. Look for an existing `rnest` record
first, and edit it rather than add a second. Add:

| Field        | Value                                            |
| ------------ | ------------------------------------------------ |
| Type         | `CNAME`                                          |
| Name         | `rnest`                                          |
| Target       | `rnest-circuits.netlify.app`                     |
| Proxy status | **DNS only**, the grey cloud, not the orange one |
| TTL          | Auto                                             |

**DNS only**, because Netlify serves the certificate. Proxied, Cloudflare answers Let's Encrypt's
challenge itself and the certificate never comes, and the site sits behind two caches that disagree
about what is fresh. Nothing else in the zone changes.

## 4. Netlify: the certificate

Netlify provisions a Let's Encrypt certificate once the record resolves to it, usually within
minutes. To not wait: Domain management → **HTTPS** → **Verify DNS configuration**, then
**Provision certificate**. If it fails, the record is almost always still orange.

## 5. Check it

```sh
dig +short rnest.bulla.io
```

```sh
curl -sSI https://rnest.bulla.io/ | grep -i '^server:'
```

```sh
curl -sSI https://rnest-circuits.netlify.app/ | head -3
```

The first names `rnest-circuits.netlify.app` and then Netlify's addresses, the second says `server: Netlify`,
and the third is a `301` to `rnest.bulla.io`. Then open `https://rnest.bulla.io/fr/circuits/push-button`
directly: the circuit in French, in its frame, which says the app's fallback and the pages both work.

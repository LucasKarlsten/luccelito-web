# Deployment

## Bootstrap dependencies

On the feature branch, with Node.js 24 and npm installed:

```sh
npm init -y
npm install --save-dev --save-exact wrangler
npm exec -- wrangler deploy --dry-run --outdir /tmp/worker-preview
```

If package.json and package-lock.json already exist, use npm ci instead.
Commit both files before merging. CI deliberately uses npm ci and fails without a lockfile.

## GitHub environment

Create the production environment and restrict deployments to main where supported.
Set the environment secret CLOUDFLARE_API_TOKEN and environment variable CLOUDFLARE_ACCOUNT_ID.

Use a separate Cloudflare API token scoped to the target account and luccelito.com zone.
Start with the Edit Cloudflare Workers token template; review its permissions and scope before saving.
Custom domain setup may require additional zone permissions. Do not reuse infrastructure or R2 credentials.

## Workflow

Pull requests run a credential-free Wrangler dry run. Pushes to main and manual dispatches on main validate and then deploy. Deployment owns the custom domain through wrangler.jsonc.

Merging the workflow into main triggers the first live deployment if credentials are configured. Review the PR and authorize that deployment before merging.

No infrastructure apply is required.

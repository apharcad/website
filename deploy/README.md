# Apharcad production releases

Apharcad runs at `/srv/apharcad` on the shared Teleconic host. Releases use its
dedicated PHP 8.4 pool, existing production environment and persistent SQLite
database. GitHub builds the client assets and installs Composer dependencies on
the runner. The site continues using client-side Inertia rendering.

## One-time setup

1. Merge the workflow into the GitHub default branch so manual Actions runs are
   available. Create or update the `production` branch from the reviewed
   website revision after the workflow is present. Use pull requests to review
   changes before merging them into `production`.
2. Create a dedicated Ed25519 key for GitHub Actions, with an empty passphrase.
   Store the private key securely until it has been added as the GitHub
   environment secret. Copy only its **public** half and
   `install-server.sh` and `apharcad-release.py` to a private directory on the
   server.

   ```bash
   ssh-keygen -t ed25519 -N '' -C apharcad-github-actions -f ./apharcad-actions
   ```

3. On the server, from the directory containing those two scripts, run:

   ```bash
   sudo /bin/bash ./install-server.sh ./apharcad-actions.pub
   ```

   The installer sets up the restricted `apharcad-deploy` SSH key and the
   root-owned release controller. Its SSH key can invoke only that controller.
   Laravel commands run as the existing `apharcad` runtime account.
   The installer verifies and reloads Nginx to keep assets from the previous
   release available during switches. Re-run it with the current public key
   when upgrading the server-side controller or rotating the deploy key.
4. In the GitHub repository, create the `production` environment and restrict
   deployments to the `production` branch. Set these environment entries:

   | Name | Type | Value |
   | --- | --- | --- |
   | `DEPLOY_HOST` | Variable | SSH hostname or IPv4 address for the Apharcad host |
   | `DEPLOY_SSH_KEY` | Secret | The private half of the dedicated Actions key |
   | `DEPLOY_KNOWN_HOSTS` | Secret | The server host-key entry for the exact value of `DEPLOY_HOST`, verified through the trusted admin connection |
   | `DEPLOY_ENABLED` | Variable | Start with `false`. Set to `true` after staging passes. |

   Use the server's console or already trusted admin SSH session to verify the
   host key before adding it. The entry uses the OpenSSH `known_hosts` format
   for port 22. GitHub describes the available protection rules in
   [Managing environments for deployment](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments).
5. Run **Release Apharcad production** from the `production` branch with
   operation `stage`. Confirm the job reports a staged release and compare the
   existing revision at `https://apharcad.com/release.txt`. Once the stage has
   passed, set `DEPLOY_ENABLED=true` and run `deploy` on `production`, or merge
   the next reviewed update.

## Release and recover

A push to `production` deploys after tests and the build pass. Each successful
activation verifies the commit at `/release.txt` over HTTPS on the origin and
checks `/up`, the homepage and the sitemap. A failed check restores the
previous code. After a successful activation the controller retains up to five
managed releases, protecting both the current and previous release. The
original manually deployed release is retained separately.

- **Stage** tests the artifact against the server and prepares its caches
  without switching public traffic or applying pending migrations.
- **Migrate** deploys the production branch head and applies pending
  migrations. The controller creates and verifies a SQLite backup under
  `/srv/apharcad/backups` before running migrations. Review migrations for
  compatibility with both releases. Reverting code leaves the database in
  place and preserves enquiries received during the deployment. Keep database
  backups according to your recovery policy.
- **Rollback** switches to a retained release. Use the full release directory
  name shown in the Actions result, including the run ID and attempt, or the
  original release's commit SHA. A rollback reuses the current database.

Check the public revision after deploying:

```bash
curl -fsS https://apharcad.com/release.txt
curl -fsSI https://apharcad.com/up
```

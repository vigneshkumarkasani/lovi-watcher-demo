# LOVI Zero-Day Watcher

[Open the working dashboard](https://vigneshkumarkasani.github.io/lovi-watcher-demo/) · [Fictional walkthrough](https://vigneshkumarkasani.github.io/lovi-watcher-demo/replay.html)

GitHub Pages serves the dashboard. The separate private lovi-watcher-backend repository runs the Python research and review service as on-demand GitHub Actions jobs. The public repository contains page assets, an aggregate import summary and the explicitly fictional walkthrough. The private repository holds the 500 source records, investigation ledger, evidence and decisions.

## Connect

On the owner's Windows PC, run **Start LOVI.cmd** from the private project folder after a restart. Choose **Connect GitHub** and **Connect on this PC**. The first time you use a browser profile, run **Pair LOVI.cmd** from the same folder and enter the public browser ID displayed in the dialog, then choose **Retry**. Pair only your own browser. Keep your GitHub credentials out of the pairing dialog.

The Windows helper checks signed requests from a paired browser on this PC. It uses Git Credential Manager for the owner's private workspace. The browser keeps a non-exportable device key for this site and reconnects on refresh. **Disconnect** turns off automatic sign-in. Choose **Connect GitHub** and **Forget this browser** to remove the key. Run **Stop LOVI.cmd** to stop the helper. The helper stays on the local computer and runs only while started. Anyone using this paired browser profile can act in the dashboard.

For a single session on another device, the repository owner can select **Connect GitHub** and **Use a temporary token**. Use a short-lived, fine-grained token scoped only to lovi-watcher-backend. Grant **Contents** read-only and **Actions** read and write. The connection dialog links to GitHub with the permissions preselected. Choose the single private repository before generating the token. Enter it only on the trusted HTTPS dashboard. Never share a token in a chat, URL, issue or review. The dashboard uses it in memory only to make calls directly to api.github.com. Disconnect or reload to end the browser session.

For read-only exploration, choose **Open local JSON** and select the original sample_500_cve_cpe.json. The dashboard checks the file digest in the browser. This option sends no file contents to GitHub.

## Work with live evidence

1. In **CVE Explorer**, find an imported CVE, inspect its mappings and choose **Run live research**. This sends the selected identifier to public advisory providers through the private job. GitHub Actions usage applies. Keep the tab open for automatic refresh, or reconnect later.
2. In **Research History**, open a source breakdown. A healthy source can legitimately return no actionable evidence.
3. Inspect the original evidence and check the supporting URL. In **Pending Approvals**, explain the decision and approve or reject it. The reviewer must be the repository owner. A stale state revision fails safely.
4. Open **Simulated LOVI Updates** to compare before and after, and **System Health** to check the audit trail.

These are one-off investigations of unconfirmed candidates. No dashboard action changes eligibility, enrolls a CVE in automatic monitoring or accesses LOVI. A researcher-approved advisory note alone cannot set a patch or fix flag. The historical walkthrough uses fictional fixtures isolated from the operational dashboard.

# ZIAD Construction & Consultant — deployment package

This ZIP includes the latest 23-page website, the six supplied company projects,
official logo, contact information, consultation and quotation forms, original
charcoal/gold styling and the compressed architectural reference video.
The public cost estimator has been removed.

## Local preview
Extract the ZIP, open its contents in Visual Studio Code and launch index.html
with Live Server. No npm dependencies are required.
The supplied reference film is included as assets/film.mp4 and enabled in
config.js for local preview. It is H.264 MP4, approximately 19 MB. The original
film is credited to KH Design; obtain permission for public distribution
before deploying it. If permission has not been confirmed, remove the film
from the public deployment and set enableReferenceFilm: false. The website
will use its architectural image fallback. Do not present reference images
or video as verified construction photography. Confirm rights to publish
the client names and all project photos before publishing.

## Gmail enquiry activation
1. Create and verify a free Web3Forms form at https://web3forms.com/ using
   ziadconstruction1@gmail.com.
2. Put the Web3Forms-issued public access key in config.js in place of
   YOUR_WEB3FORMS_ACCESS_KEY. Do not use a password or OTP.
3. Submit a real consultation test and verify delivery (including Spam) and
   Reply-To in the company inbox. Without this key, the online form is
   explicitly inactive, while email, WhatsApp and telephone links remain.
4. Review the third-party service's privacy/data-retention terms and free
   plan quota. There are no file attachments, customer accounts or private
   project portals in this package.

## Recommended deployment for Codex: GitHub + Cloudflare Pages
Do not use GitHub Pages to run a commercial business site. Use a GitHub
repository for source control and Cloudflare Pages to host the static site.

1. Extract the ZIP and create a repository (a private repository is fine).
2. Commit the site files, then push to the main branch of the user's GitHub
   repository. Never commit passwords, OTPs or private credentials.
3. Confirm media publication permission and approve actual public deployment.
4. Connect the repo in Cloudflare Dashboard > Workers & Pages > Create
   application > Pages > Import an existing Git repository.
5. Use these build settings:
   - Production branch: main
   - Framework preset: None
   - Root directory: repository root
   - Build command: bash build.sh
   - Build output directory: dist
6. The free pages.dev subdomain will be assigned based on name availability.
   Test the real public URL, navigation, assets, contact form and mobile layout.
7. Optional: if the owner purchases a .com domain, add it as a custom domain
   in Cloudflare Pages and follow the DNS setup. Do not purchase any domain
   or paid plan without the owner's approval. A .com normally has an annual
   registration/renewal charge, unlike a pages.dev subdomain.
8. Future pushes to main automatically trigger a new deployment.

Official references:
- https://developers.cloudflare.com/pages/framework-guides/deploy-anything/
- https://developers.cloudflare.com/pages/get-started/git-integration/
- https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits

This is a static HTML/CSS/JavaScript site, not a Next.js project. The package
is based on the last shared website archive, not any edits made independently
on the user's computer. Public deployment and real email delivery have not
been performed. Zafor House status is intentionally left unspecified.

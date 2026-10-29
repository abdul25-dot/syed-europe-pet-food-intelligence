# Running and deploying the platform

The hosted site now allows public access without a login. Its footer displays “Developed by syed4152@gmail.com”. The default hosting address uses chatgpt.site; a separate custom domain can replace that address after its owner supplies the hostname and completes DNS validation.

Use Node.js 20.19+ or 22.12+ and npm. From the `platform` directory:

```powershell
npm ci
npm test
npm run build
npm run dev
```

The production build is in `platform/dist`. It is a static application and can be hosted by Sites, Cloudflare Pages, Netlify, Vercel or an ordinary static web server. Serve the output over HTTP rather than opening `index.html` with a file URL. No API key, database credential, paid map key or Microsoft license is embedded.

For a production-build preview:

```powershell
npm run preview
```

The workspace sandbox can prevent esbuild's development dependency scanner from reading ancestor directories. A static HTTP server over `dist` avoids that development-only limitation. Do not weaken filesystem or browser security settings to work around it.

The hosting configuration is `platform/.openai/hosting.json`. Preserve its project ID on subsequent updates. A deployment archive must be produced from the exact source commit being published.

## Refreshing evidence

1. Read the new original source and save its actual retrieved evidence and publication/reporting dates.
2. Update the appropriate registry. Never upgrade a report's listed link to a read source without retrieval.
3. Preserve the original value, definition, units, scope and conflicting observation. Use null for missing/invalid values.
4. Run the parsers and `scripts/assemble_app_data.py` from the workspace root, then the tests and production build.
5. Review the source audit and logo rights before publication.

The source PDFs and DOCX files remain in their supplied locations. The extraction script refers to those original paths; update the source directory in `scripts/extract_sources.py` if moving the project. Public registries omit original absolute user-file locations.

## Exports and persistence

CSV exports open in Excel; no unsupported currency conversion is applied. The Generate Report action downloads a paginated PDF with definitions and primary links. Studio review notes and manual alert rules are browser-local data. They do not synchronize across browsers or run scheduled notifications. Python/R scripts can be downloaded and run in a separately configured runtime; they are not executed remotely by the static website.

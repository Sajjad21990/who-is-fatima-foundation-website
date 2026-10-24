# Who is Fatima Foundation

Next.js website with public projects, donations, volunteer/contact forms, a blog,
events, and a Firebase-backed staff dashboard.

## Local development

Use Node.js 22 or newer, then run:

```sh
npm ci
npm run dev
```

Open http://localhost:3000. The Storage bucket's existing CORS configuration
allows this hostname; `127.0.0.1` is a different origin and cannot load PDFs until
that origin is added to the bucket's CORS settings. `cors.json` records the
current intended origins.

Copy `.env.example` to `.env.local` and fill in the Firebase web app configuration
from Firebase Console or `firebase apps:sdkconfig WEB <APP_ID> --project <PROJECT_ID>`.
The current checkout's `.env.local` has been reconstructed from the registered
web app and the supplied Admin key; it is ignored by Git.

Firebase Admin credentials are chosen in this order:

1. `FIREBASE_ADMIN_PROJECT_ID`, `FIREBASE_ADMIN_CLIENT_EMAIL`, and
   `FIREBASE_ADMIN_PRIVATE_KEY` environment variables.
2. The ignored `firebase-admin-service-account.json` in the project root.
3. Application Default Credentials (for a Google-managed runtime such as App Hosting).

Never commit either local credential file. Browser variables begin with
`NEXT_PUBLIC_`; the Admin private key must remain server-only. The optional
`NEXT_PUBLIC_IMAGEKIT_URL` enables ImageKit transforms; Next Image also optimizes
local and Firebase Storage images without it.

App Hosting environment values and Secret Manager secrets can only be recovered
if they exist in the deployed project and the signed-in account has access. The
original local `.env` file itself is not stored by Firebase. IAM does not provide
a way to download an existing service-account private key again.

## Validation and production preview

```sh
npm run lint
npx tsc --noEmit
npm run build
npm run start
```

The build first runs `npm run test:firebase-admin`, which disables Node's
`require(ESM)` compatibility to reproduce the production serverless loader. The
scoped `jwks-rsa` → `jose@5.10.0` override keeps Firebase Admin compatible with
that loader; the checks also verify RSA and EC signing-key handling. Revisit the
override when the [upstream loading issue](https://github.com/auth0/node-jwks-rsa/issues/507)
is resolved.

Contact and volunteer forms write to the live Firebase project when valid forms
are submitted. Use a Firebase test project for submission testing. Staff routes
require Firebase authentication and a role in the project's `users` collection.

Public blog cards use server search and pagination. Search scans projected card
metadata; a much larger archive should use a search index. Galleries display
12 items at a time and load videos only when opened.

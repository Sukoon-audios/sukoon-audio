# Sukoon Audio

Static audio streaming web app with glassmorphism UI, age verification gate, Supabase user/playlist sync, and Netlify/Vercel deployment configs.

## Local Development

```bash
python dev_server.py 8080
```

Then open `http://localhost:8080/`.

## Deployment

- **Netlify**: Configured via `netlify.toml` (`publish = "."`, HTTP byte-range headers for MP3 seeking).
- **Vercel**: Configured via `vercel.json` and `.vercelignore`.
- **Supabase**: Apply `supabase_schema.sql` in your Supabase SQL Editor for `public.users` and `public.sync_user_session`.

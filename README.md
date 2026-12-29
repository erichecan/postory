# PoStory for Nails

![A nail studio content workspace from idea to social post](assets/readme/postory-hero.svg)

> Organize nail-studio content work and prepare social publishing from one workspace.

PoStory for Nails is a Next.js application with a dedicated `/nails` entry point and a standalone demo. Development handoff and the package roadmap are documented in the `docs/nails/` folder.

## Run locally

Requires Node.js and the application’s configured database.

```bash
npm install
npm run dev
```

Open the local URL printed by Next.js; the nail demo is at `/nails/demo`.

## Social publishing

Production publishing requires an Ayrshare Business or Enterprise profile. Configure `AYRSHARE_MODE`, `AYRSHARE_API_KEY`, `ENCRYPTION_KEY`, and `APP_URL` as server-only deployment variables. Use fake mode for local development and verification; never expose these values with a `NEXT_PUBLIC_` prefix.

## 工程方法

我做复杂系统坚持架构先行：先定边界与契约，再用类型检查、单元测试和 CI 持续验证规则；每一步都可检查，最后由人审阅实际结果。

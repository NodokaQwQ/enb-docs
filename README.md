# ENB 文档站

ENB 的文档、截图、版本清单和安装脚本来自 [EasyNetworkBuilder](https://github.com/NodokaQwQ/EasyNetworkBuilder) 的 `master`。日常修改直接提交到 ENB 的 `docs/`。本仓库维护 Koi 布局、文档路由和发布流程。

## 本地预览

使用 `.node-version` 指定的 Node.js 版本，执行 `npm ci` 与 `npm run dev`。默认读取 ENB 的远端 `master`。预览尚未提交的文档时，指定本地 ENB 路径。

```sh
ENB_SOURCE=../EasyNetworkBuilder npm run dev
```

使用 `npm run build && npm run preview` 验证生产构建和中文搜索。`scripts/documents.mjs` 定义文档路由。新增数字版本说明会自动收录。

## Cloudflare Pages

Actions 构建静态站点并通过 Wrangler 上传到 Cloudflare Pages。项目名称为 `easy-network-builder-docs`，生产分支为 `main`，自定义域名为 `enb.oproxy.world`。

在仓库的 Actions 设置添加 `CLOUDFLARE_ACCOUNT_ID` 变量和具备 Cloudflare Pages 编辑权限的 `CLOUDFLARE_API_TOKEN` Secret。首次部署可手动运行工作流并启用 `create_project`。Actions 每半小时比较 ENB 的源版本与已部署版本，发现更新后重新发布。也可手动运行工作流立即更新。仓库变量 `PAGES_URL` 可覆盖版本检查地址，默认使用 `https://easy-network-builder-docs.pages.dev`。

构建会检查站内链接、锚点与搜索索引，并原样发布 ENB 的 `/install.sh`。

## 主题

主题基于 [Koi](https://github.com/tcdw/koi/tree/4f570d6101c1724b51d003f2af65b11a6ae9135f)，保留昼夜横幅、浮动导航、字体和 Markdown 排版。MIT 版权声明见 [LICENSE](LICENSE)。

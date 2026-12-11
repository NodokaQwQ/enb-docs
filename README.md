# ENB 文档站

ENB 的文档、截图、版本清单和安装脚本来自 [EasyNetworkBuilder](https://github.com/NodokaQwQ/EasyNetworkBuilder) 的 `master`。日常修改直接提交到 ENB 的 `docs/`。本仓库维护 Koi 布局、文档路由和发布流程。

## 本地预览

使用 `.node-version` 指定的 Node.js 版本，执行 `npm ci` 与 `npm run dev`。默认读取 ENB 的远端 `master`。预览尚未提交的文档时，指定本地 ENB 路径。

```sh
ENB_SOURCE=../EasyNetworkBuilder npm run dev
```

使用 `npm run build && npm run preview` 验证生产构建和中文搜索。`scripts/documents.mjs` 定义文档路由。新增数字版本说明会自动收录。

## Cloudflare Pages

Pages 项目使用 GitHub 集成及以下构建配置。

| 设置 | 值 |
| --- | --- |
| 生产分支 | `main` |
| 构建命令 | `npm run build` |
| 输出目录 | `dist` |
| 自定义域名 | `enb.oproxy.world` |

将 Pages 生产分支的 Deploy Hook 保存为本仓库的 Actions secret `PAGES_DEPLOY_HOOK`。Actions 每半小时比较 ENB 的源版本与已部署版本，发现更新时触发 Pages 构建。也可手动运行工作流触发构建。仓库变量 `PAGES_URL` 可指定用于检查部署版本的地址，默认使用正式域名。

构建会检查站内链接、锚点与搜索索引，并原样发布 ENB 的 `/install.sh`。

## 主题

主题基于 [Koi](https://github.com/tcdw/koi/tree/4f570d6101c1724b51d003f2af65b11a6ae9135f)，保留昼夜横幅、浮动导航、字体和 Markdown 排版。MIT 版权声明见 [LICENSE](LICENSE)。

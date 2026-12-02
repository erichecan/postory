# Postory 生产审计整改计划（2026-12-02）

基线：`a3e44a8` / Cloud Run `postory-00086-88p`。按上次十项审计拆分；每项独立提交，先自动验收再进入下一项。全部本地/CI 验收通过后再合并部署，避免把中间状态发布到生产。

## 商业口径

- 公开页面不显示 PoStory 服务价格。
- 体验为 7 天、7 条、一次风格确认；正式月度服务为 30 条。向导预览沿用体验的 7 条，不承诺另一个数量。
- 生成内容仅使用申请人提交并确认的事实；空缺字段不得由模型补造。
- 事务邮件只走 Resend 和 `postory.ca` 发件域；营销邮件使用独立模块、独立配置和 `postorydaily.ca`，不导入事务邮件模块。
- 客户资料与客户图片不进入公开媒体路径。

## 执行任务与验收

1. **R1 事务通知闭环**：发件地址改为 `postory.ca`；失败时不显示“已发确认邮件”；增加路由级自动测试，覆盖先落库、两封通知、密钥缺失和单封失败；检查生产 secret 映射。
2. **R2 服务端向导草稿**：创建带随机访问凭据的 `LeadBrief` 草稿；申请页服务端读取并预填；最终提交关联同一 brief；验证清缓存/新浏览器仍可读取、重复提交幂等。
3. **R3 私有图片**：服务端校验实际图片格式和 10 MB 上限，写入私有对象键；通过 brief token 或管理员会话代理读取；匿名媒体路由不可读；生成的客户图片同样走私有路径。
4. **R4 反滥用**：Turnstile、蜜罐保留；申请接口按 IP 与邮箱限流，限流跨 Cloud Run 实例持久化；覆盖 429、正常提交和隐私哈希。
5. **R5 公开口径与体验**：扫公开路由移除服务价格；公开示例月度数量统一到 30；保留 7/7 体验；后台货币占位明确标记示例；自动扫描防回归。
6. **R6 行业案例完整性**：六行业各 6 个目标均有 A/B 结构、说明与示意标记；补齐缺少的屋顶维护案例和四个行业的视觉方向卡；增加 6×6×2 自动校验。
7. **R7 事实与字段用途**：营销目标/方式/商品/价格/活动/日历/平台/Instagram 账号均进入生产草稿；评价页只用于人工核验，并增加带来源 URL 的可选原文摘录与明确确认；增加程序化未证实价格、折扣、评价、资质、库存和效果断言拦截。
8. **R8 持久生产队列**：生产批次与逐条图片任务落库；失败自动退避重试最多 3 次，其他任务继续；管理员可查看原因、重跑单条；测试一次失败重试成功及持续失败隔离。
9. **R9 邮件隔离**：事务邮件迁入 `src/lib/mail/transactional.ts`；营销发送使用独立适配器和 `postorydaily.ca` 配置；自动静态检查禁止 outreach 导入事务模块；中英文店主确认包含一个工作日承诺。
10. **R10 客户交付闭环**：将已批准 brief/草稿关联到客户账户和持久日历；编辑/改期落库；复用既有餐饮审批/发布动作；未授权账号导出素材包；小红书明确手动发布；测试多租户隔离、审批、改期和导出。
11. **R11 复审与发布**：自动复核十项标准、六行业公开路由、匿名权限、服务价格扫描及提交/邮件模拟；所有硬门槛通过后合并并部署，确认生产 revision 与代码 SHA 一致。

## 不在本次承诺

- 不自动抓取 Google 页面内容；Google 评价页作为来源链接，生成只使用申请人明确确认并附来源的原文摘录。
- 不承诺 Instagram/Meta 自动发布账号授权已存在；有授权才复用现有发布流程，否则提供素材包交付。
- 不改变独立 `/nails` 产品行为。

## 执行状态（2026-12-02）

| 任务 | 状态 | 自动验收 / 生产边界 |
|---|---|---|
| R1 通知闭环 | 代码完成，生产密钥注入已核验，实际收件待真人验收 | 模拟测试通过；当前 revision `postory-00094-h67` 将 `RESEND_API_KEY` 引用 `postory-resend-api-key:latest`。失败申请会落库并显示邮件待发送状态，后台有管理员重试入口。生产数据库最近 30 天 `WebsiteLead` 数量为 0，因此尚无真实邮件投递可供核验；需受控表单提交后核对两封邮件。 |
| R2 服务端向导草稿 | 代码完成 | 服务端保存、关联和重复提交测试通过。 |
| R3 私有图片 | 代码与线上存储访问控制核验通过 | 上传校验与私有对象键已实现；私有媒体 API 要求本人/管理员登录；生产 bucket `postory-user-media` 的 Public Access Prevention 为 `enforced`、Uniform Bucket Level Access 为启用、IAM 无 `allUsers`/`allAuthenticatedUsers` 绑定。 |
| R4 安全与反滥用 | 代码与生产验收通过 | Turnstile、蜜罐及跨实例数据库限流测试通过；内部演示页要求管理员登录；生产中英文登录响应已检查，不再包含共享演示账号信息。 |
| R5 商业口径 | 代码完成 | 自动扫描通过；演示商品价均标示示例。体验仍为 7/7，正式月度 30 条。 |
| R6 行业案例 | 示例文案与方向补齐 | 6×6×A/B 每项均展示示意文案、画面方案、目标解释和虚构内容免责声明；美甲/屋顶为图文展板，其他行业使用创意方向卡。无客户事实或业绩暗示。 |
| R7 字段与事实校验 | 代码完成 | 六行业分别映射独立日历类别；数据库事件在对应行业与周期内注入生成提示。Google 评价链接人工核验，只有申请人提交的原文摘录可作为评价来源。会计日期不冒充法定期限；屋顶季节节点标记为编辑规划窗口。 |
| R8 图片队列 | 调度链路通过，图像生成待真实任务验收 | 持久队列由启用中的 Cloud Scheduler 每分钟触发；OIDC 调用线上端点返回 HTTP 200，匿名调用返回 401。一次取一条；生成失败最多自动重试 3 次，指数退避；缺客户照片的任务暂停等待补传。当前无待处理客户图片任务，因此尚未用真实 brief 验证模型成功和自动重试。 |
| R9 邮件隔离 | 代码完成 | 静态隔离测试通过；营销模块独立配置并 fail closed，未配置营销服务凭据时不发送。 |
| R10 客户交付 | 代码与生产部署完成，外部账号验收待做 | 定时发布状态、批准时锁定的图片/文案摘要、Ayrshare 发布队列、短时 HMAC 私有媒体 URL 已上线；Instagram/Facebook/TikTok 在账号连接且到发布时间时自动发布；小红书、未连接账号和发布未确认的情况进入手动回退。只允许草稿编辑；异常停滞 15 分钟的任务转人工复核，不自动重发。素材导出仍可用。自动测试通过；未向任何真实客户账号发帖，仍需连接专用测试账号验证端到端。 |
| R11 复审与发布 | 代码、自动验收与部署通过；真实外部验收待做 | GitHub Actions `46865030229` 成功；Cloud Run revision `postory-00094-h67`，镜像 SHA `3e29afda8f015389b715da9d1096ecb375d0ebd7`。生产英文/中文 `/login` 均 HTTP 200，响应 HTML 不含共享演示账号名称或文案；六个 `/for/<industry>` 匿名 HTTP 200；匿名队列 POST 为 401；启用中的 Scheduler OIDC 请求线上返回 200；匿名访问私有 brief 媒体、生产图片及无效签名发布媒体端点均为 404。生产 Resend Secret 引用、私有媒体 bucket ACL 已核验；CI 12 组定向测试、类型检查、Prisma 校验、lint 和生产构建通过；本轮未新增公开服务价格。生产数据库最近 30 天没有 WebsiteLead，因此尚不能实测 Resend 收件、真实客户图片生成/自动重试、Ayrshare 使用私有短时媒体 URL 的真实社媒发帖。邮件验收需完成生产表单的 Turnstile 人机验证后核对运营与客户收件；其余两项需测试店铺 brief/图片与专用社媒账号。 |

### 复审追加：公开爬虫路由（2026-12-02）

全站匿名探测发现 `/sitemap.xml` 与 `/robots.txt` 被 `src/proxy.ts` 的登录保护重定向到 `/login`，最终返回 HTML 200，搜索引擎无法读取 XML sitemap 或 robots 规则。已新增 `src/app/sitemap.ts`（包含当前公开营销页、六个行业入口与中文公开页）和 `src/app/robots.ts`，并将两个元数据路由列入代理公开路径；部署流水线增加 HTTP 状态、MIME、sitemap 内容和 robots sitemap 指向检查。

本地 Next standalone 验收：`/sitemap.xml` 返回 200 `application/xml` 且包含六行业 URL；`/robots.txt` 返回 200 `text/plain` 且含公开 sitemap 地址。`npm run test:public-metadata`、`npm run typecheck`、`npm run build` 和相关 ESLint 通过。提交 `e2d0324` 的 GitHub Actions `46867448978` 全部通过并部署到 Cloud Run `postory-00095-k8f`；生产域名复验 `/sitemap.xml` 为 200 `application/xml`（31 个 URL，含六行业），`/robots.txt` 为 200 `text/plain`，不再跳转登录。

### 复审追加：主工作台生产生图提供方（2026-12-02）

核对 Cloud Run revision `postory-00095-k8f` 时发现 `AI_PROVIDER=fake`。该配置使登录后的主工作台 `/create` 生成带 `AI PLACEHOLDER` 标记的 SVG，尽管 `OPENAI_API_KEY` 已经注入；行业体验工作流的 OpenAI 调用是另一条独立链路，不受该变量影响。提交 `82542f2` 已把生产部署变量改为 `AI_PROVIDER=openai`，生产代码拒绝 fake 提供方，保持每日成本上限并将 standard 质量的成本预留与 provider 已记录的成本对齐。GitHub Actions `46869206798` 通过，部署 revision `postory-00096-z6w` 实测 `AI_PROVIDER=openai`，`OPENAI_API_KEY` 指向 enabled Secret 版本。随后对该 Secret 发起不计费的 OpenAI models 只读鉴权请求，返回 HTTP 401，安全解析出的错误码为 `expired_secret_key`；Secret 版本 enabled 不代表 key 未过期。生产图像请求目前会失败并退还客户积分，无法完成真实生图。提交 `e6d253f` 增加部署前 key 鉴权门禁，并将 401/权限拒绝按永久错误处理，避免重复请求及队列自动重试。GitHub Actions `46870977535` 首次因部署身份缺少该 Secret 的读取权限而停止；已为部署账号 `postory-deploy@supply-491510.iam.gserviceaccount.com` 和 Cloud Run 运行账号添加此单一 Secret 的 Secret Accessor。重跑后 CI 能读取 Secret，但鉴权门禁拒绝部署；该提交的错误分类修复尚未部署，生产仍是 revision `postory-00096-z6w`。修复需在 `postory-openai-api-key` 添加有效的新版本，然后重跑部署与真实生图验收。

### `20261202120000_website_lead_workspace` 回滚说明

这是新增表及 `WebsiteLead` 可空关联字段的增量迁移。应用回滚时可以先部署上一版本，迁移表可暂时保留而不影响旧版读写。只有确认无需保留客户工作区内容后，才执行反向 SQL：先删除 `LeadProductionImageJob`、`LeadWorkspacePost`，再删除 `WebsiteLead.workspaceUserId` 外键、索引和 `workspaceUserId`、`workspaceProvisionedAt`、`workspaceInviteError` 三列。该反向操作会永久删除工作区日历、图片任务状态及关联，因此生产回滚前必须先导出并留存客户交付数据。

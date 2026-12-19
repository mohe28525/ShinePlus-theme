# ShinePlus — 分支说明

## 底子（Base）

- 上游源码：https://github.com/kure29/Monitor-Theme-LuminaPlus
- 精确提交：`cbc6472fc7b1d707cc44d8863f6751b9ab606293`（分支 `shineplus`，以该提交为起点）
- 上游版本：0.2.12（注意：xiaoxiong996 的 fork 是 v0.2.13，含 fork 自己的改动）
- fork 功能移植（2026-12-06）：按用户明确授权，在本地把 fork `xiaoxiong996/Monitor-Theme-LuminaPlus` 主分支提交 `e9f7cf8`（v0.2.13）相对上游 `cbc6472` 的 3 个提交（`9571a94`、`ffcb14b`、`e9f7cf8`，48 个文件，+3099/−505 行）按顺序 cherry-pick 到本分支，提交依次为 `b749bc5`、`adc09c5`、`3fa56e7`，标识已统一改为 ShinePlus、配色保持深空蓝。**没有在 GitHub 上 fork 那个仓库，也没有推送任何内容**；fork 仅作为本地移植参考。
- 许可证：MIT，保留原 LICENSE（Copyright (c) 2026 Shanyang242），README 中保留上游作者署名（kure29 / Komari LuminaPlus 原作者），不声称独自创作。fork 作者 suna 的署名保留在移植说明文件 `CHANGES-offline-display-suna.txt` 中。

## 改了什么：仅改名 + 重着色，功能未动

### 改名（LuminaPlus → ShinePlus）

- `theme.json`：name/short = `ShinePlus`，author 2026-12-19 按 Shine 要求改为 `mohe28525`（hub 显示用；上游署名保留在 README/LICENSE）；url 原保持上游仓库，2026-12-19 改为本仓库 `https://github.com/mohe28525/ShinePlus-theme`——hub 点更新时按 theme.json 的 url 显示/拉取源码，指向 kure29 会拉错仓库；版本先升 0.2.15（Shine 指定）发 Release；author 改动推送时 0.2.15 标签已发布（指向 35c15d3、不含 author 改动），故再升 0.2.16 发新 Release 让 hub 能拉到作者显示修正版
- `package.json` / `package-lock.json`：name = `monitor-theme-shineplus`，version 保持 0.2.12
- `src/services/api.ts`：`THEME_SHORT = "ShinePlus"`，主题配置接口变为 `/api/themes/ShinePlus/config`（原 `/api/themes/LuminaPlus/config`）；`DEV_MOCK_SESSION_KEY` 相应改名
- localStorage / sessionStorage 键：`monitor-luminaplus:*` → `monitor-shineplus:*`，`monitor:luminaplus:*` → `monitor:shineplus:*`，`lumina-renewal-reminders-v1` → `shineplus-renewal-reminders-v1`，`monitor-theme-luminaplus:settings` → `monitor-theme-shineplus:settings`
- 其余标识：`index.html`（标题/keywords/og/twitter/meta theme-color）、`public/manifest.json`、`src/pages/ThemeManage.tsx`、`src/components/shell/ErrorBoundary.tsx`、`src/dev/mockApi.ts`、`src/hooks/*`、`src/utils/background.ts`、`src/utils/cost.ts`、测试文件、`src/styles/tokens.css` 与 `surface.css` 的注释、`.github/workflows/release.yml` 的 artifact 名
- 保留的 LuminaPlus 字样（有意的）：README 中上游来源/致谢链接、tokens.css 注释中“基于上游 LuminaPlus”一句（theme.json 的 url 已于 2026-12-19 改指本仓库，见上）
- 未改逻辑、API（除主题短名外）、功能与数据处理；未新增依赖，未新增外部网络请求。

### 重着色：深空蓝（Deep Space Blue），只改颜色 token

| 位置 | 旧值 | 新值 |
|---|---|---|
| 亮色主强调 `--accent-500` / `--progress-cpu` / `--status-info` / `--traffic-up`（tokens.css、CanvasStrip.tsx、cost-summary.css） | `#3b82f6` | `#2563eb` |
| 亮色深调 `--accent-strong` | `#2f5be0` | `#1d4ed8` |
| 亮色底色 `--bg-0` / `--surface-sunken` / `--hover-bg`，及 index.html theme-color（亮色） | `#f4f4f5` / `#F5F5F7` | `#eef2f7` |
| 亮色 focus ring `--ring` | `rgba(59,130,246,0.35)` | `rgba(37,99,235,0.35)` |
| 暗色画布 `--bg-0` | `#212830` | `#0b1220` |
| 暗色卡片 `--surface` | `#262c36` | `#0f172a` |
| 暗色高层卡片 `--surface-elev` | `#2a313c` | `#16233d` |
| 暗色下沉面 `--surface-sunken` | `#151b23` | `#070d18` |
| 暗色 `--text-on-strong` | `#151b23` | `#0b1220` |
| 暗色 `--hover-bg` / `--progress-bg` | `#2f3742` / `#343b45` | `#1e293b` |
| 暗色边框 `--border` / `--border-subtle` / `--border-strong` / `--hairline` | `#3d444d` / `rgba(61,68,77,…)` / `#656c76` | `#2b3a52` / `rgba(43,58,82,…)` / `#475569` |
| 暗色主强调 `--accent-500` / `--progress-cpu` / `--status-info` / `--traffic-up` | `#539bf5` | `#60a5fa` |
| 暗色深调 `--accent-strong` | `#4184e4` | `#3b82f6` |
| 暗色 focus ring `--ring` | `rgba(83,155,245,0.5)` | `rgba(96,165,250,0.5)` |
| index.html theme-color（暗色） | `#000000` | `#0b1220` |
| 暗色深度预设色板 `surface.css` | `#212830` | `#0b1220` |

未动：布局、间距、组件、语义色（绿/红/琥珀/延迟阶梯/流量热力谱等）、亮色/暗色双模式均保留；已在构建产物 CSS 中核对新色值存在（`#2563eb` ×7、`#60a5fa` ×5、`#0b1220` ×4、`#0f172a` ×4、`#eef2f7` ×4、`#1d4ed8` ×1）。

## 移植的 fork 功能（2026-12-06，来自 fork v0.2.13，功能不变，仅改标识与配色）

- Ping 详情页：延迟在上、丢包在下，两图共享时间坐标与游标、线路颜色同步；历史范围 1 小时/4 小时/1 天/7 天/30 天（默认 30 天）；削峰平滑后曲线消失的修复。
- 详情页“按日期和小时查看”：年月日 + 开始/结束整点（00:00–24:00），延迟/丢包/负载共享时间范围，负载另有实时模式；时间面板默认收起。
- 每台服务器多个 1–8760 小时或 1–365 天的快捷范围，配置入口：主题设置 → 主页延迟检测 → 按服务器自定义显示 → 选择服务器 → 历史记录范围。
- 流量重置改用独立字段 `traffic_reset_day`（“X天后重置/今日重置”，不再用续费到期日，短月按计划日取月末）。
- 未设置到期时间显示 ∞；“离线节点保留在线显示”开关默认关闭，开启后用最后有效资源帧把离线节点显示为在线。
- 移植时解决的冲突：README、package-lock、theme.json、package.json；`CHANGES-ping-sync.txt`、`CHANGES-custom-history.txt` 已删（被 fork 后续提交删掉），`CHANGES-offline-display-suna.txt` 保留并把其中 fork 的安装/发布措辞改成了 ShinePlus 口径。
- 标识收尾：离线快照的 localStorage 键由 `lumina-node-snapshots-v1` 改为 `shineplus-node-snapshots-v1`（`src/services/nodeSnapshotCache.ts`）。

## 额外调整（2026-12-06，用户要求）

### 1. 免费机显示“免费”而非“未填”

- 唯一显示“未填”的价格位置是紧凑卡费用到期行：`src/components/node/CompactNodeCard.tsx`（原 `value={renewalPrice || "未填"}`）。新增共享函数 `formatRenewalPriceLabel`（`src/components/node/nodeCardShared.ts`）：有续费价时显示价格；价格 ≤ 0（免费机，含价格 0 与 −1）的显示“免费”；其余缺失才显示“未填”。颜色随之改为：非“未填”时绿色。
- 未动 `src/utils/billing.ts` 的 `formatRenewalPrice`（其“价格 0 只有长期到期才免费，否则 null”的行为仍被原有测试锁定）；大卡/迷你卡/列表在 `renewalPrice` 为空时直接隐藏价格芯片，本来就不显示“未填”，无需改动。

### 2. 无到期/长期到期显示“余∞天”

- 未动 `src/utils/format.ts` 的 `formatExpireDays`（其无到期返回 `∞`、长期返回“长期”的行为被原有测试锁定）；改动只在显示层：
  - 紧凑卡：`formatCompactExpire`（`src/components/node/nodeCardShared.ts`）——无到期（`—`/`∞`）或长期（“长期”）时返回“余∞天”，有限仍为“余 X天”。
  - 大卡页脚到期统计：新增 `formatExpireStat`（同文件），`src/components/node/NodeCard.tsx` 使用它，无到期/长期时显示“余∞天”。
  - 列表视图：`src/components/node/NodeListView.tsx` 使用 `formatExpireStat`，可见文案与无障碍 aria 标签同步。
  - 资产页：`src/pages/Assets.tsx` 的 `formatCostExpiry`，无到期由“到期未知”改为“余∞天”，长期由“长期”改为“余∞天”。
  - 详情页（Instance）本身不显示到期天数，无需改动。
- 有限到期仍显示“余 X天”；已过期/今日到期文案不变。

### 3. 首页多线路模式：每台机器只显示前 3 条延迟线路

- 上限在 `src/hooks/useNodeCardModel.ts` 的 `buildHomepagePingDisplayLines` 中实现，新增导出常量 `HOMEPAGE_PING_LINE_LIMIT = 3`：真实线路按后台全局顺序/用户配置顺序取前 3 条；无真实线路时的模拟线路也最多 3 条。
- 生效位置：大卡（`src/components/node/NodeCard.tsx`）与紧凑卡（`src/components/node/CompactNodeCard.tsx`）首页的 `MultiPingStatus` 展示，两者都使用该函数返回的 `homepagePingLines`。
- 未改：详情页 Ping 图表（走独立的 Ping 记录/图表代码）、主题设置里的线路选择（仍可配多条，展示时取前 3 条）、底层数据与其它视图。
- 测试同步更新：`src/hooks/__tests__/useNodeCardModel.test.ts` 中原“6 条模拟线”断言改为 3 条（有意的行为变更），并新增“5 条真实线路只显示前 3 条（按顺序）”测试。

## 版本决定

- 版本已升至 **0.2.13**：`theme.json` 与 `package.json` / `package-lock.json` 均为 0.2.13。因为移植后的功能集与 fork 的 v0.2.13 一致（3 个提交全部移植），且额外调整只改展示文案/展示上限，不增减功能。

## 构建 / 测试结果（2026-12-06，移植 + 三处调整后，在本机运行项目自带脚本）

- `npm ci`：通过（189 packages）
- `npm run typecheck`：通过
- `npm run lint`：通过
- `npm test`：通过 — 64 个测试文件，543 项测试全部通过（含 fork 移植带来的新测试与本次新增的“免费/余∞天/前 3 条线路”测试）
- `npm run build`：通过（Vite 1.89s）
- `npm run package`：2026-12-06 12:50 重新运行，`~/workspace/your_files/ShinePlus-theme.tar.gz` 已是当前源码的包（v0.2.13，含电脑屏幕模式，SHA-256 `278f86c3194b7f740840ff4db7cfe715d7791b67e7c3789012c1d44ff986b4a0`，2,950,546 字节；同目录 `ShinePlus-theme.zip` 为其 zip 版，SHA-256 `9946f11fa4bc03b958512064185d879ffc0bae9d623504185fc055746507054e`）。

## 安装（monitor hub）

1. 直接用 `~/workspace/your_files/ShinePlus-theme.tar.gz`（当前源码 v0.2.13，含电脑屏幕模式），在 monitor 后台 → 「主题」页面上传；或用同目录的 `ShinePlus-theme.zip`（解压后即得 theme.tar.gz）
2. 选择 `ShinePlus` 启用
3. 注意：ShinePlus 与 LuminaPlus 是不同主题，配置键是 `/api/themes/ShinePlus/config`，与旧主题的配置不共用；若之前用过 LuminaPlus，需在 ShinePlus 下重新保存一次主题设置
4. 如需手动安装：解压到 hub 主题目录 `<themes-dir>/ShinePlus/`，内含 `theme.json`、`preview.png`、`dist/`

## 未验证 / 注意

- 未在真实 monitor hub 上做安装测试（无可用 hub），不要声称已实测安装。
- `preview.png` 由项目自带 `scripts/make-preview.mjs` 生成，但该脚本只是复制上游静态预览图 `docs/images/monitor-theme-preview.png`，不是新配色的实时截图；因此预览图仍显示旧配色外观，仅作占位，未伪造截图。
- 未做浏览器视觉检查；亮/暗双模式与文字对比度按 token 推断可读，未逐屏核对。

## 电脑屏幕模式（2026-12-06，ShinePlus 自有改动，非上游功能）

- 用户要求不要全屏模式，参考 Gongsc/Theme-Glassmorphism 的电脑屏幕模式。提交 `33a122e`（分支 `shineplus`，在 `f3235d9` 之后）。
- 照搬参考主题的 `wideScreenEnabled` 做法：新增布尔设置，默认 `false`（需显式开启才宽屏）。
- 默认（关闭）：`AppShell` 内容容器为居中的 `max-w-[1280px]`，两侧留出背景；开启：恢复接近全屏的 `max-w-[1720px]`。背景层与氛围动效仍全屏，与参考主题一致。
- 管理页「视图」面板新增「宽屏模式」开关；设置经 `pickManagedThemeSettings` 托管，可保存。版本号保持 0.2.13（避免与上游未来 0.2.14 撞号），以包 SHA 区分。
- 验证：typecheck、lint、构建通过；测试 544 项通过（64 文件，新增 1 项宽屏设置归一化测试）；构建产物含 `max-w-[1280px]` 与 `wideScreenEnabled`。

## 小卡片一行 4 列（2026-12-06，ShinePlus 自有改动）

- 用户要求小卡片模式一行显示 4 张卡（原来在 1150px 以下宽度只显示 3 张）。分支 `shineplus` 本次改动。
- 迷你卡片最小宽度由 260px 降到 220px（`NodeGrid` 的 `minColumnWidth` 与 `home.css` 的 `--mini-card-min-width` 缺省值同步改），断点重调：默认 5 列，≤1440px 与 ≤1150px 均为 4 列，新增 ≤980px 回落 3 列，≤860px 2 列，≤580px 1 列。卡片内容本身可截断/隐藏溢出，220px 下仍可正常显示。
- 布局契约测试 `homeLayout.test.ts` 同步更新（宽度下限 220px，断点增加 980px）。

## 中卡片/小卡片（2026-12-06，ShinePlus 自有改动）

- 用户纠正：把现有的小卡片改为中卡片，再新增一个小卡片，尺寸介于中卡片和迷你卡片之间。分支 `shineplus` 本次改动。
- 视图档位由 4 档变 5 档：大卡片（360px）→ 中卡片（340px，原 compact 改名）→ 小卡片（280px，新增）→ 迷你卡片（220px）→ 列表。键名 `compact` 改为 `medium`，旧配置里存的 `"compact"` 归一化时自动落到中卡；新增键 `small`。
- 新小卡片复用 `CompactNodeCard`（与中卡片同组件），只在网格上更密：桌面窄屏模式（1280px 容器）下小卡片一行显示 4 张。
- 改动点：`NodeViewMode` 类型（models.ts、themeSettings.ts）、归一化与默认值、视图循环顺序（大→中→小→迷你→列表，移动端去掉列表）、悬浮切换按钮与管理页选项（新增 `Rows2` 图标）、`NodeGrid` 网格定义与卡片分发、mock 默认值；测试同步更新（循环顺序、归一化回落、旧键迁移、网格密度断言）。
- 验证：typecheck、lint、构建通过；测试 545 项通过（64 文件，新增 1 项网格密度断言）。

## 信息条按内容分宽度（2026-12-06，ShinePlus 自有改动）

- 用户要求适当缩小实时速率和本月流量两栏的宽度，因为费用到期栏里的续费价格容易显示不全。分支 `shineplus` 本次改动。
- 紧凑卡片底部信息条原来各栏等宽（`repeat(N, 1fr)`），现按内容长短加权：实时速率 0.9 / 本月流量 0.9 / 费用到期 1.3 / 连接数 1.0，由 `CompactNodeInfoStrip` 按实际显示的栏位算出 `--compact-info-template`，CSS 用该变量、未设置时回落等宽；只剩一栏时占满整行。`--compact-info-columns` 保留，用于原有的 `--ci-shrink` 内部收缩。常见 3 栏时费用到期栏由 33% 加宽到约 42%。
- 布局契约测试新增 1 项，断言加权模板与各栏权重。
- 验证：typecheck、lint、构建通过；测试 546 项通过（64 文件）。

## 信息条比例回调（2026-12-06，ShinePlus 自有改动）

- 用户反馈上一次调得太狠：截图里实时速率栏只显示 "9.61 K…"，上下行速率被截断了。分支 `shineplus` 本次改动。
- 权重由 速率 0.9 / 流量 0.9 / 费用到期 1.3 / 连接数 1.0，回调为 速率 1.05 / 流量 0.9 / 费用到期 1.25 / 连接数 1.0。按小卡片 3 栏实测宽度算：速率栏约 89px（"9.61 Kbps" 需约 83px）、流量栏约 76px（"110 GB" 需约 72px）、费用到期栏约 106px（"US$45.68/年" 需约 101px），三栏都能完整显示，各留几 px 余量。测试中断言同步更新。

## 连接数单独一行（2026-12-06，ShinePlus 自有改动）

- 用户要求：不动"显示连接数（TCP/UDP）"开关，只改显示位置，单独放一行。分支 `shineplus` 本次改动。
- 连接数从信息条里移出：信息条最多只剩 3 栏（速率 1.05 / 流量 0.9 / 费用到期 1.25），开关（`showConnections`，默认关闭）与管理页文案都不变；打开开关后，连接数以单独一行显示在信息条下方、流量条上方，一行小字左端是"连接数"标签、右端是 TCP / UDP 数值。大卡片本来就是单独一个区域显示连接数，不用改；迷你卡片不显示连接数，也不用改。
- 布局契约测试新增 1 项，断言连接数行存在、信息条里不再有连接数小块、且渲染顺序是信息条 → 连接数行 → 流量条。
- 验证：typecheck、lint、构建通过；测试 547 项通过（64 文件，新增 1 项）。

## 连接数回信息条 + 美元符号简化（2026-12-06，ShinePlus 自有改动）

- 用户要求：把连接数卡片恢复到信息条，再把 US$ 简化为 $，这样四个信息条应该能显示全。分支 `shineplus` 本次改动。
- 连接数恢复为信息条第 4 栏，单独一行那版已撤销（组件、样式、测试一并清理）；开关不变。
- 美元符号在货币格式化共用函数 `formatCurrencyAmount` 里统一简化：zh-CN 默认的 "US$" 改成 "$"，大卡片、迷你卡片、紧凑卡片、资产页的价格显示都跟着变（"US$45.68/年" → "$45.68/年"）。其它货币不动（HK$、JP¥、SGD 等）。
- 价格变短省出约两个字符宽度，费用到期栏权重由 1.25 降到 1.1；信息条权重现为速率 1.05 / 流量 0.9 / 费用到期 1.1 / 连接数 1.0。计费测试里 USD 的期望值由 "US$10/月" 改成 "$10/月"。
- 验证：typecheck、lint、构建通过；测试 547 项通过（64 文件）。

## 连接数放流量条后面（2026-12-06，ShinePlus 自有改动）

- 用户反馈 4 栏还是显示不全（截图为流量条区域），要求不动"显示连接数（TCP/UDP）"开关，只改位置，放到剩余流量条后面、与剩余流量信息卡等宽显示。分支 `shineplus` 本次改动。
- 连接数再次移出信息条：信息条回到最多 3 栏（速率 1.05 / 流量 0.9 / 费用到期 1.1）；连接数以单独一行显示在剩余流量条（CompactTrafficBar）后面、延迟/丢包前面，整行宽，与流量条等宽，左端"连接数"标签、右端 TCP / UDP 数值。开关与管理页文案都不变；单独一行那版的组件与样式复用，只是位置从信息条下方改到流量条下方。
- 布局契约测试更新：断言连接数行存在、信息条里不再有连接数小块、且渲染顺序是流量条 → 连接数行。
- 验证：typecheck、lint、构建通过；测试 547 项通过（64 文件）。

## 连接数与流量条并排（2026-12-06，ShinePlus 自有改动）

- 用户纠正上一版：不要放流量条下面、不要等宽。要求是适当缩短剩余流量条长度，留一块空间放连接数信息卡；连接数左右宽度不变，与剩余流量条等高显示。分支 `shineplus` 本次改动。
- 流量条与连接数卡现在并排在同一行（`.compact-node-traffic-row`，带分隔线）：流量条占满剩余宽度（相应缩短），连接数卡宽度由 TCP/UDP 两行内容决定、不拉伸，两者等高（行内 stretch，内容各自垂直居中）。连接数卡是带边框的小卡片（TCP、UDP 各一行，数值加粗），不再是整行小字；开关与管理页文案都不变。开关关闭时这一行只有流量条，外观与原来一致。
- 布局契约测试更新：断言流量条与连接数卡同行、信息条里不再有连接数小块。
- 验证：typecheck、lint、构建通过；测试 547 项通过（64 文件）。

## 剩余流量重置提示换行（2026-12-06，ShinePlus 自有改动）

- 用户截图反馈：并排后小卡片上流量条变窄，"剩余 943G ·22天后重置"与右侧"在线：38天"重叠。原因是剩余标签整段不换行，窄了就溢出盖住在线时长。分支 `shineplus` 本次改动。
- 修复：`TrafficQuotaLabel` 里把重置提示（"·22天后重置"）从剩余值外面包的那层 span 里拿出来，作为 summary 的直接子项，与剩余值并列；`node-card.css` 里 `.traffic-quota-summary` 加 `flex-wrap: wrap`。窄了，重置提示单独换到第二行（第一行"剩余 943G"与"在线：38天"同行），不再重叠；宽了仍是一行，外观不变。大卡片共用这个组件，宽度充足，不受影响。
- 布局契约测试新增一项：断言 summary 允许换行、重置提示是独立子项。
- 验证：typecheck、lint、构建通过；测试 548 项通过（64 文件）。

## 流量条头部收紧间距、不换行（2026-12-06，ShinePlus 自有改动）

- 用户纠正上一版：重置提示换行不好看，要求用缩小字间距来修重叠。分支 `shineplus` 本次改动。
- 做法：先撤掉换行修复（TrafficQuotaLabel 恢复原结构，`.traffic-quota-summary` 去掉 `flex-wrap: wrap`），再收紧小卡片/中卡片流量条头部的间距——剩余标签字间距 0.02em → -0.03em（在线时长、用量数字同理），各项间距 7px → 2px，头部两端间距 8px → 4px；流量条前面的数据库小图标在小卡片/中卡片里隐藏，只留文字，腾出约 16px。字号不变、内容不变、不换行。大卡片不受影响（图标保留、间距不变）。用 Noto Sans CJK 实测 11px 字宽验算过：两行示例（"剩余 943G ·22天后重置"+"在线：38天"约 169px，"剩余 1.65T ·9天后重置"+"在线：113天"约 173px）都能放进并排后约 174–190px 宽的流量条。
- 布局契约测试改成断言：summary 不换行、头部间距收紧、字间距 -0.03em、图标隐藏。
- 验证：typecheck、lint、构建通过；测试 548 项通过（64 文件）。

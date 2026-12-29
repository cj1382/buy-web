# 自助点餐系统（Vue 3 + Vite）

一个基于 **Vue 3 + JavaScript + 原生 CSS** 实现的纯前端自助点餐 Web 应用，模拟顾客端浏览下单、模拟支付与商家端库存管理的完整流程。项目代码托管于 GitHub，并通过 **GitHub Actions + GitHub Pages** 实现自动化构建与持续部署。

[![Deploy to GitHub Pages](https://github.com/cj1382/buy-web/actions/workflows/deploy.yml/badge.svg)](https://github.com/cj1382/buy-web/actions/workflows/deploy.yml)

## 在线预览

- **线上演示**：https://cj1382.github.io/buy-web/
- **源码仓库**：https://github.com/cj1382/buy-web

### 测试账号

| 账号 | 密码 | 权限说明 |
|------|------|----------|
| `admin` | `123456` | 管理员：点餐功能 + 库存管理 |
| `user` | `123456` | 普通用户：点餐、订单与账号管理 |

也可以在登录页直接点击「注册」创建新账号（新注册用户默认为普通用户角色）。

## 核心功能

- **账号与权限体系**：注册（非空、密码长度 ≥ 6 位、两次密码一致、用户名查重校验）、登录密码校验、退出登录、注销账号（二次确认后清除该账号信息及其全部历史订单）；管理员与普通用户分角色控制页面权限。
- **菜品分类浏览**：全部 / 热菜 / 凉菜 / 主食 / 饮品 Tab 切换，使用计算属性派生过滤列表；实时显示菜品库存、低库存与售罄状态。
- **购物车与结算**：菜品加减、单菜库存上限拦截、一键清空（二次确认）、底部悬浮结算栏实时汇总数量与总价。
- **模拟支付**：支付弹窗展示二维码并提供微信 / 支付宝渠道切换；支付完成后生成订单、扣减对应菜品库存并持久化保存。
- **订单与库存隔离**：历史订单按当前登录账号隔离展示，库存全店共享；管理员可在库存管理页直接修改菜品库存并即时同步到点餐页。
- **本地持久化**：账号、订单与菜品数据通过 `localStorage` + JSON 序列化保存，刷新浏览器后不丢失。

## 技术栈

- **框架**：Vue 3（选项式 API，Options API）
- **语言与样式**：JavaScript（ES6+）、HTML5、原生 CSS（Flex 布局、CSS 变量主题定制、`@media` 基础适配，未使用第三方 UI 组件库）
- **构建工具**：Vite 5
- **版本与部署**：Git、GitHub、GitHub Actions、GitHub Pages

## 项目结构

```text
src/
├── main.js                    # 应用入口（createApp 挂载根组件）
├── App.vue                    # 根组件：全局状态、业务逻辑、本地持久化、主页面框架
└── components/
    ├── LoginPage.vue          # 登录页（内部完成账号密码校验，emit 通知父组件）
    ├── RegisterPage.vue       # 注册页（表单校验、用户名查重、emit 提交新用户）
    ├── DishCard.vue           # 菜品卡片组件（props 接收菜品与已选数量，emit 加减事件）
    ├── CartDrawer.vue         # 购物车抽屉（v-model:show 双向同步显隐，emit 结算/清空事件）
    ├── OrderHistory.vue       # 历史订单页（接收当前用户订单列表）
    ├── StockManage.vue        # 库存管理页（管理员修改库存，emit 通知根组件）
    └── PayDialog.vue          # 支付弹窗（二维码与支付渠道选择，emit 支付完成事件）
```

## 设计说明

- **组件化与单向数据流**：页面拆分为根组件 + 7 个功能子组件。根组件集中维护全局状态与业务规则，子组件通过 `props` 接收数据、通过 `$emit` 触发自定义事件，保证数据流向清晰可追溯；弹窗类组件使用 `v-model:show` 简化显隐同步。
- **派生状态计算**：菜品筛选（`filteredDishes`）、购物车明细（`cartList`）、总数与总价（`totalCount` / `totalPrice`）、当前用户订单（`myOrderHistory`）均由 `computed` 计算属性统一派生，避免手动维护多份冗余数据。
- **存储结构**：`localStorage` 使用 `order_userList`、`order_history`、`order_dishes` 三个键分别存储序列化后的用户列表、订单列表与菜品列表，读取时做空值回退。

## 本地运行

```bash
# 安装依赖
npm install

# 启动开发服务器（默认 http://localhost:3000/）
npm run dev

# 打包生产版本（输出到 dist/）
npm run build

# 本地预览打包结果
npm run preview
```

## 部署说明

仓库内置 `.github/workflows/deploy.yml` 工作流：当代码推送到 `main` 分支时，GitHub Actions 自动执行依赖安装与 `npm run build` 构建，并使用 `deploy-pages` 发布到 GitHub Pages。`vite.config.js` 中配置了 `base: './'` 相对资源路径，以保证在 `/buy-web/` 子目录下正常加载静态资源。

## 已知边界

本项目为纯前端演示（Demo），数据保存在当前浏览器的 `localStorage` 中，未接入后端服务与数据库；不同浏览器或清除浏览器缓存后数据会重置，密码与权限校验仅用于前端交互演示。

# 自助点餐系统（Vue3 + Vite）

一个用于前端实习面试展示的自助点餐 Demo，实现了登录注册、菜品分类浏览、购物车、下单支付、历史订单、库存管理、多用户数据隔离与本地持久化。

## 技术栈

- Vue 3（选项式 API）
- Vite 5
- 原生 CSS（无 UI 组件库、无路由、无状态管理库）

## 测试账号

| 账号 | 密码 | 权限 |
|------|------|------|
| admin | 123456 | 管理员，可进入库存管理 |
| user | 123456 | 普通用户 |

也可以在登录页直接注册新账号。

## 本地运行

```bash
# 安装依赖（首次）
npm install

# 启动开发服务器（默认 http://localhost:3000/）
npm run dev

# 打包生产版本（输出到 dist/）
npm run build

# 本地预览打包结果
npm run preview
```

## 功能清单

- 登录 / 注册 / 退出登录 / 注销账号
- 菜品分类 Tab 切换（全部 / 热菜 / 凉菜 / 主食 / 饮品）
- 购物车加减、一键清空、底部悬浮结算栏
- 支付弹窗（二维码 + 微信 / 支付宝选择）
- 历史订单（按当前用户隔离）
- 管理员库存管理（加减 / 输入修改 / 售罄与低库存状态）
- localStorage 持久化（刷新后用户、订单、库存不丢失）

## 部署到 GitHub Pages（Actions 自动部署）

项目已内置 `.github/workflows/deploy.yml`，推送到 `main` 分支后会自动构建并发布到 GitHub Pages。

- 线上预览：https://cj1382.github.io/buy-web/
- 仓库地址：https://github.com/cj1382/buy-web

### 第 1 步：注册 / 登录 GitHub

打开 https://github.com ，没有账号就点 Sign up 注册，有账号就 Sign in 登录。

### 第 2 步：新建空仓库

1. 点右上角 `+` → `New repository`
2. 填写仓库名（例如 `order-system`）
3. **不要**勾选 "Add a README file"、`.gitignore`、license（保持空仓库，避免推送冲突）
4. 点 `Create repository`

### 第 3 步：在本地仓库关联远程并推送

在项目目录下打开终端，把下面命令里的 `你的用户名`、`仓库名` 替换成实际值：

```bash
# 关联远程仓库
git remote add origin https://github.com/你的用户名/仓库名.git

# 首次推送（主分支）
git push -u origin main
```

> 推送时会弹出 Git Credential Manager 登录窗口，在浏览器里登录并授权 GitHub 即可，之后凭证会被记住。

### 第 4 步：开启 GitHub Pages

1. 打开仓库页面，进入 `Settings` → 左侧 `Pages`
2. 在 `Build and deployment` → `Source` 选择 `GitHub Actions`
3. 不需要手动选分支，工作流会自动发布

### 第 5 步：等待 Actions 完成

1. 进入仓库 `Actions` 标签页，能看到 "Deploy to GitHub Pages" 工作流在运行
2. 绿色对勾出现后，访问地址：

```
https://cj1382.github.io/buy-web/
```

### 后续更新

改完代码后，依次提交并推送即可，Actions 会自动重新部署：

```bash
git add -A
git commit -m "更新说明"
git push
```

## 目录结构

```
src/
├── main.js                    # 应用入口
├── App.vue                    # 根组件（状态、业务逻辑、主框架）
└── components/
    ├── LoginPage.vue          # 登录页
    ├── RegisterPage.vue       # 注册页
    ├── DishCard.vue           # 菜品卡片
    ├── CartDrawer.vue         # 购物车抽屉
    ├── OrderHistory.vue       # 历史订单页
    ├── StockManage.vue        # 库存管理页
    └── PayDialog.vue          # 支付弹窗
```

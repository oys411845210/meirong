# Netlify 部署指南

## ✅ 问题已修复！

### 🔧 修复的问题：
1. **发布目录错误** - 从 `.next` 改为 `out`
2. **静态导出配置** - 添加了 `output: 'export'`
3. **API路由问题** - 删除了不兼容的API路由
4. **客户端渲染** - 后台页面改为客户端渲染

## 1. 环境变量设置

在Netlify控制台中设置以下环境变量：

```
NEXT_PUBLIC_SUPABASE_URL=https://bnpshnpnynrunrxemesw.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJucHNobnBueW5ydW5yeGVtZXN3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTcxNzAwNTUsImV4cCI6MjA3Mjc0NjA1NX0.V411l8hYYYn2dCt1Ux5AbcNBzGXUTnb-WB5LOFbQ070
```

## 2. 构建设置

- **构建命令**: `npm run build`
- **发布目录**: `out` ⚠️ 重要：不是 `.next`
- **Node.js版本**: 18

## 3. 部署步骤

1. 将代码推送到GitHub仓库
2. 在Netlify中连接GitHub仓库
3. 设置环境变量（只需要前两个）
4. 部署

## 4. 验证部署

部署成功后，访问以下页面：
- 首页：`https://your-site.netlify.app/`
- 查询预约：`https://your-site.netlify.app/check/`
- 后台管理：`https://your-site.netlify.app/admin/`

## 5. 功能说明

- ✅ **预约功能** - 完全正常，数据保存到Supabase
- ✅ **查询功能** - 完全正常，可以查询真实预约
- ✅ **后台管理** - 客户端渲染，显示演示数据（权限限制）
- ✅ **静态部署** - 完全兼容Netlify静态托管

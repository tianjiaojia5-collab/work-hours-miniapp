# 工时小程序后台接口

这是配套小程序页面的轻量后台服务，使用 Node.js 原生 HTTP 模块实现，不需要安装第三方依赖。

## 启动

```bash
cd server
npm start
```

默认地址：

```text
http://localhost:3000
```

## 接口

```text
GET  /health
GET  /api/projects?status=dev&keyword=变电站
GET  /api/projects/:id
GET  /api/projects/:id/members
GET  /api/projects/:id/work-summary
GET  /api/projects/:id/records?type=report
GET  /api/projects/:id/records?type=miss
POST /api/projects/:id/worklogs
```

## 状态参数

```text
pending   未开始
dev       开发中
maintain  运维中
done      已结束
```

## 小程序本地调试

微信开发者工具中需要勾选：

```text
不校验合法域名、web-view（业务域名）、TLS 版本以及 HTTPS 证书
```

正式环境上线时，需要把后台部署到 HTTPS 域名，并在微信公众平台配置服务器域名。

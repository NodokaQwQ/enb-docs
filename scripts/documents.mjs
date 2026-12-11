export const repository = 'https://github.com/NodokaQwQ/EasyNetworkBuilder';

export const sections = {
  '开始使用': [
    ['docs/README.md', 'guide', '文档索引'],
    ['docs/deployment.md', 'deploy', '部署 Head'],
    ['docs/guide.md', 'guide/usage', '使用与配置指南'],
    ['README.md', 'guide/overview', '项目概览'],
  ],
  '部署与更新': [
    ['deploy/native/README.md', 'deploy/native', '原生与 systemd 部署'],
    ['deploy/easytier/README.md', 'deploy/node', '接入与部署 Node'],
    ['deploy/easytier/NETWORK.md', 'deploy/easytier', 'EasyTier 网络'],
    ['deploy/updater/README.md', 'deploy/head-updater', 'Head 更新与恢复'],
    ['deploy/updater/NODE.md', 'deploy/node-updates', 'Node 更新与回滚'],
  ],
  '功能指南': [
    ['docs/rule-management.md', 'guide/rules', '规则与订阅配置'],
    ['docs/service-management.md', 'guide/services', '容器与服务管理'],
    ['deploy/easytier/PERMISSIONS.md', 'guide/permissions', '权限与远程工作台'],
  ],
  '配置参考': [
    ['deploy/easytier/CONFIG.md', 'reference/easytier', 'EasyTier 配置参考'],
    ['head/backend/docs/subscription-templates.md', 'reference/subscriptions', '订阅模板参考'],
    ['docs/xhttp.md', 'reference/xhttp', 'XHTTP 参数'],
    ['docs/protocol-options.md', 'reference/protocols', '协议参数'],
  ],
  '版本与项目': [
    ['releases/README.md', 'releases', '版本与发布'],
    ['docs/images/README.md', 'reference/screenshots', '界面预览与截图'],
    ['UPSTREAM.md', 'reference/upstream', '上游与许可'],
  ],
};

export const documents = Object.entries(sections).flatMap(([section, pages]) =>
  pages.map(([source, slug, title]) => ({ source, slug, title, section })),
);

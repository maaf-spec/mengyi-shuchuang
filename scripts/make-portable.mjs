import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const outRoot = path.join(root, 'dist-portable');
const appName = 'CloudAtlas-Business-Lite-Test';
const appDir = path.join(outRoot, appName);
const electronDist = path.join(root, 'node_modules', 'electron', 'dist');
const appResourcesDir = path.join(appDir, 'resources');
const electronAppDir = path.join(appResourcesDir, 'app');
const sourceResourcesDir = path.resolve(root, '..', 'resources');

function ensureInside(parent, target) {
  const parentPath = path.resolve(parent);
  const targetPath = path.resolve(target);
  if (targetPath !== parentPath && !targetPath.startsWith(`${parentPath}${path.sep}`)) {
    throw new Error(`Refusing to write outside ${parentPath}: ${targetPath}`);
  }
}

function copyIfExists(from, to) {
  if (!fs.existsSync(from)) return false;
  fs.mkdirSync(path.dirname(to), { recursive: true });
  fs.cpSync(from, to, { recursive: true });
  return true;
}

for (const required of [
  path.join(root, 'dist-renderer', 'index.html'),
  path.join(root, 'dist-electron', 'main.js'),
  path.join(root, 'dist-electron', 'preload.js'),
  path.join(electronDist, 'electron.exe')
]) {
  if (!fs.existsSync(required)) {
    throw new Error(`Missing required build artifact: ${required}`);
  }
}

ensureInside(root, outRoot);
fs.rmSync(outRoot, { recursive: true, force: true });
fs.mkdirSync(electronAppDir, { recursive: true });

fs.cpSync(electronDist, appDir, { recursive: true });
const exePath = path.join(appDir, 'electron.exe');
const renamedExePath = path.join(appDir, 'CloudAtlas Business Lite.exe');
if (fs.existsSync(exePath)) fs.renameSync(exePath, renamedExePath);

fs.cpSync(path.join(root, 'dist-renderer'), path.join(electronAppDir, 'dist-renderer'), { recursive: true });
fs.cpSync(path.join(root, 'dist-electron'), path.join(electronAppDir, 'dist-electron'), { recursive: true });
fs.writeFileSync(
  path.join(electronAppDir, 'package.json'),
  JSON.stringify({
    name: 'cloudatlas-business-lite-test',
    version: '0.1.0',
    type: 'module',
    main: 'dist-electron/main.js'
  }, null, 2),
  'utf8'
);

const copiedResources = [];
if (copyIfExists(path.join(sourceResourcesDir, 'realesrgan'), path.join(appResourcesDir, 'realesrgan'))) copiedResources.push('realesrgan');
if (copyIfExists(path.join(sourceResourcesDir, 'vtracer'), path.join(appResourcesDir, 'vtracer'))) copiedResources.push('vtracer');
if (copyIfExists(
  path.join(sourceResourcesDir, 'app.asar.unpacked', 'node_modules', 'ffmpeg-static'),
  path.join(appResourcesDir, 'app.asar.unpacked', 'node_modules', 'ffmpeg-static')
)) copiedResources.push('ffmpeg-static');

fs.writeFileSync(
  path.join(appDir, 'README_TESTING.txt'),
  [
    'CloudAtlas Business Lite 测试包',
    '',
    '启动方式：双击 CloudAtlas Business Lite.exe',
    '',
    '说明：',
    '- 这是去后台业务版测试包，只包含本地业务模块和你自己的中转接口配置。',
    '- 不包含登录、会员、余额、订单、机器码或云端后台系统。',
    '- 生图/生视频需要先在设置页填写你的 OpenAI-compatible 中转地址、Key 和模型名。',
    `- 已复制本地工具资源：${copiedResources.length ? copiedResources.join(', ') : '无'}`,
    '',
    '建议测试顺序：',
    '1. 设置页填写图像、视觉/文本、视频模型中转配置。',
    '2. 元域工作台建立 SKU 档案，生成任务包、渠道计划和批次作战表。',
    '3. 平铺/室内/室外/详情页/短视频模块用同一张商品图做链路测试。',
    '4. 右侧资产库测试导入、标签备注、导出交付清单和素材包。',
    '5. 元域工作台导出本地业务交付总检报告。',
    ''
  ].join('\r\n'),
  'utf8'
);

console.log(`portable: ${appDir}`);
console.log(`exe: ${renamedExePath}`);

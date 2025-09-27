// generateInvitation.ts
import * as fs from 'fs';
import * as path from 'path';

interface Config {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  location: string;
  contactName: string;
  contactPhone: string;
  recipient: string;
  replyDeadlineHour: number;
  replyDeadlineMinute: number;
  serialNumber: number;
  purpose?: string;
  restaurantType?: string;
  additionalNotes?: string;
}

// 创建文件夹（如果不存在）
function ensureDirectoryExists(dirPath: string) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
    console.log(`已创建文件夹: ${dirPath}`);
  }
}

function loadConfig(): Config {
  try {
    const configPath = path.join(process.cwd(), 'config.json');
    const configData = fs.readFileSync(configPath, 'utf8');
    return JSON.parse(configData);
  } catch (error) {
    console.error('无法读取配置文件，请确保config.json存在且格式正确');
    process.exit(1);
  }
}

function generateInvitation(config: Config): string {
  const date = new Date(config.year, config.month - 1, config.day);
  const weekdays = ['日', '一', '二', '三', '四', '五', '六'];
  const weekday = weekdays[date.getDay()];

  const purpose = config.purpose || "为增进交流、促进协作";
  const restaurantType = config.restaurantType || "木桶饭";

  return `# 关于商请共进工作简餐的函

**〔${config.year}〕第${config.serialNumber}号**

**致：${config.recipient}**

${purpose}，并基于${restaurantType}这一餐饮形式所蕴含的务实、高效之风格，兹定于**${config.year}年${config.month}月${config.day}日（星期${weekday}）${config.hour}时${config.minute}分**，于**${config.location}**安排工作餐叙。

${config.additionalNotes ? `本次餐叙旨在营造轻松氛围，便于双方就共同关心的事项非正式交换意见。${config.additionalNotes}` : '本次餐叙旨在营造轻松氛围，便于双方就共同关心的事项非正式交换意见。'}

素闻阁下事务繁忙，惟盼拨冗莅临。如蒙允诺，请于**${config.month}月${config.day}日${config.replyDeadlineHour}时${config.replyDeadlineMinute}分前**复函（或复电）为荷，以便我方妥善安排座席等事宜。

专此致函，顺颂商祺！

<br>
<br>

**（邀请方名称或本人签章）**
**${config.year}年${config.month}月${config.day}日**

<br>

**联系人：** ${config.contactName}
**联系电话：** ${config.contactPhone}
`;
}

function main() {
  const config = loadConfig();
  const invitation = generateInvitation(config);

  // 定义输出文件夹
  const outputDir = path.join(process.cwd(), 'invitations');

  // 确保文件夹存在
  ensureDirectoryExists(outputDir);

  // 生成文件名
  const outputFilename = `邀请函-${config.year}${config.month.toString().padStart(2, '0')}${config.day.toString().padStart(2, '0')}.md`;
  const outputPath = path.join(outputDir, outputFilename);

  // 写入文件
  fs.writeFileSync(outputPath, invitation, 'utf8');

  console.log(`邀请函已生成: ${outputPath}`);
}

main();
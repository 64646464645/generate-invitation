```markdown
# 约饭邀请函生成器 (generate-invitation)

一个轻量级的命令行工具，用于自动生成正式公文风格的聚餐邀请函。完美适用于团队建设、项目庆祝或朋友聚会等场景，让您的邀请变得专业而有趣。

[](https://opensource.org/licenses/MIT)


## ✨ 特性

*   **📝 正式公文风格**：一键生成格式规范、用语得体的Markdown格式邀请函。
*   **⏰ 智能日期处理**：自动计算星期几，并格式化输出时间。
*   **⚙️ 高度可配置**：支持自定义时间、地点、联系人、回复截止时间、公文编号等所有细节。
*   **🎯 灵活输出**：支持通过命令行参数指定配置文件和输出路径。
*   **🔧 零配置启动**：无需配置文件即可运行，工具会自动生成示例配置引导您。

## 📦 安装

确保您的环境已安装 [Node.js](https://nodejs.org/) (版本 >= 14.17)。

### 全局安装（推荐）

```bash
npm install -g generate-invitation
```

### 作为项目依赖安装

```bash
npm install generate-invitation
```

### 使用npx直接运行（无需安装）

```bash
npx generate-invitation
```

## 🚀 使用方法

### 1. 快速开始

首次运行以下命令，工具会在当前目录创建一份示例配置文件 `config.json`。

```bash
generate-invitation
```

### 2. 编辑配置

根据您的需求修改生成的 `config.json` 文件。

```json
{
  "year": 2025,
  "month": 9,
  "day": 27,
  "hour": 18,
  "minute": 0,
  "location": "广州市番禺区小谷围街道南亭商业中心湘味木桶饭",
  "contactName": "嘉豪",
  "contactPhone": "12312341234",
  "recipient": "各位同仁",
  "replyDeadlineHour": 16,
  "replyDeadlineMinute": 0,
  "serialNumber": 27,
  "purpose": "为增进交流、促进协作",
  "restaurantType": "湘味木桶饭",
  "additionalNotes": ""
}
```

### 3. 生成邀请函

再次运行命令，工具将读取配置并生成邀请函。

```bash
generate-invitation
```
默认输出文件为 `邀请函-20250927.md`。

### 4. 高级用法

| 参数 | 缩写 | 说明 | 示例 |
| :--- | :--- | :--- | :--- |
| `--config` | `-c` | 指定自定义配置文件路径 | `generate-invitation -c ./path/to/my-config.json` |
| `--output` | `-o` | 指定输出文件路径和名称 | `generate-invitation -o ./output/team-lunch.md` |
| `--help` | `-h` | 显示帮助信息 | `generate-invitation -h` |
| `--version`| `-v` | 显示版本信息 | `generate-invitation -v` |

## 📋 配置说明

| 字段 | 类型 | 必填 | 说明 |
| :--- | :--- | :--- | :--- |
| `year`, `month`, `day` | number | ✅ | 约饭日期。请确保日期有效（如非2月30日）。 |
| `hour`, `minute` | number | ✅ | 约饭时间（24小时制）。 |
| `location` | string | ✅ | 约饭详细地址。 |
| `contactName` | string | ✅ | 联系人姓名。 |
| `contactPhone` | string | ✅ | 联系电话。 |
| `recipient` | string | ✅ | 收件人称呼，如“各位同仁”、“研发部全体”。 |
| `replyDeadlineHour`, `replyDeadlineMinute` | number | ✅ | 回复截止时间。**请确保此时间早于约饭时间**。 |
| `serialNumber` | number | ✅ | 公文编号。 |
| `purpose` | string | ❌ | 约饭目的，默认值为“为增进交流、促进协作”。 |
| `restaurantType` | string | ❌ | 餐厅类型描述，默认值为“木桶饭”。 |
| `additionalNotes` | string | ❌ | 附加说明，如特殊安排、注意事项等。 |

## 🎯 输出示例

运行工具后，将生成类似以下的Markdown文件：

```markdown
# 关于商请共进工作简餐的函

**〔2025〕第27号**

**致：各位同仁**

为增进交流、促进协作，并基于湘味木桶饭这一餐饮形式所蕴含的务实、高效之风格，兹定于**2025年9月27日（星期六）18时00分**，于**广州市番禺区小谷围街道南亭商业中心湘味木桶饭**安排工作餐叙。

本次餐叙旨在营造轻松氛围，便于双方就共同关心的事项非正式交换意见。

素闻阁下事务繁忙，惟盼拨冗莅临。如蒙允诺，请于**9月27日16时00分前**复函（或复电）为荷，以便我方妥善安排座席等事宜。

专此致函，顺颂商祺！

<br>
<br>

**（邀请方名称或本人签章）**
**2025年9月27日**

<br>

**联系人：** 嘉豪
**联系电话：** 12312341234
```

## 🛠️ 开发者指南

### 克隆项目 & 安装依赖

```bash
git clone <your-repo-url>
cd generate-invitation
npm install
```

### 开发模式运行

```bash
npm run dev
```

### 编译TypeScript

```bash
npm run build
```
编译后的JS文件将输出至 `dist/` 目录。

### 运行测试

```bash
npm test
```

## 🤝 贡献

我们欢迎任何形式的贡献！
1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feat/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feat/AmazingFeature`)
5. 开启一个Pull Request

## 📄 许可证

本项目基于 MIT 许可证分发。详见 [LICENSE](LICENSE) 文件。

## ⚠️ 注意事项

*   请确保配置的日期和时间有效，工具暂未内置强校验。
*   **回复截止时间** 应早于 **约饭时间**，否则逻辑上不合理。
```

这份新的README文档：
1.  **修正了核心错误**：统一使用 `generate-invitation` 作为包名。
2.  **更新了版本信息**：移除了不准确的版本号提及。
3.  **优化了结构**：采用更现代的README结构，使用徽章和清晰的章节划分。
4.  **明确了风险提示**：在“配置说明”和“注意事项”中加入了关于输入验证的提示。
5.  **美化了格式**：使用了更清晰的表格和代码块，提升了可读性。
6.  **精简了语言**：去除了一些冗余的表述，使文档更加简洁直接。
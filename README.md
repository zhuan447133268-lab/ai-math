## 🎓 AI讲解 — 100以内加减法小学数学学习工具

一个**彩虹配色、互动式的小学数学学习网页**，用 JavaScript 在浏览器端逐步讲解两位数的加法、减法与混合运算。

### ✨ 主要功能

- **📚 逐步讲解**：逐位分解、进位/退位过程详细说明
  - 两位数加法：不进位 / 进位演示
  - 两位数减法：不退位 / 退位演示
  - 连加、连减、混合运算：从左到右逐步计算

- **🎨 可视化演示**：数字分解展示（十位+个位）
  - 点击示例时显示彩色数字卡片演示
  - 直观理解数字结构

- **🔊 语音播报**：用浏览器 Web Speech API 朗读讲解内容（中文）

- **📥 导出功能**
  - 导出讲解为 `.txt` 文件
  - 生成练习题，下载为 **Excel (.xlsx) 或 CSV**

- **📝 自动生成练习题**
  - 随机生成两位加法、两位减法、混合运算题目
  - 支持 1-20 题自定义数量
  - 一键下载为表格文件，方便编辑打印

### 🌈 配色特点

符合小学生审美：
- **加法题**：金黄色（🟡）
- **减法题**：粉红色（🟩）
- **混合运算**：嫩绿色（🟢）
- **彩虹渐变标题**：多色混合（粉→黄→绿→蓝）

### 🚀 使用方式

#### 本地使用（无需服务器）
直接在浏览器中打开 `index.html`：
```bash
# Windows - 双击或运行
start index.html

# Mac/Linux
open index.html
```

#### 在线使用（GitHub Pages）
在 GitHub 上创建仓库后并启用 Pages，即可访问：
```
https://[你的用户名].github.io/ai-math/
```

### 📁 项目结构

```
ai-math/
├── index.html          # 页面结构与交互UI
├── style.css           # 彩虹配色与样式
├── script.js           # 讲解逻辑与事件处理
├── README.md           # 项目说明（本文件）
└── .gitignore          # Git忽略文件
```

### 🛠️ 技术栈

- **HTML5**：语义化页面结构
- **CSS3**：渐变、圆角、阴影、悬停动画
- **Vanilla JavaScript**：无框架依赖，轻量高效
- **Web Speech API**：浏览器原生语音播报
- **XLSX CDN**：Excel 导出（备用：自动降级 CSV）

### 📖 代码说明

**核心函数**：

| 函数 | 作用 |
|-----|------|
| `explainAddition(a,b)` | 讲解两位数加法（逐位计算、进位处理） |
| `explainSubtraction(a,b)` | 讲解两位数减法（逐位计算、退位处理） |
| `explainExpression(expr)` | 解析并讲解混合算式（从左到右逐步计算） |
| `showVisualDemo(a,b,op)` | 显示数字分解卡片演示 |
| `speakExplanation()` | 语音播报讲解内容 |
| `generatePracticeQuestions(type,count)` | 随机生成练习题 |
| `downloadPracticeQuestions()` | 导出为 Excel/CSV 文件 |

### 💡 使用示例

**加法讲解示例**：点击「34 + 28（进位）」

```
34 + 28 = ?
把十位和个位分开计算：
个位：4 + 8 = 12
因为 12 >= 10，所以向十位进位 1，个位写 2
十位：3 + 2 + 进位 1 = 6
结果：62
即 34 + 28 = 62
```

### 🌐 部署到 GitHub Pages

#### 第一步：创建 GitHub 仓库

1. 访问 https://github.com/new
2. 输入仓库名：`ai-math`
3. 选择 **Public**
4. 点击 "Create repository"

#### 第二步：上传文件

**方法 A：使用 Git 命令**（推荐）

```bash
cd D:\my-first-project\ai-math
git init
git add .
git commit -m "初始化项目：AI讲解小学数学"
git branch -M main
git remote add origin https://github.com/[你的用户名]/ai-math.git
git push -u origin main
```

**方法 B：直接在网页上传**（无需 Git）

1. 进入仓库页面
2. 点击 "Add file" → "Upload files"
3. 拖拽上传 `index.html`、`style.css`、`script.js`、`README.md`、`.gitignore`
4. 点击 "Commit changes"

#### 第三步：启用 GitHub Pages

1. 进入仓库 **Settings**（右上角齿轮图标）
2. 左侧菜单找到 **Pages**
3. 选择 **Source** → 分支为 "main"（或 "master"）
4. 点击 **Save**
5. 等待几秒，页面会显示：`https://[你的用户名].github.io/ai-math/`

#### 第四步：分享链接

将链接分享给他人：
```
https://[你的用户名].github.io/ai-math/
```

他人可以直接在浏览器中打开，无需下载任何文件！

### ❓ 常见问题

**Q：没有安装 Git 怎么办？**
A：使用方法 B（网页上传），无需本地 Git。

**Q：Excel 下载不了怎么办？**
A：系统会自动降级到 CSV 格式（用 Excel 打开也完全支持）。

**Q：能否添加更多题型？**
A：可以！修改 `generatePracticeQuestions()` 函数添加百位数、乘法等题型。

**Q：页面显示中文乱码？**
A：HTML 已设置 UTF-8 编码。若浏览器仍显示乱码，尝试刷新或更换浏览器。

**Q：语音播报不工作？**
A：某些浏览器或语言配置下，Web Speech API 可能不可用。尝试使用最新版 Chrome/Edge。

### 📝 License

MIT License - 可自由使用、修改和分享

### 👨‍💻 作者

AI 编程助手

---

**祝小学生学习愉快！** 🎉

如有问题或建议，欢迎反馈！

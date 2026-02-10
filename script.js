// 简单的逐步讲解逻辑，适用于小学两位数加减与混合运算
const output = document.getElementById('output');
const visualDemo = document.getElementById('visualDemo');
let lastLines = [];
let lastOp = null; // 记录最后的操作类型

function showLines(lines){
  output.textContent = lines.join('\n');
  lastLines = lines;
}

// 显示数字分解可视化演示
function showVisualDemo(a, b, op){
  if(!visualDemo) return;
  const aT = Math.floor(a/10), aU = a%10;
  const bT = Math.floor(b/10), bU = b%10;
  
  let html = `<div class="digit-box">${aT}十${aU}个</div>`;
  html += `<div class="operator">${op}</div>`;
  html += `<div class="digit-box">${bT}十${bU}个</div>`;
  
  if(op === '+'){
    const result = a + b;
    const resultT = Math.floor(result/10), resultU = result%10;
    html += `<span style="font-size:18px; margin:0 8px;"> = </span>`;
    html += `<div class="digit-box" style="background:linear-gradient(135deg,#A8E6CF,#D4F7E4); border-color:#6FD3B8; color:#295d4f;">${resultT}十${resultU}个</div>`;
  } else if(op === '-'){
    const result = a - b;
    const resultT = Math.floor(result/10), resultU = result%10;
    html += `<span style="font-size:18px; margin:0 8px;"> = </span>`;
    html += `<div class="digit-box" style="background:linear-gradient(135deg,#FF9BBE,#FFB8D0); border-color:#FF5C8A; color:#fff;">${resultT}十${resultU}个</div>`;
  }
  
  visualDemo.innerHTML = html;
  visualDemo.style.display = 'flex';
}

// 语音播报功能
function speakExplanation(){
  if(!lastLines.length){
    alert('请先进行讲解'); return;
  }
  const text = lastLines.join('\n');
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'zh-CN';
  utterance.rate = 0.9;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}

// 导出讲解功能
function exportExplanation(){
  if(!lastLines.length){
    alert('请先进行讲解'); return;
  }
  const text = lastLines.join('\n');
  const blob = new Blob([text], {type: 'text/plain;charset=utf-8'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = '讲解_' + Date.now() + '.txt';
  a.click();
  URL.revokeObjectURL(url);
}

// 随机生成练习题
function generatePracticeQuestions(type, count){
  const questions = [];
  for(let i=0; i<count; i++){
    let a, b;
    if(type === 'add'){
      a = Math.floor(Math.random()*81)+10;
      b = Math.floor(Math.random()*81)+10;
      if(a + b > 99){ b = 99 - a; }
      questions.push({expr: `${a}+${b}`, type: 'add'});
    } else if(type === 'sub'){
      a = Math.floor(Math.random()*81)+20;
      b = Math.floor(Math.random()*(a-9))+10;
      questions.push({expr: `${a}-${b}`, type: 'sub'});
    } else if(type === 'mix'){
      const opCount = Math.floor(Math.random()*2)+2;
      let expr = String(Math.floor(Math.random()*81)+10);
      for(let j=0; j<opCount; j++){
        const op = Math.random() < 0.5 ? '+' : '-';
        const num = Math.floor(Math.random()*81)+10;
        expr += op + num;
      }
      questions.push({expr: expr, type: 'mix'});
    }
  }
  return questions;
}

function displayPracticeQuestions(questions){
  const practiceOutput = document.getElementById('practiceOutput');
  practiceOutput.textContent = questions.map((q,i)=>`${i+1}. ${q.expr} = ?`).join('\n');
  document.getElementById('downloadBtn').style.display = 'inline-block';
  window.currentQuestions = questions;
}

function downloadPracticeQuestions(){
  try {
    if(!window.currentQuestions || !window.currentQuestions.length){
      alert('请先生成题目'); return;
    }
    
    // 方案 A：尝试用 XLSX 库生成 Excel
    if(typeof XLSX !== 'undefined'){
      try {
        const ws_data = [['题号', '算式', '答案']];
        window.currentQuestions.forEach((q, i) => {
          const expr = q.expr.replace(/\+/g, ' + ').replace(/\-/g, ' - ');
          const tokens = q.expr.replace(/\s+/g,'').match(/\d+|[+-]/g);
          let result = parseInt(tokens[0], 10);
          for(let j = 1; j < tokens.length; j += 2){
            const op = tokens[j];
            const num = parseInt(tokens[j+1], 10);
            result = op === '+' ? result + num : result - num;
          }
          ws_data.push([i + 1, expr, '']);
        });
        
        const ws = XLSX.utils.aoa_to_sheet(ws_data);
        ws['!cols'] = [8, 24, 8];
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, '练习题');
        XLSX.writeFile(wb, '小学数学练习题_' + Date.now() + '.xlsx');
        alert('✅ Excel 下载成功！');
        return;
      } catch(e) {
        console.warn('XLSX生成失败，尝试CSV方案:', e);
      }
    }
    
    // 方案 B：降级到 CSV 格式下载
    let csv = '\uFEFF题号,算式,答案\n'; // \uFEFF 是 UTF-8 BOM，确保 Excel 正确识别中文
    window.currentQuestions.forEach((q, i) => {
      const expr = q.expr.replace(/\+/g, ' + ').replace(/\-/g, ' - ');
      csv += `${i + 1},"${expr}",\n`;
    });
    
    const blob = new Blob([csv], {type: 'text/csv;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = '小学数学练习题_' + Date.now() + '.csv';
    a.click();
    URL.revokeObjectURL(url);
    alert('✅ 题目下载成功！(CSV 格式)');
  } catch(e) {
    console.error('下载失败:', e);
    alert('下载出错：' + e.message + '\n请尝试刷新页面重试');
  }
}

function explainAddition(a, b){
  const lines = [];
  lines.push(`${a} + ${b} = ?`);
  const aT = Math.floor(a/10), aU = a%10;
  const bT = Math.floor(b/10), bU = b%10;
  lines.push(`把十位和个位分开计算：`);
  lines.push(`个位：${aU} + ${bU} = ${aU + bU}`);
  const ones = aU + bU;
  const carry = Math.floor(ones / 10);
  if(carry){
    lines.push(`因为 ${ones} >= 10，所以向十位进位 ${carry}，个位写 ${ones % 10}`);
  } else {
    lines.push(`个位不需要进位，写 ${ones}`);
  }
  const tensSum = aT + bT + carry;
  lines.push(`十位：${aT} + ${bT} ${carry?('+ 进位 '+carry):''} = ${tensSum}`);
  lines.push(`结果：${tensSum}${ones % 10}`);
  lines.push(`即 ${a} + ${b} = ${tensSum*10 + (ones%10)}`);
  return lines;
}

function explainSubtraction(a, b){
  const lines = [];
  lines.push(`${a} - ${b} = ?`);
  const aT = Math.floor(a/10), aU = a%10;
  const bT = Math.floor(b/10), bU = b%10;
  lines.push(`把十位和个位分开计算：`);
  if(aU >= bU){
    lines.push(`个位：${aU} - ${bU} = ${aU - bU}（不需从十位借）`);
    lines.push(`十位：${aT} - ${bT} = ${aT - bT}`);
    lines.push(`结果：${aT - bT}${aU - bU} = ${ (aT - bT) * 10 + (aU - bU) }`);
  } else {
    lines.push(`个位：${aU} 不够减 ${bU}，从十位借 1（相当于借 10 个单位）`);
    const newAU = aU + 10;
    lines.push(`借后个位：${newAU} - ${bU} = ${newAU - bU}`);
    lines.push(`十位：(${aT} - 1) - ${bT} = ${aT - 1 - bT}`);
    lines.push(`结果：${aT - 1 - bT}${newAU - bU} = ${ (aT - 1 - bT) * 10 + (newAU - bU) }`);
  }
  return lines;
}

// 解析算式（仅支持 + 和 -，并从左到右计算）
function explainExpression(expr){
  const lines = [];
  lines.push(`算式：${expr}`);
  // 规范化并分词
  const tokens = expr.replace(/\s+/g,'').match(/\d+|[+-]/g);
  if(!tokens || tokens.length === 0){
    return ['无法解析算式'];
  }
  // 把首项和运算符、数值分解
  let cur = parseInt(tokens[0],10);
  lines.push(`第一步：取第一个数 ${cur}`);
  let i = 1;
  while(i < tokens.length){
    const op = tokens[i++];
    const num = parseInt(tokens[i++],10);
    lines.push(`执行：${cur} ${op} ${num}`);
    if(op === '+'){
      // 逐步显示个位/十位的加法说明（调用 explainAddition 但是只显示关键步骤）
      const sub = explainAddition(cur, num);
      lines.push('  详细：');
      lines.push(...sub.map(l=>'    '+l));
      cur = cur + num;
      lines.push(`  中间结果：${cur}`);
    } else if(op === '-'){
      const sub = explainSubtraction(cur, num);
      lines.push('  详细：');
      lines.push(...sub.map(l=>'    '+l));
      cur = cur - num;
      lines.push(`  中间结果：${cur}`);
    } else {
      lines.push(`遇到不支持的运算符：${op}`);
      return lines;
    }
  }
  lines.push(`最终结果：${cur}`);
  return lines;
}

// 事件绑定与 UI 协调
function bindUI(){
  document.querySelectorAll('.example').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const a = btn.dataset.a ? parseInt(btn.dataset.a,10) : null;
      const b = btn.dataset.b ? parseInt(btn.dataset.b,10) : null;
      const expr = btn.dataset.expr || null;
      if(expr){
        showLines(explainExpression(expr));
        visualDemo.style.display = 'none';
        return;
      }
      if(a !== null && b !== null){
        if(btn.classList.contains('sub')){
          showVisualDemo(a, b, '-');
          showLines(explainSubtraction(a,b));
        } else {
          showVisualDemo(a, b, '+');
          showLines(explainAddition(a,b));
        }
      }
    });
  });

  document.getElementById('runExpr').addEventListener('click', ()=>{
    const expr = document.getElementById('exprInput').value.trim();
    if(!expr){ showLines(['请输入算式']); return; }
    if(!/^[0-9+\-\s]+$/.test(expr)){
      showLines(['算式格式不正确，仅支持数字、空格、+、-']); return;
    }
    showLines(explainExpression(expr));
    visualDemo.style.display = 'none';
  });

  document.getElementById('speakBtn').addEventListener('click', speakExplanation);
  document.getElementById('exportBtn').addEventListener('click', exportExplanation);
  document.getElementById('generateBtn').addEventListener('click', ()=>{
    const type = document.getElementById('prType').value;
    const count = parseInt(document.getElementById('prCount').value, 10);
    if(count<1 || count>20){ alert('题目数量范围：1-20'); return; }
    const questions = generatePracticeQuestions(type, count);
    displayPracticeQuestions(questions);
  });
  document.getElementById('downloadBtn').addEventListener('click', downloadPracticeQuestions);
}

bindUI();

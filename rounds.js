(() => {
  const base = "https://immi.homeaffairs.gov.au/visas/working-in-australia/skillselect/rounds/";
  const urls = {
    current: base + "invitation-rounds", past: base + "previous-rounds",
    independent: "https://roundwatch.com.au/occupations/241411",
    estimates: "https://www.eoihub.com/en/occupations/241411",
    act: "https://www.act.gov.au/__data/assets/pdf_file/0020/3140480/2026-27-Invitation-Round-Rankings.pdf",
    wa: "https://migration.wa.gov.au/sites/default/files/2026-12/SNMP%20Invite%20Round%20-%20Last%20Invited%20By%20Occupation%20-%20Dec%202026.pdf",
    nsw190: "https://www.nsw.gov.au/visas-and-migration/skilled-visas/skilled-nominated-visa-subclass-190",
    nsw491: "https://www.nsw.gov.au/visas-and-migration/skilled-visas/skilled-work-regional-visa-subclass-491",
    nswList: "https://www.nsw.gov.au/visas-and-migration/skilled-visas/nsw-skills-lists",
    june26: "https://www.homeaffairs.gov.au/foi/files/2026/fa-260600473-document-released.PDF#page=267",
    juneGroup: "https://www.homeaffairs.gov.au/foi/files/2026/fa-260600473-document-released.PDF#page=20",
    nov25: "https://www.homeaffairs.gov.au/foi/files/2026/fa-251101010-document-released-part-1.PDF#page=44",
    nov24: "https://www.homeaffairs.gov.au/foi/files/2025/fa-241100383-document-released.PDF#page=13",
    foi: "https://www.homeaffairs.gov.au/foi/files/2018/fa181001584-document-released.PDF#page=2"
  };
  // Federal date, 189 and family 491 minimum, national volumes, occupational estimates.
  const rounds = [
    ["2026-10-15",80,null,20000,0,null,null],
    ["2026-06-04",75,null,10000,0,null,null],
    ["2025-11-13",75,85,10000,300,392,19],
    ["2025-08-21",85,80,6887,150,151,7],
    ["2024-11-07",70,null,15000,0,243,null],
    ["2024-09-05",75,null,7973,0,157,null],
    ["2024-06-13",85,null,5292,0,74,null],
    ["2023-12-18",65,70,8300,79,822,9],
    ["2023-05-25",65,70,7353,74,771,8],
    ["2022-12-08",65,70,35000,120,1437,5],
    ["2022-10-06",65,75,11714,818,845,81],
    ["2022-08-22",65,65,12200,466,869,46],
    ["2022-04-21",90,65,1000,500,98,52]
  ];
  const visaNames = {189:"189 独立技术",491:"491 亲属担保",190:"190 州担保",state:"491 州担保"};
  const link = (key, title) => '<a target="_blank" rel="noopener noreferrer" href="'+urls[key]+'">'+title+'</a>';
  const num = n => n.toLocaleString("en-AU");
  const select = (id,title,options) => '<label>'+title+' <select id="'+id+'">'+options.map(([value,label])=>'<option value="'+value+'">'+label+'</option>').join('')+'</select></label>';
  const years = [...new Set(rounds.map(row=>row[0].slice(0,4)))];
  const sources = () => '<p class="muted">数据来源 · '+link("current","内政部本轮结果")+'　'+link("past","内政部历轮档案")+'　'+link("independent","职业分数交叉核对")+'</p>';
  const table = (headers, rows) => '<div style="max-width:100%;overflow-x:auto"><table><thead><tr>'+headers.map(h=>'<th scope="col">'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(cell=>'<td>'+cell+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
  function renderState(root,visa) {
    root.innerHTML = '<div class="card"><h3>NSW 州提名</h3><p>本次核查未找到 NSW 按轮公布的 241411 邀请数量和最低分。NSW 综合考虑年龄、英语、学历、积分和相关工作经验，在职业组内筛选。州政府未预先公布轮次日期。</p><p>'+(visa==="190"?"职业组 2414 已列入 NSW 190 清单。":"州政府表示，491 区域职业清单将另行更新。现有页面未确认本职业当前的 Pathway 2 资格。")+'　'+link("nswList","NSW 职业清单")+'</p><p>'+link(visa==="190"?"nsw190":"nsw491",visa==="190"?"查看 NSW 190 规则":"查看 NSW 491 Pathway 2 规则")+'</p></div>'+
      '<div class="card"><h3>ACT · 职业组 2414</h3><p>Canberra Matrix 是首都领地自己的排名分数。下表列出中学教师职业组在各轮的最低排名分。职业组邀请人数未在这张表中列出。</p>'+
      table(["轮次","签证","堪培拉居民","海外申请人"],[["2026-11-30",visa==="190"?"190":"491",visa==="190"?"75":"本轮未考虑",visa==="190"?"80":"本轮未考虑"],["2026-11-12",visa==="190"?"190":"491",visa==="190"?"80":"本轮未考虑",visa==="190"?"85":"本轮未考虑"],["2026-10-12",visa==="190"?"190":"491",visa==="190"?"90":"本轮未考虑",visa==="190"?"90":"本轮未考虑"]])+'<p>'+link("act","ACT 官方轮次排名 PDF")+'</p></div>'+
      '<div class="card"><h3>WA · 2026-12-01</h3><p>西澳按提名通道披露最后获邀者的 EOI 分数。241411 普通通道 Schedule 2 为 <strong>80 分</strong>，高等教育毕业生通道为 <strong>90 分</strong>，两位均居住在西澳。原表未拆分 190 和 491，也未列职业人数。</p><p>'+link("wa","WA 官方轮次 PDF")+'</p></div>';
  }
  function history(root) {
    root.innerHTML = '<div class="card"><div class="controls">'+select("roundVisa","邀请路径",Object.entries(visaNames).sort((a,b)=>["189","491","190","state"].indexOf(a[0])-["189","491","190","state"].indexOf(b[0])))+' <span id="roundYearWrap">'+select("roundYear","年份",[["all","全部年份"],...years.map(y=>[y,y])])+'</span></div></div><div id="roundContent" aria-live="polite"></div>';
    const field=id=>root.querySelector("#"+id);
    const update=()=>{
      const visa=field("roundVisa").value;
      const state=visa==="190"||visa==="state";
      field("roundYearWrap").hidden=state;
      const content=field("roundContent");
      if(state){renderState(content,visa);return;}
      const family=visa==="491";
      const filtered=rounds.filter(row=>field("roundYear").value==="all"||row[0].startsWith(field("roundYear").value));
      const rows=filtered.map(row=>{
        const score=row[family?2:1], total=row[family?4:3], est=row[family?6:5];
        const roundSource = link(row[0] === rounds[0][0] ? "current" : "past", "轮次原表");
        let count = total === 0 ? "0（该签证本轮共 0 份）" : "轮次原表未列职业份数";
        let evidence = roundSource;
        if (!family && row[0] === "2026-06-04") {
          count = "<strong>594 份</strong>";
          evidence += " · " + link("june26","FOI 第 267 页");
        } else if (row[0] === "2025-11-13") {
          count = "见跨路径职业组汇总";
          evidence += " · " + link("nov25","职业组汇总");
        } else if (!family && row[0] === "2024-11-07") {
          evidence += " · " + link("nov24","轮前预测表");
        }
        return [row[0],score===null?"未发邀请":'<strong>'+score+' 分</strong>',count,num(total),est===null?"—":"约 "+num(est),evidence];
      });
      content.innerHTML='<div class="card"><h3>'+visaNames[visa]+' · 联邦邀请轮次</h3><p>职业最低分取该轮 241411 的最低获邀积分。2022–23 年部分轮次区分境内外，此处取两者较低值。全职业 EOI 总量涵盖该签证所有职业。</p>'+
        table(["日期","中学教师最低分","中学教师获邀 EOI（官方）","全职业获邀 EOI（官方）","中学教师获邀 EOI（第三方估算）","核查依据"],rows)+
        '<p class="muted">逐行核对日期：2026-12-12。轮次公报按签证列出全国邀请总数，按职业列出分数。仅有这两项时无法推得该职业的邀请份数。「约」列引用 '+link("estimates","EOI Hub 的估算")+'，不能用来推算个人获邀概率。破折号表示没有估值。'+(family?'本表仅含联邦 491 亲属担保。':'2026-10-15 当轮，80 分的 241411 同分截点为 2026-09-04。')+'</p>'+sources()+
        '<div><h3>职业份数核查记录</h3><p>2026-06-04：内政部 FOI 的 189 PTS 明细直接列出 241411 的 594 份，与同期 2414 职业组汇总相符。'+link("june26","职业明细")+' · '+link("juneGroup","职业组汇总")+'</p><p>2025-11-13：官方 FOI 汇总页列有职业组 2414 的 546 份，汇总页未区分签证。该数单独展示，不计入任一签证的独立合计。'+link("nov25","汇总原表第 44 页")+'</p><p>2024-11-07：FOI 第 13 页的 296 位于 Forecasting 栏，属于轮前预测，实际职业份数仍缺少可核实的结果。'+link("nov24","查阅预测栏")+'</p></div><details><summary>较早的职业人数披露</summary><p>2018-10-11 的 SkillSelect 轮次中，中学教师有 63 名主申请人获邀，最低 70 分。该披露按职业汇总，未分签证，因此单独列示。'+link("foi","内政部 FOI 原表")+'</p></details></div>';
    };
    field("roundVisa").onchange=update;field("roundYear").onchange=update;update();
  }
  function forecast(root) {
    root.innerHTML='<div class="card"><div class="controls">'+select("forecastVisa","预测路径",[["189",visaNames[189]],["491",visaNames[491]],["190",visaNames[190]],["state",visaNames.state]])+' <span id="windowWrap">'+select("forecastWindow","样本窗口",[["3","最近 3 个有邀请的轮次"],["5","最近 5 个有邀请的轮次"],["8","最近 8 个有邀请的轮次"]])+'</span> <span id="scoreWrap">'+select("forecastPoints","我的该签证积分",Array.from({length:19},(_,i)=>[String(65+i*5),String(65+i*5)+" 分"]))+'</span></div></div><div id="forecastResult" aria-live="polite"></div>';
    const field=id=>root.querySelector("#"+id);
    field("forecastPoints").value="75";
    const update=()=>{
      const visa=field("forecastVisa").value;
      const state=visa==="state"||visa==="190";
      field("windowWrap").hidden=state;field("scoreWrap").hidden=state;
      const out=field("forecastResult");
      if(state){out.innerHTML='<div class="card"><h3>暂无法给出州担保分数预测</h3><p>各州分别筛选，公布的记录和评分体系也不同。NSW 未提供当前职业的完整逐轮分数序列，现有数据不足以估计下一轮分数或人数。</p></div>';const div=document.createElement("div");out.append(div);renderState(div,visa);return;}
      const scoreIndex=visa==="189"?1:2;
      const sample=rounds.filter(row=>row[scoreIndex]!==null).slice(0,Number(field("forecastWindow").value));
      const scores=sample.map(row=>row[scoreIndex]).sort((a,b)=>a-b);
      const mid=Math.floor(scores.length/2);
      const median=scores.length%2?scores[mid]:(scores[mid-1]+scores[mid])/2;
      const myScore=Number(field("forecastPoints").value);
      const meets=scores.filter(score=>score<=myScore).length;
      out.innerHTML='<div class="card"><h3>'+visaNames[visa]+' · 下一轮最低分情景</h3><p><strong style="font-size:2rem">'+median+' 分</strong>　历史中位数</p><p>假设下一轮继续邀请中学教师，且筛选强度接近所选 '+scores.length+' 轮，基准取这几轮职业最低分的中位数。历史最低至最高为 <strong>'+scores[0]+'–'+scores.at(-1)+' 分</strong>。</p><p>你的 '+myScore+' 分达到其中 <strong>'+meets+' / '+scores.length+'</strong> 轮的分数线。达到同分线时仍取决于 EOI 生效时间。</p><p class="muted">样本仅含有该职业邀请的轮次。中位数可能介于两档积分之间。配额、职业优先级和等候队列都会改变下轮结果；这个范围没有统计置信度。下轮日期、职业人数及个人获邀概率均无法由该样本可靠推算。</p></div>'+
        '<div class="card"><h3>本次预测采用的轮次</h3>'+table(["日期","职业最低分","我的积分对比"],sample.map(row=>[row[0],row[scoreIndex]+" 分",myScore>row[scoreIndex]?"高于":myScore===row[scoreIndex]?"同分":"低于"]))+sources()+'</div>';
    };
    for(const id of ["forecastVisa","forecastWindow","forecastPoints"])field(id).onchange=update;
    update();
  }
  window.latestRound={date:rounds[0][0],score:rounds[0][1],visa:"189"};
  window.renderRounds=(root,showForecast=false)=>showForecast?forecast(root):history(root);
})();

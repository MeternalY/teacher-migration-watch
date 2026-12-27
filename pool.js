(() => {
  const sources = {
    government: "https://api.dynamic.reports.employment.gov.au/anonap/extensions/hSKLS02_SkillSelect_EOI_Data/hSKLS02_SkillSelect_EOI_Data.html",
    national: "https://visaradar-au.github.io/visaradar/occupations/241411/",
    points: "https://visalyst.com.au/occupations/241411",
    dates: "https://scorebridge.com.au/skillselect-update"
  };
  // Counts are the national Submitted stock. null preserves the publisher's <20 mask.
  const pools = [
    { id:"189", label:"189 独立技术", total:2833, first:40, bins:[null,null,36,107,221,705,759,741,205,34,null] },
    { id:"190", label:"190 州担保", total:6097, first:45, bins:[null,null,75,224,559,1596,1464,1357,582,170,44,null] },
    { id:"491", label:"491 州担保", total:4807, first:45, bins:[null,null,null,null,157,348,475,1363,1149,918,293,60,null,null] },
    { id:"491F", label:"491 亲属担保", total:89, first:60, bins:[null,null,null,null,28,20,null,null,null] }
  ];
  const fmt = n => n.toLocaleString("en-AU");
  const option = (value,text) => '<option value="'+value+'">'+text+'</option>';
  const link = (url,name) => '<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+name+'</a>';
  window.renderPool = (root) => {
    root.innerHTML = `
      <style>
        .eoiPanel .eoiTop{display:flex;align-items:end;gap:1rem;flex-wrap:wrap;margin-bottom:1rem}
        .eoiPanel .eoiTop label{display:grid;gap:.4rem;font-size:.9rem;font-weight:600}
        .eoiPanel .eoiTop select{min-width:9rem}
        .eoiPanel .poolReadout{display:flex;align-items:baseline;gap:1.4rem;flex-wrap:wrap;margin:.7rem 0 1rem}
        .eoiPanel .poolReadout strong{font-variant-numeric:tabular-nums;font-size:1.8rem;line-height:1.4}
        .eoiPanel .poolReadout span{font-size:.9rem}
        .eoiPanel table{width:100%;font-variant-numeric:tabular-nums}
        .eoiPanel td:first-child{font-weight:650}
        .eoiPanel td:nth-child(2),.eoiPanel th:nth-child(2){text-align:right}
        .eoiPanel .chartCell{width:45%;padding-left:1rem}
        .eoiPanel .track{display:block;height:.56rem;background:#e3eae6;border-radius:3px;overflow:hidden}
        .eoiPanel .fill{display:block;height:100%;background:#267866;border-radius:3px}
        .eoiPanel .sources{display:flex;gap:.6rem 1.2rem;flex-wrap:wrap}
      </style>
      <div class="card eoiPanel">
        <h2>EOI 分数分布</h2>
        <p>查询全国中学教师（241411）在不同分数档已提交、仍在等待邀请的 EOI 记录。</p>
        <div class="eoiTop controls"><label>签证通道<select data-pool-visa>${pools.map(v=>option(v.id,v.label)).join("")}</select></label>
          <label>最低显示分数<select data-pool-score>${option(0,"全部分数") + Array.from({length:15},(_,i)=>option(40+i*5,(40+i*5)+" 分及以上")).join("")}</select></label>
        </div>
        <div class="poolReadout" aria-live="polite"></div>
        <table><thead><tr><th scope="col">分数</th><th scope="col">EOI 记录数</th><th scope="col" class="chartCell">数量分布</th></tr></thead><tbody></tbody></table>
        <p class="muted">少于 20 份的分数档沿用官方隐私标记。柱长按本通道最高的已知记录数缩放。每人可有多份 EOI，各通道可能重复。</p>
      </div>
      <div class="card eoiPanel">
        <h3>数据时间与来源</h3><p>官方报表月份为 2026 年 11 月，实际记录截至 11 月 24 日，12 月 2 日发布。原仪表板以此为最后一期。这里展示已保存的快照，无法从中查出今天的新增 EOI、独立申请人数或本轮获邀数。</p>
        <p>核查于 2026 年 12 月 12 日。VisaRadar 按签证通道统计不同 EOI，同一份 EOI 选择多个州也只计一次。MigrateLens 的 189、190 和 491 州提名总数及分数档与本页一致。491 亲属担保单列。</p>
        <details><summary>为什么其他网站列出 7,347 和 5,865？</summary><p>AusVisaClock 的同月转录列出 190 为 7,347 份、491 为 5,865 份。本页采用有去重说明且与分数档吻合的 6,097 份和 4,807 份。若按州累加，同一份 EOI 可能重复出现。该来源未提供足够细节来重算差额；本次打开官方动态报表时，数据连接未成功。下列链接保留了两组统计及其出处。</p></details><div class="sources">${link(sources.government,"SkillSelect 官方报表")} ${link(sources.national,"VisaRadar 汇总与亲属担保分布")} ${link(sources.points,"Visalyst 分数档转录")} ${link("https://migratelens.com/occupations/secondary-school-teacher-241411/","MigrateLens 分档交叉核对")} ${link("https://ausvisaclock.com/occupation/secondary-school-teacher-241411/","AusVisaClock 另一组总数")} ${link(sources.dates,"最后一期的日期说明")}</div>
        <p class="muted">数据出自澳大利亚政府 Department of Home Affairs，经 DEWR 仪表板发布，由 VisaRadar、Visalyst 整理。本页将快照译为中文并重新制图。© Commonwealth of Australia · ${link("https://creativecommons.org/licenses/by/4.0/","CC BY 4.0")}</p>
      </div>`;
    const visa = root.querySelector("[data-pool-visa]");
    const score = root.querySelector("[data-pool-score]");
    const draw = () => {
      const pool = pools.find(p=>p.id === visa.value);
      const min = Number(score.value);
      const rows = pool.bins.map((count,i)=>({score:pool.first+i*5,count})).filter(r=>r.score>=min).reverse();
      const known = rows.reduce((sum,r)=>sum+(r.count ?? 0),0);
      const masked = rows.filter(r=>r.count===null).length;
      const peak = Math.max(...pool.bins);
      const filtered = min <= pool.first ? fmt(pool.total) : masked && !known ? "小数档未披露" : (masked ? "≥ " : "") + fmt(known);
      root.querySelector(".poolReadout").innerHTML = '<span>通道总量 <strong>'+fmt(pool.total)+'</strong> 份</span><span>所选分数范围 <strong>'+filtered+'</strong>'+(filtered.startsWith("小")?"":" 份")+'</span>';
      root.querySelector("tbody").innerHTML = rows.length ? rows.map(r=>'<tr><td>'+r.score+'</td><td>'+(r.count===null?'&lt;20':fmt(r.count))+'</td><td class="chartCell">'+(r.count===null?'<small class="muted">隐私保护</small>':'<span aria-hidden="true" class="track"><i class="fill" style="width:'+100*r.count/peak+'%"></i></span>')+'</td></tr>').join("") : '<tr><td colspan="3">此分数范围没有已公布的分数档。</td></tr>';
    };
    visa.addEventListener("change",draw);
    score.addEventListener("change",draw);
    draw();
  };
})();

(() => {
  const current = window.currentEOI;
  const future = window.futureEOI;
  const example = {age:'27',english:'proficient',work:'none',education:'bachelor',priority:'none',study:'yes',regional:'yes',community:'none',partner:'single',nom190:'pending',nom491:'pending',overseas:'0',australia:'0',specialist:'0',year:'0',oldPartner:'0'};
  const ageBands = [[18,20,'18-20'],[21,29,'21-29'],[30,33,'30-33'],[34,36,'34-36'],[37,39,'37-39'],[40,41,'40-41'],[42,43,'42-43'],[44,44,'44']];
  const key = 'teacher241411.policyComparison.2027';
  const currentOnly = ['overseas','australia','year','specialist','oldPartner'];
  const fields = future.fields.map(field => field.key === 'age' ? {...field,options:[['未满 18 岁','17'],...Array.from({length:27},(_,i)=>[i+18+' 岁',String(i+18)]),['45 岁及以上','45']]} : field);
  for(const name of currentOnly){
    const [,label,help,options] = current.fields.find(([id])=>id===(name==='oldPartner'?'partner':name));
    fields.push({key:name,label:name==='oldPartner'?'现行制度下同申伴侣的条件':label,help,options:options.slice(0,name==='oldPartner'?3:undefined).map((v,i)=>[v.label+'（'+v.points+' 分）',String(i)])});
  }
  function calculate(s){
    const age=Number(s.age);
    const oldAge=age<18?0:age<25?1:age<33?2:age<40?3:age<45?4:5;
    const newAge=ageBands.find(([min,max])=>age>=min&&age<=max)?.[2] || (age>=45?'45+':'none');
    const samePartner=s.partner==='single'||s.partner==='australian';
    const old=current.score({
      age:oldAge,english:['none','competent','proficient','superior'].indexOf(s.english),
      degree:['none','diploma','suitable','bachelor','doctorate'].indexOf(s.education),
      partner:samePartner?(s.partner==='single'?3:4):Number(s.oldPartner),
      study:Number(s.study==='yes'),regional:Number(s.regional==='yes'),language:Number(s.community==='yes'),
      n190:Number(s.nom190!=='none'),n491:Number(s.nom491!=='none'),
      year:Number(s.year),specialist:Number(s.specialist),australia:Number(s.australia),overseas:Number(s.overseas)
    });
    return {old,newer:future.score({...s,age:newAge}),samePartner};
  }
  const display=([low,high])=>low===high?String(low):low+'–'+high;
  window.renderComparison = root => {
    let draft={...example};
    try {
      const saved=JSON.parse(localStorage.getItem(key)||'{}');
      for(const f of fields) if(f.options.some(([,val])=>val===saved?.[f.key])) draft[f.key]=saved[f.key];
    }catch{}
    const editor = f => '<div class="cmp-field"><label for="cmp-'+f.key+'">'+f.label+'</label><select id="cmp-'+f.key+'" data-field="'+f.key+'">'+f.options.map(([label,val])=>'<option value="'+val+'">'+label+'</option>').join('')+'</select><details><summary>计分条件</summary><div>'+f.help+'</div></details></div>';
    root.classList.add('calculator-content');
    root.innerHTML='<p class="card"><b>历史参照</b>　241411 的 189 最低获邀分在 2026 年 6 月为 75 分、10 月为 80 分。新制尚无实际邀请轮次。下方按个人条件重算，无法从某轮旧分线推导出新分线。 <a href="#rounds">历轮原始数据</a></p>'+
      '<section class="cmp-score" aria-label="新旧制度实时总分"><div class="cmp-row" aria-hidden="true"><span>签证路径</span><b>189</b><b>190</b><b>491</b></div><div id="cmp-results" aria-live="polite"></div></section>'+
      '<section class="card"><h2>同一组条件，两套分数</h2><p>初次打开载入 27 岁、本科、Proficient English、无配偶或事实伴侣、无相关工作、符合澳洲及地区学习要求的示例。190／491 假设获提名，NSW 分组待定。修改只保存到本页。</p><div class="controls"><button id="sample75">载入旧制 189＝75 示例</button><button id="sample80">载入旧制 189＝80 示例（加社区语言）</button></div><div class="cmp-fields">'+fields.filter(f=>!currentOnly.includes(f.key)).map(editor).join('')+'</div><h3>现行制度另需填写</h3><p>工作经验在旧制按境内外年数计算，新制按技能等级和月份计算。模拟工作经历时请核对两处选项。</p><div class="cmp-fields">'+fields.filter(f=>currentOnly.includes(f.key)).map(editor).join('')+'</div></section>'+
      '<section class="card"><h2>分数由哪些项目组成？</h2><div class="cmp-scroll" id="cmp-items"></div><p class="minor">州提名分组待定时，新制总分显示假设已获提名后的范围，每档相差 5 分。达到个人模拟分数仍须满足相应签证资格并获邀。</p></section>'+policyNotes;
    function update(){
      if(draft.study!=='yes')draft.regional='none';
      const {old,newer,samePartner}=calculate(draft);
      for(const f of fields){
        const control=root.querySelector('#cmp-'+f.key);
        control.value=draft[f.key];
        control.disabled=(f.key==='regional' && draft.study!=='yes')||(f.key==='oldPartner'&&samePartner);
      }
      const row=(label,vals)=>'<div class="cmp-row"><span>'+label+'</span>'+vals.map(v=>'<b>'+v+'</b>').join('')+'</div>';
      root.querySelector('#cmp-results').innerHTML=row('现行积分',old.scores)+row('2027 新制',newer.ranges.map(display));
      const pt=old.points;
      const oldShared=[pt.age,pt.english,Math.min(old.work,20),pt.degree,pt.study,pt.regional,pt.language,pt.partner];
      const items=newer.breakdown.map(([name,...vals],i)=>{
        const existing=i===8?[0,pt.n190,pt.n491]:Array(3).fill(oldShared[i]);
        if(i===8){name='提名或担保';if(draft.nom190==='pending')vals[1]='5–25';if(draft.nom491==='pending')vals[2]='5–25'}
        return [name,existing.join(' / '),vals.join(' / ')];
      });
      items.push(['专业研究学历、职业年',String(pt.specialist+pt.year)+'（各路径）','0（各路径）']);
      root.querySelector('#cmp-items').innerHTML='<table><thead><tr><th>计分项目</th><th>现行 · 189 / 190 / 491</th><th>新制 · 189 / 190 / 491</th></tr></thead><tbody>'+items.map(r=>'<tr>'+r.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</tbody></table>';
      try{localStorage.setItem(key,JSON.stringify(draft))}catch{}
    }
    root.onchange=e=>{const id=e.target.dataset.field;if(id){draft[id]=e.target.value;update()}};
    root.querySelector('#sample75').onclick=()=>{draft={...example};update()};
    root.querySelector('#sample80').onclick=()=>{draft={...example,community:'yes'};update()};
    update();
  };
  const policyNotes="<section class=\"card\" aria-label=\"政策时间表\">\n  <h2>什么时候用哪套规则？</h2>\n  <p><strong>2026 年 12 月 15 日</strong>　新规 F2026L01742 已注册。其中的新版计分表将于 2027 年 7 月 1 日施行。</p>\n  <p><strong>2027 年 4 月 2 日起</strong>　可在 SkillSelect 新建 EOI，或给已提交、尚未获邀的 EOI 补充新制所需信息。</p>\n  <p><strong>2027 年 6 月 30 日前（含当日）</strong>　持旧制邀请者如要按旧制评估，须同时满足获邀后 60 天内递交和最迟 6 月 30 日递交这两项要求。</p>\n  <p><strong>2027 年 7 月 1 日起</strong>　当天及以后递交的 189、190、491 签证申请适用新表。仅提前提交 EOI 无法锁定旧制。</p>\n  <p class=\"minor\"><a href=\"https://immi.homeaffairs.gov.au/news-media/archive/article?itemId=1470\" target=\"_blank\" rel=\"noopener\">内政部过渡安排</a> · <a href=\"https://www.legislation.gov.au/F2026L01742/asmade/2026-12-15/text/original/epub/OEBPS/document_1/document_1.html\" target=\"_blank\" rel=\"noopener\">法规全文 · Schedule 13 第 17401(3) 款</a></p>\n</section>\n<section class=\"card\">\n  <h2>75–80 分在新制下意味着什么？</h2>\n  <p>75 和 80 是两个旧制 189 轮次中，241411 中学教师实际获邀的最低分。相同旧分可能来自不同的年龄、英语或工作组合。用新表能重算个人分数；要判断新的竞争线，还需要新制轮次实际邀请结果。</p>\n  <div style=\"overflow-x:auto\"><table><thead><tr><th>比较项目</th><th>现行制度</th><th>2027 年新制</th></tr></thead><tbody>\n  <tr><th scope=\"row\">法定入池及通过分</th><td>65 分</td><td>现有文书为 65 分。本次修法未另定数值，申请时须核对当时有效文书。</td></tr>\n  <tr><th scope=\"row\">189 中学教师最低获邀分</th><td>2026 年 6 月 4 日为 75 分；10 月 15 日为 80 分，同分截点为 9 月 4 日。</td><td>首轮实际最低分待公布，暂无法把这两轮换算成新制分数线。</td></tr>\n  <tr><th scope=\"row\">NSW 190／491</th><td>州政府按自身条件筛选。189 轮次不能用作 NSW 邀请线。</td><td>提名分按州或领地分为 5／10／15／20／25 分；491 亲属担保看担保人所在州或领地。截至核查日，尚未查到 NSW 组别的正式文书。</td></tr>\n  <tr><th scope=\"row\">241411 优先技能资格</th><td>现行表无此项目。</td><td>新表学历或优先技能一栏最高 50 分。政府目前点名住房建筑技工，尚无已核实文书确认中学教师符合该项。</td></tr>\n  </tbody></table></div>\n  <p class=\"minor\">资料核查于 2026 年 12 月 25 日。<a href=\"https://www.legislation.gov.au/F2019L01400/latest/text\" target=\"_blank\" rel=\"noopener\">现行分数门槛文书</a> · <a href=\"https://immi.homeaffairs.gov.au/visas/working-in-australia/skillselect/rounds/previous-rounds\" target=\"_blank\" rel=\"noopener\">内政部历轮结果</a> · <a href=\"https://immi.homeaffairs.gov.au/visas/working-in-australia/skillselect/rounds/invitation-rounds\" target=\"_blank\" rel=\"noopener\">内政部本轮结果</a> · <a href=\"https://minister.homeaffairs.gov.au/TonyBurke/Pages/new-skilled-migration-points-test-to-strengthen-australias-future-workforce.aspx\" target=\"_blank\" rel=\"noopener\">部长公告</a></p>\n</section>\n";
})();

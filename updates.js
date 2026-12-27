(()=>{
  // Public update ledger. Add only verified events; retain historical records.
  const records=[
    {id:"points-reform-2026-12-15",date:"2026-12-15",effective:"2027-07-01",checked:"2026-12-25",category:"EOI 计分",status:"已公布／待生效",title:"新版技术移民积分规则注册",summary:"原站 V3 记录：F2026L01742 中新版计分表于 2027 年 7 月 1 日施行；2027 年 4 月 2 日起可补充新制所需 EOI 信息。新制度实际获邀分数线尚待公布。",sources:[{name:"Federal Register of Legislation",url:"https://www.legislation.gov.au/F2026L01742/asmade/text"},{name:"Home Affairs 过渡安排",url:"https://immi.homeaffairs.gov.au/news-media/archive/article?itemId=1470"}],route:"#compare"},
    {id:"189-round-2026-10-15",date:"2026-10-15",effective:"不适用",checked:"2026-12-12",category:"189 联邦邀请",status:"历史记录",title:"241411 中学教师 189 邀请轮次",summary:"原站记录：2026 年 10 月 15 日该职业最低获邀分为 80；2026 年 6 月 4 日为 75。不能据此推断 NSW 州提名分数线或新制获邀分数。",sources:[{name:"Home Affairs 历轮结果",url:"https://immi.homeaffairs.gov.au/visas/working-in-australia/skillselect/rounds/previous-rounds"},{name:"Home Affairs 本轮结果",url:"https://immi.homeaffairs.gov.au/visas/working-in-australia/skillselect/rounds/invitation-rounds"}],route:"#rounds"},
    {id:"eoi-snapshot-2026-11-24",date:"2026-11-24",effective:"不适用",checked:"2026-12-12",category:"EOI 数据",status:"历史记录",title:"11 月全国 Submitted EOI 快照",summary:"原站快照：数据截至 11 月 24 日，12 月 2 日发布。189 为 2,833 份；190 州提名为 6,097 份；491 州提名为 4,807 份；491 亲属担保为 89 份。数值为第三方转录，口径及限制见分布页。",sources:[{name:"政府 EOI 数据仪表板",url:"https://api.dynamic.reports.employment.gov.au/anonap/extensions/hSKLS02_SkillSelect_EOI_Data/hSKLS02_SkillSelect_EOI_Data.html"},{name:"VisaRadar 转录（非官方）",url:"https://visaradar-au.github.io/visaradar/occupations/241411/"}],route:"#pool"}
  ];
  const categories=["全部","189 联邦邀请","190 州提名","491 州提名","职业清单","EOI 数据","EOI 计分","资格条件","其他"];
  const statuses=["全部","已生效","已公布／待生效","仅提议","历史记录","预测"];
  const escape=s=>String(s??"").replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  window.renderUpdates=root=>{
    root.innerHTML='<section class="card"><p class="minor">迁移时保留原站记录；原文核查日期见各条。日期不明时标明未公布，预测不等同官方规则。</p><div style="display:flex;flex-wrap:wrap;gap:12px"><label>主题 <select id="update-category"></select></label><label>状态 <select id="update-status"></select></label><label>搜索 <input id="update-search" type="search" placeholder="关键词"></label></div><p id="update-count" class="minor" aria-live="polite"></p></section><div id="update-list" style="display:grid;gap:12px;margin-top:16px"></div>';
    const cat=root.querySelector('#update-category'),status=root.querySelector('#update-status'),query=root.querySelector('#update-search'),list=root.querySelector('#update-list');
    for(const [select,options] of [[cat,categories],[status,statuses]])for(const v of options){const option=document.createElement('option');option.value=option.textContent=v;select.append(option);}
    const render=()=>{
      const q=query.value.trim().toLowerCase();
      const filtered=records.filter(r=>(cat.value==="全部"||r.category===cat.value)&&(status.value==="全部"||r.status===status.value)&&(!q||JSON.stringify(r).toLowerCase().includes(q))).sort((a,b)=>b.date.localeCompare(a.date));
      root.querySelector('#update-count').textContent=filtered.length+' 条资讯';
      list.innerHTML=filtered.map(r=>'<article class="card"><div class="panelhead"><span class="pill">'+escape(r.category)+'</span><span class="pill">'+escape(r.status)+'</span></div><h2>'+escape(r.title)+'</h2><p class="minor">日期：'+escape(r.date)+' · 生效：'+escape(r.effective)+' · 核查：'+escape(r.checked)+'</p><p>'+escape(r.summary)+'</p>'+ (r.impact?'<p><b>影响：</b>'+escape(r.impact)+'</p>':'')+'<p>'+r.sources.filter(s=>s.url.startsWith('https://')).map(s=>'<a target="_blank" rel="noopener noreferrer" href="'+escape(s.url)+'">'+escape(s.name)+'</a>').join(' · ')+(r.route?' · <a href="'+escape(r.route)+'">查看相关页面</a>':'')+'</p></article>').join('')||'<p class="card">没有符合条件的资讯。</p>';
    };cat.onchange=status.onchange=query.oninput=render;render();
  };
})();

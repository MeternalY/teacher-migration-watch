(() => {
  const immi = 'https://immi.homeaffairs.gov.au';
  const visas = immi + '/visas/getting-a-visa/visa-listing/';
  const english = immi + '/help-support/meeting-our-requirements/english-language/';
  const link = (url, label) => '<a href="' + url + '" target="_blank" rel="noopener noreferrer">' + label + '</a>';
  const choices = (...pairs) => pairs.map(([label, points]) => ({label, points}));
  const yesNo = n => choices(['不申报',0],['符合全部条件',n]);
  const workRule = '按获邀前十年内的合资格时间计算。工作须有报酬，每周至少 20 小时，从事提名职业或紧密相关职业。把境内外期间分开填写，合计最多 20 分。无薪教学实习无法满足报酬条件。紧密相关包括同一 ANZSCO 单元组、符合职业晋升路径，或由评估机构在职业评估中认可的相关职业。';
  const englishLevels = ['competent','proficient','superior'].map(level =>
    link(english + level + '-english', level[0].toUpperCase() + level.slice(1) + ' 完整考试表')
  ).join(' · ');
  const englishRule = '以考试当天适用的分项线核对听、读、写、说，每项都达到才能选该等级。IELTS Academic 或 General Training：四项各 6 为 Competent（0 分），各 7 为 Proficient（10 分），各 8 为 Superior（20 分）。'
    + '<br><strong>PTE Academic · 听／读／写／说</strong><br>2025 年 8 月 7 日起：Competent 47／48／51／54；Proficient 58／59／69／76；Superior 69／70／85／88。'
    + '<br>2025 年 8 月 6 日或更早：Competent 四项各 50；Proficient 各 65；Superior 各 79。旧成绩仍须满足所申请签证的有效期。'
    + '<br>加拿大、新西兰、爱尔兰共和国、英国或美国公民持该国有效护照可证明 Competent。申报更高等级需相应考试成绩。其他认可考试、分项要求及日期限制见下列原表。 ' + englishLevels;
  const pointsPage = subclass => visas + ({189:'skilled-independent-189',190:'skilled-nominated-190',491:'skilled-work-regional-provisional-491'})[subclass] + '/points-table';
  const pointsSource = (subclass, heading) => '　' + link(pointsPage(subclass), 'Home Affairs · ' + heading);
  const groups = [
    ['个人条件',[
      ['age','获邀时年龄','选择获邀当天的周岁。EOI 提交后、获邀前满 45 岁即超过年龄上限；获邀后才满 45 岁仍可申请。'+pointsSource(189,'Age'),choices(['未满 18 岁',0],['18–24 岁',25],['25–32 岁',30],['33–39 岁',25],['40–44 岁',15],['45 岁及以上',0])],
      ['english','英语水平',englishRule,choices(['尚未达到 Competent',0],['Competent English',0],['Proficient English',10],['Superior English',20])],
      ['assessment','241411 职业评估','请按 AITSL 的 Secondary School Teacher 职评结果及有效期填写。职评用于核对申请条件，本项分值为零。请核对签发日期：内政部要求职评在获邀前三年内取得，评估注明更短有效期时须在该有效期内。 '+link(immi+'/visas/working-in-australia/skills-assessment','职评要求'),choices(['尚待取得或确认',0],['已有合适的有效职评',0])],
      ['partner','伴侣情况','按真实婚姻及事实伴侣关系选一档。配偶或事实伴侣计 5 分，须同申此签证、非澳洲公民或永久居民且具备 Competent English。技术伴侣计 10 分还须在获邀时未满 45 岁、职业在与你相同的清单上，并持适用于该职业的合适职评（485 专用评估除外）。单身或澳籍／永居伴侣项在审理中关系变化时可能重新评估。'+pointsSource(189,'Partner skills'),choices(['其他情况或不申报',0],['同申伴侣符合英语条件',5],['同申伴侣符合技术伴侣全部条件',10],['单身且无事实伴侣',10],['伴侣为澳洲公民或永久居民',10])]
    ]],
    ['技术工作经历',[
      ['overseas','澳洲境外工作',workRule+pointsSource(189,'Overseas skilled employment'),choices(['不足 3 年',0],['满 3 年、不足 5 年',5],['满 5 年、不足 8 年',10],['满 8 年',15])],
      ['australia','澳洲境内工作',workRule+' 境内还须持实体签证、过桥签 A 或 B，并遵守签证条件。境内外合计最高 20 分。'+pointsSource(189,'Australian skilled employment'),choices(['不足 1 年',0],['满 1 年、不足 3 年',5],['满 3 年、不足 5 年',10],['满 5 年、不足 8 年',15],['满 8 年',20])]
    ]],
    ['学历与澳洲学习',[
      ['degree','最高受认可学历','仅计已取得的最高一项。海外本科、硕士或博士须达到认可标准。澳洲文凭或职业资格、以及由提名职业评估机构认可为适合该职业的其他资历，可按相应档计分。海外学历的对应层级需在获邀时获认可。若职评机构没有评述海外本科或更高学历，可向 VETASSESS 索取 AQF 对照意见。博士档要求完成相应层级的博士学位，仅凭临床职业的 Doctor 称谓不能申报。'+pointsSource(189,'Educational qualifications'),choices(['无可申报学历',0],['澳洲文凭或职业资格',10],['评估机构认可的其他资历',10],['本科或硕士',15],['博士',20])],
      ['study','澳洲学习','完成一个或多个符合条件的学位、文凭或职业资格。课程须在 CRICOS 注册、用英语授课，持准许学习的签证，在澳洲完成至少 16 个日历月，合资格注册学习量累计至少 92 周。92 周按 CRICOS 登记的标准时长计算，重修或课程重叠的时间不能重复计算。学分抵免须能追溯至合资格学习。语言强化或大学入学准备课程不能计入。可用完成信、成绩单与课程注册资料核对。 '+link(visas+'skilled-nominated-190/australian-study-requirement','澳洲学习要求')+pointsSource(189,'Australian study requirement'),yesNo(5)],
      ['regional','偏远地区学习','先确认澳洲学习要求。用于申报的合资格学历须在指定地区校区就读，期间也住在指定地区，且不含远程教育。请分别核对学习期间的校区与居住地址邮编。核查 Wollongong 本科时，可对照完成信、学校出具的校区及授课方式记录，并以租约或账单证明住址。 '+link(immi+'/visas/working-in-australia/skill-occupation-list/regional-postcodes','指定地区邮编')+pointsSource(189,'Study in regional Australia'),yesNo(5)],
      ['specialist','专业研究学历','澳洲院校授予的研究型硕士或博士，且在指定自然科学、数学、信息技术、工程等领域学习至少两个学年。指定学科包括生物、化学、地球、数学、物理与天文、自然及物理科学（含其他类别）；计算机科学、信息系统、信息技术（含其他类别）；以及航空航天、土木、电气电子、测绘、制造、海事、机械与工业、流程与资源工程、工程及相关技术（含其他类别）。按 CRICOS 的课程领域核对。授课型 Master of Teaching 本身不满足此项。 '+link(visas+'skilled-independent-189/points-table','指定研究领域')+pointsSource(189,'Specialist education qualification'),yesNo(10)]
    ]],
    ['其他加分',[
      ['language','认证社区语言','须持 NAATI 合资格凭证，例如有效的 Credentialed Community Language（CCL）凭证、至少 Certified Provisional 级别认证，或符合规定的旧制 paraprofessional 及以上认可。掌握普通话或粤语本身不加分。'+pointsSource(189,'Credentialled community language'),yesNo(5)],
      ['year','澳洲职业年 Professional Year','会计、信息技术／计算机或工程领域的指定机构项目，须与提名职业相同或紧密相关，在澳洲完成至少 12 个月，于获邀前 48 个月内结业。指定项目提供方为 ACS、CPA Australia、CA ANZ、IPA 或 Engineers Australia。48 个月看认可机构或合作方正式结业记录上的完成日，项目开始日可以更早。教师实习不能作为职业年申报。'+pointsSource(189,'Professional Year in Australia'),yesNo(5)]
    ]],
    ['提名与担保',[
      ['n190','190 州或领地提名','该州或领地提名使你获邀，且提名仍有效时可计 5 分。选择“假设取得”可模拟未来分数。仅提交 EOI 或收到州政府申请提名的邀请，均不足以证明已经获得有效提名。'+pointsSource(190,'Nomination'),choices(['尚未取得',0],['假设取得有效提名',5],['已具备上述有效提名',5])],
      ['n491','491 州提名或亲属担保','因州或领地提名获邀且提名仍有效，或合资格亲属担保已获部长接受，可计 15 分。两条路径合计只计一次。亲属须年满 18 岁、通常住在指定地区，并为澳洲公民、永久居民或合资格新西兰公民。亲属关系须符合规定，可为你本人的亲属，或一同申请签证的伴侣的亲属。'+pointsSource(491,'Nomination or sponsorship')+'　'+link(visas+'skilled-work-regional-provisional-491/application','亲属关系及担保材料'),choices(['尚未取得',0],['假设取得州提名',15],['假设亲属担保获批',15],['已具备上述有效提名',15],['合资格亲属担保已获接受',15])]
    ]]
  ];
  const fields = groups.flatMap(group=>group[1]);
  const key = 'teacher241411.points.v2';
  const preset = {age:2,english:2,assessment:1,partner:3,overseas:0,australia:0,degree:3,study:1,regional:1,specialist:0,language:0,year:0,n190:1,n491:1};
  let localState = {};
  try { localState=JSON.parse(localStorage.getItem(key)) || {}; } catch {}
  function normalize(input) {
    const state = {};
    for(const [id,,,options] of fields) if(Number.isInteger(input[id]) && options[input[id]]) state[id]=input[id];
    if(state.study!==1 && state.regional===1) delete state.regional;
    return state;
  }
  function currentScore(input) {
    const state = normalize(input);
    const points = Object.fromEntries(fields.map(([key,,,options])=>[key,options[state[key]]?.points??0]));
    const work = points.overseas + points.australia;
    const personal = fields.filter(([key])=>!['n190','n491','overseas','australia'].includes(key));
    const base = personal.reduce((sum,[key])=>sum+points[key],Math.min(work,20));
    return {points,work,scores:[base,base+points.n190,base+points.n491]};
  }
  window.currentEOI = {score:currentScore, fields};
  window.renderCalc = function(root) {
    let state = normalize(localState);
    let previousScores = [0,0,0];
    root.classList.add('calculator-content');
    root.innerHTML = `<style>
      .calc-scoregrid,.calc-fields{display:grid;gap:16px;grid-template-columns:repeat(3,minmax(0,1fr))}
      .calc-scoregrid{margin:18px 0}.calc-scoregrid article{padding:20px}.calc-scoregrid output{display:block;font-size:2.25rem;font-weight:750;line-height:1.4;font-variant-numeric:tabular-nums}
      .calc-fields{grid-template-columns:repeat(2,minmax(0,1fr))}.calc-controls label{display:block;font-weight:650;margin-bottom:7px}.calc-controls select{max-width:100%;width:100%}
      .calc-controls details{margin-top:8px}.calc-controls summary{cursor:pointer;font-size:.91rem}.calc-panel{margin:18px 0}.calc-panel h3{margin:0 0 14px}.calc-actions{display:flex;gap:10px;flex-wrap:wrap;margin:16px 0}
      @media(max-width:700px){.calc-fields{grid-template-columns:1fr}.calc-scoregrid{gap:6px}.calc-scoregrid article{padding:10px}.calc-scoregrid output{font-size:1.8rem}.calc-scoregrid small{font-size:.78rem}}
    </style><p>大部分项目按获邀时可证明的条件填写。伴侣身份及提名、担保的审查时点见各项说明。未填写的加分项暂计 0 分。点开每项的「计分条件」可核对证据。</p>
    <section class="live-scores" aria-label="我的实时总分"><strong>我的实时总分</strong><div class="calc-scoregrid"></div><div id="calc-delta" role="status" aria-atomic="true">每选一项，这里会显示三条路径的总分和本次变化。</div></section><div class="card" id="calc-status" aria-live="polite"></div>
    <div class="calc-actions"><button type="button" id="calc-example">载入 75 / 80 / 90 分示例</button><button type="button" id="calc-reset">清空选择</button></div>
    <section class="calc-controls">${groups.map(([title,group])=>`<section class="card calc-panel"><h3>${title}</h3><div class="calc-fields">${group.map(([id,label,rule,options])=>`<div><label for="calc-${id}">${label}</label><select id="calc-${id}" data-key="${id}"><option value="">请选择</option>${options.map((o,i)=>`<option value="${i}">${o.label}（${o.points} 分）</option>`).join('')}</select><details><summary>计分条件</summary><p>${rule}</p></details></div>`).join('')}</div></section>`).join('')}</section>
    <p class="muted">Home Affairs 官方计分表 · 核查于 2026-12-12　${link(visas+'skilled-independent-189/points-table','189')}　${link(visas+'skilled-nominated-190/points-table','190')}　${link(visas+'skilled-work-regional-provisional-491/points-table','491')}</p>`;
    const get = id=>root.querySelector('#calc-'+id);
    function update(reason, changedKey) {
      state = normalize(state);
      localState = state;
      try { localStorage.setItem(key,JSON.stringify(state)); } catch {}
      for(const [id] of fields) get(id).value=state[id]??'';
      get('regional').options[2].disabled = state.study!==1;
      const {points,work,scores}=currentScore(state);
      const hasInput = Object.keys(state).length>0;
      const delta=scores.map((n,i)=>n-previousScores[i]);
      const signed=n=>n>0?'+'+n:String(n);
      previousScores=scores;
      if(reason){
        const pathChanges=delta.every(n=>n===delta[0])
          ? (delta[0]?'三条路径各 '+signed(delta[0])+' 分':'总分无变化')
          : ['189','190','491'].map((name,i)=>name+' '+signed(delta[i])).join('　');
        let explanation='';
        if(changedKey==='assessment') explanation='。职业评估只影响资格，本项为 0 分';
        if(changedKey==='study' && delta[0]===-10) explanation='。同时移除偏远地区学习加分';
        if(['overseas','australia'].includes(changedKey) && work>=20) explanation='。境内外工作经验合计最多 20 分';
        get('delta').textContent=reason+' · '+pathChanges+explanation+'。';
      }
      const captions=['个人基础分',points.n190===0?'未计提名':state.n190===1?'假设提名 +5':'有效提名 +5',points.n491===0?'未计担保／提名':state.n491<=2?'假设提名／担保 +15':'提名／担保 +15'];
      root.querySelector('.calc-scoregrid').innerHTML=['189','190','491'].map((visa,i)=>`<article class="card"><strong>${visa}</strong><output aria-label="${visa} 模拟得分">${scores[i]}</output>${reason?'<span class="delta-chip">'+signed(delta[i])+'</span>':''}<small>${captions[i]}</small></article>`).join('');
      const messages = [];
      if(!hasInput) messages.push('从年龄和英语开始填写，或载入示例比较三条路径。');
      else {
        if(state.age===5) messages.push('年龄已达 45 岁，超过获邀年龄上限。');
        else if(state.age===undefined) messages.push('请确认获邀时年龄。');
        if(state.english===0) messages.push('英语尚未达到 Competent English 的基本要求。');
        else if(state.english===undefined) messages.push('请确认英语等级。');
        if(state.assessment!==1) messages.push('241411 有效职业评估待确认。');
        if(work>20) messages.push('工作经验原合计 '+work+' 分，已按 20 分封顶。');
        const below=['189','190','491'].filter((_,i)=>scores[i]<65);
        messages.push(below.length?'当前低于 65 分门槛的路径：'+below.join('、')+'。':'三项模拟分数均达到 65 分门槛。');
        if(!points.n190 || !points.n491) messages.push('190 需有效州提名，491 需相应提名或担保。');
        messages.push('获邀还受签证条件、名额与筛选规则影响。收到联邦邀请后，申请时须证明达到邀请函列明的分数，该分数可能高于 65 分。');
      }
      get('status').textContent=messages.join(' ');
    }
    root.querySelector('.calc-controls').onchange=e=>{
      const id=e.target.dataset.key;
      if(!id) return;
      if(e.target.value==='') delete state[id]; else state[id]=Number(e.target.value);
      update(e.target.labels[0].textContent,id);
    };
    get('example').onclick=()=>{state={...preset};update('已载入示例');get('status').prepend('已载入示例。190 与 491 分别假设取得提名。 ');};
    get('reset').onclick=()=>{state={};update('已清空选择');};
    update();
  };
})();

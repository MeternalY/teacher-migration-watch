(() => {
  // F2026L01742, Schedule 1 Part 2. Values submitted by select elements are stable strings.
  const fields = [];
  const values = new Map();
  function add(key, label, help, choices) {
    const options = choices.map(([value, text, points]) => [text + (points === null ? '' : '（' + points + ' 分）'), value]);
    fields.push({key, label, help, options});
    values.set(key, new Map(choices.map(([value,,points]) => [value, points ?? 0])));
  }
  add('age', '获邀时年龄', '第 6D.1 部分。使用预计获邀日的实足年龄。44 岁没有年龄分，满 45 岁还须留意获邀年龄上限。', [
    ['none','待填写或未满 18 岁',0], ['18-20','18–20 岁',35], ['21-29','21–29 岁',40], ['30-33','30–33 岁',32],
    ['34-36','34–36 岁',24], ['37-39','37–39 岁',16], ['40-41','40–41 岁',8], ['42-43','42–43 岁',4], ['44','44 岁',0], ['45+','45 岁及以上',0]
  ]);
  add('english','英语等级','第 6D.2 部分。按有效考试的四个分项核对等级，Competent English 是常规英语资格门槛。',[
    ['none','待确认或低于 Competent',0],['competent','Competent',0],['proficient','Proficient',20],['superior','Superior',40]
  ]);
  add('work','相关有薪工作','第 6D.3 部分。分别统计获邀前十年内同一技能等级下，提名职业及紧密相关职业的合资格工作。境内外可合计，两个技能等级分别判定，各满 24 个月时取最高档。',[
    ['none','无符合条件的 24 个月',0],['level1','Skill Level 1 满 24 个月',20],['level2','Skill Level 2 满 24 个月',10]
  ]);
  add('education','学历','第 6D.4 部分。海外本科及以上须达到认可标准。学历与优先技能属于同一部分，只取其中最高分。',[
    ['none','无可申报学历',0],['suitable','职评机构认可的适合提名职业的资格',10],['diploma','澳洲 Diploma 或技工资格',10],
    ['bachelor','认可的本科或硕士',20],['doctorate','认可的博士',50]
  ]);
  add('priority','优先技能','第 6D41 项及第 2.29 条。须满足部长文书指定职业的全部要求。截至 2026-12-25，未核实 241411 适用的指定文书，默认无此项；选择 50 分仅用于条件假设。',[
    ['none','中学教师暂不计入',0],['hypothesis','假设职业获指定且全部要求已满足',50]
  ]);
  add('study','澳洲学习','第 6D51 项。先确认学历及课程符合 Australian study requirement，包括合资格注册学习量、在澳学习时间、授课语言与签证条件。',[
    ['none','不申报或条件待确认',0],['yes','满足澳洲学习要求',5]
  ]);
  add('regional','指定地区学习','第 6D71 项。190 和 491 可申报。须满足澳洲学习要求，该学习的校区及学习期间的居住地均位于指定地区。189 本项计 0 分。',[
    ['none','不申报或条件待确认',0],['yes','合资格课程的校区和居住地均符合',5]
  ]);
  add('community','认证社区语言','第 6D61 项。所持语言资格须符合部长文书指定的认证机构和标准。',[
    ['none','不申报或资格待确认',0],['yes','持符合规定的语言凭证',5]
  ]);
  add('partner','婚姻／事实伴侣','第 6D.8 部分，仅计最高一档。下列同申伴侣须未满 45 岁、同申相同签证子类且并非澳洲公民或永久居民。本科以上须澳洲学位或达到认可标准的海外学位。',[
    ['none','其他或待确认',0],['single','无配偶或事实伴侣',20],['australian','配偶或事实伴侣为澳洲公民或永久居民',20],
    ['other-proficient','同申伴侣：无合资格本科，Proficient',5],['other-superior','同申伴侣：无合资格本科，Superior',10],
    ['bachelor','同申伴侣：本科或硕士，未达 Proficient',5],['bachelor-proficient','同申伴侣：本科或硕士及 Proficient',10],
    ['bachelor-superior','同申伴侣：本科或硕士及 Superior',15],['doctorate','同申伴侣：博士，未达 Proficient',10],
    ['doctorate-proficient','同申伴侣：博士及 Proficient',15],['doctorate-superior','同申伴侣：博士及 Superior',20]
  ]);
  const groupOptions = [
    ['none','尚未获提名／担保',0],['pending','假设获提名／担保，分组待定（5–25 分）',null],
    ...[1,2,3,4,5].map(group=>['g'+group,'模拟 Group '+group,5*group])
  ];
  add('nom190','190 州／领地提名','第 6D.9 部分。获邀时由州／领地政府提名，按该州／领地所属组计分。截至核查日，未核实 NSW 所属组。',groupOptions);
  add('nom491','491 提名／亲属担保','第 6D.10 部分。州提名看提名州／领地；亲属担保看担保人居住的州／领地。两条路径只计一次。',groupOptions);
  function score(state = {}) {
    const points = key => values.get(key).get(state[key]) ?? 0;
    const shared = (label,points) => [label,points,points,points];
    const regional = state.study === 'yes' ? points('regional') : 0;
    const breakdown = [
      shared('年龄',points('age')), shared('英语',points('english')), shared('相关有薪工作',points('work')),
      shared('学历／优先技能（取最高）',Math.max(points('education'),points('priority'))),
      shared('澳洲学习',points('study')),['指定地区学习',0,regional,regional],shared('认证社区语言',points('community')),
      shared('伴侣',points('partner')),['提名／担保已选分数',0,points('nom190'),points('nom491')]
    ];
    const totals = [1,2,3].map(col=>breakdown.reduce((sum,row)=>sum+row[col],0));
    const ranges = [false,state.nom190==='pending',state.nom491==='pending'].map((pending,i)=>
      pending ? [totals[i]+5,totals[i]+25] : [totals[i],totals[i]]);
    return {totals,ranges,breakdown};
  }
  window.futureEOI = {fields, score};
})();

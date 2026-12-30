(() => {
  // 分组、班型、适合人群、周期、标价、课时与服务说明
  const courses = {
    ielts: [
      ['全科备考','7 分直播畅学班','雅思约 4 分，希望系统练习听说读写','12 周','6,399','115 小时直播，每班约 20 人。课程目标为 6.5–7 分。'],
      ['全科备考','1 对 4 定制班','雅思约 4.5 分，需要小班互动和个人反馈','2 个月','15,999','64 小时四人小班，加 8 小时个人一对一，共 72 小时。课程目标为 6.5–7 分。'],
      ['全科备考','全科冲刺定制班','雅思 5.5 分及以上，目标 6.5–7 分','1 个月','8,999','每班 10–15 人。含 48 小时直播班课、4 小时写作小班、5 小时录播，以及 20 节外教一对一口语陪练或模考。'],
      ['全科备考','全科协议班','英语四级及以上，希望结合直播和录播学习','2 个月','3,980','课程目标为 6.5–7 分。包含直播、录播和外教口语带练，带练不计入正课。报名前请确认课时安排及协议条件。'],
      ...['听力','阅读','口语','写作'].map((subject,i)=>['专项训练',subject+'冲刺技巧班','雅思 5.5 分及以上，希望集中提升'+subject,'半个月',i<2?'1,980':'2,280','6 小时直播配合 3 小时录播，共 9 小时。每班 15–20 人，按单科报名。']),
      ['一对一','雅思一对一','已有明确目标，需要按个人薄弱项调整进度','按需定制','500 / 课时','根据目前的听、说、读、写成绩和目标分，沟通课程内容与所需课时。'],
      ['一对一','实用英语一对一','雅思低于 4 分，想先打好英语基础','按需定制','400 / 课时','从现有英语基础出发，单独确定学习目标、课时和上课频率。']
    ],
    pte: [
      ['全科备考','技巧全程班','初次备考 PTE，想系统学习各题型','2 周','4,599','30 小时直播课和 20 小时权益课。建议基础为雅思约 5 分、四级约 400 分或词汇量约 3,000。开课后 12 个月内的跟班安排请向顾问确认。'],
      ['全科备考','督学对赌班','需要基础讲解和持续督学','按需定制','1,980','16 节基础直播课，每节 1 小时。另有 49 节录播，录播时长共 28 小时。涉及模考、跟读和返费条款，报名前请核对达标标准、期限及申请材料。'],
      ['专项训练','预测刷题班','已学过做题技巧，希望集中练习、提高正确率','1 周','3,000','20 小时直播带练。复读有考试时间和成绩单提交期限要求，选课前请核对考试日期。'],
      ['一对一','PTE 一对一','按考试版本和个人短板选课','按需定制','400 / 小时起','基础课每小时 400 元，PTE Academic 技巧课每课时 500 或 600 元，PTE Core 每小时 600 元。全科至少 10 小时，单科至少 6 小时。'],
      ['一对一','匠心一对一','希望老师持续跟进，计划分阶段备考','按需定制','18,000 起','可选 30、40 或 60 节一对一。各档考后成绩分析、重读和直播答疑的次数不同，请按所选档位确认服务范围。']
    ]
  };
  const list=document.getElementById('course-list');
  const tabs=[...document.querySelectorAll('.catalog-head a')];
  const filters=[...document.querySelectorAll('.intent button')];
  let exam='ielts';
  function render(filter=0){
    filters.forEach((button,i)=>button.setAttribute('aria-pressed',String(filter===i)));
    tabs.forEach(link=>{
      if(link.hash==='#'+exam) link.setAttribute('aria-current','true');
      else link.removeAttribute('aria-current');
    });
    list.innerHTML=courses[exam].filter(([group])=>!filter||group===filters[filter].textContent)
      .map(([,title,who,duration,price,description])=>`
      <details class="course">
        <summary><span><b>${title}</b><small>${who}</small></span><span>${duration}</span><strong>¥${price}</strong></summary>
        <div class="course-body"><p>${description}</p><button class="ask" data-ask="${exam==='pte'?'羊驼 PTE':'羊驼雅思'} · ${title}">咨询这个班 ↗</button></div>
      </details>`).join('');
  }
  function selectExam(scroll){
    exam=location.hash==='#pte'?'pte':'ielts';
    render();
    if(scroll) document.getElementById('courses').scrollIntoView({block:'start'});
  }
  const isExam=()=>['#ielts','#pte'].includes(location.hash);
  window.addEventListener('hashchange',()=>{if(isExam())selectExam(true)});
  document.querySelectorAll('.jump a,.catalog-head a').forEach(link=>link.addEventListener('click',()=>{
    if(link.hash===location.hash)selectExam(true);
  }));
  filters.forEach((button,i)=>button.addEventListener('click',()=>render(i)));
  document.querySelector('.language').addEventListener('click',event=>{
    const ask=event.target.closest('[data-ask]');
    if(!ask)return;
    window.openQr();
    document.querySelector('#aboutModal textarea').value='谢老师您好，我想咨询'+ask.dataset.ask+'，请帮我确认近期班期和费用。\n目前英语基础或各项成绩：\n目标总分和单项要求：\n最晚交分日期：\n每周可学习时间：';
  });
  selectExam(isExam());
})();

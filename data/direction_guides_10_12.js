// Batch 05: Actions, physical operations and success/failure (subcategories 10-12).
window.DIRECTION_GUIDES = Object.assign(window.DIRECTION_GUIDES || {}, {
  "施行": {
    definition:"主体实际执行一个动作、程序、决定或规定，使其从计划、要求或抽象规则变成现实行动。重点在于把某件事做出来。",
    structure:"行动主体 → 按目的 / 规则采取行动 → 动作或程序实际发生",
    focus:"是泛指做某事、完成专业任务、按步骤落实，还是执行命令或正式程序。",
    context:"执行计划、开展检查、落实政策、实施实验、履行职责。",
    contrast:"do 是最宽泛的做；perform 常用于任务、职责、表演或操作；carry out 强调把计划、命令、实验或调查落实；execute 强调按计划或指令精确执行；conduct 常用于组织、主持或开展研究、调查、会议。",
    examples:[{en:"The team carried out a series of safety tests.",zh:"团队开展了一系列安全测试。",note:"carry out 强调把测试计划实际执行。"},{en:"The surgeon performed the operation successfully.",zh:"外科医生成功完成了手术。",note:"perform 常搭配专业任务、操作和职责。"}],
    forms:{
      "do":{mechanism:"最通用地表示做某件事或完成某项活动，具体动作由宾语决定。",pattern:"do + 名词/任务",en:"I have to do some research before the meeting.",zh:"会议前我得做一些研究。",note:"do 常搭配 work、research、homework、business 等活动名词。"},
      "perform":{mechanism:"表示完成一项任务、职责、操作或表演，常强调执行质量或专业性。",pattern:"perform + task/operation/duty",en:"The system performs several checks automatically.",zh:"系统会自动执行多项检查。",note:"perform 常用于技术、医疗、艺术和职责场景。"},
      "carry out":{mechanism:"表示把计划、指令、实验、调查或任务从安排落实为实际行动。",pattern:"carry out + plan/test/instruction",en:"Researchers carried out the experiment twice.",zh:"研究人员进行了两次实验。",note:"强调落实执行；常见搭配包括 carry out research/investigation/tests。"},
      "execute":{mechanism:"表示按照既定计划、命令或程序执行，强调准确性、步骤和控制。",pattern:"execute + plan/order/command",en:"The software executes the instruction immediately.",zh:"软件立即执行这条指令。",note:"比 carry out 更突出按规范执行；也可用于法律中的执行判决等语境。"},
      "conduct":{mechanism:"表示组织、主持或开展一项有结构的活动，常见于研究、调查、访谈和会议。",pattern:"conduct + research/survey/interview",en:"The university conducted a nationwide survey.",zh:"这所大学开展了一项全国性调查。",note:"conduct 不只是亲自做，也可强调组织和主持过程。"}
    }
  },
  "从事": {
    definition:"主体投入某项活动、领域或事业，并在其中持续参与或工作。与一次性施行不同，从事通常突出参与关系和持续投入。",
    structure:"主体 → 投入某活动 / 领域 → 持续参与、实践或推进",
    focus:"是参与活动、专门从事某领域、长期练习某技能，还是投入精力推进一项事业。",
    context:"参与项目、从事研究、练习运动或艺术、追求某项事业、持续钻研工作。",
    contrast:"engage in 强调投入参与某活动；take part in 强调成为活动参与者；go in for 常表示喜欢或从事某种活动/运动；practice 强调反复练习技能或从事职业实践；pursue 强调持续追求事业、目标或研究；work at 强调持续努力做某事或改进某方面。",
    examples:[{en:"She has been engaged in climate research for years.",zh:"她从事气候研究多年了。",note:"engage in 强调长期投入某领域活动。"},{en:"He works at improving his writing every day.",zh:"他每天都在努力提高自己的写作能力。",note:"work at 突出持续投入努力。"}],
    forms:{
      "engage in":{mechanism:"表示投入并参与某项活动、工作或讨论，常暗示实际参与而非旁观。",pattern:"engage in + 名词/doing",en:"The students engaged in a lively debate.",zh:"学生们参与了一场热烈的辩论。",note:"常用于 engage in research/discussion/activity。"},
      "take part in":{mechanism:"表示作为参与者加入一项活动，强调参与身份。",pattern:"take part in + 活动",en:"More than 200 people took part in the study.",zh:"有 200 多人参与了这项研究。",note:"通常不接 doing；要说 take part in doing 也可，但常直接接活动名词。"},
      "go in for":{mechanism:"表示喜欢、参加或从事某种活动，尤其是运动、兴趣或竞赛，语气较口语。",pattern:"go in for + 活动/兴趣",en:"He goes in for long-distance running.",zh:"他喜欢参加长跑运动。",note:"go in for 也可表示参加考试/竞赛或偏好某类事物，需看语境。"},
      "practice":{mechanism:"表示反复练习某项技能，或从事某种专业职业活动。",pattern:"practice + 名词/doing",en:"She practices the violin for an hour every evening.",zh:"她每天晚上练习一个小时小提琴。",note:"美式英语常写 practice 作动词；英式英语动词常写 practise。"},
      "pursue (an activity)":{mechanism:"表示持续投入某项事业、研究、兴趣或目标，强调长期追求。",pattern:"pursue + career/interest/goal/research",en:"He decided to pursue a career in medicine.",zh:"他决定从事医学事业。",note:"pursue 通常比 take part in 更长期、更目标导向。"},
      "work at":{mechanism:"表示持续投入努力做某事或改进某方面，强调过程中的用力和耐心。",pattern:"work at + 名词/doing",en:"They are working at reducing waste.",zh:"他们正在努力减少浪费。",note:"work at 常用于技能、关系、问题和需要持续改善的目标。"}
    }
  },
  "使用": {
    definition:"主体有目的地调用某种工具、资源、方法或能力，以实现某个任务或结果。重点是把可用资源投入实际用途。",
    structure:"使用者 → 选择工具 / 方法 / 资源 → 在任务中调用 → 服务于目的",
    focus:"是一般使用、正式运用、将方法应用到具体对象，还是有意识地借助现有资源。",
    context:"使用工具、运用方法、应用理论、调用数据、利用经验和资源。",
    contrast:"use 是最通用的使用；employ 较正式，强调采用某种手段或人员；apply 强调把原则、方法或知识用于具体问题；make use of 强调充分利用现有资源；draw on 强调借鉴或调用经验、知识、资金等储备；avail oneself of 是正式表达，表示主动利用机会或服务。",
    examples:[{en:"The team uses open-source tools for data analysis.",zh:"团队使用开源工具进行数据分析。",note:"use 是最直接、适用面最广的表达。"},{en:"We can draw on previous research to guide the design.",zh:"我们可以借鉴以往研究来指导设计。",note:"draw on 强调从已有知识储备中调用资源。"}],
    forms:{
      "use":{mechanism:"最通用地表示把工具、资源、语言或方法投入某种用途。",pattern:"use + 工具/资源 + for/to do",en:"Use this key to open the door.",zh:"用这把钥匙开门。",note:"use 可直接接宾语；use A to do 表示用 A 完成某事。"},
      "employ":{mechanism:"较正式地表示采用某种方法、策略、手段或人员来实现目的。",pattern:"employ + method/strategy/means",en:"The study employs a mixed-methods approach.",zh:"这项研究采用混合方法。",note:"employ 也有雇用之意；在方法语境中表示采用。"},
      "apply":{mechanism:"把知识、规则、方法或技术用于具体对象或实际问题。",pattern:"apply A to B；apply for + 申请事项",en:"Apply the same principle to the next example.",zh:"把同样的原则应用到下一个例子中。",note:"apply A to B 是“把 A 应用于 B”；apply for 则是申请。"},
      "make use of":{mechanism:"强调利用已有工具、机会或资源，使其发挥作用。",pattern:"make use of + 资源/机会",en:"We should make better use of the available data.",zh:"我们应该更好地利用现有数据。",note:"常带有资源本来可用、现在要充分发挥其价值的意味。"},
      "draw on":{mechanism:"从已有经验、知识、资金或资源中调用支持当前行动。",pattern:"draw on + experience/knowledge/resources",en:"The author draws on years of field experience.",zh:"作者借鉴了多年的实地经验。",note:"强调从储备中汲取，而不是简单操作一个工具。"},
      "avail oneself of":{mechanism:"正式地表示主动利用某项机会、服务或权利。",pattern:"avail oneself of + opportunity/service",en:"Applicants may avail themselves of the support service.",zh:"申请人可以利用这项支持服务。",note:"正式、书面，日常表达通常用 take advantage of 或 use。"}
    }
  },
  "等待": {
    definition:"主体暂不采取下一步行动，而是让时间经过，直到某人、某事或某个条件出现。等待可以是中性守候，也可以是随时准备响应。",
    structure:"主体处于等待状态 → 目标事件尚未发生 → 目标出现后再行动",
    focus:"是一般等待、正式等候某对象、待命准备行动，还是口语中催促对方稍等。",
    context:"等待人到来、等待结果、候机、待命、电话或对话中请对方稍等。",
    contrast:"wait 是最通用的等待；await 较正式，直接接等待对象；stand by 强调待命、准备响应；hang on 和 hold on 都常用于口语中的稍等，hold on 也可表示坚持或抓牢。",
    examples:[{en:"We waited for the results all morning.",zh:"我们整个上午都在等待结果。",note:"wait for 是最常见的等待结构。"},{en:"Emergency teams are standing by.",zh:"应急队伍正在待命。",note:"stand by 强调已经准备好，一旦需要就行动。"}],
    forms:{
      "wait":{mechanism:"表示在目标出现或条件满足之前暂缓行动，常用 for 引出等待对象。",pattern:"wait for + 人/事；wait to do；wait until",en:"Please wait for further instructions.",zh:"请等待进一步指示。",note:"wait for 后接名词；wait to do 表示等待去做某事。"},
      "await":{mechanism:"较正式地表示等待某个结果、决定或事件，直接接宾语，不用 for。",pattern:"await + 名词",en:"The proposal is awaiting approval.",zh:"这项提案正在等待批准。",note:"await 是及物动词，不能说 await for approval。"},
      "stand by":{mechanism:"表示保持准备状态，等待命令、信号或需要时立即行动。",pattern:"stand by；stand by for + 名词",en:"Please stand by for further updates.",zh:"请待命等待进一步消息。",note:"既可表示待命，也可表示支持某人；具体含义由语境决定。"},
      "hang on":{mechanism:"口语中表示稍等、别挂断，也可表示紧紧抓住或坚持。",pattern:"hang on；hang on a moment",en:"Hang on a second—I need to check.",zh:"稍等一下，我需要确认一下。",note:"非正式表达，常用于电话或即时对话。"},
      "hold on":{mechanism:"口语中表示稍等或暂时别动，也可表示抓牢、坚持。",pattern:"hold on；hold on to + 名词",en:"Hold on while I find the file.",zh:"稍等，我找一下文件。",note:"hold on 与 hang on 在“稍等”时接近；hold on to 强调抓住不放。"}
    }
  },
  "寻找": {
    definition:"主体有意识地搜索某个人、物、信息或答案，希望把尚未找到的目标定位出来。重点是搜索过程，不保证最终成功。",
    structure:"寻找者 → 设定目标 → 搜索线索 / 范围 → 找到或未找到",
    focus:"是寻找一个目标、系统地搜查范围、主动寻求抽象答案，还是在资料库中查找信息。",
    context:"找物品、搜寻证据、寻求帮助、寻找解决方案、查询词语或资料。",
    contrast:"look for 是日常寻找；search 强调系统搜索，常说明搜索范围或对象；seek 较正式，常用于抽象目标；hunt for 带有积极、费力或持续搜寻的意味；look up 通常表示在词典、数据库或资料来源中查找具体信息。",
    examples:[{en:"I'm looking for my glasses.",zh:"我在找我的眼镜。",note:"look for 是日常寻找具体物品的常见说法。"},{en:"The researchers are seeking a better explanation.",zh:"研究人员正在寻找更好的解释。",note:"seek 常用于抽象目标，语气较正式。"}],
    forms:{
      "look for":{mechanism:"表示试图找到某人或某物，常用于日常场景，强调寻找意图。",pattern:"look for + 目标",en:"She is looking for a new apartment.",zh:"她正在找一套新公寓。",note:"look for 描述寻找过程；find 则表示找到的结果。"},
      "search":{mechanism:"表示在某个范围内系统地搜寻，常强调检查过程或搜索范围。",pattern:"search + 地点/对象；search for + 目标",en:"Police searched the area for evidence.",zh:"警方在该区域搜寻证据。",note:"search the room 是搜查房间；search for a key 是寻找钥匙。"},
      "seek":{mechanism:"较正式地表示主动寻求、寻找某种目标、帮助、机会或答案。",pattern:"seek + 名词；seek to do",en:"The organization seeks to improve access to education.",zh:"该组织致力于改善教育机会的可及性。",note:"seek 常用于抽象目标和正式文本；过去式 sought。"},
      "hunt for":{mechanism:"表示积极、费力或持续地寻找，常带有目标不容易找到的意味。",pattern:"hunt for + 目标",en:"They spent the afternoon hunting for the missing dog.",zh:"他们整个下午都在寻找那只走失的狗。",note:"比 look for 更有投入搜索、四处寻找的动作感。"},
      "look up":{mechanism:"表示在词典、目录、数据库或网络资料中查找特定信息。",pattern:"look up + 信息；look + 信息 + up",en:"Look up the word in a dictionary.",zh:"在词典里查一下这个词。",note:"look up 还可表示拜访某人；查资料时常接具体条目。"}
    }
  },
  "准备": {
    definition:"主体为即将发生的行动、事件或任务提前安排条件、资源和自身状态。重点是让行动具备开始所需的条件。",
    structure:"预期任务 / 事件 → 准备资源、计划或状态 → 达到可行动状态",
    focus:"是筹备具体事项、让自己做好准备、把对象整理到可用状态，还是为高强度行动提前蓄势。",
    context:"准备考试、安排会议、准备设备、做好出发准备、为项目或比赛热身。",
    contrast:"prepare 可表示主动筹备或使某物准备好；get ready 强调主体进入准备状态；make ready 强调把对象整理到可用状态，语气较正式；gear up 强调为重要或高强度行动做充分准备。",
    examples:[{en:"We are preparing for the product launch.",zh:"我们正在为产品发布做准备。",note:"prepare for 引出即将面对的事件。"},{en:"The team is gearing up for the final round.",zh:"团队正在为最后一轮比赛做充分准备。",note:"gear up 带有集中力量、提高准备程度的意味。"}],
    forms:{
      "prepare":{mechanism:"表示提前筹备活动，或使人/物具备完成任务所需的条件。",pattern:"prepare for + 事件；prepare + 对象；prepare to do",en:"She prepared a detailed presentation for the meeting.",zh:"她为会议准备了一份详细演示。",note:"prepare for 是为事件做准备；prepare something 是准备具体材料。"},
      "get ready":{mechanism:"强调主体或物品进入已经准备好的状态，常见于日常指令。",pattern:"get ready for + 事件；get ready to do",en:"Get ready to leave in five minutes.",zh:"五分钟后准备出发。",note:"关注准备完成后的状态，而不是筹备过程的细节。"},
      "make ready":{mechanism:"表示把某物整理、安排或调整到可以使用的状态，语气较正式或文学化。",pattern:"make + 对象 + ready；make ready for",en:"The staff made the hall ready for the ceremony.",zh:"工作人员把大厅布置好，以便举行仪式。",note:"常见结构是 make something ready；日常英语通常更常用 prepare。"},
      "gear up":{mechanism:"表示为重要、困难或高强度的任务集中准备资源、人员或状态。",pattern:"gear up for + 事件；gear up to do",en:"The company is gearing up for international expansion.",zh:"公司正在为国际扩张做准备。",note:"带有增强装备、力量和准备程度的语感，常用于团队或组织。"}
    }
  },
  "处理": {
    definition:"主体面对一个任务、问题或对象，采取行动使其得到管理、解决、控制或妥善安排。不同表达强调操作能力、应对压力、主动攻克或负责跟进。",
    structure:"主体面对任务 / 问题 → 选择处理方式 → 问题被管理、解决或推进",
    focus:"是直接处理任务、应对困难、主动攻克问题，还是负责把某件事落实到位。",
    context:"处理客户投诉、解决技术问题、应对压力、攻克难题、跟进日常事务。",
    contrast:"handle 强调有能力地处理事务；deal with 强调面对并处理某个问题或对象；cope with 强调设法应对困难或压力；tackle 强调主动着手解决难题；see to 强调负责照料、安排或确保某事办妥。",
    examples:[{en:"She handles customer complaints professionally.",zh:"她专业地处理客户投诉。",note:"handle 突出处理事务的能力和方式。"},{en:"We need to tackle the root cause, not just the symptoms.",zh:"我们需要解决根本原因，而不只是表面症状。",note:"tackle 强调主动正面处理难题。"}],
    forms:{
      "handle (a task)":{mechanism:"表示有能力地处理、管理或操作某项事务、任务或局面。",pattern:"handle + task/problem/customer",en:"Can you handle this request?",zh:"你能处理这项请求吗？",note:"handle 常暗示处理者有能力控制局面；也可指操作设备或应付人际情境。"},
      "deal with":{mechanism:"表示面对并处理某个问题、情况、人或事务，语义范围广。",pattern:"deal with + 名词",en:"We need to deal with the security issue first.",zh:"我们需要先处理安全问题。",note:"deal with 不保证问题被彻底解决，也可表示应付或涉及某主题。"},
      "cope with":{mechanism:"强调在困难、压力或不利条件下设法应付并维持正常运作。",pattern:"cope with + 困难/压力",en:"The small team struggled to cope with the workload.",zh:"这个小团队难以应付如此大的工作量。",note:"重点是承受和应对，不一定意味着消除问题。"},
      "tackle":{mechanism:"表示主动着手解决一个困难、复杂或长期存在的问题。",pattern:"tackle + problem/challenge/task",en:"The report tackles the issue of data privacy.",zh:"这份报告着手处理数据隐私问题。",note:"tackle 有迎难而上的动作感，常用于复杂问题。"},
      "see to":{mechanism:"表示负责照料、安排或确保某事得到处理，常隐含“我来把它办妥”。",pattern:"see to + 名词；see to it that + 从句",en:"I'll see to the arrangements.",zh:"我来负责安排这些事情。",note:"see to it that 表示确保某事发生；不是字面上的“看见”。"}
    }
  },
  "打击": {
    definition:"施动者以身体或工具对目标施加突然、集中的物理冲击。不同表达通过接触方式、身体部位、力度和重复性区分动作。",
    structure:"施动者 / 工具 → 施加冲击 → 目标受到撞击",
    focus:"是泛指撞击、用力击打、连续殴打、用脚踢，还是用拳头或手掌击中。",
    context:"运动、事故、动作描述、格斗场景以及比喻性的打击或冲击。",
    contrast:"hit 是最通用的击中；strike 较正式或强调有力的一击；beat 强调反复击打；kick 使用脚；punch 使用拳头；slap 通常用张开的手掌击打。",
    examples:[{en:"The ball hit the window.",zh:"球击中了窗户。",note:"hit 只说明目标受到击中，不限定动作方式。"},{en:"He punched the bag several times.",zh:"他用拳头击打沙袋好几次。",note:"punch 明确指出使用拳头。"}],
    forms:{
      "hit":{mechanism:"宽泛地表示物体或身体部位接触并撞击目标，可描述一次或多次击中。",pattern:"hit + 目标；hit A with B",en:"A branch hit the roof during the storm.",zh:"暴风雨期间，一根树枝撞到了屋顶。",note:"hit 的过去式和过去分词都是 hit；也可比喻表示产生影响。"},
      "strike":{mechanism:"表示有力地击打或撞击，语气通常比 hit 更正式，也常用于突然发生的冲击。",pattern:"strike + 目标；be struck by",en:"Lightning struck the tower.",zh:"闪电击中了塔楼。",note:"strike 也可表示罢工、突然想到或钟敲响，需结合语境。"},
      "beat":{mechanism:"表示反复、有节奏或持续地击打，突出重复动作。",pattern:"beat + 目标；beat on/against",en:"Rain beat against the windows.",zh:"雨点不断敲打着窗户。",note:"beat 的过去式是 beat，过去分词 beaten；常暗示多次击打。"},
      "kick":{mechanism:"使用脚或腿对目标施加冲击。",pattern:"kick + 目标；kick at + 目标",en:"He kicked the ball into the goal.",zh:"他把球踢进了球门。",note:"kick 强调脚部动作，也可用于 kick off 等引申表达。"},
      "punch":{mechanism:"使用握紧的拳头击打目标，通常是短促、有力的动作。",pattern:"punch + 目标；punch someone in + 身体部位",en:"The boxer punched the training pad.",zh:"拳击手击打了训练靶。",note:"punch 明确限定拳头；比 hit 的动作方式更具体。"},
      "slap":{mechanism:"通常用张开的手掌快速击打，声音或突然性可能比较突出。",pattern:"slap + 目标；slap A on B",en:"She slapped the table in frustration.",zh:"她气恼地拍了一下桌子。",note:"slap 可指打耳光，也可指拍打物体；常带突然、响亮的感觉。"}
    }
  },
  "推拉": {
    definition:"主体对物体施加力，使其远离自己、朝自己靠近、向上移动或沿表面拖动。核心是力的方向与物体的位移关系。",
    structure:"施力主体 → 对物体施加方向性力量 → 物体发生位移",
    focus:"是推离、拉近、向下压、向上抬，还是沿地面拖动或牵引。",
    context:"推门、拉抽屉、按按钮、举起物体、拖动家具、牵引车辆。",
    contrast:"push 施力使目标远离；pull 施力使目标靠近；press 强调向表面施压；lift 强调向上抬起；drag 强调克服摩擦沿表面拖动；draw 可表示拉动、牵引或把某物向某方向引来，语体和搭配更广。",
    examples:[{en:"Push the door gently.",zh:"轻轻推门。",note:"push 的力使门朝远离施力者的方向移动。"},{en:"She dragged the suitcase across the floor.",zh:"她把行李箱拖过地板。",note:"drag 突出物体沿表面移动，通常需要克服摩擦。"}],
    forms:{
      "push":{mechanism:"施加力量使目标远离施力者或朝指定方向移动。",pattern:"push + 目标 + 方向；push against",en:"He pushed the cart toward the exit.",zh:"他把手推车推向出口。",note:"push 也可用于 push a button，表示按下按钮。"},
      "pull":{mechanism:"施加力量使目标朝施力者或指定方向靠近。",pattern:"pull + 目标 + 方向；pull at/on",en:"Pull the handle to open the drawer.",zh:"拉把手打开抽屉。",note:"pull 与 push 的方向相反；也可表示吸引或拉动某种资源。"},
      "press":{mechanism:"对某个表面或按钮施加持续或集中的压力，不一定造成明显位移。",pattern:"press + 目标；press against/on",en:"Press the button to start the machine.",zh:"按下按钮启动机器。",note:"press 突出施压动作；与 push 相比，常强调接触面和压力。"},
      "lift":{mechanism:"使物体向上离开原支撑面，突出垂直方向的位移。",pattern:"lift + 目标；lift A off/from",en:"She lifted the box onto the shelf.",zh:"她把箱子抬到架子上。",note:"lift 强调向上抬起，不一定搬到远处。"},
      "drag":{mechanism:"拉动较重或不易移动的物体，使其沿地面或表面移动。",pattern:"drag + 目标 + across/along",en:"They dragged the table across the room.",zh:"他们把桌子拖过房间。",note:"drag 常暗示物体与表面摩擦或移动较费力。"},
      "draw":{mechanism:"表示拉、牵引或使某物向某方向移动，也可用于 draw attention 等抽象用法。",pattern:"draw + 目标 + toward/away；draw on",en:"The horse drew the cart along the road.",zh:"马拉着马车沿道路前行。",note:"draw 比 pull 更书面，且有绘画、吸引、提取等多种含义。"}
    }
  },
  "持握": {
    definition:"主体用手或其他部位抓住某物，使其保持在控制范围内，防止其掉落、移动或被夺走。不同表达区分一般拿着、牢牢抓紧、紧张攥住和突然夺取。",
    structure:"主体 → 手部接触目标 → 建立抓握 / 控制关系 → 保持或改变目标位置",
    focus:"是一般拿住、牢固抓紧、用力攥住，还是突然抓住并控制目标。",
    context:"拿工具、抓住把手、紧握物品、抓住机会、夺住移动中的对象。",
    contrast:"hold 是最通用的拿着或保持；grip 强调牢牢抓紧；grasp 强调有意识地抓住，也可指理解；clutch 强调紧张或用力攥住；seize hold of 强调迅速抓住并控制。",
    examples:[{en:"Hold the rail while going downstairs.",zh:"下楼时抓住扶手。",note:"hold 是一般性的持握，强调保持接触和控制。"},{en:"She clutched her bag tightly.",zh:"她紧紧攥着自己的包。",note:"clutch 通常带有紧张、害怕或用力的语感。"}],
    forms:{
      "hold (in the hand)":{mechanism:"表示用手拿着或保持某物，语义最宽泛，不特别强调力度。",pattern:"hold + 目标；hold A in one's hand",en:"He held a cup of coffee in one hand.",zh:"他一只手拿着一杯咖啡。",note:"hold 也可表示维持状态、容纳或举办活动。"},
      "grip":{mechanism:"强调牢固、有力地抓住，使目标不容易滑脱或移动。",pattern:"grip + 目标；grip A tightly",en:"She gripped the steering wheel with both hands.",zh:"她双手紧握方向盘。",note:"grip 突出握力和牢固程度，也可作名词表示抓握力。"},
      "grasp (in the hand)":{mechanism:"表示用手抓住目标，常带有明确抓取动作；也可比喻理解抽象概念。",pattern:"grasp + 目标；grasp A firmly",en:"He grasped the handle and pulled.",zh:"他抓住把手并向外拉。",note:"grasp a concept 表示理解概念，与物理抓握形成比喻延伸。"},
      "clutch":{mechanism:"表示紧紧攥住或抓住，常暗示紧张、害怕、急切或不愿放手。",pattern:"clutch + 目标；clutch at",en:"The child clutched his mother's hand.",zh:"孩子紧紧攥着母亲的手。",note:"比 hold 更强烈，常带情绪或紧迫感。"},
      "seize hold of":{mechanism:"表示迅速、有力地抓住某物并取得控制，常突出动作突然或果断。",pattern:"seize hold of + 目标",en:"She seized hold of the rope before it slipped away.",zh:"绳子滑走之前，她一把抓住了它。",note:"表达比 grasp 更强调突然抓牢；seize 也可表示夺取机会或权力。"}
    }
  },
  "切断": {
    definition:"通过切割、撕裂或劈开，使一个连续整体分离成两个或多个部分。不同表达区分使用工具切开、外力破坏、沿纤维撕开、分成部分或产生裂纹。",
    structure:"连续整体 → 施加切割 / 撕裂 / 劈裂力量 → 连接被破坏、整体分离",
    focus:"是用刀切、折断、用力撕开、分割成部分，还是使坚硬材料出现裂纹。",
    context:"切纸、折断树枝、撕开包装、分割区域、木材劈砍、材料开裂。",
    contrast:"cut 通常用锋利工具切开；break 强调使整体断裂；tear 强调拉扯导致撕裂；split 强调沿某条线分成部分；crack 强调出现裂纹但未必完全分离；chop 强调用较重工具短促劈砍。",
    examples:[{en:"Cut the paper into four equal pieces.",zh:"把纸切成四块相等的部分。",note:"cut 强调通过切割动作改变整体结构。"},{en:"The dry branch cracked under the weight.",zh:"干树枝在重压下裂开了。",note:"crack 表示出现裂纹，未必完全断成两截。"}],
    forms:{
      "cut":{mechanism:"用锋利工具或切割动作使材料分开、缩短或形成边界。",pattern:"cut + 目标 + into/from/with",en:"He cut the rope with a sharp knife.",zh:"他用锋利的刀切断了绳子。",note:"cut 的过去式和过去分词都是 cut；cut off 常表示切断连接或供应。"},
      "break":{mechanism:"通过力量、冲击或弯折使物体失去完整性，强调断裂结果。",pattern:"break + 目标；break into pieces",en:"The handle broke under pressure.",zh:"把手在压力下断裂了。",note:"break 不限定切割工具，也可用于打破规则、关系或记录。"},
      "tear":{mechanism:"通过拉扯或撕扯使材料沿纤维或薄弱处裂开。",pattern:"tear + 目标；tear A into pieces",en:"She tore the letter into small pieces.",zh:"她把信撕成了碎片。",note:"tear 作动词过去式 tore，过去分词 torn；tear paper 强调撕而非切。"},
      "split":{mechanism:"使一个整体沿某条线或按结构分成两个或多个部分。",pattern:"split + 目标 + into；split A from B",en:"They split the wood into smaller logs.",zh:"他们把木头劈成更小的木段。",note:"split 可表示物理分开，也可表示分摊费用或意见分裂。"},
      "crack":{mechanism:"使坚硬或脆性材料出现裂纹，通常不意味着完全断开。",pattern:"crack + 目标；目标 + crack",en:"The glass cracked when it hit the floor.",zh:"玻璃撞到地板时裂开了。",note:"crack 强调裂纹形成；若完全碎裂可用 shatter。"},
      "chop":{mechanism:"用刀、斧等较重工具快速、有力地劈砍，常用于食材或木材。",pattern:"chop + 目标 + into；chop down",en:"Chop the vegetables into small pieces.",zh:"把蔬菜切成小块。",note:"chop 常用于切块、砍倒树木；动作比 cut 更有劈砍感。"}
    }
  },
  "开合": {
    definition:"改变一个有开口、边界或封闭结构的物体，使其从封闭转为开放，或从开放转为封闭。重点是通道或边界的可进入状态变化。",
    structure:"物体当前开 / 闭状态 → 操作边界或机构 → 转为开放 / 封闭状态",
    focus:"是打开通道、关闭入口、把开口严密封住，还是解除锁定使其能够打开。",
    context:"开关门窗、打开容器、关闭设备、密封包装、解锁门或账户。",
    contrast:"open 表示打开或使其开放；close 是最通用的关闭；shut 常强调关严或动作完成；seal 强调密封、防止空气或液体通过；unlock 只表示解除锁定，不等于实际打开。",
    examples:[{en:"Open the window to let some fresh air in.",zh:"打开窗户，让新鲜空气进来。",note:"open 描述从封闭到开放的状态变化。"},{en:"Make sure the bottle is sealed tightly.",zh:"确保瓶子已经密封严实。",note:"seal 不只是关上，而是封住开口以防泄漏。"}],
    forms:{
      "open":{mechanism:"使原本关闭或受限的入口、容器、设备或活动变为开放。",pattern:"open + 目标；open up；be open to",en:"She opened the door quietly.",zh:"她轻轻地打开了门。",note:"open 可作动词或形容词；open up 还可表示开放、坦诚交流。"},
      "close":{mechanism:"使开口、通道或活动从开放状态转为关闭状态，语义中性。",pattern:"close + 目标；close down",en:"Please close the window before you leave.",zh:"离开前请关上窗户。",note:"close 可用于门窗、账户、会议和业务；close down 常指停业或关闭机构。"},
      "shut":{mechanism:"表示关上并使其处于关闭状态，常比 close 更强调动作完成或关严。",pattern:"shut + 目标；shut up/down",en:"He shut the gate behind him.",zh:"他在身后关上了大门。",note:"shut 的过去式和过去分词都是 shut；shut up 另有“闭嘴”等口语含义。"},
      "seal":{mechanism:"通过封口、封闭接缝或加密封物，使内部与外部隔绝，防止泄漏或进入。",pattern:"seal + 容器/开口；seal A with B",en:"Seal the envelope before mailing it.",zh:"寄出前把信封封好。",note:"seal 强调密封效果，不只是普通关上。"},
      "unlock":{mechanism:"解除锁具、密码或权限限制，使对象从锁定状态变为可开启或可访问。",pattern:"unlock + 目标；unlock A with B",en:"Use the code to unlock the phone.",zh:"使用密码解锁手机。",note:"unlock 不必然意味着门已经打开，只表示解除锁定。"}
    }
  },
  "摄入": {
    definition:"主体把食物、饮料或其他物质从外部引入身体内部。不同表达区分咀嚼进食、饮用液体、广义摄取、吞咽动作和大量快速进食。",
    structure:"外部物质 → 进入口腔 / 消化系统 → 被身体摄取",
    focus:"是一般吃东西、喝液体、广义摄取营养或物质、完成吞咽，还是大量快速吞食。",
    context:"日常饮食、营养摄取、服用药物、吞下食物或液体、描述动物进食。",
    contrast:"eat 强调吃固体食物或进食活动；drink 强调饮用液体；consume 是正式或广义的摄取；swallow 强调吞咽动作；devour 强调快速、贪婪或大量吃掉。",
    examples:[{en:"Try to eat more vegetables every day.",zh:"尽量每天多吃些蔬菜。",note:"eat 是日常进食的基本表达。"},{en:"The body needs water to function properly.",zh:"身体需要摄入水分才能正常运作。",note:"consume water 也可以，但日常语境 drink water 更自然。"}],
    forms:{
      "eat":{mechanism:"表示通过咀嚼和吞咽摄取食物，也可泛指进行一餐或进食活动。",pattern:"eat + 食物；eat at/in + 地点",en:"We usually eat dinner at seven.",zh:"我们通常七点吃晚饭。",note:"eat 强调食物摄取；eat up 常表示把食物吃完。"},
      "drink":{mechanism:"表示把液体送入口中并饮用，是摄取饮料和水的常用表达。",pattern:"drink + 液体",en:"Drink plenty of water during the day.",zh:"白天要多喝水。",note:"drink 也可作名词表示饮料；过去式 drank，过去分词 drunk。"},
      "consume":{mechanism:"正式或广义地表示摄取食物、饮料、药物或其他资源，也可表示消耗能源和时间。",pattern:"consume + 食物/资源/能源",en:"Adults should consume enough protein.",zh:"成年人应摄取足够的蛋白质。",note:"比 eat/drink 正式，常用于营养、医学、经济和资源讨论。"},
      "swallow":{mechanism:"表示通过喉部动作把食物、液体或物体咽下去，突出吞咽这一环节。",pattern:"swallow + 目标；swallow A whole",en:"She swallowed the tablet with water.",zh:"她用水把药片吞了下去。",note:"swallow 只描述吞咽，不等同于完整的进食过程。"},
      "devour":{mechanism:"表示迅速、大量或贪婪地吃掉食物，也可比喻快速读完或消耗。",pattern:"devour + 食物/书籍/内容",en:"The children devoured the pizza.",zh:"孩子们狼吞虎咽地吃掉了披萨。",note:"devour 带有强烈、快速或贪婪的语感，不是中性日常用词。"}
    }
  },
  "尝试": {
    definition:"主体为了实现某个目标而采取行动，但结果尚不确定。重点是投入行动去检验可行性，而不是已经成功。",
    structure:"目标 → 采取试探 / 努力行动 → 结果未知（成功或失败）",
    focus:"是一般试一试、正式尝试完成任务、寻求实现某事、持续努力，还是口语中试试看。",
    context:"尝试新方法、努力解决问题、试图联系某人、坚持达成目标、初次体验某活动。",
    contrast:"try 最通用；attempt 较正式，常用于有难度的任务；seek to 强调试图实现某结果；endeavor 强调认真努力，语气正式；strive 强调持续奋斗或竭力追求；have a go 是口语中的“试一试”。",
    examples:[{en:"We tried a different approach.",zh:"我们尝试了一种不同的方法。",note:"try 可用于一般尝试，语气不强调难度。"},{en:"The researchers attempted to reproduce the result.",zh:"研究人员尝试复现这一结果。",note:"attempt 较正式，常用于有明确目标和难度的行动。"}],
    forms:{
      "try":{mechanism:"最通用地表示采取行动检验是否可行，或努力做某事。",pattern:"try to do；try doing；try + 名词",en:"Try restarting the application.",zh:"试着重新启动这个应用。",note:"try to do 强调努力完成；try doing 常表示把某方法当作实验方案试一试。"},
      "attempt":{mechanism:"较正式地表示着手完成一项具有一定难度或风险的任务。",pattern:"attempt to do；attempt + 名词",en:"They attempted to cross the river at night.",zh:"他们试图在夜间渡河。",note:"attempt 常用于正式报告；attempt doing 不如 attempt to do 常见。"},
      "seek (to)":{mechanism:"表示试图实现某个目标，语气正式，突出目标导向。",pattern:"seek to do；seek + 名词",en:"The policy seeks to reduce inequality.",zh:"这项政策旨在减少不平等。",note:"seek to 常用于政策、研究和正式论述，不强调试验动作本身。"},
      "endeavor":{mechanism:"表示认真、持续地努力做某事，语气正式，强调付出努力。",pattern:"endeavor to do；endeavor + 名词",en:"We will endeavor to provide an accurate estimate.",zh:"我们将尽力提供准确估算。",note:"endeavor 可作名词或动词；英式拼写 endeavour。"},
      "strive":{mechanism:"表示持续而用力地追求某个目标或标准，强调奋斗和坚持。",pattern:"strive to do；strive for + 名词",en:"The team strives to improve reliability.",zh:"团队努力提高可靠性。",note:"strive 常与 to do 或 for a goal/standard 搭配。"},
      "have a go":{mechanism:"口语中表示亲自试一试，通常语气轻松，不强调正式计划。",pattern:"have a go (at + 名词/doing)",en:"I've never used this tool, but I'll have a go.",zh:"我从没用过这个工具，不过我试试看。",note:"常见于英式英语；美式英语可说 give it a try。"}
    }
  },
  "达成": {
    definition:"主体通过行动使目标、要求或预期结果成为现实。与尝试不同，达成突出目标已经实现，或至少成功完成了关键要求。",
    structure:"目标 / 标准 → 采取行动 → 达到目标、完成任务或实现结果",
    focus:"是实现目标、完成任务、达到标准、费力成功完成，还是设法做到原本困难的事。",
    context:"达成目标、完成项目、达到指标、取得成就、在困难条件下成功完成任务。",
    contrast:"achieve 强调通过努力取得重要结果；accomplish 强调把任务或工作完成；attain 强调达到某个水平、状态或目标；pull off 强调成功完成困难或令人意外的事情；bring off 强调成功实现复杂安排；manage to 强调在困难条件下最终做到。",
    examples:[{en:"The team achieved its annual target.",zh:"团队达成了年度目标。",note:"achieve 常搭配目标、结果、成功和成就。"},{en:"Despite the setbacks, they managed to finish on time.",zh:"尽管遭遇挫折，他们最终还是按时完成了。",note:"manage to 突出克服困难后成功做到。"}],
    forms:{
      "achieve":{mechanism:"表示通过努力、能力或行动取得目标、结果或成就。",pattern:"achieve + goal/result/success",en:"She achieved her goal of becoming a pilot.",zh:"她实现了成为飞行员的目标。",note:"achieve 常搭配抽象目标或成就，强调结果价值。"},
      "accomplish":{mechanism:"表示成功完成一项任务、工作或计划，突出任务被做完。",pattern:"accomplish + task/mission/goal",en:"We accomplished everything on the checklist.",zh:"我们完成了清单上的所有事项。",note:"accomplish 与 achieve 接近，但更常突出完成的工作或任务。"},
      "attain":{mechanism:"表示达到某个水平、状态、地位或标准，语气较正式。",pattern:"attain + level/status/standard",en:"The system attained a high level of accuracy.",zh:"该系统达到了较高的准确率。",note:"attain 突出到达一个目标水平，常用于能力、地位和标准。"},
      "pull off":{mechanism:"口语中表示成功完成一件困难、复杂或原本看似不容易实现的事。",pattern:"pull off + 任务/计划",en:"They pulled off an impressive comeback.",zh:"他们成功实现了一次令人惊叹的逆转。",note:"常带有“居然做成了”的惊讶或赞叹意味。"},
      "bring off":{mechanism:"表示成功完成一项复杂安排或高难度行动，语气比 pull off 稍正式或英式。",pattern:"bring off + 计划/任务",en:"The organizers brought off the event without a hitch.",zh:"组织者顺利办成了这场活动。",note:"强调成功组织或实现复杂事项，日常使用频率低于 pull off。"},
      "manage (to)":{mechanism:"表示在困难、限制或意外情况下最终做到某事，突出克服阻碍。",pattern:"manage to do；manage + 名词",en:"We managed to find a solution before the deadline.",zh:"我们最终在截止日期前找到了解决方案。",note:"manage to 后接动词原形；常隐含“并不容易，但做到了”。"}
    }
  },
  "失败": {
    definition:"目标没有实现，行动未达到预期结果，或计划未能按预定方式发生。失败既可能是主体努力后的结果，也可能是系统、设备或安排未能正常运作。",
    structure:"目标 / 预期 → 采取行动或启动计划 → 未达到目标 / 未按计划发生",
    focus:"是直接未成功、差一点没达到、错过机会、设备未正常触发，还是计划最终落空。",
    context:"项目失败、未达到指标、错失机会、系统故障、交易或安排未能完成。",
    contrast:"fail 是最通用的失败；fall short 强调没有达到目标或标准；miss 强调错过目标、机会或时间点；misfire 强调行动、计划或机制没有按预期产生效果；come to nothing 表示努力或计划最终没有成果；fall through 表示安排、交易或计划因故未能实现。",
    examples:[{en:"The experiment failed to produce consistent results.",zh:"这项实验未能产生一致的结果。",note:"fail to do 明确说明预期动作或结果没有实现。"},{en:"The deal fell through at the last minute.",zh:"这笔交易在最后一刻告吹了。",note:"fall through 常用于协议、计划和交易最终未能落实。"}],
    forms:{
      "fail":{mechanism:"最通用地表示未能达到目标、完成任务或正常发挥作用。",pattern:"fail to do；fail at/in + 任务",en:"The system failed to detect the error.",zh:"系统未能检测出这个错误。",note:"fail to do 表示没有做到；fail in/at 常说明失败的领域或任务。"},
      "fall short":{mechanism:"表示结果低于目标、要求或预期标准，突出差距而非彻底崩溃。",pattern:"fall short of + 目标/标准",en:"The results fell short of our expectations.",zh:"结果没有达到我们的预期。",note:"常与 expectations、target、standard、requirements 搭配。"},
      "miss":{mechanism:"表示没有命中、错过机会或未赶上某个时间点，重点是目标或窗口没有抓住。",pattern:"miss + target/opportunity/deadline",en:"We missed the deadline by two days.",zh:"我们晚了两天，错过了截止期限。",note:"miss 不一定意味着整个项目失败，也可只是错过某个节点。"},
      "misfire":{mechanism:"表示行动、计划、笑话或机制没有产生预期效果，像装置没有正常触发。",pattern:"计划/行动 + misfire；misfire as...",en:"The campaign misfired and damaged the brand.",zh:"这场宣传适得其反，损害了品牌。",note:"常强调结果与预期相反或行动没有奏效。"},
      "come to nothing":{mechanism:"表示努力、计划或希望最终没有带来任何成果，强调结果归零。",pattern:"努力/计划 + come to nothing",en:"Months of negotiations came to nothing.",zh:"数月的谈判最终毫无成果。",note:"比 fail 更像回顾一段努力后发现没有任何结果。"},
      "fall through":{mechanism:"表示已经安排或期待的计划、交易、协议最终未能实现，通常因某个环节出问题。",pattern:"计划/交易 + fall through",en:"Our travel plans fell through because of the storm.",zh:"由于暴风雨，我们的旅行计划泡汤了。",note:"常用于 deal、agreement、plan、arrangement；不用于一般技能表现失败。"}
    }
  }
});

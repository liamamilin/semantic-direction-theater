// Batch 02: Identity, attribution, appearance and persistence (subcategories 03-04).
window.DIRECTION_GUIDES = Object.assign(window.DIRECTION_GUIDES || {}, {
  "等同": {
    definition:"把两个名称、对象或概念判断为同一个对象，或在某个意义上具有完全相同的身份。重点是身份关系，而不是仅仅相似。",
    structure:"对象 A ↔ 对象 B → 身份相同 / 指称同一",
    focus:"是严格的同一身份、一般意义上的相同，还是强调两种说法最终指向同一事物。",
    context:"定义概念、核对身份、解释术语、指出两个名称指向同一对象。",
    contrast:"be 是最普通的系词判断；be identical with 强调完全相同，常用于正式比较；be the same as 是日常表达；be one and the same 强调两个表面不同的对象其实是同一个；be none other than 带有揭示或强调语气，意为“正是……本人/那个东西”。",
    examples:[
      {en:"The author of the report is Dr. Lee.",zh:"这份报告的作者是李博士。",note:"be 建立主语与身份说明之间的等同关系。"},
      {en:"The two records are one and the same person.",zh:"这两条记录指的是同一个人。",note:"one and the same 强调看似两条记录，实际指向同一身份。"}
    ],
    forms:{
      "be (=)":{mechanism:"用 be 将主语与身份、名称或定义连接起来，表达最基础的等同判断。",pattern:"A + be + B",en:"Dr. Chen is the project director.",zh:"陈博士是项目负责人。",note:"这里说明 Dr. Chen 的身份；be 的具体形式随主语和时态变化。"},
      "be identical with":{mechanism:"强调两个对象在相关身份或属性上完全一致，语气正式。",pattern:"A + be identical with + B",en:"The signature is identical with the one on the original document.",zh:"这个签名与原始文件上的签名完全一致。",note:"identical 比 similar 强，表达完全一致而非大致相像。"},
      "be the same as":{mechanism:"日常地指出两者相同，具体是身份相同还是内容相同由语境决定。",pattern:"A + be the same as + B",en:"Your answer is the same as mine.",zh:"你的答案和我的一样。",note:"常用于比较结果；same 通常与 the 连用。"},
      "be one and the same":{mechanism:"强调两个名称、描述或看似不同的对象实际上是同一个。",pattern:"A and B + be one and the same",en:"The two email addresses belong to one and the same account.",zh:"这两个邮箱地址属于同一个账户。",note:"常用于澄清身份或消除“两个对象”的误解。"},
      "be none other than":{mechanism:"以强调或揭示的语气指出某人/某物正是某个身份，常带惊讶或戏剧效果。",pattern:"主语 + be none other than + 身份",en:"The mysterious caller was none other than her brother.",zh:"那个神秘来电者竟然就是她的哥哥。",note:"none other than 有揭晓身份的语气，不是普通中性定义。"}
    }
  },
  "归类": {
    definition:"把某个对象放入一个类别、类型或制度分类之中。它不是说对象与类别完全相同，而是判断对象属于某个集合或满足某种分类标准。",
    structure:"待分类对象 → 按属性 / 标准判断 → 归入类别",
    focus:"分类依据是什么；是被认定为某类、符合资格，还是落入某个规则或分类范围。",
    context:"学术分类、法律归类、产品分类、判断某行为是否符合某项定义。",
    contrast:"be a 把对象直接归入某类；count as 表示在某种标准或语境下算作；qualify as 强调满足资格或条件；fall under 表示落入某规则、类别或管辖范围；be classed as 强调被某套分类体系正式归类。",
    examples:[
      {en:"A whale is a mammal, not a fish.",zh:"鲸是哺乳动物，不是鱼类。",note:"be a 直接把对象归入一个类别。"},
      {en:"The transaction falls under the new reporting rules.",zh:"这笔交易属于新报告规则的适用范围。",note:"fall under 强调对象落入规则的覆盖范围。"}
    ],
    forms:{
      "be (a)":{mechanism:"用 be + 名词类别直接说明对象属于哪一类。",pattern:"A + be + a/an + 类别名词",en:"A robin is a bird.",zh:"知更鸟是一种鸟。",note:"类别名词通常使用单数可数名词时要带 a/an。"},
      "count as":{mechanism:"表示按某种标准、规则或观点被算作某类，分类可能依赖语境。",pattern:"count as + 类别/结果",en:"For tax purposes, this payment counts as income.",zh:"从税务角度看，这笔款项算作收入。",note:"count as 强调“按某个口径算”，不一定是对象的本质身份。"},
      "qualify as":{mechanism:"表示达到某些条件，因此具备被归入某类或获得某资格的条件。",pattern:"qualify as + 身份/类别",en:"The course qualifies as professional training.",zh:"这门课程符合专业培训的认定条件。",note:"qualify 常隐含标准、门槛或资格要求。"},
      "fall under":{mechanism:"表示某对象被某类别、法律条款、规则或责任范围所涵盖。",pattern:"fall under + 类别/规则/管辖范围",en:"The case falls under federal jurisdiction.",zh:"此案属于联邦管辖范围。",note:"常用于制度、法律和分类体系，突出适用范围。"},
      "be classed as":{mechanism:"表示按照某个分类系统被归为某类，强调分类结果或既定标签。",pattern:"be classed as + 类别",en:"The material is classed as hazardous waste.",zh:"这种材料被归类为危险废物。",note:"被动语态突出分类结果，分类者可以不出现。"}
    }
  },
  "属性": {
    definition:"把某种性质、特征或状态归属于一个对象。与身份等同不同，属性判断说明对象“具有什么特点”，而不是“它是什么”。",
    structure:"对象 → 被观察 / 判断 → 具有某种性质或特征",
    focus:"是直接描述属性、经过验证后显现属性，还是指出对象由某些特征所标记或定义。",
    context:"描述人物性格、产品性能、材料性质、组织特征或研究对象的表现。",
    contrast:"be + adjective 是最直接的属性判断；prove to be 表示事实证明具有某性质；turn out to be 表示后来发现原来如此；be characterized by 强调典型特征；be marked by 强调某种显著特征或现象。",
    examples:[
      {en:"The material is highly resistant to heat.",zh:"这种材料非常耐热。",note:"be + 形容词直接陈述对象具有的性质。"},
      {en:"The period was marked by rapid technological change.",zh:"这一时期以技术快速变化为显著特征。",note:"be marked by 强调某个时期最突出的特征。"}
    ],
    forms:{
      "be (adj)":{mechanism:"通过系动词 be 将对象与形容词连接，直接陈述其性质、状态或评价。",pattern:"主语 + be + adjective",en:"The device is reliable.",zh:"这台设备很可靠。",note:"这是最基础的属性表达；形容词说明主语的性质。"},
      "prove to be":{mechanism:"经过证据、实践或检验后，结果证明对象具有某种属性或身份。",pattern:"prove to be + 名词/形容词",en:"The method proved to be effective.",zh:"事实证明这种方法有效。",note:"强调经过检验后得出的结果，而非一开始的主观判断。"},
      "turn out to be":{mechanism:"表示后来发现某人或某物原来具有某种属性或身份，常带有结果揭示意味。",pattern:"turn out to be + 名词/形容词",en:"The task turned out to be harder than expected.",zh:"这项任务结果比预想的更难。",note:"强调认知更新：实际情况与先前预期可能不同。"},
      "be characterized by":{mechanism:"指出某对象、时期或群体具有一组典型特征，适合较系统的描述。",pattern:"be characterized by + 特征/现象",en:"The region is characterized by a dry climate.",zh:"这个地区的典型特征是气候干燥。",note:"常用于学术或说明文，强调可概括的特征组合。"},
      "be marked by":{mechanism:"指出某对象或时期被某种突出特征、事件或现象所标记。",pattern:"be marked by + 显著特征",en:"Her career was marked by several major breakthroughs.",zh:"她的职业生涯以几次重大突破为标志。",note:"marked by 常强调某个显著、值得注意的特征。"}
    }
  },
  "充当": {
    definition:"某个实体在特定情境或系统中承担某种角色、用途或功能。重点不是它的固有身份，而是它在当前关系中发挥什么作用。",
    structure:"实体 A → 进入情境 / 系统 → 承担角色 B 或发挥功能 B",
    focus:"是正式担任角色、实际发挥作用，还是同时兼具另一种用途。",
    context:"人物担任职位、工具承担功能、材料被用作媒介、某物兼作第二种用途。",
    contrast:"serve as 强调承担某角色或功能；act as 强调在具体情境中扮演/发挥作用；function as 强调实际功能；work as 常用于职业或实际用途；double as 表示一物兼具两种用途。",
    examples:[
      {en:"She serves as the team's technical lead.",zh:"她担任团队的技术负责人。",note:"serve as 强调承担一个明确的角色或职责。"},
      {en:"The sofa doubles as a guest bed.",zh:"这张沙发还兼作客床。",note:"double as 明确表示同一物品具有第二种用途。"}
    ],
    forms:{
      "serve as":{mechanism:"表示正式或持续地承担某种职位、职责或功能。",pattern:"serve as + 角色/功能",en:"This document serves as proof of identity.",zh:"这份文件可作为身份证明。",note:"不只是临时动作，常表示在某体系中发挥稳定作用。"},
      "act as":{mechanism:"表示在某个具体场景中扮演某角色或发挥某种作用，未必是正式身份。",pattern:"act as + 角色/功能",en:"The guide acted as an interpreter during the visit.",zh:"访问期间，导游充当了口译员。",note:"强调情境中的角色行为。"},
      "function as":{mechanism:"从系统或用途角度说明某物实际起到什么功能，语气偏技术或说明性。",pattern:"function as + 功能",en:"The app functions as a digital notebook.",zh:"这款应用充当数字笔记本。",note:"强调功能实现，不一定涉及人的社会角色。"},
      "work as":{mechanism:"表示从事某职业，也可表示某物在实际使用中起到某种作用。",pattern:"work as + 职业/角色",en:"He works as a data analyst.",zh:"他是一名数据分析师。",note:"谈职业时 work as 是常用表达；不等同于正式任命。"},
      "double as":{mechanism:"表示一个对象除主要用途外，还兼有另一用途。",pattern:"double as + 第二用途",en:"The hallway doubles as a storage area.",zh:"这条走廊还兼作储物区。",note:"突出“一物两用”，通常不需要再解释第一用途。"}
    }
  },
  "体现": {
    definition:"某个具体对象、行为或案例把一种抽象性质、观念或典型模式表现出来。关系方向是从具体实例指向抽象特征：通过它，可以看见某种观念或品质。",
    structure:"具体对象 / 行为 / 案例 → 表现出 → 抽象性质 / 观念 / 典型模式",
    focus:"是承载某种品质、代表某个群体，还是成为某种特征的典型例证。",
    context:"用案例说明价值观、人物体现品质、作品表达理念、实例代表某种现象。",
    contrast:"embody 强调把抽象品质具体化地承载在自身之中；represent 强调代表、象征或呈现；personify 把抽象事物人格化，或说某人是某品质的化身；epitomize 强调是最典型、最浓缩的体现；typify 表示具有某类事物的典型特征；exemplify 强调作为例子展示某个原则或特征。",
    examples:[
      {en:"Her actions embody the values she talks about.",zh:"她的行动体现了她所倡导的价值观。",note:"embody 强调抽象价值观在具体行动中得到承载。"},
      {en:"This case exemplifies the risks of poor data quality.",zh:"这个案例体现了数据质量差所带来的风险。",note:"exemplify 把案例作为说明某种风险的具体例证。"}
    ],
    forms:{
      "embody":{mechanism:"使抽象品质、理念或原则在具体人物、行为或事物中得到体现，强调内在承载。",pattern:"embody + 品质/理念/原则",en:"The design embodies simplicity and practicality.",zh:"这种设计体现了简洁与实用。",note:"比 represent 更强调抽象特征成为对象自身的一部分。"},
      "represent":{mechanism:"代表、象征或呈现某个人、群体、观点或现象，强调指代关系。",pattern:"represent + 对象/观点/群体",en:"The blue line represents the average value.",zh:"蓝线代表平均值。",note:"语义范围很广，既可指象征，也可指代替某人发言。"},
      "personify":{mechanism:"把抽象品质表现为一个具体人物，或说某人极典型地体现某种品质。",pattern:"personify + 抽象品质",en:"She personifies courage in the face of adversity.",zh:"面对逆境时，她堪称勇气的化身。",note:"常带文学或修辞色彩，突出人格化、化身式体现。"},
      "epitomize":{mechanism:"表示某人或某物是某类特征最典型、最集中的代表。",pattern:"epitomize + 特征/时代/风格",en:"The building epitomizes modernist architecture.",zh:"这座建筑是现代主义建筑的典型代表。",note:"比 typify 更强调典型性和代表性达到高度集中。"},
      "typify":{mechanism:"表示某对象具有一类事物通常呈现的典型特征。",pattern:"typify + 某类特征/现象",en:"These villages typify rural life in the region.",zh:"这些村庄体现了该地区典型的乡村生活。",note:"强调典型特征，不一定是最极致或最完美的代表。"},
      "exemplify":{mechanism:"通过一个具体例子展示某种原则、特征或问题，使抽象内容变得可见。",pattern:"exemplify + 原则/特征/问题",en:"The experiment exemplifies the importance of careful controls.",zh:"这项实验说明了严格控制变量的重要性。",note:"常用于论证和教学，强调“用实例说明”。"}
    }
  },
  "意谓": {
    definition:"一个词语、符号、行为或事实指向某种意义、含义或实际结果。它关注表达与意义之间的关系，也可以说明某件事最终等同于什么后果。",
    structure:"词语 / 符号 / 行为 / 事实 → 指向或表达 → 意义 / 含义 / 结果",
    focus:"是语言上的词义、符号所指、行为暗含的意思，还是某事实际上意味着某种后果。",
    context:"解释词语含义、解读符号、说明行为暗示、把复杂事实归结为实际后果。",
    contrast:"mean 是最通用的“意思是/意味着”；signify 更强调符号或事实所表示的意义；denote 偏向明确指称或定义；amount to 表示实际上等同于某种结果或程度；come down to 强调归根结底的实质；spell 常用于 spell trouble/success 等，表示预示或意味着某种结果。",
    examples:[
      {en:"What does this symbol mean?",zh:"这个符号是什么意思？",note:"mean 询问符号所表达的意义。"},
      {en:"Ignoring the warning could spell disaster.",zh:"无视警告可能意味着灾难。",note:"spell disaster 是固定搭配，强调某行为预示严重后果。"}
    ],
    forms:{
      "mean":{mechanism:"表示词语、符号或行为所表达的意义，也可表示某事实带来的含义或后果。",pattern:"X means Y；mean (that) + 从句",en:"In this context, the word means 'freedom'.",zh:"在这个语境中，这个词的意思是“自由”。",note:"mean 是最通用的选择，既可问词义，也可推导事实含义。"},
      "signify":{mechanism:"表示某个符号、动作或事实传达某种意义，语气比 mean 更正式。",pattern:"signify + 意义；signify that + 从句",en:"A red light signifies danger.",zh:"红灯表示危险。",note:"常用于符号、信号、仪式或具有象征意义的行为。"},
      "denote":{mechanism:"明确指称某个概念、对象或类别，常用于术语、符号和定义。",pattern:"denote + 概念/对象",en:"The letter n denotes the sample size.",zh:"字母 n 表示样本量。",note:"denote 偏精确定义或指称，不强调情感联想。"},
      "amount to":{mechanism:"表示某行为或结果实质上等同于某种性质、程度或后果。",pattern:"amount to + 名词/动名词",en:"His silence amounted to an admission of guilt.",zh:"他的沉默实际上等于承认有罪。",note:"强调实质判断，常用于把行为归结为某种结果。"},
      "come down to":{mechanism:"表示复杂问题归根结底可以概括为某个核心因素或选择。",pattern:"come down to + 名词/动名词",en:"The decision comes down to cost and reliability.",zh:"这个决定归根结底取决于成本和可靠性。",note:"突出化繁为简后的核心，不是字面上的“下来”。"},
      "spell":{mechanism:"在固定搭配中表示某迹象预示或意味着某种结果，常接 trouble、success、disaster 等。",pattern:"spell + 结果名词",en:"A sudden drop in sales could spell trouble.",zh:"销售额突然下降可能预示麻烦。",note:"这里 spell 不是“拼写”，而是“预示、意味着”的用法。"}
    }
  },
  "表象": {
    definition:"某人或某物给观察者留下的外在印象或感官表现。表象是观察者能够看到、听到或感受到的样子，不必然等于对象的真实本质。",
    structure:"对象 → 通过外观 / 感官线索呈现 → 观察者形成印象",
    focus:"是看起来如何、给人的感觉如何，还是表面上似乎如此但真实情况未必如此。",
    context:"描述外观和感受、判断某事看似如何、说明某物闻起来或尝起来怎样。",
    contrast:"seem 表示根据现有信息形成的判断；appear 可表示看起来如此，也可表示出现；look 常依赖视觉外观；feel/smell/taste + adjective 分别表达触感/感受、气味和味道；pass for 表示被误认为或被当作某身份，强调他人认知。",
    examples:[
      {en:"The solution seems simple at first.",zh:"这个方案起初看起来很简单。",note:"seem 表达基于当前观察形成的印象，不保证事实如此。"},
      {en:"The old building still passes for a hotel.",zh:"这栋旧建筑看起来仍像一家酒店。",note:"pass for 表示它在外观或他人判断中被当作某种身份。"}
    ],
    forms:{
      "seem":{mechanism:"表示根据迹象、信息或主观感受看来如此，保留判断的不确定性。",pattern:"seem + adjective；seem to do；it seems that...",en:"He seems tired today.",zh:"他今天看起来很累。",note:"seem 描述印象，不等于断言对象真实状态一定如此。"},
      "appear (adj)":{mechanism:"表示从外在迹象看起来具有某种性质，语气略正式，也可表示显现。",pattern:"appear + adjective / appear to be + noun",en:"The results appear consistent.",zh:"结果看起来是一致的。",note:"appear 可用于报告中的审慎判断，避免把观察印象说成确定事实。"},
      "look":{mechanism:"从视觉外观形成印象，也可用于 look + adjective 描述人或物看起来怎样。",pattern:"look + adjective；look like + 名词",en:"You look exhausted.",zh:"你看起来筋疲力尽。",note:"look 更直接关联视觉线索；look like 后接名词短语。"},
      "feel (adj)":{mechanism:"表达触觉或主观感受呈现出的性质，主语可以是人，也可以是被触摸的物体。",pattern:"feel + adjective",en:"The fabric feels soft.",zh:"这种布料摸起来很柔软。",note:"feel + 形容词描述感受，不要与 feel like + 名词/动名词混淆。"},
      "smell (adj)":{mechanism:"通过嗅觉描述某物散发出的气味特征。",pattern:"smell + adjective；smell of + 名词",en:"The kitchen smells wonderful.",zh:"厨房闻起来香极了。",note:"smell + 形容词描述气味性质；smell of 后面通常接气味来源。"},
      "taste (adj)":{mechanism:"通过味觉描述食物或饮料呈现出的味道。",pattern:"taste + adjective；taste of + 名词",en:"The soup tastes salty.",zh:"这汤尝起来很咸。",note:"taste 作系动词时后接形容词，不用副词 salty。"},
      "pass for":{mechanism:"表示某人或某物在外观、表现或他人判断中被误认为另一身份或类别。",pattern:"pass for + 身份/类别",en:"With the right lighting, the replica could pass for the original.",zh:"在合适的灯光下，这个复制品几乎能以假乱真。",note:"常带有“被当作、冒充得像”的意味，不代表真实身份相同。"}
    }
  },
  "保持": {
    definition:"某个主体或状态在变化压力下继续维持原有位置、性质或状态。重点是没有发生预期中的改变，或主体主动让某种状态持续下去。",
    structure:"主体 / 状态 → 面临时间或变化 → 继续维持原状",
    focus:"是状态自然延续、主动保持某性质，还是留在原地不动。",
    context:"保持安静或健康、维持某种状态、在变化中仍然不变、留在原地。",
    contrast:"remain 强调继续处于某状态；stay 常用于维持状态或留在某处，语气更日常；keep + adjective 强调主动维持某种性质；continue to be 强调状态持续；stay put 明确表示留在原地、不移动。",
    examples:[
      {en:"The door remained open all night.",zh:"门整晚都保持着打开的状态。",note:"remain 强调状态持续，没有说明是谁主动维持。"},
      {en:"Please stay put until help arrives.",zh:"请待在原地，直到救援到来。",note:"stay put 强调不要移动，常用于指令。"}
    ],
    forms:{
      "remain":{mechanism:"表示经过一段时间或某种变化后，主体仍处于原来的状态或位置。",pattern:"remain + adjective/noun/preposition phrase",en:"The cause of the failure remains unclear.",zh:"故障原因仍然不清楚。",note:"remain 常用于正式说明，强调状态持续而未改变。"},
      "stay":{mechanism:"表示继续处于某状态或某地点，语气较日常，也可带有主动维持意味。",pattern:"stay + adjective / stay in/at + 地点",en:"Stay calm and follow the instructions.",zh:"保持冷静并遵循指示。",note:"stay calm 是常见搭配，强调主体维持某种状态。"},
      "keep (adj)":{mechanism:"表示使自己或某物持续保持某种性质，常含有主动控制或努力维持的意味。",pattern:"keep + adjective",en:"Keep the room clean.",zh:"保持房间整洁。",note:"keep 可作使役性动词，后面的形容词描述被维持的状态。"},
      "continue to be":{mechanism:"明确表达某种身份或性质继续成立，突出时间上的延续。",pattern:"continue to be + 名词/形容词",en:"The issue continues to be important.",zh:"这个问题仍然很重要。",note:"比 remain 更显式地表达持续过程，常用于说明文。"},
      "stay put":{mechanism:"表示留在当前地点、不移动，通常用于提醒、命令或描述不改变位置。",pattern:"stay put",en:"The children were told to stay put.",zh:"孩子们被告知待在原地不要动。",note:"put 在这里不是“放置”的普通含义；stay put 是固定表达。"}
    }
  }
});

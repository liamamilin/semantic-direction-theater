// Batch 04: States, changes and phases (subcategories 05-07).
window.DIRECTION_GUIDES = Object.assign(window.DIRECTION_GUIDES || {}, {
  "处于": {
    definition:"说明一个主体在某个时间点处于某种状态、条件或情境之中。重点不是状态如何产生，而是把主体与当前状态联系起来。",
    structure:"主体 → 在特定时间 / 条件下 → 处于某种状态",
    focus:"是客观描述状态、强调主体发现自己身处某种处境，还是说明某种具体条件。",
    context:"描述人的处境、设备运行状态、组织条件、环境状况和事件发生时的情形。",
    contrast:"be in a state of 强调处于某种状态；find oneself 表示发现自己处于某种处境，常带意外意味；end up in 强调经过一连串过程后最终落入某种状态；be in a condition of 偏正式，强调具体条件或状况。",
    examples:[
      {en:"The system is in a state of constant change.",zh:"系统处于持续变化的状态。",note:"be in a state of 把 change 描述为主体当前所处的状态。"},
      {en:"After the argument, he found himself in an awkward position.",zh:"争论过后，他发现自己处于尴尬的处境。",note:"find oneself 突出主体意识到自己已经身处某种情境。"}
    ],
    forms:{
      "be in a state of":{mechanism:"用 state of 将抽象名词包装成一种状态，再说明主体处于其中。",pattern:"主语 + be in a state of + 名词",en:"The country is in a state of emergency.",zh:"这个国家处于紧急状态。",note:"适合搭配 confusion、transition、decline、emergency 等抽象状态名词。"},
      "find oneself":{mechanism:"表示主体发现自己处于某个位置、状态或处境中，常暗示结果并非事先计划。",pattern:"find oneself + 介词短语/形容词/doing",en:"I found myself working late every night.",zh:"我发现自己每晚都在加班。",note:"find oneself 不只是“找到自己”，而是意识到自己已经处于某种情形。"},
      "end up in":{mechanism:"强调经过某些行为或事件后，主体最终进入某种状态或处境。",pattern:"end up in + 名词状态/地点",en:"A small disagreement ended up in a serious dispute.",zh:"一次小分歧最终演变成了严重争端。",note:"end up in 突出最终结果；过程可能曲折，也可能出乎预料。"},
      "be in a condition of":{mechanism:"较正式地描述主体处于某种具体条件或状况之下。",pattern:"be in a condition of + 名词",en:"The building is in a condition of disrepair.",zh:"这栋建筑处于失修状态。",note:"常用于技术、法律或正式描述；日常表达通常更简洁。"}
    }
  },
  "持续": {
    definition:"某种状态、活动或影响在一段时间内没有消失或中断。重点是时间上的延展，可以强调持续存在、经受压力、停留不去或拖延过久。",
    structure:"状态 / 活动开始 → 时间向前推进 → 状态仍然存在或活动仍未结束",
    focus:"是中性地持续、艰难地维持、短暂徘徊不去，还是拖得太久。",
    context:"症状持续、传统延续、困难经受时间考验、气味或情绪挥之不去、会议拖延。",
    contrast:"persist 强调持续存在，常带有问题或阻力仍未消除的意味；endure 强调经受时间、痛苦或压力；linger 表示不愿或未能迅速消散；abide 常见于 abide by（遵守），表示持续存在时较文学化；drag on 带有过长、令人厌烦的评价；last 是最中性的持续时长表达。",
    examples:[
      {en:"The symptoms persisted for several weeks.",zh:"这些症状持续了好几个星期。",note:"persist 强调症状没有消失，常用于问题或不利状态。"},
      {en:"The meeting dragged on well into the evening.",zh:"会议拖拖拉拉地持续到了晚上很晚。",note:"drag on 不只是持续，还暗示时间过长、让人疲惫。"}
    ],
    forms:{
      "persist":{mechanism:"表示某现象、问题或状态持续存在，尽管可能有消除它的压力或努力。",pattern:"persist (for...)；persist in doing",en:"The error persists even after the update.",zh:"更新之后，这个错误仍然存在。",note:"persist in doing 还可表示坚持做某事；与“持续存在”用法要区分。"},
      "endure":{mechanism:"强调经受时间、困难、痛苦或压力而持续，常带有坚韧或艰难意味。",pattern:"endure + 时间/困难；endure for...",en:"The old bridge has endured for centuries.",zh:"这座古桥已经历数百年而依然存在。",note:"endure 可表示持续，也可表示忍受痛苦；语义核心是经受考验。"},
      "linger":{mechanism:"表示某物在通常应当消失之后仍停留一段时间，常用于气味、声音、记忆、情绪和影响。",pattern:"linger (in/on/over...)",en:"The smell of smoke lingered in the room.",zh:"房间里仍残留着烟味。",note:"linger 突出“不立即消散”，常有挥之不去的感觉。"},
      "abide":{mechanism:"表示持续存在或停留的较文学化用法；现代英语更常见的是 abide by，意为遵守。",pattern:"abide (in/with...)；abide by + 规则",en:"The memory of that day still abides with her.",zh:"那一天的记忆仍留在她心中。",note:"作为“持续存在”较书面或文学化，日常表达通常用 remain 或 stay。"},
      "drag on":{mechanism:"表示某活动或过程持续得过久，通常带有令人厌烦、进展缓慢的负面评价。",pattern:"活动/过程 + drag on",en:"The negotiations dragged on for months.",zh:"谈判拖拖拉拉地持续了几个月。",note:"drag on 自带“拖延过久”的评价，不是所有持续场景都适用。"},
      "last on":{mechanism:"last 通常直接表示持续某段时间；last on 并非表达持续的通用固定搭配，具体使用需看语境。",pattern:"last + 时间；last through + 时段",en:"The battery lasts for two days.",zh:"这块电池能续航两天。",note:"学习“持续”时优先掌握 last；不要把 last on 当作 last 的常规替代形式。"}
    }
  },
  "转变": {
    definition:"一个对象从原有形式、性质、结构或状态转为另一种形式。与单纯状态描述不同，转变突出前后差异以及变化过程。",
    structure:"原状态 A → 变化过程 / 作用 → 新状态 B",
    focus:"是一般改变、局部调整、方向或立场转移、转换用途，还是整体性质发生深刻变化。",
    context:"改变计划、调整参数、立场转向、把一种材料转化为另一种材料、组织或系统转型。",
    contrast:"change 是最宽泛的改变；alter 强调对既有对象作部分修改；shift 突出位置、重心、方向或立场转移；convert into 强调转化为另一用途或形式；transform 强调整体或深层变化；turn into 常用于结果明显的转化，语气较日常。",
    examples:[
      {en:"The company transformed its business model.",zh:"这家公司转变了自己的商业模式。",note:"transform 强调整体经营方式发生了显著变化。"},
      {en:"Public opinion shifted after the announcement.",zh:"公告发布后，公众舆论发生了转向。",note:"shift 突出观点或重心从一个方向转到另一个方向。"}
    ],
    forms:{
      "change":{mechanism:"最宽泛地表示对象在性质、状态、行为或形式上发生不同，可及物也可不及物。",pattern:"change (from A to B)；change + 宾语",en:"We need to change the way we collect data.",zh:"我们需要改变收集数据的方式。",note:"change 不说明变化幅度；具体变化方向可用 from...to... 表示。"},
      "alter":{mechanism:"表示对既有对象作修改或调整，通常保留对象的基本身份或框架。",pattern:"alter + 对象；alter from A to B",en:"The architect altered the original design.",zh:"建筑师修改了原始设计。",note:"alter 常指局部或有针对性的修改，不一定是彻底转型。"},
      "shift":{mechanism:"表示位置、注意力、重心、态度或方向从一处转移到另一处。",pattern:"shift from A to B；shift toward + 方向",en:"The discussion shifted from cost to quality.",zh:"讨论重点从成本转向了质量。",note:"shift 常搭配 focus、attention、priority、position、attitude 等。"},
      "convert (into)":{mechanism:"表示把对象转换成另一种用途、形式、系统或状态，常涉及功能或类别改变。",pattern:"convert A into B；convert to + 系统/形式",en:"They converted the warehouse into apartments.",zh:"他们把仓库改造成了公寓。",note:"convert into 强调转换后的用途或类别；convert to 常表示改用某体系。"},
      "transform":{mechanism:"表示对象在形态、性质、结构或功能上发生显著、深层或整体变化。",pattern:"transform A into B；A transform into B",en:"Digital tools have transformed the industry.",zh:"数字工具已经改变了这个行业的面貌。",note:"transform 的变化幅度通常比 alter 大，常暗示结构性变化。"},
      "turn into":{mechanism:"表示某物变成另一种事物或状态，常用于直观、明显的变化结果。",pattern:"turn into + 名词；turn A into B",en:"The discussion turned into an argument.",zh:"讨论变成了争吵。",note:"turn into 常用于日常叙述，突出结果；也可用于把 A 变成 B。"}
    }
  },
  "成为": {
    definition:"主体逐渐或在某个节点获得新的身份、性质或状态。它强调变化后的归属：原来不是这样，现在变成这样。",
    structure:"主体原有状态 → 变化 / 发展 / 转折 → 新身份或新性质",
    focus:"是身份或性质发生变化、逐渐呈现某种特征、状态突然转为另一种，还是最终落到某个结果。",
    context:"职业身份变化、年龄或天气变化、逐渐变得成熟、结果最终成为某种局面。",
    contrast:"become 是最通用的“成为”；get + adjective 常用于口语，突出状态变化；grow + adjective 强调逐渐发展；turn + adjective 常表示明显或阶段性转变；come to be 较正式，强调逐渐形成某种状态；end up 强调过程后的最终结果。",
    examples:[
      {en:"She became a leading researcher in the field.",zh:"她成为了该领域的领军研究者。",note:"become 直接连接主体与新身份。"},
      {en:"The sky grew darker as the storm approached.",zh:"随着暴风雨临近，天空逐渐暗了下来。",note:"grow darker 强调性质逐步变化。"}
    ],
    forms:{
      "become":{mechanism:"中性地表示主体获得新的身份、性质或状态，适用于正式和日常语境。",pattern:"become + 名词/形容词",en:"The small project became a successful business.",zh:"这个小项目后来发展成了一门成功的生意。",note:"become 后可接名词身份或形容词状态；过去式 became，过去分词 become。"},
      "get (adj)":{mechanism:"口语中表示进入某种状态，强调状态变化而不是静态属性。",pattern:"get + adjective",en:"It's getting cold outside.",zh:"外面正在变冷。",note:"get tired/angry/better 等搭配常见；正式写作中可根据语气换成 become。"},
      "grow (adj)":{mechanism:"表示某种性质逐渐增强或形成，突出自然、渐进的发展过程。",pattern:"grow + adjective",en:"He grew increasingly confident.",zh:"他逐渐变得越来越自信。",note:"常与 older、stronger、closer、confident 等表示渐进变化的词搭配。"},
      "turn (adj)":{mechanism:"表示主体转入一种明显的新状态，常用于颜色、天气、情绪或年龄变化。",pattern:"turn + adjective",en:"The leaves turn yellow in autumn.",zh:"树叶在秋天变黄。",note:"turn 常突出状态切换或可观察的变化结果。"},
      "come to be":{mechanism:"较正式地表示某种状态或关系逐渐形成、最终成为事实。",pattern:"come to be + 名词/形容词；how/why + ... came to be",en:"The region came to be known as the Silicon Valley of the north.",zh:"这个地区后来被称为北方的硅谷。",note:"常用于历史叙述，强调某种身份或认知如何逐渐形成。"},
      "end up":{mechanism:"表示经过一系列过程后最终处于某种状态、身份或结果，常带有结果出乎预料的意味。",pattern:"end up + adjective/noun/doing/in...",en:"We ended up working together.",zh:"我们最后竟然一起工作了。",note:"end up 描述最终落点，不等于变化过程本身。"}
    }
  },
  "增加": {
    definition:"数量、程度、规模、频率或强度向更高水平变化。既可以描述数值上升，也可以描述范围扩张或压力逐渐累积。",
    structure:"原有数量 / 程度 → 向上变化 → 更高数量 / 更大规模 / 更强程度",
    focus:"是数值增加、水平上升、规模扩张，还是压力或问题不断累积。",
    context:"人口和价格变化、业务增长、范围扩大、压力累积、趋势上升。",
    contrast:"increase 是最通用的增加；rise 常描述数值或水平上升，通常不带宾语；grow 强调逐渐增长；expand 强调范围、规模或容量扩张；mount 常用于压力、债务、证据或问题不断累积；go up 是口语化的上升表达。",
    examples:[
      {en:"The number of users increased by 20 percent.",zh:"用户数量增加了 20%。",note:"increase by 表示增加的幅度；increase to 表示增加到的最终数值。"},
      {en:"Pressure mounted as the deadline approached.",zh:"随着截止日期临近，压力越来越大。",note:"mount 强调压力逐步积累、不断加重。"}
    ],
    forms:{
      "increase":{mechanism:"中性地表示数量、程度或强度变大，可及物也可不及物。",pattern:"increase by + 幅度；increase to + 终值；increase + 宾语",en:"Costs increased by 8 percent this year.",zh:"今年成本增加了 8%。",note:"by 表示变化量，to 表示变化后的水平，二者不可混淆。"},
      "rise":{mechanism:"表示数值、水平或位置向上变化，常作不及物动词。",pattern:"rise (from A to B)；rise by/to",en:"Temperatures rose sharply overnight.",zh:"气温一夜之间大幅上升。",note:"rise 通常不直接带宾语；raise 才常表示“使某物上升”。"},
      "grow":{mechanism:"表示数量、规模或程度逐渐增长，常强调一段时间内的发展。",pattern:"grow (by/to/from...)；grow + adjective",en:"The audience grew steadily over six months.",zh:"观众人数在六个月里稳步增长。",note:"grow 常突出渐进过程，也可用于 grow stronger 等性质变化。"},
      "expand":{mechanism:"表示范围、容量、业务或活动规模向外扩张，突出覆盖面或空间变大。",pattern:"expand (into/to/by...)；expand + 宾语",en:"The company plans to expand into Europe.",zh:"公司计划把业务扩展到欧洲。",note:"expand 不只表示数字变大，也强调范围、边界或容量扩展。"},
      "mount":{mechanism:"表示压力、债务、证据、问题或成本逐渐累积并变得更大。",pattern:"压力/数量 + mount；mount up",en:"Evidence against the suspect continued to mount.",zh:"针对嫌疑人的证据不断增加。",note:"mount 常带有累积、加重的语感，常见于抽象负担或证据。"},
      "go up":{mechanism:"口语化地表示价格、数量、水平或温度上升。",pattern:"go up (by/to...)；名词 + go up",en:"Rent has gone up again.",zh:"房租又涨了。",note:"适合日常对话；正式报告中可优先用 increase 或 rise。"}
    }
  },
  "减少": {
    definition:"数量、程度、规模、频率或强度向更低水平变化。减少可以是数值下降、体积收缩、影响减弱或整体规模缩小。",
    structure:"原有数量 / 程度 → 向下变化 → 更低数量 / 更小规模 / 更弱程度",
    focus:"是数量下降、趋势衰退、尺寸收缩、影响减弱，还是口语中简单说变少。",
    context:"成本下降、人口减少、经济衰退、衣物缩水、噪声或影响减弱。",
    contrast:"decrease 是最通用的减少；fall 常描述数值或水平下降；decline 常用于趋势、质量、数量或状况逐渐下滑；shrink 强调尺寸、规模或范围收缩；diminish 强调程度、重要性或影响逐渐减弱；go down 是口语化的下降表达。",
    examples:[
      {en:"The error rate decreased from 5 percent to 2 percent.",zh:"错误率从 5% 降到了 2%。",note:"decrease from...to... 同时给出原水平和新水平。"},
      {en:"The influence of the old policy gradually diminished.",zh:"旧政策的影响逐渐减弱。",note:"diminish 强调影响力或程度变小，不一定是可计数数量。"}
    ],
    forms:{
      "decrease":{mechanism:"中性地表示数量、程度或强度变小，可及物也可不及物。",pattern:"decrease by + 幅度；decrease to + 终值；decrease + 宾语",en:"The number of complaints decreased by half.",zh:"投诉数量减少了一半。",note:"by 表示减少幅度，to 表示减少后的最终水平。"},
      "fall":{mechanism:"表示数值、水平或位置向下变化，常作不及物动词。",pattern:"fall (from A to B)；fall by/to",en:"Sales fell sharply in the final quarter.",zh:"最后一个季度销售额大幅下降。",note:"fall 常用于价格、销量、温度、比例等；过去式 fell，过去分词 fallen。"},
      "decline (in amount)":{mechanism:"表示数量、质量、状况或趋势逐渐下滑，常带有持续衰退的意味。",pattern:"decline (by/to/from...)；a decline in + 名词",en:"There has been a decline in demand.",zh:"需求出现了下降。",note:"decline 可作动词或名词；用于数量变化时常见 a decline in demand。"},
      "shrink":{mechanism:"表示尺寸、体积、范围或规模收缩，也可表示数量减少。",pattern:"shrink (from A to B)；shrink by...",en:"The market shrank considerably last year.",zh:"去年市场规模大幅收缩。",note:"shrink 常有“缩小、收缩”的空间感；衣物缩水也用 shrink。"},
      "diminish":{mechanism:"表示程度、重要性、影响、价值或强度逐渐减弱。",pattern:"diminish；diminish + 宾语",en:"Nothing can diminish her achievement.",zh:"没有什么能够削弱她的成就。",note:"比 decrease 更常突出抽象程度或影响力减弱。"},
      "go down":{mechanism:"口语化地表示数量、价格、水平或强度下降。",pattern:"go down (by/to...)；名词 + go down",en:"Fuel prices went down last month.",zh:"上个月燃油价格下降了。",note:"适合日常表达；正式分析可用 decrease、fall 或 decline。"}
    }
  },
  "陷入": {
    definition:"主体从原本状态进入一种新的、通常不理想或难以控制的状态。它突出状态边界被跨越，以及主体进入其中后的处境。",
    structure:"原状态 → 触发事件 / 过程 → 进入某种状态或困境",
    focus:"是突然掉入、逐渐滑入、深陷其中，还是进入一个新的习惯或稳定状态。",
    context:"陷入困境、债务、沉默、混乱、睡眠或某种习惯状态。",
    contrast:"fall into 常表示进入某种状态，可能带有意外或失控意味；lapse into 强调从较好状态退回较差状态或不自觉进入某状态；sink into 突出逐渐加深、越陷越深；get into 常用于日常的进入状态或卷入麻烦；settle into 强调逐渐适应并稳定进入一种状态或节奏。",
    examples:[
      {en:"The company fell into financial difficulty.",zh:"这家公司陷入了财务困境。",note:"fall into 突出从正常经营状态进入困难状态。"},
      {en:"After a few weeks, she settled into a new routine.",zh:"几周后，她逐渐适应并进入了新的日常节奏。",note:"settle into 不一定负面，强调进入并适应一种稳定状态。"}
    ],
    forms:{
      "fall into":{mechanism:"表示主体进入某种状态、类别或情境，常暗示变化发生得较突然或并非完全有意。",pattern:"fall into + 状态/类别",en:"The project fell into chaos after the manager left.",zh:"经理离开后，项目陷入了混乱。",note:"可用于 fall into a trap/category/habit 等不同语义，具体看宾语。"},
      "lapse into":{mechanism:"表示从原有状态滑回另一状态，常指从清醒、活跃或良好状态退回沉默、睡眠、混乱等。",pattern:"lapse into + 状态",en:"The room lapsed into silence.",zh:"房间里渐渐陷入沉默。",note:"lapse 常暗示状态变化不是主动决定，或原状态未能维持。"},
      "sink into":{mechanism:"突出逐渐、越来越深地进入某种状态，常用于绝望、债务、沉思、舒适状态等。",pattern:"sink into + 状态/物理空间",en:"He sank into a deep depression.",zh:"他逐渐陷入了深度抑郁。",note:"sink 带有向下、深入的意象，强调状态加深。"},
      "get into":{mechanism:"日常地表示进入某种状态、习惯或情境，也可表示卷入麻烦。",pattern:"get into + 状态/习惯/麻烦",en:"He got into trouble for missing the deadline.",zh:"他因为错过截止日期而惹上了麻烦。",note:"get into 语义范围广，既可中性也可负面，依宾语判断。"},
      "settle into":{mechanism:"表示逐渐进入并适应某种新的生活、工作或心理状态，最后变得稳定。",pattern:"settle into + 状态/环境/节奏",en:"The team settled into a productive rhythm.",zh:"团队逐渐进入了高效的工作节奏。",note:"settle into 强调适应和稳定，不是单纯突然进入。"}
    }
  },
  "摆脱": {
    definition:"主体从原本束缚、困扰或限制自己的状态中脱离出来。它突出离开某种状态或负担，并重新获得自由、控制或新的空间。",
    structure:"主体处于受限状态 → 采取行动 / 发生变化 → 脱离限制并进入新的状态",
    focus:"是突然摆脱、打破束缚、从某处显现出来、自然成长到不再需要，还是甩掉具体负担。",
    context:"摆脱坏习惯、突破限制、从困境中脱身、摆脱旧观念、长大后不再需要某物。",
    contrast:"snap out of 强调迅速从消极心理状态中清醒过来；break out of 强调突破封锁、惯例或束缚；emerge from 强调从某环境或状态中显现、走出；grow out of 表示随着成长自然不再需要某习惯或兴趣；shake off 强调主动甩掉困扰、疾病、疲惫或负面影响。",
    examples:[
      {en:"She finally broke out of the cycle of debt.",zh:"她终于摆脱了债务循环。",note:"break out of 突出突破一个反复限制自己的结构。"},
      {en:"He shook off the cold and returned to training.",zh:"他摆脱了感冒，重新开始训练。",note:"shake off 常搭配 illness、fatigue、fear 等困扰。"}
    ],
    forms:{
      "snap out of":{mechanism:"表示迅速从消极、恍惚或不理性的心理状态中恢复清醒，常带有催促意味。",pattern:"snap out of + 心理状态",en:"You need to snap out of this negative thinking.",zh:"你得赶快摆脱这种消极思维。",note:"常用于情绪、幻想或消沉状态，不适合表示摆脱实体障碍。"},
      "break out of":{mechanism:"表示打破限制、封锁、惯例或循环，从受约束状态中突破出来。",pattern:"break out of + 限制/模式/地点",en:"The team broke out of its old routine.",zh:"团队打破了原有的工作惯例。",note:"break out of 强调突破边界，常用于制度、模式、牢笼或困局。"},
      "emerge from":{mechanism:"表示从某环境、阶段或状态中出来并显现，重点是走出后的出现，不一定强调主动挣脱。",pattern:"emerge from + 地点/状态/阶段",en:"The economy emerged from recession slowly.",zh:"经济逐步走出了衰退。",note:"emerge from 可描述自然过程或阶段结束，语气比 break out of 中性。"},
      "grow out of":{mechanism:"表示随着年龄、经验或发展自然不再具有某种习惯、兴趣或需要。",pattern:"grow out of + 习惯/兴趣/衣物",en:"Most children grow out of that fear.",zh:"大多数孩子长大后会自然摆脱那种恐惧。",note:"不是主动强行戒除，而是发展到不再需要或不再适合。"},
      "shake off":{mechanism:"表示通过努力把困扰、负担、疾病或负面影响甩掉，带有主动摆脱的动作感。",pattern:"shake off + 困扰/疾病/负担",en:"She struggled to shake off the feeling of guilt.",zh:"她努力摆脱内疚感。",note:"常用于 shake off a cold/fatigue/fear；突出摆脱过程可能需要努力。"}
    }
  },
  "开始": {
    definition:"某项活动、事件或过程从尚未发生转为正式启动。重点是时间边界：此前没有进行，现在进入进行阶段。",
    structure:"未开始 → 启动动作 / 起点 → 活动或过程进入进行状态",
    focus:"是一般开始、正式启动、着手处理，还是让一个过程真正运转起来。",
    context:"开始工作、项目启动、会议开幕、着手解决问题、流程开始运作。",
    contrast:"begin 和 start 都是通用开始；commence 更正式，常用于仪式或程序；set about 强调着手做某项任务；get under way 强调活动或过程已经启动并开始推进。",
    examples:[
      {en:"The meeting begins at nine.",zh:"会议九点开始。",note:"begin 中性地标记活动的起点。"},
      {en:"The team set about solving the problem immediately.",zh:"团队立即着手解决这个问题。",note:"set about 强调开始投入具体工作。"}
    ],
    forms:{
      "begin":{mechanism:"中性地表示活动或过程进入开始阶段，语气稍正式于 start，但二者大量场景可互换。",pattern:"begin to do / begin doing；begin with",en:"The course begins next Monday.",zh:"课程下周一开始。",note:"begin 可接 to do 或 doing；描述事件时间点时可直接接时间。"},
      "start":{mechanism:"表示启动活动、机器或过程，是日常使用最广泛的开始表达之一。",pattern:"start to do / start doing；start + 名词",en:"Let's start with the first question.",zh:"我们从第一个问题开始吧。",note:"start 还可表示使机器运转；begin 通常不用于 start the engine 这类语境。"},
      "commence":{mechanism:"正式地表示活动、程序或仪式开始，常见于公告、法律、学术和正式场合。",pattern:"commence；commence with",en:"Construction will commence in early spring.",zh:"施工将于早春开始。",note:"比 begin/start 正式，日常对话中使用较少。"},
      "set about":{mechanism:"表示开始认真着手完成某项任务，强调投入行动，而不只是时间上的起点。",pattern:"set about + 名词/doing",en:"She set about organizing the files.",zh:"她开始着手整理文件。",note:"set about 后接名词或动名词，不接 to do。"},
      "get under way":{mechanism:"表示活动、计划或过程已经启动并开始推进，常把它看作一个运行中的整体。",pattern:"get under way；be under way",en:"The negotiations got under way yesterday.",zh:"谈判昨天正式启动。",note:"常用于项目、谈判、调查、活动等；under way 表示正在进行。"}
    }
  },
  "延续": {
    definition:"某项活动或过程在已经开始之后继续进行，没有在当前节点结束。重点是维持过程向后推进。",
    structure:"活动已经开始 → 当前节点未终止 → 继续向后进行",
    focus:"是中性继续、口语中接着做、重复或持续某动作，还是不顾阻力继续推进。",
    context:"继续讨论、继续工作、重复某动作、坚持推进计划、延长活动过程。",
    contrast:"continue 是最通用的继续；go on 常用于口语，表示接着进行；carry on 强调把事情继续做下去；keep on 常强调持续或反复做某事；press on 强调即使遇到困难也继续推进。",
    examples:[
      {en:"The research will continue next year.",zh:"这项研究明年将继续进行。",note:"continue 中性地表示过程没有结束。"},
      {en:"Despite the delays, the team pressed on.",zh:"尽管遇到延误，团队仍继续推进。",note:"press on 突出面对困难仍然向前。"}
    ],
    forms:{
      "continue":{mechanism:"表示已经开始的活动、状态或过程继续存在或进行。",pattern:"continue to do / continue doing；continue with + 名词",en:"Please continue reading from page ten.",zh:"请从第十页继续读。",note:"continue to do 与 continue doing 多数情况下可互换，语义差别通常很小。"},
      "go on":{mechanism:"表示接着做、继续说或继续发生，常见于日常口语。",pattern:"go on doing；go on to do；go on with + 名词",en:"She went on talking after everyone had left.",zh:"所有人离开后，她仍继续说着。",note:"go on doing 表示继续同一动作；go on to do 常表示接下来转做另一件事。"},
      "carry on":{mechanism:"表示不停止地把某项活动继续做下去，常有维持行动的意味。",pattern:"carry on doing；carry on with + 名词",en:"They carried on working through the night.",zh:"他们通宵继续工作。",note:"carry on 常见于英式英语，也可用于鼓励别人继续。"},
      "keep on":{mechanism:"强调持续或反复进行某动作，有时暗示动作令人烦恼或不容易停止。",pattern:"keep on doing；keep on about + 话题",en:"He kept on asking the same question.",zh:"他不停地问同一个问题。",note:"keep on doing 常突出重复或持续；比 continue 更有动作反复感。"},
      "press on":{mechanism:"表示不顾困难、疲惫或阻碍，仍然坚定地继续向目标推进。",pattern:"press on；press on with + 任务",en:"We were tired, but we pressed on toward the summit.",zh:"我们虽然很累，仍继续向山顶进发。",note:"press on 带有克服阻力、坚持推进的意味。"}
    }
  },
  "停止": {
    definition:"某项活动或过程从进行状态转为不再进行。停止可以是暂时停下、永久终止、主动放弃，也可以是中断某个持续动作。",
    structure:"活动正在进行 → 停止动作 / 决定 → 活动不再进行",
    focus:"是停止某个动作、正式终止过程、退出习惯或工作，还是从某处/某种行为上收住。",
    context:"停止说话、终止服务、辞职或戒除习惯、中止流程、结束某项活动。",
    contrast:"stop 是最通用的停止；cease 较正式，强调活动终止；quit 强调主动退出或放弃，常用于工作和习惯；discontinue 强调正式停止提供或使用某物；leave off 表示暂时停在某处或停止正在做的事；knock off 是口语表达，可指下班或停止工作。",
    examples:[
      {en:"The machine stopped working without warning.",zh:"机器毫无预警地停止运转。",note:"stop working 表示机器不再工作；stop doing 也可表示停止做某动作。"},
      {en:"The company discontinued the product last year.",zh:"公司去年停止了这款产品。",note:"discontinue 常用于正式停止产品、服务或某项做法。"}
    ],
    forms:{
      "stop (doing)":{mechanism:"表示使活动停止；stop doing 是停止正在做的动作，stop to do 则是停下当前动作去做另一件事。",pattern:"stop doing；stop + 名词；stop to do",en:"He stopped talking when the manager entered.",zh:"经理进来时，他停止了说话。",note:"stop doing 与 stop to do 的差别非常重要：前者终止动作，后者暂停一件事以便做另一件事。"},
      "cease":{mechanism:"较正式地表示某活动、状态或功能终止，常用于公告、合同、报告。",pattern:"cease doing；cease to do；cease + 名词",en:"The factory ceased operations in 2020.",zh:"这家工厂于 2020 年停止运营。",note:"cease 比 stop 正式，常用于持续活动或制度性运作。"},
      "quit":{mechanism:"表示主动离开、放弃某项工作、活动或习惯，突出主体作出退出决定。",pattern:"quit + 名词/doing",en:"She quit smoking two years ago.",zh:"她两年前戒了烟。",note:"quit 后可接名词或动名词，不接 to do；过去式和过去分词均为 quit。"},
      "discontinue":{mechanism:"正式地表示停止生产、提供、使用或执行某项事物，常见于组织决策。",pattern:"discontinue + 产品/服务/做法",en:"The service will be discontinued at the end of June.",zh:"这项服务将在六月底停止。",note:"常用于产品、服务、药物或程序的正式停用。"},
      "leave off":{mechanism:"表示停止正在做的事，或在某个位置暂时中断，之后可能继续。",pattern:"leave off；leave off doing；pick up where ... left off",en:"Let's leave off here and continue tomorrow.",zh:"我们先停在这里，明天继续。",note:"常用于谈话、写作、工作等过程，强调中断点。"},
      "knock off":{mechanism:"口语中表示停止工作，尤其是当天收工；也有其他含义，需结合语境。",pattern:"knock off；knock off work",en:"We usually knock off at five.",zh:"我们通常五点下班。",note:"主要用于非正式语境；不要与正式的 cease/discontinue 混用。"}
    }
  },
  "完成": {
    definition:"某项任务、活动或过程达到预定终点，所要求的工作已经做完。它既可以强调任务全部完成，也可以强调事件收尾或把最后细节处理妥当。",
    structure:"任务 / 活动进行中 → 完成所需步骤 → 达到终点 / 交付状态",
    focus:"是做完任务、达到完整状态、事件结束、正式作结，还是把最后细节收拾好。",
    context:"完成作业、交付项目、结束会议、总结讨论、收尾整理。",
    contrast:"finish 强调做完正在做的事；complete 强调达到完整或要求齐备；end 表示活动或事件到达终点；conclude 较正式，强调有序结束或得出结论；wrap up 是口语化的收尾；round off 强调以某个动作或细节圆满收尾。",
    examples:[
      {en:"I finished the report before lunch.",zh:"我午饭前完成了报告。",note:"finish 突出工作已经做完。"},
      {en:"Let's wrap up the meeting with a summary.",zh:"我们用一个总结来结束会议吧。",note:"wrap up 强调把会议最后收尾。"}
    ],
    forms:{
      "finish":{mechanism:"表示把正在进行的任务、活动或动作做完，突出过程达到终点。",pattern:"finish + 名词/doing",en:"She finished writing the proposal.",zh:"她写完了提案。",note:"finish 后接名词或动名词，不接 to do。"},
      "complete":{mechanism:"表示使任务、项目或结构达到完整、齐备或规定要求全部满足的状态。",pattern:"complete + 名词；be completed",en:"The team completed all required tests.",zh:"团队完成了所有规定测试。",note:"complete 更强调完整性和要求达成，常用于项目、表格、流程。"},
      "end":{mechanism:"表示事件、活动或时间段到达终点，关注结束这一边界。",pattern:"end；end with/in；end + 宾语",en:"The presentation ended with a short discussion.",zh:"演示以一段简短讨论结束。",note:"end 可作及物或不及物动词，描述事件结束不一定意味着任务全部完成。"},
      "conclude (an event)":{mechanism:"较正式地表示有序结束活动、谈判或论述，也可表示通过推理得出结论。",pattern:"conclude + 活动；conclude with/by",en:"The conference concluded with a keynote speech.",zh:"会议以一场主题演讲结束。",note:"conclude 常用于会议、报告、谈判和文章；也有“推断出”的含义。"},
      "wrap up":{mechanism:"口语化地表示把工作、讨论或活动收尾，使其结束或进入可交付状态。",pattern:"wrap up + 任务/活动；wrap up with",en:"We need to wrap up the project this week.",zh:"我们需要在本周把项目收尾。",note:"wrap up 常用于会议、项目和工作安排，语气较轻松。"},
      "round off":{mechanism:"表示用一个合适的最后步骤使活动、表达或体验完整、圆满地结束。",pattern:"round off + 活动；round off with",en:"They rounded off the evening with a concert.",zh:"他们以一场音乐会为这个夜晚画上句号。",note:"强调最后一环带来的完整感，常见于活动或叙述。"}
    }
  },
  "暂停": {
    definition:"某项活动或过程暂时停止，但并未被视为彻底终结；通常保留之后继续的可能性。重点是中断与恢复之间的间隔。",
    structure:"活动正在进行 → 暂时中断 → 保留继续的可能 → 之后恢复",
    focus:"是主动短暂停顿、正式暂停某项活动、突然打断、暂时搁置，还是推迟到更晚时间。",
    context:"暂停会议、暂停服务、谈话被打断、暂缓决定、延后计划。",
    contrast:"pause 通常是短暂停顿；suspend 常指正式或暂时中止；break off 强调突然中断关系、谈判或活动；interrupt 强调某人或某事打断正在进行的过程；hold off 表示暂缓采取行动或把事情推迟。",
    examples:[
      {en:"Let's pause for a moment before continuing.",zh:"继续之前我们先暂停一会儿。",note:"pause 通常暗示稍后会继续。"},
      {en:"The launch was suspended pending further tests.",zh:"发布工作在进一步测试完成前被暂停。",note:"suspend 更正式，常用于制度、项目或服务的暂时中止。"}
    ],
    forms:{
      "pause":{mechanism:"表示短暂停止动作或过程，通常预期稍后继续。",pattern:"pause；pause to do；pause for + 时间",en:"She paused to think before answering.",zh:"她回答前停下来思考了一下。",note:"pause to do 表示暂停当前动作去做另一件事。"},
      "suspend":{mechanism:"表示正式或有决定地暂时中止活动、服务、资格或规则，常保留恢复可能。",pattern:"suspend + 活动/服务；be suspended",en:"The platform suspended the account during the investigation.",zh:"调查期间，平台暂停了该账户。",note:"suspend 比 pause 正式，常用于组织或制度采取的暂停措施。"},
      "break off":{mechanism:"表示突然中断正在进行的谈判、关系、谈话或活动，常暗示未能顺利完成。",pattern:"break off + 活动/关系；break off",en:"The two sides broke off negotiations.",zh:"双方中断了谈判。",note:"break off 常突出突然中断，未必意味着之后一定恢复。"},
      "interrupt":{mechanism:"表示某人或某事插入正在进行的过程，使其暂时无法按原顺序继续。",pattern:"interrupt + 人/活动；be interrupted by",en:"A phone call interrupted the meeting.",zh:"一个电话打断了会议。",note:"interrupt 强调打断者或打断事件，不等同于主动 pause。"},
      "hold off":{mechanism:"表示暂缓行动、推迟开始或暂时不采取某项措施。",pattern:"hold off on + 名词/doing；hold off + 行动",en:"We should hold off on making a decision.",zh:"我们应该暂缓作出决定。",note:"hold off 常强调推迟行动，未必是已经开始的活动中途暂停。"}
    }
  },
  "恢复": {
    definition:"此前已经停止、中断或减弱的活动、状态重新开始或回到有效状态。重点是重新进入过程，而不是第一次启动。",
    structure:"活动 / 状态曾经存在 → 中断或减弱 → 再次启动 / 回到原状态",
    focus:"是从中断处接着做、重新启动、恢复活力或更新活动，还是回到先前的状态或主题。",
    context:"恢复会议、重启系统、恢复服务、重新开展合作、回到之前的话题。",
    contrast:"resume 强调从中断处继续；restart 强调重新启动，可能从头开始；renew 强调使关系、承诺或活动重新焕发活力或再次生效；return to 表示回到先前的活动、状态或话题。",
    examples:[
      {en:"The meeting resumed after a short break.",zh:"短暂休息后，会议恢复了。",note:"resume 表示从暂停处接着进行。"},
      {en:"The team restarted the process from the beginning.",zh:"团队从头重新启动了这个流程。",note:"restart 可以意味着重新从起点开始，不只是接着上次进度。"}
    ],
    forms:{
      "resume":{mechanism:"表示中断后从原来的位置或阶段继续进行，强调延续此前过程。",pattern:"resume + 名词/doing；resume after",en:"We will resume work after lunch.",zh:"我们午饭后恢复工作。",note:"resume 通常暗示此前已经开始，暂停后接续，而非从头再来。"},
      "restart":{mechanism:"表示再次启动某项活动、机器或流程，可能从头开始，也可能重新进入运行状态。",pattern:"restart + 名词；restart doing",en:"Restart the computer to install the update.",zh:"重启电脑以安装更新。",note:"restart 比 resume 更强调再次启动，是否从头开始由具体对象决定。"},
      "renew":{mechanism:"表示使某种关系、承诺、活动或力量重新建立、恢复或延长。",pattern:"renew + 关系/合同/努力/兴趣",en:"The two organizations renewed their cooperation.",zh:"两个组织恢复了合作。",note:"renew 常用于合同、合作、承诺、努力和兴趣，不等于机器 restart。"},
      "return to":{mechanism:"表示回到先前的活动、主题、状态或地点，突出重新转向原来的对象。",pattern:"return to + 名词/doing",en:"Let's return to the main question.",zh:"让我们回到核心问题。",note:"return to 可表示话题回归，也可表示状态或地点回到原处。"}
    }
  },
  "平息": {
    definition:"某种正在增强、活跃或造成干扰的现象逐渐减弱，最终不再明显或不再构成问题。重点是强度向下回落，而不是由人直接命令它停止。",
    structure:"现象正在活跃 / 强烈 → 强度逐渐下降 → 平静、减弱或结束",
    focus:"是风暴、噪声、冲突等逐渐平息，能量慢慢耗尽，影响退去，还是外部压力终于过去。",
    context:"风雨减弱、争论平息、疼痛减轻、热度消退、危机过去。",
    contrast:"subside 表示强度、活动或水位逐渐下降；die down 常用于声音、风、争论或兴奋逐渐减弱；peter out 强调逐渐失去力量直至停止，常带有虎头蛇尾的意味；ebb away 强调像潮水一样退去，较文学化；blow over 表示风波或麻烦过去、不再受关注；let up 常指雨、风、疼痛或压力减轻，未必完全消失。",
    examples:[
      {en:"The storm began to subside before dawn.",zh:"风暴在黎明前开始减弱。",note:"subside 突出强度逐渐下降。"},
      {en:"The controversy eventually blew over.",zh:"这场争议最终过去了。",note:"blow over 强调风波过去，不再成为焦点。"}
    ],
    forms:{
      "subside":{mechanism:"表示强度、活动、情绪或水位逐渐下降，常从较高或较强水平回落。",pattern:"现象 + subside；subside into",en:"The pain subsided after a few hours.",zh:"几个小时后，疼痛逐渐减轻。",note:"subside 常用于疼痛、风暴、洪水、愤怒和紧张情绪。"},
      "die down":{mechanism:"表示声音、风、火势、争论或兴奋逐渐减弱，直到不再明显。",pattern:"现象 + die down",en:"The crowd noise slowly died down.",zh:"人群的喧闹声慢慢平息了。",note:"die down 强调强度逐步变弱，不一定完全归零。"},
      "peter out":{mechanism:"表示活动、热情、争论或资源逐渐耗尽，最后慢慢停止，常带有未能持续下去的意味。",pattern:"活动/势头 + peter out",en:"Their enthusiasm petered out after a few weeks.",zh:"几周后，他们的热情逐渐消退了。",note:"常用于势头、热情、谈话或抗议逐渐失去动力。"},
      "ebb away":{mechanism:"用潮水退去的意象表示情绪、力量、兴趣或影响逐渐流失，语气偏文学化。",pattern:"情绪/力量 + ebb away",en:"Her anger slowly ebbed away.",zh:"她的怒气慢慢消退了。",note:"比 die down 更具形象性，常用于情绪、力量和感觉。"},
      "blow over":{mechanism:"表示一场风波、争议或麻烦逐渐过去，不再造成明显影响或引起关注。",pattern:"风波/麻烦 + blow over",en:"The scandal blew over after several months.",zh:"几个月后，这场丑闻风波逐渐平息。",note:"强调事件过去、关注度下降；不是指风本身变小。"},
      "let up":{mechanism:"表示雨、风、疼痛、压力或攻势减弱，常用于某种持续施加的力量。",pattern:"现象 + let up；not let up",en:"The rain finally let up in the afternoon.",zh:"下午雨势终于减弱了。",note:"let up 表示减轻，不一定完全停止；not let up 表示持续不减。"}
    }
  }
});

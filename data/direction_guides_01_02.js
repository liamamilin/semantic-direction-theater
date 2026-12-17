// Batch 01: Existence and occurrence (subcategories 01-02).
// Loaded after direction_guides.js; entries are authored per semantic direction and expression.
window.DIRECTION_GUIDES = Object.assign(window.DIRECTION_GUIDES || {}, {
  "存在": {
    definition:"描述某个实体、事物、事实或状态处于现实、某个范围或某种条件之中。它回答的不是“发生了什么动作”，而是“某物是否存在、存在于哪里、以什么方式存在”。",
    structure:"存在者 / 事实 → 存在判断 → 存在范围、条件或持续状态（可选）",
    focus:"区分存在本身、某处有某物、某类事物普遍存在，以及某种状态仍然有效。",
    context:"客观陈述某物存在、介绍某地有什么、说明某现象普遍存在、强调某种制度或状态仍在生效。",
    contrast:"there is/are 用来引入某处存在的人或物，句子重心常在新出现的信息；exist 更直接断言实体存在；there exist 是较正式的倒装表达；be in existence 强调持续存在；prevail 强调某种状态或现象广泛存在并占主导。obtain 用于较正式语体，表示某条件或规则成立，不能随意替代一般的 exist。",
    examples:[
      {en:"There is a small village beyond the river.",zh:"河的另一边有一个小村庄。",note:"there is 把“有一个村庄”作为新信息引入，重点是某处存在什么。"},
      {en:"Several explanations exist for this result.",zh:"这一结果存在几种解释。",note:"exist 直接断言解释存在；主语是被断言存在的事物。"}
    ],
    forms:{
      "there be":{mechanism:"用 there + be 引入某处存在的人或物；there 是形式主语，真正引入的信息通常在 be 后面。",pattern:"There is/are + 名词 + 地点/补充信息",en:"There are two errors in the report.",zh:"报告中有两个错误。",note:"名词 two errors 是复数，因此用 are；该结构常用于引入新信息。"},
      "exist":{mechanism:"直接断言某实体、现象或可能性存在，语气比 there be 更像对存在事实作判断。",pattern:"主语 + exist",en:"No reliable evidence exists.",zh:"不存在可靠证据。",note:"exist 通常不直接带宾语；否定存在可用 no evidence exists。"},
      "occur":{mechanism:"在较正式语境中表示某现象、问题或情况存在/出现；它也可表示事件发生，具体含义由主语决定。",pattern:"主语 + occur / occur in + 范围",en:"This pattern occurs in several languages.",zh:"这种模式存在于几种语言中。",note:"主语是 pattern 时，occur 表示某种模式在某些语言中出现或存在。"},
      "there exist":{mechanism:"将存在判断放在句首，以 there + exist 引出后置主语，常见于学术或形式逻辑语境。",pattern:"There exists + 单数名词；There exist + 复数名词",en:"There exist several ways to solve the problem.",zh:"存在几种解决这个问题的方法。",note:"比 there are 更正式；动词单复数通常与后面的名词一致。"},
      "be in existence":{mechanism:"把存在看作一种持续状态，突出某实体已经存在并在某段时间内保持存在。",pattern:"主语 + be + in existence",en:"The organization has been in existence for over a century.",zh:"这个组织已经存在一个多世纪。",note:"常与 for/since 或时间跨度搭配，强调持续时间。"},
      "obtain (of a state)":{mechanism:"正式用法，表示某条件、规则或状态在特定情境中成立；不是“获得”的普通含义。",pattern:"条件/状态 + obtain",en:"Different rules obtain in rural areas.",zh:"农村地区适用不同的规则。",note:"obtain 在这里接近 prevail/apply，语体正式，通常用于制度、条件或情势。"},
      "prevail":{mechanism:"表示某种状态、观念或条件广泛存在、占据主导，常暗示它在一段时间或范围内普遍成立。",pattern:"主语 + prevail / prevail in + 范围",en:"A sense of uncertainty prevailed throughout the country.",zh:"全国各地普遍弥漫着不确定感。",note:"prevail 不只是“存在”，还带有普遍、占主导的意味。"}
    }
  },
  "出现": {
    definition:"原本不在当前感知或讨论范围内的人、物、现象或问题进入可观察范围。核心是从未显现到显现，而不一定意味着它刚刚被创造出来。",
    structure:"此前未显现 / 不在当前范围 → 进入感知或关注范围 → 被看见、发现或显现",
    focus:"是突然显现、逐渐浮现、问题开始产生，还是某人某物在某处露面。",
    context:"人物到场、现象浮现、问题产生、机会出现、材料或信息被发现。",
    contrast:"appear 是中性显现；emerge 强调从隐藏、复杂或不清晰状态中逐渐显露；arise 常用于问题、困难、机会或需求产生；turn up 多用于人或物意外出现/到场；materialize 强调原先只是可能、计划或期待的事物终于实际出现，也可表示突然现身。",
    examples:[
      {en:"A new problem appeared during testing.",zh:"测试过程中出现了一个新问题。",note:"appear 中性地报告问题进入当前情境，不强调原因。"},
      {en:"Several unexpected difficulties arose after launch.",zh:"上线后出现了几个意料之外的困难。",note:"arise 常搭配 problem、difficulty、issue 等抽象名词，表示情况产生。"}
    ],
    forms:{
      "appear":{mechanism:"表示某人、某物或现象进入可见、可知或可讨论的范围，语气中性。",pattern:"主语 + appear (in/on/before...)",en:"A message appeared on the screen.",zh:"屏幕上出现了一条消息。",note:"appear 描述显现结果；不说明它此前是否真正不存在。"},
      "emerge":{mechanism:"表示从遮蔽、混乱、潜在或不清楚的状态中逐渐显露出来。",pattern:"emerge (from) + 来源/背景",en:"A clear pattern emerged from the data.",zh:"数据中逐渐显现出一个清晰的模式。",note:"强调从数据中辨认出此前不明显的结构。"},
      "arise":{mechanism:"表示某问题、需求、机会或局面开始产生，常用于抽象事物。",pattern:"问题/情况 + arise (from)",en:"Several questions arose during the discussion.",zh:"讨论过程中产生了几个问题。",note:"arise 常描述问题自然产生，不一定有明确的施动者。"},
      "turn up":{mechanism:"表示某人或某物出现、到场或被找到，常带有意外、迟到或出乎预期的意味。",pattern:"人/物 + turn up (at/in...)",en:"He turned up an hour late.",zh:"他迟到了一个小时才出现。",note:"口语色彩较强；也可表示失物后来被找到。"},
      "materialize":{mechanism:"表示原先设想、承诺或可能发生的事终于成为现实；也可表示某物突然显现。",pattern:"计划/机会/结果 + materialize",en:"The promised investment never materialized.",zh:"承诺的投资最终没有兑现。",note:"否定形式常用于表示期待中的事情没有真正发生。"}
    }
  },
  "消失": {
    definition:"某人、某物或现象从原本可见、可知或存在的范围中退出。消失不必然等于彻底毁灭，也可能只是离开视野、逐渐减弱或不再持续。",
    structure:"原本存在 / 可观察 → 离开观察范围或停止存在 → 不再显现",
    focus:"是从视野中不见、彻底不复存在、逐渐淡去，还是某种群体现象逐渐绝迹。",
    context:"物品不见、声音消散、物种灭绝、制度终止、痕迹逐渐淡化。",
    contrast:"disappear 是最通用的消失；vanish 更强调突然或彻底不见；cease to exist 明确表示不再存在；fade away 强调逐渐变弱或淡出；die out 常用于物种、传统、习俗或群体逐渐绝迹；pass out of existence 是正式表达，强调退出存在状态。",
    examples:[
      {en:"The keys disappeared from the desk.",zh:"钥匙从桌上不见了。",note:"disappear 只说明不再出现在原位置，不推断钥匙被毁掉。"},
      {en:"Many local traditions are slowly dying out.",zh:"许多地方传统正在慢慢消失。",note:"die out 强调一种传统逐渐失去延续者，最终绝迹。"}
    ],
    forms:{
      "disappear":{mechanism:"中性表达从视野、位置或存在范围中不再出现，原因可以未知。",pattern:"主语 + disappear (from...)",en:"The stain disappeared after washing.",zh:"清洗后污渍消失了。",note:"disappear 不带直接宾语；不能说 disappear the stain。"},
      "vanish":{mechanism:"突出突然、完全或难以解释地不见，常比 disappear 更有戏剧性。",pattern:"主语 + vanish (into/from...)",en:"The bird vanished into the trees.",zh:"那只鸟消失在树林里。",note:"vanish into 描写进入某处后不再可见。"},
      "cease to exist":{mechanism:"明确表示某实体或制度停止存在，强调存在状态的终结。",pattern:"主语 + cease to exist",en:"The company ceased to exist in 2018.",zh:"这家公司于 2018 年不复存在。",note:"表达正式、明确，常用于机构、实体或抽象对象。"},
      "fade away":{mechanism:"表示声音、光线、记忆、感觉或影响逐渐减弱直至消失。",pattern:"主语 + fade away",en:"Her voice faded away as she walked down the hall.",zh:"她沿走廊走去，声音逐渐远去。",note:"fade 强调渐变过程，而非突然消失。"},
      "die out":{mechanism:"表示某物种、群体、语言、传统或习俗逐渐失去延续能力而绝迹。",pattern:"物种/传统 + die out",en:"The language nearly died out.",zh:"这种语言几乎消亡了。",note:"常用于群体性、代际延续的事物，不用于钥匙这类单个物品。"},
      "pass out of existence":{mechanism:"正式地描述某实体或现象退出存在，突出从存在状态转为不存在。",pattern:"主语 + pass out of existence",en:"Some customs have passed out of existence.",zh:"一些习俗已经不复存在。",note:"书面、抽象表达；日常对话通常用 disappear 或 die out。"}
    }
  },
  "生存": {
    definition:"生命主体在威胁、匮乏或不利条件下继续活着，或维持基本生活。它既可以强调生命没有终止，也可以强调依靠有限资源维持生活。",
    structure:"生命主体 → 面临环境压力 / 资源限制 → 维持生命或基本生活",
    focus:"是一般活着、从危险中活下来，还是依靠最低限度资源维持生计。",
    context:"事故后幸存、恶劣环境中存活、贫困条件下维持生活、物种适应环境。",
    contrast:"live 是一般的生活/活着；survive 强调在危险、疾病或困难之后仍然活着；subsist 强调依靠最低限度的食物或收入维持生存，语体较正式；stay alive 强调采取行动或保持某种状态以避免死亡。",
    examples:[
      {en:"Some plants can survive in very dry conditions.",zh:"有些植物能在非常干燥的环境中生存。",note:"survive 强调面对不利条件仍能活下来。"},
      {en:"The family subsisted on a small income.",zh:"这家人靠微薄的收入维持生活。",note:"subsist 突出资源有限，只够维持基本生活。"}
    ],
    forms:{
      "live":{mechanism:"最一般地表示活着、生活或居住，不一定包含危险或困难。",pattern:"live (in/on/by...)",en:"They live in a small coastal town.",zh:"他们住在一个海边小镇。",note:"live 可表示生命状态，也可表示居住地点或生活方式。"},
      "survive":{mechanism:"表示在危险、疾病、灾难或严重困难之后仍然活着，也可表示某事物经受考验而保留下来。",pattern:"survive + 事件/条件；survive on + 资源",en:"He survived the accident.",zh:"他在事故中幸存下来。",note:"survive 后可直接接事件，不需要介词 through。"},
      "subsist":{mechanism:"表示依靠少量食物、收入或资源维持最低限度的生活，语气正式。",pattern:"subsist on + 资源",en:"The villagers subsisted on rice and vegetables.",zh:"村民靠大米和蔬菜维持生活。",note:"突出生活资源有限，不等同于一般的 live。"},
      "stay alive":{mechanism:"强调通过某种方式保持生命状态，常出现在危险或紧急情境。",pattern:"stay alive (by doing...)",en:"They kept moving to stay alive in the freezing cold.",zh:"他们不断活动，以便在严寒中活下去。",note:"stay alive 把“继续活着”作为明确目标，常与求生措施搭配。"}
    }
  },
  "出生": {
    definition:"新的生命个体进入世界，开始独立的生命过程。表达时需要区分出生这一事件、出生地点/时间，以及由谁生育或分娩。",
    structure:"胎儿 / 新生个体 → 分娩事件 → 成为独立出生的个体",
    focus:"是陈述出生事实、强调出生地点或时间，还是从母亲/分娩过程的角度描述。",
    context:"介绍人物生平、说明出生地和出生日期、描述婴儿出生、医学或正式记录。",
    contrast:"be born 是最常见的被动形式，说明某人出生；come into the world 是较形象的表达；be delivered 从医疗或分娩角度描述婴儿被接生；come into being 更广泛地表示某事物开始存在，不专指生物出生。",
    examples:[
      {en:"She was born in Chengdu in 1995.",zh:"她于 1995 年出生在成都。",note:"be born 常与 in + 地点、in/on + 时间搭配。"},
      {en:"The baby was delivered safely at the hospital.",zh:"婴儿在医院顺利出生。",note:"delivered 从分娩和接生的角度描述出生过程。"}
    ],
    forms:{
      "be born":{mechanism:"用 be + born 的固定被动形式陈述某人出生；born 在这里不是主动动词。",pattern:"主语 + be born + in/on/at...",en:"I was born on a rainy morning.",zh:"我出生在一个下雨的早晨。",note:"出生日期用 on，出生年份或城市通常用 in。"},
      "come into the world":{mechanism:"把出生形象地表达为进入世界，语气比 be born 更文学化或叙述化。",pattern:"come into the world",en:"Their first child came into the world in May.",zh:"他们的第一个孩子于五月出生。",note:"常用于故事、人物叙述，不是日常信息表格中的首选。"},
      "be delivered":{mechanism:"从分娩或接生的角度描述婴儿出生，常见于医疗语境。",pattern:"婴儿 + be delivered (by/at...)",en:"The baby was delivered by an experienced doctor.",zh:"婴儿由一位经验丰富的医生接生。",note:"重点落在接生过程或接生者，而非出生地信息。"},
      "come into being":{mechanism:"表示某个实体、组织、制度或观念开始存在；可用于生命以外的事物。",pattern:"主语 + come into being",en:"The organization came into being after the war.",zh:"这个组织在战争后成立。",note:"不要把它当成 be born 的普通同义词；它适用于抽象实体或组织的创立。"}
    }
  },
  "死亡": {
    definition:"生命主体的生命过程终止。不同表达可以突出客观死亡、委婉说法、生命消逝，或正式记录中的死亡事实。",
    structure:"生命主体 → 生命活动终止 → 不再存活",
    focus:"语气是中性、委婉还是正式；是否强调死亡原因、过程或生命的消逝。",
    context:"新闻事实、人物生平、私人悼念、文学叙述、医学或法律记录。",
    contrast:"die 是最直接常用的动词；pass away 是委婉表达；perish 常用于灾难、事故或战争中的死亡，语气较正式；expire 是正式或医学化表达，也可指合同、期限到期；lose one's life 常用于事故、灾难或为某事付出生命。",
    examples:[
      {en:"His grandfather died peacefully at home.",zh:"他的祖父在家中安详去世。",note:"die 是中性直接表达，peacefully 补充死亡状态。"},
      {en:"Several passengers lost their lives in the crash.",zh:"这起撞车事故造成数名乘客丧生。",note:"lose one's life 常用于事故或灾难报道，突出生命损失。"}
    ],
    forms:{
      "die":{mechanism:"直接表达生命终止，是最常见、语气相对中性的说法。",pattern:"die (of/from + 原因)；die in + 事件",en:"She died of cancer at the age of 70.",zh:"她 70 岁时死于癌症。",note:"die 是不及物动词；原因常用 of/from，事件场景常用 in。"},
      "pass away":{mechanism:"以委婉方式表达死亡，常用于私人谈话、讣告或悼念。",pattern:"pass away (from + 原因)",en:"Her father passed away last year.",zh:"她的父亲去年去世了。",note:"语气较柔和，但正式法律或医学记录通常使用 die/death。"},
      "perish":{mechanism:"表示在灾难、战争、事故或恶劣环境中死亡，带有庄重或悲剧色彩。",pattern:"perish (in/from...)",en:"Many sailors perished in the storm.",zh:"许多水手在风暴中丧生。",note:"比 die 更强调惨烈环境或悲剧性。"},
      "expire":{mechanism:"正式地表示生命终止，也可表示文件、合同或期限到期；用于人的死亡时较冷静、医学化。",pattern:"expire (at/in...)",en:"The patient expired shortly after midnight.",zh:"病人在午夜刚过不久去世。",note:"用于人时语体正式且偏医学记录；日常谈话一般不用。"},
      "lose one's life":{mechanism:"从“失去生命”这一结果描述死亡，常用于事故、冲突或冒险情境。",pattern:"lose one's life + in/to...",en:"He lost his life while rescuing a child.",zh:"他在营救一名儿童时献出了生命。",note:"常带有事件背景，也可突出牺牲意味。"}
    }
  },
  "杀死": {
    definition:"某个施动者或因素导致另一个生命主体死亡。与“死亡”不同，这个方向包含致使关系：存在一个造成死亡的动作、事件或原因。",
    structure:"施动者 / 致死因素 → 对生命主体施加作用 → 生命主体死亡",
    focus:"是否强调一般致死、暴力杀害、谋杀性质，还是正式处决这一制度化行为。",
    context:"描述动物捕食、事故或疾病致死、刑事案件、战争或司法处决。",
    contrast:"kill 是最宽泛的致死表达，可用于人、动物或比喻对象；slay 常见于文学、新闻标题或强调暴力杀害；murder 明确包含非法且有意的杀人性质；put to death 是正式或委婉地表达处死，常涉及司法或权力决定。",
    examples:[
      {en:"The infection can kill young children.",zh:"这种感染可能导致幼儿死亡。",note:"kill 不一定需要有意识的人类施动者，疾病、毒物等也可以作主语。"},
      {en:"The court ordered the prisoner to be put to death.",zh:"法院下令处死这名囚犯。",note:"put to death 强调由权力机构实施或决定的处决。"}
    ],
    forms:{
      "kill":{mechanism:"宽泛地表示某人或某因素使生命主体死亡，不必然说明是否故意或是否合法。",pattern:"kill + 人/动物；be killed by + 原因",en:"The heat killed many plants.",zh:"高温使许多植物死亡。",note:"kill 可用于非生命因素，也常用于夸张表达，如 kill time。"},
      "slay":{mechanism:"表示杀害，常带有暴力、戏剧性或古典叙事色彩，常见于新闻标题和文学。",pattern:"slay + 人",en:"The king was slain in battle.",zh:"国王在战斗中被杀。",note:"slay 的过去式和过去分词是 slew/slain；日常口语通常用 kill。"},
      "murder":{mechanism:"表示故意且非法地杀害他人，词义本身包含法律和道德判断。",pattern:"murder + 人；be murdered",en:"The businessman was murdered in his home.",zh:"这名商人在家中遭到谋杀。",note:"不能把所有导致死亡的行为都称为 murder；意图和法律性质是关键边界。"},
      "put to death":{mechanism:"以正式、制度化或委婉的方式表达处死某人，通常暗示由权力机构决定或执行。",pattern:"put + 人 + to death",en:"The regime put several political opponents to death.",zh:"该政权处死了几名政治反对者。",note:"被动形式 be put to death 常见于历史、法律和政治叙述。"}
    }
  },
  "发生": {
    definition:"某个事件、变化或情况在时间和空间中实际出现。它关注事件是否发生以及发生的过程，不一定说明是谁造成的。",
    structure:"事件 / 情况 → 在特定时间或情境中出现 → 成为实际发生的事实",
    focus:"是中性报告事件、强调事件举行/发生地点，还是说明某种情况逐渐形成或最终出现。",
    context:"事故和变化报告、会议或活动举行、历史事件叙述、突发情况说明。",
    contrast:"happen 最常用、口语化；take place 常用于有安排的活动或事件；come about 强调某种情况如何形成；come to pass 较正式或文学化；transpire 较正式，常用于事件最终发生或后来被发现；occur 较正式、中性，常用于事件或现象。",
    examples:[
      {en:"What happened after the meeting?",zh:"会议之后发生了什么？",note:"happen 是询问事件经过的通用表达。"},
      {en:"The accident occurred near the entrance.",zh:"事故发生在入口附近。",note:"occur 语气更正式，常见于报告和说明。"}
    ],
    forms:{
      "happen":{mechanism:"宽泛地询问或陈述事件发生，常用于日常口语；也可表示碰巧。",pattern:"What happened? / happen to + 人 / happen (to do)",en:"Something unexpected happened yesterday.",zh:"昨天发生了一件意想不到的事。",note:"happen 通常不带直接宾语；表示碰巧做某事时用 happen to do。"},
      "take place":{mechanism:"表示活动、会议、比赛或预先安排的事件举行，也可用于历史事件发生。",pattern:"活动/事件 + take place + 时间/地点",en:"The conference will take place in June.",zh:"会议将于六月举行。",note:"take place 比 happen 更常用于有组织或安排的事件。"},
      "come about":{mechanism:"强调某种局面、变化或结果是如何形成、出现的，常用于追问原因或过程。",pattern:"情况 + come about；How did ... come about?",en:"How did this misunderstanding come about?",zh:"这种误会是怎么产生的？",note:"关注形成过程，而不是单纯报告事件发生。"},
      "come to pass":{mechanism:"较正式或文学化地表示某件事最终发生、成为现实。",pattern:"事件/预言 + come to pass",en:"Few expected that such a change would come to pass.",zh:"很少有人预料到这样的变化最终会发生。",note:"比 happen 更书面，常带有回顾或叙述语气。"},
      "transpire":{mechanism:"正式地表示事件发生；也常用于后来才被发现、披露的事实。",pattern:"事件 + transpire；it transpired that...",en:"It later transpired that the figures were incorrect.",zh:"后来才发现这些数字并不正确。",note:"现代英语中 it transpired that 常表示“后来发现”，不要机械地只译成“发生”。"},
      "occur (event)":{mechanism:"中性偏正式地报告事件或现象发生，常用于研究、报告和说明文。",pattern:"事件 + occur (at/in...)",en:"The failure occurred during the update.",zh:"故障发生在更新过程中。",note:"occur 常用于事故、错误、现象；作为“想到”时又有 occur to sb 的结构。"}
    }
  },
  "遭遇": {
    definition:"某个主体经历一件对自己产生影响的事情。事件不只是发生在世界上，而是落到某个经历者身上；它可以是中性的体验，也可以是困难、伤害或不幸。",
    structure:"经历者 → 接触 / 承受某事件或状态 → 形成个人经历或影响",
    focus:"是主动体验、承受不利事件，还是某件事降临到某人身上。",
    context:"经历变化、承受困难或损失、体验某种情绪或事件、叙述突发遭遇。",
    contrast:"experience 强调亲身经历，褒贬中性；undergo 强调经历一个过程、变化或治疗，常带有被动承受感；suffer 突出痛苦、损失或不利影响；befall 多用于不幸事件降临到某人身上，语体较正式，主语通常是事件。",
    examples:[
      {en:"The company experienced rapid growth last year.",zh:"这家公司去年经历了快速增长。",note:"experience 可以搭配积极或消极事件，强调主体亲历。"},
      {en:"A serious accident befell the expedition.",zh:"这支探险队遭遇了一场严重事故。",note:"befall 把事故作为主语，描述不幸事件降临到经历者身上。"}
    ],
    forms:{
      "undergo":{mechanism:"强调经历一个过程、变化、检查或治疗，常带有主体承受过程的意味。",pattern:"undergo + 过程/变化/治疗",en:"She underwent surgery last week.",zh:"她上周接受了手术。",note:"undergo 是及物动词，后面直接接过程或治疗，不加 through。"},
      "experience":{mechanism:"表示亲身经历某事或体验某种情况，语义中性，既可用于积极也可用于消极事件。",pattern:"experience + 事件/感受/变化",en:"We experienced several delays on the journey.",zh:"我们在旅途中遭遇了几次延误。",note:"experience 强调主体实际经历过，而不必然意味着痛苦。"},
      "suffer":{mechanism:"强调承受痛苦、损失、疾病或不利后果，通常具有负面色彩。",pattern:"suffer + 痛苦/损失；suffer from + 疾病/问题",en:"The region suffered severe damage in the storm.",zh:"该地区在风暴中遭受了严重破坏。",note:"suffer damage/loss 是常见搭配；suffer from 常接疾病或长期问题。"},
      "befall":{mechanism:"表示某件事（通常是不幸的事）降临到某人身上，语体较正式或文学化。",pattern:"事件 + befall + 人；what befell + 人",en:"No one knew what had befallen the missing hikers.",zh:"没人知道失踪的徒步者究竟遭遇了什么。",note:"befall 常以事件为主语；过去式和过去分词均为 befell/befallen。"}
    }
  }
});

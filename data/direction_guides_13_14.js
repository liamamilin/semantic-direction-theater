// Batch 06: Creation, construction, invention and damage/restoration (subcategories 13-14).
window.DIRECTION_GUIDES = Object.assign(window.DIRECTION_GUIDES || {}, {
  "创造": {
    definition:"主体使此前不存在的作品、内容、资源、产品或局面出现。重点是从无到有地产生一个新成果，不限定成果是实体还是抽象事物。",
    structure:"创造者 → 运用材料 / 想法 / 能力 → 产生此前不存在的成果",
    focus:"是泛指制作、产出结果、自动生成内容、使某种事物开始存在，还是形成一个新的结构。",
    context:"创作作品、生产产品、生成数据或文本、创造机会、形成新关系或制度。",
    contrast:"create 强调使新事物出现；make 是最普通的制作；produce 强调产出结果或产品；generate 常用于系统产生数据、能量或内容；bring into being 强调使某种存在成为现实；form 强调形成结构、群体或关系。",
    examples:[{en:"The team created a tool to simplify the process.",zh:"团队创造了一款简化流程的工具。",note:"create 突出新工具被设计并带入现实。"},{en:"The model generates a summary from the source text.",zh:"模型根据源文本生成摘要。",note:"generate 常用于系统按输入产生输出。"}],
    forms:{
      "create":{mechanism:"表示使新事物、作品、机会或局面出现，强调创造性和新成果。",pattern:"create + 产品/作品/机会/价值",en:"The policy created new opportunities for small businesses.",zh:"这项政策为小企业创造了新的机会。",note:"create 常用于抽象成果，也可用于实体产品。"},
      "make (sth)":{mechanism:"最宽泛地表示制作、制造或形成某物，通常不特别强调创造性。",pattern:"make + 名词；make A from/of B",en:"She made a simple wooden box.",zh:"她做了一个简单的木盒。",note:"make 是日常制造表达；make 与 create 的区别在于是否突出新颖性。"},
      "produce":{mechanism:"表示通过劳动、过程或系统产出某个结果、产品或内容。",pattern:"produce + 产品/结果；be produced by",en:"The factory produces medical equipment.",zh:"这家工厂生产医疗设备。",note:"produce 强调产出和结果，也可用于 produce evidence/results。"},
      "generate":{mechanism:"表示某个系统、机制或过程产生输出，常用于数据、能量、收入、想法或文本。",pattern:"generate + 数据/能量/收入/内容",en:"The script generates a report automatically.",zh:"脚本会自动生成报告。",note:"generate 常暗示由规则、机制或计算过程产生。"},
      "bring into being":{mechanism:"强调通过行动使某种此前不存在的实体、制度或局面开始存在，语气正式。",pattern:"bring + 对象 + into being",en:"The agreement brought a new institution into being.",zh:"这项协议促成了一个新机构的诞生。",note:"适合描述制度、组织、理论或历史局面的产生。"},
      "form":{mechanism:"表示形成一个结构、群体、关系或整体，强调组成部分组织起来。",pattern:"form + group/structure/relationship",en:"The two companies formed a strategic partnership.",zh:"两家公司建立了战略合作关系。",note:"form 可指形成实体结构，也可指组成团体或关系。"}
    }
  },
  "建造": {
    definition:"主体按照一定结构和计划，把材料或部件组合成可使用的实体。与创造相比，建造更强调物理结构、施工过程和部件组织。",
    structure:"设计 / 计划 → 材料与部件 → 施工、组装 → 形成可用结构",
    focus:"是一般建造、按工程规范施工、竖立大型结构、组装零件，还是把现成部件拼合起来。",
    context:"建造房屋、修筑桥梁、搭建结构、组装家具、安装设备或临时设施。",
    contrast:"build 是最通用的建造；construct 更正式，常用于工程和复杂结构；erect 强调把结构竖立起来；assemble 强调把部件按顺序装配；put together 是日常的组装；put up 常指搭起临时设施或张贴、竖起某物。",
    examples:[{en:"They are building a bridge across the river.",zh:"他们正在河上建造一座桥。",note:"build 是建造实体结构的通用表达。"},{en:"The technicians assembled the device in less than an hour.",zh:"技术人员不到一小时就组装好了这台设备。",note:"assemble 突出把预制部件装配成整体。"}],
    forms:{
      "build":{mechanism:"通过材料、劳动和步骤建造实体，也可比喻建立组织、关系或系统。",pattern:"build + 建筑/结构/系统",en:"The city plans to build a new hospital.",zh:"这座城市计划建造一所新医院。",note:"build 可用于房屋、道路，也可用于 build trust/build a team。"},
      "construct":{mechanism:"较正式地表示按照设计或工程规范建造复杂结构。",pattern:"construct + 建筑/设施/结构",en:"Engineers constructed a tunnel beneath the mountain.",zh:"工程师在山下修建了一条隧道。",note:"construct 常见于工程、建筑和技术说明。"},
      "erect":{mechanism:"表示把建筑、塔、围墙或其他结构竖立起来，突出从地面向上建立。",pattern:"erect + 建筑/塔/围栏",en:"A monument was erected in the town square.",zh:"镇中心广场上竖立了一座纪念碑。",note:"erect 常用于塔、纪念碑、围墙和大型结构。"},
      "assemble":{mechanism:"把预先制造的部件按照结构或说明组合成完整设备或产品。",pattern:"assemble + 部件/设备；assemble A from B",en:"The workers assembled the machine on site.",zh:"工人们在现场组装了这台机器。",note:"强调部件装配，不一定涉及原材料加工。"},
      "put together":{mechanism:"日常地表示把不同部分拼装、整理或组合成一个整体。",pattern:"put together + 家具/设备/材料",en:"I put the desk together using the instructions.",zh:"我按照说明把书桌组装好了。",note:"比 assemble 更口语，常用于家具、玩具和简单设备。"},
      "put up":{mechanism:"表示搭起、竖起或安装某种结构，常用于帐篷、围栏、标志和临时设施。",pattern:"put up + tent/sign/fence",en:"We put up a tent near the lake.",zh:"我们在湖边搭起了一顶帐篷。",note:"put up 还有张贴、提高价格、提供住宿等含义。"}
    }
  },
  "发明": {
    definition:"主体通过构思和设计提出此前不存在的新方法、装置或技术方案。与创造相比，发明更突出新颖的构想及其解决问题的机制。",
    structure:"问题 / 需求 → 构思新原理或方案 → 设计与验证 → 形成新发明",
    focus:"是提出新装置、设计方法、巧妙构思解决方案，还是想出一个可执行的主意。",
    context:"技术发明、设计新工具、提出算法、构思新流程、解决长期存在的问题。",
    contrast:"invent 强调创造此前不存在的装置或方法；devise 强调巧妙设计出方案或机制；design 强调规划结构和功能；contrive 强调通过技巧或资源安排想出办法；come up with 是口语中的想出主意；think up 更口语，突出脑中构思。",
    examples:[{en:"She invented a low-cost water filter.",zh:"她发明了一种低成本净水器。",note:"invent 突出新装置或技术此前不存在。"},{en:"The engineers devised a way to reduce power consumption.",zh:"工程师设计出了一种降低功耗的方法。",note:"devise 常强调为解决问题巧妙构思方案。"}],
    forms:{
      "invent":{mechanism:"表示创造此前不存在的装置、方法、技术或故事，突出新颖性。",pattern:"invent + 装置/方法/技术",en:"The team invented a new sensor for the device.",zh:"团队为这台设备发明了一种新传感器。",note:"invent 也可指编造故事或借口，具体由宾语决定。"},
      "devise":{mechanism:"表示经过思考设计出一个方案、方法或机制，常强调巧妙和针对性。",pattern:"devise + plan/method/system",en:"They devised a test to detect the defect.",zh:"他们设计了一项检测缺陷的测试。",note:"devise 常用于解决问题的方案、策略和测试设计。"},
      "design":{mechanism:"表示规划对象的结构、功能、外观或流程，设计不一定意味着发明全新原理。",pattern:"design + 产品/系统/流程；design A to do",en:"The interface was designed to reduce errors.",zh:"这个界面被设计成能够减少错误。",note:"design 强调规划和设计过程；不必然表示发明。"},
      "contrive":{mechanism:"表示通过技巧、安排或资源组合想出并实现某种办法，语气较书面。",pattern:"contrive to do；contrive + plan/means",en:"They contrived a way to share the limited equipment.",zh:"他们想出了一种共享有限设备的办法。",note:"contrive 常带有巧妙安排的意味，有时也暗示刻意或不自然。"},
      "come up with":{mechanism:"口语中表示想出一个主意、答案、计划或解决办法。",pattern:"come up with + idea/answer/plan",en:"Can you come up with a better solution?",zh:"你能想出一个更好的解决方案吗？",note:"强调想法进入表达或可讨论状态，不一定已经实现。"},
      "think up":{mechanism:"表示在头脑中构思出主意、借口或计划，语气较口语。",pattern:"think up + idea/name/excuse",en:"He thought up a clever name for the project.",zh:"他为这个项目想出了一个巧妙的名字。",note:"与 come up with 接近，但更突出脑中构思的动作。"}
    }
  },
  "连接": {
    definition:"使两个或多个原本分开的对象建立物理、功能或信息上的联系。连接可以是简单接触固定，也可以是建立通路、网络或逻辑关联。",
    structure:"对象 A + 对象 B → 建立连接关系 → 两者能够接触、固定、传递或关联",
    focus:"是建立通路、把部件接在一起、附着固定、建立信息关联，还是用紧固件锁定。",
    context:"连接电缆、连接设备、附着标签、链接网页、固定零件或建立关系。",
    contrast:"connect 强调建立通路或联系；join 强调把部分合并或接合；attach 强调把一个对象附着到另一个对象；link 强调建立关联或链路；fasten 强调用扣件、绳带等固定在一起。",
    examples:[{en:"Connect the cable to the monitor.",zh:"把电缆连接到显示器上。",note:"connect 强调两个设备之间建立连接通路。"},{en:"The label is attached to the package.",zh:"标签贴在包装上。",note:"attach 强调一个对象附着在另一个对象表面。"}],
    forms:{
      "connect":{mechanism:"建立两个对象之间的物理通路、通信关系或逻辑联系。",pattern:"connect A to/with B；be connected to",en:"The router connects all the devices to the network.",zh:"路由器把所有设备连接到网络。",note:"connect to 常用于设备、网络和系统；connect with 也可指人与人建立联系。"},
      "join":{mechanism:"把两个部分接合、合并成一个整体，或加入一个群体。",pattern:"join A to B；join + group",en:"Join the two pieces along this edge.",zh:"沿着这条边把两块接合起来。",note:"join 强调接合或加入；join in 表示参与活动。"},
      "attach":{mechanism:"把一个对象固定或附着在另一个对象上，常涉及表面、附件或文件。",pattern:"attach A to B；attach + 文件",en:"Attach the receipt to the application.",zh:"把收据附在申请材料上。",note:"attach to 强调附着关系；邮件中 attach a file 表示添加附件。"},
      "link":{mechanism:"建立对象之间的关联、链路或因果联系，既可物理也可抽象。",pattern:"link A to/with B；be linked to",en:"The study links sleep quality to memory performance.",zh:"这项研究把睡眠质量与记忆表现联系起来。",note:"link 常用于数据、网页、证据、变量和关系。"},
      "fasten":{mechanism:"用扣、带、钉或其他方式把对象牢固固定，防止松脱或移动。",pattern:"fasten A to B；fasten + buckle/strap",en:"Fasten your seat belt before takeoff.",zh:"起飞前系好安全带。",note:"fasten 强调固定牢靠，常见于扣紧、系紧和固定物品。"}
    }
  },
  "分割": {
    definition:"把一个整体划分为两个或多个部分，使部分之间形成边界或分离。可以是按规则划分、把群体拆开、拆散整体，或用工具切成小块。",
    structure:"完整整体 → 设定边界 / 施加分离动作 → 多个部分",
    focus:"是按比例划分、把对象分开、拆散群体、破开整体，还是切成较小部分。",
    context:"分配任务、划分区域、分组、拆分文件或系统、切割食材。",
    contrast:"divide 强调按标准分成若干部分；separate 强调使原本相连或混在一起的对象分开；split up 常用于拆分团队、群体或整体；break apart 强调整体被拆散；cut up 强调用刀等工具切成小块。",
    examples:[{en:"Divide the class into four groups.",zh:"把全班分成四个小组。",note:"divide into 突出按规则或数量进行划分。"},{en:"The old committee split up into two factions.",zh:"原来的委员会分裂成了两个派别。",note:"split up 强调一个整体拆分成多个群体。"}],
    forms:{
      "divide":{mechanism:"按数量、比例、类别或边界把整体划分成若干部分。",pattern:"divide A into B；divide A between/among B",en:"The report divides the problem into three stages.",zh:"报告把这个问题划分为三个阶段。",note:"divide into 强调划分结果；divide by 也可表示数学除法。"},
      "separate (into)":{mechanism:"使原本相连、混合或靠近的对象彼此分开，也可区分不同类别。",pattern:"separate A from B；separate into",en:"Separate the plastic parts from the metal ones.",zh:"把塑料部件与金属部件分开。",note:"separate from 突出分离关系；separate into 强调分成若干部分。"},
      "split up":{mechanism:"把一个整体、群体或关系拆分成几个部分，也可表示分手或解散。",pattern:"split up；split A up into B",en:"The project was split up into smaller tasks.",zh:"项目被拆分成了更小的任务。",note:"常用于团队、任务、公司或关系；语气较日常。"},
      "break apart":{mechanism:"通过外力或内部冲突使整体破裂、分散成多个部分。",pattern:"break apart；break A apart",en:"The ice broke apart as the temperature rose.",zh:"随着气温升高，冰块逐渐裂散。",note:"突出整体失去完整性，不一定是有计划的分类。"},
      "cut up":{mechanism:"用刀或工具把对象切成多个小块，强调具体的切割动作。",pattern:"cut up + 食物/材料",en:"Cut up the fruit before serving it.",zh:"上桌前把水果切成小块。",note:"cut up 是物理切割，不是抽象地划分任务或类别。"}
    }
  },
  "毁坏": {
    definition:"使一个对象的结构、功能或完整性遭到严重破坏，导致其无法继续保持原状或正常使用。不同表达区分一般破坏、彻底摧毁、使其失去价值和大范围破坏。",
    structure:"施动者 / 破坏因素 → 对对象施加破坏 → 结构或功能严重受损 / 不复存在",
    focus:"是一般毁坏、彻底摧毁、使物品报废、拆除建筑，还是大范围造成荒废。",
    context:"灾害破坏建筑、拆除设施、毁坏设备、破坏生态或使计划彻底失败。",
    contrast:"destroy 是通用的严重毁坏；ruin 强调使对象失去价值或无法使用；wreck 常指严重损坏交通工具、建筑或计划；demolish 专指拆毁建筑或彻底击败；obliterate 强调彻底抹除痕迹；lay waste 强调大范围摧毁并造成荒废。",
    examples:[{en:"The fire destroyed several buildings.",zh:"大火烧毁了几栋建筑。",note:"destroy 表示严重破坏，使建筑不复原状。"},{en:"The storm laid waste to the coastal villages.",zh:"风暴严重摧毁了沿海村庄。",note:"lay waste to 强调大范围破坏和荒废。"}],
    forms:{
      "destroy":{mechanism:"使对象严重损坏或不复存在，适用于实体、系统、关系和抽象事物。",pattern:"destroy + 对象；be destroyed by",en:"The earthquake destroyed the old bridge.",zh:"地震摧毁了那座旧桥。",note:"destroy 是最通用的严重破坏表达。"},
      "ruin":{mechanism:"破坏对象的价值、质量或可用性，使其变得糟糕或无法挽回。",pattern:"ruin + 计划/物品/机会",en:"The leak ruined the entire collection.",zh:"漏水毁坏了整个收藏品。",note:"ruin 常强调结果变得毫无价值，也可表示毁掉计划或心情。"},
      "wreck":{mechanism:"表示严重损坏、撞毁或破坏，使对象变成残骸或混乱状态。",pattern:"wreck + 车辆/建筑/计划",en:"The collision wrecked the car.",zh:"这次碰撞把汽车撞毁了。",note:"wreck 常用于车辆、船只、房屋，也可比喻 wreck a career。"},
      "demolish":{mechanism:"有意或彻底地拆毁建筑、结构，也可比喻彻底击败对手或论点。",pattern:"demolish + 建筑/结构/论点",en:"The city demolished the unsafe building.",zh:"市政府拆除了这栋不安全的建筑。",note:"demolish 常指拆除建筑；比 destroy 更具体地涉及拆毁动作。"},
      "obliterate":{mechanism:"表示彻底抹去、消灭或摧毁，使对象几乎不留痕迹。",pattern:"obliterate + 目标/痕迹",en:"The explosion obliterated the small structure.",zh:"爆炸把那座小型建筑彻底摧毁了。",note:"语气强烈，强调完全消失或痕迹被抹去。"},
      "lay waste":{mechanism:"表示大范围摧毁土地、地区或资源，使其荒废、破败。",pattern:"lay waste to + 地区/土地",en:"The drought laid waste to large areas of farmland.",zh:"干旱摧毁了大片农田。",note:"常见于灾害、战争和环境破坏的书面叙述。"}
    }
  },
  "损坏": {
    definition:"对象的结构、性能或外观受到伤害，但不一定完全毁灭。重点是原有功能或品质下降，通常仍可修复或部分使用。",
    structure:"对象原有完整 / 正常 → 外力或因素造成损害 → 功能、品质或外观下降",
    focus:"是一般损害、对健康或利益造成伤害、削弱功能、破坏外观，还是留下永久痕迹。",
    context:"设备损坏、健康受损、声誉受损、食物变质、表面刮伤或材料受损。",
    contrast:"damage 是最通用的损害；harm 常指对人、健康或利益造成伤害；impair 强调功能或能力受损；mar 强调破坏外观或完美状态；spoil 常指食物变质或破坏体验；scar 强调留下疤痕或永久痕迹。",
    examples:[{en:"Water damaged the wooden floor.",zh:"水损坏了木地板。",note:"damage 表示造成损害，但不一定完全毁坏。"},{en:"The injury impaired his ability to walk.",zh:"这次受伤损害了他的行走能力。",note:"impair 强调某项功能或能力被削弱。"}],
    forms:{
      "damage":{mechanism:"使对象受到损害，降低其质量、功能或价值，但不必然使其完全失效。",pattern:"damage + 物品/关系/声誉；damage to",en:"The update damaged some existing files.",zh:"这次更新损坏了部分现有文件。",note:"damage 可作动词或名词；强调损害结果。"},
      "harm":{mechanism:"对人、动物、健康、利益或环境造成不利影响，常不强调物理结构破坏。",pattern:"harm + 人/健康/利益；do harm to",en:"The chemicals may harm aquatic life.",zh:"这些化学物质可能危害水生生物。",note:"harm 常用于生命、健康、利益和环境，不一定是物体损坏。"},
      "impair":{mechanism:"削弱某项能力、功能或系统的正常表现，语气正式。",pattern:"impair + function/ability/quality",en:"Poor lighting can impair concentration.",zh:"照明不足会影响注意力。",note:"impair 强调功能下降，常用于医学、法律和技术语境。"},
      "mar":{mechanism:"破坏外观、完整性或原本良好的效果，常指瑕疵损害整体观感。",pattern:"mar + appearance/performance/record",en:"A scratch marred the polished surface.",zh:"一道划痕破坏了光洁的表面。",note:"mar 常用于外观、声誉或完美印象受损。"},
      "spoil":{mechanism:"使食物变质，或破坏某种体验、计划和惊喜。",pattern:"spoil + food/experience/surprise",en:"Heat can spoil fresh milk quickly.",zh:"高温会让鲜奶很快变质。",note:"spoil 可表示食物腐坏，也可表示把体验或惊喜毁掉。"},
      "scar":{mechanism:"使表面或组织留下疤痕、伤痕，也可比喻留下持久创伤。",pattern:"scar + skin/landscape/memory",en:"The accident scarred him for life.",zh:"那场事故给他留下了终生创伤。",note:"scar 突出损害留下持久痕迹，不只是短暂受损。"}
    }
  },
  "消灭": {
    definition:"使某个对象、群体、问题或现象彻底不再存在。与一般损坏不同，消灭强调目标本身被清除，而不是仅仅降低功能或质量。",
    structure:"目标存在 → 施加清除 / 摧毁行动 → 目标不复存在或被彻底清除",
    focus:"是彻底毁灭、把对象从范围内清除、消除问题，还是有组织地消灭某个群体或物种。",
    context:"消灭疾病或害虫、清除威胁、消除错误、历史或军事叙述中的彻底毁灭。",
    contrast:"annihilate 强调彻底毁灭；wipe out 强调全部消灭或抹除；exterminate 常用于有组织地消灭害虫、动物或群体；eliminate 强调从系统或选项中清除；do away with 表示废除、去掉或消除某事物，语气较日常。",
    examples:[{en:"The treatment aims to eliminate the infection.",zh:"这种治疗旨在消除感染。",note:"eliminate 强调把目标从系统中清除，语气相对中性。"},{en:"The invasive species wiped out several native populations.",zh:"这种入侵物种消灭了若干本地种群。",note:"wipe out 强调大范围、彻底的消失。"}],
    forms:{
      "annihilate":{mechanism:"表示彻底摧毁目标，使其完全消失，语气极强。",pattern:"annihilate + 目标",en:"The force of the impact nearly annihilated the structure.",zh:"冲击力几乎彻底摧毁了这个结构。",note:"常用于极端破坏或比喻性的彻底击败。"},
      "wipe out":{mechanism:"表示把某个群体、数量、记录或现象全部清除、抹掉。",pattern:"wipe out + 群体/问题/记录",en:"The disease wiped out much of the local population.",zh:"这种疾病消灭了当地的大部分人口。",note:"wipe out 也可指耗尽积蓄、抹掉数据或彻底击败。"},
      "exterminate":{mechanism:"表示有系统地消灭某类生物或群体，常用于害虫控制或历史暴行语境。",pattern:"exterminate + 害虫/物种/群体",en:"The program was designed to exterminate the pests.",zh:"这项计划旨在消灭这些害虫。",note:"对人群使用时语义极其严重，常与种族灭绝等历史语境相关。"},
      "eliminate":{mechanism:"表示从系统、竞争、流程或问题范围中移除某个对象。",pattern:"eliminate + 选项/风险/错误/对手",en:"The new process eliminates unnecessary steps.",zh:"新流程消除了不必要的步骤。",note:"比 annihilate 中性，常用于管理、科学和日常问题解决。"},
      "do away with":{mechanism:"表示去掉、废除或取消某种制度、规则、习惯或障碍。",pattern:"do away with + 制度/规则/障碍",en:"The company did away with the outdated approval process.",zh:"公司废除了过时的审批流程。",note:"常用于制度或做法的废除，不强调物理毁灭。"}
    }
  },
  "修复": {
    definition:"使受损、失效或不完整的对象恢复到可用、正常或接近原有的状态。不同表达区分一般维修、解决故障、修补材料、恢复原状、重新建造和临时补救。",
    structure:"对象受损 / 失效 → 检查原因与损害 → 采取修理 / 恢复措施 → 功能或状态恢复",
    focus:"是修理故障、日常修补、恢复原有状态、重建结构，还是先做临时补救。",
    context:"修理设备、修补衣物、恢复系统、重建建筑、弥补关系或临时处理漏洞。",
    contrast:"repair 是通用修理；fix 常用于日常修好问题；mend 常用于修补衣物、关系或小损伤；restore 强调恢复到原有或理想状态；rebuild 强调重新建造或重建结构；patch up 强调局部、临时或不够彻底的修补。",
    examples:[{en:"The technician repaired the damaged circuit.",zh:"技术人员修复了受损电路。",note:"repair 常用于设备、机器和结构的维修。"},{en:"They rebuilt the bridge after the flood.",zh:"洪水过后，他们重建了这座桥。",note:"rebuild 表示重新建造，而不只是修补局部。"}],
    forms:{
      "repair":{mechanism:"通过检查和维修使损坏的物品、设备或结构恢复功能。",pattern:"repair + 设备/结构/损害",en:"The mechanic repaired the engine.",zh:"机械师修好了发动机。",note:"repair 较中性、通用，常用于技术性维修。"},
      "fix":{mechanism:"日常表达中表示把故障、错误或问题修好，也可表示安排或确定某事。",pattern:"fix + 问题/设备/时间",en:"Can you fix the printer?",zh:"你能修好这台打印机吗？",note:"fix 比 repair 口语；也常用于 fix a bug/fix a date。"},
      "mend":{mechanism:"表示修补破损处，使衣物、网、关系或小型物件重新完整。",pattern:"mend + 衣物/关系/破损",en:"She mended the hole in her jacket.",zh:"她补好了夹克上的破洞。",note:"mend 常用于衣物、渔网、关系和受损的信任。"},
      "restore":{mechanism:"使对象恢复到先前、原始或理想状态，强调状态回归。",pattern:"restore + 对象 + to + 状态",en:"The team restored the database from a backup.",zh:"团队通过备份恢复了数据库。",note:"restore 常用于数据、建筑、秩序、健康和功能恢复。"},
      "rebuild":{mechanism:"在严重损坏或失去原结构后重新建造，或重新建立系统、关系和信任。",pattern:"rebuild + 建筑/系统/关系",en:"The community rebuilt the school after the fire.",zh:"火灾后，社区重建了学校。",note:"rebuild 强调重新构建，修复规模通常较大。"},
      "patch up":{mechanism:"通过局部修补使对象暂时恢复可用，也可表示勉强修复关系或争端。",pattern:"patch up + 物品/关系；patch A up",en:"We patched up the hole until a proper repair was possible.",zh:"在正式维修之前，我们先把洞临时补上。",note:"patch up 常暗示修补不彻底或临时性，也可用于和解。"}
    }
  }
});

// Curated semantic guides. Keep explanations at the direction level; expression notes clarify individual realizations.
window.DIRECTION_GUIDES = {
  "前往": {
    definition: "主体从当前位置出发，朝一个目标或目的地移动。这个方向的核心不是“已经到了”，而是移动行为具有明确的指向：主体正在把当前位置与目标位置连接起来。",
    structure: "移动主体 → 离开当前点 / 沿路径移动 → 指向目标",
    focus: "目标是否明确；表达是否强调方向、路线、行程安排或行动的正式程度。",
    context: "日常出行、朝某方向移动、按路线继续前进、交通工具的既定目的地。",
    contrast: "前往关注移动的目标指向；到达关注目标是否实现。go 是宽泛的移动表达，head 更突出朝向，make for 突出趋向目标，proceed 常带流程或正式语气，be bound for 常描述预定目的地。",
    examples: [
      {en:"We are going to the station.", zh:"我们正前往车站。", note:"go 是最中性的选择，只说明主体正去某处，不额外强调路线或行进方式。"},
      {en:"She headed for the exit when the meeting ended.", zh:"会议结束后，她朝出口走去。", note:"head for 把注意力放在方向上：出口是她移动时对准的方向。"}
    ],
    forms: {
      "go": {mechanism:"最宽泛地表达从当前位置去往另一处，通常不突出路线、速度或目标选择过程。",pattern:"go (to) + 地点",en:"I go to the office by train.",zh:"我乘火车去办公室。",note:"这里 go 描述日常前往；by train 补充交通方式。"},
      "head": {mechanism:"把主体想象成“以某处为朝向”，突出移动的方向性。",pattern:"head for / head to + 目标",en:"They headed for the nearest shelter.",zh:"他们朝最近的避难所走去。",note:"for 强调朝目标方向；head 本身带有明确的方向感。"},
      "make for": {mechanism:"强调朝某个目标移动或趋向某个结果，常有直接奔向的动态感。",pattern:"make for + 地点 / 目标",en:"As the rain started, we made for the café.",zh:"开始下雨时，我们径直朝咖啡馆走去。",note:"make for 把目标作为行动趋向，语境常暗示迅速或有目的地前往。"},
      "proceed": {mechanism:"强调按某个流程、路线或安排继续向前，语体比 go 正式。",pattern:"proceed to + 地点 / proceed with + 事项",en:"Visitors should proceed to the main hall.",zh:"访客应前往主大厅。",note:"公共指示语中常用 proceed，语气更正式、程序化。"},
      "be bound for": {mechanism:"把目的地视为行程预先确定的终点，常用于交通工具或旅行安排。",pattern:"主语 + be bound for + 目的地",en:"The next train is bound for Oxford.",zh:"下一班列车开往牛津。",note:"bound for 描述列车的既定目的地，不只是某个瞬间的移动方向。"}
    }
  },
  "来到": {
    definition:"主体朝说话者、观察者或某个参照点移动。与“前往”相比，来到通常把注意力放在移动者接近某个中心点，而不是移动者自己选定的目的地。",
    structure:"移动主体 → 接近参照点 / 说话者所在处",
    focus:"参照点在哪里；是一般靠近、逐渐接近，还是从别处来到说话者身边。",
    context:"人物来访、接近某地、某物逐渐逼近、威胁或人群向中心聚拢。",
    contrast:"come 常以说话者或语境中心为参照；approach 强调距离缩短；draw near 更突出逐渐临近；close in 常有包围、逼近或压力感；come over 常表示到某人所在处拜访。 ",
    examples:[
      {en:"Come over and have dinner with us.",zh:"过来和我们一起吃晚饭吧。",note:"come over 以说话者所在处为目的地，常用于邀请某人来访。"},
      {en:"A storm is approaching the coast.",zh:"一场风暴正在逼近海岸。",note:"approach 强调主体与参照点之间的距离逐渐缩短。"}
    ],
    forms:{
      "come":{mechanism:"以说话者或当前谈话场景中的中心点为参照，表示朝这里移动。",pattern:"come (to) + 地点 / come here",en:"Can you come to my office?",zh:"你能来我办公室一趟吗？",note:"目的地是说话者所在的办公室，因此用 come。"},
      "approach":{mechanism:"从距离关系描述接近，语气较客观，可用于人、车辆、时间或问题。",pattern:"approach + 名词",en:"The train is approaching the station.",zh:"火车正在驶近车站。",note:"approach 是及物动词，后面直接接目标，不说 approach to the station。"},
      "draw near":{mechanism:"强调距离逐渐变近，常用于时间、事件或人物，语气略书面。",pattern:"主语 + draw near",en:"As winter drew near, the days became shorter.",zh:"随着冬天临近，白昼变得越来越短。",note:"这里接近的是时间节点 winter，而非物理地点。"},
      "near":{mechanism:"直接表示接近某个地点或时间，表达简洁，常见于书面或新闻语体。",pattern:"near + 名词",en:"The aircraft neared the airport.",zh:"飞机接近了机场。",note:"near 在这里作动词，后面直接接 airport。"},
      "close in":{mechanism:"从周围向中心逼近，常带包围、威胁或压迫感。",pattern:"close in (on) + 目标",en:"The police were closing in on the suspect.",zh:"警方正在逐渐逼近嫌疑人。",note:"close in on 常表示从多个方向压缩距离，语义强于普通的 approach。"},
      "come over":{mechanism:"从别处来到说话者所在处，常用于非正式拜访。",pattern:"come over (to + 地点)",en:"Why don't you come over tonight?",zh:"你今晚为什么不过来坐坐？",note:"重点是来访，而不是单纯的空间移动。"}
    }
  },
  "离开": {
    definition:"主体从当前地点或原有位置移出，核心是与出发点分离。它可以只描述离开，也可以进一步突出启程、正式出发、远去或交通工具起飞。",
    structure:"主体位于起点 → 与起点分离 → 向外移动",
    focus:"是否只强调离开结果，还是强调启程、离去方式、距离变化或交通工具离地。",
    context:"离开建筑或组织、启程旅行、车辆发车、飞机起飞、人物逐渐远去。",
    contrast:"leave 最通用；depart 更正式，常用于交通时刻表；set out 强调开始一段旅程或行动；go away 强调离开并去别处；take off 专用于飞机起飞，也可用于迅速离开；start out 强调从起点开始。",
    examples:[
      {en:"She left the office at six.",zh:"她六点离开了办公室。",note:"leave 直接说明主体离开某个地点，语气中性。"},
      {en:"The plane took off in heavy rain.",zh:"飞机在大雨中起飞了。",note:"take off 描述飞机离开地面进入飞行状态，不等同于一般的 leave。"}
    ],
    forms:{
      "leave":{mechanism:"表示离开某地点、某人或某种状态，是最通用的离开表达。",pattern:"leave + 地点 / leave for + 目的地",en:"He left home early.",zh:"他很早就离开了家。",note:"leave 后直接接离开的起点；leave for 则补充前往的目的地。"},
      "depart":{mechanism:"较正式地描述从某处启程或交通工具按时离站。",pattern:"depart (from) + 起点 / depart for + 目的地",en:"The train departs from Platform 3.",zh:"列车从三号站台发车。",note:"depart 常见于公告、时刻表和正式通知。"},
      "set out":{mechanism:"强调正式开始一段旅程、任务或有目的的行动。",pattern:"set out (for + 地点) / set out to do",en:"They set out before sunrise.",zh:"他们在日出前启程。",note:"重点是旅程或行动的起点，而不只是离开建筑物。"},
      "go away":{mechanism:"表示离开当前地点并去别处，常带有一段时间不在场的意味。",pattern:"go away (to + 地点)",en:"We're going away for the weekend.",zh:"我们周末要外出几天。",note:"常用于旅行、度假或暂时离开。"},
      "take off":{mechanism:"描述飞机加速并离开地面；引申为迅速离开。",pattern:"take off (from + 机场)",en:"Our flight takes off at noon.",zh:"我们的航班中午起飞。",note:"用于航班时指起飞动作，不表示飞机抵达目的地。"},
      "start out":{mechanism:"强调从某个起点开始旅程、职业或行动过程。",pattern:"start out (from / as)",en:"We started out from the village at dawn.",zh:"我们黎明时从村庄出发。",note:"start out 聚焦起步阶段，后续旅程可以很长。"}
    }
  },
  "到达": {
    definition:"主体抵达某个目标位置，移动过程与目的地发生接触或达到。与“前往”不同，到达关注的是目标是否实现，而不是朝目标移动的过程。",
    structure:"主体移动 → 接近目标 → 抵达 / 达到目标",
    focus:"是否强调抵达地点、达到某个点或成功完成行程；目标后面的语法结构也很重要。",
    context:"抵达城市或建筑、交通工具进站、赶上某个期限、成功到达困难地点。",
    contrast:"arrive 强调抵达，arrive in/at 按地点范围选择介词；reach 直接接地点或目标，不加 to；get to 更口语；land 常用于飞机着陆；pull in 常用于列车进站；make it to 强调最终成功抵达。",
    examples:[
      {en:"We arrived at the hotel after midnight.",zh:"我们午夜后抵达酒店。",note:"arrive at 用于具体地点；抵达较大城市或国家通常用 arrive in。"},
      {en:"After three attempts, she finally made it to the summit.",zh:"尝试三次后，她终于成功登上了山顶。",note:"make it to 不只表示到达，还强调克服困难后终于做到。"}
    ],
    forms:{
      "arrive":{mechanism:"中性地描述主体抵达某个地点或时间节点。",pattern:"arrive in + 城市/国家；arrive at + 具体地点",en:"They arrived in Paris yesterday.",zh:"他们昨天抵达巴黎。",note:"城市、国家等较大范围常用 in；车站、酒店等具体地点常用 at。"},
      "reach":{mechanism:"强调移动终点或目标被触及，也可用于达到抽象目标。",pattern:"reach + 地点 / 目标",en:"We reached the village before dark.",zh:"天黑前我们到达了村庄。",note:"reach 是及物动词，后面直接接地点，不加 to。"},
      "get to":{mechanism:"口语化地表达最终到达某处。",pattern:"get to + 地点",en:"How do I get to the airport?",zh:"我怎么去机场？",note:"日常问路非常常见；注意 home、here、there 前通常不加 to。"},
      "land":{mechanism:"描述飞机或飞行物落到地面，也可指人或物成功登陆。",pattern:"land (at/in) + 地点",en:"The plane landed safely at Heathrow.",zh:"飞机安全降落在希思罗机场。",note:"land 强调从空中落地这一特定到达方式。"},
      "pull in":{mechanism:"描述列车、车辆驶入站台或停靠点。",pattern:"pull in (to/at) + 站点",en:"The train pulled in five minutes late.",zh:"火车晚点五分钟进站。",note:"这是交通场景中的动态表达，画面是车辆驶入并停靠。"},
      "make it to":{mechanism:"强调经过困难、延误或努力后成功抵达。",pattern:"make it to + 地点",en:"We made it to the airport just in time.",zh:"我们及时赶到了机场。",note:"make it 带有成功实现的意味，不只是客观报告位置变化。"}
    }
  },
  "经过": {
    definition:"主体沿路径移动，并经过某个地点、物体或区域。这个方向的核心是路径与参照物之间的关系：主体从旁边经过、穿越某区域，或沿某条路线横跨空间。",
    structure:"移动主体 → 沿路径前进 → 经过 / 穿过参照区域",
    focus:"是从旁边经过、从一侧到另一侧，还是进入某区域并穿行其中。",
    context:"经过建筑或路口、横穿道路或河流、穿过森林隧道、走捷径横切区域。",
    contrast:"pass 常指经过某处或某人；cross 强调从一边到另一边；traverse 强调穿越整个区域，语体较正式；go by 表示从旁经过；pass through 强调进入并穿过内部；cut across 常指横穿或抄近路。",
    examples:[
      {en:"We passed the old church on our way home.",zh:"我们回家途中经过了那座老教堂。",note:"pass 描述路线经过参照物，通常不表示进入教堂内部。"},
      {en:"They crossed the river by ferry.",zh:"他们乘渡船渡过了河。",note:"cross 强调从河的一边到另一边，突出跨越边界。"}
    ],
    forms:{
      "pass":{mechanism:"沿路线经过某人、地点或某个时间点，强调经过这一过程。",pattern:"pass + 人 / 地点",en:"A cyclist passed our car.",zh:"一个骑自行车的人从我们车旁经过。",note:"pass 后面直接接参照对象，不需要 through。"},
      "cross":{mechanism:"从某个边界的一侧移动到另一侧，突出跨越。",pattern:"cross + 道路 / 河流 / 边界",en:"Look both ways before you cross the street.",zh:"过马路前先向两边看看。",note:"cross 是及物动词，不说 cross across the street。"},
      "traverse":{mechanism:"穿越一个较大的区域或地形，强调完整通过，语体偏正式。",pattern:"traverse + 区域",en:"The hikers traversed the desert in six days.",zh:"徒步者用六天穿越了沙漠。",note:"比 cross 更突出穿越整个区域的过程。"},
      "go by":{mechanism:"从某人或某物旁边经过，也可表示时间流逝。",pattern:"go by + 地点/人；time goes by",en:"I watched the buses go by.",zh:"我看着一辆辆公交车驶过。",note:"这里强调车辆从观察者面前经过。"},
      "pass through":{mechanism:"进入某个空间或区域，并从其内部穿行到另一侧。",pattern:"pass through + 区域 / 通道",en:"The road passes through a small village.",zh:"这条路穿过一个小村庄。",note:"through 强调路径位于区域内部。"},
      "cut across":{mechanism:"横穿某个区域，常暗示走一条直接或更短的路线。",pattern:"cut across + 区域",en:"We cut across the park to save time.",zh:"我们抄近路穿过公园以节省时间。",note:"cut across 常带有横切、捷径的空间画面。"}
    }
  },
  "返回": {
    definition:"主体从当前位置重新移动到先前所在的位置、原来的地点或原有状态。核心是“回到参照起点”，而不是单纯改变移动方向。",
    structure:"主体离开原点 → 在别处活动 → 朝原点回移",
    focus:"参照点是说话者所在处还是主体先前的位置；是正式返回、日常回来，还是沿原路折返。",
    context:"回家、回到工作地点、返回某个国家、走错路后折返、沿原路返回。",
    contrast:"return 较中性或正式；go back 从当前位置回到之前的地方；come back 以说话者或谈话中心为参照；turn back 强调掉头；head back 强调朝回程方向走；double back 强调沿原路折返。",
    examples:[
      {en:"I'll return to the office after lunch.",zh:"午饭后我会回办公室。",note:"return 清楚表达回到先前地点，语气中性偏正式。"},
      {en:"We realized we had taken the wrong road, so we turned back.",zh:"我们意识到走错路了，于是掉头返回。",note:"turn back 突出改变当前方向、折返回去的动作。"}
    ],
    forms:{
      "return":{mechanism:"表示回到先前地点、状态或活动，语气中性至正式。",pattern:"return to + 地点/状态",en:"She returned to work on Monday.",zh:"她周一回去工作了。",note:"return 后接地点或状态时通常用 to。"},
      "go back":{mechanism:"从当前位置回到之前所在之处，日常口语常用。",pattern:"go back (to + 地点)",en:"I need to go back home.",zh:"我得回家了。",note:"强调回到先前的位置；home 前不加 to。"},
      "come back":{mechanism:"以说话者或当前谈话中心为参照，表示回来。",pattern:"come back (to + 地点)",en:"Come back soon.",zh:"早点回来。",note:"说话者把自己所在处视为参照中心，因此用 come。"},
      "turn back":{mechanism:"改变当前行进方向，掉头返回，常因障碍、危险或决定而发生。",pattern:"turn back",en:"The road was flooded, so we had to turn back.",zh:"道路被淹了，所以我们不得不掉头。",note:"重点在掉头这个动作，不只是最终回到原点。"},
      "head back":{mechanism:"朝回去的方向出发或行进，强调方向和过程。",pattern:"head back (to + 地点)",en:"It's getting late; we'd better head back.",zh:"天色晚了，我们最好往回走。",note:"head back 常用于口语，强调开始返程。"},
      "double back":{mechanism:"沿刚才走过的路线折返回去，常用于发现遗漏或走错路。",pattern:"double back (to + 地点)",en:"We doubled back to look for the keys.",zh:"我们沿原路折回去找钥匙。",note:"double back 比 go back 更突出沿原路线回头。"}
    }
  },
  "进入": {
    definition:"主体从外部跨过边界，进入某个内部空间、封闭区域、交通工具或组织活动。核心变化是主体从“外部”转到“内部”。",
    structure:"主体在边界外 → 跨越入口 / 边界 → 处于内部",
    focus:"是否强调正式进入、从外面进来、进入交通工具，或进入某种状态和活动。",
    context:"进入房间或建筑、进入车辆或船只、加入会议或组织、进入某个阶段或状态。",
    contrast:"enter 直接接地点且较正式；go into 突出向内部移动；come in 以说话者所在内部为参照；get in 常用于上车或设法进入；board 专指登上交通工具，尤其船、飞机、列车。",
    examples:[
      {en:"Please enter your password to continue.",zh:"请输入密码以继续。",note:"enter 也可表示进入系统或输入信息，这里是把数据送入指定字段。"},
      {en:"The passengers boarded the plane at Gate 12.",zh:"乘客在 12 号登机口登上了飞机。",note:"board 是交通场景中的专门表达，强调登上交通工具。"}
    ],
    forms:{
      "enter":{mechanism:"表示跨过边界进入某地、组织、阶段或系统，语气相对正式。",pattern:"enter + 地点/组织/阶段",en:"She entered the room quietly.",zh:"她悄悄地走进了房间。",note:"enter 是及物动词，后面直接接地点，不说 enter into the room。"},
      "go into":{mechanism:"从外部向内部移动，突出进入过程或深入某个领域。",pattern:"go into + 空间/领域",en:"He went into the kitchen to get some water.",zh:"他走进厨房去拿水。",note:"into 强调从外到内的方向变化。"},
      "come in":{mechanism:"以说话者所在的内部空间为参照，表示进来。",pattern:"come in",en:"It's cold outside. Come in.",zh:"外面很冷，进来吧。",note:"说话者在内部，因此用 come，而不是 go。"},
      "get in":{mechanism:"强调成功进入或进入某个较小空间，常用于汽车、房间或机构录取。",pattern:"get in (to/into) + 地点",en:"We got in the car and drove away.",zh:"我们上了车，然后开车离开。",note:"get in the car 是常见搭配；大型公共交通工具通常用 get on。"},
      "board":{mechanism:"表示登上船、飞机、火车或公交等交通工具，语体较正式。",pattern:"board + 交通工具",en:"Passengers should board the train now.",zh:"乘客现在应该上火车了。",note:"board 后直接接交通工具，不加 on。"}
    }
  },
  "逃离": {
    definition:"主体为了避开危险、威胁、控制或不利处境而离开某地或某种状态。与一般“离开”不同，逃离通常包含一个驱动因素：主体不是单纯转移位置，而是在摆脱某种风险或束缚。",
    structure:"主体处于危险 / 受困状态 → 产生脱离行动 → 离开危险范围",
    focus:"危险或束缚是什么；是仓促逃跑、成功脱身，还是摆脱某种控制。",
    context:"逃离事故现场、躲避追捕、逃出封闭空间、离开危险环境或压迫性处境。",
    contrast:"flee 强调因危险而迅速离开；escape 强调成功摆脱控制或危险；run away 突出跑开，也可用于逃避责任；get away 常强调成功脱身或暂时远离。",
    examples:[
      {en:"Residents fled the town as the fire spread.",zh:"火势蔓延时，居民纷纷逃离了这座城镇。",note:"flee 强调危险迫使人迅速离开，语气紧迫。"},
      {en:"The prisoner escaped from the building.",zh:"囚犯从那栋建筑里逃了出去。",note:"escape 突出摆脱了原本的限制或看守。"}
    ],
    forms:{
      "flee":{mechanism:"因危险、战争或威胁而迅速离开，通常带有紧迫感。",pattern:"flee + 地点/危险",en:"Many families fled the conflict zone.",zh:"许多家庭逃离了冲突地区。",note:"flee 可直接接地点，不需要 from；也可说 flee from danger。"},
      "escape":{mechanism:"强调从控制、限制或危险中成功脱身，结果意味明显。",pattern:"escape (from) + 地点/控制",en:"The dog escaped from its cage.",zh:"那只狗从笼子里逃了出来。",note:"重点是原本受限，后来摆脱了限制。"},
      "run away":{mechanism:"突出通过跑开来逃离，也可引申为逃避问题、责任或家庭。",pattern:"run away (from + 人/问题)",en:"He ran away from home at sixteen.",zh:"他十六岁时离家出走。",note:"比 flee 更日常，也常涉及主动逃避。"},
      "get away":{mechanism:"强调成功离开危险、追赶者或令人不快的环境。",pattern:"get away (from + 地点/人)",en:"The thieves got away before the police arrived.",zh:"警察赶到前，小偷已经逃脱了。",note:"get away 常突出成功脱身，未必描写具体逃跑动作。"}
    }
  }
};

// Batch 03: Locomotion and transfer (subcategory 09).
window.DIRECTION_GUIDES = Object.assign(window.DIRECTION_GUIDES || {}, {
  "移动": {
    definition:"主体的位置发生改变，从一个空间位置转移到另一个位置。它是最宽泛的运动概念，具体方式可以是步行、奔跑、旅行、飞行或驾驶。",
    structure:"移动主体 → 发生位置变化 → 从起点到达另一位置（路径可明示或省略）",
    focus:"是一般位置变化、步行/奔跑等身体运动，还是跨地点旅行或操控交通工具移动。",
    context:"描述人或物移动、日常步行、快速奔跑、长距离旅行、飞行和驾驶。",
    contrast:"move 是位置变化的总称；walk 指步行；run 指跑动；travel 强调跨地点或较长距离的旅行；fly 指飞行；drive 指驾驶车辆使其移动。",
    examples:[
      {en:"The chair moved a few inches to the left.",zh:"椅子向左移动了几英寸。",note:"move 只说明位置变化，不限定移动方式。"},
      {en:"They traveled across the country by train.",zh:"他们乘火车横穿了整个国家。",note:"travel 突出跨越较大距离的行程。"}
    ],
    forms:{
      "move":{mechanism:"最宽泛地表示位置、方向或状态发生变化，可及物也可不及物。",pattern:"move (to/toward/into...)；move + 宾语",en:"Please move the table closer to the wall.",zh:"请把桌子移到离墙近一点的地方。",note:"move 可描述主体自己移动，也可表示使另一个物体移动。"},
      "walk":{mechanism:"表示以双脚交替行走的方式移动，通常速度和动作强度低于 run。",pattern:"walk (to/along/across...)；walk + 距离",en:"I walk to work whenever the weather is good.",zh:"天气好的时候我步行上班。",note:"walk 强调步行方式；walk to work 中 to 引出目的地。"},
      "run":{mechanism:"表示快速跑动，也可引申为快速运作、延伸或管理。",pattern:"run (to/toward/across...)；run + 距离",en:"The children ran across the field.",zh:"孩子们跑过了田野。",note:"run 的具体含义依主语和语境变化；这里描述身体运动。"},
      "travel":{mechanism:"表示从一个地方前往另一个地方，常突出行程、距离或旅行活动。",pattern:"travel (to/around/through...)；travel by + 交通方式",en:"She travels to Singapore for work twice a year.",zh:"她每年因工作去新加坡两次。",note:"travel 不一定是度假，也可以是商务或日常跨地点移动。"},
      "fly":{mechanism:"表示在空中飞行，可描述鸟、飞机或乘飞机出行。",pattern:"fly (to/over/through...)；fly by + 航空方式",en:"We flew over the mountains at sunrise.",zh:"日出时我们飞越了群山。",note:"fly 可指自身飞行，也可指乘飞机；过去式 flew，过去分词 flown。"},
      "drive":{mechanism:"表示驾驶汽车等车辆移动，也可表示驱使某人或某物朝某方向变化。",pattern:"drive (to/through...)；drive + 车辆",en:"He drove us to the airport.",zh:"他开车送我们去了机场。",note:"drive 强调驾驶者控制车辆；也可用于 drive someone crazy 等引申结构。"}
    }
  },
  "运送": {
    definition:"施动者使某个人或物从一个地点转移到另一个地点。与“移动”相比，运送通常包含被移动的对象，以及使对象发生位移的施动者或运输系统。",
    structure:"运送者 / 运输工具 → 携带或发送 → 被运送对象 → 目的地",
    focus:"是随身携带、把东西带到某处、寄送货物，还是通过运输系统传递。",
    context:"搬运行李、带人或物同行、递送物品、物流运输、邮寄和货运。",
    contrast:"carry 强调携带并承受重量；transport 强调运输系统或从一地到另一地的转移；bring 以说话者或参照点为方向中心，表示带来；take 强调带走或带去；send 强调使对象出发或寄出；ship 常用于货物通过物流/船运发送；convey 较正式，强调传送人、物、信息或意义。",
    examples:[
      {en:"She carried the boxes up the stairs.",zh:"她把箱子搬上了楼梯。",note:"carry 突出携带者直接承受并移动物品。"},
      {en:"The company ships products to more than 30 countries.",zh:"这家公司向 30 多个国家运送产品。",note:"ship 常用于商业货运和物流配送。"}
    ],
    forms:{
      "carry":{mechanism:"表示人或动物携带某物移动，突出携带者与物品之间的直接承载关系。",pattern:"carry + 物品 + to/from...",en:"Can you carry this bag for me?",zh:"你能帮我拿一下这个包吗？",note:"carry 不一定意味着远距离运输，手提、肩扛都可以。"},
      "transport":{mechanism:"表示通过人力、车辆或运输系统把人或物从一地转移到另一地。",pattern:"transport + 对象 + to/from...",en:"The goods are transported by rail.",zh:"这些货物通过铁路运输。",note:"比 carry 更强调运输过程、系统或方式。"},
      "bring":{mechanism:"表示把人或物带向说话者、听话者或当前语境中的参照点。",pattern:"bring + 对象 + to/here",en:"Please bring your laptop to the meeting.",zh:"请把你的笔记本电脑带到会议上来。",note:"bring 的方向中心通常是“这里/我们所在处”，与 take 的方向视角不同。"},
      "take (along)":{mechanism:"表示把某物随身带走或带去另一个地方，方向通常远离说话者当前所在处。",pattern:"take + 对象 + to...；take + 对象 + along",en:"Don't forget to take your passport with you.",zh:"别忘了随身带上护照。",note:"take along 突出同行携带；take 与 bring 的区别取决于参照点。"},
      "send":{mechanism:"表示安排某人或某物离开当前地点并前往目标处，施动者不一定亲自运输。",pattern:"send + 对象 + to...",en:"They sent the documents to the wrong address.",zh:"他们把文件寄到了错误的地址。",note:"send 强调发出、派送或派遣，不限定具体运输方式。"},
      "ship":{mechanism:"表示通过商业运输或物流渠道发送货物，常用于商品和大批量物资。",pattern:"ship + 货物 + to...",en:"The parts are shipped from Germany.",zh:"这些零件从德国发货。",note:"ship 常见于订单、物流和供应链语境。"},
      "convey":{mechanism:"较正式地表示传送人、物或信息，也可表示表达思想和情感。",pattern:"convey + 对象 + to...",en:"Pipes convey water to the surrounding farms.",zh:"管道把水输送到周边农场。",note:"convey 可用于物理运输，也可用于 convey a message/meaning。"}
    }
  },
  "放置": {
    definition:"施动者使某个物体到达一个指定位置，并让它处于该位置。核心不仅是移动，还包括位置安排和最终摆放状态。",
    structure:"施动者 → 移动物体 → 指定位置 / 方位 → 物体处于该位置",
    focus:"是一般放置、精确安置、设置在某处、平放还是调整空间位置。",
    context:"摆放家具、放置工具、布置物品、安放设备、调整物体的位置。",
    contrast:"put 是最通用的放置；place 更强调有意识地放到某个位置，语气较正式；set 常强调把物体安置好或设置到某状态；lay 强调使物体平放或横置；position 强调精确安排位置、朝向或布局。",
    examples:[
      {en:"Put your keys on the table.",zh:"把钥匙放在桌子上。",note:"put 是日常最常见的放置表达，位置由 on the table 补充。"},
      {en:"The cameras were carefully positioned around the room.",zh:"摄像机被仔细地布置在房间各处。",note:"position 突出位置安排经过考虑，可能涉及角度和布局。"}
    ],
    forms:{
      "put":{mechanism:"宽泛地表示使某物处于某个位置或状态，日常使用频率很高。",pattern:"put + 对象 + 位置短语",en:"She put the keys in her pocket.",zh:"她把钥匙放进了口袋。",note:"put 常需要说明放到哪里；过去式和过去分词都是 put。"},
      "place":{mechanism:"有意识地把某物放到指定位置，语气比 put 更正式，也更强调安排。",pattern:"place + 对象 + 位置短语",en:"Place the form face down on the desk.",zh:"把表格正面朝下放在桌上。",note:"常用于说明书、指令和正式描述。"},
      "set":{mechanism:"把物体安置到某处，或把设备、参数设定到某个状态。",pattern:"set + 对象 + 位置/状态",en:"He set the glass beside the sink.",zh:"他把玻璃杯放在水槽旁边。",note:"set 的意义很多；这里是安放，另有 set a timer 等“设置”用法。"},
      "lay":{mechanism:"把某物平放、铺放或横置，突出物体与支撑面的姿态。",pattern:"lay + 对象 + 位置短语",en:"She laid the papers on the desk.",zh:"她把文件平放在桌上。",note:"lay 是及物动词；不要与 lie（躺、位于）混淆。"},
      "position":{mechanism:"把对象放在经过选择的特定位置或朝向，强调精确性和空间安排。",pattern:"position + 对象 + 位置短语",en:"Position the sensor near the center of the panel.",zh:"把传感器安置在面板中央附近。",note:"常用于工程、摄影、军事和空间布局语境。"}
    }
  },
  "跟随": {
    definition:"一个主体以另一个主体或事件为参照，在时间、空间或行动顺序上位于其后。可以是自然跟在后面，也可以是主动追赶或持续追踪。",
    structure:"参照主体 / 目标 → 前行或行动 → 跟随者保持在其后或沿其轨迹行动",
    focus:"是中性地跟在后面、紧追目标、持续追踪，还是仅仅沿着某条轨迹尾随。",
    context:"跟随他人行走、追逐目标、跟踪线索、沿路线尾随、跟进某项活动。",
    contrast:"follow 是最通用的跟随；chase 强调追赶并试图追上；pursue 强调持续追求、追捕或推进目标，语气较正式；trail 强调落在后面跟随，常带距离或不显眼尾随的意味。",
    examples:[
      {en:"Follow me and stay close.",zh:"跟着我，别离得太远。",note:"follow 只要求沿着对方的行动路线前进。"},
      {en:"The detective pursued the lead for several weeks.",zh:"侦探沿着这条线索追查了几个星期。",note:"pursue 可用于追查抽象目标，不局限于身体追逐。"}
    ],
    forms:{
      "follow":{mechanism:"表示在空间、顺序或行动上跟在某人/某事之后，是最宽泛的表达。",pattern:"follow + 人/路线/指示",en:"The dog followed its owner home.",zh:"狗跟着主人回了家。",note:"follow 可指物理跟随，也可指遵循规则、建议或步骤。"},
      "chase":{mechanism:"表示快速追赶某人或某物，通常带有试图抓住、追上或获得目标的动作。",pattern:"chase + 目标",en:"The children chased the ball across the yard.",zh:"孩子们追着球跑过院子。",note:"chase 强调追赶过程，不保证最终追上。"},
      "pursue":{mechanism:"表示持续追求、追捕或推进某个目标，既可用于实体目标，也可用于抽象目标。",pattern:"pursue + 人/目标/事业",en:"The police pursued the suspect across the city.",zh:"警方在全城追捕嫌疑人。",note:"pursue 比 chase 正式，也常用于 pursue a career/goal。"},
      "trail":{mechanism:"表示落在某人或某物后面跟随，常强调保持在后方、距离或不显眼地尾随。",pattern:"trail + 人/物；trail behind",en:"A small group of reporters trailed the actor.",zh:"一小群记者跟在那位演员后面。",note:"trail 可表示尾随，也可表示在比赛或进度上落后。"}
    }
  }
});

// Quality rebuild batch 13: detection, smell, taste and touch.
window.DIRECTION_GUIDES = Object.assign(window.DIRECTION_GUIDES || {}, {
  "察觉": {
    "definition": "主体通过感官、经验或推理注意到某个原本不明显的信号、变化或差异。察觉既可以是早期感知，也可以是经过辨别后识别出细节。",
    "structure": "环境 / 对象释放线索 → 主体接收线索 → 注意到异常 / 特征 → 形成初步判断",
    "focus": "perceive 感知到特征或变化；detect 发现可测量或隐蔽信号；notice 注意到；discern 辨别出细微差异；make out 在不清晰条件下勉强辨认。",
    "context": "感知环境或抽象特征用 perceive；设备或检查发现异常用 detect；日常注意到变化用 notice；区分细微差别用 discern；远处或模糊场景辨认用 make out。",
    "contrast": "perceive 强调主体感知；detect 强调发现目标或异常，常带检测意味；notice 强调注意力捕捉；discern 强调辨别能力；make out 强调线索不清晰但仍辨认出来。",
    "examples": [
      {
        "en": "The monitoring system detected an unusual pattern of login attempts.",
        "zh": "监控系统检测到异常的登录尝试模式。",
        "note": "detect 强调发现隐藏或异常信号。 "
      },
      {
        "en": "From the doorway, I could barely make out the numbers on the screen.",
        "zh": "站在门口，我几乎看不清屏幕上的数字。",
        "note": "make out 表示在不清楚条件下勉强辨认。"
      }
    ],
    "forms": {
      "perceive": {
        "mechanism": "通过感官或思维意识到某个对象、特征或变化。",
        "pattern": "perceive + 名词；perceive A as B",
        "en": "Users may perceive the warning as a sign that their account has been compromised.",
        "zh": "用户可能会把这条警告理解为账户已遭入侵的信号。",
        "note": "可指感官感知，也可指对信息的理解和解释。"
      },
      "detect": {
        "mechanism": "通过观察、测量或检测发现不易直接察觉的信号或异常。",
        "pattern": "detect + 名词；detect that...",
        "en": "The monitoring system detected an unusual pattern of login attempts.",
        "zh": "监控系统检测到异常的登录尝试模式。",
        "note": "常用于科学、技术、医疗和安全检测，强调发现目标或异常。"
      },
      "notice": {
        "mechanism": "把注意力转向某个此前未注意到的事实、变化或细节。",
        "pattern": "notice + 名词 / doing / that-clause",
        "en": "Did you notice that the report uses two different definitions of retention?",
        "zh": "你注意到报告对留存使用了两个不同的定义吗？",
        "note": "日常常用，强调注意力捕捉到信息。"
      },
      "discern": {
        "mechanism": "通过观察和判断辨别出细微差异、真实性质或隐藏结构。",
        "pattern": "discern + 名词；discern between A and B",
        "en": "Experienced reviewers can discern a meaningful improvement from random variation.",
        "zh": "经验丰富的评审人员能够区分真正的改进与随机波动。",
        "note": "比 notice 更强调辨别和判断，常用于细微或复杂差异。"
      },
      "make out": {
        "mechanism": "在视线、声音或信息不清楚时，努力辨认出对象或内容。",
        "pattern": "make out + 人 / 字 / 声音；make out what...",
        "en": "From the doorway, I could barely make out the numbers on the screen.",
        "zh": "站在门口，我几乎看不清屏幕上的数字。",
        "note": "常与 barely、couldn't 连用；可用于看清、听清或辨认。"
      }
    }
  },
  "嗅闻": {
    "definition": "主体通过嗅觉感知空气中的气味分子，并识别气味的存在、来源或性质。表达差异涉及一般闻到、主动吸鼻、辨认气味来源和短促嗅闻。",
    "structure": "气味分子进入鼻腔 → 嗅觉感知 → 主体识别气味 / 来源 / 强度",
    "focus": "smell 可表示闻到或闻起来；sniff 主动吸气闻；scent 表示嗅出气味或追踪气味，也可作名词；sniff at 表示凑近嗅闻某物。",
    "context": "一般闻到气味用 smell；主动闻一闻用 sniff；动物追踪气味或人察觉某种气息用 scent；强调对某物凑近嗅闻用 sniff at。",
    "contrast": "smell 可是被动感知，也可表示散发气味；sniff 强调主动吸鼻；scent 作动词常表示嗅出或追踪；sniff at 后接对象，强调动作方向。",
    "examples": [
      {
        "en": "I smelled smoke before the fire alarm went off.",
        "zh": "火警响起前，我就闻到了烟味。",
        "note": "smell 描述嗅觉感知到气味。 "
      },
      {
        "en": "The dog scented the missing hiker's jacket near the riverbank.",
        "zh": "狗在河岸附近嗅出了失踪徒步者夹克上的气味。",
        "note": "scent 作动词可表示嗅出或追踪气味。"
      }
    ],
    "forms": {
      "smell": {
        "mechanism": "通过嗅觉感知某种气味，也可描述对象散发什么气味。",
        "pattern": "smell + 名词；smell of + 气味；smell + adj",
        "en": "The kitchen smelled of fresh bread when we arrived.",
        "zh": "我们到达时，厨房里弥漫着新鲜面包的香味。",
        "note": "smell 可作感官动词；smell of 表示散发某种气味，smell + adj 描述气味性质。"
      },
      "sniff": {
        "mechanism": "主动快速吸气以闻某种气味，也可表示抽鼻子。",
        "pattern": "sniff + 名词；sniff at + 对象",
        "en": "She sniffed the milk to check whether it had gone sour.",
        "zh": "她闻了闻牛奶，检查它是否变酸。",
        "note": "强调主动嗅闻动作；sniff 也可指因哭泣或感冒而抽鼻子。"
      },
      "scent": {
        "mechanism": "通过嗅觉发现、辨认或追踪某个气味来源。",
        "pattern": "scent + 人 / 物 / 线索；scent out + 对象",
        "en": "The search dog scented the missing hiker's jacket near the riverbank.",
        "zh": "搜救犬在河岸附近嗅出了失踪徒步者夹克上的气味。",
        "note": "作动词较常用于动物追踪或发现线索；scent 也常作名词表示香气。"
      },
      "sniff at": {
        "mechanism": "把鼻子凑近某物吸气嗅闻，强调嗅闻的对象和动作方向。",
        "pattern": "sniff at + 名词",
        "en": "The cat sniffed at the unfamiliar package before backing away.",
        "zh": "猫先嗅了嗅那个陌生包裹，然后向后退开。",
        "note": "常描述动物或人对具体物品的嗅闻动作。"
      }
    }
  },
  "品尝": {
    "definition": "主体通过味觉接触食物或饮料，识别味道、品质和口感。品尝可以是一般吃喝，也可以是少量试味、细细品味或尝一口。",
    "structure": "食物 / 饮料进入口腔 → 味觉感知 → 判断味道 / 品质 → 继续食用或作出评价",
    "focus": "taste 可表示尝味或尝起来；sample 少量试吃；savor 细细品味并享受；have a taste of 尝一口或体验某种味道。",
    "context": "一般尝味用 taste；试吃新产品或少量尝试用 sample；慢慢享受复杂风味用 savor；邀请别人尝一点用 have a taste of。",
    "contrast": "taste 可指主动品尝，也可作系动词描述味道；sample 强调试样或少量尝试；savor 强调有意识地享受味道；have a taste of 更口语，常指尝一口。",
    "examples": [
      {
        "en": "Taste the sauce before adding more salt.",
        "zh": "再加盐之前先尝一下酱汁。",
        "note": "taste 作动词表示主动品尝。 "
      },
      {
        "en": "She savored the first cup of coffee after a long night shift.",
        "zh": "漫长的夜班结束后，她细细品味了第一杯咖啡。",
        "note": "savor 强调慢慢享受味道。"
      }
    ],
    "forms": {
      "taste": {
        "mechanism": "通过味觉尝试食物或饮料，也可描述某物呈现出的味道。",
        "pattern": "taste + 食物；taste + adj；taste of + 味道",
        "en": "Taste the sauce before adding more salt.",
        "zh": "再加盐之前先尝一下酱汁。",
        "note": "taste 可作及物动词表示品尝，也可作系动词表示尝起来；taste of 可表示带某种味道。"
      },
      "sample": {
        "mechanism": "少量尝试食物、饮料或产品，以判断其品质或特征。",
        "pattern": "sample + 食物 / 饮料 / 产品",
        "en": "Visitors can sample several regional cheeses at the market.",
        "zh": "游客可以在市场上试吃几种当地奶酪。",
        "note": "强调试样、少量尝试；也可用于样本、产品和服务。"
      },
      "savor": {
        "mechanism": "缓慢而专注地体验味道或某种愉悦经历，强调享受过程。",
        "pattern": "savor + 食物 / 时刻 / 体验",
        "en": "She savored the first cup of coffee after a long night shift.",
        "zh": "漫长的夜班结束后，她细细品味了第一杯咖啡。",
        "note": "比 taste 更强调享受和细细体会，也可用于抽象体验。"
      },
      "have a taste of": {
        "mechanism": "尝一小口某种食物或饮料，也可比喻短暂体验某种经历。",
        "pattern": "have a taste of + 食物 / 经历",
        "en": "Would you like to have a taste of the soup before we serve it?",
        "zh": "正式上菜前，你想先尝一口汤吗？",
        "note": "常用于邀请试吃；比 taste 更口语和委婉。"
      }
    }
  },
  "触摸": {
    "definition": "主体通过皮肤接触物体表面，获得温度、质地、压力或形状信息。触摸可以是轻微接触、主动摸索、抚摸，也可以是处理或摆弄物体。",
    "structure": "身体部位 / 工具接触对象 → 皮肤感知压力 / 温度 / 纹理 → 识别性质或作出动作",
    "focus": "touch 一般接触；feel 通过触觉感知质地或温度；stroke 轻柔、连续地抚摸；handle 用手拿取或操作物体。",
    "context": "一般接触或碰到用 touch；摸一摸判断质地用 feel；表达安抚或轻柔抚摸用 stroke；搬运、操作或处理设备用 handle。",
    "contrast": "touch 强调接触发生；feel 强调通过触觉感知性质；stroke 是有方向、连续且通常轻柔的动作；handle 强调控制或操作对象，未必是为了感知触觉。",
    "examples": [
      {
        "en": "Do not touch the exposed wires while the power is on.",
        "zh": "通电时不要触碰裸露的电线。",
        "note": "touch 强调身体与物体发生接触。 "
      },
      {
        "en": "The technician handled the optical sensor with clean gloves.",
        "zh": "技术人员戴着干净手套操作光学传感器。",
        "note": "handle 强调拿取和操作对象。"
      }
    ],
    "forms": {
      "touch": {
        "mechanism": "使身体或某物与目标表面发生接触，强调接触动作本身。",
        "pattern": "touch + 人 / 物；touch sb on + 身体部位",
        "en": "Do not touch the exposed wires while the power is on.",
        "zh": "通电时不要触碰裸露的电线。",
        "note": "touch 可表示物理接触，也可表示情感触动；通常直接接宾语。"
      },
      "feel": {
        "mechanism": "通过触觉感知对象的温度、质地、硬度或形状。",
        "pattern": "feel + 名词 / 宾语 + adj；feel for + 对象",
        "en": "Feel the fabric to see whether it is soft enough for the lining.",
        "zh": "摸一摸这块布，看看它是否足够柔软，适合做衬里。",
        "note": "强调触觉获取信息；feel 也可表示情绪或身体感受。"
      },
      "stroke": {
        "mechanism": "用手轻柔、连续地抚摸表面或动物，常带安抚或亲昵意味。",
        "pattern": "stroke + 人 / 动物 / 表面",
        "en": "He gently stroked the old dog's head.",
        "zh": "他轻轻抚摸着那只老狗的头。",
        "note": "强调平滑、连续的抚摸动作；与 tap（轻拍）不同。"
      },
      "handle (an object)": {
        "mechanism": "用手拿取、控制或操作某个对象，重点是处理过程而非单纯接触。",
        "pattern": "handle + 工具 / 设备 / 材料",
        "en": "The technician handled the optical sensor with clean gloves.",
        "zh": "技术人员戴着干净手套操作光学传感器。",
        "note": "常用于设备、材料、货物和任务；也可比喻处理问题。"
      }
    }
  }
});

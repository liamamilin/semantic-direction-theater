// Quality rebuild batch 24: protection, union, separation, association and visits.
window.DIRECTION_GUIDES = Object.assign(window.DIRECTION_GUIDES || {}, {
  "保护": {
    "definition": "主体采取行动或建立机制，降低对象受到伤害、损失、侵害或风险的可能性。保护可以是抵御攻击、守卫具体对象、设置屏障、照料他人或通过制度保障权益。",
    "structure": "识别潜在威胁 → 采取防护措施 / 提供支持 → 阻止伤害或降低损失 → 维持安全 / 权益",
    "focus": "protect 通用保护；defend 抵御攻击或指控；guard 看守具体对象；shield 遮挡伤害；look after 照顾；safeguard 通过措施保障权益或安全。",
    "context": "一般保护人或物用 protect；面对攻击或指控用 defend；守卫地点或对象用 guard；挡住外部影响用 shield；照顾生活需要用 look after；制度化保护数据、权益或资源用 safeguard。",
    "contrast": "protect 范围最广；defend 强调抵御攻击或为某方辩护；guard 强调看守；shield 强调形成屏障；look after 强调持续照料；safeguard 常指通过制度或预防措施保障。",
    "examples": [
      {
        "en": "The encryption layer protects customer records from unauthorized access.",
        "zh": "加密层保护客户记录，防止未经授权的访问。",
        "note": "protect from 表示使对象免受某种威胁。 "
      },
      {
        "en": "The policy safeguards employees' right to report safety concerns.",
        "zh": "这项政策保障员工报告安全问题的权利。",
        "note": "safeguard 强调通过制度措施保障权益。"
      }
    ],
    "forms": {
      "protect": {
        "mechanism": "采取措施使对象免受伤害、侵害或风险。",
        "pattern": "protect + 人 / 物 + from / against + 威胁",
        "en": "The encryption layer protects customer records from unauthorized access.",
        "zh": "加密层保护客户记录，防止未经授权的访问。",
        "note": "常见 protect sb/sth from/against sth；可用于实体、信息和权益。"
      },
      "defend": {
        "mechanism": "抵御外部攻击、指控或威胁，也可为某人或某观点辩护。",
        "pattern": "defend + 人 / 物 + against + 威胁；defend a position",
        "en": "The security team defended the network against repeated intrusion attempts.",
        "zh": "安全团队抵御了多次网络入侵尝试。",
        "note": "强调抵御攻击或辩护，不只是一般防护。"
      },
      "guard": {
        "mechanism": "看守或守卫某个地点、对象或人员，防止未经允许的接近或损害。",
        "pattern": "guard + 地点 / 人 / 物；guard against + 风险",
        "en": "Two officers guarded the entrance throughout the night.",
        "zh": "两名警员整夜守卫着入口。",
        "note": "强调持续看守；guard against 也可表示防范某种风险。"
      },
      "shield": {
        "mechanism": "用屏障、隔离或保护措施挡住外部伤害或影响。",
        "pattern": "shield + 人 / 物 + from + 威胁",
        "en": "The canopy shields the equipment from direct sunlight and rain.",
        "zh": "遮棚保护设备免受阳光直射和雨水侵袭。",
        "note": "突出阻隔外部影响；也可比喻 shield sb from criticism。"
      },
      "look after": {
        "mechanism": "持续照顾某人或某物，负责其安全、需要或日常维护。",
        "pattern": "look after + 人 / 物",
        "en": "Her brother looked after the children while she was in hospital.",
        "zh": "她住院期间，哥哥照顾孩子们。",
        "note": "强调照料和负责，不等同于抵御攻击。"
      },
      "safeguard": {
        "mechanism": "通过规则、设计或预防措施保障某种权益、资源或安全。",
        "pattern": "safeguard + 权益 / 数据 / 资源；safeguard against",
        "en": "The policy safeguards employees' right to report safety concerns.",
        "zh": "这项政策保障员工报告安全问题的权利。",
        "note": "常用于制度、合规、数据和公共利益保护。"
      }
    }
  },
  "结合": {
    "definition": "两个或多个主体、部分或关系连接起来，形成共同整体、伙伴关系或制度联系。结合可以是婚姻关系、正式结婚、联合行动、建立合作伙伴关系或把要素配套起来。",
    "structure": "对象 A + 对象 B → 建立连接 / 结合关系 → 形成共同整体 / 伙伴关系 / 配套系统",
    "focus": "marry 结婚或结合；wed 正式结婚；unite with 联合；join with 与某方共同参与；partner with 建立伙伴关系；couple with 把两个因素连接或配套。",
    "context": "婚姻关系用 marry / wed；群体或组织联合用 unite with / join with；建立业务合作用 partner with；两个因素配套关联用 couple with。",
    "contrast": "marry 是通用结婚表达，也可比喻结合；wed 较正式或文学化；unite with 强调联合成整体；join with 强调一起参与行动；partner with 强调合作伙伴关系；couple with 强调两个要素相连。",
    "examples": [
      {
        "en": "The nonprofit partnered with local clinics to expand access to screening.",
        "zh": "这家非营利组织与当地诊所合作，扩大筛查服务的可及性。",
        "note": "partner with 强调建立合作伙伴关系。 "
      },
      {
        "en": "The new policy couples financial incentives with regular performance reviews.",
        "zh": "新政策将经济激励与定期绩效评估结合起来。",
        "note": "couple with 表示两个因素配套关联。"
      }
    ],
    "forms": {
      "marry": {
        "mechanism": "与某人建立婚姻关系，也可比喻把不同要素结合在一起。",
        "pattern": "marry + 人；marry A with B",
        "en": "The designer married traditional materials with a modern production method.",
        "zh": "设计师将传统材料与现代生产方法结合起来。",
        "note": "可指结婚，也可比喻结合两种风格、方法或元素。"
      },
      "wed": {
        "mechanism": "以较正式或文学化方式表示结婚，也可用于正式婚礼叙述。",
        "pattern": "wed + 人；be wed to",
        "en": "The couple wed in a small ceremony attended by close friends.",
        "zh": "这对新人在亲友参加的小型仪式上结婚了。",
        "note": "比 marry 更正式或文学化；现代口语通常用 get married。"
      },
      "unite with": {
        "mechanism": "与另一方联合，形成更大的整体或共同力量。",
        "pattern": "unite with + 人 / 组织 + to do",
        "en": "Several community groups united with the council to restore the public garden.",
        "zh": "几个社区团体与市议会联合起来修复公共花园。",
        "note": "强调联合行动或形成共同体。"
      },
      "join with": {
        "mechanism": "与另一方共同参与某项行动、计划或倡议。",
        "pattern": "join with + 人 / 组织 + in doing",
        "en": "The research center joined with two universities in developing the shared benchmark.",
        "zh": "研究中心与两所大学共同开发了这套共享基准。",
        "note": "强调共同参与行动；join 可直接接组织或活动，with 强调伙伴。"
      },
      "partner with": {
        "mechanism": "与另一方建立合作伙伴关系，共同提供服务或完成项目。",
        "pattern": "partner with + 人 / 组织 + to do",
        "en": "The nonprofit partnered with local clinics to expand access to screening.",
        "zh": "这家非营利组织与当地诊所合作，扩大筛查服务的可及性。",
        "note": "常用于商业、机构和项目合作，强调伙伴关系。"
      },
      "couple with": {
        "mechanism": "把两个要素连接起来，使其形成配套、相互关联或共同作用。",
        "pattern": "couple A with B；A be coupled with B",
        "en": "The new policy couples financial incentives with regular performance reviews.",
        "zh": "新政策将经济激励与定期绩效评估结合起来。",
        "note": "常用于政策、机制和系统设计；强调两个因素相互配套。"
      }
    }
  },
  "分离": {
    "definition": "原本连接、共同存在或属于同一整体的对象被拆开、分开或结束关系。分离可以是物理拆分、退出群体、婚姻结束或关系断裂。",
    "structure": "原有连接 / 共同体 → 分离行动 / 过程 → 对象各自独立或关系终止",
    "focus": "part 分开或各自离去；separate 使对象分离；split from 脱离群体；divorce 结束婚姻或使某事脱离；break up 关系或整体解体；break with 断绝关系或传统联系。",
    "context": "分别离开用 part；物理拆分或分类用 separate；脱离组织或阵营用 split from；婚姻关系结束用 divorce；恋爱关系或组织解散用 break up；断绝立场或传统联系用 break with。",
    "contrast": "part 常表示双方各自离开；separate 强调把连接的部分分开；split from 强调从原群体脱离；divorce 专指婚姻或比喻性彻底脱离；break up 常指关系结束或整体解体；break with 强调主动断绝联系或传统。",
    "examples": [
      {
        "en": "The two departments separated their budgets to make accountability clearer.",
        "zh": "两个部门将预算分开，以便明确责任。",
        "note": "separate 强调把原本关联的部分分开。 "
      },
      {
        "en": "The founder broke with the company's original strategy and launched a different product line.",
        "zh": "创始人脱离了公司的原有战略，推出了另一条产品线。",
        "note": "break with 强调主动断绝原有立场或传统。"
      }
    ],
    "forms": {
      "part": {
        "mechanism": "原本相连或共同的人、物分开，各自离去或不再一起行动。",
        "pattern": "part from + 人 / 地点；part company with",
        "en": "The two colleagues parted after the conference and returned to their respective offices.",
        "zh": "会议结束后，两位同事分别离开，回到了各自的办公室。",
        "note": "常用于分别离开；part company with 也可表示结束合作或分歧。"
      },
      "separate": {
        "mechanism": "把原本连接、混合或共同的对象分开，使其各自独立。",
        "pattern": "separate A from B；separate into + 类别",
        "en": "The laboratory separates contaminated samples from the clean batch.",
        "zh": "实验室将受污染的样本与干净批次分开。",
        "note": "强调分离动作或结果；可用于物理、组织和分类。"
      },
      "split (from)": {
        "mechanism": "从原有群体、组织或阵营中分离出来，形成独立部分。",
        "pattern": "split from + 群体 / 组织",
        "en": "The regional office split from the parent organization and became an independent entity.",
        "zh": "地区办公室脱离母组织，成为一个独立实体。",
        "note": "常指组织、政治派别或群体分裂；也可用于关系。"
      },
      "divorce": {
        "mechanism": "结束婚姻关系，也可比喻使某个概念或决策与原有因素彻底脱离。",
        "pattern": "divorce + 人；divorce A from B",
        "en": "The policy cannot be divorced from the economic conditions in which it was created.",
        "zh": "这项政策无法与其产生时的经济条件割裂开来。",
        "note": "可指法律上的离婚，也可比喻彻底割裂两个相关因素。"
      },
      "break up": {
        "mechanism": "结束恋爱关系、解散群体或使一个整体分裂成多个部分。",
        "pattern": "break up with + 人；break up + 组织 / 物",
        "en": "The band broke up after its members disagreed about the future direction.",
        "zh": "乐队成员对未来方向产生分歧后，乐队解散了。",
        "note": "常用于恋爱关系、团队解散或整体破碎。"
      },
      "break with": {
        "mechanism": "主动断绝与某人、组织、立场或传统的联系。",
        "pattern": "break with + 人 / 组织 / 传统",
        "en": "The founder broke with the company's original strategy and launched a different product line.",
        "zh": "创始人脱离了公司的原有战略，推出了另一条产品线。",
        "note": "强调主动决裂或不再遵循原有传统。"
      }
    }
  },
  "交往": {
    "definition": "主体与他人建立并维持社会接触，可能是一般联系、友好相处、结交朋友或参与社交活动。交往可以描述关系是否存在，也可以描述相处质量。",
    "structure": "主体 A ↔ 主体 B → 建立 / 维持社会接触 → 形成关系 / 互动模式",
    "focus": "associate with 与某人交往或联系；get along with 相处融洽；befriend 主动结交朋友；socialize with 参与社交活动。",
    "context": "描述社会联系或来往用 associate with；说明相处是否融洽用 get along with；强调主动建立友谊用 befriend；参加聚会或社交活动用 socialize with。",
    "contrast": "associate with 可中性表示联系，也可能暗示某种社会圈子；get along with 评价相处质量；befriend 强调建立友谊的主动行为；socialize with 强调社交互动，不一定形成深厚关系。",
    "examples": [
      {
        "en": "She associates with researchers from several universities through the standards committee.",
        "zh": "她通过标准委员会与几所大学的研究人员保持联系。",
        "note": "associate with 表示持续的社会或专业联系。 "
      },
      {
        "en": "He gets along well with colleagues who challenge his assumptions.",
        "zh": "他与那些会挑战自己假设的同事相处得很好。",
        "note": "get along with 强调相处融洽。"
      }
    ],
    "forms": {
      "associate with": {
        "mechanism": "与某人或某个群体保持联系、来往或建立关联。",
        "pattern": "associate with + 人 / 群体；be associated with",
        "en": "She associates with researchers from several universities through the standards committee.",
        "zh": "她通过标准委员会与几所大学的研究人员保持联系。",
        "note": "可中性表示交往，也可表示某人被视为与某群体有关。"
      },
      "get along with": {
        "mechanism": "与某人相处融洽，互动过程中冲突较少或彼此适应。",
        "pattern": "get along with + 人",
        "en": "He gets along well with colleagues who challenge his assumptions.",
        "zh": "他与那些会挑战自己假设的同事相处得很好。",
        "note": "强调相处质量；get on with 是常见英式对应表达。"
      },
      "befriend": {
        "mechanism": "主动与某人建立友谊，通常包含接近、帮助或接纳对方。",
        "pattern": "befriend + 人",
        "en": "A local family befriended the exchange student during her first month in the city.",
        "zh": "一户当地家庭在交换生到这座城市的第一个月里与她结为朋友。",
        "note": "强调建立友谊的主动行为，常用于陌生人或处境孤立者。"
      },
      "socialize with": {
        "mechanism": "与某人参加社交活动、闲聊或进行非正式互动。",
        "pattern": "socialize with + 人 / 群体",
        "en": "The interns were encouraged to socialize with colleagues from other departments.",
        "zh": "实习生被鼓励与其他部门的同事进行社交。",
        "note": "强调社交活动和互动，不一定形成长期亲密关系。"
      }
    }
  },
  "拜访": {
    "definition": "主体有目的地前往某人所在处或某个地点，与对方会面、探望或进行短暂停留。拜访可以是正式访问、私人探望或顺道短访。",
    "structure": "访客 → 选择拜访对象 / 地点 → 前往并建立接触 → 会面 / 探望 / 短暂停留",
    "focus": "visit 通用拜访或参观；call on 较正式拜访某人；drop in on 顺道短访；look in on 短暂探望或查看情况。",
    "context": "一般拜访和参观地点用 visit；正式拜访客户或某人用 call on；非正式顺道到访用 drop in on；短暂探望或确认某人情况用 look in on。",
    "contrast": "visit 最通用，可用于人和地点；call on 常指正式拜访某人，也可表示号召；drop in on 强调未正式安排的短暂到访；look in on 强调短暂查看或探望，常带关心。",
    "examples": [
      {
        "en": "The regional manager visited the factory to review the new safety procedures.",
        "zh": "区域经理到工厂拜访并检查了新的安全流程。",
        "note": "visit 可用于正式访问地点或人员。 "
      },
      {
        "en": "I looked in on my neighbor after hearing that she had been unwell.",
        "zh": "听说邻居身体不适后，我顺道去看望了她。",
        "note": "look in on 强调短暂探望或查看情况。"
      }
    ],
    "forms": {
      "visit": {
        "mechanism": "前往某人处或某个地点进行访问、探望或参观。",
        "pattern": "visit + 人 / 地点；pay a visit to + 人 / 地点",
        "en": "The regional manager visited the factory to review the new safety procedures.",
        "zh": "区域经理到工厂拜访并检查了新的安全流程。",
        "note": "可用于拜访人、参观地点或访问机构；visit 不需要 to。"
      },
      "call on": {
        "mechanism": "较正式地前往拜访某人，也可表示向某人提出要求或号召。",
        "pattern": "call on + 人；call on sb to do",
        "en": "The sales director called on several long-term clients during the regional tour.",
        "zh": "销售总监在区域巡访期间拜访了几位长期客户。",
        "note": "常用于正式拜访；也可表示呼吁某人采取行动。"
      },
      "drop in on": {
        "mechanism": "未经正式安排地顺道短暂拜访某人。",
        "pattern": "drop in on + 人",
        "en": "I dropped in on an old colleague while I was near her office.",
        "zh": "我经过一位老同事办公室附近时，顺道去看了看她。",
        "note": "非正式、短暂、通常没有提前安排；drop in 可不接 on 表示顺道到访。"
      },
      "look in on": {
        "mechanism": "短暂探望某人或查看某处情况，常带关心或确认意味。",
        "pattern": "look in on + 人 / 地点",
        "en": "I looked in on my neighbor after hearing that she had been unwell.",
        "zh": "听说邻居身体不适后，我顺道去看望了她。",
        "note": "强调短暂查看或探望，常用于关心某人的状况。"
      }
    }
  }
});

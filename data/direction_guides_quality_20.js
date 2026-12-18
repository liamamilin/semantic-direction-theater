// Quality rebuild batch 20: avoidance, giving up and persistence.
window.DIRECTION_GUIDES = Object.assign(window.DIRECTION_GUIDES || {}, {
  "回避": {
    "definition": "主体为了避免风险、不适、责任或某种结果，主动不接近某对象、不参与某活动或不采取某行动。回避可以是暂时避开，也可以是有意识地克制行为。",
    "structure": "识别不希望面对的对象 / 结果 → 评估风险或代价 → 选择不接触 / 不参与 / 不执行",
    "focus": "avoid 避免或躲开；refrain from 主动克制不做；shun 刻意避开或排斥；abstain from 自愿不参与；steer clear of 有意识地绕开；eschew 正式地避免某种做法。",
    "context": "一般避免风险用 avoid；强调自我克制用 refrain from；社会性排斥或刻意避开用 shun；不参与某行为或消费用 abstain from；提醒绕开麻烦用 steer clear of；正式表达拒绝采用某方法用 eschew。",
    "contrast": "avoid 范围最广；refrain from 强调自我约束；shun 常带社会排斥或强烈回避；abstain from 常用于投票、饮酒、参与活动；steer clear of 口语形象；eschew 正式且常用于方法、习惯或选择。",
    "examples": [
      {
        "en": "The team avoided making causal claims that the experiment could not support.",
        "zh": "团队避免提出实验无法支持的因果主张。",
        "note": "avoid doing 表示主动不做某事。 "
      },
      {
        "en": "The company has chosen to eschew third-party tracking in its mobile application.",
        "zh": "这家公司选择在其移动应用中避免使用第三方追踪。",
        "note": "eschew 正式表达有意识地拒绝采用某做法。"
      }
    ],
    "forms": {
      "avoid": {
        "mechanism": "主动不接触、不进入或不采取某行为，以防止不希望的结果。",
        "pattern": "avoid + 名词 / doing",
        "en": "The team avoided making causal claims that the experiment could not support.",
        "zh": "团队避免提出实验无法支持的因果主张。",
        "note": "avoid 后接名词或动名词，不接 to do。"
      },
      "refrain from": {
        "mechanism": "有意识地克制自己不做某事，常涉及行为规范或自我控制。",
        "pattern": "refrain from + 名词 / doing",
        "en": "Please refrain from sharing the draft outside the review group.",
        "zh": "请不要在评审小组之外分享这份草稿。",
        "note": "较正式，强调自我约束；from 后接名词或动名词。"
      },
      "shun": {
        "mechanism": "刻意避开某人、群体或行为，常带强烈排斥意味。",
        "pattern": "shun + 人 / 事 / doing",
        "en": "After the scandal, several partners shunned the organization.",
        "zh": "丑闻发生后，几家合作伙伴都刻意避开了这个组织。",
        "note": "比 avoid 更强，常暗示社会排斥或有意疏远。"
      },
      "abstain from": {
        "mechanism": "自愿不参与某项活动或不使用某种东西，常出于原则或规则。",
        "pattern": "abstain from + 名词 / doing",
        "en": "The committee chair abstained from voting because of a conflict of interest.",
        "zh": "委员会主席因存在利益冲突而放弃投票。",
        "note": "常用于投票、饮酒、参与活动和正式程序。"
      },
      "steer clear of": {
        "mechanism": "有意识地绕开某个风险、麻烦或不适合接触的对象。",
        "pattern": "steer clear of + 人 / 事 / doing",
        "en": "New investors should steer clear of products they cannot explain or evaluate.",
        "zh": "新投资者应当避开自己无法解释或评估的产品。",
        "note": "口语化、形象化，强调主动绕开潜在麻烦。"
      },
      "eschew": {
        "mechanism": "正式地选择不采用某种方法、习惯或做法。",
        "pattern": "eschew + 名词 / doing",
        "en": "The company has chosen to eschew third-party tracking in its mobile application.",
        "zh": "这家公司选择在其移动应用中避免使用第三方追踪。",
        "note": "较正式，常用于政策、写作和价值选择。"
      }
    }
  },
  "放弃": {
    "definition": "主体停止追求、持有或执行某个目标、权利、计划或习惯。放弃可以是主动退出、永久舍弃、正式 relinquish，也可以是暂时不做或不再坚持。",
    "structure": "原有目标 / 权利 / 行动 → 评估成本 / 可行性 → 停止投入或 relinquish → 转向其他选择",
    "focus": "give up 停止努力或戒除习惯；abandon 放弃计划或离开对象；renounce 正式宣布放弃权利或信念；forgo 主动舍弃某种利益；drop 停止某项计划或话题。",
    "context": "停止尝试或戒除习惯用 give up；放弃项目或计划用 abandon；正式放弃权利、身份或信仰用 renounce；为了更大目标舍弃好处用 forgo；取消某项安排或不再继续用 drop。",
    "contrast": "give up 常强调停止努力或习惯；abandon 更彻底，常有不再照管的意味；renounce 正式且常涉及权利、信仰或身份；forgo 强调主动放弃可得利益；drop 较口语，可指取消计划或停止讨论。",
    "examples": [
      {
        "en": "They gave up trying to recover the corrupted file after the backup checks failed.",
        "zh": "备份检查失败后，他们放弃了恢复损坏文件的尝试。",
        "note": "give up 强调停止继续努力。 "
      },
      {
        "en": "The candidate renounced his claim to the leadership position.",
        "zh": "这名候选人正式放弃了对领导职位的主张。",
        "note": "renounce 常用于正式放弃权利或主张。"
      }
    ],
    "forms": {
      "give up": {
        "mechanism": "停止继续尝试、追求或维持某种习惯，常表示不再坚持。",
        "pattern": "give up + 名词 / doing",
        "en": "They gave up trying to recover the corrupted file after the backup checks failed.",
        "zh": "备份检查失败后，他们放弃了恢复损坏文件的尝试。",
        "note": "give up doing 表示停止做某事；give up a habit 表示戒除习惯。"
      },
      "abandon": {
        "mechanism": "彻底放弃某个计划、项目或对象，不再继续投入或照管。",
        "pattern": "abandon + 计划 / 项目 / 地点 / doing",
        "en": "The team abandoned the original design after repeated safety failures.",
        "zh": "多次安全测试失败后，团队放弃了最初的设计。",
        "note": "比 give up 更有彻底退出、不再照管的意味。"
      },
      "renounce": {
        "mechanism": "正式声明放弃某种权利、身份、主张或信仰。",
        "pattern": "renounce + 权利 / 身份 / 主张",
        "en": "The candidate renounced his claim to the leadership position.",
        "zh": "这名候选人正式放弃了对领导职位的主张。",
        "note": "正式用语，常用于法律、政治、宗教和公共声明。"
      },
      "forgo": {
        "mechanism": "为了其他目标或原则，主动放弃本来可以获得的利益或享受。",
        "pattern": "forgo + 名词 / doing",
        "en": "She chose to forgo the bonus in exchange for additional research time.",
        "zh": "她选择放弃奖金，以换取更多研究时间。",
        "note": "强调主动舍弃本可得到的东西；过去式 forwent，过去分词 forgone。"
      },
      "drop": {
        "mechanism": "停止某项安排、活动、话题或计划，常带有取消或不再继续的意味。",
        "pattern": "drop + 名词；drop out of + 活动 / 项目",
        "en": "The team dropped the feature because it added complexity without improving usability.",
        "zh": "团队取消了这项功能，因为它增加了复杂度却没有改善易用性。",
        "note": "较口语，常用于取消计划、停止话题或退出项目。"
      }
    }
  },
  "坚持": {
    "definition": "主体在遇到阻力、质疑或成本时，仍持续维持某个立场、行动或要求。坚持可以是持续实践、坚持观点，也可以是拒绝降低条件。",
    "structure": "确立立场 / 行动 → 遇到阻力 / 反对 → 维持选择或要求 → 持续执行",
    "focus": "insist on 坚持要求或主张；persist in 持续做某事；stick to 遵守计划或原则；hold out for 不愿妥协，继续等待更好的条件。",
    "context": "坚持要求或观点用 insist on；强调持续做某行为用 persist in；遵守既定规则或计划用 stick to；谈判中坚持更好条件用 hold out for。",
    "contrast": "insist on 强调主张或要求；persist in 强调即使困难仍继续；stick to 强调不偏离计划、原则或承诺；hold out for 强调拒绝较差条件并等待目标条件。",
    "examples": [
      {
        "en": "The lead engineer insisted on repeating the test with an independent dataset.",
        "zh": "首席工程师坚持使用独立数据集重新进行测试。",
        "note": "insist on 强调坚持某项要求。 "
      },
      {
        "en": "Despite the delay, the team stuck to the original safety checklist.",
        "zh": "尽管进度延误，团队仍坚持执行原定的安全检查清单。",
        "note": "stick to 强调不偏离既定规则或计划。"
      }
    ],
    "forms": {
      "insist on": {
        "mechanism": "坚持某项要求、条件或立场，认为它不应被轻易改变。",
        "pattern": "insist on + 名词 / doing；insist that...",
        "en": "The lead engineer insisted on repeating the test with an independent dataset.",
        "zh": "首席工程师坚持使用独立数据集重新进行测试。",
        "note": "on 是介词，后接名词或动名词；insist that 可引出要求或坚持的观点。"
      },
      "persist in": {
        "mechanism": "即使遇到困难或反对，仍持续进行某项行为。",
        "pattern": "persist in + 名词 / doing",
        "en": "She persisted in checking the source data until every discrepancy was explained.",
        "zh": "她坚持核查源数据，直到每一处差异都得到解释。",
        "note": "强调持续行动和不轻易放弃；常用于努力或不良习惯。"
      },
      "stick to": {
        "mechanism": "持续遵守或维持既定计划、规则、原则或承诺，不偏离它。",
        "pattern": "stick to + 计划 / 规则 / 原则 / doing",
        "en": "Despite the delay, the team stuck to the original safety checklist.",
        "zh": "尽管进度延误，团队仍坚持执行原定的安全检查清单。",
        "note": "强调不偏离既定安排；过去式 stuck。"
      },
      "hold out for": {
        "mechanism": "拒绝接受较差条件，继续等待自己希望得到的条件或结果。",
        "pattern": "hold out for + 条件 / 价格 / 结果",
        "en": "The union held out for a safer staffing ratio during negotiations.",
        "zh": "谈判期间，工会坚持要求更安全的人员配置比例。",
        "note": "常用于谈判、薪酬和条件协商，强调不愿过早妥协。"
      }
    }
  }
});

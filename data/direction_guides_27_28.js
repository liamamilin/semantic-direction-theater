// Batch 13: Emotion and attitude (18 directions).
window.DIRECTION_GUIDES = Object.assign(window.DIRECTION_GUIDES || {}, {
  "喜爱": {
    "definition": "主体对某人、事物或活动产生正向情感，愿意接近、享受或持续投入。",
    "structure": "对象 → 形成正向情感评价 → 产生亲近 / 享受 / 投入倾向",
    "focus": "区分一般喜欢、强烈爱意、享受活动、对某人有好感，以及从某事中获得愉悦。",
    "context": "like 一般喜欢；love 强烈喜爱；enjoy 从活动中获得乐趣；be fond of 有好感；care for 喜爱或关怀；delight in 从某事中感到愉悦。",
    "contrast": "like 一般喜欢；love 强烈喜爱；enjoy 从活动中获得乐趣；be fond of 有好感；care for 喜爱或关怀；delight in 从某事中感到愉悦。",
    "examples": [
      {
        "en": "I like the way this system works.",
        "zh": "我喜欢这个系统的工作方式。",
        "note": "like 是最一般的喜爱表达。"
      },
      {
        "en": "She enjoys solving difficult problems.",
        "zh": "她喜欢解决难题。",
        "note": "enjoy 突出从活动或体验中获得乐趣。"
      }
    ],
    "forms": {
      "like": {
        "mechanism": "一般正向偏好，强度适中，适用于人、物和活动。",
        "pattern": "like + 情感对象 / 触发事件",
        "en": "I like the way this system works.",
        "zh": "我喜欢这个系统的工作方式。",
        "note": "like 是最一般的喜爱表达。"
      },
      "love": {
        "mechanism": "强烈喜爱或深厚情感，强度高于 like。",
        "pattern": "love + 情感对象 / 触发事件",
        "en": "I like the way this system works.",
        "zh": "我喜欢这个系统的工作方式。",
        "note": "like 是最一般的喜爱表达。"
      },
      "enjoy": {
        "mechanism": "从活动、经历或事物中获得乐趣，常接名词或动名词。",
        "pattern": "enjoy + 情感对象 / 触发事件",
        "en": "I like the way this system works.",
        "zh": "我喜欢这个系统的工作方式。",
        "note": "like 是最一般的喜爱表达。"
      },
      "be fond of": {
        "mechanism": "对某人或某物有稳定好感，语气温和。",
        "pattern": "be fond of + 情感对象 / 触发事件",
        "en": "I like the way this system works.",
        "zh": "我喜欢这个系统的工作方式。",
        "note": "like 是最一般的喜爱表达。"
      },
      "care for": {
        "mechanism": "可以表示喜爱或关怀，也可用于照顾；语境决定含义。",
        "pattern": "care for + 情感对象 / 触发事件",
        "en": "I like the way this system works.",
        "zh": "我喜欢这个系统的工作方式。",
        "note": "like 是最一般的喜爱表达。"
      },
      "delight in": {
        "mechanism": "从某事中获得明显愉悦，语气较书面。",
        "pattern": "delight in + 情感对象 / 触发事件",
        "en": "I like the way this system works.",
        "zh": "我喜欢这个系统的工作方式。",
        "note": "like 是最一般的喜爱表达。"
      }
    }
  },
  "厌恶": {
    "definition": "主体对某对象产生强烈负面情感，倾向于排斥、远离或拒绝接触。",
    "structure": "对象 → 形成负面情感评价 → 产生排斥 / 回避倾向",
    "focus": "区分一般不喜欢、强烈憎恨、极度厌恶，以及正式或强烈的道德反感。",
    "context": "dislike 一般不喜欢；hate 强烈憎恨；detest 强烈厌恶；loathe 极度厌恶；abhor 强烈反感；abominate 极度憎恶。",
    "contrast": "dislike 一般不喜欢；hate 强烈憎恨；detest 强烈厌恶；loathe 极度厌恶；abhor 强烈反感；abominate 极度憎恶。",
    "examples": [
      {
        "en": "I dislike unnecessary meetings.",
        "zh": "我不喜欢不必要的会议。",
        "note": "dislike 表达一般负面偏好。"
      },
      {
        "en": "He detests dishonesty.",
        "zh": "他极其厌恶不诚实。",
        "note": "detest 比 dislike 强烈得多。"
      }
    ],
    "forms": {
      "dislike": {
        "mechanism": "表达不喜欢，强度通常弱于 hate。",
        "pattern": "dislike + 情感对象 / 触发事件",
        "en": "I dislike unnecessary meetings.",
        "zh": "我不喜欢不必要的会议。",
        "note": "dislike 表达一般负面偏好。"
      },
      "hate": {
        "mechanism": "强烈憎恨或极度不喜欢。",
        "pattern": "hate + 情感对象 / 触发事件",
        "en": "I dislike unnecessary meetings.",
        "zh": "我不喜欢不必要的会议。",
        "note": "dislike 表达一般负面偏好。"
      },
      "detest": {
        "mechanism": "强烈厌恶，常用于行为、品质或对象。",
        "pattern": "detest + 情感对象 / 触发事件",
        "en": "I dislike unnecessary meetings.",
        "zh": "我不喜欢不必要的会议。",
        "note": "dislike 表达一般负面偏好。"
      },
      "loathe": {
        "mechanism": "极度厌恶，情绪强度很高。",
        "pattern": "loathe + 情感对象 / 触发事件",
        "en": "I dislike unnecessary meetings.",
        "zh": "我不喜欢不必要的会议。",
        "note": "dislike 表达一般负面偏好。"
      },
      "abhor": {
        "mechanism": "强烈反感，常带道德判断。",
        "pattern": "abhor + 情感对象 / 触发事件",
        "en": "I dislike unnecessary meetings.",
        "zh": "我不喜欢不必要的会议。",
        "note": "dislike 表达一般负面偏好。"
      },
      "abominate": {
        "mechanism": "极度憎恶，较正式且强烈。",
        "pattern": "abominate + 情感对象 / 触发事件",
        "en": "I dislike unnecessary meetings.",
        "zh": "我不喜欢不必要的会议。",
        "note": "dislike 表达一般负面偏好。"
      }
    }
  },
  "恐惧": {
    "definition": "主体预期某种危险、伤害或失控结果，并产生紧张、回避或防御反应。",
    "structure": "潜在威胁 → 评估危险 → 恐惧反应 → 回避 / 防御",
    "focus": "区分一般害怕、预期并畏惧、感到害怕，以及受到惊吓后的状态。",
    "context": "fear 表示恐惧；dread 强调对未来危险的畏惧；be afraid of 常用害怕；be scared of 口语化害怕；be frightened of 强调受到惊吓。",
    "contrast": "fear 表示恐惧；dread 强调对未来危险的畏惧；be afraid of 常用害怕；be scared of 口语化害怕；be frightened of 强调受到惊吓。",
    "examples": [
      {
        "en": "She fears losing her independence.",
        "zh": "她害怕失去独立。",
        "note": "fear 可直接接名词或动名词。"
      },
      {
        "en": "He dreaded the long journey.",
        "zh": "他很害怕那段漫长的旅程。",
        "note": "dread 常指对未来某事的强烈畏惧。"
      }
    ],
    "forms": {
      "fear": {
        "mechanism": "害怕某人、事物或可能发生的结果。",
        "pattern": "fear + 情感对象 / 触发事件",
        "en": "She fears losing her independence.",
        "zh": "她害怕失去独立。",
        "note": "fear 可直接接名词或动名词。"
      },
      "dread": {
        "mechanism": "对将来可能发生的事感到强烈畏惧。",
        "pattern": "dread + 情感对象 / 触发事件",
        "en": "She fears losing her independence.",
        "zh": "她害怕失去独立。",
        "note": "fear 可直接接名词或动名词。"
      },
      "be afraid of": {
        "mechanism": "日常表达害怕某对象或行为。",
        "pattern": "be afraid of + 情感对象 / 触发事件",
        "en": "She fears losing her independence.",
        "zh": "她害怕失去独立。",
        "note": "fear 可直接接名词或动名词。"
      },
      "be scared of": {
        "mechanism": "口语化表达害怕，常带即时情绪。",
        "pattern": "be scared of + 情感对象 / 触发事件",
        "en": "She fears losing her independence.",
        "zh": "她害怕失去独立。",
        "note": "fear 可直接接名词或动名词。"
      },
      "be frightened of": {
        "mechanism": "强调受到惊吓或处于害怕状态。",
        "pattern": "be frightened of + 情感对象 / 触发事件",
        "en": "She fears losing her independence.",
        "zh": "她害怕失去独立。",
        "note": "fear 可直接接名词或动名词。"
      }
    }
  },
  "喜悦": {
    "definition": "主体因获得积极结果、满足愿望或体验美好事物而产生正向情绪。",
    "structure": "积极事件 / 结果 → 正向评价 → 喜悦情绪",
    "focus": "区分一般高兴、感到满意、公开欢欣、强烈欢庆，以及非常愉快的状态。",
    "context": "rejoice 欢欣；be glad 高兴；be pleased 满意；exult 欢腾；be delighted 非常高兴；be happy 幸福或开心。",
    "contrast": "rejoice 欢欣；be glad 高兴；be pleased 满意；exult 欢腾；be delighted 非常高兴；be happy 幸福或开心。",
    "examples": [
      {
        "en": "We were glad to hear the news.",
        "zh": "听到这个消息我们很高兴。",
        "note": "glad 常表达对某事实或结果的高兴。"
      },
      {
        "en": "The team rejoiced at the victory.",
        "zh": "团队为胜利而欢欣鼓舞。",
        "note": "rejoice 语气较强且较正式。"
      }
    ],
    "forms": {
      "rejoice": {
        "mechanism": "因好消息或成功而欢欣，语气较正式。",
        "pattern": "rejoice + 情感对象 / 触发事件",
        "en": "We were glad to hear the news.",
        "zh": "听到这个消息我们很高兴。",
        "note": "glad 常表达对某事实或结果的高兴。"
      },
      "be glad": {
        "mechanism": "对某个事实或结果感到高兴。",
        "pattern": "be glad + 情感对象 / 触发事件",
        "en": "We were glad to hear the news.",
        "zh": "听到这个消息我们很高兴。",
        "note": "glad 常表达对某事实或结果的高兴。"
      },
      "be pleased": {
        "mechanism": "感到满意或高兴，常与某结果相关。",
        "pattern": "be pleased + 情感对象 / 触发事件",
        "en": "We were glad to hear the news.",
        "zh": "听到这个消息我们很高兴。",
        "note": "glad 常表达对某事实或结果的高兴。"
      },
      "exult": {
        "mechanism": "因胜利或成功而欢欣鼓舞，强度较高。",
        "pattern": "exult + 情感对象 / 触发事件",
        "en": "We were glad to hear the news.",
        "zh": "听到这个消息我们很高兴。",
        "note": "glad 常表达对某事实或结果的高兴。"
      },
      "be delighted": {
        "mechanism": "非常高兴或欣喜。",
        "pattern": "be delighted + 情感对象 / 触发事件",
        "en": "We were glad to hear the news.",
        "zh": "听到这个消息我们很高兴。",
        "note": "glad 常表达对某事实或结果的高兴。"
      },
      "be happy": {
        "mechanism": "表达开心，也可表示整体幸福状态。",
        "pattern": "be happy + 情感对象 / 触发事件",
        "en": "We were glad to hear the news.",
        "zh": "听到这个消息我们很高兴。",
        "note": "glad 常表达对某事实或结果的高兴。"
      }
    }
  },
  "悲伤": {
    "definition": "主体因失去、受挫或不幸事件产生负面情绪，可能表现为哀痛、惋惜或哭泣。",
    "structure": "损失 / 不幸 → 负面评价 → 悲伤 / 哀悼反应",
    "focus": "区分一般悲伤、因失去而哀悼、对事件感到惋惜，以及通过哭泣表达悲痛。",
    "context": "grieve 因失去而悲痛；mourn 哀悼；lament 对不幸表示惋惜；be sad 一般悲伤；sorrow 较正式悲伤；weep for 为某人或某事哭泣。",
    "contrast": "grieve 因失去而悲痛；mourn 哀悼；lament 对不幸表示惋惜；be sad 一般悲伤；sorrow 较正式悲伤；weep for 为某人或某事哭泣。",
    "examples": [
      {
        "en": "She was sad about the outcome.",
        "zh": "她对结果感到难过。",
        "note": "be sad 是一般悲伤表达。"
      },
      {
        "en": "The family mourned the loss of their home.",
        "zh": "这家人为失去家园而哀痛。",
        "note": "mourn 常用于重大损失或逝者。"
      }
    ],
    "forms": {
      "grieve": {
        "mechanism": "因重大损失或死亡而深切悲痛。",
        "pattern": "grieve + 情感对象 / 触发事件",
        "en": "She was sad about the outcome.",
        "zh": "她对结果感到难过。",
        "note": "be sad 是一般悲伤表达。"
      },
      "mourn": {
        "mechanism": "哀悼逝者或重大损失。",
        "pattern": "mourn + 情感对象 / 触发事件",
        "en": "She was sad about the outcome.",
        "zh": "她对结果感到难过。",
        "note": "be sad 是一般悲伤表达。"
      },
      "lament": {
        "mechanism": "对不幸、失去或错误感到惋惜并表达出来。",
        "pattern": "lament + 情感对象 / 触发事件",
        "en": "She was sad about the outcome.",
        "zh": "她对结果感到难过。",
        "note": "be sad 是一般悲伤表达。"
      },
      "be sad": {
        "mechanism": "一般悲伤状态。",
        "pattern": "be sad + 情感对象 / 触发事件",
        "en": "She was sad about the outcome.",
        "zh": "她对结果感到难过。",
        "note": "be sad 是一般悲伤表达。"
      },
      "sorrow": {
        "mechanism": "较正式地表达悲伤，也可作名词。",
        "pattern": "sorrow + 情感对象 / 触发事件",
        "en": "She was sad about the outcome.",
        "zh": "她对结果感到难过。",
        "note": "be sad 是一般悲伤表达。"
      },
      "weep for": {
        "mechanism": "为某人或某事哭泣，突出情绪表达。",
        "pattern": "weep for + 情感对象 / 触发事件",
        "en": "She was sad about the outcome.",
        "zh": "她对结果感到难过。",
        "note": "be sad 是一般悲伤表达。"
      }
    }
  },
  "愤怒": {
    "definition": "主体认为某行为、不公或阻碍不可接受，从而产生愤怒和对抗倾向。",
    "structure": "触发事件 → 负面归因 / 不公判断 → 愤怒情绪 → 表达或行动",
    "focus": "区分对某人生气、长期怨恨、怒气上升、内心暴怒，以及因受冒犯而勃然不满。",
    "context": "be angry with 对人或事生气；resent 长期怨恨；fume 怒气冲冲；seethe 内心强烈愤怒；rage 暴怒；bristle 因受冒犯而愤怒。",
    "contrast": "be angry with 对人或事生气；resent 长期怨恨；fume 怒气冲冲；seethe 内心强烈愤怒；rage 暴怒；bristle 因受冒犯而愤怒。",
    "examples": [
      {
        "en": "She was angry with the supplier.",
        "zh": "她对供应商很生气。",
        "note": "be angry with 直接表达愤怒对象。"
      },
      {
        "en": "He resented being excluded from the decision.",
        "zh": "他怨恨自己被排除在决策之外。",
        "note": "resent 常含持续不满和受委屈感。"
      }
    ],
    "forms": {
      "be angry with": {
        "mechanism": "明确说明对谁或什么生气。",
        "pattern": "be angry with + 情感对象 / 触发事件",
        "en": "She was angry with the supplier.",
        "zh": "她对供应商很生气。",
        "note": "be angry with 直接表达愤怒对象。"
      },
      "resent": {
        "mechanism": "因不公平或受委屈而持续怨恨。",
        "pattern": "resent + 情感对象 / 触发事件",
        "en": "She was angry with the supplier.",
        "zh": "她对供应商很生气。",
        "note": "be angry with 直接表达愤怒对象。"
      },
      "fume": {
        "mechanism": "怒气冲冲，常表现为强烈但未必爆发。",
        "pattern": "fume + 情感对象 / 触发事件",
        "en": "She was angry with the supplier.",
        "zh": "她对供应商很生气。",
        "note": "be angry with 直接表达愤怒对象。"
      },
      "seethe": {
        "mechanism": "内心强烈愤怒，情绪压抑而激烈。",
        "pattern": "seethe + 情感对象 / 触发事件",
        "en": "She was angry with the supplier.",
        "zh": "她对供应商很生气。",
        "note": "be angry with 直接表达愤怒对象。"
      },
      "rage": {
        "mechanism": "暴怒或猛烈发怒，强度很高。",
        "pattern": "rage + 情感对象 / 触发事件",
        "en": "She was angry with the supplier.",
        "zh": "她对供应商很生气。",
        "note": "be angry with 直接表达愤怒对象。"
      },
      "bristle": {
        "mechanism": "因受到冒犯或挑战而立刻表现出愤怒。",
        "pattern": "bristle + 情感对象 / 触发事件",
        "en": "She was angry with the supplier.",
        "zh": "她对供应商很生气。",
        "note": "be angry with 直接表达愤怒对象。"
      }
    }
  },
  "希望": {
    "definition": "主体认为某个积极结果有可能发生，并对其抱有期待或愿望。",
    "structure": "目标结果 → 评估可能性 / 价值 → 形成积极期待",
    "focus": "区分希望某事发生、处于乐观期待、期待未来体验、愿望，以及相信某事会实现。",
    "context": "hope 表示希望；be hopeful 保持乐观；look forward to 期待某事；wish 表达愿望；trust that 带有相信会如此的意味。",
    "contrast": "hope 表示希望；be hopeful 保持乐观；look forward to 期待某事；wish 表达愿望；trust that 带有相信会如此的意味。",
    "examples": [
      {
        "en": "I hope the plan succeeds.",
        "zh": "我希望这个计划成功。",
        "note": "hope 表示对未来结果的积极期待。"
      },
      {
        "en": "We look forward to meeting the new team.",
        "zh": "我们期待与新团队见面。",
        "note": "look forward to 强调期待即将发生的体验。"
      }
    ],
    "forms": {
      "hope": {
        "mechanism": "对积极结果抱有期待。",
        "pattern": "hope + 情感对象 / 触发事件",
        "en": "I hope the plan succeeds.",
        "zh": "我希望这个计划成功。",
        "note": "hope 表示对未来结果的积极期待。"
      },
      "be hopeful": {
        "mechanism": "处于乐观、有希望的心理状态。",
        "pattern": "be hopeful + 情感对象 / 触发事件",
        "en": "I hope the plan succeeds.",
        "zh": "我希望这个计划成功。",
        "note": "hope 表示对未来结果的积极期待。"
      },
      "look forward to": {
        "mechanism": "期待某个未来事件或体验，后接名词或动名词。",
        "pattern": "look forward to + 情感对象 / 触发事件",
        "en": "I hope the plan succeeds.",
        "zh": "我希望这个计划成功。",
        "note": "hope 表示对未来结果的积极期待。"
      },
      "wish": {
        "mechanism": "表达愿望，常涉及不现实或难以控制的情况。",
        "pattern": "wish + 情感对象 / 触发事件",
        "en": "I hope the plan succeeds.",
        "zh": "我希望这个计划成功。",
        "note": "hope 表示对未来结果的积极期待。"
      },
      "trust that": {
        "mechanism": "带有相信某事会发生或属实的意味。",
        "pattern": "trust that + 情感对象 / 触发事件",
        "en": "I hope the plan succeeds.",
        "zh": "我希望这个计划成功。",
        "note": "hope 表示对未来结果的积极期待。"
      }
    }
  },
  "惊讶": {
    "definition": "主体发现现实与原有预期不一致，因意外、异常或超出预料而产生情绪反应。",
    "structure": "原有预期 → 新信息 / 事件 → 预期落差 → 惊讶反应",
    "focus": "区分一般惊讶、感到震惊、感到惊奇、突然受惊，以及措手不及。",
    "context": "be surprised at 一般惊讶；marvel 对奇妙事物惊叹；be astonished 非常震惊；be amazed 惊叹；be startled 突然受惊；be taken aback 措手不及。",
    "contrast": "be surprised at 一般惊讶；marvel 对奇妙事物惊叹；be astonished 非常震惊；be amazed 惊叹；be startled 突然受惊；be taken aback 措手不及。",
    "examples": [
      {
        "en": "I was surprised at the result.",
        "zh": "我对这个结果感到惊讶。",
        "note": "surprised 是一般惊讶。"
      },
      {
        "en": "She was astonished by the scale of the project.",
        "zh": "她对项目的规模感到震惊。",
        "note": "astonished 强度较高。"
      }
    ],
    "forms": {
      "be surprised at": {
        "mechanism": "对某事感到意外。",
        "pattern": "be surprised at + 情感对象 / 触发事件",
        "en": "I was surprised at the result.",
        "zh": "我对这个结果感到惊讶。",
        "note": "surprised 是一般惊讶。"
      },
      "marvel": {
        "mechanism": "对奇妙或出乎意料的事物感到惊叹。",
        "pattern": "marvel + 情感对象 / 触发事件",
        "en": "I was surprised at the result.",
        "zh": "我对这个结果感到惊讶。",
        "note": "surprised 是一般惊讶。"
      },
      "be astonished": {
        "mechanism": "感到极其惊讶或震惊。",
        "pattern": "be astonished + 情感对象 / 触发事件",
        "en": "I was surprised at the result.",
        "zh": "我对这个结果感到惊讶。",
        "note": "surprised 是一般惊讶。"
      },
      "be amazed": {
        "mechanism": "因规模、能力或结果而惊叹。",
        "pattern": "be amazed + 情感对象 / 触发事件",
        "en": "I was surprised at the result.",
        "zh": "我对这个结果感到惊讶。",
        "note": "surprised 是一般惊讶。"
      },
      "be startled": {
        "mechanism": "因突然刺激而受到惊吓。",
        "pattern": "be startled + 情感对象 / 触发事件",
        "en": "I was surprised at the result.",
        "zh": "我对这个结果感到惊讶。",
        "note": "surprised 是一般惊讶。"
      },
      "be taken aback": {
        "mechanism": "因意外而措手不及、短暂失去反应。",
        "pattern": "be taken aback + 情感对象 / 触发事件",
        "en": "I was surprised at the result.",
        "zh": "我对这个结果感到惊讶。",
        "note": "surprised 是一般惊讶。"
      }
    }
  },
  "担忧": {
    "definition": "主体预期可能出现负面结果，并持续关注不确定性、风险或他人的处境。",
    "structure": "潜在风险 / 不确定性 → 负面预期 → 担忧与反复关注",
    "focus": "区分一般担心、焦虑状态、反复烦恼，以及对某人某事感到关切。",
    "context": "worry 一般担忧；be anxious 焦虑；fret 反复烦恼；be concerned about 关切某事。",
    "contrast": "worry 一般担忧；be anxious 焦虑；fret 反复烦恼；be concerned about 关切某事。",
    "examples": [
      {
        "en": "I worry about the long-term costs.",
        "zh": "我担心长期成本。",
        "note": "worry 是最一般的担忧表达。"
      },
      {
        "en": "She felt anxious before the interview.",
        "zh": "面试前她感到焦虑。",
        "note": "anxious 常突出紧张和不确定感。"
      }
    ],
    "forms": {
      "worry": {
        "mechanism": "反复担心某事可能出现坏结果。",
        "pattern": "worry + 情感对象 / 触发事件",
        "en": "I worry about the long-term costs.",
        "zh": "我担心长期成本。",
        "note": "worry 是最一般的担忧表达。"
      },
      "be anxious": {
        "mechanism": "处于焦虑、紧张或不安状态。",
        "pattern": "be anxious + 情感对象 / 触发事件",
        "en": "I worry about the long-term costs.",
        "zh": "我担心长期成本。",
        "note": "worry 是最一般的担忧表达。"
      },
      "fret": {
        "mechanism": "因小事或不确定性反复烦恼。",
        "pattern": "fret + 情感对象 / 触发事件",
        "en": "I worry about the long-term costs.",
        "zh": "我担心长期成本。",
        "note": "worry 是最一般的担忧表达。"
      },
      "be concerned about": {
        "mechanism": "对某人或某事感到关切、担心。",
        "pattern": "be concerned about + 情感对象 / 触发事件",
        "en": "I worry about the long-term costs.",
        "zh": "我担心长期成本。",
        "note": "worry 是最一般的担忧表达。"
      }
    }
  },
  "后悔": {
    "definition": "主体回顾过去的选择或行为，认为结果或决定不理想，并希望当时采取不同做法。",
    "structure": "过去行为 / 决策 → 反事实比较 → 负面评价 → 后悔",
    "focus": "区分对行为感到遗憾、道德意义上的悔罪、文学化懊悔，以及为某人某事感到抱歉。",
    "context": "regret 后悔；repent 悔罪；rue 懊悔；be sorry for 为某事感到抱歉。",
    "contrast": "regret 后悔；repent 悔罪；rue 懊悔；be sorry for 为某事感到抱歉。",
    "examples": [
      {
        "en": "I regret accepting the offer.",
        "zh": "我后悔接受了这份邀请。",
        "note": "regret 可接名词或动名词。"
      },
      {
        "en": "He repented of his earlier actions.",
        "zh": "他为自己先前的行为悔过。",
        "note": "repent 常带道德或宗教上的悔罪意味。"
      }
    ],
    "forms": {
      "regret": {
        "mechanism": "认为过去的行为或决定不理想并感到遗憾。",
        "pattern": "regret + 情感对象 / 触发事件",
        "en": "I regret accepting the offer.",
        "zh": "我后悔接受了这份邀请。",
        "note": "regret 可接名词或动名词。"
      },
      "repent": {
        "mechanism": "为过错或罪行悔罪，常带道德意味。",
        "pattern": "repent + 情感对象 / 触发事件",
        "en": "I regret accepting the offer.",
        "zh": "我后悔接受了这份邀请。",
        "note": "regret 可接名词或动名词。"
      },
      "rue": {
        "mechanism": "对过去决定感到懊悔，较书面。",
        "pattern": "rue + 情感对象 / 触发事件",
        "en": "I regret accepting the offer.",
        "zh": "我后悔接受了这份邀请。",
        "note": "regret 可接名词或动名词。"
      },
      "be sorry for": {
        "mechanism": "为某事感到抱歉，也可表示同情。",
        "pattern": "be sorry for + 情感对象 / 触发事件",
        "en": "I regret accepting the offer.",
        "zh": "我后悔接受了这份邀请。",
        "note": "regret 可接名词或动名词。"
      }
    }
  },
  "嫉妒": {
    "definition": "主体因他人拥有自己渴望的资源、优势或关系而产生不满，也可能因担心重要关系被夺走而产生嫉妒。",
    "structure": "他人拥有优势 / 关系威胁 → 自我比较 → 嫉妒情绪",
    "focus": "区分羡慕他人拥有之物、担心关系被取代、因他人所得而不满，以及明确表达羡慕。",
    "context": "envy 羡慕他人拥有之物；be jealous of 常指嫉妒或关系占有欲；begrudge 不情愿看到别人得到；be envious of 明确羡慕。",
    "contrast": "envy 羡慕他人拥有之物；be jealous of 常指嫉妒或关系占有欲；begrudge 不情愿看到别人得到；be envious of 明确羡慕。",
    "examples": [
      {
        "en": "She envies his confidence.",
        "zh": "她羡慕他的自信。",
        "note": "envy 常针对他人拥有的品质或资源。"
      },
      {
        "en": "He was jealous of the attention she received.",
        "zh": "他嫉妒她受到的关注。",
        "note": "jealous 常涉及竞争或关系威胁。"
      }
    ],
    "forms": {
      "envy": {
        "mechanism": "渴望拥有他人拥有的品质、资源或优势。",
        "pattern": "envy + 情感对象 / 触发事件",
        "en": "She envies his confidence.",
        "zh": "她羡慕他的自信。",
        "note": "envy 常针对他人拥有的品质或资源。"
      },
      "be jealous of": {
        "mechanism": "可能表示嫉妒，也常涉及关系中的占有欲。",
        "pattern": "be jealous of + 情感对象 / 触发事件",
        "en": "She envies his confidence.",
        "zh": "她羡慕他的自信。",
        "note": "envy 常针对他人拥有的品质或资源。"
      },
      "begrudge": {
        "mechanism": "不情愿看到别人获得某物或好处。",
        "pattern": "begrudge + 情感对象 / 触发事件",
        "en": "She envies his confidence.",
        "zh": "她羡慕他的自信。",
        "note": "envy 常针对他人拥有的品质或资源。"
      },
      "be envious of": {
        "mechanism": "明确表达对他人优势或拥有物的羡慕。",
        "pattern": "be envious of + 情感对象 / 触发事件",
        "en": "She envies his confidence.",
        "zh": "她羡慕他的自信。",
        "note": "envy 常针对他人拥有的品质或资源。"
      }
    }
  },
  "信任": {
    "definition": "主体相信某人、系统或信息源可靠，愿意把判断、资源或行动建立在其上。",
    "structure": "信任对象 → 评估可靠性 / 善意 → 形成依赖与开放",
    "focus": "区分一般信任、依靠某人、对能力有信心、向他人吐露秘密，以及相信某理念。",
    "context": "trust 通用信任；count on 依靠；have faith in 抱有信念；confide in 向某人倾诉秘密；believe in 相信其价值或能力。",
    "contrast": "trust 通用信任；count on 依靠；have faith in 抱有信念；confide in 向某人倾诉秘密；believe in 相信其价值或能力。",
    "examples": [
      {
        "en": "I trust her judgment.",
        "zh": "我信任她的判断。",
        "note": "trust 可直接表示对人的可靠性有信心。"
      },
      {
        "en": "You can count on me to help.",
        "zh": "你可以指望我来帮忙。",
        "note": "count on 突出实际依靠。"
      }
    ],
    "forms": {
      "trust": {
        "mechanism": "相信某人或系统可靠，愿意依靠。",
        "pattern": "trust + 情感对象 / 触发事件",
        "en": "I trust her judgment.",
        "zh": "我信任她的判断。",
        "note": "trust 可直接表示对人的可靠性有信心。"
      },
      "count on": {
        "mechanism": "把某人视为可以依赖的支持来源。",
        "pattern": "count on + 情感对象 / 触发事件",
        "en": "I trust her judgment.",
        "zh": "我信任她的判断。",
        "note": "trust 可直接表示对人的可靠性有信心。"
      },
      "have faith in": {
        "mechanism": "对某人、能力或理念抱有信念。",
        "pattern": "have faith in + 情感对象 / 触发事件",
        "en": "I trust her judgment.",
        "zh": "我信任她的判断。",
        "note": "trust 可直接表示对人的可靠性有信心。"
      },
      "confide in": {
        "mechanism": "信任某人，因此向其透露私人信息。",
        "pattern": "confide in + 情感对象 / 触发事件",
        "en": "I trust her judgment.",
        "zh": "我信任她的判断。",
        "note": "trust 可直接表示对人的可靠性有信心。"
      },
      "believe in": {
        "mechanism": "相信某人的价值、能力或某理念的正确性。",
        "pattern": "believe in + 情感对象 / 触发事件",
        "en": "I trust her judgment.",
        "zh": "我信任她的判断。",
        "note": "trust 可直接表示对人的可靠性有信心。"
      }
    }
  },
  "感激": {
    "definition": "主体意识到他人给予了帮助、善意或利益，并产生感谢和认可。",
    "structure": "他人付出 / 善意 → 识别受益 → 形成感谢情绪",
    "focus": "区分一般感激、认可某项帮助、表达感谢，以及明确感到感恩。",
    "context": "be grateful 感激；appreciate 认可并感谢；be thankful 感谢；feel grateful 感到感激。",
    "contrast": "be grateful 感激；appreciate 认可并感谢；be thankful 感谢；feel grateful 感到感激。",
    "examples": [
      {
        "en": "I'm grateful for your help.",
        "zh": "我很感激你的帮助。",
        "note": "grateful 直接表达感激状态。"
      },
      {
        "en": "I appreciate your patience.",
        "zh": "我感谢你的耐心。",
        "note": "appreciate 常用于表达对具体帮助或品质的感谢。"
      }
    ],
    "forms": {
      "be grateful": {
        "mechanism": "对得到的帮助或善意心怀感激。",
        "pattern": "be grateful + 情感对象 / 触发事件",
        "en": "I'm grateful for your help.",
        "zh": "我很感激你的帮助。",
        "note": "grateful 直接表达感激状态。"
      },
      "appreciate": {
        "mechanism": "认可某人的付出、品质或帮助，并表达感谢。",
        "pattern": "appreciate + 情感对象 / 触发事件",
        "en": "I'm grateful for your help.",
        "zh": "我很感激你的帮助。",
        "note": "grateful 直接表达感激状态。"
      },
      "be thankful": {
        "mechanism": "对某个结果或帮助感到感谢。",
        "pattern": "be thankful + 情感对象 / 触发事件",
        "en": "I'm grateful for your help.",
        "zh": "我很感激你的帮助。",
        "note": "grateful 直接表达感激状态。"
      },
      "feel grateful": {
        "mechanism": "强调主体当下的感激体验。",
        "pattern": "feel grateful + 情感对象 / 触发事件",
        "en": "I'm grateful for your help.",
        "zh": "我很感激你的帮助。",
        "note": "grateful 直接表达感激状态。"
      }
    }
  },
  "满意": {
    "definition": "主体将实际结果与预期、需求或标准比较，认为差距可以接受或结果符合要求。",
    "structure": "实际结果 → 对照预期 / 标准 → 认为符合要求 → 满意",
    "focus": "区分对结果满意、对现状感到满足、主观感到满意，以及安于当前状态。",
    "context": "be satisfied with 对结果满意；be content with 对现状满足；feel satisfied 表达满意感受；rest content 安于现状。",
    "contrast": "be satisfied with 对结果满意；be content with 对现状满足；feel satisfied 表达满意感受；rest content 安于现状。",
    "examples": [
      {
        "en": "I'm satisfied with the final result.",
        "zh": "我对最终结果很满意。",
        "note": "satisfied 强调达到某种标准或期待。"
      },
      {
        "en": "She is content with a simpler lifestyle.",
        "zh": "她满足于更简单的生活方式。",
        "note": "content 强调内心满足，不一定代表结果最好。"
      }
    ],
    "forms": {
      "be satisfied with": {
        "mechanism": "认为结果达到可接受或预期标准。",
        "pattern": "be satisfied with + 情感对象 / 触发事件",
        "en": "I'm satisfied with the final result.",
        "zh": "我对最终结果很满意。",
        "note": "satisfied 强调达到某种标准或期待。"
      },
      "be content with": {
        "mechanism": "对当前状态感到满足，不一定追求更多。",
        "pattern": "be content with + 情感对象 / 触发事件",
        "en": "I'm satisfied with the final result.",
        "zh": "我对最终结果很满意。",
        "note": "satisfied 强调达到某种标准或期待。"
      },
      "feel satisfied": {
        "mechanism": "描述主观满意感受。",
        "pattern": "feel satisfied + 情感对象 / 触发事件",
        "en": "I'm satisfied with the final result.",
        "zh": "我对最终结果很满意。",
        "note": "satisfied 强调达到某种标准或期待。"
      },
      "rest content": {
        "mechanism": "安于现状，不再追求额外改变。",
        "pattern": "rest content + 情感对象 / 触发事件",
        "en": "I'm satisfied with the final result.",
        "zh": "我对最终结果很满意。",
        "note": "satisfied 强调达到某种标准或期待。"
      }
    }
  },
  "失望": {
    "definition": "主体期待某个积极结果，但现实未达到预期，因落差产生失望。",
    "structure": "预期 → 实际结果 → 发现落差 → 失望情绪",
    "focus": "区分一般失望、对某人或某事失望、被辜负，以及主观感到失望。",
    "context": "be disappointed 感到失望；be disappointed with 对对象失望；be let down 感到被辜负；feel disappointed 强调情绪体验。",
    "contrast": "be disappointed 感到失望；be disappointed with 对对象失望；be let down 感到被辜负；feel disappointed 强调情绪体验。",
    "examples": [
      {
        "en": "We were disappointed with the service.",
        "zh": "我们对服务感到失望。",
        "note": "disappointed with 指向让人失望的对象。"
      },
      {
        "en": "I felt let down by the team's response.",
        "zh": "我觉得团队的回应辜负了我。",
        "note": "let down 突出期待落空或被辜负。"
      }
    ],
    "forms": {
      "be disappointed": {
        "mechanism": "因期待落空而感到失望。",
        "pattern": "be disappointed + 情感对象 / 触发事件",
        "en": "We were disappointed with the service.",
        "zh": "我们对服务感到失望。",
        "note": "disappointed with 指向让人失望的对象。"
      },
      "be disappointed with": {
        "mechanism": "明确指出令人失望的人或事。",
        "pattern": "be disappointed with + 情感对象 / 触发事件",
        "en": "We were disappointed with the service.",
        "zh": "我们对服务感到失望。",
        "note": "disappointed with 指向让人失望的对象。"
      },
      "be let down": {
        "mechanism": "感到被他人或结果辜负。",
        "pattern": "be let down + 情感对象 / 触发事件",
        "en": "We were disappointed with the service.",
        "zh": "我们对服务感到失望。",
        "note": "disappointed with 指向让人失望的对象。"
      },
      "feel disappointed": {
        "mechanism": "强调主体体验到失望情绪。",
        "pattern": "feel disappointed + 情感对象 / 触发事件",
        "en": "We were disappointed with the service.",
        "zh": "我们对服务感到失望。",
        "note": "disappointed with 指向让人失望的对象。"
      }
    }
  },
  "敬重": {
    "definition": "主体对他人的能力、品格、成就或地位给予高度评价，并表现出尊重。",
    "structure": "对象的能力 / 品格 / 成就 → 正面评价 → 尊重 / 仰慕",
    "focus": "区分基本尊重、欣赏优秀品质、仰慕某人，以及较正式的敬重。",
    "context": "respect 尊重；admire 欣赏仰慕；look up to 把某人当榜样；esteem 正式敬重。",
    "contrast": "respect 尊重；admire 欣赏仰慕；look up to 把某人当榜样；esteem 正式敬重。",
    "examples": [
      {
        "en": "I respect her commitment to the work.",
        "zh": "我尊重她对工作的投入。",
        "note": "respect 强调承认对方价值。"
      },
      {
        "en": "Many young researchers look up to him.",
        "zh": "许多年轻研究者把他视为榜样。",
        "note": "look up to 突出榜样式仰慕。"
      }
    ],
    "forms": {
      "respect": {
        "mechanism": "承认对方的价值、权利或品格，给予尊重。",
        "pattern": "respect + 情感对象 / 触发事件",
        "en": "I respect her commitment to the work.",
        "zh": "我尊重她对工作的投入。",
        "note": "respect 强调承认对方价值。"
      },
      "admire": {
        "mechanism": "欣赏某人的能力、品质或成就。",
        "pattern": "admire + 情感对象 / 触发事件",
        "en": "I respect her commitment to the work.",
        "zh": "我尊重她对工作的投入。",
        "note": "respect 强调承认对方价值。"
      },
      "look up to": {
        "mechanism": "把某人视为榜样或值得仰慕的人。",
        "pattern": "look up to + 情感对象 / 触发事件",
        "en": "I respect her commitment to the work.",
        "zh": "我尊重她对工作的投入。",
        "note": "respect 强调承认对方价值。"
      },
      "esteem": {
        "mechanism": "正式地高度评价并敬重某人。",
        "pattern": "esteem + 情感对象 / 触发事件",
        "en": "I respect her commitment to the work.",
        "zh": "我尊重她对工作的投入。",
        "note": "respect 强调承认对方价值。"
      }
    }
  },
  "轻视": {
    "definition": "主体认为某人或某事价值低、不值得尊重，表现为蔑视、贬低或不屑。",
    "structure": "对象 → 负面价值判断 → 降低尊重 / 贬低",
    "focus": "区分强烈鄙视、公开蔑视、居高临下地看待，以及不屑一顾。",
    "context": "despise 强烈鄙视；scorn 公开蔑视；look down on 居高临下；disdain 认为不值得理会。",
    "contrast": "despise 强烈鄙视；scorn 公开蔑视；look down on 居高临下；disdain 认为不值得理会。",
    "examples": [
      {
        "en": "She despises dishonesty.",
        "zh": "她鄙视不诚实。",
        "note": "despise 强烈表达负面价值判断。"
      },
      {
        "en": "He looked down on people without formal education.",
        "zh": "他看不起没有受过正规教育的人。",
        "note": "look down on 突出优越感和居高临下。"
      }
    ],
    "forms": {
      "despise": {
        "mechanism": "强烈鄙视，认为对象缺乏价值。",
        "pattern": "despise + 情感对象 / 触发事件",
        "en": "She despises dishonesty.",
        "zh": "她鄙视不诚实。",
        "note": "despise 强烈表达负面价值判断。"
      },
      "scorn": {
        "mechanism": "公开表现出蔑视或不屑。",
        "pattern": "scorn + 情感对象 / 触发事件",
        "en": "She despises dishonesty.",
        "zh": "她鄙视不诚实。",
        "note": "despise 强烈表达负面价值判断。"
      },
      "look down on": {
        "mechanism": "以优越姿态看待他人，认为其低人一等。",
        "pattern": "look down on + 情感对象 / 触发事件",
        "en": "She despises dishonesty.",
        "zh": "她鄙视不诚实。",
        "note": "despise 强烈表达负面价值判断。"
      },
      "disdain": {
        "mechanism": "认为某人或某事不值得尊重或理会。",
        "pattern": "disdain + 情感对象 / 触发事件",
        "en": "She despises dishonesty.",
        "zh": "她鄙视不诚实。",
        "note": "despise 强烈表达负面价值判断。"
      }
    }
  },
  "在乎": {
    "definition": "主体认为某人或某事对自己重要，因此愿意关注、关心或对其结果产生情绪反应。",
    "structure": "对象 → 主观重要性评估 → 投入注意 / 情感关怀",
    "focus": "区分关心某事、介意某种情况、关注某个主题，以及把某事放在心上。",
    "context": "care about 关心；mind 介意；be concerned with 关注某主题；take to heart 把某事放在心上。",
    "contrast": "care about 关心；mind 介意；be concerned with 关注某主题；take to heart 把某事放在心上。",
    "examples": [
      {
        "en": "I care about the quality of the work.",
        "zh": "我在乎工作的质量。",
        "note": "care about 表示对象对主体重要。"
      },
      {
        "en": "Do you mind if I open the window?",
        "zh": "我打开窗户你介意吗？",
        "note": "mind 常用于表达是否介意某事。"
      }
    ],
    "forms": {
      "care about": {
        "mechanism": "认为某事重要并投入情感或注意。",
        "pattern": "care about + 情感对象 / 触发事件",
        "en": "I care about the quality of the work.",
        "zh": "我在乎工作的质量。",
        "note": "care about 表示对象对主体重要。"
      },
      "mind": {
        "mechanism": "表示介意、反感或在意某种情况。",
        "pattern": "mind + 情感对象 / 触发事件",
        "en": "I care about the quality of the work.",
        "zh": "我在乎工作的质量。",
        "note": "care about 表示对象对主体重要。"
      },
      "be concerned with": {
        "mechanism": "关注某主题或把它作为处理对象，不一定是情绪担忧。",
        "pattern": "be concerned with + 情感对象 / 触发事件",
        "en": "I care about the quality of the work.",
        "zh": "我在乎工作的质量。",
        "note": "care about 表示对象对主体重要。"
      },
      "take to heart": {
        "mechanism": "把某句话或事件放在心上，深受影响。",
        "pattern": "take to heart + 情感对象 / 触发事件",
        "en": "I care about the quality of the work.",
        "zh": "我在乎工作的质量。",
        "note": "care about 表示对象对主体重要。"
      }
    }
  }
});

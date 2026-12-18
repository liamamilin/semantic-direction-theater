// Quality rebuild batch 22: control, attack, reward and punishment.
window.DIRECTION_GUIDES = Object.assign(window.DIRECTION_GUIDES || {}, {
  "支配": {
    "definition": "某主体凭借权力、资源、制度或优势，对他人行为、组织运行或市场规则产生控制。支配可以是正式治理，也可以是强势主导或日常管理。",
    "structure": "主体掌握权力 / 资源 → 建立控制关系 → 影响规则 / 决策 / 行为 → 他方受到约束",
    "focus": "control 控制具体对象；govern 通过制度治理；rule 统治群体或地区；dominate 占据主导地位；manage 管理事务或人员；run 负责运营组织或活动。",
    "context": "控制访问或行为用 control；公共制度治理用 govern；政治统治用 rule；市场或讨论中占主导用 dominate；日常管理用 manage；负责经营运营用 run。",
    "contrast": "control 强调控制权；govern 强调制度和治理；rule 强调统治权力；dominate 强调优势地位；manage 强调组织资源以实现目标；run 强调负责运营和实际运转。",
    "examples": [
      {
        "en": "The administrator controls who can access the confidential database.",
        "zh": "管理员控制谁可以访问机密数据库。",
        "note": "control 强调对访问权限的直接控制。 "
      },
      {
        "en": "A small number of firms dominate the regional delivery market.",
        "zh": "少数几家公司主导着区域配送市场。",
        "note": "dominate 强调市场中的优势地位。"
      }
    ],
    "forms": {
      "control": {
        "mechanism": "掌握某对象的行为、访问、运行或决策权限，使其受到约束。",
        "pattern": "control + 人 / 物 / 过程；control access to + 资源",
        "en": "The administrator controls who can access the confidential database.",
        "zh": "管理员控制谁可以访问机密数据库。",
        "note": "强调直接控制权；可用于权限、设备、行为和局势。"
      },
      "govern": {
        "mechanism": "通过法律、规则和制度管理组织、地区或公共事务。",
        "pattern": "govern + 国家 / 机构 / 行业；be governed by",
        "en": "The agency is governed by an independent board with public reporting duties.",
        "zh": "该机构由一个负有公开报告义务的独立董事会治理。",
        "note": "强调制度化治理和规则安排，不只是日常管理。"
      },
      "rule": {
        "mechanism": "以统治者身份对群体、地区或组织拥有权力。",
        "pattern": "rule + 国家 / 人群；rule over + 地区 / 群体",
        "en": "The dynasty ruled the region for nearly two centuries.",
        "zh": "这个王朝统治该地区近两个世纪。",
        "note": "常涉及政治统治或权威支配；语义强于 manage。"
      },
      "dominate": {
        "mechanism": "凭借规模、力量或影响力在某领域占据主导位置。",
        "pattern": "dominate + 市场 / 讨论 / 对手",
        "en": "A small number of firms dominate the regional delivery market.",
        "zh": "少数几家公司主导着区域配送市场。",
        "note": "强调优势地位或压倒性影响，不一定有正式控制权。"
      },
      "manage": {
        "mechanism": "组织人员、时间和资源，使任务、团队或业务有效运行。",
        "pattern": "manage + 人 / 资源 / 项目；manage to do",
        "en": "She manages a team of twelve engineers across three time zones.",
        "zh": "她管理着一个分布在三个时区的十二人工程师团队。",
        "note": "强调组织和协调，不必然意味着支配他人。"
      },
      "run (sth)": {
        "mechanism": "负责组织、经营或实际运营某个业务、系统或活动。",
        "pattern": "run + 公司 / 系统 / 项目 / 活动",
        "en": "They run a small laboratory that provides independent safety testing.",
        "zh": "他们运营一家提供独立安全测试的小型实验室。",
        "note": "强调实际负责运营；run a business / run a system 是常见搭配。"
      }
    }
  },
  "攻击": {
    "definition": "主体主动对目标实施伤害、破坏或侵害，目标可以是人、设施、系统、论点或利益。攻击可表现为身体袭击、网络攻击、言语攻击或针对弱点的打击。",
    "structure": "攻击者识别目标 / 弱点 → 发起有害行动 → 目标承受损害或防御压力",
    "focus": "attack 通用攻击；assault 强调人身暴力袭击；strike at 向目标发动打击；set upon 突然袭击或围攻。",
    "context": "一般攻击和网络攻击用 attack；人身暴力袭击用 assault；针对弱点或利益打击用 strike at；突然围攻某人用 set upon。",
    "contrast": "attack 范围最广；assault 常带法律或身体暴力含义；strike at 强调攻击方向或薄弱点；set upon 强调突然发起攻击，常有多人围攻意味。",
    "examples": [
      {
        "en": "The attackers targeted the payment service during the holiday weekend.",
        "zh": "攻击者在假日期间将支付服务作为攻击目标。",
        "note": "attack 可用于系统和网络攻击。 "
      },
      {
        "en": "The report was criticized for striking at the symptoms rather than addressing the underlying cause.",
        "zh": "这份报告因只攻击表面症状、没有处理根本原因而受到批评。",
        "note": "strike at 可比喻针对某个弱点或问题。"
      }
    ],
    "forms": {
      "attack": {
        "mechanism": "主动对目标发起伤害、破坏或侵害，适用范围从身体到系统。",
        "pattern": "attack + 人 / 设施 / 系统 / 观点",
        "en": "The attackers targeted the payment service during the holiday weekend.",
        "zh": "攻击者在假日期间将支付服务作为攻击目标。",
        "note": "可用于身体、网络、军事、言语和论证攻击。"
      },
      "assault": {
        "mechanism": "对人实施暴力袭击，语气较强，也常见于法律语境。",
        "pattern": "assault + 人；be charged with assault",
        "en": "The suspect was charged with assault after the incident outside the station.",
        "zh": "车站外的事件发生后，嫌疑人被控袭击罪。",
        "note": "常指人身暴力；在法律语境中是具体罪名，不宜泛指一般批评。"
      },
      "strike at": {
        "mechanism": "向目标的关键部分、弱点或利益发动打击。",
        "pattern": "strike at + 弱点 / 利益 / 目标",
        "en": "The report was criticized for striking at the symptoms rather than addressing the underlying cause.",
        "zh": "这份报告因只攻击表面症状、没有处理根本原因而受到批评。",
        "note": "常用于比喻性攻击，如 strike at the heart of an argument。"
      },
      "set upon": {
        "mechanism": "突然对某人发起攻击，常暗示出其不意或多人围攻。",
        "pattern": "set upon + 人",
        "en": "The traveler was set upon by a group of attackers near the station.",
        "zh": "这名旅客在车站附近遭到一群袭击者突然围攻。",
        "note": "较书面，突出突然发动攻击；常用于叙述性语境。"
      }
    }
  },
  "奖励": {
    "definition": "有权者或组织因某人的行为、贡献或成就给予积极回报、荣誉或物质利益。奖励可以是一般回报、正式授奖、公开表彰或授予勋章。",
    "structure": "行为 / 成就 → 评价为值得肯定 → 决定回报形式 → 给予奖励 / 荣誉",
    "focus": "reward 因行为给予回报；award 正式授予奖项；honor 以荣誉方式表彰；decorate 授予勋章或奖章。",
    "context": "一般绩效回报用 reward；正式奖项用 award；公开表达敬意用 honor；军事或公共荣誉授勋用 decorate。",
    "contrast": "reward 强调行为与回报之间的关系；award 强调由机构或评审正式授予；honor 强调尊敬和荣誉；decorate 特指授勋或装饰，不是一般奖金。",
    "examples": [
      {
        "en": "The company rewarded the team for reducing service outages by half.",
        "zh": "公司奖励团队将服务中断次数减少了一半。",
        "note": "reward for 强调奖励的原因。 "
      },
      {
        "en": "The university awarded her the annual prize for public engagement.",
        "zh": "大学授予她年度公众参与奖。",
        "note": "award 强调正式授予奖项。"
      }
    ],
    "forms": {
      "reward": {
        "mechanism": "因某种行为、努力或贡献给予回报，回报可以是金钱、机会或认可。",
        "pattern": "reward + 人 + for + 行为；reward sb with + 回报",
        "en": "The company rewarded the team for reducing service outages by half.",
        "zh": "公司奖励团队将服务中断次数减少了一半。",
        "note": "强调行为与回报的对应关系；可用 reward sb with sth。"
      },
      "award": {
        "mechanism": "由机构、评审或有权主体正式授予奖项、荣誉或资金。",
        "pattern": "award + 人 + 奖项 / 资金；award sth to sb",
        "en": "The university awarded her the annual prize for public engagement.",
        "zh": "大学授予她年度公众参与奖。",
        "note": "强调正式授予；award sb sth 或 award sth to sb。"
      },
      "honor": {
        "mechanism": "通过公开认可、荣誉或纪念方式表达对某人贡献的尊重。",
        "pattern": "honor + 人 + for + 贡献；be honored for",
        "en": "The city honored the volunteers for their work during the recovery effort.",
        "zh": "该市表彰了志愿者在灾后恢复工作中的贡献。",
        "note": "强调荣誉和尊敬，不一定包含物质回报。"
      },
      "decorate": {
        "mechanism": "授予某人勋章或奖章，以表彰其勇气、服务或贡献。",
        "pattern": "decorate + 人 + with + 勋章",
        "en": "The officer was decorated for bravery during the rescue operation.",
        "zh": "这名军官因在救援行动中表现英勇而获授勋章。",
        "note": "此义常见于军事和公共荣誉；decorate 也可表示装饰物品。"
      }
    }
  },
  "惩罚": {
    "definition": "有权者因违规、过失或违法行为施加负面后果，以表达制裁、追责或约束行为。惩罚可以是一般惩处、制度处罚、纪律处分或司法判刑。",
    "structure": "行为 / 违规 → 规则或责任认定 → 施加负面后果 → 形成制裁 / 约束",
    "focus": "punish 一般惩罚；penalize 按规则处罚；discipline 通过纪律措施约束；sentence 法院正式判处刑罚。",
    "context": "一般惩罚用 punish；比赛、制度或规则处罚用 penalize；学校或组织纪律处分用 discipline；司法判刑用 sentence。",
    "contrast": "punish 范围最广；penalize 常指扣分、罚款或制度后果；discipline 强调纠正或管理行为；sentence 是法院判刑，不能泛指普通处罚。",
    "examples": [
      {
        "en": "The school punished students who repeatedly damaged shared equipment.",
        "zh": "学校惩罚了多次损坏公共设备的学生。",
        "note": "punish 是一般惩罚表达。 "
      },
      {
        "en": "The court sentenced the former official to three years in prison.",
        "zh": "法院判处这名前官员三年监禁。",
        "note": "sentence 专指司法判刑。"
      }
    ],
    "forms": {
      "punish": {
        "mechanism": "因违规、过错或不当行为对某人施加惩罚。",
        "pattern": "punish + 人 + for + 行为",
        "en": "The school punished students who repeatedly damaged shared equipment.",
        "zh": "学校惩罚了多次损坏公共设备的学生。",
        "note": "通用惩罚表达；常用 punish sb for sth。"
      },
      "penalize": {
        "mechanism": "按照规则或制度对违规者施加处罚、扣分或经济后果。",
        "pattern": "penalize + 人 / 团队 + for + 违规",
        "en": "The league penalized the club for violating the player registration rules.",
        "zh": "联盟因俱乐部违反球员注册规则而对其进行处罚。",
        "note": "常用于体育、合同、制度和监管规则；强调按规则执行后果。"
      },
      "discipline": {
        "mechanism": "通过纪律措施纠正或约束行为，使其符合组织规范。",
        "pattern": "discipline + 人；discipline sb for + 行为",
        "en": "The agency disciplined the employee for repeatedly ignoring safety procedures.",
        "zh": "该机构因员工多次无视安全流程而对其作出纪律处分。",
        "note": "可指处分，也可指培养自律；语境决定含义。"
      },
      "sentence": {
        "mechanism": "由法院正式判处被告某种刑罚。",
        "pattern": "sentence + 人 + to + 刑罚",
        "en": "The court sentenced the former official to three years in prison.",
        "zh": "法院判处这名前官员三年监禁。",
        "note": "司法专用语境，常见 sentence sb to prison / a fine / a term。"
      }
    }
  }
});

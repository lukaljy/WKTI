(() => {
  const makeProfile = (dimensions, overrides) => {
    const profile = Object.fromEntries(dimensions.map((dimension) => [dimension.key, 50]));
    return { ...profile, ...overrides };
  };

  const makeDisplayDimensions = (dimensions) => (
    dimensions.map((dimension) => ({ key: dimension.key, label: dimension.label, dimensions: [dimension.key] }))
  );

  const makeTypeFactory = (dimensions, productName) => ({ code, name, tagline, profile, description, share }) => ({
    code,
    name,
    tagline,
    profile: makeProfile(dimensions, profile),
    copy: { normal: description },
    share: { normal: share || `我的 ${productName} 是「${name}」：${tagline}` }
  });

  const preferenceDimensions = [
    { key: "charge_style", label: "冲锋强度" },
    { key: "hook_patience", label: "倒钩耐心" },
    { key: "logic_tracking", label: "盘线密度" },
    { key: "speech_presence", label: "发言存在感" },
    { key: "risk_appetite", label: "赌性操作" },
    { key: "disguise_acting", label: "演技包装" },
    { key: "team_sync", label: "队友接线" },
    { key: "chaos_making", label: "搅局浓度" }
  ];

  const preferenceDimensionDetails = {
    charge_style: { high: "更爱警上起跳、明牌冲锋、把战场推到桌面中央。", low: "更爱潜伏、听风向、让别人先把身份聊脏。" },
    hook_patience: { high: "更能长期倒钩、做身份、装成狼人最讨厌的好人。", low: "更愿意站队冲票，不太喜欢把自己演成狼队对面。" },
    logic_tracking: { high: "更依赖票型、轮次、警徽流、坑位和发言矛盾。", low: "更依赖状态、语气、面相、直觉和那种说不清的味。" },
    speech_presence: { high: "更愿意抢麦归票、总结轮次、把桌面节奏拿到自己手里。", low: "更愿意少说多听，留信息、藏身份、看别人暴露。" },
    risk_appetite: { high: "更能接受悍跳、自刀、冲票、裸点神这类高波动打法。", low: "更偏稳守、避雷、少给对面递刀口。" },
    disguise_acting: { high: "更会包装身份、编心路历程、让自己看起来像刚从好人阵营下班。", low: "更容易真诚裸奔，聊什么都像在把底牌递给全桌看。" },
    team_sync: { high: "更在意狼队格式、队友接线、好人阵营的信息同步和团队收益。", low: "更像单排玩家，先把自己这局玩明白。" },
    chaos_making: { high: "更喜欢搅浑水、造烟雾、用抽象发言给桌面加一层雾。", low: "更喜欢清清楚楚盘逻辑，不太想把局面弄成狼人杀酸菜鱼。" }
  };

  const makePreferenceType = makeTypeFactory(preferenceDimensions, "WKTI 牌桌偏好");

  const preferenceTypes = [
    makePreferenceType({
      code: "STEEL-JUMP",
      name: "悍跳公务员",
      tagline: "警上打卡，起跳上班，查杀像盖章一样丝滑。",
      profile: { charge_style: 94, hook_patience: 22, logic_tracking: 72, speech_presence: 90, risk_appetite: 86, disguise_acting: 74, team_sync: 72, chaos_making: 50 },
      description: "你是狼队最像正式编制的人：拿到狼牌第一反应不是慌，而是看今天该跳预言家还是该给队友铺格式。你喜欢把身份做在台面上，用一整套看似像那么回事的警徽流和心路历程把全桌拖进你的节奏。你翻车时像公开处刑，成功时像给真预言家办停职手续。"
    }),
    makePreferenceType({
      code: "DEEP-HOOK",
      name: "深水倒钩艺术家",
      tagline: "你不是背刺狼队，你是在给狼队买长期保险。",
      profile: { charge_style: 18, hook_patience: 95, logic_tracking: 78, speech_presence: 48, risk_appetite: 36, disguise_acting: 92, team_sync: 70, chaos_making: 38 },
      description: "你最擅长把自己演成狼人最讨厌的那种好人。别人冲锋你皱眉，队友悍跳你挑刺，狼队快崩了你还在一脸正义地盘逻辑。你不是不爱队友，只是你的爱比较像冷库保存：温度低、周期长、看起来不像爱。"
    }),
    makePreferenceType({
      code: "POLICE-ENGINE",
      name: "警上永动机",
      tagline: "警上没人拦你，你能把前世今生都聊完。",
      profile: { charge_style: 76, hook_patience: 36, logic_tracking: 82, speech_presence: 96, risk_appetite: 68, disguise_acting: 62, team_sync: 56, chaos_making: 54 },
      description: "你一到警上就像被接通电源，视角、坑位、验人、站边理由全都往外冒。你不是一定对，但你一定有东西要说。全桌最怕你拿到预言家，因为你会把真话说得像编的；狼队也怕你拿到狼，因为你会把编的说得像加班写的。"
    }),
    makePreferenceType({
      code: "VOTE-ARCH",
      name: "票型考古学家",
      tagline: "别人听发言，你在挖票型遗址。",
      profile: { charge_style: 42, hook_patience: 72, logic_tracking: 96, speech_presence: 62, risk_appetite: 38, disguise_acting: 58, team_sync: 78, chaos_making: 18 },
      description: "你对票型的执念接近考古队。谁第几轮投了谁、谁迟疑了两秒、谁嘴上站边但手上没跟票，在你这里都会被装进证物袋。你最讨厌桌面变成纯状态大会，因为那意味着大家开始用玄学污染案发现场。"
    }),
    makePreferenceType({
      code: "CHAOS-WOLF",
      name: "混水摸鱼狼",
      tagline: "水越浑，你越像本地鱼。",
      profile: { charge_style: 56, hook_patience: 62, logic_tracking: 32, speech_presence: 70, risk_appetite: 76, disguise_acting: 82, team_sync: 46, chaos_making: 94 },
      description: "你不一定要把逻辑盘得多漂亮，但你很会让桌面变得不适合别人盘逻辑。你擅长制造烟雾、打断节奏、把一个明确问题聊成四个情绪问题。你的理想局面是全桌都在互相怀疑，而你像刚好路过的无辜村民。"
    }),
    makePreferenceType({
      code: "KNIFE-BOSS",
      name: "夜刀指挥官",
      tagline: "白天可以装傻，晚上必须开会。",
      profile: { charge_style: 58, hook_patience: 60, logic_tracking: 86, speech_presence: 44, risk_appetite: 78, disguise_acting: 70, team_sync: 96, chaos_making: 34 },
      description: "你是那种白天不一定最吵，夜里一定最像项目经理的人。你会看神坑、看票型、看谁能扛推、看哪刀最影响轮次收益。队友只想刀一个看着不顺眼的人，你已经开始做收益表。你的狼队像小公司，缺点是压迫感强，优点是终于有人管事。"
    }),
    makePreferenceType({
      code: "GOLD-NANNY",
      name: "金水保姆",
      tagline: "你拿到金水不是躺赢，是开始带娃。",
      profile: { charge_style: 48, hook_patience: 54, logic_tracking: 86, speech_presence: 82, risk_appetite: 28, disguise_acting: 42, team_sync: 92, chaos_making: 20 },
      description: "你一旦被验成金水，就会自动把自己升级成桌面客服。谁站边乱了你去捞，谁被抗推你去问，谁聊爆了你还想再抢救一下。你有时会累得像替全桌补作业，但你确实能让好人阵营从散装零件变成一台勉强能动的机器。"
    }),
    makePreferenceType({
      code: "POISON-PANIC",
      name: "毒瓶焦虑女巫",
      tagline: "毒药在手，桌上每个人都开始像问题。",
      profile: { charge_style: 70, hook_patience: 34, logic_tracking: 76, speech_presence: 76, risk_appetite: 88, disguise_acting: 36, team_sync: 54, chaos_making: 58 },
      description: "你拿到女巫就像系统弹出危险权限。你很想做出关键操作，也很怕自己一瓶毒把好人送走，于是越盘越上头，越上头越想盘。你最经典的状态是嘴上说再听一轮，心里已经给三个人贴了毒瓶候选标签。"
    }),
    makePreferenceType({
      code: "GUN-TABLE",
      name: "扛枪猎人",
      tagline: "你不一定活到最后，但一定要让全桌知道枪在谁手里。",
      profile: { charge_style: 90, hook_patience: 18, logic_tracking: 58, speech_presence: 88, risk_appetite: 82, disguise_acting: 20, team_sync: 44, chaos_making: 62 },
      description: "你不太适合做深水身份，因为你身上总有一种“我有话要说，最好现在就说”的气质。你喜欢正面压人、强行定身份、把对方逼到开枪范围内。你拿猎人像带着扩音器，拿村民也像带着扩音器，区别只是有没有子弹。"
    }),
    makePreferenceType({
      code: "CIVIL-DRIFT",
      name: "闭眼咸鱼民",
      tagline: "你不是没有视角，你是在等视角自己长出来。",
      profile: { charge_style: 20, hook_patience: 64, logic_tracking: 34, speech_presence: 18, risk_appetite: 18, disguise_acting: 44, team_sync: 38, chaos_making: 28 },
      description: "你最常见的开局心态是：先别急，让他们聊。你不太喜欢上来就带节奏，也不爱拿一个不稳的点冲出去送头。问题是你太安静时会被怀疑是深水狼，太随缘时会被怀疑是闭眼狼，最后你只好认真解释自己只是一个普通懒人。"
    }),
    makePreferenceType({
      code: "FACE-SHAMAN",
      name: "状态流面相师",
      tagline: "逻辑可以迟到，但表情不会撒谎。",
      profile: { charge_style: 62, hook_patience: 48, logic_tracking: 18, speech_presence: 74, risk_appetite: 58, disguise_acting: 66, team_sync: 42, chaos_making: 76 },
      description: "你对语气、停顿、眼神和那种玄妙的“不像好人”特别敏感。别人还在盘票型，你已经从某人的三秒沉默里闻到狼味。你偶尔准得吓人，偶尔也会把一个网卡玩家盘成宇宙狼王。你的存在让桌面充满神秘主义，也充满节目效果。"
    }),
    makePreferenceType({
      code: "GUARD-SHEET",
      name: "守卫排班表",
      tagline: "狼人杀在你手里像值班表，今晚谁守谁都得讲原因。",
      profile: { charge_style: 26, hook_patience: 70, logic_tracking: 92, speech_presence: 42, risk_appetite: 20, disguise_acting: 58, team_sync: 88, chaos_making: 16 },
      description: "你喜欢稳、喜欢排轮次、喜欢每个操作都能解释。别人想秀一波花活，你会先问收益、风险、对跳空间和明天怎么交代。你不一定最炸场，但很容易成为好人阵营的地基。没有你，大家可能会快乐地把房子盖在沼泽上。"
    }),
    makePreferenceType({
      code: "SELF-KNIFE",
      name: "自刀剧本家",
      tagline: "你不是在玩狼牌，你是在写一部预算很低的悬疑剧。",
      profile: { charge_style: 68, hook_patience: 78, logic_tracking: 70, speech_presence: 64, risk_appetite: 96, disguise_acting: 94, team_sync: 82, chaos_making: 70 },
      description: "你很爱设计剧本，尤其爱那种听上去有点疯但真能骗到人的剧本。自刀、递话、反向做身份、用队友的牺牲换自己的清白，这些操作在你眼里不是缺德，是艺术。你的问题是有时剧本写得太复杂，队友还没演，观众已经退票。"
    }),
    makePreferenceType({
      code: "LAST-SEAT",
      name: "末置位归票机",
      tagline: "前面乱成一锅粥，最后你来决定这锅粥算不算证据。",
      profile: { charge_style: 64, hook_patience: 52, logic_tracking: 90, speech_presence: 90, risk_appetite: 42, disguise_acting: 58, team_sync: 86, chaos_making: 26 },
      description: "你最舒服的位置是最后发言：前面谁聊爆、谁带偏、谁递话、谁摸鱼，你都已经在纸上分好类。你不一定喜欢第一时间冲，但你很擅长把混乱收成可投票的版本。你的存在让全桌知道，前面的废话最后都会有人结算。"
    })
  ];

  const preferenceQuestions = [
    { id: "p01", text: "你拿到狼人牌，第一晚队友问“谁跳预言家”，你更像：", options: [
      { label: "A", text: "我来，警上给他们上一节假预言家公开课。", effects: { charge_style: 8, speech_presence: 8, risk_appetite: 7, disguise_acting: 5 } },
      { label: "B", text: "我不跳，我倒钩做身份，必要时亲手把队友卖得体面一点。", effects: { hook_patience: 9, disguise_acting: 7, logic_tracking: 5, charge_style: -6 } },
      { label: "C", text: "先看队友配置和板子收益，别为了跳而跳。", effects: { team_sync: 8, logic_tracking: 7, risk_appetite: -4, chaos_making: -3 } },
      { label: "D", text: "整点怪活吧，常规悍跳他们都见过了。", effects: { chaos_making: 8, risk_appetite: 8, disguise_acting: 5, logic_tracking: -4 } }
    ]},
    { id: "p02", text: "警上前置位发言很爆，但没人点，你会：", options: [
      { label: "A", text: "马上抓，爆点新鲜的时候最好吃。", effects: { charge_style: 8, speech_presence: 7, logic_tracking: 5, risk_appetite: 4 } },
      { label: "B", text: "先记着，等他队友或站边出来再一起打包。", effects: { hook_patience: 6, logic_tracking: 8, team_sync: 5, charge_style: -3 } },
      { label: "C", text: "看状态，像真爆还是假装爆，这味道不一样。", effects: { chaos_making: 4, speech_presence: 4, logic_tracking: -5, disguise_acting: 5 } },
      { label: "D", text: "不急，我怕自己一抓就把神牌也一起吓出来。", effects: { risk_appetite: -7, speech_presence: -3, team_sync: 5, logic_tracking: 4 } }
    ]},
    { id: "p03", text: "你是预言家，首验查杀。你的警上状态更接近：", options: [
      { label: "A", text: "音量拉满，查杀先拍桌上，今天就从他开始。", effects: { charge_style: 9, speech_presence: 9, risk_appetite: 6, disguise_acting: -3 } },
      { label: "B", text: "按逻辑讲验人心路、警徽流和明天怎么验。", effects: { logic_tracking: 8, speech_presence: 6, team_sync: 5, chaos_making: -4 } },
      { label: "C", text: "先装得稳一点，我怕太激动被说像悍跳。", effects: { disguise_acting: 6, risk_appetite: -5, logic_tracking: 5, speech_presence: -2 } },
      { label: "D", text: "先观察查杀的反应，他一动我就继续锤。", effects: { hook_patience: 5, logic_tracking: 6, charge_style: 4, speech_presence: 3 } }
    ]},
    { id: "p04", text: "队友狼聊炸了，正在被全桌围观，你会：", options: [
      { label: "A", text: "切割，必须切割，这孩子我不认识。", effects: { hook_patience: 8, disguise_acting: 7, logic_tracking: 5, team_sync: -3 } },
      { label: "B", text: "冲起来保他，狼队不能第一天就少人。", effects: { charge_style: 8, team_sync: 8, risk_appetite: 6, hook_patience: -5 } },
      { label: "C", text: "把焦点转移到另一个更像狼的人身上。", effects: { chaos_making: 8, speech_presence: 6, disguise_acting: 6, risk_appetite: 5 } },
      { label: "D", text: "看他有没有救，救不了就把收益算清楚。", effects: { logic_tracking: 8, team_sync: 6, risk_appetite: -2, chaos_making: -3 } }
    ]},
    { id: "p05", text: "你拿女巫，第一晚救了人，白天银水发言很臭。你会：", options: [
      { label: "A", text: "先保一下，毕竟我救的人不能第一天就被票出去。", effects: { team_sync: 6, risk_appetite: -4, speech_presence: 5, logic_tracking: 4 } },
      { label: "B", text: "臭就盘，银水不是免死金牌。", effects: { logic_tracking: 8, charge_style: 5, speech_presence: 6, risk_appetite: 3 } },
      { label: "C", text: "我先不报信息，看看谁急着拿银水做文章。", effects: { hook_patience: 7, disguise_acting: 5, logic_tracking: 6, speech_presence: -3 } },
      { label: "D", text: "已经开始考虑今晚毒谁了。", effects: { risk_appetite: 9, charge_style: 6, chaos_making: 5, team_sync: -3 } }
    ]},
    { id: "p06", text: "你被一个强势玩家连续点进狼坑，你第一反应是：", options: [
      { label: "A", text: "当场反打，谁给你的自信把我塞坑里。", effects: { charge_style: 8, speech_presence: 8, risk_appetite: 5, chaos_making: 4 } },
      { label: "B", text: "按时间线解释，我哪里不像好人逐条说清。", effects: { logic_tracking: 8, speech_presence: 6, disguise_acting: 4, chaos_making: -4 } },
      { label: "C", text: "先问他狼坑结构，不让他只点我不交团队。", effects: { logic_tracking: 7, charge_style: 5, speech_presence: 6, team_sync: 4 } },
      { label: "D", text: "低调一点，别越解释越像狼。", effects: { hook_patience: 6, speech_presence: -6, risk_appetite: -5, disguise_acting: 5 } }
    ]},
    { id: "p07", text: "全桌陷入真假预言家拉票，你更想听什么？", options: [
      { label: "A", text: "验人心路和警徽流，别只会喊我是真的。", effects: { logic_tracking: 9, chaos_making: -5, speech_presence: 3, risk_appetite: -2 } },
      { label: "B", text: "两边状态，谁像被迫营业，谁像早有稿子。", effects: { logic_tracking: -6, chaos_making: 5, disguise_acting: 5, speech_presence: 4 } },
      { label: "C", text: "他们的团队关系，谁在帮谁递话。", effects: { team_sync: 8, logic_tracking: 6, hook_patience: 3, chaos_making: -2 } },
      { label: "D", text: "谁能归出更有压迫力的票，今天总得有人出局。", effects: { charge_style: 6, speech_presence: 7, risk_appetite: 4, logic_tracking: 4 } }
    ]},
    { id: "p08", text: "你作为好人拿到末置位，前面已经聊成一锅粥，你会：", options: [
      { label: "A", text: "重排狼坑、票型、站边，把全桌拉回人类语言。", effects: { logic_tracking: 9, speech_presence: 8, team_sync: 7, chaos_making: -6 } },
      { label: "B", text: "直接归票，我宁愿错也不想流局。", effects: { charge_style: 7, speech_presence: 8, risk_appetite: 7, logic_tracking: 3 } },
      { label: "C", text: "先指出谁在浑水摸鱼，别让混乱本人混过去。", effects: { logic_tracking: 6, charge_style: 6, chaos_making: 4, speech_presence: 6 } },
      { label: "D", text: "少归票，多留信息，别让狼顺着我的话冲票。", effects: { risk_appetite: -7, hook_patience: 5, logic_tracking: 6, team_sync: 4 } }
    ]},
    { id: "p09", text: "你拿守卫，昨晚守的人可能是狼队刀口，也可能是狼自刀。你会：", options: [
      { label: "A", text: "按轮次收益藏信息，别让狼队拿我的盾牌看地图。", effects: { logic_tracking: 8, team_sync: 7, speech_presence: -4, risk_appetite: -4 } },
      { label: "B", text: "适当放风，让好人别把关键人推出去。", effects: { speech_presence: 6, team_sync: 7, risk_appetite: 3, disguise_acting: 4 } },
      { label: "C", text: "反向钓鱼，看谁急着问我昨晚守哪。", effects: { hook_patience: 7, disguise_acting: 7, logic_tracking: 5, chaos_making: 4 } },
      { label: "D", text: "我先不说，守卫就是要像小区保安一样沉默。", effects: { speech_presence: -8, risk_appetite: -6, hook_patience: 5, logic_tracking: 4 } }
    ]},
    { id: "p10", text: "桌上有人说“我觉得他像狼，但说不出为什么”，你会：", options: [
      { label: "A", text: "让他把理由补出来，玄学也得交作业。", effects: { logic_tracking: 8, charge_style: 4, speech_presence: 6, chaos_making: -5 } },
      { label: "B", text: "我懂，有些狼味就是很难写成论文。", effects: { logic_tracking: -7, chaos_making: 6, speech_presence: 4, disguise_acting: 3 } },
      { label: "C", text: "看这个说法会不会带偏票型，先控风险。", effects: { team_sync: 6, risk_appetite: -5, logic_tracking: 6, speech_presence: 3 } },
      { label: "D", text: "拿来搅一搅，看看被点的人和他的队友怎么反应。", effects: { chaos_making: 8, risk_appetite: 6, disguise_acting: 5, hook_patience: 4 } }
    ]},
    { id: "p11", text: "如果你是狼，队友建议今晚自刀你做身份，你会：", options: [
      { label: "A", text: "可以，剧本写细一点，别让我白挨一刀。", effects: { risk_appetite: 9, disguise_acting: 9, team_sync: 8, hook_patience: 5 } },
      { label: "B", text: "不行，太花了，刀神牌收益更稳定。", effects: { risk_appetite: -7, logic_tracking: 8, team_sync: 5, chaos_making: -4 } },
      { label: "C", text: "看我白天身份做得够不够，没基础自刀就是行为艺术。", effects: { disguise_acting: 8, logic_tracking: 7, risk_appetite: 2, hook_patience: 5 } },
      { label: "D", text: "自刀可以，但后续谁冲谁倒钩必须先分好。", effects: { team_sync: 9, logic_tracking: 6, charge_style: 4, hook_patience: 4 } }
    ]},
    { id: "p12", text: "你最怕哪种狼人杀体验？", options: [
      { label: "A", text: "全桌不盘逻辑，只看谁嗓门大。", effects: { logic_tracking: 8, chaos_making: -6, speech_presence: -2, risk_appetite: -2 } },
      { label: "B", text: "全桌太安静，没人带节奏，像开会前等领导。", effects: { speech_presence: 8, charge_style: 6, chaos_making: 4, hook_patience: -3 } },
      { label: "C", text: "队友各打各的，狼队夜里像临时拼车。", effects: { team_sync: 9, logic_tracking: 4, chaos_making: -3, risk_appetite: -2 } },
      { label: "D", text: "被迫拿稳牌，只能守规矩，不能写一点离谱剧本。", effects: { risk_appetite: 8, chaos_making: 7, disguise_acting: 5, logic_tracking: -4 } }
    ]},
    { id: "p13", text: "你作为村民被抗推出局前，还有最后一轮发言，你会：", options: [
      { label: "A", text: "留下完整遗言：谁是狼、谁像好人、明天怎么走。", effects: { logic_tracking: 8, speech_presence: 8, team_sync: 7, chaos_making: -4 } },
      { label: "B", text: "强势反打归我票的人，能拉回一票是一票。", effects: { charge_style: 8, speech_presence: 8, risk_appetite: 6, chaos_making: 4 } },
      { label: "C", text: "如果救不回来，就尽量暴露狼队冲票结构。", effects: { logic_tracking: 7, hook_patience: 5, team_sync: 6, risk_appetite: -2 } },
      { label: "D", text: "讲一句能让全桌记住的狠话，死也要死得有镜头。", effects: { chaos_making: 8, speech_presence: 7, charge_style: 5, logic_tracking: -3 } }
    ]},
    { id: "p14", text: "你对“倒钩”的真实态度是：", options: [
      { label: "A", text: "高级艺术，狼队赢不赢常常就看谁钩得像个人。", effects: { hook_patience: 9, disguise_acting: 8, logic_tracking: 5, charge_style: -6 } },
      { label: "B", text: "必要时可以，但一直钩会把队友卖成公益项目。", effects: { team_sync: 7, hook_patience: 4, logic_tracking: 5, charge_style: 3 } },
      { label: "C", text: "不如冲。桌面需要强度，不需要狼队内部互相写悼词。", effects: { charge_style: 9, risk_appetite: 6, hook_patience: -8, speech_presence: 5 } },
      { label: "D", text: "看局势，能钩就钩，能冲就冲，别给打法上户口。", effects: { risk_appetite: 5, logic_tracking: 6, disguise_acting: 5, chaos_making: 4 } }
    ]},
    { id: "p15", text: "白天发言轮到你，你前面一个人把你想说的都说了，你会：", options: [
      { label: "A", text: "补充票型和坑位，让这段不是简单复读。", effects: { logic_tracking: 8, speech_presence: 5, team_sync: 5, chaos_making: -3 } },
      { label: "B", text: "换个角度讲状态，避免全桌听同一套。", effects: { speech_presence: 6, disguise_acting: 4, logic_tracking: -3, chaos_making: 5 } },
      { label: "C", text: "短发言，别为了存在感把水搅浑。", effects: { speech_presence: -6, risk_appetite: -4, logic_tracking: 5, team_sync: 4 } },
      { label: "D", text: "趁机归票，大家既然都听懂了就别拖。", effects: { charge_style: 6, speech_presence: 8, risk_appetite: 5, team_sync: 4 } }
    ]},
    { id: "p16", text: "你怀疑某人是神，但他正在被全桌踩，你会：", options: [
      { label: "A", text: "先捞，哪怕捞错也比把神推出去强。", effects: { team_sync: 8, risk_appetite: 4, speech_presence: 6, logic_tracking: 4 } },
      { label: "B", text: "问身份边界，让他自己交出能活的理由。", effects: { logic_tracking: 8, charge_style: 5, speech_presence: 6, risk_appetite: 2 } },
      { label: "C", text: "不明捞，暗示一下，让狼队别太容易读懂我。", effects: { hook_patience: 7, disguise_acting: 6, team_sync: 5, speech_presence: -2 } },
      { label: "D", text: "如果他聊得太差，神也要为自己的发言负责。", effects: { logic_tracking: 7, charge_style: 4, risk_appetite: -2, team_sync: -3 } }
    ]},
    { id: "p17", text: "狼队夜里意见不一致，一个队友想刀预言家，一个想刀女巫，你会：", options: [
      { label: "A", text: "按轮次收益算，不要用私人恩怨指挥刀口。", effects: { logic_tracking: 9, team_sync: 8, chaos_making: -5, risk_appetite: -2 } },
      { label: "B", text: "听最能活到后期的人，他明天还要继续演。", effects: { disguise_acting: 6, hook_patience: 6, team_sync: 7, logic_tracking: 4 } },
      { label: "C", text: "赌一刀最意想不到的，让好人明天先怀疑人生。", effects: { risk_appetite: 8, chaos_making: 8, team_sync: 4, logic_tracking: -4 } },
      { label: "D", text: "我来拍板，别把夜间讨论开成业主大会。", effects: { speech_presence: 7, charge_style: 5, team_sync: 8, risk_appetite: 4 } }
    ]},
    { id: "p18", text: "你最享受的狼人杀名场面是：", options: [
      { label: "A", text: "真预言家和悍跳狼警上互锤，火花四溅。", effects: { charge_style: 8, speech_presence: 7, risk_appetite: 6, chaos_making: 4 } },
      { label: "B", text: "一张票型表把四天的狼队关系全扒出来。", effects: { logic_tracking: 9, team_sync: 5, chaos_making: -5, risk_appetite: -2 } },
      { label: "C", text: "深水狼全程像好人，最后一刀封神。", effects: { hook_patience: 9, disguise_acting: 9, risk_appetite: 5, charge_style: -4 } },
      { label: "D", text: "全桌被一句离谱发言带偏，最后发现它居然是对的。", effects: { chaos_making: 9, risk_appetite: 6, logic_tracking: -5, speech_presence: 5 } }
    ]},
    { id: "p19", text: "如果你被迫当房间里最会玩的人，你会：", options: [
      { label: "A", text: "主动带队，别让新手局变成随机投票模拟器。", effects: { speech_presence: 8, team_sync: 8, logic_tracking: 7, chaos_making: -4 } },
      { label: "B", text: "尽量少压迫，留点空间让大家自己聊。", effects: { speech_presence: -5, risk_appetite: -4, team_sync: 5, hook_patience: 4 } },
      { label: "C", text: "偷偷控场，不把自己显得像桌面教导主任。", effects: { disguise_acting: 7, hook_patience: 6, logic_tracking: 6, speech_presence: -2 } },
      { label: "D", text: "先整点活，让大家至少记得这是娱乐局。", effects: { chaos_making: 8, speech_presence: 6, logic_tracking: -4, risk_appetite: 3 } }
    ]},
    { id: "p20", text: "你拿狼牌快赢了，但最后一推需要你强行带票，你会：", options: [
      { label: "A", text: "冲，胜利就在门口，没理由突然讲礼貌。", effects: { charge_style: 9, speech_presence: 8, risk_appetite: 7, hook_patience: -4 } },
      { label: "B", text: "用前面做好的好人身份温柔归票，不要露狼尾。", effects: { disguise_acting: 8, hook_patience: 7, logic_tracking: 6, risk_appetite: 3 } },
      { label: "C", text: "让队友先冲，我补逻辑，别所有狼都一张脸。", effects: { team_sync: 9, logic_tracking: 6, hook_patience: 5, speech_presence: 3 } },
      { label: "D", text: "制造一个更大的争议点，让好人没时间复核我。", effects: { chaos_making: 9, risk_appetite: 7, disguise_acting: 6, logic_tracking: -4 } }
    ]},
    { id: "p21", text: "你作为好人发现自己站错边了，会怎么补救？", options: [
      { label: "A", text: "公开认错并重盘逻辑，错了就赶紧止损。", effects: { logic_tracking: 8, speech_presence: 6, team_sync: 6, disguise_acting: -3 } },
      { label: "B", text: "先观察新边的团队关系，别从一个坑跳进另一个坑。", effects: { hook_patience: 5, logic_tracking: 7, risk_appetite: -3, team_sync: 5 } },
      { label: "C", text: "强势转边，顺便把旧边的问题全部打出来。", effects: { charge_style: 7, speech_presence: 7, risk_appetite: 5, chaos_making: 3 } },
      { label: "D", text: "用一点节目效果缓和尴尬，不然脸太疼。", effects: { chaos_making: 7, disguise_acting: 5, speech_presence: 4, logic_tracking: -2 } }
    ]},
    { id: "p22", text: "你听到一句非常像狼的发言，但这个人是你场外熟人，你会：", options: [
      { label: "A", text: "照打，狼人杀桌上没有亲友免票权。", effects: { charge_style: 8, logic_tracking: 7, speech_presence: 6, team_sync: -2 } },
      { label: "B", text: "多听一轮，避免被熟人滤镜反向带偏。", effects: { hook_patience: 6, risk_appetite: -5, logic_tracking: 5, speech_presence: -2 } },
      { label: "C", text: "先问他细节，如果真聊不回来再进坑。", effects: { logic_tracking: 8, team_sync: 4, charge_style: 3, risk_appetite: -2 } },
      { label: "D", text: "用调侃方式点他，既给压力又不把气氛弄僵。", effects: { chaos_making: 7, speech_presence: 6, disguise_acting: 5, charge_style: 3 } }
    ]},
    { id: "p23", text: "你最想避开的身份是：", options: [
      { label: "A", text: "预言家，压力太大，警上像站在公司年会主舞台。", effects: { speech_presence: -7, risk_appetite: -6, charge_style: -5, hook_patience: 4 } },
      { label: "B", text: "平民，没有技能，纯靠发言给自己续命。", effects: { speech_presence: 7, risk_appetite: 4, logic_tracking: 5, chaos_making: 2 } },
      { label: "C", text: "狼人，我不想整局都在写虚假简历。", effects: { disguise_acting: -8, hook_patience: -4, risk_appetite: -4, logic_tracking: 3 } },
      { label: "D", text: "守卫，太稳了，像值夜班还不能发朋友圈。", effects: { risk_appetite: 7, chaos_making: 6, speech_presence: 4, logic_tracking: -3 } }
    ]},
    { id: "p24", text: "给你的狼人杀风格写一句墓志铭，最像哪句？", options: [
      { label: "A", text: "他来过，他归过票，他让全桌都没法装没听见。", effects: { speech_presence: 9, charge_style: 7, logic_tracking: 5, risk_appetite: 3 } },
      { label: "B", text: "他潜过，他钩过，他卖队友时甚至带着礼貌。", effects: { hook_patience: 9, disguise_acting: 8, logic_tracking: 4, charge_style: -5 } },
      { label: "C", text: "他盘过，他排过，他把每张票都做成了证据。", effects: { logic_tracking: 9, team_sync: 6, chaos_making: -5, risk_appetite: -2 } },
      { label: "D", text: "他搅过，他疯过，他让一局普通狼人杀长出了弹幕。", effects: { chaos_making: 9, risk_appetite: 6, speech_presence: 6, logic_tracking: -5 } }
    ]}
  ];

  const personalityDimensions = [
    { key: "control_need", label: "控局欲" },
    { key: "suspicion_level", label: "怀疑浓度" },
    { key: "conflict_drive", label: "对抗能量" },
    { key: "responsibility_load", label: "背锅承担" },
    { key: "empathy_signal", label: "共情读心" },
    { key: "adaptability", label: "临场变通" },
    { key: "emotional_visibility", label: "情绪外显" },
    { key: "survival_instinct", label: "生存优先" }
  ];

  const personalityDimensionDetails = {
    control_need: { high: "更想拿到方向盘、定义局势、安排下一步。", low: "更能接受局势自然流动，不急着所有事都按自己设计走。" },
    suspicion_level: { high: "更警觉、更会怀疑动机和隐藏信息。", low: "更愿意先相信别人，不会立刻把每句话都当证词审。" },
    conflict_drive: { high: "更敢正面对抗、点名、施压和提出冲突。", low: "更倾向缓和场面，用绕一点的方式处理矛盾。" },
    responsibility_load: { high: "更愿意承担决策、补位、背锅和收拾残局。", low: "更倾向保护自己边界，不轻易把全局扛到身上。" },
    empathy_signal: { high: "更会读情绪、照顾关系和理解别人的处境。", low: "更关注规则、事实和结果，不太被情绪牵着走。" },
    adaptability: { high: "更能现场改打法，接受变化和不完整信息。", low: "更偏计划、秩序和提前准备。" },
    emotional_visibility: { high: "情绪更外显，喜怒和紧张都容易被看见。", low: "更冷静、克制，内心起火外表也像没开灯。" },
    survival_instinct: { high: "更务实，会优先保护自己和局面续航。", low: "更愿意为了原则、关系或关键判断牺牲自己。" }
  };

  const makePersonalityType = makeTypeFactory(personalityDimensions, "WKTI 场景人格");

  const personalityTypes = [
    makePersonalityType({
      code: "PROPHET-ALARM",
      name: "预言家警报器",
      tagline: "你的人生后台常驻一套查验系统。",
      profile: { control_need: 86, suspicion_level: 88, conflict_drive: 76, responsibility_load: 82, empathy_signal: 38, adaptability: 62, emotional_visibility: 56, survival_instinct: 46 },
      description: "你习惯把模糊局势查到有边界，把含糊的人问到给承诺。你不一定真的想当领导，但只要大家开始乱，你就会本能地找核心信息、抓关键矛盾、把局面往可判断的方向拖。代价是你很难完全放松，别人只是聊天，你已经在心里验人。"
    }),
    makePersonalityType({
      code: "WITCH-TRIAGE",
      name: "急救女巫",
      tagline: "你总想把快死的局和快崩的人一起救回来。",
      profile: { control_need: 70, suspicion_level: 56, conflict_drive: 42, responsibility_load: 92, empathy_signal: 90, adaptability: 72, emotional_visibility: 58, survival_instinct: 52 },
      description: "你对残局和人都很难袖手旁观。别人只看输赢，你还会看谁被误解、谁快撑不住、谁需要一个台阶。你很会补救，也很容易把自己变成全场急诊科：救了这个，还要救那个，最后发现最需要救的是自己的精力条。"
    }),
    makePersonalityType({
      code: "HUNTER-TRIGGER",
      name: "猎人扳机",
      tagline: "你可以沉默，但别逼你开枪。",
      profile: { control_need: 54, suspicion_level: 72, conflict_drive: 94, responsibility_load: 78, empathy_signal: 34, adaptability: 58, emotional_visibility: 84, survival_instinct: 28 },
      description: "你不是一直想吵，但你非常讨厌关键问题被糊弄过去。你能忍一阵，一旦确认有人越线，就会直接把枪抬起来。你身上有一种很强的清算气质：要么别让我看见，要么看见了就别指望我当没事发生。"
    }),
    makePersonalityType({
      code: "SILENT-GUARD",
      name: "沉默守卫",
      tagline: "你不常抢镜，但很多局是靠你没崩。",
      profile: { control_need: 72, suspicion_level: 62, conflict_drive: 24, responsibility_load: 88, empathy_signal: 66, adaptability: 42, emotional_visibility: 18, survival_instinct: 76 },
      description: "你更像稳定系统，不像烟花。你不急着把自己推到桌面中央，但你会持续观察、补位、控风险。你擅长守住底线，也擅长让别人以为一切本来就该这么平稳。问题是你太安静时，大家会忘记稳定也是一种劳动。"
    }),
    makePersonalityType({
      code: "LOUD-CIVILIAN",
      name: "大喇叭村民",
      tagline: "你没有技能，但你有一整套广播系统。",
      profile: { control_need: 58, suspicion_level: 52, conflict_drive: 76, responsibility_load: 50, empathy_signal: 54, adaptability: 74, emotional_visibility: 92, survival_instinct: 44 },
      description: "你情绪和观点都很难完全藏住。你不一定掌握最多信息，但你很擅长把场面喊活，让所有人知道这里有个活人正在认真参与。你的优点是热、真、有存在感；风险是有时还没想完，扩音器已经替你先播了。"
    }),
    makePersonalityType({
      code: "SUNNY-IDIOT",
      name: "白痴牌乐天派",
      tagline: "世界很复杂，你先把气氛救一下。",
      profile: { control_need: 26, suspicion_level: 20, conflict_drive: 24, responsibility_load: 48, empathy_signal: 82, adaptability: 78, emotional_visibility: 82, survival_instinct: 56 },
      description: "你不是没脑子，你只是没那么愿意一上来把所有人想得很坏。你擅长缓和气氛，给关系留余地，也能在混乱里用一点轻松把大家拉回人类状态。你偶尔会信错人，但也常常让别人愿意继续说真话。"
    }),
    makePersonalityType({
      code: "WOLF-KING",
      name: "狼王野心家",
      tagline: "你看见混乱，第一反应是能不能接管。",
      profile: { control_need: 94, suspicion_level: 78, conflict_drive: 86, responsibility_load: 52, empathy_signal: 24, adaptability: 76, emotional_visibility: 48, survival_instinct: 90 },
      description: "你很会在不确定里找机会，也很难忍受方向盘落在别人手里。你不一定冷酷，但你确实很清楚资源、位置和时机的价值。你擅长在局势混乱时把自己推到关键节点上，像一只正在给全场重新分配生态位的狼王。"
    }),
    makePersonalityType({
      code: "HIDDEN-WOLF",
      name: "隐狼打工人",
      tagline: "你会把存在感调到刚好能领工资的程度。",
      profile: { control_need: 42, suspicion_level: 80, conflict_drive: 28, responsibility_load: 40, empathy_signal: 48, adaptability: 76, emotional_visibility: 18, survival_instinct: 94 },
      description: "你很懂自保，也很懂什么时候别出头。你会观察风向、管理暴露度、把自己放在一个不太显眼但很有用的位置。你不追求高光，但你经常活到最后。别人把存在感当资产，你把存在感当风险敞口。"
    }),
    makePersonalityType({
      code: "CUPID-TANGLE",
      name: "丘比特乱牵线",
      tagline: "你不是在控局，你是在给关系上强度。",
      profile: { control_need: 46, suspicion_level: 42, conflict_drive: 34, responsibility_load: 62, empathy_signal: 94, adaptability: 86, emotional_visibility: 78, survival_instinct: 42 },
      description: "你特别容易注意到人和人之间的微妙关系，也很会让气氛重新流动起来。你关心谁被冷落、谁在硬撑、谁其实需要被接一下。你有时会把局势牵得很暖，有时也会不小心把两条本来没关系的线牵成毛线团。"
    }),
    makePersonalityType({
      code: "MAGIC-SWAP",
      name: "魔术师换牌大师",
      tagline: "你最大的稳定，就是随时能换方案。",
      profile: { control_need: 76, suspicion_level: 66, conflict_drive: 46, responsibility_load: 64, empathy_signal: 46, adaptability: 96, emotional_visibility: 34, survival_instinct: 82 },
      description: "你对变化不太恐惧，甚至有点享受。计划崩了，你会先找可替代路径；身份换了，你会立刻重算局势。你适合处理突发情况，也适合在别人还在震惊时把桌子换个方向摆好。你的脑内常驻一个“撤销并重排”按钮。"
    }),
    makePersonalityType({
      code: "KNIGHT-DUEL",
      name: "骑士莽撞决斗",
      tagline: "你不喜欢拖泥带水，能决斗就别开圆桌会议。",
      profile: { control_need: 62, suspicion_level: 58, conflict_drive: 96, responsibility_load: 72, empathy_signal: 28, adaptability: 50, emotional_visibility: 76, survival_instinct: 24 },
      description: "你对悬而不决的局面耐心有限。你宁愿把问题摆上桌面硬碰硬，也不想看大家在暧昧里绕圈。你有一种很强的决断冲动：对就推进，错就承担。优点是清爽，缺点是有时别人还在铺垫，你已经拔剑了。"
    }),
    makePersonalityType({
      code: "CROW-CAST",
      name: "乌鸦嘴广播员",
      tagline: "你总能提前闻到哪里要出事，并且忍不住播报。",
      profile: { control_need: 58, suspicion_level: 92, conflict_drive: 68, responsibility_load: 46, empathy_signal: 36, adaptability: 64, emotional_visibility: 88, survival_instinct: 66 },
      description: "你的雷达很灵，也很吵。你容易看到风险、漏洞和不对劲的气味，并且很难把这些发现憋在心里。你经常像桌面预警系统，一边提醒大家别走那条路，一边因为提醒得太像诅咒而被全场嫌弃。"
    }),
    makePersonalityType({
      code: "ELDER-ANCHOR",
      name: "长老慢热锚点",
      tagline: "你不急着亮身份，但你能让场面不至于散架。",
      profile: { control_need: 68, suspicion_level: 52, conflict_drive: 22, responsibility_load: 86, empathy_signal: 82, adaptability: 34, emotional_visibility: 22, survival_instinct: 72 },
      description: "你更像一块慢热但可靠的压舱石。你不一定抢第一句话，也不爱把情绪摊开给大家看，但你会在关键时候接住局面、稳定关系、提醒大家别把事情做绝。你的力量不是爆发，是耐久。"
    }),
    makePersonalityType({
      code: "DREAM-SCRIPT",
      name: "摄梦人剧本党",
      tagline: "别人看见一晚行动，你看见三晚连续剧。",
      profile: { control_need: 88, suspicion_level: 84, conflict_drive: 34, responsibility_load: 60, empathy_signal: 44, adaptability: 88, emotional_visibility: 28, survival_instinct: 74 },
      description: "你喜欢设计多步计划，也擅长把眼前的信息放进更长的剧本里。你不一定急着正面对抗，更愿意通过位置、节奏和选择把局面推向你想要的结果。别人玩一轮，你在写连续剧；问题是观众和演员有时都没收到剧本。"
    })
  ];

  const personalityQuestions = [
    { id: "s01", text: "你第一晚被首刀出局，只能旁观整局。你更可能：", options: [
      { label: "A", text: "认真记下每个人的发言，等复盘时把凶手链条补齐。", effects: { suspicion_level: 8, control_need: 6, responsibility_load: 5, emotional_visibility: -3 } },
      { label: "B", text: "先笑两句，死都死了，至少做个快乐鬼魂。", effects: { emotional_visibility: 7, empathy_signal: 5, adaptability: 5, control_need: -5 } },
      { label: "C", text: "有点不爽，但会忍住，反正已经没有操作空间了。", effects: { survival_instinct: 5, emotional_visibility: -5, conflict_drive: -3, adaptability: 3 } },
      { label: "D", text: "立刻开始猜谁刀的我，仇恨值会让推理更清醒。", effects: { suspicion_level: 8, emotional_visibility: 6, conflict_drive: 5, empathy_signal: -3 } }
    ]},
    { id: "s02", text: "一个平时很熟的人在桌上被集火，你觉得他可能真有问题，你会：", options: [
      { label: "A", text: "照样点他，关系不能变成免死金牌。", effects: { conflict_drive: 8, suspicion_level: 6, empathy_signal: -5, responsibility_load: 4 } },
      { label: "B", text: "先帮他把话说完整，再判断是不是该进坑。", effects: { empathy_signal: 8, responsibility_load: 6, conflict_drive: -3, suspicion_level: 2 } },
      { label: "C", text: "尽量不当第一个踩的人，避免把现实关系带崩。", effects: { empathy_signal: 7, survival_instinct: 6, conflict_drive: -6, emotional_visibility: -2 } },
      { label: "D", text: "直接问他关键问题，让他自己决定能不能活。", effects: { control_need: 6, conflict_drive: 5, responsibility_load: 4, empathy_signal: 2 } }
    ]},
    { id: "s03", text: "大家都在等一个人拍板，而你其实也没完全把握。你会：", options: [
      { label: "A", text: "给出当前最优判断，并说明如果错了我负责复盘。", effects: { control_need: 8, responsibility_load: 8, survival_instinct: -3, emotional_visibility: 2 } },
      { label: "B", text: "把不确定性摊开，让大家一起承担选择。", effects: { empathy_signal: 6, responsibility_load: 5, control_need: -2, survival_instinct: 3 } },
      { label: "C", text: "拒绝拍板，信息不够时强行决定只是制造事故。", effects: { survival_instinct: 7, control_need: -5, conflict_drive: -4, responsibility_load: -2 } },
      { label: "D", text: "先试探桌面反应，再把方向调到阻力最小的版本。", effects: { adaptability: 8, survival_instinct: 6, control_need: 4, emotional_visibility: -3 } }
    ]},
    { id: "s04", text: "你发现自己刚才说错了一条关键信息，全桌还没发现。你会：", options: [
      { label: "A", text: "马上纠正，越晚越像在隐瞒。", effects: { responsibility_load: 8, conflict_drive: 4, survival_instinct: -5, emotional_visibility: 3 } },
      { label: "B", text: "等合适节点再补，别让场面因为我突然爆炸。", effects: { survival_instinct: 6, adaptability: 5, emotional_visibility: -4, control_need: 3 } },
      { label: "C", text: "如果不影响主线，就先不打断大家。", effects: { survival_instinct: 7, conflict_drive: -5, control_need: -2, responsibility_load: -2 } },
      { label: "D", text: "顺手把它变成一个新角度，看看能不能救回来。", effects: { adaptability: 8, control_need: 5, emotional_visibility: 4, suspicion_level: 2 } }
    ]},
    { id: "s05", text: "同桌有人情绪明显上来了，开始攻击别人发言能力。你会：", options: [
      { label: "A", text: "当场制止，盘人可以，别盘到人身上。", effects: { conflict_drive: 7, responsibility_load: 7, empathy_signal: 6, survival_instinct: -3 } },
      { label: "B", text: "先把话题拉回游戏，不让情绪继续扩散。", effects: { control_need: 7, empathy_signal: 5, emotional_visibility: -4, adaptability: 4 } },
      { label: "C", text: "保持沉默，等他们冷下来再说。", effects: { conflict_drive: -7, survival_instinct: 6, emotional_visibility: -5, empathy_signal: 3 } },
      { label: "D", text: "用玩笑缓一下，但会避免嘲笑任何一边。", effects: { empathy_signal: 7, adaptability: 6, emotional_visibility: 5, control_need: -3 } }
    ]},
    { id: "s06", text: "你手上有一个很像真相的判断，但证据还不完整。你会：", options: [
      { label: "A", text: "先说出来，让大家围着它验证。", effects: { conflict_drive: 6, control_need: 6, emotional_visibility: 5, survival_instinct: -3 } },
      { label: "B", text: "继续攒证据，不想用半成品判断带偏别人。", effects: { suspicion_level: 6, responsibility_load: 6, emotional_visibility: -4, conflict_drive: -2 } },
      { label: "C", text: "私下观察反应，真相有时需要一点钓鱼。", effects: { suspicion_level: 8, adaptability: 6, survival_instinct: 5, emotional_visibility: -5 } },
      { label: "D", text: "看它会不会影响当前决策，影响才讲。", effects: { survival_instinct: 7, control_need: 4, adaptability: 4, emotional_visibility: -3 } }
    ]},
    { id: "s07", text: "有人把锅甩给你，但你知道他不是故意的，只是慌了。你会：", options: [
      { label: "A", text: "先接住情绪，再把事实讲清楚。", effects: { empathy_signal: 8, responsibility_load: 6, conflict_drive: -2, control_need: 3 } },
      { label: "B", text: "直接反驳，慌也不能乱甩。", effects: { conflict_drive: 8, suspicion_level: 5, empathy_signal: -3, emotional_visibility: 4 } },
      { label: "C", text: "看局面，如果澄清会更乱，我暂时忍一下。", effects: { survival_instinct: 7, emotional_visibility: -6, conflict_drive: -4, adaptability: 5 } },
      { label: "D", text: "把责任拆清楚，谁的失误谁认，不扩大。", effects: { control_need: 7, responsibility_load: 7, emotional_visibility: -2, empathy_signal: 3 } }
    ]},
    { id: "s08", text: "规则突然变体，和你熟悉的板子不一样。你会：", options: [
      { label: "A", text: "立刻重算策略，新规则就是新地图。", effects: { adaptability: 9, control_need: 6, survival_instinct: 5, emotional_visibility: -2 } },
      { label: "B", text: "先问清每个边界，不然我心里不踏实。", effects: { control_need: 7, suspicion_level: 5, adaptability: -3, emotional_visibility: -2 } },
      { label: "C", text: "随便，边玩边学，反正大家都不熟。", effects: { adaptability: 7, emotional_visibility: 5, control_need: -6, survival_instinct: 2 } },
      { label: "D", text: "我会明显焦虑，计划被改会让我很难受。", effects: { emotional_visibility: 6, adaptability: -7, control_need: 6, survival_instinct: 3 } }
    ]},
    { id: "s09", text: "你被误会得很离谱，但解释会占用很多公共时间。你会：", options: [
      { label: "A", text: "解释，沉默会让误会变成事实。", effects: { conflict_drive: 6, emotional_visibility: 6, survival_instinct: 5, control_need: 3 } },
      { label: "B", text: "只解释关键部分，剩下留给别人判断。", effects: { control_need: 5, survival_instinct: 6, emotional_visibility: -2, responsibility_load: 3 } },
      { label: "C", text: "先不解释，等局势需要时再补。", effects: { survival_instinct: 8, emotional_visibility: -6, conflict_drive: -3, adaptability: 5 } },
      { label: "D", text: "有点破防，可能会先反问对方为什么这么盘。", effects: { emotional_visibility: 8, conflict_drive: 6, suspicion_level: 5, empathy_signal: -2 } }
    ]},
    { id: "s10", text: "你发现一个安静的人可能只是紧张，不一定是坏。你会：", options: [
      { label: "A", text: "给他一个更具体的问题，让他有机会说明白。", effects: { empathy_signal: 8, responsibility_load: 5, control_need: 4, conflict_drive: -2 } },
      { label: "B", text: "紧张不能当免死牌，该进坑还是进坑。", effects: { suspicion_level: 7, conflict_drive: 5, empathy_signal: -4, survival_instinct: 3 } },
      { label: "C", text: "先观察，别急着给他贴好坏标签。", effects: { suspicion_level: 5, adaptability: 4, conflict_drive: -4, emotional_visibility: -3 } },
      { label: "D", text: "帮他缓一下气氛，桌面太凶会让信息更少。", effects: { empathy_signal: 8, emotional_visibility: 4, responsibility_load: 4, conflict_drive: -5 } }
    ]},
    { id: "s11", text: "一局快输了，大家开始互相甩锅。你最可能：", options: [
      { label: "A", text: "接管复盘顺序，先停战再拆问题。", effects: { control_need: 8, responsibility_load: 8, empathy_signal: 5, conflict_drive: 2 } },
      { label: "B", text: "指出真正的关键失误，别把锅平均分配。", effects: { conflict_drive: 7, suspicion_level: 6, empathy_signal: -3, responsibility_load: 4 } },
      { label: "C", text: "躲远一点，输局后的情绪风暴不适合人类靠近。", effects: { survival_instinct: 8, conflict_drive: -7, emotional_visibility: -4, responsibility_load: -3 } },
      { label: "D", text: "先安慰最崩的人，复盘可以等大家像人了再说。", effects: { empathy_signal: 9, responsibility_load: 6, control_need: -2, conflict_drive: -4 } }
    ]},
    { id: "s12", text: "别人夸你这局带得很好，你内心第一反应是：", options: [
      { label: "A", text: "开始想还有哪里没带好。", effects: { responsibility_load: 7, control_need: 6, emotional_visibility: -3, survival_instinct: 2 } },
      { label: "B", text: "开心，但也会把功劳分给队友。", effects: { empathy_signal: 7, emotional_visibility: 5, responsibility_load: 4, control_need: -2 } },
      { label: "C", text: "表面淡定，心里已经截图存档。", effects: { emotional_visibility: -2, survival_instinct: 5, empathy_signal: 3, control_need: 2 } },
      { label: "D", text: "终于有人看懂了，刚才真的很难带。", effects: { emotional_visibility: 7, control_need: 5, conflict_drive: 3, empathy_signal: -2 } }
    ]},
    { id: "s13", text: "桌上出现一个你非常不喜欢的打法，但它确实有效。你会：", options: [
      { label: "A", text: "承认有效，但明确说我不喜欢它的代价。", effects: { conflict_drive: 6, responsibility_load: 5, empathy_signal: 3, survival_instinct: -2 } },
      { label: "B", text: "有效就先用，情绪和审美赛后再处理。", effects: { survival_instinct: 8, empathy_signal: -4, control_need: 5, emotional_visibility: -3 } },
      { label: "C", text: "尝试改成一个更能接受的版本。", effects: { adaptability: 7, empathy_signal: 5, control_need: 4, survival_instinct: 3 } },
      { label: "D", text: "很难接受，我会忍不住反复指出它哪里怪。", effects: { emotional_visibility: 7, conflict_drive: 6, suspicion_level: 5, adaptability: -3 } }
    ]},
    { id: "s14", text: "你手里握着能改变局势的信息，但说出来会让你自己变危险。你会：", options: [
      { label: "A", text: "该说就说，关键局面不能只想着活。", effects: { responsibility_load: 8, conflict_drive: 5, survival_instinct: -8, emotional_visibility: 3 } },
      { label: "B", text: "换个方式递出去，不把自己完整暴露。", effects: { survival_instinct: 8, adaptability: 7, control_need: 5, emotional_visibility: -4 } },
      { label: "C", text: "等到它收益最大的时候再说。", effects: { control_need: 6, survival_instinct: 7, suspicion_level: 5, emotional_visibility: -5 } },
      { label: "D", text: "先试探别人有没有同样信息，避免自己单点爆破。", effects: { suspicion_level: 7, adaptability: 5, survival_instinct: 6, control_need: 3 } }
    ]},
    { id: "s15", text: "一个新手玩家明显说错了规则，影响了判断。你会：", options: [
      { label: "A", text: "温和纠正，先保护他的参与感。", effects: { empathy_signal: 8, responsibility_load: 5, conflict_drive: -4, emotional_visibility: 2 } },
      { label: "B", text: "直接纠正，规则问题不能糊。", effects: { control_need: 7, conflict_drive: 5, empathy_signal: -2, responsibility_load: 4 } },
      { label: "C", text: "如果不影响当前轮次，等发言后再提醒。", effects: { adaptability: 5, survival_instinct: 5, conflict_drive: -4, empathy_signal: 4 } },
      { label: "D", text: "有点着急，可能会把规则解释得像小型讲座。", effects: { emotional_visibility: 6, control_need: 7, responsibility_load: 4, empathy_signal: 1 } }
    ]},
    { id: "s16", text: "你在关键轮次做了错误决定，导致阵营输了。你会：", options: [
      { label: "A", text: "主动认锅，复盘时先讲我哪里判断错了。", effects: { responsibility_load: 9, emotional_visibility: 4, survival_instinct: -5, empathy_signal: 4 } },
      { label: "B", text: "难受，但会把错误拆成信息不足和判断失误两部分。", effects: { control_need: 6, suspicion_level: 5, responsibility_load: 6, emotional_visibility: -2 } },
      { label: "C", text: "先自闭一会儿，等能正常说话再复盘。", effects: { emotional_visibility: 6, conflict_drive: -5, survival_instinct: 4, responsibility_load: 3 } },
      { label: "D", text: "强调当时的选择并非无理，只是结果不好。", effects: { survival_instinct: 7, conflict_drive: 4, responsibility_load: -2, emotional_visibility: 3 } }
    ]},
    { id: "s17", text: "有人在复盘时一直否认自己的明显失误。你会：", options: [
      { label: "A", text: "直接指出来，不然下次还会重演。", effects: { conflict_drive: 8, responsibility_load: 6, empathy_signal: -3, emotional_visibility: 3 } },
      { label: "B", text: "换一种更容易接受的说法，让他先听进去。", effects: { empathy_signal: 8, adaptability: 6, conflict_drive: -3, control_need: 3 } },
      { label: "C", text: "不想争，愿意学的人自然会学。", effects: { conflict_drive: -8, survival_instinct: 6, responsibility_load: -3, emotional_visibility: -4 } },
      { label: "D", text: "把录像和时间点列出来，让事实自己开麦。", effects: { control_need: 7, suspicion_level: 6, conflict_drive: 4, emotional_visibility: -2 } }
    ]},
    { id: "s18", text: "局面突然从优势变劣势，你更像：", options: [
      { label: "A", text: "迅速换策略，先找还能赢的路径。", effects: { adaptability: 9, control_need: 6, survival_instinct: 6, emotional_visibility: -2 } },
      { label: "B", text: "稳住原计划，临时乱改更容易死。", effects: { control_need: 5, adaptability: -6, emotional_visibility: -3, survival_instinct: 5 } },
      { label: "C", text: "情绪会明显上来，但也可能因此打出爆发。", effects: { emotional_visibility: 8, conflict_drive: 7, adaptability: 4, survival_instinct: -3 } },
      { label: "D", text: "先照顾团队状态，别让劣势变内乱。", effects: { empathy_signal: 8, responsibility_load: 7, control_need: 3, conflict_drive: -3 } }
    ]},
    { id: "s19", text: "你感觉某个人在说谎，但他讲得很可怜。你会：", options: [
      { label: "A", text: "同情归同情，谎言归谎言。", effects: { suspicion_level: 8, conflict_drive: 5, empathy_signal: -3, control_need: 3 } },
      { label: "B", text: "先承认他的处境，再问最关键的矛盾。", effects: { empathy_signal: 7, suspicion_level: 6, responsibility_load: 4, conflict_drive: 2 } },
      { label: "C", text: "容易被触动，会多给他一次机会。", effects: { empathy_signal: 8, suspicion_level: -5, conflict_drive: -4, survival_instinct: -2 } },
      { label: "D", text: "观察别人是否被带动，情绪本身也是局势信息。", effects: { suspicion_level: 7, adaptability: 5, control_need: 4, emotional_visibility: -2 } }
    ]},
    { id: "s20", text: "如果把你放进一局狼人杀人生模拟器，你最像哪句台词？", options: [
      { label: "A", text: "先别投，我把整局线索重排一遍。", effects: { control_need: 8, responsibility_load: 7, suspicion_level: 5, emotional_visibility: -3 } },
      { label: "B", text: "我觉得他不对劲，而且我现在就要说。", effects: { suspicion_level: 8, conflict_drive: 8, emotional_visibility: 6, empathy_signal: -3 } },
      { label: "C", text: "大家先别吵，人还没救完。", effects: { empathy_signal: 9, responsibility_load: 8, conflict_drive: -5, control_need: 2 } },
      { label: "D", text: "我先活下来，活着才有输出。", effects: { survival_instinct: 9, adaptability: 5, emotional_visibility: -5, responsibility_load: -3 } }
    ]},
  ];

  window.WKTI_DATA = {
    config: { assetVersion: "20260414-wkti" },
    modes: [
      {
        key: "preference",
        label: "牌桌偏好测试",
        badge: "24 QUESTIONS",
        description: "偏狼人杀玩法口味：你更像冲锋悍跳、深水倒钩、逻辑归票，还是快乐搅局。",
        startText: "开始牌桌偏好测试",
        choiceHint: "选择一个你在狼人杀桌上最可能做出的反应。",
        normalizeFactor: 1.18,
        internalDimensions: preferenceDimensions,
        displayDimensions: makeDisplayDimensions(preferenceDimensions),
        dimensionDetails: preferenceDimensionDetails,
        questions: preferenceQuestions,
        personalityTypes: preferenceTypes
      },
      {
        key: "personality",
        label: "场景人格测试",
        badge: "20 QUESTIONS",
        description: "借狼人杀场景测性格：表面在聊刀口和站边，实际在看你如何怀疑、承担、控局和自保。",
        startText: "开始场景人格测试",
        choiceHint: "选择最接近你真实性格反应的一项。",
        normalizeFactor: 1.2,
        internalDimensions: personalityDimensions,
        displayDimensions: makeDisplayDimensions(personalityDimensions),
        dimensionDetails: personalityDimensionDetails,
        questions: personalityQuestions,
        personalityTypes
      }
    ]
  };
})();

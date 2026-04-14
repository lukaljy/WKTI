(() => {
  const data = window.WKTI_DATA || { modes: [] };
  const state = {
    currentQuestionIndex: 0,
    answers: {},
    selectedOptionIndex: null,
    result: null,
    questionModes: data.modes || [],
    questionModeKey: null
  };

  const $ = (selector) => document.querySelector(selector);

  const elements = {
    startScreen: $("#start-screen"),
    quizScreen: $("#quiz-screen"),
    resultScreen: $("#result-screen"),
    typesScreen: $("#types-screen"),
    dimensionsScreen: $("#dimensions-screen"),
    startButton: $("#start-btn"),
    typesButton: $("#types-btn"),
    dimensionsButton: $("#dimensions-btn"),
    modeSwitch: $("#mode-switch"),
    modeDesc: $("#mode-desc"),
    nextButton: $("#next-btn"),
    restartButton: $("#restart-btn"),
    copyButton: $("#copy-btn"),
    questionTitle: $("#question-title"),
    questionText: $("#question-text"),
    optionList: $("#option-list"),
    choiceHint: $("#choice-hint"),
    progressCount: $("#progress-count"),
    progressFill: $("#progress-fill"),
    resultCode: $("#result-code"),
    resultName: $("#result-name"),
    resultTagline: $("#result-tagline"),
    resultDescription: $("#result-desc"),
    resultMatch: $("#result-match"),
    resultSecondary: $("#result-secondary"),
    resultArt: $("#result-art"),
    radarChart: $("#radar-chart"),
    dimensionList: $("#dimension-list"),
    shareText: $("#share-text"),
    typeList: $("#type-list"),
    dimensionLibrary: $("#dimension-library")
  };

  const screens = [
    elements.startScreen,
    elements.quizScreen,
    elements.resultScreen,
    elements.typesScreen,
    elements.dimensionsScreen
  ].filter(Boolean);

  function init() {
    if (!data || !state.questionModes.length) {
      elements.startButton.disabled = true;
      elements.startButton.textContent = "题库未加载";
      elements.modeDesc.textContent = "没有找到 WKTI 题库数据。";
      return;
    }

    state.questionModeKey = state.questionModes[0].key;

    elements.startButton.addEventListener("click", startTest);
    elements.nextButton.addEventListener("click", goNext);
    elements.restartButton.addEventListener("click", restartTest);
    elements.copyButton.addEventListener("click", copyShareText);
    elements.typesButton.addEventListener("click", () => showScreen("types"));
    elements.dimensionsButton.addEventListener("click", () => showScreen("dimensions"));
    document.querySelectorAll("[data-back-home]").forEach((button) => {
      button.addEventListener("click", () => showScreen("start"));
    });
    window.addEventListener("resize", () => {
      if (state.result) drawRadarChart(state.result.displayScores, state.result.mode);
    });

    renderModeButtons();
    renderReferencePages();
    updateStartButton();
  }

  function currentMode() {
    return state.questionModes.find((mode) => mode.key === state.questionModeKey) || state.questionModes[0] || null;
  }

  function modeDimensionKeys(mode) {
    return mode.internalDimensions.map((dimension) => dimension.key);
  }

  function modeDimensionLabels(mode) {
    return Object.fromEntries(mode.internalDimensions.map((dimension) => [dimension.key, dimension.label]));
  }

  function renderModeButtons() {
    const mode = currentMode();
    if (!elements.modeSwitch || !elements.modeDesc || !mode) return;

    elements.modeSwitch.innerHTML = state.questionModes.map((item) => {
      const selected = item.key === state.questionModeKey ? " is-selected" : "";
      return `
        <button class="mode-button${selected}" type="button" data-mode-key="${escapeHtml(item.key)}">
          <span>${escapeHtml(item.label)}</span>
          <small>${escapeHtml(item.badge || `${item.questions.length} QUESTIONS`)}</small>
        </button>
      `;
    }).join("");

    elements.modeSwitch.querySelectorAll(".mode-button").forEach((button) => {
      button.addEventListener("click", () => {
        state.questionModeKey = button.dataset.modeKey;
        state.result = null;
        renderModeButtons();
        updateStartButton();
      });
    });

    elements.modeDesc.textContent = `${mode.description} 当前 ${mode.questions.length} 题，${mode.personalityTypes.length} 种结果。`;
  }

  function updateStartButton() {
    const mode = currentMode();
    elements.startButton.disabled = !mode;
    elements.startButton.textContent = mode?.startText || "开始测试";
  }

  function showScreen(screenName) {
    const target = elements[`${screenName}Screen`];
    screens.forEach((screen) => {
      screen.classList.toggle("is-active", screen === target);
    });
  }

  function startTest() {
    const mode = currentMode();
    if (!mode) return;

    state.currentQuestionIndex = 0;
    state.answers = {};
    state.selectedOptionIndex = null;
    state.result = null;
    renderQuestion();
    showScreen("quiz");
  }

  function restartTest() {
    startTest();
  }

  function renderQuestion() {
    const mode = currentMode();
    const questions = mode.questions;
    const question = questions[state.currentQuestionIndex];
    const questionNumber = state.currentQuestionIndex + 1;
    const total = questions.length;
    const answered = state.answers[question.id] !== undefined;
    const progress = answered ? questionNumber / total : state.currentQuestionIndex / total;

    elements.questionTitle.textContent = `${mode.label} · 第 ${String(questionNumber).padStart(2, "0")} 题`;
    elements.questionText.textContent = question.text;
    elements.progressCount.textContent = `${String(questionNumber).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
    elements.progressFill.style.width = `${Math.round(progress * 100)}%`;
    elements.nextButton.disabled = state.selectedOptionIndex === null;
    elements.nextButton.textContent = questionNumber === total ? "查看结果" : "下一题";
    elements.choiceHint.textContent = state.selectedOptionIndex === null
      ? mode.choiceHint || "选择一个最像你的反应。"
      : `已选择 ${question.options[state.selectedOptionIndex].label}，可以继续。`;

    elements.optionList.innerHTML = question.options.map((option, index) => {
      const selected = index === state.selectedOptionIndex ? " is-selected" : "";
      return `
        <button class="option-button${selected}" type="button" data-option-index="${index}">
          <span class="option-label">${escapeHtml(option.label)}</span>
          <span class="option-content">
            <span class="option-text">${escapeHtml(option.text)}</span>
            <span class="score-chips">${renderEffectChips(option.effects, mode)}</span>
          </span>
        </button>
      `;
    }).join("");

    elements.optionList.querySelectorAll(".option-button").forEach((button) => {
      button.addEventListener("click", () => selectOption(Number(button.dataset.optionIndex)));
    });
  }

  function selectOption(optionIndex) {
    const mode = currentMode();
    const question = mode.questions[state.currentQuestionIndex];
    state.selectedOptionIndex = optionIndex;
    state.answers[question.id] = optionIndex;
    renderQuestion();
  }

  function goNext() {
    const mode = currentMode();
    const questions = mode.questions;
    if (state.selectedOptionIndex === null) return;

    const isLastQuestion = state.currentQuestionIndex === questions.length - 1;
    if (!isLastQuestion) {
      state.currentQuestionIndex += 1;
      state.selectedOptionIndex = state.answers[questions[state.currentQuestionIndex].id] ?? null;
      renderQuestion();
      return;
    }

    state.result = computeResult(mode);
    renderResult(state.result);
    showScreen("result");
    requestAnimationFrame(() => drawRadarChart(state.result.displayScores, mode));
  }

  function computeResult(mode) {
    const { scores, touched } = computeWeightedScores(mode);
    const matches = mode.personalityTypes
      .map((type) => scoreTypeMatch(type, scores, touched, mode))
      .sort((a, b) => {
        if (a.distance !== b.distance) return a.distance - b.distance;
        return b.similarity - a.similarity;
      });

    return {
      mode,
      scores,
      touched,
      primary: matches[0] || mode.fallbackType,
      secondary: matches[1] || null,
      displayScores: computeDisplayScores(scores, mode)
    };
  }

  function computeWeightedScores(mode) {
    const keys = modeDimensionKeys(mode);
    const scores = Object.fromEntries(keys.map((key) => [key, 50]));
    const touched = Object.fromEntries(keys.map((key) => [key, 0]));

    mode.questions.forEach((question) => {
      const selectedIndex = state.answers[question.id];
      if (selectedIndex === undefined) return;

      const option = question.options[selectedIndex];
      Object.entries(expandEffects(option.effects, mode)).forEach(([dimensionKey, delta]) => {
        scores[dimensionKey] = clamp(scores[dimensionKey] + delta, 0, 100);
        touched[dimensionKey] += 1;
      });
    });

    if (mode.normalize !== false) normalizeScores(scores, keys, mode.normalizeFactor ?? 1.25);
    return { scores, touched };
  }

  function expandEffects(effects = {}, mode) {
    const keys = modeDimensionKeys(mode);
    const expanded = {};

    Object.entries(effects).forEach(([sourceKey, value]) => {
      const transform = mode.effectTransforms?.[sourceKey] || { [sourceKey]: 1 };
      Object.entries(transform).forEach(([targetKey, weight]) => {
        expanded[targetKey] = (expanded[targetKey] || 0) + value * weight;
      });
    });

    return Object.fromEntries(
      Object.entries(expanded)
        .filter(([key]) => keys.includes(key))
        .map(([key, value]) => [key, Math.round(value)])
        .filter(([, value]) => value !== 0)
    );
  }

  function scoreTypeMatch(type, scores, touched, mode) {
    const keys = modeDimensionKeys(mode);
    let distance = 0;
    let weightTotal = 0;

    keys.forEach((key) => {
      const weight = touched[key] > 0 ? 1 : 0.2;
      const target = type.profile[key] ?? 50;
      distance += Math.abs(scores[key] - target) * weight;
      weightTotal += 100 * weight;
    });

    const similarity = Math.max(0, Math.round((1 - distance / weightTotal) * 100));
    return { ...type, distance, similarity };
  }

  function normalizeScores(scores, keys, factor) {
    const mean = keys.reduce((sum, key) => sum + scores[key], 0) / keys.length;

    keys.forEach((key) => {
      scores[key] = clamp(Math.round(50 + (scores[key] - mean) * factor), 0, 100);
    });
  }

  function computeDisplayScores(scores, mode) {
    const displayScores = {};

    mode.displayDimensions.forEach((dimension) => {
      const keys = dimension.dimensions || [dimension.primary, dimension.secondary].filter(Boolean);
      const values = keys.map((key) => scores[key] ?? 50);
      if (values.length === 0) {
        displayScores[dimension.key] = 50;
        return;
      }

      if (dimension.formula === "lowGate" && values.length >= 2) {
        const average = values.reduce((sum, value) => sum + value, 0) / values.length;
        displayScores[dimension.key] = Math.round(Math.min(...values) * 0.65 + average * 0.35);
        return;
      }

      displayScores[dimension.key] = Math.round(values.reduce((sum, value) => sum + value, 0) / values.length);
    });

    return displayScores;
  }

  function renderResult(result) {
    const primary = result.primary;
    const secondary = result.secondary;
    const description = primary.copy.normal;
    const shareText = primary.share.normal;

    elements.resultCode.textContent = primary.code;
    elements.resultName.textContent = primary.name;
    elements.resultTagline.textContent = primary.tagline;
    elements.resultDescription.textContent = description;
    if (elements.resultArt) {
      elements.resultArt.innerHTML = renderRoleImage(primary, result.mode, "result-role-image");
    }
    elements.resultMatch.textContent = `${primary.similarity}%`;
    elements.resultSecondary.textContent = secondary
      ? `测试模式：${result.mode.label}｜相似结果：${secondary.name} · ${secondary.similarity}%`
      : `测试模式：${result.mode.label}`;
    elements.shareText.textContent = shareText;
    elements.copyButton.textContent = "复制分享文案";

    elements.dimensionList.innerHTML = result.mode.displayDimensions.map((dimension) => {
      const score = result.displayScores[dimension.key];
      return `
        <div class="dimension-row">
          <span>${escapeHtml(dimension.label)}</span>
          <strong>${score}</strong>
        </div>
      `;
    }).join("");
  }

  function renderEffectChips(effects, mode) {
    const labels = modeDimensionLabels(mode);
    const displayEffects = expandEffects(effects, mode);

    return Object.entries(displayEffects).map(([key, value]) => {
      const className = value >= 0 ? "score-chip is-positive" : "score-chip is-negative";
      const sign = value >= 0 ? "+" : "";
      return `<span class="${className}">${escapeHtml(labels[key] || key)} ${sign}${value}</span>`;
    }).join("");
  }

  function renderReferencePages() {
    renderTypeLibrary();
    renderDimensionLibrary();
  }

  function renderTypeLibrary() {
    if (!elements.typeList) return;

    elements.typeList.innerHTML = state.questionModes.map((mode) => {
      const labels = modeDimensionLabels(mode);
      const keys = modeDimensionKeys(mode);
      const cards = mode.personalityTypes.map((type, index) => {
        const chips = Object.entries(type.profile)
          .filter(([key]) => keys.includes(key))
          .sort((a, b) => Math.abs(b[1] - 50) - Math.abs(a[1] - 50))
          .slice(0, 6)
          .map(([key, value]) => `<span class="profile-chip">${escapeHtml(labels[key] || key)} ${Math.round(value)}</span>`)
          .join("");

        return `
          <article class="type-card">
            ${renderRoleImage(type, mode, "type-role-image")}
            <div class="card-kicker">${String(index + 1).padStart(2, "0")} · ${escapeHtml(type.code)}</div>
            <h3>${escapeHtml(type.name)}</h3>
            <p class="card-tagline">${escapeHtml(type.tagline)}</p>
            <div class="profile-chips">${chips}</div>
          </article>
        `;
      }).join("");

      return `
        <section class="library-mode-block">
          <div class="library-mode-title">
            <p class="eyebrow">${escapeHtml(mode.badge)}</p>
            <h3>${escapeHtml(mode.label)}</h3>
          </div>
          <div class="library-list">${cards}</div>
        </section>
      `;
    }).join("");
  }

  function renderRoleImage(type, mode, className) {
    const art = getRoleArt(type, mode);
    const src = makeRoleImageDataUri(type, art);
    return `<img class="role-image ${className}" src="${src}" alt="${escapeHtml(type.name)}角色图">`;
  }

  function getRoleArt(type, mode) {
    const text = `${type.code} ${type.name}`;
    const rules = [
      [/女巫|WITCH|POISON/i, ["witch", "巫", "#8d5cff", "#9fe06c"]],
      [/猎人|HUNTER|GUN/i, ["hunter", "猎", "#d7263d", "#ecf6ed"]],
      [/守卫|GUARD/i, ["guard", "守", "#46b476", "#ecf6ed"]],
      [/预言家|PROPHET|POLICE/i, ["seer", "预", "#9fe06c", "#d7263d"]],
      [/狼王|狼人|狼|WOLF|HOOK|JUMP|KNIFE|CHAOS|HIDDEN/i, ["wolf", "狼", "#d7263d", "#9fe06c"]],
      [/白痴|IDIOT/i, ["jester", "乐", "#ffcf5a", "#46b476"]],
      [/丘比特|CUPID/i, ["cupid", "丘", "#ff7cab", "#ecf6ed"]],
      [/魔术师|MAGIC/i, ["magic", "术", "#49d2ff", "#ecf6ed"]],
      [/骑士|KNIGHT/i, ["knight", "骑", "#ecf6ed", "#d7263d"]],
      [/乌鸦|CROW/i, ["raven", "鸦", "#7e8bff", "#9fe06c"]],
      [/长老|ELDER/i, ["elder", "老", "#c7a66b", "#ecf6ed"]],
      [/摄梦|DREAM/i, ["dream", "梦", "#7be0c3", "#ecf6ed"]],
      [/金水|票型|归票|VOTE|GOLD|LAST/i, ["vote", "票", "#9fe06c", "#ecf6ed"]],
      [/村民|平民|CIVIL|VILLAGER/i, ["villager", "民", "#ecf6ed", "#46b476"]]
    ];
    const match = rules.find(([pattern]) => pattern.test(text));
    const fallback = mode.key === "personality"
      ? ["mask", "牌", "#9fe06c", "#d7263d"]
      : ["card", "杀", "#d7263d", "#9fe06c"];
    const [symbol, glyph, primary, secondary] = match?.[1] || fallback;
    return { symbol, glyph, primary, secondary };
  }

  function makeRoleImageDataUri(type, art) {
    const symbol = renderRoleSymbol(art.symbol, art.primary, art.secondary);
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 560" role="img" aria-label="${escapeHtml(type.name)}">
        <defs>
          <linearGradient id="card" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#203221"/>
            <stop offset="0.55" stop-color="#10160f"/>
            <stop offset="1" stop-color="#060806"/>
          </linearGradient>
          <linearGradient id="accent" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="${art.primary}"/>
            <stop offset="1" stop-color="${art.secondary}"/>
          </linearGradient>
          <filter id="glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="8" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        <rect x="18" y="18" width="384" height="524" rx="30" fill="url(#card)" stroke="${art.primary}" stroke-width="5"/>
        <path d="M54 96 C110 54 310 54 366 96" fill="none" stroke="${art.secondary}" stroke-width="4" opacity="0.55"/>
        <path d="M62 456 C124 505 296 505 358 456" fill="none" stroke="${art.secondary}" stroke-width="4" opacity="0.45"/>
        <circle cx="210" cy="230" r="112" fill="#071008" stroke="url(#accent)" stroke-width="7" filter="url(#glow)"/>
        ${symbol}
        <text x="210" y="416" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="76" font-weight="700" fill="${art.secondary}">${art.glyph}</text>
        <text x="210" y="468" text-anchor="middle" font-family="Microsoft YaHei, sans-serif" font-size="25" font-weight="700" fill="#ecf6ed">${escapeSvgText(type.name)}</text>
      </svg>
    `;
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
  }

  function renderRoleSymbol(symbol, primary, secondary) {
    const common = `fill="url(#accent)" stroke="${secondary}" stroke-width="5" stroke-linejoin="round"`;
    switch (symbol) {
      case "wolf":
        return `<path ${common} d="M126 256 L154 122 L202 178 L248 122 L294 256 L264 336 L210 360 L156 336 Z"/><circle cx="174" cy="252" r="10" fill="#071008"/><circle cx="246" cy="252" r="10" fill="#071008"/><path d="M185 304 L210 320 L235 304" fill="none" stroke="#071008" stroke-width="8" stroke-linecap="round"/>`;
      case "witch":
        return `<path ${common} d="M128 212 L210 100 L292 212 Z"/><path ${common} d="M152 236 H268 L250 340 H170 Z"/><circle cx="210" cy="284" r="34" fill="#071008" stroke="${secondary}" stroke-width="5"/>`;
      case "hunter":
        return `<circle cx="210" cy="248" r="88" fill="none" stroke="url(#accent)" stroke-width="20"/><path d="M210 128 V368 M90 248 H330" stroke="${secondary}" stroke-width="14" stroke-linecap="round"/><circle cx="210" cy="248" r="30" fill="${primary}"/>`;
      case "guard":
        return `<path ${common} d="M210 110 L302 152 V230 C302 292 266 336 210 366 C154 336 118 292 118 230 V152 Z"/><path d="M210 158 V322 M160 220 H260" stroke="#071008" stroke-width="13" stroke-linecap="round"/>`;
      case "seer":
        return `<path ${common} d="M104 250 C132 178 170 144 210 144 C250 144 288 178 316 250 C288 322 250 356 210 356 C170 356 132 322 104 250 Z"/><circle cx="210" cy="250" r="54" fill="#071008" stroke="${secondary}" stroke-width="7"/><circle cx="210" cy="250" r="20" fill="${primary}"/>`;
      case "jester":
        return `<path ${common} d="M126 310 L144 152 L194 220 L210 124 L226 220 L276 152 L294 310 Z"/><circle cx="144" cy="152" r="18" fill="${secondary}"/><circle cx="210" cy="124" r="18" fill="${secondary}"/><circle cx="276" cy="152" r="18" fill="${secondary}"/>`;
      case "cupid":
        return `<path ${common} d="M210 336 C112 258 102 176 154 148 C184 132 204 150 210 174 C216 150 236 132 266 148 C318 176 308 258 210 336 Z"/><path d="M112 334 L306 140 M270 138 H306 V174" stroke="${secondary}" stroke-width="12" stroke-linecap="round" fill="none"/>`;
      case "magic":
        return `<path ${common} d="M140 322 H280 L250 188 H170 Z"/><path d="M158 174 H262 M180 126 H240" stroke="${secondary}" stroke-width="18" stroke-linecap="round"/><path d="M124 122 L136 96 L148 122 L174 134 L148 146 L136 172 L124 146 L98 134 Z" fill="${secondary}"/>`;
      case "knight":
        return `<path ${common} d="M210 106 L286 180 L254 180 L254 344 H166 V180 H134 Z"/><path d="M210 140 V344 M174 222 H246" stroke="#071008" stroke-width="12" stroke-linecap="round"/>`;
      case "raven":
        return `<path ${common} d="M112 300 C152 204 206 142 308 132 C260 182 258 230 312 286 C252 262 218 288 204 354 C184 314 150 300 112 300 Z"/><circle cx="254" cy="190" r="9" fill="#071008"/>`;
      case "elder":
        return `<path ${common} d="M132 332 C142 220 168 150 210 128 C252 150 278 220 288 332 Z"/><path d="M154 254 C184 286 236 286 266 254 M178 206 H242" stroke="#071008" stroke-width="12" stroke-linecap="round" fill="none"/>`;
      case "dream":
        return `<path ${common} d="M252 140 C202 152 164 196 164 250 C164 304 202 348 252 360 C230 374 204 382 176 382 C100 382 72 316 102 262 C72 208 100 142 176 142 C204 142 230 146 252 140 Z"/><circle cx="286" cy="206" r="16" fill="${secondary}"/><circle cx="310" cy="276" r="10" fill="${secondary}"/>`;
      case "vote":
        return `<path ${common} d="M134 142 H286 V344 H134 Z"/><path d="M166 188 H254 M166 236 H254 M166 284 H224" stroke="#071008" stroke-width="14" stroke-linecap="round"/><path d="M280 324 L322 366" stroke="${secondary}" stroke-width="18" stroke-linecap="round"/>`;
      case "villager":
        return `<path ${common} d="M128 246 L210 150 L292 246 V344 H246 V278 H174 V344 H128 Z"/><path d="M104 246 L210 124 L316 246" stroke="${secondary}" stroke-width="14" stroke-linecap="round" fill="none"/>`;
      default:
        return `<path ${common} d="M210 118 L300 190 V320 L210 372 L120 320 V190 Z"/><circle cx="210" cy="246" r="48" fill="#071008" stroke="${secondary}" stroke-width="8"/>`;
    }
  }

  function renderDimensionLibrary() {
    if (!elements.dimensionLibrary) return;

    elements.dimensionLibrary.innerHTML = state.questionModes.map((mode) => {
      const labels = modeDimensionLabels(mode);
      const internalCards = mode.internalDimensions.map((dimension) => {
        const detail = mode.dimensionDetails?.[dimension.key] || {};
        return `
          <article class="dimension-card">
            <div class="card-kicker">${escapeHtml(dimension.key)}</div>
            <h3>${escapeHtml(dimension.label)}</h3>
            <p><strong>高分：</strong>${escapeHtml(detail.high || "更靠近该维度高分端。")}</p>
            <p><strong>低分：</strong>${escapeHtml(detail.low || "更靠近该维度低分端。")}</p>
          </article>
        `;
      }).join("");

      const displayCards = mode.displayDimensions.map((dimension) => `
        <article class="dimension-card">
          <div class="card-kicker">${escapeHtml(dimension.key)}</div>
          <h3>${escapeHtml(dimension.label)}</h3>
          <p><strong>展示：</strong>${escapeHtml(describeDisplayFormula(dimension, labels))}</p>
        </article>
      `).join("");

      return `
        <section class="dimension-section">
          <h3>${escapeHtml(mode.label)} · 底层维度</h3>
          <div class="dimension-grid-large">${internalCards}</div>
        </section>
        <section class="dimension-section">
          <h3>${escapeHtml(mode.label)} · 结果页展示维度</h3>
          <div class="dimension-grid-large">${displayCards}</div>
        </section>
      `;
    }).join("");
  }

  function describeDisplayFormula(dimension, labels) {
    const keys = dimension.dimensions || [dimension.primary, dimension.secondary].filter(Boolean);
    const names = keys.map((key) => labels[key] || key);

    if (dimension.formula === "lowGate") {
      return `${names.join("、")} 低分门槛加权`;
    }

    if (names.length === 1) return `${names[0]} 直接展示`;
    return `${names.join("、")} 简单平均`;
  }

  function drawRadarChart(displayScores, mode) {
    const canvas = elements.radarChart;
    const ctx = canvas.getContext("2d");
    const holderWidth = canvas.parentElement.clientWidth || 360;
    const size = Math.min(holderWidth, 360);
    const dpr = window.devicePixelRatio || 1;
    const dimensions = mode.displayDimensions;
    const center = size / 2;
    const radius = size * 0.32;

    canvas.style.width = `${size}px`;
    canvas.style.height = `${size}px`;
    canvas.width = Math.round(size * dpr);
    canvas.height = Math.round(size * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, size, size);
    ctx.lineJoin = "round";

    drawRadarGrid(ctx, dimensions, center, radius);
    drawRadarShape(ctx, dimensions, displayScores, center, radius);
    drawRadarLabels(ctx, dimensions, displayScores, center, radius);
  }

  function drawRadarGrid(ctx, dimensions, center, radius) {
    ctx.strokeStyle = "rgba(236, 246, 237, 0.2)";
    ctx.lineWidth = 1;

    for (let ring = 1; ring <= 5; ring += 1) {
      const ringRadius = (radius / 5) * ring;
      ctx.beginPath();
      dimensions.forEach((dimension, index) => {
        const point = getRadarPoint(index, dimensions.length, center, ringRadius);
        if (index === 0) ctx.moveTo(point.x, point.y);
        else ctx.lineTo(point.x, point.y);
      });
      ctx.closePath();
      ctx.stroke();
    }

    dimensions.forEach((dimension, index) => {
      const point = getRadarPoint(index, dimensions.length, center, radius);
      ctx.beginPath();
      ctx.moveTo(center, center);
      ctx.lineTo(point.x, point.y);
      ctx.stroke();
    });
  }

  function drawRadarShape(ctx, dimensions, displayScores, center, radius) {
    const gradient = ctx.createLinearGradient(center - radius, center - radius, center + radius, center + radius);
    gradient.addColorStop(0, "rgba(215, 38, 61, 0.55)");
    gradient.addColorStop(1, "rgba(70, 180, 118, 0.48)");

    ctx.beginPath();
    dimensions.forEach((dimension, index) => {
      const value = (displayScores[dimension.key] ?? 0) / 100;
      const point = getRadarPoint(index, dimensions.length, center, radius * value);
      if (index === 0) ctx.moveTo(point.x, point.y);
      else ctx.lineTo(point.x, point.y);
    });
    ctx.closePath();
    ctx.fillStyle = gradient;
    ctx.fill();
    ctx.strokeStyle = "rgba(236, 246, 237, 0.95)";
    ctx.lineWidth = 2;
    ctx.stroke();

    dimensions.forEach((dimension, index) => {
      const value = (displayScores[dimension.key] ?? 0) / 100;
      const point = getRadarPoint(index, dimensions.length, center, radius * value);
      ctx.beginPath();
      ctx.arc(point.x, point.y, 3.8, 0, Math.PI * 2);
      ctx.fillStyle = "#ecf6ed";
      ctx.fill();
    });
  }

  function drawRadarLabels(ctx, dimensions, displayScores, center, radius) {
    ctx.fillStyle = "rgba(236, 246, 237, 0.92)";
    ctx.font = "12px 'Microsoft YaHei', sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    dimensions.forEach((dimension, index) => {
      const point = getRadarPoint(index, dimensions.length, center, radius + 34);
      ctx.fillText(dimension.label, point.x, point.y - 7);
      ctx.fillStyle = "rgba(159, 224, 108, 0.95)";
      ctx.fillText(String(displayScores[dimension.key] ?? 0), point.x, point.y + 10);
      ctx.fillStyle = "rgba(236, 246, 237, 0.92)";
    });
  }

  function getRadarPoint(index, total, center, radius) {
    const angle = -Math.PI / 2 + (Math.PI * 2 * index) / total;
    return {
      x: center + Math.cos(angle) * radius,
      y: center + Math.sin(angle) * radius
    };
  }

  async function copyShareText() {
    const text = elements.shareText.textContent.trim();
    if (!text) return;

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        fallbackCopy(text);
      }
      elements.copyButton.textContent = "已复制";
    } catch (error) {
      fallbackCopy(text);
      elements.copyButton.textContent = "已复制";
    }
  }

  function fallbackCopy(text) {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.left = "-9999px";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    textarea.remove();
  }

  function escapeSvgText(value) {
    return escapeHtml(value).replace(/\n/g, " ");
  }

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, (char) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      "\"": "&quot;",
      "'": "&#39;"
    })[char]);
  }

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  init();
})();

// Per-Form Kinetic Modifier Engine: ensures every English predicate within a direction has distinct visual rhythm, force, and accent
(function () {
  function hashStr(s) {
    let h = 0;
    for (let i = 0; i < s.length; i++) h = ((h << 5) - h + s.charCodeAt(i)) | 0;
    return Math.abs(h);
  }

  // Semantic keyword heuristics for speed, force, formality, and color accent
  const FAST_WORDS = /\b(snap|snatch|grab|slap|punch|kick|rush|flee|escape|run|dash|flash|spot|glimpse|bolt|vanish|burst|crack|chop|misfire|retort|startle|scare|abrupt|sudden|spike|drop|strike|assault|clash|blow)\b/i;
  const SLOW_WORDS = /\b(linger|drag|endure|abide|ponder|contemplate|gaze|savor|drift|fade|ebb|subside|pine|yearn|mourn|grieve|lament|seethe|grumble|moan|crawl|trail|last|persist|wait|await|hold off|settle|sink|lapse)\b/i;
  const STRONG_WORDS = /\b(destroy|ruin|wreck|demolish|obliterate|annihilate|wipe|exterminate|slay|murder|force|compel|drive|rage|fume|detest|loathe|abhor|abominate|crave|devour|smash|attack|dominate|command|order|condemn|refute|proclaim|vow|swear|insist)\b/i;
  const GENTLE_WORDS = /\b(stroke|sniff|sample|hint|suggest|advise|request|ask|greet|thank|apologize|smile|glad|pleased|fond|care|allow|let|permit|assist|aid|guide|usher|drop in|look in|befriend|lean|incline)\b/i;

  window.getFormKinetics = function (en = "") {
    const h = hashStr(en);
    const isFast = FAST_WORDS.test(en);
    const isSlow = SLOW_WORDS.test(en);
    const isStrong = STRONG_WORDS.test(en);
    const isGentle = GENTLE_WORDS.test(en);

    // Speed multiplier for animation pacing
    const speed = isFast ? 1.55 : isSlow ? 0.72 : 0.92 + (h % 5) * 0.1;
    // Scale / intensity multiplier
    const force = isStrong ? 1.28 : isGentle ? 0.85 : 0.94 + (h % 4) * 0.08;
    // Subtle vertical arc / bounce amplitude offset
    const arcBias = (h % 3) - 1; // -1, 0, +1
    // Accent ring color per form to make switching chips immediately legible
    const ACCENTS = ["253,224,71", "56,189,248", "74,222,128", "167,139,250", "251,146,60", "244,114,182"];
    const accentRgb = isStrong ? "239,68,68" : isGentle ? "74,222,128" : ACCENTS[h % ACCENTS.length];

    return { speed, force, arcBias, accentRgb, isFast, isSlow, isStrong, isGentle, variant: h % 4 };
  };
})();

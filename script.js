/**
 * 占卜結果資料庫
 * 可在此處自由新增、修改或刪除占卜結果
 * 陣列內包含 10 種不同的占卜結果
 */
const fortunesData = [
    {
        type: "大吉",
        emoji: "🌟",
        description: "宇宙為你指引了璀璨的道路，今天是充滿奇蹟與順利的一天！",
        work: "長官特別賞識，專案能順利推進，是展現個人實力的最佳時機。",
        study: "思緒異常清晰，任何難題都能迎刃而解，學習事半功倍。",
        love: "無敵桃花盛開，有機會遇見心儀對象，或者感情迅速加溫。",
        money: "財運非常亨通，極有可能有意想不到的額外收入入帳。",
        closing: "保持自信的微笑，好運會緊緊跟隨你一整天！"
    },
    {
        type: "中吉",
        emoji: "✨",
        description: "平穩中帶有些許驚喜，你的努力與付出將會獲得美好的回報。",
        work: "工作進度完全符合預期，與同事合作相當愉快。",
        study: "維持穩定的步伐前進，複習與考試會有很好的成效。",
        love: "感情穩定發展中，非常適合安排一場溫馨的小約會。",
        money: "收支平衡，偶爾的保守小投資可能會帶來不錯的收益。",
        closing: "踏實前進，美好的事物正在你的生活中慢慢發芽。"
    },
    {
        type: "小吉",
        emoji: "🍀",
        description: "微小卻確實的幸福，正悄悄藏在你今天的日常生活裡。",
        work: "雖然有些小忙碌，但最終都能順利且圓滿的解決。",
        study: "遇到瓶頸時不妨換個角度思考，一定會突然豁然開朗。",
        love: "一句簡單真誠的問候，就能瞬間拉近彼此的距離。",
        money: "適合精打細算的日子，能幸運買到物超所值的東西。",
        closing: "留意身邊微小的事物，那就是你今天幸運的來源。"
    },
    {
        type: "吉",
        emoji: "☀️",
        description: "陽光普照的好日子，保持正向的態度就能帶來好的結果。",
        work: "按部就班完成交辦任務，將會得到應有的肯定與讚賞。",
        study: "非常適合接觸新的知識與領域，大腦吸收力相當不錯。",
        love: "坦誠且溫柔的溝通，能夠輕鬆化解先前的任何誤會。",
        money: "穩紮穩打的理財觀念能為你守住原本擁有的財富。",
        closing: "充滿朝氣地迎接今天所有的事物吧！"
    },
    {
        type: "末吉",
        emoji: "🌱",
        description: "雖然進展看似緩慢，但好運正在土壤裡默默為你醞釀中。",
        work: "遇到挑戰不要慌張，保持冷靜就能將一切處理妥當。",
        study: "需要多花點時間熟悉基本功，切忌好高騖遠。",
        love: "給彼此多一點喘息空間，距離能產生更美好的聯繫。",
        money: "盡可能避免衝動消費，把重要的錢花在刀口上。",
        closing: "只要耐心等待，播下的種子總有發芽開花的一天。"
    },
    {
        type: "平",
        emoji: "⚖️",
        description: "無風無雨的平靜日子，要知道平凡本身即是最大的福氣。",
        work: "例行公事順利完成，沒有太多波折也沒有壞事發生。",
        study: "維持日常的學習節奏與習慣即可，不需感到焦慮。",
        love: "平淡無奇的相處，其實也是一種難得的安定與幸福。",
        money: "財運平平，建議這陣子先採取保守理財的策略。",
        closing: "享受這份現代人難得的寧靜時刻與平凡生活吧。"
    },
    {
        type: "凶",
        emoji: "🌧️",
        description: "偶爾的陣雨是為了洗淨陰霾，今天請稍微保持小心謹慎。",
        work: "容易出現溝通不良的狀況，重要事項務必請再三確認。",
        study: "讀書容易分心，建議找個安靜且少干擾的地方專心念書。",
        love: "特別注意說話語氣，避免無心之言傷害到在意的人。",
        money: "出門小心遺失個人物品，或可能發生意外的開銷支出。",
        closing: "雨過總會天晴，今天謹慎低調度過就好。"
    },
    {
        type: "大凶",
        emoji: "🌪️",
        description: "風浪較大的一天，但也意味著人生轉機即將在此時到來。",
        work: "突發狀況較多，請保持最大彈性來應對所有的問題。",
        study: "壓力可能較大，適時放鬆自己休息比硬撐更重要。",
        love: "極度容易產生爭執，強烈建議先冷靜下來再進行溝通。",
        money: "破財機率高，千萬避免在今天做出任何重大財務決策。",
        closing: "觸底反彈，最壞的時刻過去了，就是好運的開始！"
    },
    {
        type: "神秘星象",
        emoji: "🌌",
        description: "宇宙為你安排了意想不到的獨特劇本，今天充滿無限可能。",
        work: "大膽跳脫傳統框架思考，你會提出令人驚豔的絕佳點子。",
        study: "靈光一閃，突然頓悟了某個一直想不通的複雜問題。",
        love: "一段奇妙又特別的緣分，正從不遠處向你招手過來。",
        money: "直覺特別強烈，可以嘗試去接觸一些不一樣的理財方式。",
        closing: "勇敢相信你的直覺，大方擁抱未知的任何驚喜。"
    },
    {
        type: "逆轉好運",
        emoji: "🔄",
        description: "看似處於劣勢的局面，其實隱藏著大翻轉的絕佳契機。",
        work: "遇到困難與阻礙，反而能向所有人凸顯你的問題解決能力。",
        study: "從錯誤中快速學習，這次的失敗經驗會讓你突飛猛進。",
        love: "一個看似糟糕的小摩擦，反而讓你們更深層了解彼此。",
        money: "及時停損發現錯誤，反而為下一次的巨大獲利鋪了一條路。",
        closing: "轉個大念頭，你眼前的世界就會變得截然不同！"
    }
];

// 抓取 DOM 元素
const startSection = document.getElementById('start-section');
const loadingSection = document.getElementById('loading-section');
const resultSection = document.getElementById('result-section');
const drawBtn = document.getElementById('draw-btn');
const retryBtn = document.getElementById('retry-btn');

// 結果顯示的文字元素
const elements = {
    type: document.getElementById('result-type'),
    icon: document.getElementById('result-icon'),
    desc: document.getElementById('result-desc'),
    work: document.getElementById('result-work'),
    study: document.getElementById('result-study'),
    love: document.getElementById('result-love'),
    money: document.getElementById('result-money'),
    closing: document.getElementById('result-closing')
};

/**
 * 點擊按鈕後觸發的占卜邏輯
 */
function drawFortune() {
    // 隱藏首頁，顯示載入動畫區塊
    startSection.classList.remove('active');
    startSection.classList.add('hidden');
    resultSection.classList.remove('active');
    resultSection.classList.add('hidden');
    
    loadingSection.classList.remove('hidden');
    loadingSection.classList.add('active');

    // 模擬星盤占卜過程，設定 2 秒的延遲動畫時間
    setTimeout(() => {
        // 從資料庫隨機抽取一個占卜結果
        const randomIndex = Math.floor(Math.random() * fortunesData.length);
        const fortune = fortunesData[randomIndex];
        
        // 將抽取結果推播至畫面上
        displayResult(fortune);
        
        // 隱藏載入動畫，顯示占卜結果區塊
        loadingSection.classList.remove('active');
        loadingSection.classList.add('hidden');
        resultSection.classList.remove('hidden');
        resultSection.classList.add('active');
    }, 2000);
}

/**
 * 更新結果畫面 DOM 內容
 */
function displayResult(fortune) {
    elements.type.textContent = fortune.type;
    elements.icon.textContent = fortune.emoji;
    elements.desc.textContent = fortune.description;
    elements.work.textContent = fortune.work;
    elements.study.textContent = fortune.study;
    elements.love.textContent = fortune.love;
    elements.money.textContent = fortune.money;
    elements.closing.textContent = fortune.closing;
}

// 綁定「抽取運勢」點擊事件
drawBtn.addEventListener('click', drawFortune);

// 綁定「再占卜一次」點擊事件
retryBtn.addEventListener('click', () => {
    // 初始化畫面，直接切換回首頁狀態
    resultSection.classList.remove('active');
    resultSection.classList.add('hidden');
    startSection.classList.remove('hidden');
    startSection.classList.add('active');
});

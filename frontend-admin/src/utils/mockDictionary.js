/**
 * Mock 词典数据 - 英文到中文
 */
export const englishDictionary = {
  hello: {
    word: 'hello',
    phoneticUK: '/həˈləʊ/',
    phoneticUS: '/həˈloʊ/',
    translations: ['你好', '喂', '哈喽'],
    definitions: [
      { partOfSpeech: 'int.', meaning: '用作问候语，打招呼时说' },
      { partOfSpeech: 'n.', meaning: '问候，招呼' }
    ],
    examples: [
      { en: 'Hello, how are you?', zh: '你好，你好吗？' },
      { en: 'She gave me a cheerful hello.', zh: '她愉快地向我问好。' }
    ],
    synonyms: ['hi', 'hey', 'greetings'],
    antonyms: ['goodbye', 'farewell']
  },
  world: {
    word: 'world',
    phoneticUK: '/wɜːld/',
    phoneticUS: '/wɜːrld/',
    translations: ['世界', '地球', '领域', '界'],
    definitions: [
      { partOfSpeech: 'n.', meaning: '地球，世界' },
      { partOfSpeech: 'n.', meaning: '某一领域，...界' },
      { partOfSpeech: 'n.', meaning: '人类社会，世人' }
    ],
    examples: [
      { en: 'He traveled around the world.', zh: '他环游世界。' },
      { en: 'The business world is competitive.', zh: '商业界竞争激烈。' }
    ],
    synonyms: ['earth', 'globe', 'planet'],
    antonyms: []
  },
  love: {
    word: 'love',
    phoneticUK: '/lʌv/',
    phoneticUS: '/lʌv/',
    translations: ['爱', '热爱', '喜欢', '爱情'],
    definitions: [
      { partOfSpeech: 'n.', meaning: '爱，爱情，喜爱' },
      { partOfSpeech: 'v.', meaning: '爱，热爱，喜欢' },
      { partOfSpeech: 'n.', meaning: '心爱的人或物' }
    ],
    examples: [
      { en: 'I love my family.', zh: '我爱我的家人。' },
      { en: 'Love is patient and kind.', zh: '爱是耐心和善良的。' },
      { en: 'She has a love for music.', zh: '她热爱音乐。' }
    ],
    synonyms: ['affection', 'adore', 'cherish', 'like'],
    antonyms: ['hate', 'dislike', 'loathe']
  },
  happy: {
    word: 'happy',
    phoneticUK: '/ˈhæpi/',
    phoneticUS: '/ˈhæpi/',
    translations: ['快乐的', '幸福的', '高兴的', '满意的'],
    definitions: [
      { partOfSpeech: 'adj.', meaning: '快乐的，高兴的' },
      { partOfSpeech: 'adj.', meaning: '幸福的，满足的' },
      { partOfSpeech: 'adj.', meaning: '乐意的，愿意的' }
    ],
    examples: [
      { en: 'She looks very happy today.', zh: '她今天看起来很开心。' },
      { en: 'I am happy to help you.', zh: '我很乐意帮助你。' }
    ],
    synonyms: ['joyful', 'cheerful', 'delighted', 'pleased'],
    antonyms: ['sad', 'unhappy', 'miserable', 'depressed']
  },
  book: {
    word: 'book',
    phoneticUK: '/bʊk/',
    phoneticUS: '/bʊk/',
    translations: ['书', '书籍', '预订', '登记'],
    definitions: [
      { partOfSpeech: 'n.', meaning: '书，书籍，著作' },
      { partOfSpeech: 'v.', meaning: '预订，预约' },
      { partOfSpeech: 'v.', meaning: '登记，记录' }
    ],
    examples: [
      { en: 'I am reading a book.', zh: '我正在读一本书。' },
      { en: 'I need to book a hotel room.', zh: '我需要预订一个酒店房间。' },
      { en: 'This book is very interesting.', zh: '这本书非常有趣。' }
    ],
    synonyms: ['volume', 'publication', 'reserve', 'novel'],
    antonyms: ['cancel']
  },
  computer: {
    word: 'computer',
    phoneticUK: '/kəmˈpjuːtə/',
    phoneticUS: '/kəmˈpjuːtər/',
    translations: ['计算机', '电脑'],
    definitions: [
      { partOfSpeech: 'n.', meaning: '计算机，电脑' },
      { partOfSpeech: 'n.', meaning: '电子计算器' }
    ],
    examples: [
      { en: 'I work on my computer every day.', zh: '我每天都在电脑上工作。' },
      { en: 'The computer crashed suddenly.', zh: '电脑突然崩溃了。' }
    ],
    synonyms: ['PC', 'laptop', 'machine', 'device'],
    antonyms: []
  },
  time: {
    word: 'time',
    phoneticUK: '/taɪm/',
    phoneticUS: '/taɪm/',
    translations: ['时间', '时候', '次', '倍'],
    definitions: [
      { partOfSpeech: 'n.', meaning: '时间，时候' },
      { partOfSpeech: 'n.', meaning: '次，回' },
      { partOfSpeech: 'v.', meaning: '计时，测定时间' }
    ],
    examples: [
      { en: 'Time flies when you are having fun.', zh: '快乐时光飞逝。' },
      { en: 'What time is it?', zh: '现在几点了？' },
      { en: 'I have no time to waste.', zh: '我没有时间可以浪费。' }
    ],
    synonyms: ['period', 'moment', 'duration', 'occasion'],
    antonyms: []
  },
  work: {
    word: 'work',
    phoneticUK: '/wɜːk/',
    phoneticUS: '/wɜːrk/',
    translations: ['工作', '劳动', '作品', '运转'],
    definitions: [
      { partOfSpeech: 'n.', meaning: '工作，劳动' },
      { partOfSpeech: 'n.', meaning: '作品，著作' },
      { partOfSpeech: 'v.', meaning: '工作，运转' }
    ],
    examples: [
      { en: 'I have a lot of work to do.', zh: '我有很多工作要做。' },
      { en: 'She works at a hospital.', zh: '她在医院工作。' },
      { en: 'This machine works well.', zh: '这台机器运转良好。' }
    ],
    synonyms: ['job', 'labor', 'employment', 'task'],
    antonyms: ['rest', 'leisure', 'play', 'vacation']
  },
  study: {
    word: 'study',
    phoneticUK: '/ˈstʌdi/',
    phoneticUS: '/ˈstʌdi/',
    translations: ['学习', '研究', '书房', '课题'],
    definitions: [
      { partOfSpeech: 'v.', meaning: '学习，攻读' },
      { partOfSpeech: 'v.', meaning: '研究，调查' },
      { partOfSpeech: 'n.', meaning: '书房，研究室' }
    ],
    examples: [
      { en: 'I study English every day.', zh: '我每天学习英语。' },
      { en: 'The study shows interesting results.', zh: '这项研究显示了有趣的结果。' }
    ],
    synonyms: ['learn', 'research', 'examine', 'investigate'],
    antonyms: []
  },
  beautiful: {
    word: 'beautiful',
    phoneticUK: '/ˈbjuːtɪfl/',
    phoneticUS: '/ˈbjuːtɪfl/',
    translations: ['美丽的', '漂亮的', '美好的', '出色的'],
    definitions: [
      { partOfSpeech: 'adj.', meaning: '美丽的，漂亮的' },
      { partOfSpeech: 'adj.', meaning: '美好的，令人愉快的' },
      { partOfSpeech: 'adj.', meaning: '出色的，极好的' }
    ],
    examples: [
      { en: 'What a beautiful day!', zh: '多么美好的一天！' },
      { en: 'She has a beautiful voice.', zh: '她有一副美妙的嗓音。' }
    ],
    synonyms: ['pretty', 'lovely', 'gorgeous', 'stunning'],
    antonyms: ['ugly', 'unattractive', 'plain']
  },
  friend: {
    word: 'friend',
    phoneticUK: '/frend/',
    phoneticUS: '/frend/',
    translations: ['朋友', '友人', '支持者'],
    definitions: [
      { partOfSpeech: 'n.', meaning: '朋友，友人' },
      { partOfSpeech: 'n.', meaning: '支持者，赞助者' }
    ],
    examples: [
      { en: 'He is my best friend.', zh: '他是我最好的朋友。' },
      { en: 'A friend in need is a friend indeed.', zh: '患难见真情。' }
    ],
    synonyms: ['companion', 'buddy', 'pal', 'mate'],
    antonyms: ['enemy', 'foe', 'rival']
  },
  water: {
    word: 'water',
    phoneticUK: '/ˈwɔːtə/',
    phoneticUS: '/ˈwɔːtər/',
    translations: ['水', '浇水', '水域'],
    definitions: [
      { partOfSpeech: 'n.', meaning: '水，雨水' },
      { partOfSpeech: 'v.', meaning: '浇水，灌溉' },
      { partOfSpeech: 'n.', meaning: '水域，海域' }
    ],
    examples: [
      { en: 'I drink eight glasses of water a day.', zh: '我每天喝八杯水。' },
      { en: 'Please water the flowers.', zh: '请给花浇水。' }
    ],
    synonyms: ['H2O', 'liquid', 'aqua'],
    antonyms: []
  },
  food: {
    word: 'food',
    phoneticUK: '/fuːd/',
    phoneticUS: '/fuːd/',
    translations: ['食物', '食品', '粮食'],
    definitions: [
      { partOfSpeech: 'n.', meaning: '食物，食品' },
      { partOfSpeech: 'n.', meaning: '精神食粮' }
    ],
    examples: [
      { en: 'Chinese food is delicious.', zh: '中国菜很美味。' },
      { en: 'We need food to survive.', zh: '我们需要食物来生存。' }
    ],
    synonyms: ['nourishment', 'sustenance', 'cuisine', 'meal'],
    antonyms: []
  },
  music: {
    word: 'music',
    phoneticUK: '/ˈmjuːzɪk/',
    phoneticUS: '/ˈmjuːzɪk/',
    translations: ['音乐', '乐曲', '乐谱'],
    definitions: [
      { partOfSpeech: 'n.', meaning: '音乐，乐曲' },
      { partOfSpeech: 'n.', meaning: '乐谱' }
    ],
    examples: [
      { en: 'I love listening to music.', zh: '我喜欢听音乐。' },
      { en: 'Music is the universal language.', zh: '音乐是世界通用的语言。' }
    ],
    synonyms: ['melody', 'tune', 'harmony', 'song'],
    antonyms: ['noise', 'silence']
  },
  apple: {
    word: 'apple',
    phoneticUK: '/ˈæpl/',
    phoneticUS: '/ˈæpl/',
    translations: ['苹果'],
    definitions: [
      { partOfSpeech: 'n.', meaning: '苹果' },
      { partOfSpeech: 'n.', meaning: '苹果树' }
    ],
    examples: [
      { en: 'An apple a day keeps the doctor away.', zh: '一天一苹果，医生远离我。' },
      { en: 'She is eating a red apple.', zh: '她正在吃一个红苹果。' }
    ],
    synonyms: [],
    antonyms: []
  },
  good: {
    word: 'good',
    phoneticUK: '/ɡʊd/',
    phoneticUS: '/ɡʊd/',
    translations: ['好的', '优秀的', '善良的', '有益的'],
    definitions: [
      { partOfSpeech: 'adj.', meaning: '好的，优秀的' },
      { partOfSpeech: 'adj.', meaning: '善良的，友好的' },
      { partOfSpeech: 'n.', meaning: '好处，利益' }
    ],
    examples: [
      { en: 'This is a good idea.', zh: '这是个好主意。' },
      { en: 'She is a good person.', zh: '她是个好人。' },
      { en: 'Exercise is good for health.', zh: '运动有益健康。' }
    ],
    synonyms: ['great', 'excellent', 'fine', 'nice'],
    antonyms: ['bad', 'poor', 'terrible', 'awful']
  },
  bad: {
    word: 'bad',
    phoneticUK: '/bæd/',
    phoneticUS: '/bæd/',
    translations: ['坏的', '糟糕的', '严重的', '有害的'],
    definitions: [
      { partOfSpeech: 'adj.', meaning: '坏的，糟糕的' },
      { partOfSpeech: 'adj.', meaning: '严重的，剧烈的' },
      { partOfSpeech: 'adj.', meaning: '有害的，不利的' }
    ],
    examples: [
      { en: 'This is bad news.', zh: '这是个坏消息。' },
      { en: 'Smoking is bad for your health.', zh: '吸烟有害健康。' }
    ],
    synonyms: ['poor', 'terrible', 'awful', 'horrible'],
    antonyms: ['good', 'great', 'excellent', 'fine']
  },
  big: {
    word: 'big',
    phoneticUK: '/bɪɡ/',
    phoneticUS: '/bɪɡ/',
    translations: ['大的', '重大的', '年长的'],
    definitions: [
      { partOfSpeech: 'adj.', meaning: '大的，巨大的' },
      { partOfSpeech: 'adj.', meaning: '重大的，重要的' }
    ],
    examples: [
      { en: 'This is a big house.', zh: '这是一栋大房子。' },
      { en: 'It is a big decision.', zh: '这是一个重大决定。' }
    ],
    synonyms: ['large', 'huge', 'enormous', 'giant'],
    antonyms: ['small', 'little', 'tiny', 'mini']
  },
  small: {
    word: 'small',
    phoneticUK: '/smɔːl/',
    phoneticUS: '/smɔːl/',
    translations: ['小的', '少量的', '微小的'],
    definitions: [
      { partOfSpeech: 'adj.', meaning: '小的，微小的' },
      { partOfSpeech: 'adj.', meaning: '少量的，不多的' }
    ],
    examples: [
      { en: 'I live in a small apartment.', zh: '我住在一个小公寓里。' },
      { en: 'It is a small world.', zh: '世界真小。' }
    ],
    synonyms: ['little', 'tiny', 'mini', 'compact'],
    antonyms: ['big', 'large', 'huge', 'enormous']
  },
  new: {
    word: 'new',
    phoneticUK: '/njuː/',
    phoneticUS: '/nuː/',
    translations: ['新的', '新鲜的', '新近的'],
    definitions: [
      { partOfSpeech: 'adj.', meaning: '新的，崭新的' },
      { partOfSpeech: 'adj.', meaning: '新鲜的，新近的' }
    ],
    examples: [
      { en: 'I bought a new car.', zh: '我买了一辆新车。' },
      { en: 'Happy New Year!', zh: '新年快乐！' }
    ],
    synonyms: ['fresh', 'recent', 'modern', 'latest'],
    antonyms: ['old', 'ancient', 'outdated', 'used']
  },
  old: {
    word: 'old',
    phoneticUK: '/əʊld/',
    phoneticUS: '/oʊld/',
    translations: ['老的', '旧的', '古老的', '年迈的'],
    definitions: [
      { partOfSpeech: 'adj.', meaning: '老的，年迈的' },
      { partOfSpeech: 'adj.', meaning: '旧的，古老的' }
    ],
    examples: [
      { en: 'My grandfather is very old.', zh: '我的祖父年纪很大了。' },
      { en: 'This is an old building.', zh: '这是一栋老建筑。' }
    ],
    synonyms: ['aged', 'ancient', 'elderly', 'vintage'],
    antonyms: ['new', 'young', 'modern', 'fresh']
  },
  day: {
    word: 'day',
    phoneticUK: '/deɪ/',
    phoneticUS: '/deɪ/',
    translations: ['天', '日子', '白天', '时代'],
    definitions: [
      { partOfSpeech: 'n.', meaning: '一天，一日' },
      { partOfSpeech: 'n.', meaning: '白天，日间' },
      { partOfSpeech: 'n.', meaning: '时代，时期' }
    ],
    examples: [
      { en: 'Have a nice day!', zh: '祝你有美好的一天！' },
      { en: 'I work during the day.', zh: '我白天工作。' }
    ],
    synonyms: ['date', 'daytime', 'period'],
    antonyms: ['night']
  },
  night: {
    word: 'night',
    phoneticUK: '/naɪt/',
    phoneticUS: '/naɪt/',
    translations: ['夜晚', '晚上', '黑夜'],
    definitions: [
      { partOfSpeech: 'n.', meaning: '夜晚，晚上' },
      { partOfSpeech: 'n.', meaning: '黑暗，黑夜' }
    ],
    examples: [
      { en: 'Good night!', zh: '晚安！' },
      { en: 'I study at night.', zh: '我晚上学习。' }
    ],
    synonyms: ['evening', 'nighttime', 'darkness'],
    antonyms: ['day', 'daytime', 'morning']
  },
  home: {
    word: 'home',
    phoneticUK: '/həʊm/',
    phoneticUS: '/hoʊm/',
    translations: ['家', '家庭', '故乡', '本国'],
    definitions: [
      { partOfSpeech: 'n.', meaning: '家，住所' },
      { partOfSpeech: 'n.', meaning: '故乡，家乡' },
      { partOfSpeech: 'adv.', meaning: '在家，回家' }
    ],
    examples: [
      { en: 'There is no place like home.', zh: '没有地方比得上家。' },
      { en: 'I am going home.', zh: '我要回家了。' }
    ],
    synonyms: ['house', 'residence', 'dwelling', 'homeland'],
    antonyms: []
  },
  school: {
    word: 'school',
    phoneticUK: '/skuːl/',
    phoneticUS: '/skuːl/',
    translations: ['学校', '上学', '学派'],
    definitions: [
      { partOfSpeech: 'n.', meaning: '学校' },
      { partOfSpeech: 'n.', meaning: '学派，流派' },
      { partOfSpeech: 'v.', meaning: '教育，训练' }
    ],
    examples: [
      { en: 'I go to school by bus.', zh: '我乘公交车去上学。' },
      { en: 'Which school do you attend?', zh: '你在哪所学校上学？' }
    ],
    synonyms: ['academy', 'college', 'institution', 'university'],
    antonyms: []
  },
  life: {
    word: 'life',
    phoneticUK: '/laɪf/',
    phoneticUS: '/laɪf/',
    translations: ['生活', '生命', '人生', '寿命'],
    definitions: [
      { partOfSpeech: 'n.', meaning: '生命，生存' },
      { partOfSpeech: 'n.', meaning: '生活，人生' },
      { partOfSpeech: 'n.', meaning: '活力，生气' }
    ],
    examples: [
      { en: 'Life is beautiful.', zh: '生活是美好的。' },
      { en: 'He saved my life.', zh: '他救了我的命。' }
    ],
    synonyms: ['existence', 'living', 'being', 'lifetime'],
    antonyms: ['death']
  },
  people: {
    word: 'people',
    phoneticUK: '/ˈpiːpl/',
    phoneticUS: '/ˈpiːpl/',
    translations: ['人们', '人民', '民族'],
    definitions: [
      { partOfSpeech: 'n.', meaning: '人，人们' },
      { partOfSpeech: 'n.', meaning: '人民，国民' },
      { partOfSpeech: 'n.', meaning: '民族，种族' }
    ],
    examples: [
      { en: 'Many people like music.', zh: '很多人喜欢音乐。' },
      { en: 'The Chinese people are hardworking.', zh: '中国人民勤劳。' }
    ],
    synonyms: ['persons', 'individuals', 'humans', 'citizens'],
    antonyms: []
  },
}

/**
 * Mock 词典数据 - 中文到英文
 */
export const chineseDictionary = {
  '你好': {
    word: '你好',
    pinyin: 'nǐ hǎo',
    translations: ['hello', 'hi', 'hey'],
    definitions: [
      { partOfSpeech: '感叹词', meaning: '问候语，用于打招呼' }
    ],
    examples: [
      { zh: '你好，很高兴认识你。', en: 'Hello, nice to meet you.' }
    ],
    synonyms: ['您好', '嗨'],
    antonyms: ['再见']
  },
  '世界': {
    word: '世界',
    pinyin: 'shì jiè',
    translations: ['world', 'earth', 'globe'],
    definitions: [
      { partOfSpeech: '名词', meaning: '地球上所有的地方和人' },
      { partOfSpeech: '名词', meaning: '某一领域或范围' }
    ],
    examples: [
      { zh: '世界是美丽的。', en: 'The world is beautiful.' }
    ],
    synonyms: ['地球', '天下', '全球'],
    antonyms: []
  },
  '爱': {
    word: '爱',
    pinyin: 'ài',
    translations: ['love', 'affection', 'like'],
    definitions: [
      { partOfSpeech: '动词', meaning: '对人或事物有深厚的感情' },
      { partOfSpeech: '名词', meaning: '深厚的感情' }
    ],
    examples: [
      { zh: '我爱你。', en: 'I love you.' },
      { zh: '爱是无私的。', en: 'Love is selfless.' }
    ],
    synonyms: ['喜欢', '热爱', '疼爱'],
    antonyms: ['恨', '厌恶']
  },
  '快乐': {
    word: '快乐',
    pinyin: 'kuài lè',
    translations: ['happy', 'joyful', 'cheerful'],
    definitions: [
      { partOfSpeech: '形容词', meaning: '感到高兴和满足' }
    ],
    examples: [
      { zh: '祝你生日快乐！', en: 'Happy birthday to you!' }
    ],
    synonyms: ['高兴', '开心', '愉快'],
    antonyms: ['悲伤', '难过', '忧愁']
  },
  '书': {
    word: '书',
    pinyin: 'shū',
    translations: ['book', 'letter', 'document'],
    definitions: [
      { partOfSpeech: '名词', meaning: '装订成册的著作' },
      { partOfSpeech: '名词', meaning: '书信，文件' }
    ],
    examples: [
      { zh: '我喜欢读书。', en: 'I like reading books.' }
    ],
    synonyms: ['书籍', '著作', '典籍'],
    antonyms: []
  },
  '电脑': {
    word: '电脑',
    pinyin: 'diàn nǎo',
    translations: ['computer', 'PC'],
    definitions: [
      { partOfSpeech: '名词', meaning: '电子计算机的通称' }
    ],
    examples: [
      { zh: '我用电脑工作。', en: 'I work on a computer.' }
    ],
    synonyms: ['计算机', '电子计算机'],
    antonyms: []
  },
  '时间': {
    word: '时间',
    pinyin: 'shí jiān',
    translations: ['time', 'period', 'moment'],
    definitions: [
      { partOfSpeech: '名词', meaning: '物质存在的一种客观形式' },
      { partOfSpeech: '名词', meaning: '某一时刻或时段' }
    ],
    examples: [
      { zh: '时间就是金钱。', en: 'Time is money.' }
    ],
    synonyms: ['时候', '时刻', '光阴'],
    antonyms: []
  },
  '工作': {
    word: '工作',
    pinyin: 'gōng zuò',
    translations: ['work', 'job', 'task'],
    definitions: [
      { partOfSpeech: '名词', meaning: '职业，劳动' },
      { partOfSpeech: '动词', meaning: '从事劳动或职业活动' }
    ],
    examples: [
      { zh: '我热爱我的工作。', en: 'I love my work.' }
    ],
    synonyms: ['劳动', '职业', '事业'],
    antonyms: ['休息', '娱乐']
  },
  '学习': {
    word: '学习',
    pinyin: 'xué xí',
    translations: ['study', 'learn'],
    definitions: [
      { partOfSpeech: '动词', meaning: '获取知识或技能' }
    ],
    examples: [
      { zh: '我每天学习英语。', en: 'I study English every day.' }
    ],
    synonyms: ['学', '研习', '攻读'],
    antonyms: []
  },
  '美丽': {
    word: '美丽',
    pinyin: 'měi lì',
    translations: ['beautiful', 'pretty', 'lovely'],
    definitions: [
      { partOfSpeech: '形容词', meaning: '好看，漂亮' }
    ],
    examples: [
      { zh: '她很美丽。', en: 'She is beautiful.' }
    ],
    synonyms: ['漂亮', '好看', '秀丽'],
    antonyms: ['丑陋', '难看']
  },
  '朋友': {
    word: '朋友',
    pinyin: 'péng yǒu',
    translations: ['friend', 'companion', 'buddy'],
    definitions: [
      { partOfSpeech: '名词', meaning: '彼此有交情的人' }
    ],
    examples: [
      { zh: '他是我最好的朋友。', en: 'He is my best friend.' }
    ],
    synonyms: ['友人', '伙伴', '知己'],
    antonyms: ['敌人', '仇人']
  },
  '水': {
    word: '水',
    pinyin: 'shuǐ',
    translations: ['water'],
    definitions: [
      { partOfSpeech: '名词', meaning: '无色无味的液体' }
    ],
    examples: [
      { zh: '请给我一杯水。', en: 'Please give me a glass of water.' }
    ],
    synonyms: [],
    antonyms: ['火']
  },
  '食物': {
    word: '食物',
    pinyin: 'shí wù',
    translations: ['food', 'meal'],
    definitions: [
      { partOfSpeech: '名词', meaning: '可以吃的东西' }
    ],
    examples: [
      { zh: '这些食物很美味。', en: 'This food is delicious.' }
    ],
    synonyms: ['食品', '吃的', '饭菜'],
    antonyms: []
  },
  '音乐': {
    word: '音乐',
    pinyin: 'yīn yuè',
    translations: ['music', 'melody'],
    definitions: [
      { partOfSpeech: '名词', meaning: '用有组织的声音表达思想感情的艺术' }
    ],
    examples: [
      { zh: '我喜欢听音乐。', en: 'I like listening to music.' }
    ],
    synonyms: ['乐曲', '歌曲'],
    antonyms: ['噪音']
  },
  '苹果': {
    word: '苹果',
    pinyin: 'píng guǒ',
    translations: ['apple'],
    definitions: [
      { partOfSpeech: '名词', meaning: '一种常见的水果' }
    ],
    examples: [
      { zh: '我喜欢吃苹果。', en: 'I like eating apples.' }
    ],
    synonyms: [],
    antonyms: []
  },
  '好': {
    word: '好',
    pinyin: 'hǎo',
    translations: ['good', 'well', 'fine', 'nice'],
    definitions: [
      { partOfSpeech: '形容词', meaning: '优良的，令人满意的' },
      { partOfSpeech: '副词', meaning: '很，非常' }
    ],
    examples: [
      { zh: '今天天气很好。', en: 'The weather is good today.' }
    ],
    synonyms: ['优秀', '不错', '棒'],
    antonyms: ['坏', '差', '糟糕']
  },
  '大': {
    word: '大',
    pinyin: 'dà',
    translations: ['big', 'large', 'great'],
    definitions: [
      { partOfSpeech: '形容词', meaning: '体积、面积、数量等超过一般' }
    ],
    examples: [
      { zh: '这是一个大城市。', en: 'This is a big city.' }
    ],
    synonyms: ['巨大', '庞大', '广大'],
    antonyms: ['小', '微小', '渺小']
  },
  '小': {
    word: '小',
    pinyin: 'xiǎo',
    translations: ['small', 'little', 'tiny'],
    definitions: [
      { partOfSpeech: '形容词', meaning: '体积、面积、数量等不大' }
    ],
    examples: [
      { zh: '我有一只小猫。', en: 'I have a small cat.' }
    ],
    synonyms: ['微小', '细小', '渺小'],
    antonyms: ['大', '巨大', '庞大']
  },
  '家': {
    word: '家',
    pinyin: 'jiā',
    translations: ['home', 'family', 'house'],
    definitions: [
      { partOfSpeech: '名词', meaning: '家庭，住所' },
      { partOfSpeech: '名词', meaning: '家族' }
    ],
    examples: [
      { zh: '我想回家。', en: 'I want to go home.' }
    ],
    synonyms: ['家庭', '住宅', '家园'],
    antonyms: []
  },
  '生活': {
    word: '生活',
    pinyin: 'shēng huó',
    translations: ['life', 'living', 'livelihood'],
    definitions: [
      { partOfSpeech: '名词', meaning: '人的各种活动' },
      { partOfSpeech: '动词', meaning: '生存，过日子' }
    ],
    examples: [
      { zh: '生活是美好的。', en: 'Life is beautiful.' }
    ],
    synonyms: ['生存', '日子', '人生'],
    antonyms: ['死亡']
  },
}

/**
 * 搜索单词
 */
export const searchWord = (query) => {
  const trimmedQuery = query.trim().toLowerCase()
  
  // 检测是否为中文
  const isChinese = /[\u4e00-\u9fa5]/.test(trimmedQuery)
  
  if (isChinese) {
    // 中文查询
    const result = chineseDictionary[trimmedQuery]
    if (result) {
      return { success: true, data: result, type: 'chinese' }
    }
  } else {
    // 英文查询
    const result = englishDictionary[trimmedQuery]
    if (result) {
      return { success: true, data: result, type: 'english' }
    }
  }
  
  return { success: false, message: '未找到该单词，请检查拼写或尝试其他词汇' }
}

/**
 * 获取搜索建议
 */
export const getSuggestions = (query) => {
  const trimmedQuery = query.trim().toLowerCase()
  const suggestions = []
  
  const isChinese = /[\u4e00-\u9fa5]/.test(trimmedQuery)
  
  if (isChinese) {
    Object.keys(chineseDictionary).forEach(key => {
      if (key.includes(trimmedQuery)) {
        const item = chineseDictionary[key]
        suggestions.push({
          word: key,
          preview: item.translations.slice(0, 2).join(', ')
        })
      }
    })
  } else {
    Object.keys(englishDictionary).forEach(key => {
      if (key.startsWith(trimmedQuery)) {
        const item = englishDictionary[key]
        suggestions.push({
          word: key,
          preview: item.translations.slice(0, 2).join(', ')
        })
      }
    })
  }
  
  return suggestions.slice(0, 8)
}

/**
 * 获取所有可用单词列表
 */
export const getAllWords = () => {
  return {
    english: Object.keys(englishDictionary),
    chinese: Object.keys(chineseDictionary)
  }
}

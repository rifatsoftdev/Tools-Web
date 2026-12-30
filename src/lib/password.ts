const UPPER = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWER = 'abcdefghijklmnopqrstuvwxyz';
const NUMBERS = '0123456789';
const SYMBOLS = '!@#$%^&*()_+-=[]{}|;:,.<>?';
const AMBIGUOUS = 'Il1O0';
const SIMILAR = 'Il1O0';

export function randomBytes(length: number): Uint8Array {
  const bytes = new Uint8Array(length);
  crypto.getRandomValues(bytes);
  return bytes;
}

export function randomInt(max: number): number {
  const bytes = randomBytes(4);
  const value = (bytes[0] | (bytes[1] << 8) | (bytes[2] << 16) | (bytes[3] << 24)) >>> 0;
  return value % max;
}

export function randomIntRange(min: number, max: number): number {
  return min + randomInt(max - min + 1);
}

export function randomChoice<T>(arr: T[]): T {
  return arr[randomInt(arr.length)];
}

export function shuffle<T>(arr: T[]): T[] {
  const result = [...arr];
  for (let i = result.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function generatePassword(options: {
  length: number;
  uppercase: boolean;
  lowercase: boolean;
  numbers: boolean;
  symbols: boolean;
  excludeSimilar: boolean;
  excludeAmbiguous: boolean;
  noDuplicate: boolean;
  avoidSequential: boolean;
  customCharset?: string;
  excludeChars?: string;
  minNumbers?: number;
  minSymbols?: number;
  minUppercase?: number;
  minLowercase?: number;
}): string {
  let charset = '';

  if (options.customCharset) {
    charset = options.customCharset;
  } else {
    if (options.uppercase) charset += UPPER;
    if (options.lowercase) charset += LOWER;
    if (options.numbers) charset += NUMBERS;
    if (options.symbols) charset += SYMBOLS;
  }

  if (charset.length === 0) {
    return '';
  }

  if (options.excludeSimilar) {
    for (const ch of SIMILAR) {
      charset = charset.split(ch).join('');
    }
  }

  if (options.excludeAmbiguous) {
    for (const ch of AMBIGUOUS) {
      charset = charset.split(ch).join('');
    }
  }

  if (options.excludeChars) {
    for (const ch of options.excludeChars) {
      charset = charset.split(ch).join('');
    }
  }

  if (charset.length === 0) {
    return '';
  }

  let password = '';
  const maxAttempts = 1000;
  let attempts = 0;

  do {
    password = '';
    const charsetArr = charset.split('');
    const usedIndices = new Set<number>();

    const requiredChars: string[] = [];

    if (options.minUppercase && options.uppercase && !options.customCharset) {
      const upperChars = UPPER.split('').filter((ch) => charset.includes(ch));
      for (let i = 0; i < options.minUppercase && upperChars.length > 0; i++) {
        requiredChars.push(randomChoice(upperChars));
      }
    }

    if (options.minLowercase && options.lowercase && !options.customCharset) {
      const lowerChars = LOWER.split('').filter((ch) => charset.includes(ch));
      for (let i = 0; i < options.minLowercase && lowerChars.length > 0; i++) {
        requiredChars.push(randomChoice(lowerChars));
      }
    }

    if (options.minNumbers && options.numbers && !options.customCharset) {
      const numChars = NUMBERS.split('').filter((ch) => charset.includes(ch));
      for (let i = 0; i < options.minNumbers && numChars.length > 0; i++) {
        requiredChars.push(randomChoice(numChars));
      }
    }

    if (options.minSymbols && options.symbols && !options.customCharset) {
      const symChars = SYMBOLS.split('').filter((ch) => charset.includes(ch));
      for (let i = 0; i < options.minSymbols && symChars.length > 0; i++) {
        requiredChars.push(randomChoice(symChars));
      }
    }

    requiredChars.sort(() => randomInt(3) - 1);

    password = requiredChars.join('');

    const remaining = options.length - password.length;
    if (remaining > 0) {
      const rest: string[] = [];
      const maxRestAttempts = maxAttempts - attempts;
      for (let i = 0; i < remaining; i++) {
        let idx: number;
        let tries = 0;
        do {
          idx = randomInt(charset.length);
          tries++;
        } while (
          options.noDuplicate &&
          usedIndices.has(idx) &&
          tries < maxRestAttempts
        );
        usedIndices.add(idx);
        rest.push(charset[idx]);
      }
      password += rest.join('');
    }

    attempts++;
  } while (
    options.avoidSequential &&
    hasSequential(password) &&
    attempts < maxAttempts
  );

  if (options.avoidSequential && hasSequential(password)) {
    const chars = password.split('');
    const shuffled = shuffle(chars);
    password = shuffled.slice(0, options.length).join('');
  }

  return password.slice(0, options.length);
}

function hasSequential(str: string): boolean {
  for (let i = 0; i < str.length - 2; i++) {
    const a = str.charCodeAt(i);
    const b = str.charCodeAt(i + 1);
    const c = str.charCodeAt(i + 2);
    if (b === a + 1 && c === b + 1) return true;
    if (b === a - 1 && c === b - 1) return true;
  }
  return false;
}

export function generatePassphrase(options: {
  words: number;
  separator: string;
  capitalize: boolean;
  includeNumber: boolean;
  includeSymbol: boolean;
}): string {
  const wordList = [
    'able', 'acid', 'aged', 'also', 'area', 'army', 'away', 'baby', 'back', 'ball',
    'band', 'bank', 'base', 'bath', 'bear', 'beat', 'been', 'beer', 'bell', 'belt',
    'best', 'bill', 'bird', 'blow', 'blue', 'boat', 'body', 'bomb', 'bond', 'bone',
    'book', 'boom', 'born', 'boss', 'both', 'bowl', 'bulk', 'burn', 'bush', 'busy',
    'call', 'calm', 'came', 'camp', 'card', 'care', 'case', 'cash', 'cast', 'cell',
    'chat', 'chip', 'city', 'club', 'coal', 'coat', 'code', 'cold', 'come', 'cook',
    'cool', 'cope', 'copy', 'core', 'cost', 'crew', 'crop', 'dark', 'data', 'date',
    'dawn', 'dead', 'deal', 'dear', 'debt', 'deep', 'deny', 'desk', 'dial', 'diet',
    'dirt', 'disc', 'dish', 'disk', 'does', 'done', 'door', 'dose', 'down', 'draw',
    'drop', 'drug', 'dual', 'duke', 'dust', 'duty', 'each', 'earn', 'ease', 'east',
    'edge', 'edit', 'else', 'even', 'ever', 'evil', 'exit', 'face', 'fact', 'fail',
    'fair', 'fall', 'fame', 'farm', 'fast', 'fate', 'fear', 'feed', 'feel', 'feet',
    'fell', 'felt', 'file', 'fill', 'film', 'find', 'fine', 'fire', 'firm', 'fish',
    'flat', 'flow', 'food', 'foot', 'ford', 'form', 'fort', 'four', 'free', 'from',
    'fuel', 'full', 'fund', 'gain', 'game', 'gate', 'gear', 'gene', 'gift', 'girl',
    'give', 'glad', 'goal', 'goes', 'gold', 'golf', 'gone', 'good', 'gray', 'grew',
    'grey', 'grow', 'gulf', 'hair', 'half', 'hall', 'hand', 'hang', 'hard', 'harm',
    'hate', 'have', 'head', 'hear', 'heat', 'held', 'hell', 'help', 'here', 'hero',
    'high', 'hill', 'hint', 'hire', 'hold', 'hole', 'holy', 'home', 'hope', 'host',
    'hour', 'huge', 'hung', 'hunt', 'hurt', 'idea', 'inch', 'into', 'iron', 'item',
    'jack', 'jazz', 'jobs', 'join', 'jump', 'jury', 'just', 'keen', 'keep', 'kept',
    'kick', 'kill', 'kind', 'king', 'knee', 'knew', 'knife', 'knock', 'know', 'lack',
    'lady', 'laid', 'lake', 'land', 'lane', 'last', 'late', 'lead', 'left', 'less',
    'life', 'lift', 'like', 'line', 'link', 'list', 'live', 'load', 'loan', 'lock',
    'logo', 'long', 'look', 'lord', 'lose', 'loss', 'lost', 'love', 'luck', 'made',
    'mail', 'main', 'make', 'male', 'mall', 'many', 'mark', 'mass', 'match', 'meal',
    'mean', 'meat', 'meet', 'menu', 'mile', 'milk', 'mill', 'mind', 'mine', 'miss',
    'mode', 'mood', 'moon', 'more', 'most', 'move', 'much', 'must', 'name', 'navy',
    'near', 'neck', 'need', 'news', 'next', 'nice', 'nick', 'night', 'node', 'none',
    'nose', 'note', 'okay', 'once', 'only', 'onto', 'open', 'over', 'pace', 'pack',
    'page', 'paid', 'pain', 'pair', 'palm', 'park', 'part', 'pass', 'past', 'path',
    'peak', 'pick', 'pile', 'pink', 'pipe', 'plan', 'play', 'plot', 'plug', 'plus',
    'poem', 'poet', 'poll', 'pool', 'poor', 'port', 'post', 'pour', 'pray', 'pull',
    'pure', 'push', 'quit', 'race', 'rail', 'rain', 'rank', 'rare', 'rate', 'read',
    'real', 'rear', 'rely', 'rent', 'rest', 'rice', 'rich', 'ride', 'ring', 'rise',
    'risk', 'road', 'rock', 'role', 'roll', 'roof', 'room', 'root', 'rope', 'rose',
    'rule', 'rush', 'ruth', 'safe', 'said', 'sake', 'sale', 'salt', 'same', 'sand',
    'save', 'seat', 'seed', 'seek', 'seem', 'seen', 'self', 'sell', 'send', 'sent',
    'ship', 'shop', 'shot', 'show', 'shut', 'sick', 'side', 'sign', 'silk', 'sing',
    'sink', 'site', 'size', 'skin', 'slip', 'slow', 'snap', 'snow', 'soft', 'soil',
    'sold', 'sole', 'some', 'song', 'soon', 'sort', 'soul', 'sound', 'soup', 'spin',
    'spot', 'star', 'stay', 'step', 'stop', 'such', 'suit', 'sure', 'take', 'tale',
    'talk', 'tall', 'tank', 'tape', 'task', 'team', 'tell', 'tend', 'term', 'test',
    'text', 'than', 'that', 'them', 'then', 'they', 'thin', 'this', 'thus', 'till',
    'time', 'tiny', 'tips', 'tire', 'told', 'toll', 'tone', 'tony', 'took', 'tool',
    'tops', 'torn', 'tour', 'town', 'tree', 'trip', 'true', 'tube', 'tune', 'turn',
    'twin', 'type', 'unit', 'upon', 'used', 'user', 'vary', 'vast', 'very', 'vice',
    'view', 'vote', 'wage', 'wait', 'wake', 'walk', 'wall', 'want', 'ward', 'warm',
    'wash', 'wave', 'ways', 'weak', 'wear', 'week', 'well', 'went', 'were', 'west',
    'what', 'when', 'whip', 'whom', 'wide', 'wife', 'wild', 'will', 'wind', 'wine',
    'wing', 'wire', 'wise', 'wish', 'with', 'wood', 'word', 'wore', 'work', 'yard',
    'yeah', 'year', 'your', 'zero', 'zinc', 'zone',
  ];

  const words: string[] = [];
  const used = new Set<string>();

  for (let i = 0; i < options.words; i++) {
    let word: string;
    let attempts = 0;
    do {
      word = randomChoice(wordList);
      attempts++;
    } while (used.has(word) && attempts < 100);
    used.add(word);

    if (options.capitalize) {
      word = word.charAt(0).toUpperCase() + word.slice(1);
    }

    if (options.includeNumber) {
      word += randomInt(10);
    }

    if (options.includeSymbol) {
      word += randomChoice(['!', '@', '#', '$', '?', '&']);
    }

    words.push(word);
  }

  return words.join(options.separator);
}

export function generatePassphraseSimple(wordCount: number): string {
  const wordList = [
    'correct', 'horse', 'battery', 'staple', 'apple', 'banana', 'cherry', 'dragon',
    'eagle', 'falcon', 'galaxy', 'horizon', 'island', 'jungle', 'knight', 'legend',
    'mountain', 'nebula', 'ocean', 'phoenix', 'quantum', 'river', 'solar', 'thunder',
    'umbrella', 'volcano', 'whisper', 'xenon', 'yonder', 'zephyr', 'anchor', 'breeze',
    'crystal', 'diamond', 'emerald', 'flame', 'glacier', 'harvest', 'ivory', 'jade',
    'kernel', 'lotus', 'mango', 'nebula', 'onyx', 'opal', 'pearl', 'quartz',
    'ruby', 'saffron', 'topaz', 'ultra', 'violet', 'willow', 'xylophone', 'yellow',
    'amber', 'bronze', 'copper', 'dusk', 'elf', 'fawn', 'goblin', 'hedge',
    'ink', 'jolt', 'karma', 'luna', 'mint', 'nectar', 'olive', 'palm',
    'quest', 'rift', 'stone', 'tide', 'umbra', 'vapor', 'wisp', 'yew',
    'zest', 'arc', 'bolt', 'crest', 'dune', 'ember', 'fern', 'gem',
    'haze', 'iris', 'jewel', 'kite', 'leaf', 'mist', 'nest', 'oak',
    'prism', 'reed', 'seed', 'thorn', 'vine', 'watt', 'yarn', 'acorn',
    'bloom', 'cliff', 'dawn', 'ever', 'frost', 'glow', 'haven', 'iron',
    'june', 'keel', 'limb', 'moss', 'nova', 'opal', 'pike', 'quill',
    'rose', 'sage', 'twig', 'usher', 'vale', 'wren', 'yoke', 'azure',
  ];

  const words: string[] = [];
  for (let i = 0; i < wordCount; i++) {
    words.push(randomChoice(wordList));
  }
  return words.join('-');
}

export function calculateEntropy(password: string): number {
  const poolSize = getPoolSize(password);
  return password.length * Math.log2(poolSize);
}

function getPoolSize(password: string): number {
  let pool = 0;
  if (/[a-z]/.test(password)) pool += 26;
  if (/[A-Z]/.test(password)) pool += 26;
  if (/[0-9]/.test(password)) pool += 10;
  if (/[^a-zA-Z0-9]/.test(password)) pool += 32;
  if (pool === 0) pool += 26;
  return pool;
}

export function crackTime(entropy: number): string {
  const guesses = Math.pow(2, entropy);
  const guessesPerSecond = 100000000000;
  const seconds = guesses / guessesPerSecond;

  if (seconds < 1) return 'Instantly';
  if (seconds < 60) return `${Math.round(seconds)} seconds`;
  if (seconds < 3600) return `${Math.round(seconds / 60)} minutes`;
  if (seconds < 86400) return `${Math.round(seconds / 3600)} hours`;
  if (seconds < 2592000) return `${Math.round(seconds / 86400)} days`;
  if (seconds < 31536000) return `${Math.round(seconds / 2592000)} months`;
  if (seconds < 3153600000) return `${Math.round(seconds / 31536000)} years`;
  if (seconds < 3153600000000) return `${Math.round(seconds / 3153600000)} centuries`;
  return 'Millions of years';
}

export function strengthLabel(entropy: number): { label: string; color: string } {
  if (entropy < 28) return { label: 'Very Weak', color: '#FF5D73' };
  if (entropy < 36) return { label: 'Weak', color: '#FF5D73' };
  if (entropy < 60) return { label: 'Fair', color: '#FFB547' };
  if (entropy < 80) return { label: 'Strong', color: '#00D084' };
  return { label: 'Very Strong', color: '#00D084' };
}

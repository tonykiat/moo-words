// 500+ most common English words for pronunciation practice
const words = [
  "the", "be", "to", "of", "and", "in", "that", "have", "it", "for",
  "not", "on", "with", "he", "as", "you", "do", "at", "this", "but",
  "his", "by", "from", "they", "we", "say", "her", "she", "or", "an",
  "will", "my", "one", "all", "would", "there", "their", "what", "so", "up",
  "out", "if", "about", "who", "get", "which", "go", "me", "when", "make",
  "can", "like", "time", "no", "just", "him", "know", "take", "people", "into",
  "year", "your", "good", "some", "could", "them", "see", "other", "than", "then",
  "now", "look", "only", "come", "its", "over", "think", "also", "back", "after",
  "use", "two", "how", "our", "work", "first", "well", "way", "even", "new",
  "want", "because", "any", "these", "give", "day", "most", "us", "is", "was",
  "are", "been", "has", "had", "were", "said", "did", "having", "may", "should",
  "world", "life", "hand", "part", "child", "eye", "woman", "place", "week",
  "case", "point", "government", "company", "number", "group", "problem", "fact", "large",
  "small", "great", "high", "different", "important", "public", "bad", "same", "able", "long",
  "little", "own", "other", "old", "right", "big", "left", "young", "next", "early",
  "general", "strong", "possible", "social", "sure", "low", "national", "open", "full", "hard",
  "real", "human", "party", "level", "change", "area", "family", "history", "state", "school",
  "community", "issue", "system", "program", "question", "business", "service", "health", "education", "office",
  "student", "power", "law", "money", "market", "country", "plan", "research", "information", "body",
  "book", "parent", "team", "process", "plant", "increase", "economic", "player", "result",
  "experience", "music", "industry", "machine", "activity", "voice", "building", "range", "science", "situation",
  "policy", "evidence", "board", "less", "ability", "practice", "control", "teacher", "force",
  "technology", "election", "network", "environment", "performance", "popular", "employee", "language", "artist", "discussion",
  "article", "term", "project", "manager", "security", "consumer", "drug", "medical", "analysis", "violence",
  "choice", "growth", "society", "century", "culture", "ground", "town", "council", "impact", "trade",
  "minute", "hospital", "church", "north", "south", "million", "cell", "brother", "sister", "form",
  "training", "interest", "rate", "image", "sport", "tree", "reason", "action", "feeling", "media",
  "success", "staff", "production", "senior", "future", "front", "series", "though", "risk", "decision",
  "development", "individual", "measure", "management", "central", "loss", "treatment", "direction", "agreement", "response",
  "movement", "organization", "president", "natural", "behavior", "structure", "relationship", "amount", "cause", "accept",
  "across", "act", "address", "admit", "affect", "afford", "agency", "agent", "agree", "air",
  "almost", "alone", "along", "already", "although", "always", "among", "anger", "animal", "answer",
  "approach", "argue", "arise", "arm", "around", "arrive", "assume", "attack", "attempt", "attend",
  "attention", "attitude", "audience", "author", "avoid", "away", "baby", "bag", "ball", "bank",
  "base", "beat", "beautiful", "become", "bed", "before", "begin", "behind", "believe", "benefit",
  "best", "better", "between", "beyond", "bill", "billion", "bit", "black", "blood", "blue",
  "born", "both", "box", "boy", "break", "bring", "budget", "build", "buy", "call",
  "camera", "campaign", "cancer", "candidate", "capital", "car", "card", "care", "career", "carry",
  "catch", "center", "century", "certain", "certainly", "chair", "challenge", "chance", "character", "charge",
  "check", "choice", "choose", "citizen", "city", "civil", "claim", "class", "clear", "clearly",
  "close", "coach", "cold", "collection", "college", "color", "commercial", "common", "compare", "computer",
  "concern", "condition", "conference", "congress", "consider", "contain", "continue", "cost", "couple", "course",
  "court", "cover", "create", "crime", "cultural", "cup", "current", "customer", "cut", "dark",
  "data", "daughter", "dead", "deal", "death", "debate", "decade", "decide", "deep", "defense",
  "degree", "democrat", "democratic", "describe", "design", "despite", "detail", "determine", "develop", "die",
  "difference", "difficult", "dinner", "direction", "director", "discover", "discuss", "disease", "doctor", "dog",
  "door", "down", "draw", "dream", "drive", "drop", "during", "each", "east", "easy",
  "eat", "economic", "economy", "edge", "effect", "effort", "eight", "either", "election", "else",
  "end", "energy", "enjoy", "enough", "enter", "entire", "environment", "environmental", "especially", "establish",
  "even", "evening", "event", "ever", "every", "everybody", "everyone", "everything", "evidence", "exactly",
  "example", "executive", "exist", "expect", "expert", "explain", "face", "fact", "factor", "fail",
  "fall", "far", "fast", "father", "fear", "federal", "feel", "few", "field", "fight",
  "figure", "fill", "film", "final", "finally", "financial", "find", "fine", "finger", "finish",
  "fire", "firm", "five", "floor", "fly", "focus", "follow", "food", "foot", "force",
  "foreign", "forget", "former", "forward", "four", "free", "friend", "front", "full", "fund",
  "game", "garden", "gas", "general", "generation", "girl", "give", "glass", "goal", "god",
  "gold", "gone", "green", "ground", "grow", "growth", "guard", "guess", "gun", "guy",
  "hair", "half", "happen", "happy", "hard", "hate", "head", "health", "hear", "heart",
  "heat", "heavy", "help", "herself", "hide", "himself", "history", "hit", "hold", "home",
  "hope", "hot", "hotel", "hour", "house", "huge", "hundred", "husband", "idea", "identify",
  "image", "imagine", "impact", "improve", "include", "including", "indeed", "indicate", "industry", "inside",
  "instead", "institution", "interest", "interesting", "international", "interview", "involve", "issue", "item", "itself",
  "job", "join", "just", "keep", "key", "kill", "kind", "kitchen", "knee", "knowledge",
  "land", "language", "large", "last", "late", "later", "laugh", "lawyer", "lay", "lead",
  "leader", "learn", "least", "leave", "left", "legal", "less", "letter", "lie", "light",
  "line", "list", "listen", "little", "live", "local", "long", "lose", "lot", "love",
  "machine", "magazine", "main", "maintain", "major", "majority", "make", "manage", "manager", "many",
  "material", "matter", "maybe", "mean", "measure", "media", "medical", "meet", "meeting", "member",
  "memory", "mention", "message", "method", "middle", "might", "military", "mind", "minute", "miss",
  "mission", "model", "modern", "moment", "month", "morning", "mother", "mouth", "move", "movement",
  "movie", "much", "music", "must", "myself", "name", "nation", "natural", "nature", "near",
  "nearly", "necessary", "need", "network", "never", "news", "newspaper", "nice", "night", "none",
  "nor", "note", "nothing", "notice", "occur", "offer", "office", "officer", "official", "often",
  "once", "onto", "operation", "opportunity", "option", "order", "organization", "outside", "over", "own",
  "owner", "page", "pain", "painting", "paper", "particular", "particularly", "partner", "pass", "past",
  "patient", "pattern", "pay", "peace", "people", "per", "perform", "performance", "perhaps", "period",
  "person", "personal", "phone", "physical", "pick", "picture", "piece", "place", "plant", "play",
  "player", "please", "plenty", "point", "police", "policy", "political", "politics", "poor", "popular",
  "population", "position", "positive", "possible", "power", "practice", "prepare", "present", "president", "pressure",
  "pretty", "prevent", "price", "private", "probably", "process", "produce", "product", "production", "professional",
  "professor", "program", "project", "property", "protect", "prove", "provide", "public", "pull", "purpose",
  "push", "quality", "question", "quickly", "quite", "race", "radio", "raise", "range", "rather",
  "reach", "read", "ready", "realize", "really", "reason", "receive", "recent", "recently", "recognize",
  "record", "reduce", "reflect", "region", "relate", "relationship", "religious", "remain", "remember", "remove",
  "report", "represent", "republican", "require", "resource", "respond", "response", "responsibility", "rest", "result",
  "return", "reveal", "rich", "right", "rise", "road", "rock", "role", "room", "rule",
  "safe", "same", "save", "scene", "school", "science", "scientist", "score", "seat", "second",
  "section", "seek", "seem", "sell", "send", "senior", "sense", "series", "serious", "serve",
  "seven", "several", "shake", "share", "shoot", "short", "shot", "shoulder", "show", "side",
  "sign", "significant", "similar", "simple", "simply", "since", "sing", "single", "sister", "site",
  "situation", "size", "skill", "skin", "small", "smile", "social", "society", "soldier", "some",
  "somebody", "someone", "something", "sometimes", "song", "soon", "sort", "sound", "source", "space",
  "speak", "special", "specific", "speech", "spend", "sport", "spring", "staff", "stage", "stand",
  "star", "start", "station", "stay", "step", "still", "stock", "stop", "store", "story",
  "strategy", "street", "strong", "structure", "student", "study", "stuff", "style", "subject", "success",
  "successful", "such", "suddenly", "suffer", "suggest", "summer", "support", "suppose", "sure", "surface",
  "system", "table", "take", "talk", "task", "teach", "teacher", "team", "technology", "television",
  "tell", "tend", "term", "test", "thank", "their", "them", "themselves", "theory", "there",
  "these", "they", "thing", "think", "third", "those", "though", "thought", "thousand", "threat",
  "three", "through", "throughout", "throw", "thus", "time", "today", "together", "tonight", "tonight",
  "total", "tough", "toward", "town", "trade", "traditional", "training", "travel", "treat", "treatment",
  "tree", "trial", "trip", "trouble", "true", "truth", "turn", "type", "under", "understand",
  "unit", "until", "upon", "usually", "value", "various", "very", "victim", "view", "violence",
  "visit", "voice", "vote", "wait", "walk", "wall", "want", "watch", "water", "weapon",
  "wear", "week", "weight", "well", "west", "western", "whatever", "when", "where", "whether",
  "which", "while", "white", "whole", "whom", "whose", "wide", "wife", "will", "window",
  "wish", "with", "within", "without", "woman", "wonder", "word", "work", "worker", "world",
  "worry", "would", "write", "writer", "wrong", "yard", "yeah", "year", "yes", "yesterday",
  "young", "yourself", "zone"
];

let currentWord = '';

// Get a random word from the list
function getRandomWord() {
  return words[Math.floor(Math.random() * words.length)];
}

// Display and speak the next random word
function nextWord() {
  currentWord = getRandomWord();
  document.getElementById('word-display').textContent = currentWord;
//   speakWord(currentWord);
}

// Speak the given word using Web Speech API
function speakWord(word) {
  // Cancel any ongoing speech
  speechSynthesis.cancel();

  // Create speech utterance
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.rate = 0.6; // Slower speed for learning (0.1 to 10)
  utterance.pitch = 1;   // Normal pitch (0 to 2)
  utterance.volume = 1;  // Full volume (0 to 1)

  // Wait for voices to load if not already loaded
  if (speechSynthesis.getVoices().length === 0) {
    speechSynthesis.addEventListener('voiceschanged', () => {
      setEnglishVoice(utterance);
      speechSynthesis.speak(utterance);
    }, { once: true });
  } else {
    setEnglishVoice(utterance);
    speechSynthesis.speak(utterance);
  }
}

// Set English voice preference
function setEnglishVoice(utterance) {
  const voices = speechSynthesis.getVoices();

  // Prefer US English, then GB English, then any English voice
  const englishVoice = voices.find(v => v.lang === 'en-US') ||
                       voices.find(v => v.lang === 'en-GB') ||
                       voices.find(v => v.lang.startsWith('en'));

  if (englishVoice) {
    utterance.voice = englishVoice;
  }
}

// Repeat the current word
function repeatWord() {
  if (currentWord) {
    speakWord(currentWord);
  }
}

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
  if (e.code === 'Space') {
    e.preventDefault();
    nextWord();
  } else if (e.code === 'KeyR') {
    e.preventDefault();
    repeatWord();
  }
});

// Preload voices when page loads
window.speechSynthesis.onvoiceschanged = () => {
  speechSynthesis.getVoices();
};

console.log('English Pronunciation Practice loaded!');
console.log('Total words:', words.length);
console.log('Keyboard shortcuts: Space = Next Word, R = Repeat');
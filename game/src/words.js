// Rung Rush word list: every 4-letter word the game accepts, plus the four
// ladder solutions. All ladders were checked by hand: each step changes one
// letter of the word before it and every rung is in this list.
(function () {
  'use strict';

  var WORDS = [
    'ABLE', 'ACID', 'AGED', 'AIDE', 'AIRS', 'ALSO', 'ANTS', 'ARCH', 'AREA', 'ARMS',
    'ARMY', 'ARTS', 'ASHY', 'ATOM', 'AWAY', 'BABY', 'BACK', 'BALL', 'BAND', 'BANG',
    'BANK', 'BARE', 'BARK', 'BARN', 'BASE', 'BASH', 'BATH', 'BEAD', 'BEAK', 'BEAM',
    'BEAN', 'BEAR', 'BEAT', 'BEEF', 'BEEN', 'BEER', 'BELL', 'BELT', 'BEND', 'BENT',
    'BEST', 'BETS', 'BILL', 'BIND', 'BIRD', 'BITE', 'BITS', 'BLOW', 'BLUE', 'BOAT',
    'BODY', 'BOIL', 'BOLD', 'BOLT', 'BOMB', 'BOND', 'BONE', 'BOOK', 'BOOM', 'BOOT',
    'BORE', 'BORN', 'BOSS', 'BOTH', 'BOWL', 'BULB', 'BULK', 'BULL', 'BUMP', 'BURN',
    'BUSH', 'BUSY', 'CAFE', 'CAGE', 'CAKE', 'CALL', 'CALM', 'CAME', 'CAMP', 'CANE',
    'CAPE', 'CARD', 'CARE', 'CART', 'CASE', 'CASH', 'CAST', 'CAT', 'CAVE', 'CELL', 'CENT',
    'CHAT', 'CHEF', 'CHIP', 'CHOP', 'CITY', 'CLAP', 'CLAW', 'CLAY', 'CLIP', 'CLUB',
    'CLUE', 'COAL', 'COAT', 'CODE', 'COIL', 'COIN', 'COLD', 'COOK', 'COOL', 'COPE',
    'COPY', 'CORD', 'CORE', 'CORK', 'CORN', 'COST', 'COT', 'COZY', 'CRAB', 'CREW', 'CRY',
    'CUBE', 'CURE', 'CURL', 'DAIL', 'DAMP', 'DARE', 'DARK', 'DARN', 'DART', 'DASH',
    'DATE', 'DAWN', 'DAY', 'DAYS', 'DEAD', 'DEAL', 'DEAR', 'DEBT', 'DECK', 'DEED', 'DEEP',
    'DEER', 'DEMO', 'DENT', 'DENY', 'DESK', 'DIAL', 'DICE', 'DIED', 'DIET', 'DIME',
    'DINE', 'DING', 'DIRT', 'DISH', 'DIVE', 'DOCK', 'DOES', 'DOG', 'DOGS', 'DOLL', 'DOME',
    'DONE', 'DOOR', 'DOSE', 'DOT', 'DOTS', 'DOVE', 'DOWN', 'DRAG', 'DRAW', 'DREW',
    'DRIP', 'DROP', 'DRUM', 'DRY', 'DUCK', 'DUDE', 'DUEL', 'DUES', 'DUKE', 'DULL',
    'DUMB', 'DUMP', 'DUST', 'DUTY', 'EACH', 'EAGER', 'EAGLE', 'EARLY', 'EARN', 'EARTH',
    'EASE', 'EAST', 'EASY', 'EAT', 'EATS', 'ECHO', 'EDGE', 'EDIT', 'EGGS', 'ELK',
    'ELSE', 'EMIT', 'ENDS', 'ENJOY', 'ENVY', 'EPIC', 'EVEN', 'EVER', 'EVIL', 'EXAM',
    'EXIT', 'FACE', 'FACT', 'FADE', 'FAIL', 'FAIR', 'FAITH', 'FALL', 'FAME', 'FANS',
    'FAR', 'FARM', 'FAST', 'FATE', 'FAWN', 'FEAR', 'FEAT', 'FEED', 'FEEL', 'FEET',
    'FELL', 'FELT', 'FEND', 'FERN', 'FEST', 'FETCH', 'FEW', 'FIB', 'FILL', 'FILM',
    'FIND', 'FINE', 'FINS', 'FIRE', 'FIRM', 'FISH', 'FIST', 'FITS', 'FIVE', 'FLAG',
    'FLAT', 'FLEA', 'FLED', 'FLEET', 'FLEW', 'FLIP', 'FLOW', 'FLU', 'FLY', 'FOAM',
    'FOCUS', 'FOIL', 'FOLD', 'FOLK', 'FOND', 'FONT', 'FOOD', 'FOOL', 'FOOT', 'FORD',
    'FORE', 'FORK', 'FORM', 'FORT', 'FOSS', 'FOUL', 'FOUR', 'FOX', 'FOXY', 'FRAG',
    'FRAME', 'FREE', 'FRESH', 'FRIED', 'FROG', 'FROM', 'FRONT', 'FROST', 'FRUIT', 'FUEL',
    'FULL', 'FUN', 'FUND', 'FUNK', 'FUNNY', 'FUR', 'FURY', 'FUSE', 'FUSS', 'GAIN',
    'GALE', 'GAME', 'GANG', 'GAP', 'GARDEN', 'GAS', 'GATE', 'GAVE', 'GAZE', 'GEAR',
    'GECKO', 'GEEK', 'GEL', 'GEM', 'GENE', 'GENTLE', 'GERM', 'GET', 'GHOST', 'GIANT',
    'GIFT', 'GIG', 'GILL', 'GIRL', 'GIVE', 'GLAD', 'GLASS', 'GLEE', 'GLEN', 'GLIDE',
    'GLOW', 'GLUE', 'GOAL', 'GOAT', 'GOES', 'GOLD', 'GOLF', 'GONE', 'GONG', 'GOOD',
    'GOOF', 'GORE', 'GORGE', 'GOT', 'GOWN', 'GRAB', 'GRACE', 'GRADE', 'GRAIN', 'GRAM',
    'GRAND', 'GRANT', 'GRAPE', 'GRAPH', 'GRASP', 'GRASS', 'GRAVE', 'GRAY', 'GREAT', 'GREED',
    'GREEN', 'GREET', 'GRID', 'GRIEF', 'GRILL', 'GRIM', 'GRIN', 'GRIP', 'GRIT', 'GROAN',
    'GROOM', 'GROSS', 'GROUP', 'GROVE', 'GROW', 'GROWN', 'GRUNT', 'GUARD', 'GUESS', 'GUEST',
    'GUIDE', 'GUILD', 'GUILT', 'GUITAR', 'GULF', 'GULL', 'GUM', 'GUN', 'GUST', 'GUT',
    'GUY', 'GUYS', 'GYM', 'HABIT', 'HACK', 'HAIL', 'HAIR', 'HALF', 'HALL', 'HALO',
    'HALT', 'HAM', 'HAND', 'HANG', 'HAPPY', 'HARD', 'HARM', 'HARP', 'HAT', 'HATE',
    'HAUL', 'HAVE', 'HAWK', 'HAY', 'HAZE', 'HEAD', 'HEAL', 'HEAP', 'HEAR', 'HEART',
    'HEAT', 'HEEL', 'HELD', 'HELL', 'HELM', 'HELP', 'HEMP', 'HER', 'HERB', 'HERD',
    'HERE', 'HERO', 'HERS', 'HEY', 'HID', 'HIDE', 'HIGH', 'HILL', 'HIM', 'HINT',
    'HIP', 'HIRE', 'HIS', 'HIT', 'HIVE', 'HOARD', 'HOBBY', 'HOLD', 'HOLE', 'HOLIDAY',
    'HOLLOW', 'HOLY', 'HOME', 'HONEST', 'HONEY', 'HONOR', 'HOOD', 'HOOF', 'HOOK', 'HOOP',
    'HOPE', 'HORN', 'HORSE', 'HOSE', 'HOST', 'HOT', 'HOTEL', 'HOUND', 'HOUR', 'HOUSE',
    'HOW', 'HOWL', 'HUB', 'HUGE', 'HULL', 'HUMAN', 'HUMOR', 'HUMP', 'HUNT', 'HURL',
    'HURRY', 'HURT', 'HUSH', 'HUT', 'ICE', 'ICON', 'IDEA', 'IDLE', 'ILL', 'IMAGE',
    'IMPACT', 'INCH', 'INCOME', 'INDEX', 'INDOOR', 'INFANT', 'INFO', 'INK', 'INNER', 'INPUT',
    'INSIDE', 'INSIST', 'INTENT', 'INTO', 'INTRO', 'INVEST', 'ION', 'IRON', 'ISLAND', 'ISSUE',
    'IT', 'ITEM', 'ITS', 'IVY', 'JACK', 'JADE', 'JAIL', 'JAM', 'JAR', 'JAW',
    'JAZZ', 'JEAN', 'JEEP', 'JELLY', 'JERK', 'JET', 'JEWEL', 'JOB', 'JOIN', 'JOINT',
    'JOKE', 'JOLLY', 'JOY', 'JUDGE', 'JUICE', 'JULY', 'JUMP', 'JUNE', 'JUNGLE', 'JUNIOR',
    'JUNK', 'JUST', 'KEEN', 'KEEP', 'KEPT', 'KEY', 'KICK', 'KID', 'KILL', 'KIND',
    'KING', 'KISS', 'KIT', 'KITE', 'KNEE', 'KNEW', 'KNIFE', 'KNIT', 'KNOB', 'KNOT',
    'KNOW', 'LAB', 'LACE', 'LACK', 'LAD', 'LADDER', 'LADY', 'LAKE', 'LAMB', 'LAMP',
    'LAND', 'LANE', 'LAP', 'LARGE', 'LARK', 'LASH', 'LAST', 'LATE', 'LAUGH', 'LAUNCH',
    'LAW', 'LAWN', 'LAY', 'LAYER', 'LAZY', 'LEAD', 'LEAF', 'LEAGUE', 'LEAN', 'LEARN',
    'LEASE', 'LEAST', 'LEATHER', 'LEAVE', 'LED', 'LEFT', 'LEG', 'LEGAL', 'LEMON', 'LEND',
    'LENGTH', 'LENS', 'LESS', 'LESSON', 'LET', 'LETTER', 'LEVEL', 'LIAR', 'LIBERAL', 'LICK',
    'LID', 'LIE', 'LIFE', 'LIFT', 'LIGHT', 'LIKE', 'LILY', 'LIME', 'LIMIT', 'LINE',
    'LINK', 'LION', 'LIP', 'LIQUID', 'LIST', 'LIT', 'LITTLE', 'LIVE', 'LOAD', 'LOAN',
    'LOCK', 'LOG', 'LONE', 'LONG', 'LOOK', 'LOOSE', 'LORD', 'LOSE', 'LOSS', 'LOST',
    'LOT', 'LOUD', 'LOUNGE', 'LOVE', 'LOW', 'LUCK', 'LUMP', 'LUNCH', 'LUNG', 'LURE',
    'LUXURY', 'LYRIC', 'MACHINE', 'MAD', 'MAGIC', 'MAIL', 'MAIN', 'MAJOR', 'MAKE', 'MALE',
    'MALL', 'MAMA', 'MAN', 'MANAGE', 'MANNER', 'MANY', 'MAP', 'MARCH', 'MARK', 'MARRY',
    'MASK', 'MASS', 'MASTER', 'MATCH', 'MATE', 'MATH', 'MATTER', 'MAY', 'MAYBE', 'MAYOR',
    'MEAL', 'MEAN', 'MEANT', 'MEAT', 'MEDIA', 'MEET', 'MELLOW', 'MELODY', 'MELT', 'MEMBER',
    'MEMORY', 'MEND', 'MENU', 'MERCY', 'MERGE', 'MERIT', 'MERRY', 'MESS', 'MET', 'METAL',
    'METER', 'METHOD', 'MIDDLE', 'MIGHT', 'MILD', 'MILE', 'MILK', 'MILL', 'MIND', 'MINE',
    'MINOR', 'MINT', 'MINUS', 'MIRROR', 'MISS', 'MIST', 'MIX', 'MODE', 'MODEL', 'MODERN',
    'MODEST', 'MOM', 'MOMENT', 'MONEY', 'MONITOR', 'MONK', 'MONKEY', 'MONTH', 'MOOD', 'MOON',
    'MORAL', 'MORE', 'MORNING', 'MOST', 'MOTHER', 'MOTION', 'MOTOR', 'MOUNT', 'MOUSE', 'MOUTH',
    'MOVE', 'MOVIE', 'MUCH', 'MUD', 'MUG', 'MULE', 'MULTI', 'MURDER', 'MUSEUM', 'MUSIC',
    'MUST', 'MUTUAL', 'MY', 'MYSELF', 'NAIL', 'NAME', 'NARROW', 'NATION', 'NATIVE', 'NATURE',
    'NEAR', 'NEAT', 'NECK', 'NEED', 'NEEDLE', 'NEIGHBOR', 'NEITHER', 'NERVE', 'NEST', 'NET',
    'NETWORK', 'NEVER', 'NEW', 'NEWS', 'NEXT', 'NICE', 'NIGHT', 'NINE', 'NO', 'NOBLE',
    'NOBODY', 'NOD', 'NOISE', 'NONE', 'NOON', 'NORM', 'NORMAL', 'NORTH', 'NOSE', 'NOT',
    'NOTE', 'NOTHING', 'NOTICE', 'NOTION', 'NOVEL', 'NOW', 'NUCLEAR', 'NUMBER', 'NURSE', 'NUT',
    'OAK', 'OCEAN', 'ODD', 'OF', 'OFF', 'OFFER', 'OFFICE', 'OFFICER', 'OFTEN', 'OIL',
    'OLD', 'ON', 'ONCE', 'ONE', 'ONLY', 'ONTO', 'OPEN', 'OPERA', 'OPPOSE', 'OPTION',
    'OR', 'ORAL', 'ORANGE', 'ORDER', 'ORGAN', 'ORIGIN', 'OTHER', 'OUGHT', 'OUR', 'OUT',
    'OUTCOME', 'OUTER', 'OUTPUT', 'OUTSIDE', 'OVEN', 'OVER', 'OWN', 'OWNER', 'PACE', 'PACK',
    'PACT', 'PAD', 'PAGE', 'PAIN', 'PAINT', 'PAIR', 'PALACE', 'PALE', 'PAN', 'PANEL',
    'PANIC', 'PANTS', 'PAPER', 'PARADE', 'PARENT', 'PARK', 'PART', 'PARTY', 'PASS', 'PAST',
    'PATCH', 'PATH', 'PATIENT', 'PATTERN', 'PAUSE', 'PAY', 'PEACE', 'PEACH', 'PEAK', 'PEAR',
    'PEARL', 'PECK', 'PEEL', 'PEER', 'PEG', 'PEN', 'PENCIL', 'PEOPLE', 'PEPPER', 'PER',
    'PERFECT', 'PERIOD', 'PERSON', 'PET', 'PHASE', 'PHONE', 'PHOTO', 'PHRASE', 'PICK', 'PIECE',
    'PIG', 'PILE', 'PILOT', 'PIN', 'PINE', 'PINK', 'PINT', 'PIONEER', 'PIPE', 'PITCH',
    'PITY', 'PLACE', 'PLAIN', 'PLAN', 'PLANE', 'PLANET', 'PLANT', 'PLATE', 'PLAY', 'PLEA',
    'PLEASE', 'PLEDGE', 'PLENTY', 'PLOT', 'PLUG', 'PLUS', 'POCKET', 'POEM', 'POET', 'POINT',
    'POLE', 'POLICE', 'POLICY', 'POLISH', 'POLL', 'POND', 'POOL', 'POOR', 'POP', 'POPULAR',
    'PORT', 'POSE', 'POSITION', 'POSSIBLE', 'POST', 'POT', 'POUND', 'POUR', 'POWDER', 'POWER',
    'PRACTICE', 'PRAISE', 'PRAY', 'PRECISE', 'PREFER', 'PREPARE', 'PRESENT', 'PRESS', 'PRETTY', 'PREVENT',
    'PRICE', 'PRIDE', 'PRIEST', 'PRIME', 'PRINT', 'PRIOR', 'PRISON', 'PRIVATE', 'PRIZE', 'PROBLEM',
    'PROCESS', 'PRODUCE', 'PRODUCT', 'PROFILE', 'PROFIT', 'PROGRAM', 'PROJECT', 'PROMISE', 'PROOF', 'PROPER',
    'PROPOSE', 'PROTECT', 'PROUD', 'PROVE', 'PROVIDE', 'PUBLIC', 'PULL', 'PULSE', 'PUMP', 'PUNCH',
    'PUPIL', 'PURE', 'PURPLE', 'PURPOSE', 'PUSH', 'PUT', 'QUALITY', 'QUARTER', 'QUEEN', 'QUESTION',
    'QUICK', 'QUIET', 'QUITE', 'QUOTE', 'RACE', 'RADIO', 'RAIL', 'RAIN', 'RAISE', 'RANGE',
    'RANK', 'RAPID', 'RARE', 'RATE', 'RATHER', 'RAW', 'REACH', 'REACT', 'READ', 'READY',
    'REAL', 'REALITY', 'REALLY', 'REASON', 'REBEL', 'RECENT', 'RECIPE', 'RECORD', 'RED', 'REDUCE',
    'REFER', 'REFLECT', 'REFORM', 'REFUSE', 'REGARD', 'REGION', 'REGRET', 'REGULAR', 'REJECT', 'RELATE',
    'RELAX', 'RELEASE', 'RELIEF', 'RELY', 'REMAIN', 'REMARK', 'REMEMBER', 'REMIND', 'REMOTE', 'REMOVE',
    'RENT', 'REPAIR', 'REPEAT', 'REPLACE', 'REPLY', 'REPORT', 'REQUEST', 'RESCUE', 'RESEARCH', 'RESIST',
    'RESOLVE', 'RESORT', 'RESOURCE', 'RESPECT', 'RESPOND', 'REST', 'RESULT', 'RETAIN', 'RETIRE', 'RETURN',
    'REVEAL', 'REVIEW', 'REWARD', 'RICE', 'RICH', 'RIDE', 'RIDGE', 'RIFLE', 'RIGHT', 'RING',
    'RIOT', 'RISE', 'RISK', 'RIVER', 'ROAD', 'ROAR', 'ROAST', 'ROBE', 'ROCK', 'ROLE',
    'ROLL', 'ROOF', 'ROOM', 'ROOT', 'ROPE', 'ROSE', 'ROUGH', 'ROUND', 'ROUTE', 'ROW',
    'ROYAL', 'RUB', 'RUDE', 'RUG', 'RULE', 'RUN', 'RURAL', 'RUSH', 'RUST', 'SAD',
    'SAFE', 'SAID', 'SAIL', 'SAINT', 'SALAD', 'SALE', 'SALT', 'SAME', 'SAMPLE', 'SAND',
    'SANE', 'SANG', 'SAP', 'SAT', 'SAVE', 'SAY', 'SCALE', 'SCARE', 'SCENE', 'SCHEME',
    'SCHOOL', 'SCIENCE', 'SCORE', 'SCREAM', 'SCREEN', 'SCRIPT', 'SEA', 'SEAL', 'SEARCH', 'SEASON',
    'SEAT', 'SECOND', 'SECRET', 'SECTION', 'SECURE', 'SEE', 'SEED', 'SEEK', 'SEEM', 'SEEN',
    'SEGMENT', 'SEIZE', 'SELECT', 'SELF', 'SELL', 'SEND', 'SENIOR', 'SENSE', 'SENT', 'SERIES',
    'SERIOUS', 'SERVE', 'SESSION', 'SET', 'SETTLE', 'SEVEN', 'SEVERAL', 'SEVERE', 'SEW', 'SHADE',
    'SHAKE', 'SHALL', 'SHAME', 'SHAPE', 'SHARE', 'SHARP', 'SHE', 'SHEEP', 'SHEET', 'SHELF',
    'SHELL', 'SHIELD', 'SHIFT', 'SHINE', 'SHIP', 'SHIRT', 'SHOCK', 'SHOE', 'SHOOT', 'SHOP',
    'SHORE', 'SHORT', 'SHOT', 'SHOULD', 'SHOUT', 'SHOW', 'SHOWN', 'SHUT', 'SICK', 'SIDE',
    'SIGH', 'SIGHT', 'SIGN', 'SIGNAL', 'SILENCE', 'SILK', 'SILLY', 'SILVER', 'SIMILAR', 'SIMPLE',
    'SINCE', 'SING', 'SINGLE', 'SINK', 'SIR', 'SISTER', 'SIT', 'SITE', 'SIX', 'SIZE',
    'SKILL', 'SKIN', 'SKIRT', 'SKY', 'SLAVE', 'SLEEP', 'SLICE', 'SLIDE', 'SLIGHT', 'SLIM',
    'SLIP', 'SLOPE', 'SLOW', 'SMALL', 'SMART', 'SMELL', 'SMILE', 'SMOKE', 'SMOOTH', 'SNACK',
    'SNAKE', 'SNAP', 'SNOW', 'SO', 'SOAP', 'SOCCER', 'SOCIAL', 'SOCK', 'SOD', 'SOFA',
    'SOFT', 'SOIL', 'SOLAR', 'SOLD', 'SOLE', 'SOLID', 'SOLVE', 'SOME', 'SON', 'SONG',
    'SOON', 'SORRY', 'SORT', 'SOUL', 'SOUND', 'SOUP', 'SOURCE', 'SOUTH', 'SPACE', 'SPARE',
    'SPARK', 'SPEAK', 'SPECIAL', 'SPEED', 'SPELL', 'SPEND', 'SPHERE', 'SPILL', 'SPIN', 'SPIRIT',
    'SPITE', 'SPLIT', 'SPOKE', 'SPOON', 'SPORT', 'SPOT', 'SPRAY', 'SPREAD', 'SPRING', 'SQUARE',
    'STABLE', 'STAFF', 'STAGE', 'STAIN', 'STAIR', 'STAKE', 'STAMP', 'STAND', 'STAR', 'STARE',
    'START', 'STATE', 'STATION', 'STAY', 'STEADY', 'STEAK', 'STEAL', 'STEAM', 'STEEL', 'STEEP',
    'STEER', 'STEM', 'STEP', 'STICK', 'STILL', 'STING', 'STOCK', 'STOMACH', 'STONE', 'STOOD',
    'STOP', 'STORE', 'STORM', 'STORY', 'STOVE', 'STRAIGHT', 'STRANGE', 'STRAP', 'STRAW', 'STREAM',
    'STREET', 'STRENGTH', 'STRESS', 'STRETCH', 'STRICT', 'STRIKE', 'STRING', 'STRIP', 'STROKE', 'STRONG',
    'STRUGGLE', 'STUDENT', 'STUDIO', 'STUDY', 'STUFF', 'STUPID', 'STYLE', 'SUBJECT', 'SUBMIT', 'SUCH',
    'SUDDEN', 'SUFFER', 'SUGAR', 'SUGGEST', 'SUIT', 'SUMMER', 'SUN', 'SUPER', 'SUPPLY', 'SUPPORT',
    'SUPPOSE', 'SURE', 'SURFACE', 'SURGE', 'SURPRISE', 'SURROUND', 'SURVEY', 'SURVIVE', 'SUSPECT', 'SWAP',
    'SWEAR', 'SWEAT', 'SWEEP', 'SWEET', 'SWIM', 'SWING', 'SWITCH', 'SYMBOL', 'SYSTEM', 'TABLE',
    'TACKLE', 'TAIL', 'TAKE', 'TALE', 'TALK', 'TALL', 'TANK', 'TAPE', 'TARGET', 'TASK',
    'TASTE', 'TAX', 'TEA', 'TEACH', 'TEAM', 'TEAR', 'TECH', 'TELL', 'TEMPLE', 'TEND',
    'TENNIS', 'TENT', 'TERM', 'TEST', 'TEXT', 'THAN', 'THANK', 'THAT', 'THE', 'THEIR',
    'THEM', 'THEME', 'THEN', 'THEORY', 'THERE', 'THESE', 'THEY', 'THICK', 'THIN', 'THING',
    'THINK', 'THIRD', 'THIS', 'THOSE', 'THOUGH', 'THOUGHT', 'THOUSAND', 'THREAT', 'THREE', 'THROAT',
    'THROUGH', 'THROW', 'THUMB', 'THUS', 'TICKET', 'TIDE', 'TIE', 'TIGHT', 'TILE', 'TILL',
    'TIME', 'TIN', 'TINY', 'TIP', 'TIRED', 'TISSUE', 'TITLE', 'TO', 'TOAST', 'TOBACCO',
    'TODAY', 'TOE', 'TOGETHER', 'TOILET', 'TOLD', 'TOLL', 'TOMATO', 'TONE', 'TONGUE', 'TONIGHT', 'TOO',
    'TOOL', 'TOOTH', 'TOP', 'TOPIC', 'TOTAL', 'TOUCH', 'TOUGH', 'TOUR', 'TOWARD', 'TOWER',
    'TOWN', 'TOY', 'TRACE', 'TRACK', 'TRADE', 'TRAFFIC', 'TRAIL', 'TRAIN', 'TRAVEL', 'TREAT',
    'TREE', 'TREND', 'TRIAL', 'TRIBE', 'TRICK', 'TRIP', 'TROOP', 'TROUBLE', 'TRUCK', 'TRUE',
    'TRUST', 'TRUTH', 'TRY', 'TUBE', 'TUNE', 'TUNNEL', 'TURN', 'TWICE', 'TWIN', 'TWIST',
    'TYPE', 'UGLY', 'UNCLE', 'UNDER', 'UNION', 'UNIQUE', 'UNIT', 'UNITED', 'UNIVERSE', 'UNIVERSITY',
    'UNKNOWN', 'UNLESS', 'UNTIL', 'UP', 'UPON', 'UPPER', 'UPSET', 'URBAN', 'URGE', 'USE',
    'USED', 'USEFUL', 'USER', 'USUAL', 'VALUE', 'VAN', 'VARY', 'VAST', 'VEHICLE', 'VENTURE',
    'VERBAL', 'VERY', 'VESSEL', 'VETERAN', 'VIA', 'VICTIM', 'VIDEO', 'VIEW', 'VILLAGE', 'VINE',
    'VIOLENT', 'VIRTUE', 'VISIBLE', 'VISION', 'VISIT', 'VISITOR', 'VITAL', 'VOICE', 'VOLUME', 'VOTE',
    'WAGE', 'WAIT', 'WAKE', 'WALK', 'WALL', 'WAND', 'WANT', 'WAR', 'WARD', 'WARM',
    'WARN', 'WASH', 'WASTE', 'WATCH', 'WATER', 'WAVE', 'WAY', 'WE', 'WEAK', 'WEALTH',
    'WEAPON', 'WEAR', 'WEATHER', 'WEB', 'WEEK', 'WEIGH', 'WEIRD', 'WELCOME', 'WELL', 'WEST',
    'WET', 'WHAT', 'WHEAT', 'WHEEL', 'WHEN', 'WHERE', 'WHICH', 'WHILE', 'WHISPER', 'WHITE',
    'WHO', 'WHOLE', 'WHOSE', 'WHY', 'WIDE', 'WIDOW', 'WIDTH', 'WILD', 'WILL', 'WIN',
    'WIND', 'WINDOW', 'WINE', 'WING', 'WINNER', 'WINTER', 'WIPE', 'WIRE', 'WISE', 'WISH',
    'WITH', 'WITHIN', 'WITHOUT', 'WIT', 'WITNESS', 'WOLF', 'WOMAN', 'WONDER', 'WOOD', 'WOOL',
    'WORD', 'WORK', 'WORLD', 'WORRY', 'WORTH', 'WOULD', 'WOUND', 'WRAP', 'WRITE', 'WRITER',
    'WRONG', 'YARD', 'YEAR', 'YELLOW', 'YES', 'YET', 'YIELD', 'YOU', 'YOUNG', 'YOUR',
    'YOUTH', 'ZERO', 'ZONE', 'ZOOM'
  ];

  // The four climbs, easiest first. Each path is verified: neighbours differ
  // in exactly one letter and every rung sits in WORDS above.
  var LADDERS = [
    { start: 'CAT', target: 'DOG', path: ['CAT', 'COT', 'DOT', 'DOG'] },
    { start: 'COLD', target: 'WARM', path: ['COLD', 'CORD', 'CARD', 'WARD', 'WARM'] },
    { start: 'WET', target: 'DRY', path: ['WET', 'WIT', 'HIT', 'HAT', 'HAY', 'DAY', 'DRY'] },
    { start: 'HEAD', target: 'FOOT', path: ['HEAD', 'HEAL', 'SEAL', 'SELL', 'FELL', 'TELL', 'TOLL', 'TOOL', 'FOOL', 'FOOT'] }
  ];

  function isWord(word) {
    return WORDS.indexOf(word) !== -1;
  }

  // Tiny deterministic shuffle so ?seed=N replays the same ladder order.
  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function pickLadders(seed) {
    var order = LADDERS.slice();
    var rnd = mulberry32(seed);
    for (var i = order.length - 1; i > 0; i--) {
      var j = Math.floor(rnd() * (i + 1));
      var tmp = order[i]; order[i] = order[j]; order[j] = tmp;
    }
    return order;
  }

  window.RungWords = { WORDS: WORDS, LADDERS: LADDERS, isWord: isWord, pickLadders: pickLadders };
})();

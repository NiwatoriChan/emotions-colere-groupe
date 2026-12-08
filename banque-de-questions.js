// Banque de mises en situation et de questions de refroidissement (adaptée pour les enfants du Québec)

const SITUATIONS_QUEBEC = [
    "« Quelqu'un a démoli mon fort de neige à la récré ! »",
    "« Mes amis ne veulent pas me faire de passe au hockey cosom ! »",
    "« Je ne suis pas capable de réussir ce numéro de math ! »",
    "« J'ai été éliminé au ballon chasseur juste avant la fin ! »",
    "« On m'accuse d'un mauvais coup que je n'ai pas fait ! »",
    "« Quelqu'un m'a coupé dans le rang pour aller à la cafétéria ! »",
    "« Un élève s'est moqué de mon dessin devant toute la classe ! »",
    "« Je voulais m'asseoir à côté de mon meilleur ami dans l'autobus, mais la place est prise ! »",
    "« Mon crayon a encore cassé juste quand j'avais presque fini mon texte ! »",
    "« Il pleut dehors et on doit rester en dedans pour la récréation ! »",
    "« Mon petit frère a brisé ma construction de blocs Lego à la maison ! »",
    "« Je n'arrive pas à attacher mes lacets et tout le monde est déjà prêt dans le vestiaire ! »",
    "« Quelqu'un a caché ma tuque et mes mitaines dans le casier ! »",
    "« L'équipe adverse a marqué un but alors que je pensais que la rondelle n'était pas entrée ! »",
    "« Mon partenaire de projet ne fait pas sa part du travail ! »",
    "« J'ai oublié mon dîner sur le comptoir de la cuisine ce matin ! »",
    "« Un ami m'a promis de jouer avec moi, mais il est parti jouer avec quelqu'un d'autre ! »",
    "« Mon ordinateur ou ma tablette a gelé juste avant que je sauvegarde mon travail ! »",
    "« Je me suis trompé en lisant à voix haute et j'ai eu l'air gêné ! »",
    "« On me demande d'arrêter de jouer à mon jeu vidéo préféré pour faire mes devoirs ! »"
];

const QUIZ_QUESTIONS = [
    {
        q: "Que peux-tu faire quand tu sens la colère monter très fort ?",
        options: [
            { text: "Crier et taper du pied", correct: false },
            { text: "Prendre 3 grandes respirations par le nez", correct: true },
            { text: "Lancer un objet", correct: false }
        ]
    },
    {
        q: "Quel est le meilleur moyen de régler une chicane avec un ami ?",
        options: [
            { text: "Lui parler calmement pour s'expliquer", correct: true },
            { text: "Lui crier après", correct: false },
            { text: "Ne plus jamais lui parler", correct: false }
        ]
    },
    {
        q: "Si un numéro de math est trop difficile, que peux-tu faire ?",
        options: [
            { text: "Tout chiffonner et jeter ma feuille", correct: false },
            { text: "Faire une grosse crise de colère", correct: false },
            { text: "Demander de l'aide à mon enseignant ou mon enseignante", correct: true }
        ]
    },
    {
        q: "Compter lentement dans sa tête jusqu'à 10, ça sert à quoi ?",
        options: [
            { text: "À faire baisser la pression et se calmer", correct: true },
            { text: "À courir plus vite dans la cour", correct: false },
            { text: "À oublier ce qu'on faisait", correct: false }
        ]
    },
    {
        q: "Quelqu'un te bouscule par accident dans le corridor. Quelle est la meilleure réaction ?",
        options: [
            { text: "Le pousser encore plus fort", correct: false },
            { text: "Respirer un coup et vérifier si c'était un accident", correct: true },
            { text: "L'insulter devant tout le monde", correct: false }
        ]
    },
    {
        q: "Tu viens de perdre une partie au ballon chasseur et tu es fâché. Que peux-tu faire ?",
        options: [
            { text: "Dire « bonne partie ! » et prendre une petite pause pour boire de l'eau", correct: true },
            { text: "Dire que les autres ont triché même si ce n'est pas vrai", correct: false },
            { text: "Donner un coup de pied dans le ballon", correct: false }
        ]
    },
    {
        q: "Quel signe dans ton corps montre que la colère commence à monter ?",
        options: [
            { text: "Les poings se serrent et le cœur bat plus vite", correct: true },
            { text: "Les cheveux changent de couleur", correct: false },
            { text: "On a soudainement envie de dormir", correct: false }
        ]
    },
    {
        q: "Quand tu es trop fâché pour parler gentiment, quelle est une bonne idée ?",
        options: [
            { text: "Dire des mots blessants tout de suite", correct: false },
            { text: "Aller dans un coin calme quelques minutes avant de revenir discuter", correct: true },
            { text: "Claquer la porte très fort", correct: false }
        ]
    },
    {
        q: "Comment peux-tu exprimer ton désaccord sans blesser l'autre ?",
        options: [
            { text: "En utilisant le « Je » : « Je n'aime pas quand on fait ça »", correct: true },
            { text: "En pointant du doigt et en criant « C'est de ta faute ! »", correct: false },
            { text: "En boudant toute la journée", correct: false }
        ]
    },
    {
        q: "À la récré, deux amis veulent le même ballon. Quelle est la solution la plus juste ?",
        options: [
            { text: "Le cacher pour que personne ne l'ait", correct: false },
            { text: "Tirer chacun de son côté jusqu'à ce qu'il tombe", correct: false },
            { text: "Jouer ensemble ou faire roche-papier-ciseaux pour décider", correct: true }
        ]
    },
    {
        q: "Pourquoi est-il important de boire une gorgée d'eau ou de s'étirer quand on est frustré ?",
        options: [
            { text: "Ça aide le corps à relâcher la tension", correct: true },
            { text: "Ça fait disparaître les devoirs par magie", correct: false },
            { text: "Ça permet de crier plus fort", correct: false }
        ]
    },
    {
        q: "Si tu vois un ami qui a très chaud dans son thermomètre de colère, comment peux-tu l'aider ?",
        options: [
            { text: "Rire de lui parce qu'il est fâché", correct: false },
            { text: "Lui laisser un peu d'espace et lui proposer de respirer avec toi", correct: true },
            { text: "Lui dire de se dépêcher d'arrêter", correct: false }
        ]
    }
];

// --- Les 4 Moyens internes (toujours disponibles en soi, partout) ---
const INTERNAL_STRATEGIES_TNI = {
    breath: {
        id: 'breath',
        emoji: '🌬️',
        shortTitle: 'Respire 4-6',
        title: 'Respiration 4-6',
        desc: 'Inspire 4 s par le nez, expire 6 s doucement.',
        questions: [
            {
                q: "Pourquoi est-il utile de souffler doucement et longtemps (4-6) ?",
                options: [
                    { text: "Pour calmer mon cœur et mon corps", correct: true },
                    { text: "Pour crier plus fort ensuite", correct: false },
                    { text: "Pour retenir ma colère jusqu'à demain", correct: false }
                ]
            },
            {
                q: "Que peux-tu faire quand tu sens la colère monter très fort ?",
                options: [
                    { text: "Crier et taper du pied", correct: false },
                    { text: "Prendre 3 grandes respirations par le nez en expirant lentement", correct: true },
                    { text: "Lancer un objet", correct: false }
                ]
            },
            {
                q: "Si tu vois un ami qui a très chaud dans son thermomètre de colère, comment peux-tu l'aider ?",
                options: [
                    { text: "Rire de lui parce qu'il est fâché", correct: false },
                    { text: "Lui laisser un peu d'espace et lui proposer de respirer avec toi", correct: true },
                    { text: "Lui dire de se dépêcher d'arrêter", correct: false }
                ]
            }
        ]
    },
    pressure: {
        id: 'pressure',
        emoji: '🙏',
        shortTitle: 'Presse mains',
        title: 'Pression des mains',
        desc: 'Presse fort tes paumes 5 s puis relâche tes épaules.',
        questions: [
            {
                q: "À quoi sert de presser tes mains l'une contre l'autre puis de relâcher ?",
                options: [
                    { text: "À préparer mes poings à frapper", correct: false },
                    { text: "À relâcher la tension dans mon corps sans blesser personne", correct: true },
                    { text: "À montrer que je veux me battre", correct: false }
                ]
            },
            {
                q: "Quel signe dans ton corps montre que la colère commence à monter ?",
                options: [
                    { text: "Les poings se serrent et le cœur bat plus vite", correct: true },
                    { text: "Les cheveux changent de couleur", correct: false },
                    { text: "On a soudainement envie de dormir", correct: false }
                ]
            },
            {
                q: "Pourquoi est-il important de détendre ses épaules ou de s'étirer quand on est frustré ?",
                options: [
                    { text: "Ça aide les muscles et le corps à relâcher la tension", correct: true },
                    { text: "Ça fait disparaître les devoirs par magie", correct: false },
                    { text: "Ça permet de crier plus fort", correct: false }
                ]
            }
        ]
    },
    thought: {
        id: 'thought',
        emoji: '🧠',
        shortTitle: 'Pensée aidante',
        title: 'Pensée aidante',
        desc: 'Passe en Mode Détective (« Est-ce un accident ? ») ou utilise un Message « JE ».',
        questions: [
            {
                q: "Que fait le Mode Détective quand quelque chose te contrarie ?",
                options: [
                    { text: "Il vérifie si c'était un accident sans faire exprès", correct: true },
                    { text: "Il se venge tout de suite", correct: false },
                    { text: "Il accuse tout le monde autour de lui", correct: false }
                ]
            },
            {
                q: "Comment peux-tu exprimer ton désaccord sans blesser l'autre avec un Message « JE » ?",
                options: [
                    { text: "En pointant du doigt et en criant « C'est de ta faute ! »", correct: false },
                    { text: "En disant « Je n'aime pas quand on fait ça, j'ai besoin qu'on s'écoute »", correct: true },
                    { text: "En boudant toute la journée sans rien dire", correct: false }
                ]
            },
            {
                q: "Quelqu'un te bouscule par accident dans le corridor. Quelle est la meilleure réaction ?",
                options: [
                    { text: "Le pousser encore plus fort", correct: false },
                    { text: "Respirer un coup et vérifier si c'était un accident", correct: true },
                    { text: "L'insulter devant tout le monde", correct: false }
                ]
            },
            {
                q: "Quel est le meilleur moyen de régler une chicane avec un ami ?",
                options: [
                    { text: "Lui parler calmement avec le « Je » pour s'expliquer", correct: true },
                    { text: "Lui crier après", correct: false },
                    { text: "Ne plus jamais lui parler", correct: false }
                ]
            }
        ]
    },
    countdown: {
        id: 'countdown',
        emoji: '🔟',
        shortTitle: 'Compte 10→0',
        title: 'Décompte 10 → 0',
        desc: 'Compte lentement de 10 à 0 dans ta tête avant de réagir.',
        questions: [
            {
                q: "À quoi sert de compter lentement de 10 à 0 dans ta tête ?",
                options: [
                    { text: "À freiner ma réaction impulsive et faire baisser la pression", correct: true },
                    { text: "À trouver une insulte plus vite", correct: false },
                    { text: "À oublier complètement ce qu'on faisait", correct: false }
                ]
            },
            {
                q: "Tu viens de perdre une partie au ballon chasseur et tu es fâché. Que peux-tu faire ?",
                options: [
                    { text: "Dire que les autres ont triché même si ce n'est pas vrai", correct: false },
                    { text: "Compter jusqu'à 0, dire « bonne partie ! » et prendre une petite pause", correct: true },
                    { text: "Donner un coup de pied dans le ballon", correct: false }
                ]
            },
            {
                q: "À la récré, deux amis veulent le même ballon. Quelle est la solution la plus juste ?",
                options: [
                    { text: "Le cacher pour que personne ne l'ait", correct: false },
                    { text: "Tirer chacun de son côté jusqu'à ce qu'il tombe", correct: false },
                    { text: "Prendre le temps de s'arrêter, jouer ensemble ou faire roche-papier-ciseaux", correct: true }
                ]
            }
        ]
    }
};

// --- Les 5 Outils externes de la classe ---
const EXTERNAL_TOOLS_TNI = [
    {
        id: 'water',
        emoji: '💧',
        shortTitle: 'Eau',
        title: "Bouteille d'eau",
        shortHint: 'Gorgée fraîche',
        desc: "Boire une gorgée d'eau fraîche pour aider ton corps à relâcher la tension.",
        questions: [
            {
                q: "Pourquoi boire une gorgée d'eau peut-il t'aider quand tu es frustré ?",
                options: [
                    { text: "Ça offre une petite pause et aide mon corps à se rafraîchir", correct: true },
                    { text: "Ça fait disparaître mes devoirs par magie", correct: false },
                    { text: "Ça me donne le droit d'arroser les autres", correct: false }
                ]
            },
            {
                q: "Si tu es dehors dans la cour et que ta bouteille d'eau est restée en classe, que peux-tu utiliser ?",
                options: [
                    { text: "Un de mes moyens internes (respirer, presser mes mains, compter)", correct: true },
                    { text: "Rien du tout, je dois exploser de colère", correct: false },
                    { text: "Pousser quelqu'un pour rentrer en classe sans permission", correct: false }
                ]
            }
        ]
    },
    {
        id: 'tent',
        emoji: '⛺',
        shortTitle: 'Tente',
        title: 'Tente Coin Calme',
        shortHint: 'Pause au calme',
        desc: "Aller quelques minutes au coin calme, à l'abri du bruit, avant de revenir discuter.",
        questions: [
            {
                q: "Quand tu es trop fâché pour parler gentiment, pourquoi la tente du coin calme est-elle utile ?",
                options: [
                    { text: "Pour s'isoler quelques minutes au calme avant de revenir discuter", correct: true },
                    { text: "Pour faire semblant que le problème n'existe pas pour toujours", correct: false },
                    { text: "Pour crier plus fort à l'intérieur", correct: false }
                ]
            },
            {
                q: "Si un numéro de math est trop difficile et que tu sors du coin calme, que peux-tu faire ?",
                options: [
                    { text: "Tout chiffonner et jeter ma feuille", correct: false },
                    { text: "Demander calmement de l'aide à mon enseignant ou mon enseignante", correct: true },
                    { text: "Faire une grosse crise de colère", correct: false }
                ]
            }
        ]
    },
    {
        id: 'bike',
        emoji: '🚲',
        shortTitle: 'Vélo rouge',
        title: 'Vélo rouge',
        shortHint: "Libérer l'énergie",
        desc: "Pédaler tranquillement pour évacuer le trop-plein d'énergie sans blesser personne.",
        questions: [
            {
                q: "À quoi sert le vélo stationnaire en classe quand la colère te donne trop d'énergie ?",
                options: [
                    { text: "À dépenser l'énergie de la colère en sécurité sur place", correct: true },
                    { text: "À faire la course contre les autres élèves dans l'allée", correct: false },
                    { text: "À éviter de faire ses travaux toute la journée", correct: false }
                ]
            },
            {
                q: "Si un autre élève utilise déjà le vélo rouge, quelle est la meilleure réaction ?",
                options: [
                    { text: "Le pousser pour prendre sa place", correct: false },
                    { text: "Utiliser un moyen interne en attendant ou choisir un autre outil libre", correct: true },
                    { text: "Taper du pied jusqu'à ce qu'il descende", correct: false }
                ]
            }
        ]
    },
    {
        id: 'sensory',
        emoji: '🧸',
        shortTitle: 'Sensoriel',
        title: 'Objet sensoriel',
        shortHint: 'Apaiser ses mains',
        desc: 'Manipuler un objet calmant dans tes mains pour relâcher la tension.',
        questions: [
            {
                q: "Comment un objet sensoriel (balle anti-stress, objet doux) aide-t-il tes mains quand tu es tendu ?",
                options: [
                    { text: "Il occupe mes mains calmement au lieu de serrer les poings ou lancer quelque chose", correct: true },
                    { text: "Il sert à être lancé au plafond quand on est fâché", correct: false },
                    { text: "Il règle les chicanes tout seul sans parler", correct: false }
                ]
            },
            {
                q: "Quelle est la différence entre un outil externe (objet sensoriel) et un moyen interne (respiration) ?",
                options: [
                    { text: "L'outil externe dépend d'un objet de la classe, tandis que le moyen interne est toujours en moi", correct: true },
                    { text: "L'objet sensoriel ne sert jamais à se calmer", correct: false },
                    { text: "Le moyen interne doit rester rangé dans mon pupitre", correct: false }
                ]
            }
        ]
    },
    {
        id: 'lizard',
        emoji: '🦎',
        shortTitle: 'Lézard lourd',
        title: 'Lézard lourd',
        shortHint: 'Poids rassurant',
        desc: 'Poser le lézard lourd sur tes épaules ou tes genoux pour sentir un poids rassurant.',
        questions: [
            {
                q: "Pourquoi poser un lézard lourd sur ses épaules ou ses genoux aide-t-il à se calmer ?",
                options: [
                    { text: "Le poids doux aide mon corps à se sentir rassuré et à relâcher les épaules", correct: true },
                    { text: "Parce qu'on peut le lancer sur ses coéquipiers", correct: false },
                    { text: "Parce qu'il fait beaucoup de bruit en classe", correct: false }
                ]
            },
            {
                q: "Quelle bonne habitude dois-tu garder quand tu utilises le lézard lourd en classe ?",
                options: [
                    { text: "Le laisser traîner par terre dans l'allée", correct: false },
                    { text: "Prendre une courte pause calme puis le ranger à sa place après usage", correct: true },
                    { text: "Le cacher dans le casier d'un ami", correct: false }
                ]
            }
        ]
    }
];

// --- Prise de conscience de la colère (déclenchée à ≥ 70°) ---
const ANGER_AWARENESS_QUESTIONS = [
    {
        question: "Comment sais-tu que tu es fâché(e) en ce moment ?",
        options: [
            { text: "Mon corps m'envoie des signaux (cœur rapide, joues chaudes, poings serrés)", correct: true },
            { text: "Parce qu'il pleut dehors", correct: false },
            { text: "Parce que j'ai très envie de dormir", correct: false }
        ]
    },
    {
        question: "Que dois-tu faire quand tu remarques que tu es fâché(e) ?",
        options: [
            { text: "Reconnaître ma colère et utiliser un moyen pour me calmer", correct: true },
            { text: "Ignorer les signaux et crier encore plus fort", correct: false },
            { text: "Casser des objets autour de moi", correct: false }
        ]
    },
    {
        question: "Est-ce que c'est normal de ressentir de la colère ?",
        options: [
            { text: "Oui, l'important est de la reconnaître pour pouvoir se calmer", correct: true },
            { text: "Non, je n'ai jamais le droit d'être fâché(e)", correct: false },
            { text: "Oui, et je dois blesser les autres quand ça arrive", correct: false }
        ]
    }
];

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

// ─────────────────────────────────────────────────────────────────────────────
// YOUR PORTFOLIO. This is the only file to edit when you add or change a project.
//
// 1. Make the web files:   npm run add-video -- "my reel.mp4" my-reel --poster 4 --preview 2
// 2. Add a block below with slug: 'my-reel'.
//
// The order here is the order on the site. The first 6 show before "Show all".
// ring: true   puts the clip in the 3D ring at the top (10 to 12 clips look best)
// wide: true   for 16:9 videos
// ─────────────────────────────────────────────────────────────────────────────
import type { Lang } from '../i18n';

type Text = Record<Lang, string>;

export const categories = {
  'real-estate': { en: 'Real estate', fr: 'Immobilier', ar: 'عقارات' },
  medical: { en: 'Medical', fr: 'Médical', ar: 'طبي' },
  ai: { en: 'AI and animation', fr: 'IA et animation', ar: 'ذكاء اصطناعي وتحريك' },
  'talking-head': { en: 'Talking head', fr: 'Face caméra', ar: 'حديث للكاميرا' },
  education: { en: 'Education', fr: 'Éducation', ar: 'تعليم' },
} satisfies Record<string, Text>;

export type Category = keyof typeof categories;

export interface Project {
  slug: string;
  categories: Category[];
  title: Text;
  description: Text;
  ring?: boolean;
  wide?: boolean;
}

export const projects: Project[] = [
  {
    slug: 'villa-without-limits', categories: ['real-estate'], ring: true,
    title: { en: 'A villa without limits', fr: 'Une villa sans limites', ar: 'فيلا بلا حدود' },
    description: {
      en: 'A presenter-led tour with drone shots, cut so every room opens the next one.',
      fr: 'Une visite guidée avec plans de drone, montée pour que chaque pièce ouvre sur la suivante.',
      ar: 'جولة مع مقدّمة ولقطات درون، بمونتاج يجعل كل غرفة تقود إلى التي تليها.',
    },
  },
  {
    slug: 'hba1c-explained', categories: ['medical', 'talking-head'], ring: true,
    title: { en: 'HbA1c, made clear', fr: 'L’HbA1c en clair', ar: 'السكر التراكمي ببساطة' },
    description: {
      en: 'Animated gauges and glass panels turn a lab result into something anyone can read.',
      fr: 'Des jauges animées et des panneaux de verre rendent un résultat d’analyse lisible par tous.',
      ar: 'مؤشرات متحركة ولوحات زجاجية تجعل نتيجة التحليل مفهومة للجميع.',
    },
  },
  {
    slug: 'palm-grove-villa', categories: ['real-estate'], ring: true,
    title: { en: 'Villa in the palms', fr: 'Villa dans les palmiers', ar: 'فيلا بين النخيل' },
    description: {
      en: 'Warm grading, moving titles and a walk through the house that never stops flowing.',
      fr: 'Étalonnage chaud, titres animés et une traversée de la maison sans temps mort.',
      ar: 'ألوان دافئة وعناوين متحركة وجولة داخل المنزل لا يتوقف إيقاعها.',
    },
  },
  {
    slug: 'gueliz-pink-set', categories: ['talking-head', 'real-estate'], ring: true,
    title: { en: 'Investing in Guéliz', fr: 'Investir à Guéliz', ar: 'الاستثمار في جليز' },
    description: {
      en: 'A property pitch in under 20 seconds, with images landing exactly on the words.',
      fr: 'Un argumentaire immobilier en moins de 20 secondes, où chaque image tombe pile sur le mot.',
      ar: 'عرض عقاري في أقل من 20 ثانية، وكل صورة تظهر مع كلمتها تماماً.',
    },
  },
  {
    slug: 'pcos-animated', categories: ['ai', 'medical'], ring: true,
    title: { en: 'PCOS, animated', fr: 'Le SOPK en animation', ar: 'تكيّس المبايض بالرسوم المتحركة' },
    description: {
      en: 'An illustrated character carries a sensitive topic from first symptoms to the right tests.',
      fr: 'Un personnage illustré accompagne un sujet sensible, des premiers symptômes aux bons examens.',
      ar: 'شخصية مرسومة تشرح موضوعاً حساساً، من الأعراض الأولى إلى التحاليل المناسبة.',
    },
  },
  {
    slug: 'missed-calls', categories: ['talking-head'], ring: true,
    title: { en: 'Missed calls, full tables', fr: 'Appels manqués, tables pleines', ar: 'مكالمات فائتة وطاولات محجوزة' },
    description: {
      en: 'An ad for a restaurant booking service, built around phone alerts and a live chat screen.',
      fr: 'Une pub pour un service de réservation de restaurant, rythmée par des alertes et un vrai fil de discussion.',
      ar: 'إعلان لخدمة حجز المطاعم، مبني على تنبيهات الهاتف وشاشة محادثة حية.',
    },
  },
  {
    slug: 'new-build-villa', categories: ['real-estate'], ring: true,
    title: { en: 'New villa, first look', fr: 'Villa neuve, premier regard', ar: 'فيلا جديدة، النظرة الأولى' },
    description: {
      en: 'Architecture first: clean lines, steady movement and titles that sit inside the space.',
      fr: 'L’architecture d’abord : lignes nettes, mouvements stables et titres intégrés à l’espace.',
      ar: 'العمارة أولاً: خطوط نظيفة وحركة ثابتة وعناوين مندمجة مع المكان.',
    },
  },
  {
    slug: 'types-of-anaesthesia', categories: ['ai', 'medical'], ring: true,
    title: { en: 'Afraid of anaesthesia?', fr: 'Peur de l’anesthésie ?', ar: 'خائف من التخدير؟' },
    description: {
      en: 'AI visuals, real theatre footage and body graphics explain the three types without the fear.',
      fr: 'Visuels IA, images de bloc et infographies expliquent les trois types, sans faire peur.',
      ar: 'صور بالذكاء الاصطناعي ولقطات حقيقية ورسوم للجسم تشرح الأنواع الثلاثة دون تخويف.',
    },
  },
  {
    slug: 'subscription-shop', categories: ['talking-head'], ring: true,
    title: { en: 'Subscription shop promo', fr: 'Promo boutique d’abonnements', ar: 'إعلان متجر اشتراكات' },
    description: {
      en: 'A direct-to-camera ad with bold price cards and two-language captions.',
      fr: 'Une pub face caméra avec des cartes de prix fortes et des sous-titres en deux langues.',
      ar: 'إعلان مباشر أمام الكاميرا مع بطاقات أسعار بارزة وترجمة بلغتين.',
    },
  },
  {
    slug: 'gueliz-blue-set', categories: ['talking-head', 'real-estate'], ring: true,
    title: { en: 'Investing in Guéliz, blue set', fr: 'Investir à Guéliz, décor bleu', ar: 'الاستثمار في جليز، الديكور الأزرق' },
    description: {
      en: 'The same pitch with a different mood, carried by a cool, cinematic grade.',
      fr: 'Le même message dans une autre ambiance, portée par un étalonnage froid et cinématographique.',
      ar: 'الرسالة نفسها بأجواء مختلفة وألوان باردة سينمائية.',
    },
  },
  {
    slug: 'laser-eye-surgery', categories: ['medical', 'talking-head'], ring: true,
    title: { en: 'Best season for laser surgery', fr: 'La bonne saison pour le laser', ar: 'أفضل وقت لليزر العيون' },
    description: {
      en: 'A patient’s question answered with icons, checklists and a clear finish.',
      fr: 'Une question de patient, une réponse en icônes, en listes et en clarté.',
      ar: 'سؤال من مريض وجواب بالأيقونات والقوائم وخلاصة واضحة.',
    },
  },
  {
    slug: 'breastfeeding-qa', categories: ['medical', 'talking-head'],
    title: { en: 'A doctor answers', fr: 'La docteure répond', ar: 'الطبيبة تجيب' },
    description: {
      en: 'Photo cards, illustrations and a comment thread keep a medical answer personal.',
      fr: 'Cartes photo, illustrations et fil de commentaires gardent la réponse médicale humaine.',
      ar: 'بطاقات صور ورسوم وتعليقات تجعل الجواب الطبي قريباً من الناس.',
    },
  },
  {
    slug: 'before-your-blood-test', categories: ['medical', 'talking-head'],
    title: { en: 'Before your blood test', fr: 'Avant votre prise de sang', ar: 'قبل تحليل الدم' },
    description: {
      en: 'Five tips with numbered titles and quick cutaways, easy to follow with the sound off.',
      fr: 'Cinq conseils numérotés et des inserts rapides, faciles à suivre même sans le son.',
      ar: 'خمس نصائح بعناوين مرقمة ولقطات سريعة، يسهل فهمها حتى دون صوت.',
    },
  },
  {
    slug: 'four-diabetes-tests', categories: ['ai', 'medical'],
    title: { en: 'Four tests for diabetics', fr: 'Quatre examens du diabète', ar: 'أربعة تحاليل لمرضى السكري' },
    description: {
      en: 'An animated doctor presents each test, with visuals appearing as they are named.',
      fr: 'Une docteure animée présente chaque examen, avec un visuel pour chaque mot clé.',
      ar: 'طبيبة متحركة تقدم كل تحليل مع صور تظهر عند ذكره.',
    },
  },
  {
    slug: 'inside-intensive-care', categories: ['ai', 'medical'],
    title: { en: 'Inside intensive care', fr: 'Au cœur de la réanimation', ar: 'داخل العناية المركزة' },
    description: {
      en: 'An animated doctor and small floating visuals that calm a stressful subject.',
      fr: 'Une docteure animée et de petits visuels flottants pour apaiser un sujet stressant.',
      ar: 'طبيبة متحركة وصور عائمة صغيرة تخفف من توتر الموضوع.',
    },
  },
  {
    slug: 'first-milk', categories: ['ai', 'medical'],
    title: { en: 'A newborn’s first milk', fr: 'Le premier lait', ar: 'الحليب الأول للمولود' },
    description: {
      en: 'Photorealistic AI scenes with a soft, golden look and layered captions.',
      fr: 'Des scènes IA photoréalistes, une lumière dorée et des sous-titres superposés.',
      ar: 'مشاهد واقعية بالذكاء الاصطناعي بلمسة ذهبية وترجمة متعددة الطبقات.',
    },
  },
  {
    slug: 'learn-a-language', categories: ['education', 'talking-head'],
    title: { en: 'Learn a new language', fr: 'Apprendre une langue', ar: 'تعلّم لغة جديدة' },
    description: {
      en: 'A course promo that moves between the presenter and real classrooms.',
      fr: 'Une promo de cours qui alterne entre le présentateur et de vraies classes.',
      ar: 'إعلان دورات يتنقل بين المقدم وقاعات الدرس الحقيقية.',
    },
  },
  {
    slug: 'german-course', categories: ['education', 'talking-head'],
    title: { en: 'German from zero', fr: 'L’allemand pas à pas', ar: 'الألمانية خطوة بخطوة' },
    description: {
      en: 'The dream first, then the offer: classroom shots, course length and animated prices.',
      fr: 'Le rêve d’abord, l’offre ensuite : images de classe, durée et prix animés.',
      ar: 'الحلم أولاً ثم العرض: لقطات من القسم ومدة الدورة وأسعار متحركة.',
    },
  },
  {
    slug: 'after-summer', categories: ['education', 'talking-head'],
    title: { en: 'Summer is over', fr: 'L’été est fini', ar: 'انتهى الصيف' },
    description: {
      en: 'A back-to-school reel with quick inserts and burnt-film transitions.',
      fr: 'Un reel de rentrée, avec inserts rapides et transitions façon pellicule brûlée.',
      ar: 'ريل للعودة إلى المدرسة بلقطات سريعة وانتقالات تشبه احتراق الفيلم.',
    },
  },
  {
    slug: 'study-smarter', categories: ['education', 'talking-head'],
    title: { en: 'Study smarter', fr: 'Réviser autrement', ar: 'ادرس بذكاء' },
    description: {
      en: 'Icons and highlighted keywords give a study-method talk a steady pace.',
      fr: 'Icônes et mots clés surlignés donnent du rythme à une vidéo de méthode.',
      ar: 'أيقونات وكلمات بارزة تعطي إيقاعاً لحديث عن طرق الدراسة.',
    },
  },
  {
    slug: 'exam-season', categories: ['education', 'talking-head'],
    title: { en: 'Ready for exam day', fr: 'Prêt pour l’examen', ar: 'جاهز ليوم الامتحان' },
    description: {
      en: 'Two characters, one choice, and colour-washed transitions between ideas.',
      fr: 'Deux personnages, un choix, et des transitions colorées entre les idées.',
      ar: 'شخصيتان وخيار واحد وانتقالات ملونة بين الأفكار.',
    },
  },
  {
    slug: 'baccalaureate-programme', categories: ['education', 'talking-head'],
    title: { en: 'A plan for every student', fr: 'Un programme pour chacun', ar: 'برنامج لكل تلميذ' },
    description: {
      en: 'A clear programme announcement with highlighted levels and classroom footage.',
      fr: 'Une annonce de programme claire, avec niveaux mis en avant et images de classe.',
      ar: 'إعلان واضح عن البرنامج مع إبراز المستويات ولقطات من القسم.',
    },
  },
];

export const media = (slug: string) => ({
  full: `/media/${slug}/full.mp4`,
  preview: `/media/${slug}/preview.mp4`,
  poster: `/media/${slug}/poster.webp`,
  posterSmall: `/media/${slug}/poster-sm.webp`,
});

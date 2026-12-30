// Every word on the site, in both languages.
export type Lang = 'en' | 'ar'
export const IDS = ['lagoon', 'jeddah', 'khulays', 'vehicles', 'workings'] as const
export type ProjectId = (typeof IDS)[number]
export const LINKEDIN = 'https://www.linkedin.com/in/mohammed-abu-helayel-60455024a/'
export const DASHBOARD = 'https://www.arcgis.com/apps/dashboards/0be25e336f0d47808044f98d3e1f3567', STORY = 'https://storymaps.arcgis.com/stories/993d9381ea244d43880c22b1adbab508'
/** Where each project starts on the main page. */
export const ANCHOR: Record<ProjectId, string> = { lagoon: 'islands', jeddah: 'jeddah', khulays: 'khulays', vehicles: 'road', workings: 'workings' }
export const FNU = [2.55, 1.33, 2.76, 2.2, 2.33, 2.93, 2.1, 2.86, 2.54, 2.78]

export type Project = { name: string; title: string; when: string; role: string; tools: string; intro: string; facts: [string, string][]; parts: [string, string][]; captions: string[] }
export type Words = {
  name: string; title: string; about: string; description: string
  nav: { about: string; projects: string; skills: string; contact: string; other: string; main: string }
  hero: string; hi: string; me: string[]; scroll: string; loading: string; waiting: string
  labels: { here: string; shura: string; stopped: string; seconds: string; jeddah: string }
  islands: { h: string; p: string; slider: string }; lagoon: { h: string; p: string; unit: string; clear: string; cloudy: string; list: string }
  jeddah: { h: string; p: string; fuel: string; charging: string; both: string; dashboard: string; story: string }
  khulays: { h: string; p: string; slider: string; old: string; now: string; farms: string; wells: string }
  road: { h: string; p: string; note: string }; workings: { h: string; p: string }
  skills: { h: string; list: [string, string][] }; contact: { h: string; linkedin: string; credits: string }
  more: string; back: string; next: string; role: string; tools: string; when: string; see: string
  projects: Record<ProjectId, Project>
}

const en: Words = {
  name: 'Mohammed Abu\u00a0Helayel', title: 'Mohammed Abu Helayel', about: 'About', description: 'Geomatics engineering student in Jeddah. Maps and tools from satellite images, field surveys and video.',
  nav: { about: 'About', projects: 'Projects', skills: 'Skills', contact: 'Contact', other: 'العربية', main: 'Main' },
  hero: 'Geomatics engineering student in Jeddah. I turn satellite images, field surveys and video into maps and working tools.',
  hi: "Hi, I'm Mohammed",
  me: ['I study Geomatics Engineering at King Abdulaziz University and expect to graduate in 2028. In summer 2026 I was a surveying intern at Yasser AlOqbi Engineering Consultants, mapping buildings and roads in Jeddah.', 'I like the whole job: collecting data in the field, working out what it says, and building something people can explore. I speak Arabic and English natively.'],
  scroll: "Scroll down and I'll take you to my projects.", loading: 'Loading the 3D view', waiting: 'The next place is still loading',
  labels: { here: "I'm here", shura: 'Shura Island', stopped: 'Stopped', seconds: 's', jeddah: 'Jeddah' },
  islands: { h: 'Watch an island get built', p: "Shura Island, on Saudi Arabia's Red Sea coast, seen by Sentinel-2 in March 2017 and March 2026.", slider: 'Move Shura Island from 2017 to 2026' },
  lagoon: { h: 'Did all that building cloud the lagoon?', p: "With a teammate, I studied ten years of satellite images of the Al Wajh Lagoon. The deep water stayed fairly clear. The changes were smaller than the method's own uncertainty, so they can't be pinned on construction.", unit: 'FNU', clear: 'Clearer', cloudy: 'Cloudier', list: 'Median turbidity in FNU' },
  jeddah: { h: 'Every beam is a station we visited', p: 'I led data collection for 545 fuel and charging stations across 156 Jeddah neighborhoods, with a team of 13. The tall beams can charge an electric car. Only 5% could.', fuel: 'Fuel', charging: 'Charging', both: 'Both', dashboard: 'Open the dashboard', story: 'Read the story map' },
  khulays: { h: 'Khulays, 1970 and 2026', p: "I digitized a 1970 map of the Khulays area, down to its buildings, trees and wells, and compared it with today's OpenStreetMap. The new roads stand out, and so do the gaps in the open data.", slider: 'Move Khulays from 1970 to 2026', old: 'Roads and buildings in 1970', now: 'Roads in 2026', farms: 'Farms and trees', wells: 'Wells' },
  road: { h: 'One of these cars has stopped', p: 'I worked on a Python program that follows every vehicle in campus camera footage and saves evidence when one stands still for five seconds. On a one-hour test with 250 hand-labelled vehicles, it missed three.', note: 'This road is a drawing. The real footage stays private.' },
  workings: { h: 'Workings, an app that shows how geomatics works', p: "A Windows app I'm building in Godot, with 13 topics you can watch, try and break. This is one of the real laser scans inside it: Madison Square, New York." },
  skills: { h: 'What I work with', list: [['GIS and mapping', 'ArcGIS Pro, ArcGIS Online, StoryMaps, QGIS, Survey123'], ['Remote sensing', 'Google Earth Engine, Sentinel-2, ACOLITE, ENVI'], ['Drawing and surveying', 'AutoCAD, Fulcrum, field surveys, technical reports'], ['Code', 'Python, Jupyter, YOLOv8, OpenCV, LaTeX']] },
  contact: { h: 'Have something that needs mapping?', linkedin: 'Message me on LinkedIn', credits: 'Contains modified Copernicus Sentinel data 2017 to 2026. Depths from the Allen Coral Atlas. Modern Khulays roads © OpenStreetMap contributors. Laser scan from USGS, Earth from NASA. Station positions redrawn from our survey poster. Heights are exaggerated.' },
  more: 'More about this project', back: 'Back to the site', next: 'Next project', role: 'My part', tools: 'Tools', when: 'When', see: 'See it in 3D',
  projects: {
    lagoon: {
      name: 'Al Wajh Lagoon', title: 'Ten years of water clarity in the Al Wajh Lagoon', when: '2026, King Abdulaziz University', role: 'Two-person study. I helped choose the images and set the rules for which pixels to trust.', tools: 'Sentinel-2, ACOLITE, Google Earth Engine, Python',
      intro: 'Resorts and a bridge went up inside a large Red Sea lagoon. We asked whether satellites could see the water getting cloudier.',
      facts: [['10', 'years of images, 2017 to 2026'], ['30', 'image dates used'], ['3', 'years before the main works, to compare against']],
      parts: [['The problem', 'Building near the sea can stir up sediment. Nobody can go back and measure the water of 2017, but Sentinel-2 photographed it every few days.'], ['What we did', 'We used three clear dates from every March and April, so each year is compared with the same season. We corrected for haze and sun glare, turned red light into a turbidity value, and removed shallow water, where a bright seabed can pass for cloudy water.'], ['What we found', 'The deep water stayed fairly clear every year. Compared with the years before the main works, the later changes were small.'], ['What it can\'t tell you', 'There were no water samples to check against, only the deeper water could be measured, and the changes are smaller than the method\'s uncertainty. The pictures show change over time, not its cause.']],
      captions: ['One map per year, 2017 to 2026. Blue is clearer, red is cloudier.', 'Typical turbidity of the deep water each spring, in FNU. Higher is cloudier.'],
    },
    jeddah: {
      name: 'Jeddah stations', title: 'Mapping fuel and charging stations across Jeddah', when: '2026, King Abdulaziz University', role: 'I led data collection for a team of 13.', tools: 'Survey123, ArcGIS Pro, ArcGIS Online, StoryMaps, Canva',
      intro: 'Gasoline 98 only recently reached Jeddah, and few stations can charge an electric car. We went out to record who offers what, and where.',
      facts: [['545', 'stations surveyed'], ['156', 'neighborhoods covered'], ['13', 'people on the team']],
      parts: [['The problem', 'If you drive an electric car or need a certain fuel, it helps to know which stations have it. We wanted that on one map, collected first-hand.'], ['What we did', 'We built a phone form in Survey123 and visited stations across the city, recording fuel types, chargers and services. Then we mapped the results in ArcGIS Pro.'], ['What we made', 'A live dashboard, a story map, a large printed poster and a short video, so the same data works for a quick look or a long read.'], ['What it can\'t tell you', 'These are the stations we surveyed, not a full list of every station in Jeddah, and the raw answers weren\'t cleaned before mapping.']],
      captions: ['Each dot is a surveyed station: orange for fuel, green for charging, blue for both.', 'Share of surveyed stations that offered each service.'],
    },
    khulays: {
      name: 'Khulays', title: 'Khulays, five decades apart', when: '2026, King Abdulaziz University', role: 'I digitized the 1970 map and compared it with today.', tools: 'ArcGIS Pro, StoryMaps, OpenStreetMap',
      intro: 'A paper map from 1970 shows the Khulays area as it was: farms, wells, scattered houses and tracks. I turned it into data and set it against 2026.',
      facts: [['1970', 'the map I digitized'], ['2026', 'the OpenStreetMap data I compared it with'], ['3D', 'terrain here, built from contour lines']],
      parts: [['The problem', 'Old maps hold information that exists nowhere else, but a scan can\'t be measured or compared until someone turns it into data.'], ['What I did', 'I placed the scanned map in its real coordinates and traced its roads, buildings, trees, wells and farmland, layer by layer. Then I overlaid today\'s OpenStreetMap.'], ['What I found', 'The road network has grown a lot. OpenStreetMap also has clear gaps here, so in places the 1970 map shows more than the modern one.'], ['What it can\'t tell you', 'Something missing from OpenStreetMap may still exist on the ground. The comparison shows what each map recorded.']],
      captions: ['Roads and farmland on the 1970 map', 'Roads in OpenStreetMap, 2026'],
    },
    vehicles: {
      name: 'Stopped vehicles', title: 'Finding stopped vehicles in camera footage', when: '2026, King Abdulaziz University', role: 'I worked on the program and its testing.', tools: 'Python, YOLOv8, DeepSORT, OpenCV',
      intro: 'A car stopped in a lane is a hazard, and nobody can watch every camera all day. This program watches for them.',
      facts: [['250', 'vehicles labelled by hand to test it'], ['3', 'of them missed'], ['5 s', 'standing still before it raises an alert']],
      parts: [['The problem', 'Security teams record hours of road video, but someone has to notice when a vehicle stops where it shouldn\'t.'], ['How it works', 'The program finds the vehicles in each frame, gives each one an identity, and follows it. When one stands still in the lane for about five seconds, it saves a picture and a short clip.'], ['How well it works', 'On one hour of daytime footage it missed three of 250 vehicles. Its main weakness is losing track of who is who, which can raise the same alert twice.'], ['What it can\'t do yet', 'It doesn\'t run in real time, and it hasn\'t been tested at night. It gives a person evidence to review; it doesn\'t decide who is at fault.']],
      captions: ['Find each vehicle', 'Follow it from frame to frame', 'Measure how fast it moves', 'Count while it stands still', 'Save the evidence'],
    },
    workings: {
      name: 'Workings', title: 'Workings, an app about how geomatics works', when: '2026, still in progress', role: 'My idea and direction, built with AI coding tools.', tools: 'Godot, real public datasets',
      intro: 'Some ideas are hard to learn from a page. Workings lets you watch them move, change them, and see what breaks.',
      facts: [['13', 'topics so far'], ['329', 'short steps'], ['6', 'fields, from geodesy to algorithms']],
      parts: [['The problem', 'Lectures show a formula and a still picture. Things like map projections, positioning and laser scanning make more sense when you can move them.'], ['What it does', 'Each topic explains an idea step by step, with a moving picture beside the proper terms and formulas. You can watch it, try it yourself, or break it on purpose.'], ['What\'s inside', 'Real data where possible: a laser scan of Madison Square, a model of Earth\'s gravity, and satellite images.'], ['Where it stands', 'I\'m still working on it, so there\'s no download yet.']],
      captions: ['A street built up by a laser scanner on a moving car', 'The shape of sea level, exaggerated so you can see it', 'A mountain drawn with contour lines'],
    },
  },
}

const ar: Words = {
  name: 'محمد أبو\u00a0هليل',
  title: 'محمد أبو هليل',
  about: 'نبذة عني',
  description: 'طالب هندسة جيوماتكس في جدة. أستخدم صور الأقمار الصناعية وبيانات المسح الميداني ومقاطع الفيديو لإعداد الخرائط وتطوير الأدوات.',
  nav: {
    about: 'نبذة عني',
    projects: 'مشاريعي',
    skills: 'مهاراتي',
    contact: 'تواصل معي',
    other: 'English',
    main: 'القائمة الرئيسية',
  },
  hero: 'طالب هندسة جيوماتكس في جدة. أحوّل صور الأقمار الصناعية وبيانات المسح الميداني ومقاطع الفيديو إلى خرائط وأدوات عملية.',
  hi: 'أهلًا، أنا محمد',
  me: ['أدرس هندسة الجيوماتكس في جامعة الملك عبدالعزيز، وأتوقع التخرج عام 2028. خلال صيف 2026، تدربت في مجال المساحة لدى شركة ياسر العقبي للاستشارات المهنية، وعملت على إعداد خرائط للمباني والطرق في جدة.', 'أستمتع بكل مراحل العمل، من جمع البيانات ميدانيًا وتحليلها إلى عرض النتائج بطريقة تتيح للآخرين استكشافها بأنفسهم. والعربية والإنجليزية لغتاي الأم.'],
  scroll: 'مرّر للأسفل لاستكشاف مشاريعي.',
  loading: 'جارٍ تحميل المشهد ثلاثي الأبعاد',
  waiting: 'جارٍ تحميل الموقع التالي',
  labels: {
    here: 'أنا هنا',
    shura: 'جزيرة شورى',
    stopped: 'مدة التوقف',
    seconds: 'ث',
    jeddah: 'جدة',
  },
  islands: {
    h: 'شاهد كيف تغيّرت جزيرة شورى',
    p: 'صورتان التقطهما القمر الصناعي Sentinel-2 لجزيرة شورى على ساحل البحر الأحمر في السعودية، في مارس 2017 ومارس 2026.',
    slider: 'حرّك المؤشر لمقارنة جزيرة شورى بين عامي 2017 و2026',
  },
  lagoon: {
    h: 'هل زادت أعمال الإنشاء من عكارة المياه؟',
    p: 'حلّلت مع زميل لي صورًا فضائية لبحيرة الوجه تغطي عشر سنوات. حافظت المياه العميقة على صفائها نسبيًا، وكانت التغيرات المرصودة أقل من مستوى عدم اليقين في طريقة القياس، لذلك لم نتمكن من نسبها إلى أعمال الإنشاء.',
    unit: 'FNU',
    clear: 'أكثر صفاءً',
    cloudy: 'أكثر عكارة',
    list: 'القيمة الوسيطة للعكارة (FNU)',
  },
  jeddah: {
    h: 'كل شعاع يمثّل محطة زرناها',
    p: 'قدت أعمال جمع البيانات ضمن فريق من 13 شخصًا، وشمل المسح 545 محطة وقود وشحن في 156 حيًا بجدة. تمثّل الأشعة المرتفعة المحطات التي توفّر شحن السيارات الكهربائية، ولم تتجاوز نسبتها 5%.',
    fuel: 'وقود',
    charging: 'شحن كهربائي',
    both: 'وقود وشحن',
    dashboard: 'عرض لوحة المعلومات',
    story: 'استعرض الخريطة القصصية',
  },
  khulays: {
    h: 'خليص بين عامي 1970 و2026',
    p: 'رقمنت خريطة لمنطقة خليص تعود إلى عام 1970، بما فيها من مبانٍ وأشجار وآبار، ثم قارنتها ببيانات OpenStreetMap الحالية. أظهرت المقارنة توسّع شبكة الطرق، وكشفت أيضًا عن نقص في تغطية البيانات المفتوحة للمنطقة.',
    slider: 'حرّك المؤشر لمقارنة خليص بين عامي 1970 و2026',
    old: 'الطرق والمباني عام 1970',
    now: 'الطرق عام 2026',
    farms: 'المزارع والأشجار',
    wells: 'الآبار',
  },
  road: {
    h: 'إحدى هذه السيارات توقفت',
    p: 'شاركت في تطوير برنامج بلغة Python يتتبّع المركبات في تسجيلات كاميرات الجامعة، ويوثّق أي توقف يستمر خمس ثوانٍ. اختبرناه على تسجيل مدته ساعة، حدّدنا فيه 250 مركبة يدويًا، ولم يرصد البرنامج ثلاثًا منها.',
    note: 'هذا رسم توضيحي للطريق. حفاظًا على الخصوصية، لا تُعرض التسجيلات الأصلية.',
  },
  workings: {
    h: 'Workings، تطبيق يشرح الجيوماتكس بالتجربة',
    p: 'أطوّر باستخدام Godot تطبيقًا لنظام Windows يضم 13 موضوعًا تفاعليًا. يمكنك مشاهدة الشرح وتجربة المفاهيم بنفسك واختبار حدودها. وما تراه هنا مسح ليزري حقيقي لميدان ماديسون في نيويورك، وهو أحد الأمثلة داخل التطبيق.',
  },
  skills: {
    h: 'مهاراتي وأدواتي',
    list: [
      ['نظم المعلومات الجغرافية وإعداد الخرائط', 'ArcGIS Pro، ArcGIS Online، StoryMaps، QGIS، Survey123'],
      ['الاستشعار عن بُعد', 'Google Earth Engine، Sentinel-2، ACOLITE، ENVI'],
      ['الرسم الهندسي والأعمال المساحية', 'AutoCAD، Fulcrum، المسح الميداني، إعداد التقارير الفنية'],
      ['البرمجة', 'Python، Jupyter، YOLOv8، OpenCV، LaTeX'],
    ],
  },
  contact: {
    h: 'لديك مشروع يحتاج إلى خرائط؟',
    linkedin: 'راسلني عبر LinkedIn',
    credits: 'يتضمن الموقع بيانات معدّلة من Copernicus Sentinel للأعوام 2017–2026. بيانات الأعماق من Allen Coral Atlas. بيانات الطرق الحديثة في خليص © مساهمو OpenStreetMap. المسح الليزري من USGS، وصورة الأرض من NASA. أُعيد رسم مواقع المحطات بالاستناد إلى ملصق مشروعنا الميداني. ضُخّمت الارتفاعات لأغراض العرض.',
  },
  more: 'تفاصيل المشروع',
  back: 'العودة إلى الموقع',
  next: 'المشروع التالي',
  role: 'دوري في المشروع',
  tools: 'الأدوات المستخدمة',
  when: 'تاريخ المشروع',
  see: 'عرض ثلاثي الأبعاد',
  projects: {
    lagoon: {
      name: 'بحيرة الوجه',
      title: 'رصد صفاء مياه بحيرة الوجه على مدى عشر سنوات',
      when: '2026، جامعة الملك عبدالعزيز',
      role: 'أجريت الدراسة مع زميل لي، وشاركت في اختيار المرئيات الفضائية ووضع معايير تحديد البكسلات المناسبة للتحليل.',
      tools: 'Sentinel-2، ACOLITE، Google Earth Engine، Python',
      intro: 'مع إنشاء منتجعات وجسر في بحيرة الوجه على ساحل البحر الأحمر، تساءلنا إن كان بالإمكان رصد زيادة في عكارة المياه باستخدام صور الأقمار الصناعية.',
      facts: [
        ['10', 'سنوات من المرئيات الفضائية، من 2017 إلى 2026'],
        ['30', 'تاريخًا مختلفًا لالتقاط المرئيات'],
        ['3', 'سنوات سبقت أعمال الإنشاء الرئيسية، اعتمدناها مرجعًا للمقارنة'],
      ],
      parts: [
        ['التحدي', 'قد تتسبب أعمال الإنشاء بالقرب من البحر في إثارة الرواسب وزيادة عكارة المياه. ورغم تعذّر قياس عكارة المياه ميدانيًا بأثر رجعي لعام 2017، فإن صور Sentinel-2 توثّق حالة المنطقة كل بضعة أيام منذ ذلك الحين.'],
        ['منهجية العمل', 'اخترنا مرئيات صافية من ثلاثة تواريخ خلال شهري مارس وأبريل من كل عام، لضمان المقارنة في الموسم نفسه. صحّحنا تأثير الضباب الجوي وانعكاس أشعة الشمس على سطح الماء، ثم قدّرنا العكارة باستخدام الانعكاسية في النطاق الأحمر. واستبعدنا المياه الضحلة لأن انعكاس الضوء عن القاع قد يوحي بارتفاع العكارة.'],
        ['النتائج', 'حافظت المياه العميقة على صفائها نسبيًا طوال فترة الدراسة. وكانت التغيرات في العكارة محدودة مقارنة بالسنوات التي سبقت أعمال الإنشاء الرئيسية.'],
        ['حدود الدراسة', 'لم تتوفر عينات ميدانية للتحقق من النتائج، واقتصر القياس على المياه العميقة. كما كانت التغيرات المرصودة أقل من مستوى عدم اليقين في طريقة القياس. لذا أمكننا تتبّع التغيرات بمرور الوقت دون تحديد أسبابها.'],
      ],
      captions: ['خريطة لكل عام من 2017 إلى 2026. يشير الأزرق إلى المياه الأكثر صفاءً، والأحمر إلى المياه الأكثر عكارة.', 'مستوى عكارة المياه العميقة في ربيع كل عام بوحدة FNU. كلما ارتفعت القيمة زادت العكارة.'],
    },
    jeddah: {
      name: 'محطات جدة',
      title: 'حصر محطات الوقود والشحن الكهربائي في جدة وإعداد خرائطها',
      when: '2026، جامعة الملك عبدالعزيز',
      role: 'قدت أعمال جمع البيانات ضمن فريق مكوّن من 13 شخصًا.',
      tools: 'Survey123، ArcGIS Pro، ArcGIS Online، StoryMaps، Canva',
      intro: 'مع توفّر بنزين 98 مؤخرًا في جدة، وقلة المحطات التي تتيح شحن السيارات الكهربائية، أجرينا مسحًا ميدانيًا لتحديد مواقع المحطات وتوثيق ما تقدّمه من خدمات.',
      facts: [
        ['545', 'محطة شملها المسح'],
        ['156', 'حيًا شمله المسح'],
        ['13', 'عضوًا في الفريق'],
      ],
      parts: [
        ['التحدي', 'يحتاج السائق إلى معرفة أقرب المحطات التي توفّر نوع الوقود المناسب لسيارته أو خدمة الشحن الكهربائي. لذلك أردنا جمع هذه المعلومات ميدانيًا وعرضها على خريطة واحدة.'],
        ['منهجية العمل', 'صمّمنا استمارة ميدانية على الجوال باستخدام Survey123، وزرنا المحطات في أنحاء جدة لتسجيل أنواع الوقود والشواحن والخدمات المتاحة. ثم أعددنا خرائط النتائج باستخدام ArcGIS Pro.'],
        ['مخرجات المشروع', 'أعددنا لوحة معلومات تفاعلية، وخريطة قصصية، وملصقًا مطبوعًا كبير الحجم، ومقطع فيديو قصيرًا، ليتمكن المهتمون من الاطلاع على أبرز النتائج أو استكشاف التفاصيل.'],
        ['حدود المسح', 'تقتصر النتائج على المحطات التي شملها المسح، وقد توجد محطات أخرى في جدة لم نزرها. كما استخدمنا البيانات الميدانية بصورتها الأولية دون تنقيحها قبل إعداد الخرائط.'],
      ],
      captions: ['تمثّل كل نقطة محطة شملها المسح. البرتقالي للوقود، والأخضر للشحن الكهربائي، والأزرق للخدمتين معًا.', 'نسبة المحطات التي توفّر كل خدمة من إجمالي المحطات التي شملها المسح.'],
    },
    khulays: {
      name: 'خليص',
      title: 'خليص بعد خمسة عقود',
      when: '2026، جامعة الملك عبدالعزيز',
      role: 'رقمنت خريطة عام 1970 وقارنتها بالبيانات المكانية الحالية.',
      tools: 'ArcGIS Pro، StoryMaps، OpenStreetMap',
      intro: 'توثّق خريطة ورقية من عام 1970 ملامح منطقة خليص آنذاك، من مزارع وآبار ومنازل متفرقة ومسارات. حوّلت معالم الخريطة إلى بيانات مكانية وقارنتها ببيانات عام 2026.',
      facts: [
        ['1970', 'سنة الخريطة التي رقمنتها'],
        ['2026', 'سنة بيانات OpenStreetMap المستخدمة في المقارنة'],
        ['3D', 'نموذج للتضاريس مبني من خطوط الكنتور'],
      ],
      parts: [
        ['التحدي', 'تحتفظ الخرائط القديمة بمعلومات قد لا تتوفر في أي مصدر آخر. ولإجراء القياسات والمقارنات المكانية، كان عليّ تحويل معالم الخريطة الممسوحة ضوئيًا إلى بيانات رقمية.'],
        ['منهجية العمل', 'أجريت الإسناد الجغرافي للخريطة الممسوحة ضوئيًا، ثم رقمنت الطرق والمباني والأشجار والآبار والأراضي الزراعية في طبقات منفصلة. بعد ذلك، طابقت هذه الطبقات مع بيانات OpenStreetMap الحالية للمقارنة.'],
        ['النتائج', 'توسّعت شبكة الطرق بشكل ملحوظ. ولاحظت أيضًا نقصًا واضحًا في بيانات OpenStreetMap للمنطقة، حتى إن خريطة عام 1970 تعرض تفاصيل أكثر في بعض المواقع.'],
        ['حدود المقارنة', 'غياب أحد المعالم عن OpenStreetMap لا يعني بالضرورة اختفاءه على أرض الواقع. فالمقارنة تقتصر على المعالم الموثّقة في كل خريطة.'],
      ],
      captions: ['الطرق والأراضي الزراعية في خريطة عام 1970', 'شبكة الطرق وفق بيانات OpenStreetMap لعام 2026'],
    },
    vehicles: {
      name: 'رصد المركبات المتوقفة',
      title: 'رصد المركبات المتوقفة في تسجيلات كاميرات المراقبة',
      when: '2026، جامعة الملك عبدالعزيز',
      role: 'شاركت في تطوير البرنامج واختباره.',
      tools: 'Python، YOLOv8، DeepSORT، OpenCV',
      intro: 'يشكّل توقف المركبات في مسارات السير خطرًا على مستخدمي الطريق. ومع صعوبة متابعة جميع الكاميرات طوال اليوم، يتولى البرنامج رصد هذه الحالات تلقائيًا.',
      facts: [
        ['250', 'مركبة حدّدناها يدويًا لاختبار البرنامج'],
        ['3', 'مركبات لم يرصدها البرنامج'],
        ['5 ث', 'من التوقف قبل إصدار التنبيه'],
      ],
      parts: [
        ['التحدي', 'لدى فرق الأمن ساعات طويلة من تسجيلات الطرق، ويظل اكتشاف المركبات التي تتوقف في أماكن غير مخصصة للتوقف معتمدًا على المتابعة البشرية.'],
        ['آلية العمل', 'يرصد البرنامج المركبات في كل إطار من الفيديو، ويخصّص لكل مركبة معرّفًا لتتبّع حركتها. وعند توقف إحداها في مسار السير لنحو خمس ثوانٍ، يحفظ صورة ومقطع فيديو قصيرًا لتوثيق الحالة.'],
        ['نتائج الاختبار', 'في اختبار على تسجيل نهاري مدته ساعة، لم يرصد البرنامج ثلاث مركبات من أصل 250. وكانت أبرز نقاط الضعف فقدان معرّف المركبة أثناء التتبّع، مما قد يؤدي إلى إصدار تنبيهين للحالة نفسها.'],
        ['القيود الحالية', 'لا يدعم البرنامج المعالجة اللحظية حتى الآن، ولم نختبره على تسجيلات ليلية. ويقتصر دوره على توثيق الحالات لمراجعتها من قبل المختصين، دون تحديد المسؤولية.'],
      ],
      captions: ['رصد المركبات', 'تتبّع كل مركبة بين الإطارات', 'قياس سرعة المركبة', 'حساب مدة التوقف', 'توثيق الحالة'],
    },
    workings: {
      name: 'Workings',
      title: 'Workings، تطبيق تفاعلي لفهم الجيوماتكس',
      when: '2026، قيد التطوير',
      role: 'صاحب الفكرة والمشرف على تطويرها، واستعنت بأدوات الذكاء الاصطناعي في البرمجة.',
      tools: 'Godot، بيانات عامة حقيقية',
      intro: 'يصعب فهم بعض المفاهيم بالقراءة وحدها. في Workings، يمكنك استكشافها من خلال نماذج متحركة، وتغيير المتغيّرات بنفسك لترى كيف تتأثر النتائج ومتى تفشل التجربة.',
      facts: [
        ['13', 'موضوعًا حتى الآن'],
        ['329', 'خطوة تعليمية قصيرة'],
        ['6', 'مجالات تمتد من الجيوديسيا إلى الخوارزميات'],
      ],
      parts: [
        ['التحدي', 'غالبًا ما تُشرح المفاهيم في المحاضرات باستخدام المعادلات والرسومات الثابتة. لكن موضوعات مثل مساقط الخرائط وتحديد المواقع والمسح الليزري تصبح أسهل فهمًا عند تجربتها بصورة تفاعلية.'],
        ['كيف يعمل التطبيق؟', 'يشرح التطبيق كل مفهوم خطوة بخطوة، ويعرض محاكاة متحركة إلى جانب المصطلحات العلمية والمعادلات المرتبطة به. يمكنك متابعة الشرح، أو خوض التجربة بنفسك، أو تعمّد إفساد التجربة لترى ما يحدث.'],
        ['محتوى التطبيق', 'أستخدم بيانات حقيقية كلما أمكن، منها مسح ليزري لميدان ماديسون، ونموذج لمجال الجاذبية الأرضية، وصور أقمار صناعية.'],
        ['حالة المشروع', 'ما زلت أعمل على تطوير التطبيق، ولم يتوفر للتحميل بعد.'],
      ],
      captions: ['نموذج لشارع ناتج عن مسح ليزري باستخدام جهاز مثبّت على مركبة متحركة', 'شكل سطح البحر مع تضخيم فروق الارتفاع لإظهارها بوضوح', 'تمثيل تضاريس جبل باستخدام خطوط الكنتور'],
    },
  },
}
export const WORDS: Record<Lang, Words> = { en, ar }

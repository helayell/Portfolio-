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
  name: 'محمد أبو\u00a0هليل', title: 'محمد أبو هليل', about: 'نبذة', description: 'طالب هندسة جيوماتكس في جدة. خرائط وأدوات من صور الأقمار الصناعية والمسح الميداني والفيديو.',
  nav: { about: 'نبذة', projects: 'المشاريع', skills: 'المهارات', contact: 'تواصل', other: 'English', main: 'القائمة الرئيسية' },
  hero: 'طالب هندسة جيوماتكس في جدة. أحوّل صور الأقمار الصناعية والمسوحات الميدانية والفيديو إلى خرائط وأدوات عملية.',
  hi: 'مرحبًا، أنا محمد',
  me: ['أدرس هندسة الجيوماتكس في جامعة الملك عبدالعزيز، وأتوقع التخرج عام 2028. في صيف 2026 تدربت على أعمال المساحة في شركة ياسر العقبي للاستشارات المهنية، ورسمت خرائط لمبانٍ وطرق في جدة.', 'أحب العمل من أوله إلى آخره: جمع البيانات في الميدان، وفهم ما تقوله، وبناء شيء يستطيع الناس استكشافه. أتحدث العربية والإنجليزية بطلاقة.'],
  scroll: 'مرّر للأسفل لآخذك في جولة بين مشاريعي.', loading: 'جارٍ تحميل العرض ثلاثي الأبعاد', waiting: 'المكان التالي قيد التحميل',
  labels: { here: 'أنا هنا', shura: 'جزيرة شورى', stopped: 'متوقفة منذ', seconds: 'ث', jeddah: 'جدة' },
  islands: { h: 'شاهد جزيرة أثناء بنائها', p: 'جزيرة شورى على ساحل البحر الأحمر في السعودية، كما التقطها القمر سنتينل-2 في مارس 2017 ومارس 2026.', slider: 'انقل جزيرة شورى من 2017 إلى 2026' },
  lagoon: { h: 'هل عكّر البناء مياه البحيرة؟', p: 'درست مع زميل عشر سنوات من صور الأقمار الصناعية لبحيرة الوجه. بقيت المياه العميقة صافية إلى حد كبير، وكانت التغيرات أصغر من هامش الخطأ في الطريقة نفسها، لذلك لا يمكن نسبها إلى أعمال البناء.', unit: 'FNU', clear: 'أصفى', cloudy: 'أكثر عكارة', list: 'وسيط العكارة بوحدة FNU' },
  jeddah: { h: 'كل شعاع محطة زرناها', p: 'قدت جمع البيانات لـ 545 محطة وقود وشحن في 156 حيًا في جدة، ضمن فريق من 13 شخصًا. الأشعة الطويلة محطات تشحن السيارات الكهربائية، وهي 5% فقط.', fuel: 'وقود', charging: 'شحن', both: 'الاثنان معًا', dashboard: 'افتح لوحة البيانات', story: 'اقرأ القصة المصوّرة' },
  khulays: { h: 'خليص بين 1970 و2026', p: 'رقمنت خريطة لمنطقة خليص تعود إلى عام 1970 بمبانيها وأشجارها وآبارها، وقارنتها بخريطة OpenStreetMap اليوم. تظهر الطرق الجديدة بوضوح، وتظهر معها فجوات البيانات المفتوحة.', slider: 'انقل خليص من 1970 إلى 2026', old: 'طرق ومبانٍ عام 1970', now: 'طرق عام 2026', farms: 'مزارع وأشجار', wells: 'آبار' },
  road: { h: 'إحدى هذه السيارات توقفت', p: 'عملت على برنامج بلغة بايثون يتتبع كل مركبة في تسجيلات كاميرات الجامعة، ويحفظ الدليل عندما تتوقف إحداها خمس ثوانٍ. في اختبار مدته ساعة على 250 مركبة، فاتته ثلاث فقط.', note: 'هذا الطريق مرسوم. التسجيلات الحقيقية تبقى خاصة.' },
  workings: { h: 'Workings، تطبيق يشرح كيف تعمل الجيوماتكس', p: 'تطبيق لنظام ويندوز أعمل على بنائه بمحرك Godot، فيه 13 موضوعًا يمكنك مشاهدتها وتجربتها وتعطيلها. هذا أحد المسوحات الليزرية الحقيقية داخله: ساحة ماديسون في نيويورك.' },
  skills: { h: 'ما أعمل به', list: [['نظم المعلومات الجغرافية', 'ArcGIS Pro، ArcGIS Online، StoryMaps، QGIS، Survey123'], ['الاستشعار عن بعد', 'Google Earth Engine، Sentinel-2، ACOLITE، ENVI'], ['الرسم والمساحة', 'AutoCAD، Fulcrum، المسح الميداني، كتابة التقارير الفنية'], ['البرمجة', 'Python، Jupyter، YOLOv8، OpenCV، LaTeX']] },
  contact: { h: 'لديك ما يحتاج إلى خريطة؟', linkedin: 'راسلني على لينكدإن', credits: 'يحتوي على بيانات معدّلة من كوبرنيكوس سنتينل 2017–2026. الأعماق من أطلس ألين للمرجان. طرق خليص الحديثة © المساهمون في OpenStreetMap. المسح الليزري من هيئة المساحة الجيولوجية الأمريكية، وصور الأرض من ناسا. أُعيد رسم مواقع المحطات من ملصق مشروعنا. الارتفاعات مبالغ فيها للتوضيح.' },
  more: 'المزيد عن المشروع', back: 'العودة إلى الموقع', next: 'المشروع التالي', role: 'دوري', tools: 'الأدوات', when: 'الفترة', see: 'شاهده بالأبعاد الثلاثة',
  projects: {
    lagoon: {
      name: 'بحيرة الوجه', title: 'عشر سنوات من صفاء المياه في بحيرة الوجه', when: '2026، جامعة الملك عبدالعزيز', role: 'دراسة لشخصين. شاركت في اختيار الصور ووضع قواعد تحديد البكسلات الموثوقة.', tools: 'Sentinel-2، ACOLITE، Google Earth Engine، Python',
      intro: 'أُقيمت منتجعات وجسر داخل بحيرة ساحلية كبيرة على البحر الأحمر. سألنا: هل تستطيع الأقمار الصناعية رؤية المياه وهي تزداد عكارة؟',
      facts: [['10', 'سنوات من الصور، من 2017 إلى 2026'], ['30', 'تاريخًا مستخدمًا'], ['3', 'سنوات قبل الأعمال الرئيسية للمقارنة']],
      parts: [['المشكلة', 'قد يثير البناء قرب البحر الرواسب. لا يمكن لأحد أن يعود ليقيس مياه 2017، لكن القمر سنتينل-2 كان يصورها كل بضعة أيام.'], ['ما فعلناه', 'استخدمنا ثلاثة تواريخ صافية من مارس وأبريل كل عام، لنقارن الموسم نفسه. صححنا أثر الضباب ووهج الشمس، وحوّلنا الضوء الأحمر إلى قيمة عكارة، واستبعدنا المياه الضحلة لأن القاع الفاتح قد يبدو كمياه عكرة.'], ['ما وجدناه', 'بقيت المياه العميقة صافية إلى حد كبير كل عام، وكانت التغيرات اللاحقة صغيرة مقارنة بالسنوات السابقة للأعمال الرئيسية.'], ['ما لا تقوله الدراسة', 'لم تتوفر عينات مياه للتحقق، ولم نتمكن إلا من قياس المياه الأعمق، والتغيرات أصغر من هامش الخطأ. تُظهر الصور التغير مع الزمن، لا سببه.']],
      captions: ['خريطة لكل عام من 2017 إلى 2026. الأزرق أصفى والأحمر أكثر عكارة.', 'العكارة المعتادة للمياه العميقة كل ربيع بوحدة FNU. الأعلى أكثر عكارة.'],
    },
    jeddah: {
      name: 'محطات جدة', title: 'خريطة محطات الوقود والشحن في جدة', when: '2026، جامعة الملك عبدالعزيز', role: 'قدت جمع البيانات لفريق من 13 شخصًا.', tools: 'Survey123، ArcGIS Pro، ArcGIS Online، StoryMaps، Canva',
      intro: 'وصل بنزين 98 إلى جدة مؤخرًا، وقليل من المحطات يشحن السيارات الكهربائية. خرجنا لنسجل ما تقدمه كل محطة وأين تقع.',
      facts: [['545', 'محطة شملها المسح'], ['156', 'حيًا'], ['13', 'شخصًا في الفريق']],
      parts: [['المشكلة', 'إن كنت تقود سيارة كهربائية أو تحتاج إلى وقود معين، فمن المفيد أن تعرف أي المحطات توفره. أردنا جمع ذلك ميدانيًا في خريطة واحدة.'], ['ما فعلناه', 'أعددنا نموذجًا للجوال في Survey123 وزرنا محطات في أنحاء المدينة، وسجلنا أنواع الوقود والشواحن والخدمات، ثم رسمنا النتائج في ArcGIS Pro.'], ['ما أنتجناه', 'لوحة بيانات تفاعلية وقصة مصوّرة وملصق كبير وفيديو قصير، لتناسب البيانات نفسها النظرة السريعة والقراءة المتأنية.'], ['ما لا تقوله البيانات', 'هذه هي المحطات التي زرناها، وليست قائمة كاملة بكل محطات جدة، ولم تُنظَّف الإجابات الخام قبل رسمها.']],
      captions: ['كل نقطة محطة شملها المسح: البرتقالي وقود، والأخضر شحن، والأزرق الاثنان معًا.', 'نسبة المحطات التي توفر كل خدمة.'],
    },
    khulays: {
      name: 'خليص', title: 'خليص بعد خمسة عقود', when: '2026، جامعة الملك عبدالعزيز', role: 'رقمنت خريطة 1970 وقارنتها بالحاضر.', tools: 'ArcGIS Pro، StoryMaps، OpenStreetMap',
      intro: 'تُظهر خريطة ورقية من عام 1970 منطقة خليص كما كانت: مزارع وآبار وبيوت متفرقة ومسارات. حوّلتها إلى بيانات وقارنتها بعام 2026.',
      facts: [['1970', 'الخريطة التي رقمنتها'], ['2026', 'بيانات OpenStreetMap التي قارنتها بها'], ['3D', 'تضاريس مبنية من خطوط الكنتور']],
      parts: [['المشكلة', 'تحمل الخرائط القديمة معلومات لا توجد في أي مكان آخر، لكن الصورة الممسوحة لا تُقاس ولا تُقارن حتى يحوّلها أحد إلى بيانات.'], ['ما فعلته', 'وضعت الخريطة الممسوحة في إحداثياتها الحقيقية، ورسمت طرقها ومبانيها وأشجارها وآبارها ومزارعها طبقة بعد طبقة، ثم وضعت فوقها بيانات OpenStreetMap الحالية.'], ['ما وجدته', 'توسعت شبكة الطرق كثيرًا. وفي OpenStreetMap فجوات واضحة هنا، حتى إن خريطة 1970 تُظهر في بعض المواضع أكثر مما تُظهره الخريطة الحديثة.'], ['ما لا تقوله المقارنة', 'ما يغيب عن OpenStreetMap قد يكون موجودًا على الأرض. المقارنة تُظهر ما سجلته كل خريطة.']],
      captions: ['الطرق والمزارع في خريطة 1970', 'الطرق في OpenStreetMap عام 2026'],
    },
    vehicles: {
      name: 'المركبات المتوقفة', title: 'رصد المركبات المتوقفة في تسجيلات الكاميرات', when: '2026، جامعة الملك عبدالعزيز', role: 'عملت على البرنامج واختباره.', tools: 'Python، YOLOv8، DeepSORT، OpenCV',
      intro: 'السيارة المتوقفة في منتصف المسار خطر، ولا أحد يستطيع مراقبة كل الكاميرات طوال اليوم. هذا البرنامج يراقبها.',
      facts: [['250', 'مركبة وُسمت يدويًا للاختبار'], ['3', 'مركبات فاتت البرنامج'], ['5 ث', 'من التوقف قبل إصدار التنبيه']],
      parts: [['المشكلة', 'تسجل فرق الأمن ساعات من الفيديو، لكن لا بد أن ينتبه أحد عندما تتوقف مركبة في مكان غير مناسب.'], ['كيف يعمل', 'يجد البرنامج المركبات في كل إطار، ويعطي كلًا منها هوية ويتتبعها. وعندما تتوقف إحداها في المسار نحو خمس ثوانٍ، يحفظ صورة ومقطعًا قصيرًا.'], ['ما مدى دقته', 'في ساعة من التسجيل النهاري فاتته ثلاث مركبات من 250. نقطة ضعفه الرئيسية أنه يخلط أحيانًا بين الهويات، فيتكرر التنبيه نفسه.'], ['ما لا يستطيعه بعد', 'لا يعمل في الوقت الفعلي ولم يُختبر ليلًا. وهو يقدم دليلًا ليراجعه إنسان، ولا يقرر من المخطئ.']],
      captions: ['إيجاد كل مركبة', 'تتبعها من إطار إلى آخر', 'قياس سرعة حركتها', 'العدّ أثناء توقفها', 'حفظ الدليل'],
    },
    workings: {
      name: 'Workings', title: 'Workings، تطبيق عن كيفية عمل الجيوماتكس', when: '2026، قيد التطوير', role: 'الفكرة والتوجيه مني، وبُني بأدوات برمجة بالذكاء الاصطناعي.', tools: 'Godot، بيانات عامة حقيقية',
      intro: 'بعض الأفكار يصعب تعلمها من صفحة. يتيح لك Workings أن تراها تتحرك، وأن تغيّرها، وأن ترى ما الذي يتعطل.',
      facts: [['13', 'موضوعًا حتى الآن'], ['329', 'خطوة قصيرة'], ['6', 'مجالات، من الجيوديسيا إلى الخوارزميات']],
      parts: [['المشكلة', 'تعرض المحاضرات معادلة وصورة ثابتة. أمور مثل إسقاط الخرائط وتحديد المواقع والمسح الليزري تصبح أوضح عندما تستطيع تحريكها.'], ['ماذا يفعل', 'يشرح كل موضوع فكرة خطوة بخطوة، مع صورة متحركة إلى جانب المصطلحات والمعادلات. يمكنك المشاهدة أو التجربة أو التعطيل عن قصد.'], ['ما بداخله', 'بيانات حقيقية حيثما أمكن: مسح ليزري لساحة ماديسون، ونموذج لجاذبية الأرض، وصور أقمار صناعية.'], ['أين وصل', 'ما زلت أعمل عليه، لذلك لا يتوفر للتنزيل بعد.']],
      captions: ['شارع يبنيه ماسح ليزري على سيارة متحركة', 'شكل مستوى سطح البحر، مبالغ فيه ليظهر بوضوح', 'جبل مرسوم بخطوط الكنتور'],
    },
  },
}
export const WORDS: Record<Lang, Words> = { en, ar }

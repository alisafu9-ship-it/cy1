window.CYBER_TOPICS = [
  {
    id: 'http-basics',
    order: 1,
    category: 'Web Basics',
    categoryAr: 'أساسيات الويب',
    title: 'HTTP(S) & Web Communication',
    titleAr: 'HTTP وHTTPS وطريقة تواصل الويب',
    level: 'مبتدئ',
    tags: ['HTTP','HTTPS','Request','Response','Headers','Cookies','Sessions','CORS','CSP','HSTS'],
    quick: {
      definition: 'HTTP هو بروتوكول تبادل الطلبات والاستجابات بين المتصفح والسيرفر، وHTTPS هو نفس الاتصال لكن داخل قناة TLS مشفّرة.',
      risk: 'فهمه ضروري لأن أغلب ثغرات الويب تظهر داخل Request أو Response أو Headers أو Cookies.',
      remember: 'Client يرسل Request، Server يرجع Response.'
    },
    prerequisites: [],
    summary: 'هذا الدرس يشرح بنية طلبات واستجابات HTTP، أشهر الطرق والرموز، الفرق بين HTTP وHTTPS، وكيف تحافظ Cookies وSessions على حالة تسجيل الدخول.',
    sections: [
      { heading: 'الفكرة الأساسية', body: `كل تواصل ويب يبدأ من <b>Client — العميل</b> مثل المتصفح، يرسل <b>HTTP Request — طلب</b> إلى <b>Server — السيرفر</b>، ثم يرجع السيرفر <b>HTTP Response — استجابة</b>. HTTPS يضيف تشفير TLS لحماية البيانات أثناء النقل.` },
      { heading: 'بنية HTTP Request — طلب HTTP', body: `<pre><code>POST /login HTTP/1.1
Host: lab.local
User-Agent: Mozilla/5.0
Content-Type: application/json
Cookie: session=abc123

{"username":"ali","password":"example"}</code></pre>
      <p><b>Request Line — سطر الطلب:</b> Method + Path + HTTP Version.</p>
      <p><b>Headers — الترويسات:</b> معلومات إضافية مثل Host وUser-Agent وCookie وContent-Type.</p>
      <p><b>Body — جسم الطلب:</b> البيانات المرسلة، وغالباً يظهر مع POST وPUT وPATCH.</p>` },
      { heading: 'أشهر HTTP Methods — طرق الطلب', body: `<div class="mini-grid"><span><b>GET</b> — قراءة بيانات</span><span><b>POST</b> — إنشاء أو إرسال بيانات</span><span><b>PUT</b> — استبدال مورد</span><span><b>PATCH</b> — تعديل جزئي</span><span><b>DELETE</b> — حذف مورد</span></div>` },
      { heading: 'بنية HTTP Response — استجابة HTTP', body: `<pre><code>HTTP/1.1 200 OK
Content-Type: application/json
Set-Cookie: session=abc123; Secure; HttpOnly

{"message":"Success"}</code></pre>
      <p>تتكون من Status Line، ثم Headers، ثم Body يحتوي HTML أو JSON أو صورة أو بيانات أخرى.</p>` },
      { heading: 'Status Codes — رموز الحالة', body: `<div class="status-list"><span><b>2xx</b> نجاح، مثل 200 و201</span><span><b>3xx</b> إعادة توجيه، مثل 301 و302</span><span><b>4xx</b> مشكلة في الطلب أو الصلاحية، مثل 400 و401 و403 و404</span><span><b>5xx</b> خطأ داخل السيرفر، مثل 500</span></div>` },
      { heading: 'Cookies & Sessions — ملفات الارتباط والجلسات', body: `<p>HTTP بطبيعته <b>Stateless — عديم الحالة</b>. بعد تسجيل الدخول، ينشئ السيرفر جلسة ويرسل معرّفاً غالباً عبر <code>Set-Cookie</code>. المتصفح يعيده لاحقاً داخل <code>Cookie</code>.</p>
      <p>خصائص الحماية المهمة: <code>Secure</code>، <code>HttpOnly</code>، <code>SameSite</code>، <code>Expires/Max-Age</code>.</p>` },
      { heading: 'HTTP Security Headers — ترويسات الحماية', body: `<ul><li><b>Content-Security-Policy (CSP)</b> — سياسة أمان المحتوى، تحدد مصادر السكربتات والموارد وتقلل أثر XSS.</li><li><b>Strict-Transport-Security (HSTS)</b> — يفرض HTTPS خلال مدة محددة.</li><li><b>X-Frame-Options</b> — يقلل Clickjacking.</li><li><b>X-Content-Type-Options: nosniff</b> — يمنع تخمين نوع المحتوى.</li><li><b>Access-Control-Allow-Origin</b> — جزء أساسي من CORS ويحدد Origins المسموح لها بقراءة الاستجابة من JavaScript.</li></ul>` },
      { heading: 'ملاحظات دقيقة', body: `<div class="callout warning"><b>مهم:</b> <code>Access-Control-Allow-Origin: *</code> ليست ثغرة دائماً؛ قد تكون مناسبة لمورد عام بلا Credentials. وCSP طبقة دفاع إضافية وليست بديلاً عن معالجة المدخلات والترميز الصحيح.</div>` }
    ],
    terms: [
      ['Client','العميل'],['Server','الخادم / السيرفر'],['Request','طلب'],['Response','استجابة'],['Method','طريقة الطلب'],['Path','المسار'],['Header','ترويسة'],['Body','جسم الرسالة'],['Status Code','رمز الحالة'],['Cookie','ملف ارتباط'],['Session','جلسة'],['Origin','الأصل: البروتوكول + الدومين + المنفذ'],['Stateless','عديم الحالة'],['TLS','أمان طبقة النقل']
    ],
    resources: [
      {name:'MDN Web Docs', use:'مرجع واضح لبنية HTTP والـHeaders والـCookies وCORS.', url:'https://developer.mozilla.org/en-US/docs/Web/HTTP'},
      {name:'OWASP Cheat Sheet Series', use:'مرجع أمني لترويسات HTTP وSession Management وCORS.', url:'https://cheatsheetseries.owasp.org/'}
    ],
    tools: [
      {name:'Browser DevTools', type:'يدوية', use:'مشاهدة Network وHeaders وCookies وStorage مباشرة من المتصفح.', url:'https://developer.chrome.com/docs/devtools/'},
      {name:'Burp Suite', type:'يدوية/شبه آلية', use:'اعتراض Requests وResponses وتعديلها داخل مختبر مصرح.', url:'https://portswigger.net/burp'},
      {name:'Wireshark', type:'يدوية', use:'تحليل حركة الشبكة وفهم الفرق العملي بين HTTP المشفر وغير المشفر.', url:'https://www.wireshark.org/'}
    ]
  },
  {
    id: 'pentest-workflow', order: 2, category: 'Methodology', categoryAr: 'المنهجية',
    title: 'Penetration Testing Workflow', titleAr: 'مراحل اختبار الاختراق', level: 'مبتدئ',
    tags: ['Pentest','Scope','Recon','Scanning','Exploitation','Reporting','Retest'],
    quick: {definition:'منهج منظم يبدأ بتحديد النطاق، ثم جمع المعلومات والفحص والتحليل وإثبات الثغرات وكتابة التقرير وإعادة الاختبار.',risk:'الخروج عن النطاق أو العمل دون تصريح يحول الاختبار من نشاط مهني إلى تصرف غير قانوني.',remember:'Scope → Recon → Scan → Analyze → Exploit → Report → Retest'},
    prerequisites:['http-basics'],
    summary:'الخريطة التي تربط جميع مواضيع Web1 وتحدد ماذا نفعل قبل الاختبار وأثناءه وبعده.',
    sections:[
      {heading:'1. Pre-Engagement & Scoping — التخطيط وتحديد النطاق',body:'تحديد الأنظمة المسموحة، الوقت، أنواع الاختبارات، القيود، جهة الاتصال الطارئة وطريقة التعامل مع البيانات الحساسة.'},
      {heading:'2. Reconnaissance — جمع المعلومات',body:'استطلاع سلبي من مصادر عامة أو استطلاع نشط بتفاعل مباشر مع الأهداف الموجودة ضمن النطاق.'},
      {heading:'3. Scanning & Enumeration — الفحص والتعداد',body:'اكتشاف المنافذ والخدمات والتقنيات والمسارات، ثم جمع تفاصيل أعمق عن كل أصل.'},
      {heading:'4. Vulnerability Analysis — تحليل الثغرات',body:'تمييز الثغرة الحقيقية من False Positive، وتقييم السبب والتأثير وقابلية الاستغلال.'},
      {heading:'5. Exploitation — إثبات الاستغلال',body:'تنفيذ Proof of Concept محدود وآمن لإثبات المشكلة دون ضرر غير ضروري.'},
      {heading:'6. Post-Exploitation — ما بعد الاستغلال',body:'قياس مدى الوصول والصلاحيات والتأثير والانتقال المحتمل داخل النطاق المصرح.'},
      {heading:'7. Cleanup — التنظيف',body:'إزالة الحسابات والملفات والبيانات التجريبية والتغييرات المؤقتة مع حفظ الأدلة اللازمة.'},
      {heading:'8. Reporting — التقرير',body:'تقرير تنفيذي للإدارة وتفاصيل تقنية لكل ثغرة: الوصف، الدليل، التأثير، السبب الجذري، الخطورة والإصلاح.'},
      {heading:'9. Retesting — إعادة الاختبار',body:'التأكد أن الإصلاح نجح ولم يسبب مشكلة جديدة، وتصنيف الحالة إلى Fixed أو Partially Fixed أو Not Fixed.'}
    ],
    terms:[['Scope','نطاق الاختبار'],['Authorization','تصريح'],['Reconnaissance','استطلاع'],['Enumeration','تعداد'],['Vulnerability Analysis','تحليل الثغرات'],['Proof of Concept','إثبات مفهوم'],['Post-Exploitation','ما بعد الاستغلال'],['Privilege Escalation','رفع الصلاحيات'],['Pivoting','الانتقال عبر نظام وسيط'],['Remediation','الإصلاح'],['Retesting','إعادة الاختبار']],
    resources:[{name:'OWASP Web Security Testing Guide',use:'منهج شامل ومنظم لاختبار تطبيقات الويب.',url:'https://owasp.org/www-project-web-security-testing-guide/'},{name:'PTES',use:'مرجع لمراحل اختبار الاختراق من البداية حتى التقرير.',url:'http://www.pentest-standard.org/'}],
    tools:[{name:'Burp Suite',type:'يدوية/شبه آلية',use:'العمل الأساسي على تطبيقات الويب.',url:'https://portswigger.net/burp'},{name:'Nmap',type:'آلية',use:'فحص المنافذ والخدمات ضمن النطاق.',url:'https://nmap.org/'},{name:'Wireshark',type:'يدوية',use:'تحليل حركة الشبكة.',url:'https://www.wireshark.org/'}]
  },
  {
    id:'recon', order:3, category:'Reconnaissance', categoryAr:'الاستطلاع',
    title:'Reconnaissance & Asset Discovery', titleAr:'جمع المعلومات واكتشاف الأصول', level:'مبتدئ',
    tags:['Passive Recon','Active Recon','Subdomain','Amass','Subfinder','Assetfinder','FOFA','Nmap','WhatWeb','Wappalyzer','httpx'],
    quick:{definition:'مرحلة بناء خريطة للهدف: النطاقات الفرعية، الخدمات، التقنيات، المنافذ ونقاط الدخول.',risk:'كل نتيجة يجب التحقق أنها ضمن Scope؛ ظهور أصل في أداة لا يعني السماح باختباره.',remember:'اجمع الأصول → تحقق من الحي → اعرف التقنية → اكتشف المحتوى.'},
    prerequisites:['pentest-workflow'], summary:'يجمع تقنيات الاستطلاع السلبي والنشط والأدوات التي ظهرت في صور المنهج والكتاب.',
    sections:[
      {heading:'Passive Recon — الاستطلاع السلبي',body:'جمع معلومات من محركات البحث، DNS، Certificate Transparency، المستودعات العامة والملفات المنشورة مع تقليل التفاعل المباشر مع الهدف.'},
      {heading:'Subdomain Enumeration — اكتشاف النطاقات الفرعية',body:`أمثلة: <code>api.example.com</code> و<code>dev.example.com</code>. الأدوات الأساسية: Amass وSubfinder وAssetfinder. بعد الجمع نزيل التكرار ونثبت الملكية والنطاق.`},
      {heading:'Public Code Leaks — تسريبات الأكواد العامة',body:'البحث في المستودعات العامة عن Domains وEndpoints ومفاتيح أو أسرار منشورة بالخطأ. العثور على Credential لا يمنح إذناً لتجربته؛ يوثّق ويُبلغ عنه.'},
      {heading:'Public Files — الملفات العامة',body:`مراجعة <code>/robots.txt</code> و<code>/sitemap.xml</code> و<code>/.well-known/security.txt</code>. ملف robots ليس نظام صلاحيات وقد يكشف أسماء مسارات فقط.`},
      {heading:'Active Recon — الاستطلاع النشط',body:'التفاعل المباشر مثل فحص المنافذ، التحقق من خدمات HTTP، Fingerprinting واكتشاف المحتوى. لا يستخدم إلا على أنظمة مصرح بها.'},
      {heading:'Port Scanning — فحص المنافذ',body:`مثال مختبر: <pre><code>nmap -sV -p 80,443,8080 lab.local</code></pre>المنفذ المفتوح ليس ثغرة؛ هو خدمة تحتاج تحليلاً إضافياً.`},
      {heading:'Live Web Servers — المواقع العاملة',body:`أدوات مثل httprobe وhttpx تقرأ قائمة Subdomains وتحدد أيها يستجيب على HTTP/HTTPS.`},
      {heading:'Technology Fingerprinting — بصمة التقنية',body:'WhatWeb وWappalyzer يحاولان معرفة الخادم وCMS وFramework والمكتبات. النتائج احتمالية وقد تحتاج تأكيداً يدوياً.'},
      {heading:'Internet Asset Search Engines',body:'FOFA يساعد في البحث عن أصول وخدمات وفهارس وشهادات مرتبطة بعنوان IP أو Domain أو Banner. هو أداة استطلاع وليس تصريحاً للاختبار.'},
      {heading:'Data Breach Lookup',body:'Have I Been Pwned يفيد في التحقق هل بريد ظهر في تسريب معروف، ولا يثبت أن الحساب آمن بشكل كامل.'}
    ],
    terms:[['Asset','أصل رقمي'],['Subdomain','نطاق فرعي'],['Certificate Transparency','شفافية الشهادات'],['Port','منفذ'],['Service','خدمة'],['Live Host','مضيف يستجيب'],['Fingerprinting','التعرف على البصمة التقنية'],['False Positive','نتيجة إيجابية خاطئة'],['Manual Verification','تحقق يدوي']],
    resources:[{name:'ProjectDiscovery Docs',use:'توثيق Subfinder وhttpx وأدوات الاستطلاع.',url:'https://docs.projectdiscovery.io/'},{name:'OWASP Amass',use:'اكتشاف الأصول ورسم سطح الهجوم.',url:'https://owasp.org/www-project-amass/'},{name:'Have I Been Pwned',use:'التحقق من ظهور بريد في تسريبات عامة معروفة.',url:'https://haveibeenpwned.com/'}],
    tools:[
      {name:'Amass',type:'سلبي/نشط',use:'اكتشاف الأصول والنطاقات ورسم العلاقات.',url:'https://github.com/owasp-amass/amass'},
      {name:'Subfinder',type:'سلبي',use:'جمع Subdomains من مصادر متعددة.',url:'https://github.com/projectdiscovery/subfinder'},
      {name:'Assetfinder',type:'سلبي',use:'العثور على Domains وSubdomains مرتبطة.',url:'https://github.com/tomnomnom/assetfinder'},
      {name:'FOFA',type:'محرك بحث',use:'البحث عن أصول وخدمات مكشوفة على الإنترنت.',url:'https://fofa.info/'},
      {name:'Nmap',type:'نشط',use:'فحص المنافذ والخدمات والإصدارات.',url:'https://nmap.org/'},
      {name:'httpx / httprobe',type:'نشط',use:'تحديد أي النطاقات تستجيب عبر الويب.',url:'https://github.com/projectdiscovery/httpx'},
      {name:'WhatWeb / Wappalyzer',type:'تحليل بصمة',use:'التعرف على تقنيات الموقع.',url:'https://www.wappalyzer.com/'}
    ]
  },
  {
    id:'endpoint-discovery', order:4, category:'Reconnaissance', categoryAr:'الاستطلاع',
    title:'Endpoint & Content Discovery', titleAr:'اكتشاف المسارات والملفات', level:'مبتدئ',
    tags:['Endpoint','ffuf','dirsearch','Wordlist','FUZZ','Admin','API','Backups','.git','.env'],
    quick:{definition:'تجربة أسماء مسارات وملفات من Wordlist لاكتشاف Endpoints غير مرتبطة بوضوح في الموقع.',risk:'المسار المكتشف ليس ثغرة تلقائياً؛ قد يكون عاماً أو محمياً بشكل صحيح.',remember:'Wordlist + مكان FUZZ + تحليل Status/Size.'},
    prerequisites:['recon','http-basics'], summary:'اكتشاف Admin Portals وAPI endpoints والنسخ الاحتياطية وملفات الاختبار والتطوير.',
    sections:[
      {heading:'Common Endpoints — مسارات شائعة',body:`<div class="mini-grid"><span>Admin: <code>/admin</code> <code>/login</code> <code>/wp-admin</code></span><span>API: <code>/api</code> <code>/api/v1</code> <code>/swagger.json</code></span><span>Source leaks: <code>/.git</code> <code>/.svn</code> <code>/.env</code></span><span>Backups: <code>/backup.zip</code> <code>/config.bak</code></span><span>Test/Dev: <code>/test.php</code> <code>/info.php</code> <code>/dev</code></span></div>`},
      {heading:'ffuf Workflow',body:`<pre><code>ffuf -w wordlist.txt -u http://lab.local/FUZZ</code></pre><b>FUZZ</b> هو المكان الذي ستضع فيه الأداة كل كلمة من القائمة.`},
      {heading:'تحليل النتائج',body:'لا تعتمد فقط على 200. راقب 301/302 و401 و403 وحجم الاستجابة وعدد الكلمات والأسطر، لأن بعض التطبيقات ترجع صفحة مخصصة بنفس Status لكل مسار.'},
      {heading:'Recon Workflow Example',body:`<pre><code>amass enum -passive -d example.com -o subs.txt
cat subs.txt | httprobe > live_servers.txt
ffuf -w wordlist.txt -u http://lab.local/FUZZ
whatweb http://lab.local</code></pre>`}
    ],
    terms:[['Endpoint','نقطة وصول'],['Content Discovery','اكتشاف المحتوى'],['Wordlist','قائمة كلمات'],['Fuzzing','تجربة مدخلات متعددة آلياً'],['Backup','نسخة احتياطية'],['Source Code Leak','تسريب كود مصدري']],
    resources:[{name:'ffuf Documentation',use:'خيارات الأداة والفلاتر وطريقة استخدام FUZZ.',url:'https://github.com/ffuf/ffuf'},{name:'dirsearch',use:'أداة أخرى لاكتشاف المسارات والملفات.',url:'https://github.com/maurosoria/dirsearch'}],
    tools:[{name:'ffuf',type:'آلية',use:'اكتشاف المسارات والملفات بسرعة باستخدام Wordlists.',url:'https://github.com/ffuf/ffuf'},{name:'dirsearch',type:'آلية',use:'فحص Directory/File Discovery مع خيارات امتدادات وفلاتر.',url:'https://github.com/maurosoria/dirsearch'},{name:'Browser / Burp',type:'يدوية',use:'التحقق اليدوي من كل نتيجة وفهم الاستجابة.',url:'https://portswigger.net/burp'}]
  },
  {
    id:'sqli', order:5, category:'Injection', categoryAr:'ثغرات الحقن',
    title:'Database Basics & SQL Injection', titleAr:'أساسيات قواعد البيانات وحقن SQL', level:'متوسط',
    tags:['SQL','Database','SQLi','Error Based','UNION','Boolean Blind','Time Blind','sqlmap'],
    quick:{definition:'SQL Injection تحدث عندما يدمج السيرفر مدخل المستخدم داخل استعلام SQL بطريقة غير آمنة.',risk:'قد تؤدي إلى قراءة أو تعديل أو حذف بيانات أو تجاوز تسجيل الدخول حسب السياق والصلاحيات.',remember:'User Input → Server Query → Database. إذا اختلطت البيانات بالكود تظهر SQLi.'},
    prerequisites:['http-basics','endpoint-discovery'], summary:'العلاقة بين الموقع وقاعدة البيانات، أنواع SQLi، الكشف اليدوي، Blind SQLi وأداة sqlmap.',
    sections:[
      {heading:'الموقع وقاعدة البيانات وSQL',body:'كود السيرفر مثل PHP أو Python يستقبل الطلب، يبني Query ويرسله إلى قاعدة البيانات مثل MySQL. SQL هي لغة الاستعلام التي تفهمها قاعدة البيانات.'},
      {heading:'Login Flow — مثال تسجيل الدخول',body:`<pre><code>SELECT * FROM users
WHERE username = 'admin'
AND password = 'example';</code></pre>المشكلة تظهر عندما يدخل User Input مباشرة داخل النص بدون Parameterized Queries.`},
      {heading:'Detection — الكشف',body:'ابحث عن مدخلات قد تستخدم في Query: URL Parameters وForm Fields وبعض Headers. ابدأ بقيمة مميزة أو محرف اقتباس في مختبر، ثم راقب Error أو اختلاف المحتوى أو الزمن.'},
      {heading:'Error-Based SQLi',body:'التطبيق يعرض Database Error مفصلاً. هذا يثبت وجود خلل في معالجة الاستعلام لكنه يحتاج تحققاً دقيقاً.'},
      {heading:'UNION-Based SQLi',body:'UNION يدمج نتائج SELECT. خطوات التعلم: معرفة عدد الأعمدة، معرفة الأعمدة التي تقبل النص، ثم عرض بيانات اختبارية داخل مختبر قانوني.'},
      {heading:'Boolean-Based Blind SQLi',body:'لا تظهر بيانات أو أخطاء، لكن الصفحة تختلف بين شرط TRUE وFALSE. نستخدم الفرق كـOracle ونطرح أسئلة نعم/لا على قاعدة البيانات.'},
      {heading:'Time-Based Blind SQLi',body:'إذا لا يوجد اختلاف مرئي، نستخدم شرطاً يسبب تأخيراً داخل مختبر. التأخير المتكرر والمقارن مع Baseline قد يكون مؤشراً.'},
      {heading:'الحماية',body:'استخدام Prepared Statements / Parameterized Queries، صلاحيات قاعدة بيانات محدودة، رسائل أخطاء عامة، والتحقق من نوع المدخلات. لا تعتمد على Blacklist وحدها.'}
    ],
    terms:[['Database','قاعدة بيانات'],['SQL Query','استعلام SQL'],['Injection','حقن'],['Oracle','إشارة نعم/لا نستدل منها'],['Blind SQLi','حقن أعمى'],['Parameterized Query','استعلام بمعاملات'],['Prepared Statement','استعلام مجهز'],['Exfiltration','استخراج بيانات']],
    resources:[{name:'PortSwigger SQL Injection Labs',use:'شرح ومختبرات قانونية من الأساس إلى Blind SQLi.',url:'https://portswigger.net/web-security/sql-injection'},{name:'OWASP SQL Injection Prevention',use:'مرجع للحماية الصحيحة باستخدام Parameterized Queries.',url:'https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html'}],
    tools:[
      {name:'Burp Repeater',type:'يدوية',use:'تعديل الطلب ومقارنة الاستجابات خطوة بخطوة.',url:'https://portswigger.net/burp/documentation/desktop/tools/repeater'},
      {name:'sqlmap',type:'آلية',use:'أتمتة الكشف والاستغلال داخل مختبر أو نظام مصرح فقط، بعد فهم الطريقة اليدوية.',url:'https://sqlmap.org/'}
    ]
  },
  {
    id:'xss', order:6, category:'Client-Side', categoryAr:'ثغرات جهة العميل',
    title:'Cross-Site Scripting (XSS)', titleAr:'البرمجة النصية عبر المواقع XSS', level:'متوسط',
    tags:['XSS','Reflected','Stored','DOM','HTML Context','Attribute','JavaScript Context','CSP'],
    quick:{definition:'XSS تسمح بإدخال JavaScript غير موثوق ليعمل داخل متصفح الضحية ضمن Origin الموقع.',risk:'قد تؤدي لتغيير الصفحة أو تنفيذ إجراءات بصلاحيات المستخدم أو الوصول لبيانات متاحة للسكريبت.',remember:'اعثر على الإدخال → اعثر على مكان انعكاسه → افهم السياق → اختبر PoC آمن.'},
    prerequisites:['http-basics'], summary:'الفرق بين Client-Side وServer-Side، أنواع XSS، Contexts، الكشف والتأثير والحماية.',
    sections:[
      {heading:'Client-Side vs Server-Side',body:'HTML وCSS وJavaScript تعمل في المتصفح ويمكن للمستخدم رؤيتها وتعديلها محلياً. كود السيرفر مثل PHP/Python/Java يعمل على السيرفر ولا يظهر مباشرة للمستخدم.'},
      {heading:'Reflected XSS — منعكسة',body:'المدخل يرسل في Request ثم يظهر مباشرة في Response. غالباً يحتاج الضحية إلى فتح رابط مصمم.'},
      {heading:'Stored XSS — مخزنة',body:'المدخل غير الآمن يخزن في قاعدة البيانات أو تعليق أو ملف شخصي، ثم يعمل عند زيارة الصفحة. أثرها أوسع لأنها تصل لعدة زوار.'},
      {heading:'DOM-Based XSS',body:'الخلل داخل JavaScript في المتصفح، حين يقرأ Source مثل URL أو hash ويكتبه إلى Sink خطر داخل DOM.'},
      {heading:'Detection & Validation',body:'حدد Input Vectors، أرسل Marker غير مؤذٍ مثل TESTXSS123، اعثر على مكانه في HTML/DOM، حدد السياق، ثم استخدم PoC بسيط داخل مختبر.'},
      {heading:'Context-Aware Testing',body:`<ul><li><b>HTML Context:</b> المدخل بين Tags.</li><li><b>HTML Attribute:</b> المدخل داخل قيمة Attribute.</li><li><b>JavaScript Context:</b> المدخل داخل String أو Expression.</li><li><b>Event Handler:</b> المدخل موجود أصلاً في سياق JavaScript.</li></ul>الحمولة لا تعمل إلا إذا كانت صحيحة نحوياً بالنسبة للسياق.`},
      {heading:'التأثير',body:'PoC مثل alert يثبت التنفيذ فقط. التأثير الحقيقي يعتمد على البيانات والصلاحيات والـCSP والكوكيز ووجود HttpOnly، وقد يشمل تغيير الواجهة أو تنفيذ طلبات كمستخدم.'},
      {heading:'الحماية',body:'Contextual Output Encoding، Sanitization موثوقة عند السماح بـHTML، تجنب Sinks الخطرة، استخدام Text APIs، CSP كطبقة إضافية، وCookies مع HttpOnly عند المناسب.'},
      {heading:'ملاحظة DevTools',body:'تعديل عنصر داخل Elements محلياً لا يثبت XSS؛ يجب أن تدخل القيمة عبر مسار التطبيق وتظهر أو تُعالج بشكل غير آمن.'}
    ],
    terms:[['Client-Side','جهة العميل'],['Server-Side','جهة السيرفر'],['Reflection','انعكاس المدخل'],['Context','السياق'],['Source','مصدر البيانات'],['Sink','مكان استخدامها'],['DOM','نموذج كائنات المستند'],['Output Encoding','ترميز المخرجات'],['Sanitization','تنقية المحتوى']],
    resources:[{name:'PortSwigger XSS Labs',use:'مختبرات قانونية لكل أنواع وسياقات XSS.',url:'https://portswigger.net/web-security/cross-site-scripting'},{name:'OWASP XSS Prevention',use:'مرجع للحماية حسب السياق.',url:'https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html'},{name:'OWASP XSS Filter Evasion',use:'مرجع تعليمي لفهم اختلاف السياقات والفلاتر داخل مختبر.',url:'https://cheatsheetseries.owasp.org/cheatsheets/XSS_Filter_Evasion_Cheat_Sheet.html'}],
    tools:[{name:'Burp Repeater',type:'يدوية',use:'اختبار الانعكاس وتعديل الطلبات بسرعة.',url:'https://portswigger.net/burp/documentation/desktop/tools/repeater'},{name:'Browser DevTools',type:'يدوية',use:'فحص DOM والـConsole والـSources.',url:'https://developer.chrome.com/docs/devtools/'},{name:'DOM Invader',type:'شبه آلية',use:'مساعدة في تتبع Sources وSinks داخل مختبرات DOM XSS.',url:'https://portswigger.net/burp/documentation/desktop/tools/dom-invader'}]
  },
  {
    id:'auth-sessions', order:7, category:'Authentication', categoryAr:'المصادقة والجلسات',
    title:'Authentication & Session Management', titleAr:'المصادقة وإدارة الجلسات', level:'متوسط',
    tags:['Authentication','Authorization','Session','Brute Force','Credential Stuffing','Enumeration','Fixation','Sequencer','Logout'],
    quick:{definition:'Authentication تثبت من أنت، وAuthorization تحدد ما المسموح لك، والجلسة تحافظ على حالة تسجيل الدخول.',risk:'ضعف كلمات المرور أو التعداد أو إدارة الجلسة قد يسمح بالاستيلاء على حسابات.',remember:'AuthN = مين أنت؟ AuthZ = شو مسموحلك؟'},
    prerequisites:['http-basics'], summary:'سياسات كلمات المرور وBrute Force وCredential Stuffing وUsername Enumeration وSession Fixation وPredictability وLogout.',
    sections:[
      {heading:'Core Concepts',body:'Authentication (AuthN) لإثبات الهوية، Authorization (AuthZ) للتحقق من الصلاحيات، Session لربط الطلبات بالمستخدم بعد تسجيل الدخول.'},
      {heading:'Weak Password Policies & Brute Force',body:'سياسة تسمح بكلمات قصيرة أو شائعة تزيد احتمال التخمين. الحماية: Rate Limiting، MFA، كلمات قوية، مراقبة المحاولات وقفل مدروس.'},
      {heading:'Credential Stuffing',body:'تجربة أزواج Username/Password مسربة من خدمات أخرى بسبب إعادة استخدام كلمات المرور. الحماية: MFA، مراقبة التسريبات، اكتشاف السلوك غير الطبيعي.'},
      {heading:'Username Enumeration',body:'اختلاف الرسالة أو Status أو الزمن بين مستخدم موجود وغير موجود يسمح ببناء قائمة حسابات. الأفضل استخدام رسالة عامة وزمن متقارب.'},
      {heading:'Session Fixation',body:'السيرفر لا يغير Session ID بعد نجاح تسجيل الدخول، فيبقى المعرّف القديم صالحاً. الحماية: تدوير Session ID عند Login وتغيير الصلاحيات.'},
      {heading:'Predictable Session Tokens',body:'معرّفات جلسة قليلة العشوائية يمكن توقعها. Burp Sequencer يساعد في تحليل Entropy على عينات مصرح بها.'},
      {heading:'Insecure Logout',body:'حذف Cookie من المتصفح فقط بدون إبطال الجلسة في السيرفر. اختبار المختبر: حفظ Cookie، Logout، ثم إعادة طلب محمي بالـCookie القديمة.'},
      {heading:'الحماية الشاملة',body:'Session IDs عشوائية، Cookies آمنة، انتهاء زمني، تدوير بعد Login، إبطال Logout، MFA، Rate Limits، ومراقبة الجلسات.'}
    ],
    terms:[['Authentication','المصادقة'],['Authorization','الصلاحيات / التفويض'],['MFA','مصادقة متعددة العوامل'],['Brute Force','تخمين مكثف'],['Credential Stuffing','حشو بيانات اعتماد مسربة'],['Enumeration','تعداد'],['Session Fixation','تثبيت الجلسة'],['Entropy','العشوائية المعلوماتية'],['Session Invalidation','إبطال الجلسة']],
    resources:[{name:'PortSwigger Authentication Labs',use:'مختبرات قانونية حول تسجيل الدخول وكلمات المرور وMFA.',url:'https://portswigger.net/web-security/authentication'},{name:'OWASP Authentication Cheat Sheet',use:'أفضل ممارسات المصادقة.',url:'https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html'},{name:'OWASP Session Management',use:'مرجع شامل للجلسات والكوكيز.',url:'https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html'}],
    tools:[{name:'Burp Intruder',type:'شبه آلية',use:'اختبار معدلات المحاولة والاستجابات داخل مختبر.',url:'https://portswigger.net/burp/documentation/desktop/tools/intruder'},{name:'Burp Sequencer',type:'تحليل',use:'تحليل عشوائية Tokens والجلسات.',url:'https://portswigger.net/burp/documentation/desktop/tools/sequencer'},{name:'Burp Repeater',type:'يدوية',use:'التحقق من إبطال الجلسة بعد Logout.',url:'https://portswigger.net/burp/documentation/desktop/tools/repeater'}]
  },
  {
    id:'access-control', order:8, category:'Authorization', categoryAr:'التحكم بالوصول',
    title:'Access Control, IDOR & Privilege Escalation', titleAr:'الصلاحيات وIDOR ورفع الصلاحيات', level:'متوسط',
    tags:['Access Control','IDOR','BOLA','Vertical','Horizontal','RBAC','Function Level'],
    quick:{definition:'خلل Access Control يحدث عندما ينفذ السيرفر طلباً أو يعرض Object بدون التأكد أن المستخدم الحالي يملك الصلاحية.',risk:'قد يكشف بيانات مستخدمين آخرين أو يسمح بوظائف Admin.',remember:'لا تثق بالـID أو Role القادم من المستخدم؛ تحقق على السيرفر في كل Request.'},
    prerequisites:['auth-sessions'], summary:'رفع الصلاحيات العمودي والأفقي، IDOR، Missing Function-Level Controls وRBAC.',
    sections:[
      {heading:'Vertical Privilege Escalation — رفع عمودي',body:'مستخدم منخفض الصلاحيات يصل لوظيفة أعلى مثل Admin Panel أو حذف مستخدم.'},
      {heading:'Horizontal Privilege Escalation — رفع أفقي',body:'مستخدم يصل إلى بيانات مستخدم آخر بنفس مستوى الصلاحية، مثل تغيير profile/123 إلى profile/124.'},
      {heading:'IDOR / BOLA',body:'التطبيق يعرض ID مباشر لكائن ولا يتحقق أن المستخدم يملك هذا الكائن. قد يظهر في URL أو JSON Body أو Header أو Filename.'},
      {heading:'Lab Workflow',body:`1) سجل بحساب عادي. 2) اعثر على Request يحتوي ID. 3) أرسله إلى Repeater. 4) غيّر ID إلى Object اختباري آخر. 5) قارن 200/403 والبيانات. استخدم حسابين تملكهما داخل المختبر لتجنب الوصول لبيانات حقيقية.`},
      {heading:'Missing Function-Level Access Control',body:'إخفاء زر Admin في الواجهة لا يكفي. يجب أن يرفض السيرفر Endpoint نفسه عندما يطلبه مستخدم غير مخول.'},
      {heading:'RBAC — التحكم حسب الدور',body:'ربط Permissions بأدوار مثل Student وTeacher وAdmin، لكن القرار النهائي يجب تنفيذه على السيرفر لكل Request.'},
      {heading:'الحماية',body:'Server-Side Authorization، ربط Object بالمستخدم أو Tenant، Deny by Default، اختبارات صلاحيات تلقائية، وعدم الاعتماد على IDs غير قابلة للتخمين كحماية وحيدة.'}
    ],
    terms:[['Access Control','التحكم بالوصول'],['Object','كائن / سجل'],['IDOR','مرجع مباشر غير آمن لكائن'],['BOLA','ضعف صلاحية على مستوى الكائن'],['Vertical Escalation','رفع عمودي'],['Horizontal Escalation','رفع أفقي'],['RBAC','تحكم بالوصول حسب الدور'],['Deny by Default','الرفض افتراضياً']],
    resources:[{name:'PortSwigger Access Control Labs',use:'مختبرات IDOR ورفع الصلاحيات والتحكم على مستوى الوظائف.',url:'https://portswigger.net/web-security/access-control'},{name:'OWASP Authorization Cheat Sheet',use:'مبادئ بناء Authorization آمنة.',url:'https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html'}],
    tools:[{name:'Burp Repeater',type:'يدوية',use:'تعديل IDs وRoles ومقارنة الاستجابة بين حسابين تجريبيين.',url:'https://portswigger.net/burp/documentation/desktop/tools/repeater'},{name:'Autorize Extension',type:'شبه آلية',use:'مقارنة طلبات مستخدم بصلاحيات مختلفة داخل اختبار مصرح.',url:'https://github.com/Quitten/Autorize'}]
  },
  {
    id:'command-injection', order:9, category:'Injection', categoryAr:'ثغرات الحقن',
    title:'OS Command Injection', titleAr:'حقن أوامر نظام التشغيل', level:'متوسط',
    tags:['CMDi','Command Injection','Shell','Metacharacters','RCE','whoami'],
    quick:{definition:'تحدث عندما يمرر التطبيق مدخل المستخدم إلى Shell Command بدون فصل أو تحقق آمن.',risk:'قد تسمح بتنفيذ أوامر بصلاحية مستخدم خدمة الويب، وقد تصل إلى RCE.',remember:'Input صار جزءاً من Command بدلاً من أن يبقى Data.'},
    prerequisites:['http-basics'], summary:'أماكن ظهور CMDi، فواصل الأوامر، التحقق الآمن والحماية.',
    sections:[
      {heading:'أماكن شائعة',body:'Ping وTraceroute وأدوات التشخيص وتحويل الملفات والبحث داخل النظام وأي وظيفة تستدعي OS Command.'},
      {heading:'الفكرة',body:`التطبيق قد يبني أمراً مثل <code>ping USER_INPUT</code>. إذا مرر USER_INPUT إلى Shell مباشرة، يمكن لمحارف التحكم تغيير معنى الأمر.`},
      {heading:'Metacharacters — محارف التحكم',body:'في مختبرات Linux قد يكون للفواصل مثل semicolon أو AND/OR أو pipe معنى خاص. يختلف السلوك حسب Shell ونظام التشغيل وسياق الاقتباس.'},
      {heading:'التحقق داخل مختبر',body:'استخدم أمراً غير مدمر مثل عرض هوية المستخدم داخل بيئة محلية. ظهور ناتج الأمر الإضافي يثبت أن المدخل وصل إلى Shell.'},
      {heading:'Blind Command Injection',body:'إذا لم يظهر Output، يمكن التحقق بإشارة زمنية أو اتصال OAST مخصص للمختبر، مع مقارنة النتائج وتجنب التأثير.'},
      {heading:'الحماية',body:'تجنب Shell واستخدم APIs مباشرة، Allowlist صارمة، تمرير Arguments كمصفوفة لا كنص، أقل صلاحية، عزل العملية وتسجيل المحاولات.'}
    ],
    terms:[['Shell','مفسر الأوامر'],['Command','أمر نظام'],['Metacharacter','محرف تحكم'],['RCE','تنفيذ كود عن بعد'],['Blind Injection','حقن أعمى'],['Least Privilege','أقل صلاحية']],
    resources:[{name:'PortSwigger OS Command Injection',use:'شرح ومختبرات قانونية.',url:'https://portswigger.net/web-security/os-command-injection'},{name:'OWASP Command Injection Defense',use:'مبادئ الحماية والتصميم الآمن.',url:'https://cheatsheetseries.owasp.org/cheatsheets/OS_Command_Injection_Defense_Cheat_Sheet.html'}],
    tools:[{name:'Burp Repeater',type:'يدوية',use:'تعديل المدخلات ومقارنة Output والزمن.',url:'https://portswigger.net/burp/documentation/desktop/tools/repeater'},{name:'Interactsh / Collaborator',type:'OAST',use:'التحقق من التفاعلات الخارجية في Blind Injection داخل بيئة مصرح بها.',url:'https://github.com/projectdiscovery/interactsh'}]
  },
  {
    id:'file-inclusion', order:10, category:'Server-Side', categoryAr:'ثغرات جهة السيرفر',
    title:'LFI, RFI & Log Poisoning', titleAr:'تضمين الملفات المحلية والخارجية وتسميم السجلات', level:'متقدم',
    tags:['LFI','RFI','Directory Traversal','PHP Wrapper','Log Poisoning','RCE'],
    quick:{definition:'File Inclusion تظهر عندما يستخدم التطبيق مدخل المستخدم لبناء مسار ملف يتم قراءته أو تضمينه بدون ضوابط.',risk:'قد تؤدي لقراءة ملفات حساسة أو كشف Source Code، وفي ظروف محددة إلى تنفيذ كود.',remember:'Traversal يقرأ ملفاً؛ Inclusion قد يفسر الملف ككود حسب الوظيفة والإعداد.'},
    prerequisites:['http-basics','command-injection'], summary:'الفرق بين Traversal وLFI وRFI وPHP wrappers وسلسلة Log Poisoning.',
    sections:[
      {heading:'LFI — Local File Inclusion',body:'إجبار التطبيق على تضمين ملف موجود على السيرفر. الأثر يعتمد على وظيفة PHP المستخدمة وإعدادات السيرفر ومحتوى الملف.'},
      {heading:'Directory Traversal',body:'استخدام تسلسل رجوع للوصول إلى ملف خارج المجلد المتوقع. قد يكون الأثر قراءة ملف فقط، وهو مختلف عن تنفيذ الكود.'},
      {heading:'PHP Filter Wrapper',body:'بعض Wrappers قد تسمح بعرض Source Code في مختبرات PHP عند استخدامها في Function تسمح بذلك. النتيجة تكون أحياناً Base64 وتحتاج Decode.'},
      {heading:'Log Poisoning',body:'سلسلة متعددة الشروط: إدخال نص داخل Log، ثم وجود LFI يضمّن Log، ثم تفسير النص كـPHP. ليست كل LFI قابلة لهذا السيناريو.'},
      {heading:'RFI — Remote File Inclusion',body:'تضمين محتوى من URL خارجي. في PHP الحديث يحتاج عادة إعداداً خطيراً مثل allow_url_include=on، ولذلك هو أندر من LFI.'},
      {heading:'الحماية',body:'عدم استخدام Input لتحديد مسار مباشر، Mapping داخلي للملفات، Canonicalization، Allowlist، تعطيل الإعدادات الخطرة، صلاحيات ملفات محدودة وفصل Logs عن التنفيذ.'}
    ],
    terms:[['LFI','تضمين ملف محلي'],['RFI','تضمين ملف خارجي'],['Directory Traversal','اجتياز المجلدات'],['Wrapper','غلاف بروتوكول'],['Log Poisoning','تسميم السجلات'],['Canonical Path','المسار الموحّد']],
    resources:[{name:'PortSwigger Path Traversal',use:'مختبرات قراءة الملفات ومساراتها.',url:'https://portswigger.net/web-security/file-path-traversal'},{name:'OWASP File Inclusion',use:'معلومات دفاعية عن LFI/RFI.',url:'https://owasp.org/www-community/attacks/File_Inclusion'}],
    tools:[{name:'Burp Repeater',type:'يدوية',use:'تعديل Parameters والمسارات والتحقق من الاستجابة.',url:'https://portswigger.net/burp/documentation/desktop/tools/repeater'},{name:'CyberChef',type:'تحليل',use:'فك Base64 أو تحويل البيانات التي تظهر من Wrappers.',url:'https://gchq.github.io/CyberChef/'}]
  },
  {
    id:'xxe', order:11, category:'Server-Side', categoryAr:'ثغرات جهة السيرفر',
    title:'XML External Entity (XXE)', titleAr:'الكيانات الخارجية في XML', level:'متقدم',
    tags:['XML','DTD','Entity','XXE','In-Band','Blind','OOB','LFD','SSRF'],
    quick:{definition:'XXE تحدث عندما يعالج XML Parser كيانات خارجية غير موثوقة تسمح بقراءة Resource أو طلبه من السيرفر.',risk:'قد تؤدي إلى كشف ملفات محلية أو SSRF أو تفاعلات خارجية.',remember:'XML + DTD + External Entity + Parser غير آمن.'},
    prerequisites:['http-basics'], summary:'أساسيات XML وDTD والكيانات، In-Band وBlind/OOB XXE وعلاقتها بـLFD وSSRF.',
    sections:[
      {heading:'XML وDTD وEntity',body:'XML لغة لتخزين ونقل البيانات. DTD يمكنه تعريف بنية وEntities. Internal Entity تستبدل بقيمة داخلية، أما External Entity فتطلب Resource خارجي.'},
      {heading:'اكتشاف Endpoint يقبل XML',body:'ابحث عن Content-Type: application/xml أو SOAP أو Import/Upload XML. تغيير JSON إلى XML لا يعني أن السيرفر سيقبله؛ راقب Parsing Error أو استجابة منطقية.'},
      {heading:'In-Band XXE',body:'التطبيق يعكس قيمة عنصر XML في Response، فيظهر محتوى Resource المطلوب مباشرة داخل الاستجابة في المختبر.'},
      {heading:'Blind / OOB XXE',body:'لا تظهر البيانات في Response، لذلك نراقب تفاعلاً خارجياً عبر Burp Collaborator أو Interactsh. استخراج البيانات قد يحتاج External DTD وتختلف القيود حسب Parser.'},
      {heading:'LFD — Local File Disclosure',body:'استخدام file URI لقراءة ملف محلي إذا سمح Parser والسياسات بذلك.'},
      {heading:'SSRF through XXE',body:'استخدام http/https يجعل السيرفر يطلب عنواناً داخلياً أو خارجياً. هذا يربط XXE بثغرة SSRF.'},
      {heading:'الحماية',body:'تعطيل DTD والكيانات الخارجية، استخدام Parsers آمنة ومحدثة، Allowlist للمدخلات، Network Egress Controls، وتجنب XML غير الضروري.'}
    ],
    terms:[['XML','لغة ترميز قابلة للتوسعة'],['DTD','تعريف نوع المستند'],['Entity','كيان / اختصار'],['External Entity','كيان خارجي'],['In-Band','ضمن الاستجابة'],['Out-of-Band','خارج مسار الاستجابة'],['LFD','كشف ملف محلي'],['Parser','محلل XML']],
    resources:[{name:'PortSwigger XXE Labs',use:'مختبرات In-Band وBlind وOOB وSSRF عبر XXE.',url:'https://portswigger.net/web-security/xxe'},{name:'OWASP XXE Prevention',use:'تعطيل DTD والكيانات الخارجية حسب اللغة.',url:'https://cheatsheetseries.owasp.org/cheatsheets/XML_External_Entity_Prevention_Cheat_Sheet.html'}],
    tools:[{name:'Burp Repeater',type:'يدوية',use:'تعديل XML وContent-Type وتحليل الاستجابة.',url:'https://portswigger.net/burp/documentation/desktop/tools/repeater'},{name:'Burp Collaborator / Interactsh',type:'OAST',use:'التحقق من OOB XXE داخل مختبر قانوني.',url:'https://portswigger.net/burp/documentation/desktop/tools/collaborator'},{name:'Python HTTP Server',type:'مختبر محلي',use:'استقبال طلبات في شبكة مختبرية عند تعلم External DTD.',url:'https://docs.python.org/3/library/http.server.html'}]
  },
  {
    id:'sensitive-data', order:12, category:'Data Protection', categoryAr:'حماية البيانات',
    title:'Sensitive Data Exposure', titleAr:'كشف البيانات الحساسة', level:'متوسط',
    tags:['Sensitive Data','HTTP','TLS','LocalStorage','Cookies','PII','API Leakage','Hardcoded Secrets','Wireshark'],
    quick:{definition:'كشف البيانات الحساسة يعني إرسالها أو تخزينها أو إظهارها بطريقة تسمح لغير المخولين بالوصول إليها.',risk:'قد يكشف كلمات مرور وPII وTokens وAPI Keys ويؤدي للاستيلاء على الحسابات.',remember:'Data in Transit + Data at Rest.'},
    prerequisites:['http-basics'], summary:'البيانات أثناء النقل والتخزين، Browser Storage، Cookies، API Responses والأسرار داخل Source Code.',
    sections:[
      {heading:'Data in Transit — أثناء النقل',body:'استخدام HTTP في صفحات حساسة يجعل البيانات قابلة للرؤية على الشبكة المحلية. HTTPS/TLS يحمي السرية والسلامة أثناء النقل.'},
      {heading:'Weak TLS Configuration',body:'دعم بروتوكولات قديمة أو Ciphers ضعيفة يزيد المخاطر. التقييم يحتاج أدوات مخصصة وتحليل السياق، وليس كل ملاحظة تعني اختراقاً فورياً.'},
      {heading:'Insecure Browser Storage',body:'LocalStorage وSessionStorage متاحان لـJavaScript في نفس Origin، لذلك تخزين Tokens حساسة يزيد أثر XSS.'},
      {heading:'Insecure Cookies',body:'غياب HttpOnly يسمح للسكريبت بقراءة Cookie، وغياب Secure قد يسمح بإرسالها على HTTP إذا كان الموقع يدعمه، وSameSite يساعد ضد بعض CSRF.'},
      {heading:'Excessive Data in API Responses',body:'قد يعيد السيرفر حقولاً حساسة داخل JSON ثم تخفيها الواجهة فقط. الأمن يجب أن يمنع إرسال البيانات غير اللازمة من الأصل.'},
      {heading:'Hardcoded Secrets',body:'أي Secret يصل إلى JavaScript أو HTML في المتصفح يمكن للمستخدم رؤيته. لا ترسل Database Password أو Private API Key إلى Client.'},
      {heading:'الحماية',body:'HTTPS صحيح، أقل قدر من البيانات، تشفير مناسب للتخزين، Secret Managers، عدم تسجيل الأسرار في Logs، Cookies آمنة، وفصل بيانات Frontend العامة عن أسرار Backend.'}
    ],
    terms:[['PII','معلومات تعريف شخصية'],['Data in Transit','بيانات أثناء النقل'],['Data at Rest','بيانات أثناء التخزين'],['Plaintext','نص واضح'],['Cipher Suite','حزمة خوارزميات تشفير'],['Hardcoded Secret','سر مكتوب داخل الكود'],['Data Minimization','تقليل البيانات']],
    resources:[{name:'SSL Labs',use:'تقييم إعداد TLS لنظام تملكه أو مصرح باختباره.',url:'https://www.ssllabs.com/ssltest/'},{name:'OWASP Cryptographic Storage',use:'مبادئ تخزين البيانات الحساسة.',url:'https://cheatsheetseries.owasp.org/cheatsheets/Cryptographic_Storage_Cheat_Sheet.html'},{name:'OWASP Secrets Management',use:'إدارة الأسرار بعيداً عن Source Code.',url:'https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html'}],
    tools:[{name:'Wireshark',type:'تحليل شبكة',use:'فهم ظهور البيانات في HTTP داخل شبكة مختبر.',url:'https://www.wireshark.org/'},{name:'Browser DevTools',type:'يدوية',use:'فحص Storage وCookies وNetwork Responses وSources.',url:'https://developer.chrome.com/docs/devtools/'},{name:'Nmap ssl-enum-ciphers',type:'نشط',use:'عرض بروتوكولات وCiphers لخدمة TLS مصرح بها.',url:'https://nmap.org/nsedoc/scripts/ssl-enum-ciphers.html'}]
  },
  {
    id:'misconfig', order:13, category:'Configuration', categoryAr:'الإعدادات الأمنية',
    title:'Security Misconfiguration & CORS', titleAr:'سوء الإعداد الأمني وCORS', level:'متوسط',
    tags:['Misconfiguration','Default Credentials','Verbose Errors','Services','Default Files','CORS','Headers','Nikto','HSTS'],
    quick:{definition:'سوء الإعداد الأمني هو إعداد افتراضي أو زائد أو مكشوف يجعل النظام أضعف حتى لو لم يوجد خطأ برمجي مباشر.',risk:'قد يكشف معلومات أو خدمات أو ملفات، أو يفعّل ثغرات أكبر مثل RFI وXXE وSSRF.',remember:'قلل الخدمات والملفات، أخفِ التفاصيل، اضبط Headers وCORS بدقة.'},
    prerequisites:['http-basics','recon'], summary:'Default Credentials وVerbose Errors والخدمات والملفات الزائدة وCORS وترويسات الحماية.',
    sections:[
      {heading:'Default Credentials',body:'الحسابات الافتراضية على Admin Panels أو قواعد البيانات أو الأجهزة خطر كبير. يجب تغييرها أو تعطيل الحساب الافتراضي.'},
      {heading:'Verbose Error Messages',body:'Stack Traces وSQL Errors والمسارات الداخلية وإصدارات Framework تساعد على Fingerprinting. للمستخدم تعرض رسالة عامة، والتفاصيل تسجل داخلياً.'},
      {heading:'Unnecessary Services',body:'الخدمات القديمة أو غير المستخدمة تزيد Attack Surface. افحص الحاجة، حدّث، قيّد الشبكة أو أزل الخدمة.'},
      {heading:'Default/Test/Backup Files',body:'ملفات مثل info.php أو test.jsp أو config.bak قد تكشف إصداراً أو إعداداً أو Source Code. تحقق يدوياً من نتائج الأدوات.'},
      {heading:'CORS Misconfiguration',body:'الخطر الحقيقي عندما يثق السيرفر بـOrigin غير موثوق، خصوصاً مع Access-Control-Allow-Credentials: true، فيسمح لموقع خارجي بقراءة بيانات المستخدم.'},
      {heading:'HTTP Security Headers',body:'CSP وHSTS وX-Frame-Options وX-Content-Type-Options تساعد المتصفح على التصرف بأمان. يجب ضبطها حسب التطبيق، لا نسخ إعداد واحد لكل المواقع.'},
      {heading:'Misconfigurations Enabling Other Attacks',body:'allow_url_include قد يفعّل RFI، XML Parser غير الآمن يفعّل XXE، وقواعد Egress أو منطق URL الواسع يزيد SSRF.'},
      {heading:'الحماية',body:'Hardening Baseline، إزالة الافتراضي، Patch Management، Infrastructure as Code مع مراجعة، Least Privilege، بيئات منفصلة، فحص دوري ومراقبة تغير الإعداد.'}
    ],
    terms:[['Security Misconfiguration','سوء إعداد أمني'],['Attack Surface','سطح الهجوم'],['Default Credential','بيانات اعتماد افتراضية'],['Verbose Error','خطأ مفصل'],['Hardening','تقوية النظام'],['CORS','مشاركة الموارد بين Origins'],['Credentialed Request','طلب يحتوي بيانات اعتماد']],
    resources:[{name:'OWASP Security Misconfiguration',use:'تصنيف وأمثلة للمشاكل الشائعة.',url:'https://owasp.org/Top10/A05_2021-Security_Misconfiguration/'},{name:'OWASP HTTP Headers',use:'إعدادات الترويسات الدفاعية.',url:'https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html'},{name:'PortSwigger CORS',use:'شرح ومختبرات CORS القانونية.',url:'https://portswigger.net/web-security/cors'}],
    tools:[{name:'Nikto',type:'آلية',use:'فحص ملفات افتراضية وبعض مشكلات خادم الويب مع ضرورة التحقق اليدوي.',url:'https://github.com/sullo/nikto'},{name:'Nmap',type:'نشط',use:'معرفة الخدمات والإصدارات المكشوفة.',url:'https://nmap.org/'},{name:'SecurityHeaders.com',type:'تحليل خارجي',use:'نظرة سريعة على Headers لموقع تملكه.',url:'https://securityheaders.com/'},{name:'Burp Repeater',type:'يدوية',use:'اختبار Origin مختلف وتحليل CORS داخل مختبر.',url:'https://portswigger.net/burp/documentation/desktop/tools/repeater'}]
  },
  {
    id:'api-security', order:14, category:'API Security', categoryAr:'أمن الـAPI',
    title:'REST, GraphQL, JWT & Modern API Flaws', titleAr:'REST وGraphQL وJWT وثغرات API الحديثة', level:'متقدم',
    tags:['REST','GraphQL','JWT','Bearer','IDOR','BOLA','Mass Assignment','Introspection','Deserialization','SSRF'],
    quick:{definition:'API Security تركز على الصلاحيات على مستوى الكائن والوظيفة والحقول، والتعامل الآمن مع Tokens والمدخلات والطلبات الخارجية.',risk:'API قد تكشف بيانات واسعة أو تسمح بتعديل حقول حساسة أو الوصول إلى خدمات داخلية.',remember:'اختبر Object + Function + Property + Authentication.'},
    prerequisites:['http-basics','auth-sessions','access-control'], summary:'REST وGraphQL وJWT وBOLA/Mass Assignment وIntrospection وDeserialization وSSRF.',
    sections:[
      {heading:'REST',body:'أسلوب معماري Resource-Based يستخدم HTTP Methods عادة: GET للقراءة، POST للإنشاء، PUT/PATCH للتعديل وDELETE للحذف. Stateless يعني أن كل طلب يحمل ما يحتاجه لمعالجته.'},
      {heading:'GraphQL',body:'Query Language غالباً على Endpoint واحد. Schema يحدد Types وQueries وMutations، والعميل يحدد الحقول التي يريدها.'},
      {heading:'JWT Authentication',body:'بعد Login قد يرجع السيرفر JWT ويُرسل لاحقاً داخل Authorization: Bearer. السيرفر يجب أن يتحقق من Signature وClaims مثل exp وiss وaud والصلاحيات.'},
      {heading:'ملاحظة مهمة عن Tokens',body:'الـAPIs ليست دائماً بلا Session Cookies، وJWT ليس مشفراً افتراضياً؛ Base64URL يسمح بقراءة Header وPayload، والحماية تعتمد على التوقيع والإعداد الصحيح.'},
      {heading:'API IDOR / BOLA',body:'تغيير Order ID أو User ID والوصول إلى Object لا يملكه المستخدم. الحماية: Object-Level Authorization لكل طلب.'},
      {heading:'Mass Assignment / BOPLA',body:'ربط JSON Body كاملاً مع Model قد يسمح بإضافة حقول مثل isAdmin أو account_balance. الحماية: Allowlist للحقول القابلة للتعديل وDTOs منفصلة.'},
      {heading:'GraphQL Introspection',body:'ميزة مفيدة للتطوير تكشف Schema. ليست ثغرة وحدها، لكنها تسهل الاستكشاف. الخطر الحقيقي في ضعف الصلاحيات داخل Queries وMutations.'},
      {heading:'Insecure Deserialization',body:'إعادة بناء Object غير موثوق قد تسمح بالتلاعب أو في ظروف معينة Gadget Chain وتنفيذ كود. لا يكفي أن تكون القيمة Base64؛ يجب تأكيد Format وسلوك Deserializer.'},
      {heading:'SSRF',body:'Endpoint يأخذ URL ويجعل السيرفر يطلبه، مثل Webhook أو Avatar from URL أو PDF Generator. الخطر في الوصول لشبكات داخلية أو Metadata أو خدمات غير مكشوفة.'},
      {heading:'الحماية',body:'Schema Validation، Allowlist للحقول والـURLs، Object/Function Authorization، Rate Limits، JWT Verification صحيح، تعطيل Deserialization غير الآمن، Network Egress Controls ومراقبة API.'}
    ],
    terms:[['REST','أسلوب معماري للـAPI'],['Resource','مورد'],['GraphQL','لغة استعلام للـAPI'],['Schema','مخطط الأنواع والعمليات'],['Mutation','عملية تغير البيانات'],['Bearer Token','رمز حامل'],['JWT','رمز ويب JSON'],['Mass Assignment','إسناد جماعي للحقول'],['Introspection','استعلام مخطط GraphQL'],['Serialization','تحويل كائن إلى تمثيل منقول'],['Deserialization','إعادة بناء الكائن'],['Gadget Chain','سلسلة دوال موجودة تُستغل أثناء فك الكائن'],['SSRF','تزوير طلب من جهة السيرفر']],
    resources:[{name:'OWASP API Security Top 10',use:'مرجع أساسي لمخاطر API الحديثة.',url:'https://owasp.org/API-Security/'},{name:'PortSwigger API Testing',use:'مختبرات API وMass Assignment وGraphQL.',url:'https://portswigger.net/web-security/api-testing'},{name:'PortSwigger SSRF',use:'شرح ومختبرات SSRF.',url:'https://portswigger.net/web-security/ssrf'},{name:'PortSwigger Deserialization',use:'شرح آمن ومختبرات قانونية.',url:'https://portswigger.net/web-security/deserialization'}],
    tools:[{name:'Burp Suite',type:'يدوية/شبه آلية',use:'تحليل REST وGraphQL وJWT والـAuthorization.',url:'https://portswigger.net/burp'},{name:'Postman',type:'API Client',use:'تنظيم Requests واختبار Schemas في بيئة التطوير.',url:'https://www.postman.com/'},{name:'CyberChef',type:'تحليل',use:'قراءة Base64URL وJWT وتحويل البيانات دون اعتبار Decode تجاوزاً للتوقيع.',url:'https://gchq.github.io/CyberChef/'},{name:'GraphQL Voyager',type:'تصوير Schema',use:'عرض Schema GraphQL في بيئة تملكها.',url:'https://github.com/IvanGoncharov/graphql-voyager'}]
  },
  {
    id:'logic-flaws', order:15, category:'Business Logic', categoryAr:'منطق العمل',
    title:'Business Logic Flaws & Race Conditions', titleAr:'ثغرات منطق العمل وحالات السباق', level:'متقدم',
    tags:['Logic Flaw','Price Tampering','Parameter Manipulation','Multi-Step','Race Condition','Concurrency','Coupon'],
    quick:{definition:'ثغرة منطق العمل تستغل افتراضاً خاطئاً في تسلسل العملية أو القيم أو التزامن، رغم أن الكود قد يعمل بدون Error.',risk:'قد تسمح بتغيير سعر أو تكرار خصم أو تخطي دفع أو تنفيذ عملية أكثر من مرة.',remember:'لا تختبر Input فقط؛ اختبر ترتيب الخطوات والوقت والحالة.'},
    prerequisites:['http-basics','api-security'], summary:'Price Tampering وMulti-Step Process Abuse وRace Conditions وطرق الحماية المنطقية.',
    sections:[
      {heading:'Price Tampering / Parameter Manipulation',body:'الواجهة ترسل price أو quantity أو item_id والسيرفر يثق بها بدل حساب القيمة من قاعدة البيانات. يجب أن يعيد السيرفر حساب السعر والمخزون والخصم.'},
      {heading:'اختبارات منطقية',body:'داخل مختبر: تعديل Quantity، تكرار Coupon، إرسال قيمة حدية أو سالبة، تبديل Item ID، إعادة الطلب النهائي أو إرسال Step خارج الترتيب.'},
      {heading:'Multi-Step Process Abuse',body:'العملية المتوقعة Cart → Shipping → Payment → Confirm. إذا لم يتحقق السيرفر من State الحقيقية، قد يتم تخطي Payment أو إعادة Confirm.'},
      {heading:'Race Conditions',body:'عدة Requests متزامنة تمر من Check قبل أن يتم Update. مثال: Coupon لمرة واحدة ينجح أكثر من مرة أو آخر قطعة تباع مرتين.'},
      {heading:'Check-Then-Act',body:'المشكلة عندما تكون عملية التحقق والتعديل منفصلتين وغير ذريتين. طلبان يريان الحالة القديمة ثم ينفذان التعديل.'},
      {heading:'الحماية',body:'Transactions وAtomic Operations وLocks المناسبة وIdempotency Keys وServer-Side State Machines وUnique Constraints وإعادة الحساب من مصدر موثوق.'}
    ],
    terms:[['Business Logic','منطق العمل'],['Parameter Manipulation','التلاعب بالمعاملات'],['State','حالة العملية'],['Replay','إعادة إرسال'],['Race Condition','حالة سباق'],['Concurrency','تزامن'],['Atomic Operation','عملية ذرية'],['Idempotency Key','مفتاح يمنع تكرار العملية']],
    resources:[{name:'PortSwigger Business Logic',use:'مختبرات تخطي العمليات والتلاعب المنطقي.',url:'https://portswigger.net/web-security/logic-flaws'},{name:'PortSwigger Race Conditions',use:'مختبرات التزامن وطرق إرسال الطلبات المتوازية.',url:'https://portswigger.net/web-security/race-conditions'}],
    tools:[{name:'Burp Repeater',type:'يدوية',use:'إعادة ترتيب الخطوات وإعادة الطلبات ومقارنة الحالة.',url:'https://portswigger.net/burp/documentation/desktop/tools/repeater'},{name:'Burp Intruder',type:'شبه آلية',use:'إرسال عدة طلبات واختبار التكرار والتزامن داخل مختبر.',url:'https://portswigger.net/burp/documentation/desktop/tools/intruder'},{name:'Turbo Intruder',type:'متقدم',use:'اختبار Race Conditions بدقة في مختبرات مصرح بها.',url:'https://github.com/PortSwigger/turbo-intruder'}]
  }
];

window.CYBER_GLOSSARY = [
  ['API','Application Programming Interface — واجهة برمجة التطبيقات'],
  ['Attack Surface','سطح الهجوم: كل النقاط الممكن الوصول إليها'],
  ['Authentication','المصادقة: إثبات الهوية'],
  ['Authorization','التفويض/الصلاحيات: ما المسموح فعله'],
  ['BOLA','Broken Object Level Authorization — ضعف صلاحية على مستوى الكائن'],
  ['CORS','Cross-Origin Resource Sharing — مشاركة الموارد بين Origins'],
  ['CSP','Content Security Policy — سياسة أمان المحتوى'],
  ['Endpoint','نقطة وصول أو مسار وظيفة في التطبيق'],
  ['Exploit','استغلال ثغرة لتحقيق تأثير'],
  ['False Positive','نتيجة أداة توحي بمشكلة غير موجودة فعلياً'],
  ['Header','ترويسة تحمل معلومات إضافية عن HTTP'],
  ['JWT','JSON Web Token — رمز ويب JSON'],
  ['Payload','المدخل أو الحمولة المستخدمة للاختبار'],
  ['PoC','Proof of Concept — إثبات مفهوم'],
  ['Privilege Escalation','رفع الصلاحيات'],
  ['RCE','Remote Code Execution — تنفيذ كود عن بعد'],
  ['Request','طلب يرسله العميل إلى السيرفر'],
  ['Response','استجابة يرجعها السيرفر'],
  ['Session','جلسة تحافظ على حالة المستخدم'],
  ['SSRF','Server-Side Request Forgery — تزوير طلب من جهة السيرفر'],
  ['Vulnerability','ثغرة أو نقطة ضعف أمنية'],
  ['Wordlist','قائمة كلمات تستخدم في الاختبار الآلي']
];

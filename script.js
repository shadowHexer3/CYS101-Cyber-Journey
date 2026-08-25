const lectures=[
{
id:1,icon:"🔐",title:"Key Concepts",ar:"المفاهيم الأساسية",
sub:"Cybersecurity, CIA, security policy, threats, attacks and adversaries",arsub:"الأمن السيبراني وCIA والسياسات والتهديدات والهجمات والخصوم",
topics:[
["What is Cybersecurity?","ما هو الأمن السيبراني؟","Cybersecurity is a computing-based discipline involving technology, people, information and processes to enable assured operations.","هو تخصص حاسوبي يجمع التقنية والأشخاص والمعلومات والعمليات لتمكين العمليات الآمنة.","creation, operation, analysis and testing of secure computer systems","يشمل إنشاء وتشغيل وتحليل واختبار الأنظمة الحاسوبية الآمنة."],
["CIA Triad","مثلث CIA","Confidentiality preserves authorised restrictions on access and disclosure; Integrity protects against improper modification or destruction; Availability ensures timely and reliable access.","السرية تحافظ على قيود الوصول والإفصاح المصرح بها؛ السلامة تحمي من التعديل أو الإتلاف غير المناسب؛ التوافر يضمن الوصول الموثوق وفي الوقت المناسب.","CIA priorities depend on the purpose of the system.","أولوية كل عنصر تعتمد على غرض النظام."],
["CIA Trade-offs","المفاضلات بين CIA","Systems may have limited resources. Confidentiality and integrity can sometimes conflict with availability.","قد تكون الموارد محدودة، وأحياناً تتعارض السرية والسلامة مع التوافر.","Example from the lecture: two-factor authentication improves confidentiality/integrity but can reduce availability.","مثال المحاضرة: المصادقة الثنائية تحسن السرية والسلامة لكنها قد تقلل التوافر."],
["Security Properties","خصائص أمنية إضافية","Non-repudiation means a party cannot deny a message or transaction; authenticity proves who you are and that input is from a trusted source; accountability traces actions to an entity.","عدم التنصل يعني عدم قدرة الطرف على إنكار الرسالة أو المعاملة؛ الأصالة تثبت الهوية ومصدر المدخل؛ المساءلة تربط الأفعال بجهة محددة.","These are presented in the lecture with ISO/IEC 27001.","تُعرض هذه المفاهيم في المحاضرة ضمن ISO/IEC 27001."],
["Security Policy & Mechanism","سياسة وآلية الأمان","A security policy states rules: who, what operation, and which asset. A security mechanism is how those rules are enforced.","سياسة الأمان تحدد القواعد: من، وما العملية، وأي أصل. وآلية الأمان تحدد كيفية تنفيذ القواعد.","Mechanisms may be physical, operating-system based or cryptographic.","قد تكون الآليات مادية أو ضمن نظام التشغيل أو تشفيرية."],
["Vulnerability / Threat / Attack","الثغرة والتهديد والهجوم","A vulnerability is a weakness that could be exploited. A threat is a circumstance/event with potential adverse impact. An attack is an intentional attempt to gain unauthorised access or compromise security properties.","الثغرة نقطة ضعف قابلة للاستغلال؛ التهديد ظرف أو حدث يحتمل أن يؤثر سلباً؛ الهجوم محاولة متعمدة للوصول غير المصرح به أو الإخلال بالخصائص الأمنية.","A successful attack is a threat that has happened.","الهجوم الناجح يمثل تهديداً تحقق فعلياً."],
["Passive vs Active","سلبي مقابل نشط","Passive threats/attacks make no change to the system; active ones make changes.","التهديدات والهجمات السلبية لا تغيّر النظام؛ النشطة تُحدث تغييرات فيه.","Lecture example: password guessing is passive; entering a very long password is active.","مثال المحاضرة: تخمين كلمة المرور سلبي؛ إدخال كلمة مرور طويلة جداً نشط."],
["Insider vs Outsider","داخلي مقابل خارجي","An insider usually has legitimate access but misuses it. An outsider needs to take over insider privileges.","الداخلي يمتلك عادة وصولاً مشروعاً لكنه يسيء استخدامه؛ الخارجي يحتاج للاستحواذ على صلاحيات مستخدم داخلي.","Think access first, not motivation only.","ركزي أولاً على طبيعة الوصول، وليس الدافع فقط."],
["Countermeasures","الإجراءات المضادة","Countermeasures are technical or operational means intended to prevent a successful attack.","الإجراءات المضادة وسائل تقنية أو تشغيلية تهدف لمنع نجاح الهجوم.","The lecture lists why security is hard: many attacks, one success is enough, placement matters, secrets, attacker/defender competition, monitoring, usability and afterthought problems.","توضح المحاضرة أن الأمن صعب بسبب تعدد الهجمات وكفاية نجاح هجوم واحد ومكان الدفاع والمراقبة المستمرة وغيرها."],
["Hackers & Ethics","الهاكرز والأخلاقيات","White, grey and black hat categories are discussed. General rules include: ask permission or hack your own system; knowing how does not mean you should; actions matter, not only motivation.","تناقش المحاضرة White/Gray/Black Hat. ومن قواعدها: استأذني أو اختبري نظامج؛ معرفة الطريقة لا تعني وجوب استخدامها؛ الفعل أهم من الدافع فقط.","Grey-hat issues include unintended consequences, illustrated by the Morris worm case.","تشمل قضايا الـGrey Hat العواقب غير المقصودة، مع مثال Morris worm."],
["Adversaries","الخصوم","An adversary is an individual, group, organisation or government conducting or intending detrimental activities. They vary in ability, resources and motivations.","الخصم فرد أو مجموعة أو منظمة أو حكومة تقوم أو تنوي القيام بأنشطة ضارة، وتختلف قدراتهم ومواردهم ودوافعهم.","Lecture examples: cyber criminals, activists/hacktivists and state-sponsored organisations/APTs.","أمثلة المحاضرة: مجرمو الإنترنت، الناشطون، والمنظمات المدعومة من الدول/APTs."]
],
challenge:{q:"A system adds two-factor authentication. Which CIA trade-off from the lecture is illustrated?",ar:"نظام أضاف المصادقة الثنائية. أي مفاضلة من CIA توضحها المحاضرة؟",opts:["It can improve confidentiality/integrity while reducing availability","It always removes every vulnerability","It changes a passive attack into a firewall"],aropts:["قد تحسن السرية والسلامة مع تقليل التوافر","تزيل كل الثغرات دائماً","تحول الهجوم السلبي إلى جدار ناري"],a:0}
},
{
id:2,icon:"🔑",title:"Cryptosystems & Cryptanalyst",ar:"أنظمة التشفير وتحليل الشفرات",
sub:"Terminology, classical ciphers, cryptanalysis and modern symmetric systems",arsub:"المصطلحات والشفرات الكلاسيكية وتحليل الشفرات والأنظمة المتماثلة الحديثة",
topics:[
["Cryptography","التشفير","Cryptography protects information against an adversary who wishes to intercept or modify data. The lecture connects it to confidentiality and integrity.","التشفير يحمي المعلومات من خصم يريد اعتراض البيانات أو تعديلها، وترتبط أهميته بالسرية والسلامة.","It is used on the web, remote systems and financial systems.","يُستخدم في الويب والأنظمة البعيدة والأنظمة المالية."],
["Core Terminology","المصطلحات الأساسية","Plaintext is readable data; ciphertext is encrypted data; a cipher is the algorithm; encryption turns plaintext into ciphertext; decryption reverses it.","Plaintext بيانات قابلة للقراءة؛ Ciphertext بيانات مشفرة؛ Cipher هي الخوارزمية؛ Encryption يحول النص إلى مشفر؛ Decryption يعكس العملية.","Keep the key secret, not the algorithm.","المفتاح يجب أن يبقى سرياً، وليس الخوارزمية."],
["Classification","تصنيف تقنيات التشفير","Technologies can be classified by operation (substitution/transposition/product), number of keys (symmetric/asymmetric), and processing (block/stream).","يمكن تصنيف التقنيات حسب العملية (استبدال/تبديل/أنظمة مركبة)، وعدد المفاتيح (متماثل/غير متماثل)، وطريقة المعالجة (كتلي/تياري).","The classical examples in this lecture are symmetric.","الأمثلة الكلاسيكية في المحاضرة متماثلة."],
["Keys & Brute Force","المفاتيح والقوة الغاشمة","Keys determine encryption/decryption output. A short key space can be attacked by brute force, meaning trying all combinations.","المفاتيح تحدد ناتج التشفير وفك التشفير. مساحة المفاتيح الصغيرة يمكن مهاجمتها بالقوة الغاشمة، أي تجربة كل الاحتمالات.","The lecture notes that key length should consider attacker power.","يجب أن يؤخذ مستوى قدرة المهاجم بالحسبان عند تحديد طول المفتاح."],
["Computational Security","الأمان الحسابي","A scheme is computationally secure if the cost of breaking it exceeds the value of the information or the time to break it exceeds its useful lifetime.","يكون النظام آمناً حسابياً إذا تجاوزت كلفة كسره قيمة المعلومات أو تجاوز زمن كسره العمر المفيد للمعلومات.","Security is not simply 'unbreakable' in practice.","الأمان ليس مجرد كون النظام غير قابل للكسر نظرياً."],
["Transposition & Columnar","التبديل وColumnar","Transposition changes the order of plaintext characters. Columnar transposition writes characters horizontally into a table and reads columns in order.","التبديل يغير ترتيب أحرف النص. في Columnar تُكتب الأحرف أفقياً ثم تُقرأ الأعمدة حسب الترتيب.","The provided question sheet includes Columnar Transposition practice.","ملف الأسئلة المرفق يتضمن تدريباً على Columnar Transposition."],
["Caesar Cipher","شفرة Caesar","Caesar replaces each letter by a fixed shift. A shift of 3 maps CAT to FDW. Decryption uses the inverse shift.","Caesar تستبدل كل حرف بإزاحة ثابتة. الإزاحة 3 تحول CAT إلى FDW، وفك التشفير يستخدم الإزاحة العكسية.","The lecture asks about the number of possible keys for A-Z.","تطرح المحاضرة سؤال عدد المفاتيح الممكنة للأبجدية الإنجليزية."],
["Substitution Weaknesses","ضعف الاستبدال","Simple substitution preserves relative letter frequencies. Frequency analysis can use common ciphertext letters to infer plaintext mappings.","الاستبدال البسيط يحافظ على تكرار الأحرف النسبي، ويمكن لتحليل التكرار استنتاج المطابقات.","The lecture gives the 26! possible full-alphabet substitutions figure.","تعرض المحاضرة رقم 26! كمساحة احتمالات للاستبدال العام."],
["Vigenère & Polyalphabetic","Vigenère والتشفير متعدد الأبجديات","Vigenère changes the substitution rule for each plaintext character using repeated shifts from a key.","Vigenère يغير قاعدة الاستبدال لكل حرف باستخدام إزاحات متكررة مشتقة من مفتاح.","Longer keywords make frequencies less English-like.","كلما طال المفتاح أصبحت التكرارات أقل شبهاً بتكرار اللغة الإنجليزية."],
["Enigma & OTP","Enigma وOTP","The Enigma used rotors and plugboards to implement polyalphabetic ideas. OTP uses a random key the same length as plaintext and only once; the lecture describes it as achieving perfect secrecy.","استخدمت Enigma دوارات ولوحة توصيل لتنفيذ أفكار متعددة الأبجديات. أما OTP فيستخدم مفتاحاً عشوائياً بطول النص ويُستخدم مرة واحدة، وتصفه المحاضرة بأنه يحقق السرية التامة.","The challenge is practical key generation and handling.","التحدي العملي هو إنشاء المفاتيح وإدارتها."],
["Modern Systems","الأنظمة الحديثة","DES has a 56-bit key and is presented as vulnerable to brute force. AES uses 128/192/256-bit keys. Blowfish has variable key lengths from 1 to 448 bits.","DES بمفتاح 56-bit وتعرضه المحاضرة كضعيف أمام القوة الغاشمة. AES يستخدم 128/192/256-bit. وBlowfish بطول متغير 1–448 bit.","These are modern symmetric-key examples in the lecture.","هذه أمثلة الأنظمة المتماثلة الحديثة في المحاضرة."]
],
challenge:{q:"Why is Caesar easy to attack when the alphabet is A-Z?",ar:"ليش Caesar سهلة الهجوم عندما تكون الأبجدية A-Z؟",opts:["Its key space is very small and shifts are predictable","It uses 448-bit keys","It has no ciphertext"],aropts:["مساحة مفاتيحها صغيرة والإزاحات متوقعة","تستخدم مفاتيح 448-bit","ليس لها نص مشفر"],a:0}
},
{
id:3,icon:"🦠",title:"Malware",ar:"البرمجيات الخبيثة",
sub:"Trojans, viruses, worms, delivery methods, infection targets and payloads",arsub:"Trojan وVirus وWorm وطرق الوصول وأهداف الإصابة والـPayloads",
topics:[
["Malware vs Goodware","Malware مقابل Goodware","Malware is software specifically designed to disrupt, damage or gain unauthorised access. Multiple malware types can be blended.","Malware برمجيات مصممة للتعطيل أو الضرر أو الوصول غير المصرح به. ويمكن دمج أكثر من نوع في هجوم واحد.","The lecture contrasts malicious and legitimate software.","تفرق المحاضرة بين البرمجيات الخبيثة والشرعية."],
["Trojan Horse","حصان طروادة","A Trojan has an overt purpose known to the user and a covert purpose unknown to the user. The user must choose to execute it.","لدى Trojan غرض ظاهر معروف للمستخدم وغرض خفي غير معروف، ويجب أن يختار المستخدم تشغيله.","Examples include fake AV, infostealer and remote access Trojans.","أمثلة: fake AV وinfostealer وRAT."],
["Virus","Virus","A virus inserts itself into one or more files and performs an action. The insertion phase is required; execution need not always happen.","الفيروس يدرج نفسه في ملف أو أكثر وينفذ فعلاً ما. مرحلة الإدراج ضرورية، والتنفيذ ليس بالضرورة دائماً.","The lecture includes executable, boot-sector, memory and document infection examples.","تتضمن المحاضرة إصابة الملفات التنفيذية وقطاع الإقلاع والذاكرة والوثائق."],
["Worm","Worm","A worm copies itself from one computer to another. The lecture lifecycle is: probe, penetrate, download/store (persist), and propagate.","الـWorm ينسخ نفسه من جهاز إلى آخر. ودورة حياته: الاستطلاع، الاختراق، التنزيل/التخزين (الاستمرار)، ثم الانتشار.","The Morris worm is discussed as a historical example.","تتناول المحاضرة Morris worm كمثال تاريخي."],
["Delivery Methods","طرق وصول البرمجيات الخبيثة","Delivery can involve email links/attachments, illegal software copies, network shares, messaging services, USB sticks and drive-by downloads.","يمكن أن تصل عبر روابط/مرفقات البريد، نسخ البرامج غير القانونية، المشاركات الشبكية، خدمات المراسلة، USB، والتنزيلات أثناء التصفح.","Dropper malware can download other malware and multi-stage attacks may use more than one dropper.","قد يقوم Dropper بتنزيل برمجيات أخرى، وقد تتضمن الهجمات متعددة المراحل أكثر من Dropper."],
["Infection Targets","أهداف الإصابة","Targets discussed include boot sectors/media, executables (.EXE/.DLL/.COM), memory/RAM and documents with macros. Multipartite malware can use multiple infection paths.","تشمل الأهداف قطاع الإقلاع/الوسائط والملفات التنفيذية والذاكرة والوثائق ذات الـMacros. والـMultipartite يمكن أن يستخدم أكثر من مسار.","The lecture also mentions autorun and memory-resident malware.","تذكر المحاضرة أيضاً Autorun والبرمجيات المقيمة في الذاكرة."],
["Payloads: Financial / Destruction","الحمولات: مالية وتدمير","Ransomware steals or locks data, often using encryption, while wipers destroy data to disrupt activity. Defacement targets websites for messages or bragging.","Ransomware يسرق أو يمنع الوصول للبيانات غالباً بالتشفير، بينما Wiper يدمر البيانات للتعطيل. وDefacement يستهدف المواقع برسائل أو للتفاخر.","The lecture uses REvil and WhisperGate as examples.","تستخدم المحاضرة REvil وWhisperGate كأمثلة."],
["Information Gathering","جمع المعلومات","Spyware tracks activity and keyloggers capture passwords. The lecture includes a case of Android malware targeting Tibetans.","Spyware يتتبع النشاط وKeyloggers تلتقط كلمات المرور. وتتضمن المحاضرة حالة Malware على Android استهدف التبتيين.","Focus on the payload's intent.","ركزي على هدف الـPayload."],
["Maintaining Access","الحفاظ على الوصول","A backdoor bypasses normal security; a RAT provides network access; a web shell can be installed on a web server and accessed through a special URL.","Backdoor يتجاوز الأمان الطبيعي؛ RAT يوفر وصولاً شبكياً؛ Web shell يمكن تثبيته على خادم ويب والوصول إليه عبر URL خاص.","These are presented as maintaining-access payloads.","تُعرض هذه ضمن حمولات الحفاظ على الوصول."]
],
challenge:{q:"Which sequence matches the worm lifecycle in the lecture?",ar:"أي تسلسل يطابق دورة حياة الـWorm في المحاضرة؟",opts:["Probe → Penetrate → Persist → Propagate","Encrypt → Sign → Hash → Route","Deface → Firewall → VPN → DNS"],aropts:["Probe → Penetrate → Persist → Propagate","Encrypt → Sign → Hash → Route","Deface → Firewall → VPN → DNS"],a:0}
},
{
id:4,icon:"🛡️",title:"Anti-Malware",ar:"مكافحة البرمجيات الخبيثة",
sub:"Integrity, signatures, heuristic/behavioural detection and limitations",arsub:"السلامة والتوقيعات والكشف الاستدلالي/السلوكي والقيود",
topics:[
["Anti-malware / Antivirus","Anti-malware / Antivirus","The lecture treats anti-malware as a broad marketing term and antivirus functions as detecting/locating malware, identifying it and supporting automatic removal.","تتعامل المحاضرة مع Anti-malware كمصطلح تسويقي واسع، وتعرض وظائف antivirus في كشف وتحديد وإزالة البرمجيات الخبيثة.","The key question is how malware is detected and what can go wrong.","السؤال الأساسي: كيف نكشف Malware وما المشاكل المحتملة؟"],
["Integrity Checker","فاحص السلامة","An integrity checker can store expected file lengths and periodically compare them with current lengths; unexpected changes can indicate a problem.","يمكن لفاحص السلامة حفظ أطوال الملفات المتوقعة ومقارنتها دورياً بالحالية؛ التغيير غير المتوقع قد يشير لمشكلة.","Packers can compress malware and defeat simple length checks.","يمكن للـPackers ضغط Malware وإفشال فحص الطول البسيط."],
["Hashes & False Positives","الـHashes والإنذارات الكاذبة","Hash-based integrity checks can detect changes, but legitimate changes may cause false positives.","يمكن لفحوصات Hash كشف التغييرات، لكن التغييرات الشرعية قد تسبب False Positive.","The lecture asks what files could be wrongly flagged and what trade-offs arise from avoiding this.","تسأل المحاضرة عن الملفات التي قد تُعلّم خطأً ومفاضلات تجنب ذلك."],
["Signature Detection","الكشف بالتوقيع","Signature-based detection searches a database of malware signatures, sometimes called DAT files, using bit patterns or hashes. It needs regular updates and mainly detects known malware.","يعتمد الكشف بالتوقيع على قاعدة بيانات لتواقيع Malware وقد يستخدم أنماط bits أو hashes، ويحتاج تحديثات منتظمة ويكشف أساساً البرمجيات المعروفة.","Zero-day exploits and mutated malware challenge this method.","تواجهه هجمات Zero-day والبرمجيات المتحورة."],
["Polymorphic & Metamorphic","Polymorphic وMetamorphic","Polymorphic malware changes its encrypted appearance between copies; metamorphic malware recodes itself. Obfuscation is another term used for this technique in the lecture.","Polymorphic يغير مظهره المشفر بين النسخ؛ Metamorphic يعيد ترميز نفسه. وتستخدم المحاضرة Obfuscation كتسمية مرتبطة.","Real-time defenses can monitor memory; post-mortem analysis can find a key and decrypt code before analysis.","يمكن للدفاع الفوري مراقبة الذاكرة، ولتحليل ما بعد الحادث فك الكود قبل التحليل."],
["Behavioural Detection","الكشف السلوكي","Behavioural detection focuses on behaviour rather than exact signatures and can identify mutants by how they use system services/resources.","يركز الكشف السلوكي على السلوك بدلاً من التوقيع الدقيق ويمكنه كشف المتحورات من خلال طريقة استخدام الموارد والخدمات.","Building behavioural signatures requires analyst time and running malware can be dangerous.","بناء التواقيع السلوكية يحتاج وقت محلل، وتشغيل Malware قد يكون خطراً."],
["Heuristic Detection","الكشف الاستدلالي","Machine learning can learn patterns from malware/goodware examples and apply them to code, system calls/resource usage or network communication.","يمكن للتعلم الآلي تعلم أنماط من أمثلة Malware وGoodware وتطبيقها على الكود أو استدعاءات النظام أو استخدام الموارد أو الاتصال الشبكي.","False negatives can be costly; false positives can also cause harm.","False Negative قد تكون مكلفة، وFalse Positive قد تسبب ضرراً أيضاً."],
["Combined Techniques","دمج التقنيات","Modern anti-malware commonly combines signature-based detection, heuristic analysis and whitelisting.","تجمع الأنظمة الحديثة غالباً بين التوقيعات والتحليل الاستدلالي وWhitelisting.","The goal is to cover known and unknown malware while reducing false positives.","الهدف تغطية المعروف والمجهول وتقليل الإنذارات الكاذبة."],
["When Anti-malware Hurts","متى قد يضر Anti-malware؟","The lecture notes that anti-malware can increase attack surface if its emulator or other components contain vulnerabilities.","توضح المحاضرة أن Anti-malware قد يزيد سطح الهجوم إذا احتوت مكوناته، مثل الـemulator، على ثغرات.","It also discusses rapid malware growth, mutation, update speed and fake anti-malware/tech-support scams.","وتناقش نمو Malware وسرعة التحور والتحديثات وعمليات الاحتيال ببرامج حماية مزيفة."],
["Prevention","الوقاية","Prevention approaches include policy, awareness/cyber hygiene, vulnerability mitigation such as patching/updates and access controls, and threat mitigation such as least privilege.","تشمل الوقاية السياسة والتوعية/النظافة السيبرانية وتخفيف الثغرات مثل التحديثات وضبط الوصول وتخفيف التهديد مثل أقل صلاحية.","Prevention aims to avoid infection or limit damage.","الهدف منع الإصابة أو تقليل الضرر."]
],
challenge:{q:"A new malware changes its binary so its known signature no longer matches. Which lecture issue is this?",ar:"Malware جديد غيّر الـbinary فلم يعد يطابق التوقيع المعروف. ما المشكلة التي تشرحها المحاضرة؟",opts:["Mutating malware defeating signature-based detection","DNS resolution","Columnar transposition"],aropts:["Malware متحور يفشل معه الكشف بالتوقيع","DNS Resolution","Columnar Transposition"],a:0}
},
{
id:5,icon:"🌐",title:"Networks & the Internet",ar:"الشبكات والإنترنت",
sub:"Networks, Internet, packets, addressing, DNS, routing, ports and insecurity",arsub:"الشبكات والإنترنت والحزم والعناوين وDNS والتوجيه والمنافذ وحدود الأمان",
topics:[
["What is a Network?","ما هي الشبكة؟","Networks allow users to share resources, communicate electronically, exchange files, access storage and play games.","تسمح الشبكات بمشاركة الموارد والتواصل إلكترونياً وتبادل الملفات والوصول للتخزين والألعاب.","Network elements include clients/workstations, servers, connection media and communication protocols.","تشمل عناصر الشبكة العملاء والخوادم ووسيط الاتصال وبروتوكولات التواصل."],
["LAN / WAN / Internet","LAN وWAN والإنترنت","LAN covers a small geographic area; WAN covers a wider area; the Internet is a network of networks with publicly addressed computers.","LAN مساحة صغيرة؛ WAN مساحة أوسع؛ والإنترنت شبكة من الشبكات ذات أجهزة بعناوين عامة.","The lecture gives historical milestones including ARPANET.","تذكر المحاضرة محطات تاريخية منها ARPANET."],
["Protocols & IETF","البروتوكولات وIETF","A protocol is a set of rules for formatting and processing data. The lecture introduces the IETF and its open process, rough consensus and running code.","البروتوكول مجموعة قواعد لتنسيق ومعالجة البيانات. وتقدم المحاضرة IETF ومبدأ العملية المفتوحة والتوافق التقريبي مع كود يعمل.","No single authority simply 'runs' the Internet.","لا توجد جهة واحدة تدير الإنترنت بالكامل."],
["Packet Switching","تبديل الحزم","Messages are divided into packets. Each packet has a header and payload; headers include source address, destination address and port number.","تُقسم الرسائل إلى حزم. للحزمة Header وPayload، ويشمل الـHeader عنوان المصدر والوجهة ورقم المنفذ.","Packets can take different routes; switches and routers use header information.","يمكن للحزم سلوك مسارات مختلفة، وتستخدم المبدلات والموجهات معلومات الرأس."],
["IP & MAC Addressing","عناوين IP وMAC","An IP address identifies a network endpoint; a MAC address is tied to a network interface controller. IPv4 is 32-bit; IPv6 is 128-bit.","عنوان IP يحدد نقطة اتصال في الشبكة؛ MAC مرتبط بواجهة الشبكة. IPv4 بطول 32-bit وIPv6 بطول 128-bit.","Private IPv4 ranges in the lecture include 10/8, 172.16/12 and 192.168/16.","نطاقات IPv4 الخاصة المذكورة: 10/8 و172.16/12 و192.168/16."],
["DNS","نظام أسماء النطاقات","DNS translates domain names to IP addresses. The operating system contacts a local DNS server, which can continue to other DNS servers until resolution.","DNS يحول أسماء النطاقات إلى عناوين IP. يتصل النظام بخادم DNS محلي ويمكن أن يتابع إلى خوادم أخرى حتى تتم الترجمة.","Example from the lecture: hostname to an IP address.","تستخدم المحاضرة مثال تحويل hostname إلى IP."],
["Routing","التوجيه","IP addresses help select the next hop. Routers update the packet's link-layer destination information as it travels between networks.","تساعد عناوين IP في اختيار القفزة التالية، وتحدث الموجهات معلومات وجهة طبقة الوصلة أثناء الانتقال.","The lecture also introduces visual traceroute as a way to show a path.","تقدم المحاضرة Visual Traceroute لإظهار المسار."],
["Ports","المنافذ","A port is a virtual endpoint for connections and is associated with a program/service. Destination ports identify the service; source ports identify the client program for replies.","المنفذ نقطة افتراضية تبدأ وتنتهي عندها الاتصالات وترتبط بخدمة. منفذ الوجهة يحدد الخدمة ومنفذ المصدر يحدد برنامج العميل للرد.","Client dynamic/private ports: 49152–65535. Well-known server ports: 0–1023.","منافذ العميل الديناميكية 49152–65535، والمنافذ المعروفة للخوادم 0–1023."],
["Why the Internet is Insecure","لماذا الإنترنت غير آمن؟","The lecture highlights lack of authentication, lack of confidentiality/integrity in protocols that do not encrypt, and an open routing design where anyone can offer to carry traffic.","توضح المحاضرة نقص المصادقة ونقص السرية/السلامة في بروتوكولات لا تستخدم التشفير وتصميماً مفتوحاً للتوجيه.","BGP cooperation can also produce large availability incidents.","يمكن لتعاون BGP أن يؤدي إلى حوادث كبيرة تؤثر في التوافر."]
],
challenge:{q:"A web browser connects to a server. Which port identifies the service on the server side?",ar:"متصفح يتصل بخادم. أي منفذ يحدد الخدمة على جهة الخادم؟",opts:["Destination port","Client dynamic source port only","MAC address"],aropts:["Destination port","منفذ المصدر الديناميكي للعميل فقط","MAC address"],a:0}
},
{
id:6,icon:"🔥",title:"Defending Networks: Firewalls",ar:"حماية الشبكات: الجدران النارية",
sub:"Firewall policies, advanced firewalls, personal firewalls, VPNs and TOR",arsub:"سياسات الجدار الناري والجدران المتقدمة وVPN وTOR",
topics:[
["Firewall Basics","أساسيات الجدار الناري","A network firewall is a barrier between networks that blocks dangerous inbound and outbound communications.","الجدار الناري حاجز بين الشبكات يمنع الاتصالات الخطرة الداخلة والخارجة.","Network firewalls can be home wireless routers, enterprise routers or dedicated hardware firewalls.","قد يكون Router منزلياً أو Router مؤسسياً أو جهاز Firewall مخصصاً."],
["Firewall Policy","سياسة الجدار","A policy is a set of rules describing direction, source IP/port, destination IP/port and action (allow/block).","السياسة مجموعة قواعد تحدد الاتجاه وIP/port للمصدر والوجهة والإجراء (سماح/حجب).","The default policy shown in the lecture blocks everything using wildcards.","السياسة الافتراضية المعروضة تحجب كل شيء باستخدام Wildcards."],
["Specific Rules","قواعد محددة","The lecture demonstrates allowing a specific external machine and allowing internal users to reach HTTP/HTTPS, with a final block-all rule.","توضح المحاضرة السماح لجهاز خارجي محدد والسماح للمستخدمين الداخليين بالوصول إلى HTTP/HTTPS مع قاعدة أخيرة لحجب الباقي.","Rule order matters in the examples.","ترتيب القواعد مهم في الأمثلة."],
["Advanced Firewalls","الجدران المتقدمة","Advanced rules can consider TCP/UDP/ICMP, new/existing connections, applications, silent blocking/closing and deep packet inspection.","يمكن للقواعد المتقدمة أخذ TCP/UDP/ICMP والاتصالات الجديدة/القائمة والتطبيقات والفحص العميق للمحتوى بالحسبان.","Examples include limiting bandwidth-heavy applications or blocking malware/sensitive content.","أمثلة: تقييد التطبيقات المستهلكة للنطاق وحجب Malware أو البيانات الحساسة."],
["Personal Firewall","الجدار الشخصي","A personal firewall is often part of the operating system and adds protection for laptops moving between networks. Users specify policies; organisations may manage them centrally.","الجدار الشخصي غالباً جزء من نظام التشغيل ويضيف حماية للحواسيب المحمولة المتنقلة بين الشبكات. يحدد المستخدم السياسة وقد تديرها المؤسسة مركزياً.","The lecture notes malware/attackers may try to disable it.","تذكر المحاضرة أن Malware والمهاجمين قد يحاولون تعطيله."],
["Why VPN?","لماذا VPN؟","A VPN provides a private network across an untrusted network such as the Internet. It is useful for multiple physical locations and mobile workers.","VPN يوفر شبكة خاصة عبر شبكة غير موثوقة مثل الإنترنت، ويفيد عند تعدد المواقع والموظفين المتنقلين.","The lecture uses the 'castle' analogy for a protected local network.","تستخدم المحاضرة تشبيه القلعة لتوضيح الشبكة المحمية."],
["VPN Components","مكونات VPN","A VPN client connects the user to a remote network; a VPN server authenticates users and routes traffic; a tunnel treats the client as if it is on the local network.","عميل VPN يربط المستخدم بالشبكة البعيدة؛ خادم VPN يصادق المستخدمين ويوجه المرور؛ والنفق يجعل العميل كأنه ضمن الشبكة المحلية.","Tunnels are secured using encryption and authenticity/integrity mechanisms such as hashes, signatures and MACs.","تُؤمّن الأنفاق بالتشفير وآليات الأصالة والسلامة مثل Hashes وSignatures وMACs."],
["VPN Risks","مخاطر VPN","The lecture lists remote-machine security risks, flaws in VPN implementation, and availability/reliability dependence on the Internet.","تذكر المحاضرة مخاطر أمن الأجهزة البعيدة، وثغرات تنفيذ VPN، والاعتماد على الإنترنت من ناحية التوافر والموثوقية.","Commercial VPNs can provide limited anonymity; VPN servers are identifiable and data may be seized.","توفر VPNs التجارية إخفاءً محدوداً للهوية؛ يمكن تحديد خوادمها وقد تخضع البيانات للمصادرة."],
["TOR","TOR","TOR uses onion routing to hide the exit point on the network. The project began at the US Naval Research Lab and is now an independent non-profit.","يستخدم TOR توجيه البصل لإخفاء نقطة الخروج على الشبكة. بدأ المشروع في مختبر الأبحاث البحرية الأمريكي وأصبح منظمة مستقلة غير ربحية.","The lecture contrasts decentralized anonymity through TOR with centralized VPN services.","تقارن المحاضرة بين إخفاء الهوية اللامركزي في TOR وخدمات VPN المركزية."]
],
challenge:{q:"A firewall rule is: Outbound, destination port 443, allow. What traffic does it permit?",ar:"قاعدة Firewall: Outbound، destination port 443، Allow. أي حركة مرور تسمح؟",opts:["Outbound HTTPS traffic to destination port 443","All inbound traffic","Only DNS traffic"],aropts:["حركة HTTPS الخارجة إلى منفذ الوجهة 443","كل الحركة الداخلة","حركة DNS فقط"],a:0}
}
];

const doctorQuestions=[
["MIDTERM","Definition","Provide precise definitions for Vulnerability, Threat, and Attack.","عرّفي بدقة Vulnerability وThreat وAttack."],
["MIDTERM","Classification","Name the three traditional groups of hackers and define one.","اذكري مجموعات الهاكرز التقليدية الثلاث وعرّفي واحدة منها."],
["MIDTERM","Compare","Describe the risks that arise when cryptography is not used.","صفي المخاطر التي تنتج عند عدم استخدام التشفير."],
["MIDTERM","Compare","What is the core distinction between symmetric and asymmetric cryptographic methods?","ما الفرق الأساسي بين التشفير المتماثل وغير المتماثل؟"],
["MIDTERM","List","List the four stages in the lifecycle of a worm.","اذكري المراحل الأربع في دورة حياة الـWorm."],
["MIDTERM","Definition","What is the primary function of Dropper malware?","ما الوظيفة الأساسية لـDropper malware؟"],
["Q1","Definition","What is an adversary in cybersecurity, and what are the three main types of adversaries?","ما هو الـAdversary في الأمن السيبراني وما أنواعه الرئيسية الثلاثة؟"],
["Q1","Definition","What are the three categories of hackers, and how is each category defined?","ما فئات الهاكرز الثلاث وكيف تُعرّف كل فئة؟"],
["Q1","Analysis","What is a countermeasure, and what are five key reasons why effective countermeasures are challenging?","ما هو Countermeasure وما خمسة أسباب تجعل تطبيق الإجراءات المضادة الفعالة صعباً؟"],
["Q1","Definition","Define Non-repudiation, Authenticity, and Accountability.","عرّفي Non-repudiation وAuthenticity وAccountability."],
["Q1","Compare","What distinguishes passive attackers from active attackers?","ما الفرق بين المهاجمين السلبيين والنشطين؟"],
["Q1","Definition","Define Vulnerability, Threat, and Attack.","عرّفي Vulnerability وThreat وAttack."],
["Q1","Definition","Define Confidentiality, Integrity, and Availability.","عرّفي Confidentiality وIntegrity وAvailability."],
["Q1","Compare","How do insider attackers differ from outsider attackers?","كيف يختلف Insider عن Outsider؟"],
["Q1","Analysis","Why is it often necessary to make tradeoffs among CIA properties?","ليش نحتاج أحياناً مفاضلات بين خصائص CIA؟"],
["Q2","Practical","Decrypt a Caesar substitution ciphertext using the specified shift. Example set A: Key = 7; ciphertext = QVF ISVVTZ PU XBPLA TVTLUAZ.","فكّي Caesar بالمفتاح المحدد. مثال المجموعة A: المفتاح 7 والنص المشفر المذكور."],
["Q2","Practical","Decrypt a Caesar substitution ciphertext using key = 19. Example set B is provided in the question sheet.","فكّي Caesar بالمفتاح 19. مثال المجموعة B موجود في ملف الأسئلة."],
["Q2","Practical","Decrypt a Caesar substitution ciphertext using key = 11. Example set C is provided in the question sheet.","فكّي Caesar بالمفتاح 11. مثال المجموعة C موجود في ملف الأسئلة."],
["Q2","Practical","Encrypt plaintext using Columnar Transposition. Example A uses key 53412.","شفّري النص باستخدام Columnar Transposition. مثال A يستخدم المفتاح 53412."],
["Q2","Practical","Encrypt plaintext using Columnar Transposition. Example B uses key 24153.","شفّري النص باستخدام Columnar Transposition. مثال B يستخدم المفتاح 24153."],
["Q2","Practical","Encrypt plaintext using Columnar Transposition. Example C uses key 32514.","شفّري النص باستخدام Columnar Transposition. مثال C يستخدم المفتاح 32514."]
];

const caesarExamples=[
["QVF ISVVTZ PU XBPLA TVTLUAZ",7],
["AHIX EBZAML MAX WTKDXLM ITMA",19],
["VTYOYPDD PNSZPD ESCZFRS ETXP",11]
];

let state=JSON.parse(localStorage.getItem("cys101-v7")||localStorage.getItem("cys101-v5")||localStorage.getItem("cys101-v4")||localStorage.getItem("cys101-v2")||"null")||{lang:"en",theme:"dark",xp:0,done:[],missions:[],answers:{},quizAnswers:{},tab:0,stage:0,pattern:0,explain:{},patternScores:{},lectureExam:{},finalExam:null};
state.stage=state.stage||0; state.pattern=state.pattern||0; state.explain=state.explain||{}; state.patternScores=state.patternScores||{}; state.lectureExam=state.lectureExam||{}; state.doctorPractice=state.doctorPractice||{score:0,answered:0,history:[]}; state.examLevel=state.examLevel||1; state.game=state.game||{memory:null,sprint:null,crossword:null,caseFile:null,daily:null}; state.game.memoryStats=state.game.memoryStats||{};
state.insights=state.insights||{};

let current=1;
let sprintTimer=null;

function save(){localStorage.setItem("cys101-v7",JSON.stringify(state))}
function tr(en,ar){return state.lang==="ar"?ar:en}
function setDir(){document.documentElement.lang=state.lang;document.documentElement.dir=state.lang==="ar"?"rtl":"ltr";document.body.classList.toggle("light",state.theme==="light");document.getElementById("lang").textContent=state.lang==="ar"?"English":"العربية";document.querySelectorAll("[data-en]").forEach(e=>e.textContent=state.lang==="ar"?e.dataset.ar:e.dataset.en);updateSide();const b=document.getElementById("backFloat");if(b)b.style.display=location.hash?"flex":"none"}
function updateSide(){let p=Math.round(state.done.length/6*100);document.getElementById("sideLevel").textContent=tr("LEVEL ","المستوى ")+(Math.min(6,Math.floor(state.xp/300)+1));document.getElementById("sideXP").textContent=state.xp+" XP";document.getElementById("sidePct").textContent=p+"%";document.getElementById("sideBar").style.width=p+"%"}
function toggleLang(){state.lang=state.lang==="en"?"ar":"en";save();render()}
function toggleTheme(){state.theme=state.theme==="dark"?"light":"dark";save();setDir()}
function toast(s){let e=document.getElementById("toast");e.textContent=s;e.classList.add("show");setTimeout(()=>e.classList.remove("show"),1700)}
function xp(n){state.xp+=n;save();toast("+"+n+" XP");updateSide()}
function home(){location.hash="";renderHome()}
function journey(){location.hash="journey";renderJourney()}
function exam(){location.hash="exam";renderExam()}
function doctorLab(){location.hash="doctor";renderDoctorLab()}
function studyGuide(){location.hash="study";renderStudyGuide()}
function games(){location.hash="games";renderGames()}
function insights(){location.hash="insights";renderInsights()}
function goBack(){if(location.hash){history.back();setTimeout(()=>{if(location.hash)render();},120)}else home()}
function openDaily(){renderDailyChallenge()}
function openLecture(id){current=id;state.tab=0;state.stage=0;state.pattern=0;location.hash="lecture-"+id;renderLecture();setDir()}
window.addEventListener("hashchange",()=>{if(location.hash.startsWith("#lecture-")){current=Number(location.hash.split("-")[1])||1;renderLecture()}else if(location.hash==="#journey")renderJourney();else if(location.hash==="#exam")renderExam();else if(location.hash==="#doctor")renderDoctorLab();else if(location.hash==="#study")renderStudyGuide();else if(location.hash==="#games")renderGames();else if(location.hash==="#insights")renderInsights();else renderHome()});

function render(){if(location.hash.startsWith("#lecture-")){current=Number(location.hash.split("-")[1])||1;renderLecture()}else if(location.hash==="#journey")renderJourney();else if(location.hash==="#exam")renderExam();else if(location.hash==="#doctor")renderDoctorLab();else if(location.hash==="#study")renderStudyGuide();else if(location.hash==="#games")renderGames();else if(location.hash==="#insights")renderInsights();else renderHome();setDir()}
function renderHome(){
const pct=Math.round(state.done.length/6*100), next=lectures.find(l=>!state.done.includes(l.id))||lectures[5];
const nextId=next.id;
document.getElementById("view").innerHTML=`<div class="container home-v6">
<section class="home-hero-v6">
  <div class="hero-copy-v6">
    <div class="eyebrow">CYS101 • FIRST-YEAR CYBERSECURITY</div>
    <div class="hero-kicker">${tr("LEARN LIKE A MISSION, NOT A LECTURE.","تعلّمي كأنها مهمة، مو محاضرة.")}</div>
    <h1>${tr("Your cybersecurity journey starts here.","رحلتج بعالم الأمن السيبراني تبدأ من هنا.")}</h1>
    <p>${tr("Understand the university material, practice it, test yourself, and build real mastery — one mission at a time.","افهمي مادة الجامعة، طبقيها، اختبري نفسج، وابني إتقان حقيقي — مهمة ورا مهمة.")}</p>
    <div class="home-actions-v6"><button class="btn primary" onclick="openLecture(${nextId})">${tr("Continue learning","كملي التعلم")} →</button><button class="btn" onclick="journey()">${tr("View journey","شوفي الرحلة")}</button></div>
    <div class="home-proof-v6"><span>✓ ${tr("Academic source first","المصدر الأكاديمي أولاً")}</span><span>✓ ${tr("Doctor-style practice","تدريب بنمط الدكتور")}</span><span>✓ ${tr("Mastery before progress","إتقان قبل التقدم")}</span></div>
  </div>
  <div class="hero-orbit-v6">
    <div class="orbit-core"><span>CYS</span><b>101</b><small>${tr("CYBER JOURNEY","رحلة سايبر")}</small></div>
    <div class="orbit-node n1">🔐<small>${tr("Concepts","مفاهيم")}</small></div><div class="orbit-node n2">🧪<small>${tr("Labs","مختبرات")}</small></div><div class="orbit-node n3">⚔️<small>${tr("Missions","مهام")}</small></div><div class="orbit-node n4">👑<small>${tr("Mastery","إتقان")}</small></div>
  </div>
</section>

<section class="home-progress-v6 card">
 <div><div class="eyebrow">${tr("YOUR JOURNEY","رحلتج")}</div><h2>${tr("You are ${pct}% through CYS101.",`إنتِ مكملة ${pct}% من CYS101.`)}</h2><p class="muted">${tr("Next up:","الجاي:")} <b>${tr(next.title,next.ar)}</b></p></div>
 <div class="progress-ring" style="--p:${pct}%"><strong>${pct}%</strong><span>${tr("course","المادة")}</span></div>
</section>

<section class="section home-next-v6"><div class="section-head"><div><div class="eyebrow">${tr("NEXT MISSION","المهمة الجاية")}</div><h2>${tr("One clear step.","خطوة وحدة واضحة.")}</h2></div></div>
 <div class="next-mission-card"><div class="mission-icon-v6">${next.icon}</div><div class="mission-main-v6"><span>LEVEL 0${next.id}</span><h3>${tr(next.title,next.ar)}</h3><p>${tr(next.sub,next.arsub)}</p></div><button class="btn primary" onclick="openLecture(${nextId})">${tr("Enter","دخول")} →</button></div>
</section>

<section class="section daily-v7 card"><div><div class="eyebrow">⚡ ${tr('DAILY CYBER CHALLENGE','تحدي السايبر اليومي')}</div><h2>${tr('One question. One concept. Zero scrolling.','سؤال واحد. مفهوم واحد. بدون تشتت.')}</h2><p class="muted">${tr('Open a case or run a sprint when you want active recall outside the lecture.','افتحي ملف تحقيق أو شغلي السباق لما تريدين استرجاع نشط خارج المحاضرة.')}</p></div><div class="cta"><button class="btn" onclick="renderCaseFiles()">🕵️ ${tr('Open a case','افتحي حالة')}</button><button class="btn primary" onclick="startSprint()">🏁 ${tr('Start sprint','ابدئي السباق')}</button></div></section>

<section class="section"><div class="section-head"><div><div class="eyebrow">${tr("THE SIX LEVELS","المستويات الستة")}</div><h2>${tr("See the whole route at a glance.","شوفي الطريق كله بنظرة وحدة.")}</h2></div><button class="btn" onclick="journey()">${tr("Open full map","افتحي الخريطة كاملة")} →</button></div>
 <div class="mini-map-v6">${lectures.map((l,i)=>`<button class="map-node-v6 ${state.done.includes(l.id)?'done':''} ${l.id===next.id?'current':''}" onclick="openLecture(${l.id})"><span>${String(l.id).padStart(2,'0')}</span><b>${l.icon}</b><small>${tr(l.title,l.ar)}</small>${i<lectures.length-1?'<i>→</i>':''}</button>`).join('')}</div>
</section>

<section class="section"><div class="section-head"><div><div class="eyebrow">${tr("TRAINING DECK","عدة التدريب")}</div><h2>${tr("Everything outside the lecture — in one place.","كل أدوات التدريب خارج المحاضرة — بمكان واحد.")}</h2></div></div>
 <div class="deck-v6">
  <button class="deck-card-v6 cyan" onclick="doctorLab()"><span>📚</span><div><b>${tr("Doctor Practice","تدريب أسئلة الدكتور")}</b><small>${tr("Write, compare, define and practice the patterns found in the provided question sheets.","اكتبي، قارني، عرّفي وتدربي على الأنماط الموجودة بملفات الأسئلة المرفقة.")}</small></div><em>→</em></button>
  <button class="deck-card-v6 purple" onclick="exam()"><span>👑</span><div><b>${tr("Exam Arena","ساحة الامتحان")}</b><small>${tr("Build from Foundation to Final Simulation.","اصعدي من التأسيس إلى المحاكاة النهائية.")}</small></div><em>→</em></button>
  <button class="deck-card-v6 green" onclick="studyGuide()"><span>🧭</span><div><b>${tr("Study Guide","دليل الدراسة")}</b><small>${tr("A practical routine for recall, practice and review.","روتين عملي للاسترجاع والتطبيق والمراجعة.")}</small></div><em>→</em></button>
  <button class="deck-card-v6 gold" onclick="games()"><span>🎮</span><div><b>${tr("Cyber Arcade","ألعاب سايبر")}</b><small>${tr("Memory, sprint and future mini-games that reinforce the course.","ذاكرة وسباق وألعاب صغيرة تدعم المادة.")}</small></div><em>→</em></button>
 </div>
</section>

<section class="section smart-hub-v8"><div class="section-head"><div><div class="eyebrow">🧠 ${tr("STUDENT INTEL","ذكاء الطالب")}</div><h2>${tr("Know what to study next.","اعرفي شنو تدرسين بعد.")}</h2><p class="muted">${tr("Use your practice history to guide review — not to predict the exam.","استخدمي سجل تدريبج لتوجيه المراجعة — مو للتنبؤ بالامتحان.")}</p></div><button class="btn" onclick="insights()">${tr("Open analytics","افتحي التحليلات")} →</button></div><div class="intel-grid-v8"><button class="intel-card-v8" onclick="insights()"><span>📡</span><div><b>${tr("Weakness Radar","رادار نقاط الضعف")}</b><small>${tr("See which lectures need review.","شوفي أي محاضرات تحتاج مراجعة.")}</small></div><em>→</em></button><button class="intel-card-v8" onclick="openDaily()"><span>🔥</span><div><b>${tr("Daily Cyber Challenge","تحدي السايبر اليومي")}</b><small>${tr("One focused challenge from the course.","مهمة مركزة من مفاهيم المادة.")}</small></div><em>→</em></button><button class="intel-card-v8" onclick="games()"><span>🏆</span><div><b>${tr("Achievements","الإنجازات")}</b><small>${tr("Unlock proof of what you can actually do.","افتحي إنجازات تثبت شنو تكدرين تسوين فعلاً.")}</small></div><em>→</em></button></div></section>
<section class="home-quote-v6"><span>01</span><div><b>${tr("Same curriculum. Different experience.","نفس المنهج. تجربة مختلفة.")}</b><p>${tr("The platform changes how the student learns — not what the university material says.","المنصة تغيّر طريقة التعلم — مو محتوى المادة الجامعية.")}</p></div></section>
</div>`}
function card(l){let done=state.done.includes(l.id);return `<article class="card course-card"><div><div class="card-top"><span class="icon">${l.icon}</span><span class="tag">LEVEL 0${l.id}</span></div><h3>${tr(l.title,l.ar)}</h3><p class="muted">${tr(l.sub,l.arsub)}</p></div><div><div class="progress"><i style="width:${done?100:0}%"></i></div><div class="status"><span>${done?tr("Mastered","متقنة"):tr("Ready to explore","جاهزة للاستكشاف")}</span><button class="btn" onclick="openLecture(${l.id})">${done?tr("Review","مراجعة"):tr("Enter","دخول")} →</button></div></div></article>`}
function renderJourney(){document.getElementById("view").innerHTML=`<div class="container"><div class="section-head"><div><div class="eyebrow">${tr("LEARNING MAP","خريطة التعلم")}</div><h2>${tr("CYS101 Cyber Journey","رحلة CYS101")}</h2><p class="muted">${tr("Every lecture is a level. Every level ends with proof of learning.","كل محاضرة Level، وكل Level ينتهي بإثبات تعلم.")}</p></div></div><div class="list">${lectures.map(l=>`<div class="list-item"><span>${l.icon} <b>${tr(l.title,l.ar)}</b></span><span>${state.done.includes(l.id)?"✓ "+tr("Mastered","متقنة"):`<button class="btn" onclick="openLecture(${l.id})">${tr("Enter","دخول")} →</button>`}</span></div>`).join("")}<div class="list-item"><span>👑 <b>${tr("Final Boss","المهمة النهائية")}</b></span><button class="btn primary" onclick="exam()">${tr("Challenge","تحدي")} →</button></div></div></div>`}
function renderLecture(){
const l=lectures.find(x=>x.id===current)||lectures[0];
const topicIndex=Math.min(state.tab||0,l.topics.length-1);
const topic=l.topics[topicIndex];
const stage=Math.max(0,Math.min(8,state.stage||0));
const done=state.done.includes(l.id);
const stages=[
 ["HOOK","البداية","🎯"],["UNDERSTAND","نفهم","🧠"],["CONNECT","نربط","🔗"],["EXAMPLE","مثال","🔎"],
 ["PRACTICE","نتدرّب","✍️"],["EXAM PATTERNS","أنماط الامتحان","📝"],["MISSION","التحدي","⚔️"],["MASTERY EXAM","امتحان الإتقان","🏆"],["COMPLETE","النتيجة","🚀"]
];
const hookText={1:["You are protecting a system that stores valuable information. What must you protect first—and why can protecting one property affect another?","إنتِ مسؤولة عن نظام بيه معلومات مهمة. شنو أول شي لازم تحمينه؟ وليش حماية خاصية ممكن تأثر على خاصية ثانية؟"],2:["You intercept a ciphertext. Before touching the letters, what tells you how difficult it will be to break?","اعترضتي نص مشفر. قبل لا تبدين بالحروف، شنو الشي اللي يحدد شكد راح يكون كسره صعب؟"],3:["A computer suddenly behaves differently. Before naming the malware, what evidence would you look for?","حاسبة فجأة صار سلوكها غريب. قبل لا تسمين نوع الـMalware، شنو الدليل اللي تدورين عليه؟"],4:["A file changed, but you don't know whether the change is legitimate or malicious. How could a defender investigate it?","ملف تغيّر، بس ما تعرفين التغيير شرعي لو خبيث. شلون المدافع ممكن يتحقق؟"],5:["A browser sends data to a remote server. How can you tell where the packet came from, where it is going, and which service should receive it?","المتصفح يرسل بيانات لخادم بعيد. شلون تعرفين منين إجت الحزمة، وين رايحة، وأي خدمة تستلمها؟"],6:["A packet reaches your network. Should every packet be allowed? What information would a firewall need before deciding?","حزمة وصلت للشبكة. هل نخلي كل الحزم تدخل؟ شنو المعلومات اللي يحتاجها الـFirewall حتى يقرر?"]}[l.id];
const sourceTag=`<span class="source-chip">${tr("ACADEMIC SOURCE","المصدر الأكاديمي")}</span>`;
const topicNav=l.topics.map((x,i)=>`<button class="topic-tab ${i===topicIndex?'active':''}" onclick="goTopic(${i})"><span>${String(i+1).padStart(2,'0')}</span>${state.lang==='ar'?x[1]:x[0]}</button>`).join('');
const stageNav=stages.map((s,i)=>`<button class="stage-tab ${i===stage?'active':''} ${i<stage?'passed':''}" onclick="goStage(${i})"><span>${s[2]}</span><small>${state.lang==='ar'?s[1]:s[0]}</small></button>`).join('');
let body='';
if(stage===0) body=`<section class="learning-screen hook-screen"><div class="screen-kicker">🎯 ${tr('START WITH A PROBLEM','نبدي بمشكلة')}</div><h2>${hookText[0]}</h2><p>${hookText[1]}</p><div class="think-box">${tr('Make a prediction before you learn the answer.','خمني الجواب قبل لا تتعلمينه.')}</div><button class="btn primary next-btn" onclick="goStage(1)">${tr('I have a hypothesis →','عندي فرضية →')}</button></section>`;
if(stage===1) body=`<section class="learning-screen"><div class="screen-kicker">🧠 ${tr('ONE CONCEPT','مفهوم واحد')}</div><div class="concept-head"><div><span class="concept-index">${String(topicIndex+1).padStart(2,'0')}</span><h2>${state.lang==='ar'?topic[1]:topic[0]}</h2></div>${sourceTag}</div><p class="lead">${state.lang==='ar'?topic[3]:topic[2]}</p><div class="explain-grid"><div class="explain-box"><span>${tr('Simple explanation','شرح مبسط')}</span><p>${state.lang==='ar'?topic[5]:topic[4]}</p></div><div class="explain-box extra"><span>💡 ${tr('Memory anchor','مرساة الفهم')}</span><p>${topic[0]} — ${state.lang==='ar'?topic[5]:topic[4]}</p></div></div><div class="screen-actions"><button class="btn primary" onclick="goStage(2)">${tr('I understand →','فهمت →')}</button></div></section>`;
if(stage===2) body=`<section class="learning-screen"><div class="screen-kicker">🔗 ${tr('CONNECT THE IDEAS','نربط الأفكار')}</div><h2>${tr('Where does this concept sit?','وين يجي هذا المفهوم؟')}</h2>${connectionFor(l.id)}<div class="connect-explain">${tr('Understanding improves when you can place the concept before and after it—not just repeat its definition.','الفهم يصير أقوى من تعرفين شنو يجي قبله وشنو يجي بعده، مو بس تكررين التعريف.')}</div><button class="btn primary next-btn" onclick="goStage(3)">${tr('Show me a case →','وريني حالة →')}</button></section>`;
if(stage===3) body=`<section class="learning-screen"><div class="screen-kicker">🔎 ${tr('CASE STUDY','حالة عملية')}</div><h2>${scenarioFor(l.id)}</h2><p>${tr('Identify the concept from this lecture that explains the case. Then continue to practice it.','حددي المفهوم من المحاضرة اللي يفسر الحالة، وبعدها ننتقل للتطبيق.')}</p><div class="case-tags"><span>CASE</span><span>${tr('Lecture source','من المحاضرة')}</span></div><button class="btn primary next-btn" onclick="goStage(4)">${tr('I found the concept →','عرفت المفهوم →')}</button></section>`;
if(stage===4) body=practiceScreen(l,topic,topicIndex);
if(stage===5) body=patternScreen(l,topic,topicIndex);
if(stage===6) body=missionScreen(l);
if(stage===7) body=lectureExamScreen(l);
if(stage===8) body=completeScreen(l);

document.getElementById('view').innerHTML=`<div class="lecture-v4 container"><button class="back" onclick="journey()">← ${tr('Back to journey','العودة للرحلة')}</button><header class="lecture-top-v4"><div><div class="eyebrow">LEVEL 0${l.id} • CYS101</div><h1>${tr(l.title,l.ar)}</h1><p>${tr(l.sub,l.arsub)}</p></div><div class="lecture-stat"><strong>${Math.round(((topicIndex+stage/9)/l.topics.length)*100)}%</strong><span>${tr('learning path','مسار التعلم')}</span></div></header><div class="topic-tabs">${topicNav}</div><div class="stage-tabs">${stageNav}</div>${body}</div>`;
}
function goStage(n){state.stage=n;save();renderLecture();setDir();window.scrollTo({top:0,behavior:'smooth'})}
function goTopic(i){state.tab=i;state.stage=0;state.pattern=0;save();renderLecture();setDir();window.scrollTo({top:0,behavior:'smooth'})}
function practiceScreen(l,topic,i){
 const key=l.id+'-'+i, ex=state.explain[key]||{};
 return `<section class="learning-screen"><div class="screen-kicker">✍️ ${tr('PRACTICE • EXPLAIN IT','تدريب • اشرحيها')}</div><h2>${tr('Explain the concept in your own words','اشرحي المفهوم بكلامج')}</h2><p>${tr('Writing is required here. You can also record your explanation if your browser supports speech recognition.','الكتابة مطلوبة هنا. وتكدرين أيضاً تسجلين شرحج إذا المتصفح يدعم تحويل الصوت إلى نص.')}</p><textarea id="explainBox" class="answer-box" placeholder="${tr('Write your explanation here...','اكتبي شرحج هنا...')}">${ex.text||''}</textarea><div class="voice-row"><button class="btn" onclick="startVoice()">🎙️ ${tr('Record / speak','تسجيل / احچي')}</button><span id="voiceStatus" class="muted">${tr('Voice input is optional.','التسجيل اختياري.')}</span></div><button class="btn primary" onclick="evaluateExplanation(${l.id},${i})">${tr('Check my explanation','صححي شرحي')} ✓</button>${ex.feedback?`<div class="feedback-card ${ex.good?'good':'needs'}"><b>${ex.good?'✓ '+tr('Good explanation','شرح جيد'):'↻ '+tr('Improve it','عدلي عليه')}</b><p>${ex.feedback}</p>${ex.missing?.length?`<small>${tr('Try to include:','حاولي تضيفين:')} ${ex.missing.join(' • ')}</small>`:''}</div>`:''}<div class="screen-actions"><button class="btn primary" onclick="goStage(5)" ${ex.good?'':'disabled'}>${tr('Next: exam patterns →','التالي: أنماط الامتحان →')}</button></div></section>`;
}
function evaluateExplanation(id,i){const l=lectures.find(x=>x.id===id),topic=l.topics[i],text=(document.getElementById('explainBox').value||'').toLowerCase();const terms=[topic[0],topic[1]].map(x=>x.toLowerCase());let hits=terms.filter(t=>t&&text.includes(t));let generic=(text.length>45);const good=generic&&(hits.length>0||i===0);let missing=hits.length?[]:[topic[0]];const feedback=good?tr('Your explanation is clear enough to move on. Before the exam, make sure you can connect it to the lecture example.','شرحج واضح بشكل كافي حتى ننتقل. قبل الامتحان تأكدي تكدرين تربطينه بمثال المحاضرة.') :tr('Your answer needs more precision. State what the concept is, then what it does or how it differs from the related concept.','جوابج يحتاج دقة أكثر. اذكري شنو هو المفهوم، وبعدها شنو يسوي أو شنو الفرق بينه وبين المفهوم المرتبط.');state.explain[id+'-'+i]={text,good,missing,feedback};if(good)xp(15);save();renderLecture();setDir()}
function startVoice(){const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR){toast(tr('Voice recognition is not available in this browser. Use the text box.','تحويل الصوت إلى نص غير متوفر بهذا المتصفح. استخدمي مربع الكتابة.'));return}const r=new SR();r.lang=state.lang==='ar'?'ar-IQ':'en-US';r.interimResults=false;r.onstart=()=>{const s=document.getElementById('voiceStatus');if(s)s.textContent=tr('Listening… speak now.','أسمعج… احچي هسه.')};r.onresult=e=>{const t=e.results[0][0].transcript;document.getElementById('explainBox').value+=(document.getElementById('explainBox').value?' ':'')+t};r.onerror=()=>{const s=document.getElementById('voiceStatus');if(s)s.textContent=tr('Could not capture voice.','ماكدرت آخذ الصوت.')};r.onend=()=>{const s=document.getElementById('voiceStatus');if(s)s.textContent=tr('Captured. Review your answer, then check it.','تم التسجيل. راجعي الجواب وبعدها صححيه.')};r.start()}
function patternScreen(l,topic,i){const patterns=[['Definition','تعريف'],['Compare','مقارنة'],['Scenario','سيناريو'],['Short Answer','إجابة قصيرة']];const p=state.pattern||0;const key=l.id+'-'+i+'-'+p;const score=state.patternScores[key];const q=patternQuestion(l.id,i,p);return `<section class="learning-screen"><div class="screen-kicker">📝 ${tr('EXAM PATTERNS • SAME TOPIC','أنماط الامتحان • نفس الموضوع')}</div><h2>${tr('Train the same concept in different question forms','تدربي على نفس المفهوم بأكثر من صيغة امتحانية')}</h2><div class="pattern-tabs">${patterns.map((x,n)=>`<button class="pattern-btn ${p===n?'active':''}" onclick="setPattern(${n})">${n+1}. ${state.lang==='ar'?x[1]:x[0]}</button>`).join('')}</div><div class="question-card"><span class="q-type">${state.lang==='ar'?patterns[p][1]:patterns[p][0]}</span><h3>${state.lang==='ar'?q.ar:q.en}</h3>${q.options?`<div class="option-grid">${q.options.map((o,n)=>`<button class="option ${score!==undefined?(n===q.answer?'correct':n===score?'wrong':''):''}" ${score!==undefined?'disabled':''} onclick="answerPattern(${l.id},${i},${p},${n})">${state.lang==='ar'?q.aopts[n]:o}</button>`).join('')}</div>`:`<textarea id="patternAnswer" class="answer-box" placeholder="${tr('Write your answer...','اكتبي إجابتج...')}"></textarea><button class="btn primary" onclick="checkWrittenPattern(${l.id},${i},${p})">${tr('Submit answer','إرسال الإجابة')} ✓</button>`}${score!==undefined?`<div class="feedback-card ${score===q.answer||q.type==='written'?'good':'needs'}"><b>${score===q.answer||q.type==='written'?'✓ '+tr('Good practice','تدريب جيد'):'↻ '+tr('Review the concept','راجعي المفهوم')}</b><p>${q.feedback}</p></div>`:''}</div><div class="pattern-foot"><span>${tr('4 patterns • same concept','4 أنماط • نفس المفهوم')}</span><button class="btn primary" onclick="goStage(6)" ${score===undefined?'disabled':''}>${tr('Next: mission →','التالي: التحدي →')}</button></div></section>`}
function setPattern(n){state.pattern=n;save();renderLecture();setDir()}
function patternQuestion(id,i,p){const l=lectures.find(x=>x.id===id),t=l.topics[i];const base={en:t[0],ar:t[1]};if(id===1&&i===1){if(p===0)return {en:'Define the CIA Triad and name its three properties.',ar:'عرّفي CIA Triad واذكري عناصره الثلاثة.',type:'written',feedback:tr('Your answer should name Confidentiality, Integrity and Availability and briefly state their purpose.','لازم جوابج يذكر Confidentiality وIntegrity وAvailability ويشرح وظيفة كل واحد باختصار.')};if(p===1)return {en:'Which statement best describes a CIA trade-off?',ar:'أي عبارة تصف مفاضلة CIA بشكل أفضل؟',options:['Improving confidentiality/integrity can reduce availability','CIA means three unrelated controls','Availability always has highest priority'],aopts:['تحسين السرية/السلامة قد يقلل التوافر','CIA يعني ثلاث ضوابط غير مرتبطة','التوافر دائماً أهم عنصر'],answer:0,feedback:tr('CIA priorities depend on the system; the lecture uses two-factor authentication as an example of a trade-off.','الأولوية تعتمد على النظام؛ والمحاضرة تستخدم المصادقة الثنائية كمثال على المفاضلة.')};if(p===2)return {en:'A system is locked during a critical service period because stronger access controls prevent users from reaching it. Which CIA property is most directly affected?',ar:'نظام انقفل أثناء خدمة حرجة لأن ضوابط الوصول صارت أقوى. أي عنصر من CIA تأثر بشكل مباشر؟',options:['Availability','Confidentiality','Integrity'],aopts:['التوافر','السرية','السلامة'],answer:0,feedback:tr('The users cannot access the service when needed, so availability is affected.','المستخدمون ما يگدرون يوصلون للخدمة وقت الحاجة، لذلك المتأثر هو التوافر.')};}
if(id===2&&i===6){if(p===0)return {en:'What is the Caesar Cipher?',ar:'شنو هي Caesar Cipher؟',type:'written',feedback:tr('Mention the fixed alphabet shift and that decryption uses the inverse shift.','اذكري الإزاحة الثابتة على الأبجدية وأن فك التشفير يستخدم الإزاحة العكسية.')};if(p===1)return {en:'Why is Caesar vulnerable to brute force?',ar:'ليش Caesar معرضة للقوة الغاشمة؟',options:['Small key space','It has no key','It uses a 256-bit key'],aopts:['مساحة مفاتيح صغيرة','ما بيها مفتاح','تستخدم مفتاح 256-bit'],answer:0,feedback:tr('The alphabet gives only a small number of possible shifts.','الأبجدية تعطي عدد قليل من الإزاحات الممكنة.')};if(p===2)return {en:'If CAT is encrypted with shift 3, what is the ciphertext?',ar:'إذا شفّرنا CAT بإزاحة 3، شنو الناتج؟',options:['FDW','DBQ','FDX'],aopts:['FDW','DBQ','FDX'],answer:0,feedback:'C→F, A→D, T→W.'};}
const options=['The definition and role of '+t[0],'A random unrelated security tool','A concept not in this lecture'];
if(p===0)return {en:`Define ${t[0]} and state its role.`,ar:`عرّفي ${t[1]} واذكري دوره.`,type:'written',feedback:tr('Use the lecture definition first, then one sentence explaining its role or distinction.','ابدئي بتعريف المحاضرة، وبعدها جملة تشرح دوره أو الفرق المرتبط به.')};
if(p===1)return {en:`Which is the best way to answer a comparison about ${t[0]}?`,ar:`شنو أفضل طريقة للإجابة عن سؤال مقارنة يخص ${t[1]}؟`,options:['State both definitions, then give the key difference','Write one word only','Skip the lecture terminology'],aopts:['اذكري التعريفين ثم الفرق الأساسي','اكتبي كلمة واحدة فقط','اتركي مصطلحات المحاضرة'],answer:0,feedback:tr('Doctor-style comparison answers should be structured, precise and tied to the lecture terminology.','إجابة المقارنة بنمط الدكتور لازم تكون مرتبة ودقيقة ومرتبطة بمصطلحات المحاضرة.')};
if(p===2)return {en:`A scenario gives evidence related to ${t[0]}. What should you do first?`,ar:`إذا السيناريو بيه دليل مرتبط بـ${t[1]}، شنو أول خطوة؟`,options:[`Identify the ${t[0]} concept before choosing the answer`,'Guess from one keyword only','Ignore the scenario'],aopts:[`تحددين مفهوم ${t[1]} قبل اختيار الجواب`,'تخمنين من كلمة وحدة فقط','تتجاهلين السيناريو'],answer:0,feedback:tr('Scenario questions test whether you can apply the concept, not only repeat it.','أسئلة السيناريو تختبر قدرتج على تطبيق المفهوم، مو بس تكراره.')};
return {en:`In your own words, explain why ${t[0]} matters in this lecture.`,ar:`بكلامج، اشرحي ليش ${t[1]} مهم بالمحاضرة.`,type:'written',feedback:tr('Aim for: definition → function → one lecture-linked example.','استهدفي: تعريف → وظيفة → مثال مرتبط بالمحاضرة.')};}
function answerPattern(id,i,p,n){const q=patternQuestion(id,i,p);state.patternScores[id+'-'+i+'-'+p]=n;if(n===q.answer)xp(20);save();renderLecture();setDir()}
function checkWrittenPattern(id,i,p){const e=document.getElementById('patternAnswer'),text=(e?.value||'').trim();if(text.length<30){toast(tr('Write a little more so we can assess it.','اكتبي أكثر شوية حتى نكدر نقيمه.'));return}state.patternScores[id+'-'+i+'-'+p]=1;xp(20);save();renderLecture();setDir()}
function missionScreen(l){const solved=state.answers['m'+l.id]!==undefined;return `<section class="learning-screen mission-screen"><div class="screen-kicker">⚔️ ${tr('MISSION • APPLY, DON’T GUESS','التحدي • طبقي، لا تخمنين')}</div><h2>${tr(l.challenge.q,l.challenge.ar)}</h2><p>${tr('This is the first proof that you can transfer the concept to a situation.','هذا أول إثبات إنج تكدرين تنقلين الفكرة إلى موقف عملي.')}</p><div class="option-grid">${l.challenge.opts.map((o,n)=>`<button class="option ${solved?(n===l.challenge.a?'correct':n===state.answers['m'+l.id]?'wrong':''):''}" ${solved?'disabled':''} onclick="mission(${l.id},${n})">${state.lang==='ar'?l.challenge.aropts[n]:o}</button>`).join('')}</div>${solved?`<div class="feedback-card ${state.answers['m'+l.id]===l.challenge.a?'good':'needs'}"><b>${state.answers['m'+l.id]===l.challenge.a?'✓ '+tr('Mission cleared','التحدي انحل'): '↻ '+tr('Try the reasoning again','رجعي طريقة التفكير')}</b><p>${state.answers['m'+l.id]===l.challenge.a?tr('Good. Now you are ready for the lecture mastery exam.','حلو. هسه جاهزة لامتحان إتقان المحاضرة.'):tr('Read the concept again, then choose based on the definition and lecture example.','راجعي المفهوم، وبعدها اختاري اعتماداً على التعريف ومثال المحاضرة.')}</p></div>`:''}<div class="screen-actions"><button class="btn primary" onclick="goStage(7)" ${!solved||state.answers['m'+l.id]!==l.challenge.a?'disabled':''}>${tr('Next: mastery exam →','التالي: امتحان الإتقان →')}</button></div></section>`}
function lectureExamScreen(l){const qs=lectureExamQuestions(l.id);const result=state.lectureExam[l.id];if(result)return `<section class="learning-screen result-screen"><div class="screen-kicker">🏆 ${tr('LECTURE MASTERY','إتقان المحاضرة')}</div><div class="result-score">${result.score}%</div><h2>${result.score>=70?tr('Lecture mastered','المحاضرة متقنة'):tr('Not mastered yet','بعدها تحتاج مراجعة')}</h2><p>${result.score>=70?tr('Mastery is based on the lecture exam, not page completion.','الإتقان محسوب من امتحان المحاضرة، مو من فتح الصفحات.'):tr('Review the weak concepts and retake the exam.','راجعي المفاهيم الضعيفة وارجعي للامتحان.')}</p><div class="screen-actions"><button class="btn" onclick="resetLectureExam(${l.id})">${tr('Retake exam','إعادة الامتحان')}</button>${result.score>=70?`<button class="btn primary" onclick="completeAndNext(${l.id})">${tr(l.id<6?'Complete & next lecture →':'Finish course →',l.id<6?'إكمال والانتقال للمحاضرة التالية →':'إنهاء المادة →')}</button>`:''}</div></section>`;
return `<section class="learning-screen exam-screen"><div class="screen-kicker">🏆 ${tr('LECTURE MASTERY EXAM','امتحان إتقان المحاضرة')}</div><h2>${tr('Now prove you actually learned it','هسه أثبتي إنج فعلاً تعلمتيها')}</h2><p>${tr('5 questions • mixed patterns • no instant answers','5 أسئلة • أنماط مختلفة • بدون كشف الجواب مباشرة')}</p><div id="lectureExamBox">${qs.map((q,i)=>`<div class="exam-q"><span>Q${i+1} • ${q.type}</span><h3>${state.lang==='ar'?q.ar:q.en}</h3>${q.options?`<div class="option-grid">${q.options.map((o,n)=>`<label class="exam-option"><input type="radio" name="le${i}" value="${n}"> <span>${state.lang==='ar'?q.aopts[n]:o}</span></label>`).join('')}</div>`:`<textarea class="answer-box exam-text" data-q="${i}" placeholder="${tr('Write your answer...','اكتبي إجابتج...')}"></textarea>`}</div>`).join('')}</div><button class="btn primary" onclick="submitLectureExam(${l.id})">${tr('Submit mastery exam','تسليم امتحان الإتقان')} ✓</button></section>`}
function lectureExamQuestions(id){const l=lectures.find(x=>x.id===id),a=l.topics.slice(0,5);return a.map((t,i)=>{if(i===0)return {type:'Definition',en:`Define ${t[0]}.`,ar:`عرّفي ${t[1]}.`,written:true};if(i===1)return {type:'MCQ',en:`Which statement best matches ${t[0]}?`,ar:`أي عبارة تطابق ${t[1]}؟`,options:[t[2],`It is unrelated to security`,`It replaces every other concept`],aopts:[t[3],'لا علاقة له بالأمن','يستبدل كل المفاهيم'],answer:0};if(i===2)return {type:'Compare',en:`What is the key point you should mention when explaining ${t[0]}?`,ar:`شنو أهم نقطة لازم تذكرينها بشرح ${t[1]}؟`,written:true};if(i===3)return {type:'Scenario',en:`A scenario tests ${t[0]}. What is your first reasoning step?`,ar:`سيناريو يختبر ${t[1]}. شنو أول خطوة بالتفكير؟`,options:['Identify the concept from the evidence','Choose the longest answer','Ignore the evidence'],aopts:['تحددين المفهوم من الدليل','تختارين أطول جواب','تتجاهلين الدليل'],answer:0};return {type:'Short Answer',en:`Explain ${t[0]} in one precise sentence.`,ar:`اشرحي ${t[1]} بجملة دقيقة واحدة.`,written:true}})}
function submitLectureExam(id){const qs=lectureExamQuestions(id),answers=[];let correct=0;qs.forEach((q,i)=>{if(q.options){const el=document.querySelector(`input[name="le${i}"]:checked`);const n=el?Number(el.value):-1;answers.push(n);if(n===q.answer)correct++}else{const el=document.querySelector(`.exam-text[data-q="${i}"]`);const text=(el?.value||'').trim();answers.push(text);if(text.length>=35)correct++}});const score=Math.round(correct/qs.length*100);state.lectureExam[id]={score,answers,at:Date.now()};if(score>=70){xp(100);if(!state.done.includes(id))state.done.push(id)}save();renderLecture();setDir()}
function resetLectureExam(id){delete state.lectureExam[id];if(state.done.includes(id))state.done=state.done.filter(x=>x!==id);save();renderLecture();setDir()}
function completeAndNext(id){if(!state.done.includes(id))state.done.push(id);save();if(id<6)openLecture(id+1);else{exam();}}
function connectionFor(id){
const maps={
1:[["Vulnerability","Threat","Attack"],["CIA","Security Policy","Countermeasure"],["Adversary","Capability","Motivation"]],
2:[["Plaintext","Encryption","Ciphertext"],["Key","Key Space","Brute Force"],["Caesar","Frequency Analysis","Cryptanalysis"]],
3:[["Delivery","Infection Target","Malware"],["Virus","Worm","Trojan"],["Payload","Impact","Maintaining Access"]],
4:[["Integrity Check","Signature","Heuristic"],["Known Malware","Mutations","Detection Limits"],["Detection","False Positive","False Negative"]],
5:[["Application","Port","Packet"],["Source IP","Router","Destination IP"],["Domain Name","DNS","IP Address"]],
6:[["Policy","Rule","Action"],["Source/Destination","Port","Allow/Block"],["VPN Client","Tunnel","VPN Server"]]};
return maps[id].map(m=>`<div class="connect-line">${m.map((x,i)=>`<span class="connect-node">${x}</span>${i<2?'<span class="connect-arrow">→</span>':''}`).join("")}</div>`).join("")}

function scenarioFor(id){
const s=[
"Two-factor authentication makes access harder. A university considers this a security improvement, but worries about students being locked out when the second factor is unavailable.",
"A student intercepts a Caesar ciphertext and notices the alphabet has only a small number of possible shifts.",
"A user runs a file that looks legitimate. Later, the machine contacts an unexpected remote service and changes system behaviour.",
"A defender's integrity checker reports that a file changed. The analyst must decide whether it is a legitimate update or suspicious modification.",
"A browser sends a request to a remote web server. The packet carries source/destination addressing and a destination service port.",
"A network policy allows outbound destination port 443 and blocks everything else by default. A packet arrives for another destination port."
];return s[id-1]}

function interactiveFor(id){
if(id===2)return `<section class="lab lesson-block"><div class="block-label">INTERACT • CRYPTO LAB</div><h2>${tr("Try it, then explain why it works.","جربيها، وبعدين فسري ليش اشتغلت.")}</h2><div class="lab-grid"><div class="field"><label>${tr("Plaintext","النص")}</label><input id="ctext" value="CAT"></div><div class="field"><label>${tr("Caesar shift","إزاحة Caesar")}</label><input id="ckey" type="number" value="3" min="0" max="25"></div></div><button class="btn primary" style="margin-top:10px" onclick="caesar()">Encrypt</button><div class="output" id="cout">FDW</div></section>`;
if(id===5)return `<section class="lab lesson-block"><div class="block-label">INTERACT • PACKET TRACE</div><h2>${tr("Trace the journey","تتبعي الرحلة")}</h2><div class="map-row"><span class="num">1</span><div><b>Client</b><small>192.168.1.10 : 51544</small></div><span>→</span></div><div class="map-row"><span class="num">2</span><div><b>Router</b><small>next hop selected using IP information</small></div><span>→</span></div><div class="map-row"><span class="num">3</span><div><b>Web Server</b><small>93.184.216.34 : 80</small></div><span>✓</span></div></section>`;
if(id===6)return `<section class="lab lesson-block"><div class="block-label">INTERACT • FIREWALL LAB</div><h2>${tr("Make the decision","خذي القرار")}</h2><div class="map-row"><span class="num">P</span><div><b>Outbound packet</b><small>Destination port: 443</small></div><button class="btn primary" onclick="firewall()">ALLOW</button></div><div id="fw" class="output">${tr("Evaluate the rule.","قيّمي القاعدة.")}</div></section>`;
return `<section class="card lesson-block"><div class="block-label">${tr("INTERACT","نتفاعل")}</div><h2>${tr("Think before you answer","فكري قبل الجواب")}</h2><p class="muted">${tr("Write one example from this lecture in your own words. The platform is checking understanding, not spelling.","اكتبي مثالاً واحداً من المحاضرة بكلامج. المنصة تريد تتأكد من الفهم، مو الإملاء.")}</p><button class="btn" onclick="toast(tr('Nice. Now explain why.','حلو. هسه فسري ليش.'))">${tr("Done","تم")} ✓</button></section>`;
}

function quickQuestion(id){const q=[tr("Explain the difference between a vulnerability and an attack.","اشرحي الفرق بين Vulnerability وAttack."),tr("Why is a short key easier to brute-force?","ليش المفتاح القصير أسهل بالقوة الغاشمة؟"),tr("What makes a worm different from a virus?","شنو الفرق بين Worm وVirus؟"),tr("Why can signature detection miss mutated malware?","ليش ممكن Signature Detection يفشل ويا Malware متحور؟"),tr("What do source/destination addresses and ports tell us about a packet?","شنو تخبرنا عناوين المصدر والوجهة والمنافذ عن الحزمة؟"),tr("What fields define a basic firewall policy?","شنو الحقول اللي تحدد Firewall Policy أساسية؟")];return q[id-1]}
function mission(id,i){const l=lectures.find(x=>x.id===id);state.answers["m"+id]=i;if(i===l.challenge.a)xp(100);save();renderLecture();setDir()}
function completeLecture(id){if(!state.done.includes(id)){state.done.push(id);xp(50)}save();renderLecture();setDir()}
function markQuiz(id){if(!state.quizAnswers["q"+id]){state.quizAnswers["q"+id]=true;xp(25)}save();toast(tr("Quick check recorded","تم تسجيل الاختبار السريع"))}
function lectureLab(id){
if(id===2)return `<div class="lab"><div class="eyebrow">🔐 CRYPTO LAB</div><h3>${tr("Caesar practice","تدريب Caesar")}</h3><p class="muted">${tr("Practice the exact operation used in the provided Q2 sheet, with new input so it remains practice.","تدربي على نفس العملية الموجودة بملف Q2 لكن بمدخل جديد حتى يبقى تدريباً.")}</p><div class="lab-grid"><div class="field"><label>${tr("Text","النص")}</label><input id="ctext" value="CAT"></div><div class="field"><label>${tr("Shift","الإزاحة")}</label><input id="ckey" type="number" value="3" min="0" max="25"></div></div><button class="btn primary" style="margin-top:10px" onclick="caesar()">Encrypt</button><div class="output" id="cout">FDW</div></div>`;
if(id===5)return `<div class="lab"><div class="eyebrow">🌐 NETWORK LAB</div><h3>${tr("Trace a packet","تتبعي حزمة")}</h3><p class="muted">${tr("The lecture explains packets using source/destination addresses and ports. Watch a simplified journey.","المحاضرة تشرح الحزم باستخدام عناوين المصدر والوجهة والمنافذ. شاهدي رحلة مبسطة.")}</p><div class="map-row"><span class="num">1</span><div><b>Client</b><small>192.168.1.10 : 51544</small></div><span>→</span></div><div class="map-row"><span class="num">2</span><div><b>Router</b><small>Next hop selected by IP</small></div><span>→</span></div><div class="map-row"><span class="num">3</span><div><b>Server</b><small>93.184.216.34 : 80</small></div><span>✓</span></div></div>`;
if(id===6)return `<div class="lab"><div class="eyebrow">🔥 FIREWALL LAB</div><h3>${tr("Apply a basic policy","طبقي سياسة جدار ناري")}</h3><p class="muted">${tr("Lecture policy fields: direction, source IP/port, destination IP/port, action.","حقول السياسة في المحاضرة: الاتجاه وIP/port للمصدر والوجهة والإجراء.")}</p><div class="map-row"><span class="num">P</span><div><b>Outbound</b><small>Destination port: 443</small></div><button class="btn primary" onclick="firewall()">ALLOW</button></div><div id="fw" class="output">${tr("Click ALLOW to evaluate the rule.","اضغطي ALLOW لتقييم القاعدة.")}</div></div>`;
return "";
}
function caesar(){let s=(document.getElementById("ctext").value||"").toUpperCase(),k=Number(document.getElementById("ckey").value)||0,out="";for(const c of s){if(/[A-Z]/.test(c))out+=String.fromCharCode((c.charCodeAt(0)-65+k)%26+65);else out+=c}document.getElementById("cout").textContent=out}
function firewall(){document.getElementById("fw").textContent=tr("Allowed: the rule explicitly permits outbound destination port 443.","مسموح: القاعدة تسمح صراحةً بالاتصال الخارج إلى منفذ الوجهة 443.")}
function examPool(){
const base=finalQuestions();
const doctor=doctorQuestions.map((q,i)=>({lecture:q[0],type:q[1],en:q[2],ar:q[3],written:true,sourceDoctor:true,index:i}));
return base.concat(doctor);
}
function examQuestionSet(level){
const all=examPool();
if(level===1)return all.filter(q=>['Definition','Classification','List','Compare'].includes(q.type)).slice(0,8);
if(level===2)return all.filter(q=>['Scenario','Analysis','Practical','Network','Firewall','VPN','Compare','Classification'].includes(q.type)).slice(0,12);
return all.filter(q=>q.sourceDoctor || q.lecture==='ALL' || ['Scenario','Practical','Synthesis','Network','Firewall','VPN'].includes(q.type)).slice(0,20);
}
function levelMeta(level){return [
{title:tr('Foundation','التأسيس'),sub:tr('Definitions, terms, distinctions and core recall.','تعريفات، مصطلحات، تمييزات واسترجاع الأساسيات.'),icon:'🧠',pass:70},
{title:tr('Applied','التطبيق'),sub:tr('Scenarios, comparisons and practical reasoning.','سيناريوهات ومقارنات وتفكير عملي.'),icon:'⚡',pass:75},
{title:tr('Final Simulation','المحاكاة النهائية'),sub:tr('Mixed high-priority doctor-style patterns across the course.','أنماط متنوعة ومركزة من أسئلة الدكتور عبر المادة.'),icon:'👑',pass:80}
][level-1]}
function renderExam(){
const level=Math.max(1,Math.min(3,state.examLevel||1)); const meta=levelMeta(level); const qs=examQuestionSet(level); const final=state.finalExam?.level===level?state.finalExam:null;
const unlocked=state.done.length>=6;
const progressLevels=[1,2,3].map(n=>`<button class="exam-level ${level===n?'active':''} ${state.finalExam?.level>=n&&state.finalExam?.score>=levelMeta(n).pass?'passed':''}" onclick="setExamLevel(${n})"><span>${levelMeta(n).icon}</span><b>${n}</b><small>${levelMeta(n).title}</small></button>`).join('');
document.getElementById('view').innerHTML=`<div class="container final-exam-page"><section class="exam-arena-head"><div><div class="eyebrow">⚔️ CYS101 • ${tr('EXAM ARENA','ساحة الامتحان')}</div><h1>${tr('Train until the final feels familiar.','تدرّبي لحد ما يصير الامتحان النهائي مألوف إلج.')}</h1><p>${tr('The levels increase difficulty. Priority is based on the question patterns provided by the doctor, not a claim about future exam questions.','المستويات تصعد بالصعوبة. الأولوية مبنية على أنماط الأسئلة التي وفرها الدكتور، مو ادعاء بأن هاي الأسئلة حتماً راح تجي.')}</p></div><div class="boss-badge">${meta.icon} ${meta.title}</div></section><div class="exam-levels">${progressLevels}</div>${level===3&&!unlocked?`<div class="lock-card">🔒 ${tr('Pass the lecture mastery exams before entering the full simulation.','لازم تنجحين بامتحانات إتقان المحاضرات قبل المحاكاة الشاملة.')}<strong>${state.done.length}/6</strong></div>`:final?`<section class="result-screen card"><div class="result-score">${final.score}%</div><h2>${final.score>=meta.pass?tr('Level cleared','المستوى مجتاز'):tr('Keep training','كملي تدريب')}</h2><p>${tr('Pass mark: '+meta.pass+'%. You can retake this level to improve your score.','درجة النجاح: '+meta.pass+'%. تكدرين تعيدين المستوى حتى تحسنين درجتج.')}</p><div class="screen-actions"><button class="btn" onclick="resetExamLevel()">${tr('Retake level','إعادة المستوى')}</button>${level<3&&final.score>=meta.pass?`<button class="btn primary" onclick="setExamLevel(${level+1})">${tr('Next level →','المستوى التالي →')}</button>`:''}</div></section>`:`<section class="final-exam card"><div class="exam-meta"><span>${qs.length} ${tr('questions','أسئلة')}</span><span>${meta.title}</span><span>${tr('Pass: '+meta.pass+'%','النجاح: '+meta.pass+'%')}</span><span>${tr('Doctor patterns included','يتضمن أنماط الدكتور')}</span></div>${qs.map((q,i)=>`<div class="exam-q"><div class="exam-meta"><span>Q${i+1}</span><span>${q.type}</span><span>${q.lecture}</span>${q.sourceDoctor?'<span>📚 Doctor style</span>':''}</div><h3>${state.lang==='ar'?q.ar:q.en}</h3>${q.options?`<div class="option-grid">${q.options.map((o,n)=>`<label class="exam-option"><input type="radio" name="fq${i}" value="${n}"><span>${state.lang==='ar'?q.aopts[n]:o}</span></label>`).join('')}</div>`:`<textarea class="answer-box final-text" data-fq="${i}" placeholder="${tr('Write your answer...','اكتبي إجابتج...')}"></textarea>`}</div>`).join('')}<div class="exam-submit-bar"><button class="btn primary" onclick="submitFinalExam(${level})">${tr('Submit level','تسليم المستوى')} ✓</button></div></section>`}<section class="priority-panel card"><div><div class="eyebrow">🎯 ${tr('WHAT TO PRIORITISE','شنو تركزين عليه')}</div><h2>${tr('High-priority practice = repeated doctor patterns','أولوية التدريب = الأنماط المتكررة بأسئلة الدكتور')}</h2><p class="muted">${tr('Definitions, distinctions, comparisons, classifications, analysis and practical cipher questions are represented in the provided sheets. Use this as a study priority—not a prediction.','التعريفات والتمييزات والمقارنات والتصنيفات والتحليل ومسائل الشفرات العملية موجودة في الملفات المرفقة. اعتبريها أولوية دراسة، مو تنبؤ بالامتحان.')}</p></div><div class="priority-chips">${['Definition','Compare','Classification','Analysis','Practical'].map(x=>`<span>${x}</span>`).join('')}</div></section></div>`}
function setExamLevel(n){if(n===3&&state.done.length<6){toast(tr('Pass all six lecture exams first.','لازم تنجحين بامتحانات المحاضرات الست أولاً.'));return}state.examLevel=n;state.finalExam=null;save();renderExam();setDir();window.scrollTo({top:0,behavior:'smooth'})}

function renderDoctorLab(){
const list=doctorQuestions; const idx=state.doctorPractice.current||0; const q=list[idx%list.length]; const h=state.doctorPractice.history?.slice(-1)[0];
document.getElementById('view').innerHTML=`<div class="container tool-page"><section class="tool-hero doctor-hero"><div><div class="eyebrow">📚 ${tr('DOCTOR PRACTICE LAB','مختبر تدريب أسئلة الدكتور')}</div><h1>${tr('Practice the patterns your course already uses.','تدرّبي على أنماط الأسئلة الموجودة فعلاً بالمادة.')}</h1><p>${tr('Questions are taken from the provided doctor sheets. The platform turns them into self-test practice with hints and answer structure.','الأسئلة مأخوذة من ملفات الدكتور المرفقة. المنصة تحولها لتدريب ذاتي مع تلميحات وطريقة بناء الجواب.')}</p></div><div class="tool-stat"><b>${state.doctorPractice.answered}</b><span>${tr('answered','مجابة')}</span></div></section><div class="doctor-layout"><aside class="card pattern-index"><div class="eyebrow">${tr('QUESTION PATTERNS','أنماط الأسئلة')}</div>${['Definition','Compare','Classification','List','Analysis','Practical'].map((x)=>`<div class="pattern-row"><span>${x}</span><b>${list.filter(q=>q[1]===x).length}</b></div>`).join('')}</aside><section class="card doctor-question"><div class="q-type">${q[0]} • ${q[1]} • ${tr('SOURCE: DOCTOR SHEET','المصدر: ملف الدكتور')}</div><h2>${state.lang==='ar'?q[3]:q[2]}</h2><div class="answer-coach"><b>✍️ ${tr('Your answer','إجابتج')}</b><textarea id="doctorAnswer" class="answer-box" placeholder="${tr('Answer as if you are in the exam...','جاوبي وكأنج بالامتحان...')}"></textarea><div class="screen-actions"><button class="btn" onclick="doctorHint()">💡 ${tr('Show answer structure','وريني طريقة بناء الجواب')}</button><button class="btn primary" onclick="checkDoctorAnswer()">${tr('Check my answer','صححي إجابتي')} ✓</button></div><div id="doctorFeedback"></div></div><div class="doctor-nav"><button class="btn" onclick="doctorPrev()">←</button><span>${idx%list.length+1} / ${list.length}</span><button class="btn primary" onclick="doctorNext()">→</button></div></section></div></div>`}
function doctorHint(){const q=doctorQuestions[(state.doctorPractice.current||0)%doctorQuestions.length];const e=document.getElementById('doctorFeedback');if(e)e.innerHTML=`<div class="feedback-card good"><b>🧩 ${tr('Answer structure','بنية الجواب')}</b><p>${studyHint(q[1],q[0])}</p></div>`}
function checkDoctorAnswer(){const q=doctorQuestions[(state.doctorPractice.current||0)%doctorQuestions.length];const text=(document.getElementById('doctorAnswer')?.value||'').trim();if(text.length<30){toast(tr('Write a fuller answer first.','اكتبي جواب أطول شوية أولاً.'));return}const good=text.length>=55;state.doctorPractice.answered++;state.doctorPractice.score+=(good?1:0);state.doctorPractice.history.push({q:(state.doctorPractice.current||0),good,at:Date.now()});xp(good?25:10);save();const e=document.getElementById('doctorFeedback');if(e)e.innerHTML=`<div class="feedback-card ${good?'good':'needs'}"><b>${good?'✓ '+tr('Strong practice answer','جواب تدريبي قوي'):'↻ '+tr('Improve the structure','عدلي بناء الجواب')}</b><p>${good?tr('Good length for practice. Now compare your answer with the lecture wording and make the key distinction explicit.','الطول مناسب للتدريب. هسه قارني جوابج بصياغة المحاضرة وخلي الفرق الأساسي واضح.'):tr('Add the exact lecture terminology, then give the distinction/reason or list the requested points.','أضيفي مصطلحات المحاضرة نفسها، وبعدها اكتبي الفرق أو السبب أو النقاط المطلوبة.')}</p></div>`}
function doctorNext(){state.doctorPractice.current=((state.doctorPractice.current||0)+1)%doctorQuestions.length;save();renderDoctorLab();setDir()}
function doctorPrev(){state.doctorPractice.current=((state.doctorPractice.current||0)-1+doctorQuestions.length)%doctorQuestions.length;save();renderDoctorLab();setDir()}
function renderStudyGuide(){
const tips=[
["01","Understand first", "افهمي أولاً", "Read the concept, then close the screen and explain it in your own words."],["02","Build exam answers","ابني جواب الامتحان","For definitions: definition → key role. For comparisons: A → B → key difference. For lists: name → explain."],["03","Practice the weak","تدربي على الضعيف","Use Mastery and Doctor Practice to revisit concepts where your answers were incomplete."],["04","Use active recall","استخدمي الاسترجاع النشط","Try to answer before revealing hints. Recognition is easier than recall."],["05","Finish with simulation","اختمي بالمحاكاة","Move from Foundation to Applied, then Final Simulation only after the six lecture exams."],["06","Do not confuse extra knowledge","لا تخلطين الإضافة بالمادة","The academic lecture remains the source of truth; extra explanations are learning aids, not doctor content."]];
document.getElementById('view').innerHTML=`<div class="container tool-page"><section class="tool-hero study-hero"><div><div class="eyebrow">🧭 ${tr('SMART STUDY GUIDE','دليل الدراسة الذكية')}</div><h1>${tr('Study less randomly. Remember more deliberately.','لا تدرسين بعشوائية. خلي دراستج مقصودة وتبقى بالمخ.')}</h1><p>${tr('A simple routine built around the platform’s teaching model: understand → recall → practice → test → review.','روتين بسيط مبني على طريقة المنصة: نفهم → نسترجع → نتدرب → نختبر → نراجع.')}</p></div></section><div class="tip-grid">${tips.map(t=>`<article class="tip-card"><span>${t[0]}</span><h3>${tr(t[1],t[2])}</h3><p>${t[3]}</p></article>`).join('')}</div><section class="card" style="margin-top:16px"><div class="eyebrow">📊 ${tr('SMART SIGNALS','مؤشرات ذكية')}</div><h2>${tr('What your activity says','شنو تكول نشاطاتج')}</h2><div class="signal-grid-v7"><div class="signal-v7"><b>${state.doctorPractice.answered}</b><small>${tr('Doctor questions answered','أسئلة دكتور مجاوبة')}</small></div><div class="signal-v7"><b>${state.done.length}/6</b><small>${tr('Lectures mastered','محاضرات متقنة')}</small></div><div class="signal-v7"><b>${state.patternScores?Object.keys(state.patternScores).length:0}</b><small>${tr('Pattern practices recorded','تدريبات أنماط مسجلة')}</small></div></div><p class="muted" style="margin-top:12px">${tr('Use these as study signals, not as a claim that the exam will contain specific questions.','اعتبريها مؤشرات للدراسة، مو ادعاء بأن الامتحان راح يحتوي أسئلة محددة.')}</p></section><section class="study-routine card"><div class="eyebrow">⏱️ ${tr('A 30-MINUTE SESSION','جلسة 30 دقيقة')}</div><div class="routine-track"><b>10m<br><small>${tr('Understand','فهم')}</small></b><i>→</i><b>7m<br><small>${tr('Recall','استرجاع')}</small></b><i>→</i><b>8m<br><small>${tr('Practice','تطبيق')}</small></b><i>→</i><b>5m<br><small>${tr('Quiz','اختبار')}</small></b></div><button class="btn primary" onclick="games()">🎮 ${tr('Finish with a game','اختمي بلعبة')}</button></section></div>`}
function memoryLevels(){
  return lectures.map(l=>({
    lectureId:l.id,
    name:tr(l.title,l.ar),
    icon:l.icon,
    topics:l.topics
  }));
}
function memoryText(c){
  return state.lang==="ar" ? (c.kind==="term"?c.arTerm:c.arMeaning) : (c.kind==="term"?c.enTerm:c.enMeaning);
}
function memoryPairFromTopic(topic,id){
  return {
    id,
    enTerm:topic[0], arTerm:topic[1],
    enMeaning:topic[2], arMeaning:topic[3]
  };
}
function buildMemory(level){
  const levelData=memoryLevels()[level-1];
  const pool=[...levelData.topics].sort(()=>Math.random()-.5);
  const selected=pool.slice(0,Math.min(8,pool.length));
  let cards=[];
  selected.forEach((topic,i)=>{
    const pair=memoryPairFromTopic(topic,i);
    cards.push({...pair,kind:"term"},{...pair,kind:"meaning"});
  });
  cards.sort(()=>Math.random()-.5);
  return {
    level,
    lectureId:levelData.lectureId,
    cards,
    open:[],
    matched:[],
    moves:0,
    mistakes:0,
    startedAt:null,
    unlockedLevel:Math.max(1,state.game.memory?.unlockedLevel||1)
  };
}
function ensureMemory(level){
  let g=state.game.memory;
  if(!g||g.level!==level||!g.cards?.length||!g.cards[0]?.enTerm){
    g=buildMemory(level);
    state.game.memory=g;
    save();
  }
  return g;
}
function memoryAccuracy(g){
  const pairs=g.cards.length/2;
  return g.moves ? Math.min(100,Math.round((pairs/g.moves)*100)) : 0;
}
function recordMemoryStats(g){
  const id=g.lectureId||g.level;
  const prev=state.game.memoryStats[id]||{rounds:0,completed:0,moves:0,mistakes:0,bestAccuracy:0};
  const acc=memoryAccuracy(g);
  state.game.memoryStats[id]={
    rounds:prev.rounds+1,
    completed:prev.completed+1,
    moves:prev.moves+g.moves,
    mistakes:prev.mistakes+g.mistakes,
    bestAccuracy:Math.max(prev.bestAccuracy,acc)
  };
}
function renderGames(){
  const g=ensureMemory(state.game.memory?.level||1),levels=memoryLevels();
  const cards=g.cards.map((c,i)=>`
    <button type="button" class="memory-card ${g.open.includes(i)||g.matched.includes(i)?'revealed':''} ${g.matched.includes(i)?'matched':''}"
      data-memory-index="${i}" onclick="flipMemory(${i})">
      <span class="memory-inner">
        <span class="memory-face memory-front">◈</span>
        <span class="memory-face memory-back">
          <b>${memoryText(c)}</b>
          <small>${c.kind==="term"?tr("CONCEPT","مفهوم"):tr("MEANING","معنى")}</small>
        </span>
      </span>
    </button>`).join('');
  const done=g.matched.length===g.cards.length,unlocked=g.unlockedLevel||1;
  const levelStats=state.game.memoryStats[g.lectureId]||{rounds:0,bestAccuracy:0,mistakes:0};
  const pct=Math.round(g.matched.length/g.cards.length*100);
  const levelData=levels[g.level-1];
  document.getElementById('view').innerHTML=`
    <div class="container tool-page">
      <div class="page-tools-v8"><button class="back" onclick="goBack()">← ${tr('Back','رجوع')}</button></div>
      <section class="tool-hero game-hero">
        <div>
          <div class="eyebrow">🎮 ${tr('CYBER ARCADE','ألعاب سايبر')}</div>
          <h1>${tr('Memory Mission','مهمة الذاكرة')}</h1>
          <p>${tr('A progressive memory system built directly from the six CYS101 lectures.','نظام ذاكرة متدرج مبني مباشرة من محاضرات CYS101 الست.')}</p>
        </div>
        <div class="tool-stat"><b>${levels.length}</b><span>${tr('LECTURE LEVELS','مستويات المحاضرات')}</span></div>
      </section>

      <div class="game-tabs game-tabs-v8">
        <button class="btn primary" onclick="renderGames()">🧠 ${tr('Memory','ذاكرة')}</button>
        <button class="btn" onclick="startSprint()">🏁 ${tr('Sprint','سباق')}</button>
        <button class="btn" onclick="renderCrossword()">🧩 ${tr('Crossword','كلمات متقاطعة')}</button>
        <button class="btn" onclick="renderCaseFiles()">🕵️ ${tr('Case Files','ملفات التحقيق')}</button>
      </div>

      <section class="memory-levels-v8">
        ${levels.map((l,i)=>{
          const n=i+1,active=n===g.level,locked=n>unlocked;
          return `<button class="memory-level-v8 ${active?'active':''} ${locked?'locked':''}" ${locked?'disabled':''} onclick="startMemoryLevel(${n})">
            <span>${l.icon}</span><b>LEVEL ${n}</b><small>${l.name}</small>${locked?'<em>🔒</em>':n<unlocked?'✓':''}
          </button>`;
        }).join('')}
      </section>

      <section class="game-board card memory-board-v8">
        <div class="game-head">
          <div>
            <div class="eyebrow">LEVEL ${g.level} • ${levelData.name}</div>
            <h2>${tr('Match concept → meaning','طابقي المفهوم ← المعنى')}</h2>
            <p class="muted">${tr('8 pairs • Moves: ','8 أزواج • الحركات: ')}<b id="memoryMoves">${g.moves}</b> · ${tr('Mistakes: ','الأخطاء: ')}<b>${g.mistakes}</b></p>
          </div>
          <button class="btn" onclick="resetMemory(${g.level})">↻ ${tr('New round','جولة جديدة')}</button>
        </div>
        <div class="memory-meta-v9">
          <span>📚 ${tr('Lecture','المحاضرة')}: <b>${levelData.name}</b></span>
          <span>🧩 ${tr('Concepts this round','مفاهيم الجولة')}: <b>${g.cards.length/2}</b></span>
          <span>🎯 ${tr('Best accuracy','أفضل دقة')}: <b>${levelStats.bestAccuracy||0}%</b></span>
        </div>
        <div class="memory-progress-v8"><i style="width:${pct}%"></i></div>
        <div class="memory-grid memory-grid-v8" id="memoryGrid">${cards}</div>
        ${done?`
          <div class="feedback-card good memory-win-v8">
            <b>🏆 ${tr('Level cleared!','خلصتي المستوى!')}</b>
            <p>${tr(`Accuracy: ${memoryAccuracy(g)}% • ${g.mistakes} mistakes.`,`الدقة: ${memoryAccuracy(g)}% • ${g.mistakes} أخطاء.`)}</p>
            <p>${g.level<levels.length?tr('The next lecture level is now unlocked.','المستوى الخاص بالمحاضرة التالية انفتح هسه.'):tr('All six lecture levels are cleared.','خلصتي مستويات المحاضرات الستة.')}</p>
            ${g.level<levels.length?`<button class="btn primary" onclick="startMemoryLevel(${g.level+1})">${tr('Next level','المستوى التالي')} →</button>`:''}
          </div>`:''}
      </section>

      <section class="card memory-note-v9">
        <div class="eyebrow">💡 ${tr('HOW THIS WORKS','شلون تشتغل')}</div>
        <h2>${tr('More content without turning the board into a wall of cards.','محتوى أكثر بدون ما نحول اللعبة لجدار بطاقات.')}</h2>
        <p class="muted">${tr('Each level belongs to one CYS101 lecture and selects 8 concepts from that lecture. Restarting creates a fresh selection, so repeated play exposes more of the lecture content.','كل مستوى مرتبط بمحاضرة من CYS101 ويختار 8 مفاهيم منها. كل إعادة للجولة تختار مفاهيم مختلفة، حتى مع التكرار تشوفين محتوى أكثر من المحاضرة.')}</p>
      </section>

      <section class="card" style="margin-top:16px">
        <div class="eyebrow">🏆 ${tr('ACHIEVEMENTS','الإنجازات')}</div>
        <h2>${tr('Proof of progress','دليل التقدم')}</h2>
        ${achievementMarkup()}
      </section>
    </div>`;
}
function startMemoryLevel(level){
  const max=state.game.memory?.unlockedLevel||1;
  if(level>max)return;
  state.game.memory=buildMemory(level);
  state.game.memory.unlockedLevel=max;
  save();renderGames();setDir();
}
function flipMemory(i){
  const g=state.game.memory;
  if(!g||g.open.includes(i)||g.matched.includes(i)||g.open.length===2)return;
  const card=document.querySelector(`[data-memory-index="${i}"]`);
  if(!card)return;
  if(!g.startedAt)g.startedAt=Date.now();
  g.open.push(i);card.classList.add('revealed');
  if(g.open.length===2){
    g.moves++;
    const [a,b]=g.open;
    if(g.cards[a].id===g.cards[b].id){
      g.matched.push(a,b);
      document.querySelector(`[data-memory-index="${a}"]`)?.classList.add('matched');
      document.querySelector(`[data-memory-index="${b}"]`)?.classList.add('matched');
      xp(10);
      g.open=[];save();
      if(g.matched.length===g.cards.length){
        recordMemoryStats(g);
        if(g.level<memoryLevels().length){
          g.unlockedLevel=Math.max(g.unlockedLevel||1,g.level+1);
          state.game.memory.unlockedLevel=g.unlockedLevel;
        }
        xp(25);
        save();
        setTimeout(()=>{renderGames();setDir()},520);
      }
    }else{
      g.mistakes++;
      setTimeout(()=>{
        document.querySelector(`[data-memory-index="${a}"]`)?.classList.remove('revealed');
        document.querySelector(`[data-memory-index="${b}"]`)?.classList.remove('revealed');
        g.open=[];save();
      },720);
    }
  }
  save();
}
function resetMemory(level=1){
  const unlocked=state.game.memory?.unlockedLevel||1;
  state.game.memory=buildMemory(level);
  state.game.memory.unlockedLevel=unlocked;
  save();renderGames();setDir();
}

function achievementMarkup(){const unlocked=n=>n==='first'?(state.doctorPractice.answered>0||state.done.length>0):n==='crypto'?Object.keys(state.patternScores||{}).some(k=>k.includes('Practical')):n==='malware'?state.done.includes(3):n==='packet'?state.done.includes(5):n==='firewall'?state.done.includes(6):n==='master'?state.done.length>=6:n==='exam'?!!state.finalExam?.score:n==='memory'?Object.values(state.game.memoryStats||{}).filter(v=>v?.completed>0).length>=6:n==='game'?state.game?.lastSprint?.score>0:false;const a=[['🔐','first',tr('First Blood','أول مهمة'),tr('First learning milestone.','أول محطة تعلم.')],['🔑','crypto',tr('Crypto Rookie','مبتدئة التشفير'),tr('Complete practical crypto practice.','أكملي تدريب تشفير عملي.')],['🦠','malware',tr('Malware Hunter','صائدة Malware'),tr('Master Lecture 3.','أتقني المحاضرة الثالثة.')],['📡','packet',tr('Packet Tracker','متتبعة الحزم'),tr('Master Lecture 5.','أتقني المحاضرة الخامسة.')],['🔥','firewall',tr('Firewall Operator','مشغلة Firewall'),tr('Master Lecture 6.','أتقني المحاضرة السادسة.')],['👑','master',tr('CYS101 Survivor','ناجية CYS101'),tr('Master all six lectures.','أتقني المحاضرات الست.')],['🏆','exam',tr('Exam Ready','جاهزة للامتحان'),tr('Complete an exam level.','أكملي مستوى امتحاني.')],['🧠','memory',tr('Memory Operative','عميلة الذاكرة'),tr('Clear all six lecture memory levels.','كمّلي مستويات الذاكرة الستة.')],['🏁','game',tr('Cyber Sprinter','عداءة سايبر'),tr('Finish a sprint run.','أكملي سباق سايبر.')]];return `<div class="achievement-grid-v7">${a.map(x=>`<div class="achievement-v7 ${unlocked(x[1])?'unlocked':''}"><div style="font-size:27px">${x[0]}</div><b>${x[2]}</b><small>${x[3]}</small></div>`).join('')}</div>`}
function renderCaseFiles(){const cases=[{id:'caseA',title:tr('CASE 01 • The Compromised Host','الحالة 01 • الجهاز المخترق'),tag:'L1 → L3',stages:[{q:tr('A system contains a weakness an adversary could exploit. What is the weakness called?','النظام بيه نقطة ضعف ممكن الخصم يستغلها. شنو اسم نقطة الضعف؟'),opts:['Vulnerability','Attack','Countermeasure'],ans:0,why:tr('Vulnerability is the weakness; an attack is the attempt to exploit it.','Vulnerability هي نقطة الضعف؛ والـAttack هي محاولة استغلالها.')},{q:tr('A malicious program copies itself from one computer to another. Which behaviour fits?','برنامج خبيث ينسخ نفسه من جهاز إلى آخر. أي سلوك يطابق الوصف؟'),opts:['Worm','Virus','Firewall'],ans:0,why:tr('The lecture defines a worm by copying itself from one computer to another.','المحاضرة تميز الـWorm بنسخ نفسه من جهاز إلى آخر.')},{q:tr('The analyst wants to reduce risk after identifying the weakness. What concept applies?','المحلل يريد تقليل الخطر بعد تحديد نقطة الضعف. شنو المفهوم المناسب؟'),opts:['Countermeasure','Ciphertext','Port'],ans:0,why:tr('Countermeasures are used to reduce or control security risk.','الإجراءات المضادة تستخدم لتقليل أو السيطرة على المخاطر الأمنية.')}]},{id:'caseB',title:tr('CASE 02 • The Cipher Room','الحالة 02 • غرفة التشفير'),tag:'L2',stages:[{q:tr('Readable original data before encryption is called what?','البيانات المقروءة قبل التشفير تسمى شنو؟'),opts:['Plaintext','Ciphertext','Payload'],ans:0,why:tr('Plaintext is the original readable message before encryption.','Plaintext هو النص الأصلي المقروء قبل التشفير.')},{q:tr('A classical cipher shifts each letter by the same fixed amount. Which cipher?','تشفير كلاسيكي يزيح كل حرف بمقدار ثابت. أي Cipher؟'),opts:['Caesar','Vigenère','Firewall'],ans:0,why:tr('The lecture presents Caesar as a fixed-shift substitution cipher.','المحاضرة تقدم Caesar كتشفير استبدال بإزاحة ثابتة.')},{q:tr('One shared secret key is used for encryption and decryption. Which class?','مفتاح سري مشترك واحد يستخدم للتشفير وفك التشفير. أي فئة؟'),opts:['Symmetric','Asymmetric','DNS'],ans:0,why:tr('Symmetric cryptography uses the same shared secret key.','التشفير المتماثل يستخدم نفس المفتاح السري المشترك.')}]},{id:'caseC',title:tr('CASE 03 • Trace & Defend','الحالة 03 • تتبع ودفاع'),tag:'L5 → L6',stages:[{q:tr('Which field identifies the service on the destination machine?','أي حقل يحدد الخدمة على الجهاز الهدف؟'),opts:['Destination port','Source MAC only','Cipher key'],ans:0,why:tr('Destination ports identify the service on the server side.','Destination Port يحدد الخدمة على جهة الخادم.')},{q:tr('Which service translates a domain name to an IP address?','أي خدمة تحول اسم النطاق إلى IP؟'),opts:['DNS','Firewall','Worm'],ans:0,why:tr('DNS translates domain names to IP addresses.','DNS يحول أسماء النطاقات إلى عناوين IP.')},{q:tr('A rule allows outbound destination port 443. What traffic matches it?','قاعدة تسمح Outbound Destination Port 443. أي حركة تطابقها؟'),opts:['Outbound traffic to destination port 443','All inbound traffic','Only DNS'],ans:0,why:tr('The rule permits outbound traffic whose destination port is 443.','القاعدة تسمح بالحركة الخارجة التي Destination Port لها 443.')}] }];window._caseFilesV8=cases;const active=state.game.caseFile||{};document.getElementById('view').innerHTML=`<div class="container tool-page"><div class="page-tools-v8"><button class="back" onclick="goBack()">← ${tr('Back','رجوع')}</button></div><section class="tool-hero"><div><div class="eyebrow">🕵️ ${tr('CASE FILES','ملفات التحقيق')}</div><h1>${tr('Three cases. Nine decisions. One investigation mindset.','3 حالات. 9 قرارات. وعقلية تحقيق وحدة.')}</h1><p>${tr('Follow evidence step by step. Every answer is tied to concepts already present in CYS101.','اتبعي الأدلة خطوة بخطوة. كل سؤال مرتبط بمفاهيم موجودة فعلاً في CYS101.')}</p></div></section><div class="case-grid-v8">${cases.map((c,i)=>{const n=active[c.id]?.completed||0,done=n>=c.stages.length;return `<article class="case-card-v8 ${done?'cleared':''}"><div class="case-head-v8"><span class="mini-badge">${c.tag}</span><b>${n}/${c.stages.length}</b></div><h2>${c.title}</h2><p class="muted">${done?tr('Case cleared.','الحالة مكتملة.'):tr('Stage '+(n+1)+' of '+c.stages.length,'المرحلة '+(n+1)+' من '+c.stages.length)}</p><button class="btn ${done?'':'primary'}" onclick="${done?`resetCase('${c.id}')`:`openCaseStage(${i})`}">${done?tr('Replay case','إعادة الحالة'):tr('Continue investigation','كملي التحقيق')} →</button><div class="case-progress-v8"><i style="width:${Math.round(n/c.stages.length*100)}%"></i></div></article>`}).join('')}</div><section class="card" style="margin-top:16px"><div class="eyebrow">💡 ${tr('INVESTIGATION RULE','قاعدة التحقيق')}</div><h2>${tr('Evidence → concept → decision → explanation','دليل → مفهوم → قرار → تفسير')}</h2></section></div>`}
function openCaseStage(i){const c=window._caseFilesV8?.[i];if(!c)return;const done=state.game.caseFile?.[c.id]?.completed||0,s=c.stages[done];document.getElementById('view').innerHTML=`<div class="container tool-page"><div class="page-tools-v8"><button class="back" onclick="renderCaseFiles()">← ${tr('Back to cases','رجوع للحالات')}</button></div><section class="case-stage-v8"><div class="eyebrow">🕵️ ${c.tag} • ${tr('STAGE '+(done+1),'المرحلة '+(done+1))}</div><h1>${c.title}</h1><div class="case-evidence-v8"><span>📁 ${tr('Evidence','الدليل')}</span><p>${s.q}</p></div><div class="option-grid">${s.opts.map((o,n)=>`<button class="case-answer-v8" onclick="answerCaseStage(${i},${n})">${String.fromCharCode(65+n)} <b>${o}</b></button>`).join('')}</div><div id="caseStageFeedback" class="case-feedback-v8"></div></section></div>`}
function answerCaseStage(i,n){const c=window._caseFilesV8?.[i];if(!c)return;const done=state.game.caseFile?.[c.id]?.completed||0,s=c.stages[done],e=document.getElementById('caseStageFeedback');if(n===s.ans){state.game.caseFile=state.game.caseFile||{};state.game.caseFile[c.id]={completed:done+1};xp(20);save();e.innerHTML=`<b>✓ ${tr('Correct reasoning','تفكير صحيح')}</b><p>${s.why}</p><button class="btn primary" onclick="${done+1<c.stages.length?`openCaseStage(${i})`:`renderCaseFiles()`}">${done+1<c.stages.length?tr('Next evidence','الدليل التالي'):tr('Close case','إغلاق الحالة')}</button>`}else e.innerHTML=`<b>↻ ${tr('Not yet','مو بعد')}</b><p>${s.why}</p><small>${tr('Use the evidence again before choosing.','ارجعي للدليل قبل ما تختارين.')}</small>`}
function resetCase(id){state.game.caseFile=state.game.caseFile||{};state.game.caseFile[id]={completed:0};save();renderCaseFiles();setDir()}

function renderCrossword(){const clues=[['CIA','The three classic security properties begin with this acronym.','مقياس الأمن الشهير من ثلاث خصائص.'],['WORM','Malware that copies itself from one computer to another.','Malware ينسخ نفسه من جهاز إلى آخر.'],['DNS','Translates domain names to IP addresses.','يحوّل أسماء النطاقات إلى IP.'],['AES','Modern symmetric block cipher named in the lecture.','تشفير متماثل حديث مذكور بالمحاضرة.'],['PORT','Virtual endpoint associated with a service.','نقطة افتراضية مرتبطة بخدمة.'],['VPN','Private network across an untrusted network.','شبكة خاصة عبر شبكة غير موثوقة.']];const saved=state.game.crossword||{};document.getElementById('view').innerHTML=`<div class="container tool-page"><div class="page-tools-v8"><button class="back" onclick="goBack()">← ${tr('Back','رجوع')}</button></div><section class="tool-hero"><div><div class="eyebrow">🧩 ${tr('CYBER CROSSWORD','كلمات سايبر متقاطعة')}</div><h1>${tr('Recall the term from the clue.','استرجعي المصطلح من الدليل.')}</h1><p>${tr('A vocabulary challenge built from CYS101 concepts.','تحدي مفردات مبني على مفاهيم CYS101.')}</p></div></section><section class="crossword-board-v8">${clues.map((c,i)=>`<article class="crossword-clue-v8"><span>${String(i+1).padStart(2,'0')}</span><div><b>${tr(c[1],c[2])}</b><input maxlength="12" value="${saved[i]||''}" id="cw${i}" placeholder="${tr('Answer','الجواب')}"></div></article>`).join('')}<button class="btn primary" onclick="checkCrossword()">✓ ${tr('Check crossword','صححي الكلمات')}</button><div id="crosswordFeedback" class="crossword-feedback-v8"></div></section></div>`}
function checkCrossword(){const ans=['CIA','WORM','DNS','AES','PORT','VPN'];let ok=0;state.game.crossword={};ans.forEach((a,i)=>{const v=(document.getElementById('cw'+i)?.value||'').trim().toUpperCase();state.game.crossword[i]=v;if(v===a)ok++});save();const e=document.getElementById('crosswordFeedback');if(e)e.innerHTML=`<b>${ok}/${ans.length}</b> ${ok===ans.length?tr('Perfect. Vocabulary locked in.','ممتاز. المفردات ثبتت.'):tr('Review the terms you missed.','راجعي المصطلحات اللي أخطأتي بيها.')}`;if(ok===ans.length)xp(40)}
function weaknessData(){return lectures.map(l=>{const exam=state.lectureExam?.[l.id],patterns=Object.entries(state.patternScores||{}).filter(([k])=>k.startsWith(l.id+':')).map(([,v])=>v);const mem=state.game.memoryStats?.[l.id];let score=exam?.score||0;if(patterns.length)score=Math.round((score+patterns.reduce((a,b)=>a+b,0)/patterns.length)/2);if(mem?.bestAccuracy)score=score?Math.round((score+mem.bestAccuracy)/2):mem.bestAccuracy;if(!score)score=state.done.includes(l.id)?85:0;return{id:l.id,name:tr(l.title,l.ar),score}})}
function renderInsights(){const data=weaknessData(),top=[...data].sort((a,b)=>a.score-b.score)[0];document.getElementById('view').innerHTML=`<div class="container tool-page"><div class="page-tools-v8"><button class="back" onclick="goBack()">← ${tr('Back','رجوع')}</button></div><section class="tool-hero"><div><div class="eyebrow">📡 ${tr('STUDENT INTEL','ذكاء الطالب')}</div><h1>${tr('Your study radar','رادار دراستج')}</h1><p>${tr('Practice history guides review; it does not predict the exam.','سجل التدريب يوجه المراجعة؛ ما يتنبأ بالامتحان.')}</p></div></section><section class="radar-grid-v8">${data.map(d=>`<article class="radar-card-v8"><div class="radar-top"><b>${d.name}</b><strong>${d.score}%</strong></div><div class="radar-bar-v8"><i style="width:${d.score}%"></i></div><small>${d.score<60?tr('Priority review','مراجعة أولوية'):d.score<80?tr('Keep practicing','كملي تدريب'):tr('Strong','قوي')}</small></article>`).join('')}</section><section class="smart-recommend-v8 card"><div class="eyebrow">💡 ${tr('TODAY’S RECOMMENDATION','توصية اليوم')}</div><h2>${top?.score<80?tr(`Review ${top.name} today.`,`راجعي ${top.name} اليوم.`):tr('Keep your recall sharp.','حافظي على الاسترجاع النشط.')}</h2><p class="muted">${tr('Use one concept + one Doctor-style question + one case as a focused review block.','استخدمي مفهوم واحد + سؤال بنمط الدكتور + حالة تحقيق كجلسة مراجعة مركزة.')}</p><button class="btn primary" onclick="${top?.score<80?`openLecture(${top.id})`:'openDaily()'}">${tr('Start now','ابدئي هسه')} →</button></section><section class="card" style="margin-top:16px"><div class="eyebrow">📊 ${tr('STUDY ANALYTICS','تحليلات الدراسة')}</div><div class="analytics-kpis-v8"><div><b>${state.doctorPractice.answered}</b><small>${tr('Doctor questions','أسئلة الدكتور')}</small></div><div><b>${state.done.length}/6</b><small>${tr('Lectures mastered','محاضرات متقنة')}</small></div><div><b>${state.xp}</b><small>XP</small></div><div><b>${state.game.lastSprint?.pct||0}%</b><small>${tr('Best sprint','أفضل سباق')}</small></div></div></section></div>`}
function dailyQuestion(){const pool=[{q:tr('Which CIA property is affected when an unauthorised person reads protected data?','أي خاصية من CIA تتأثر عندما يقرأ شخص غير مخول بيانات محمية؟'),opts:['Confidentiality','Integrity','Availability'],a:0,why:tr('Confidentiality concerns preventing unauthorised disclosure.','Confidentiality تتعلق بمنع كشف المعلومات لغير المخولين.')},{q:tr('Which malware copies itself from one computer to another?','أي Malware ينسخ نفسه من جهاز إلى آخر؟'),opts:['Worm','Firewall','Dropper'],a:0,why:tr('The lecture defines the worm by self-propagation.','المحاضرة تميز الـWorm بالانتشار الذاتي.')},{q:tr('Which service translates a domain name to an IP address?','أي خدمة تحول اسم النطاق إلى IP؟'),opts:['DNS','VPN','Firewall'],a:0,why:tr('DNS translates domain names to IP addresses.','DNS يحول أسماء النطاقات إلى عناوين IP.')},{q:tr('Which field identifies the service on the destination host?','أي حقل يحدد الخدمة على الجهاز الهدف؟'),opts:['Destination port','Source IP only','MAC key'],a:0,why:tr('Destination ports identify the service on the server side.','Destination Port يحدد الخدمة على جهة الخادم.')}];return pool[new Date().getDate()%pool.length]}
function renderDailyChallenge(){const q=dailyQuestion();window._dailyQ=q;document.getElementById('view').innerHTML=`<div class="container tool-page"><div class="page-tools-v8"><button class="back" onclick="goBack()">← ${tr('Back','رجوع')}</button></div><section class="daily-challenge-v8"><div class="eyebrow">🔥 ${tr('DAILY CYBER CHALLENGE','تحدي السايبر اليومي')}</div><h1>${tr('One focused question for today.','سؤال مركز لليوم.')}</h1><p>${q.q}</p><div class="option-grid">${q.opts.map((o,i)=>`<button class="daily-option-v8" onclick="answerDaily(${i})">${String.fromCharCode(65+i)} <b>${o}</b></button>`).join('')}</div><div id="dailyFeedback" class="case-feedback-v8"></div></section></div>`}
function answerDaily(n){const q=window._dailyQ,e=document.getElementById('dailyFeedback');if(!q||!e)return;if(n===q.a){e.innerHTML=`<b>✓ ${tr('Correct','صحيح')}</b><p>${q.why}</p>`;xp(25)}else e.innerHTML=`<b>↻ ${tr('Not yet','مو بعد')}</b><p>${q.why}</p>`}
function startSprint(){
if(sprintTimer){clearInterval(sprintTimer);sprintTimer=null}
const pool=[...examQuestionSet(1),...examQuestionSet(2)].filter(q=>q.options);
const unique=[];const seen=new Set();for(const q of pool){const key=(q.en||q.ar)+q.type;if(!seen.has(key)){seen.add(key);unique.push(q)}}
const qs=unique.sort(()=>Math.random()-.5).slice(0,15);
state.game.sprint={qs,index:0,score:0,started:Date.now(),timeLeft:120,answers:[]};save();renderSprint()
}
function renderSprint(){
const s=state.game.sprint;if(!s){renderGames();return}
if(sprintTimer)clearInterval(sprintTimer);
const q=s.qs[s.index];
const pct=Math.round((s.index/s.qs.length)*100);
document.getElementById('view').innerHTML=`<div class="container tool-page"><section class="sprint-shell-v6"><div class="sprint-top-v6"><div><div class="eyebrow">🏁 CYBER SPRINT • 15 ROUNDS</div><h1>${tr('Beat the clock. Keep the concepts.','سابقي الوقت. وثبتي المفاهيم.')}</h1><p>${tr('A longer active-recall run using the course question patterns.','سباق أطول للاسترجاع النشط مبني على أنماط أسئلة المادة.')}</p></div><div class="sprint-stats-v6"><div><b id="sprintTimer">${s.timeLeft}s</b><small>${tr('TIME','الوقت')}</small></div><div><b>${s.score}</b><small>${tr('SCORE','النتيجة')}</small></div><div><b>${s.index+1}/15</b><small>${tr('ROUND','الجولة')}</small></div></div></div><div class="sprint-track-v6"><i style="width:${pct}%"></i></div>
<div class="sprint-arena-v6"><div class="round-badge">ROUND ${String(s.index+1).padStart(2,'0')} • ${q.type}</div><h2>${state.lang==='ar'?q.ar:q.en}</h2><div class="option-grid">${q.options.map((o,n)=>`<button class="sprint-option-v6" onclick="sprintAnswer(${n})"><span>${String.fromCharCode(65+n)}</span>${state.lang==='ar'?q.aopts[n]:o}</button>`).join('')}</div><div class="sprint-tip-v6">⚡ ${tr('Fast recall matters — but accuracy wins.','السرعة مهمة — بس الدقة هي اللي تفوز.')}</div></div></section></div>`;
let endAt=Date.now()+s.timeLeft*1000;
sprintTimer=setInterval(()=>{if(!state.game.sprint){clearInterval(sprintTimer);return}const left=Math.max(0,Math.ceil((endAt-Date.now())/1000));state.game.sprint.timeLeft=left;const el=document.getElementById('sprintTimer');if(el)el.textContent=left+'s';if(left<=0){clearInterval(sprintTimer);sprintTimer=null;finishSprint(true)}},250);
}
function sprintAnswer(n){const s=state.game.sprint;if(!s)return;const q=s.qs[s.index];s.answers.push({index:s.index,correct:n===q.answer});if(n===q.answer){s.score++;xp(5)}s.index++;if(s.index>=s.qs.length){finishSprint(false);return}save();renderSprint()}
function finishSprint(timeout=false){if(sprintTimer){clearInterval(sprintTimer);sprintTimer=null}const s=state.game.sprint;if(!s)return;const score=s.score,total=s.qs.length;const pct=Math.round(score/total*100);xp(score*5);state.game.lastSprint={score,total,pct,timeout};state.game.sprint=null;save();renderSprintResult()}
function renderSprintResult(){const r=state.game.lastSprint;document.getElementById('view').innerHTML=`<div class="container tool-page"><section class="sprint-result-v6 card"><div class="eyebrow">🏁 CYBER SPRINT COMPLETE</div><div class="sprint-score-v6">${r.pct}%</div><h1>${r.timeout?tr('Time is up.','خلص الوقت.'):tr('Run complete.','خلص السباق.')}</h1><p>${tr(`You got ${r.score} out of ${r.total}.`,`جبتي ${r.score} من ${r.total}.`)}</p><div class="result-actions-v6"><button class="btn primary" onclick="startSprint()">↻ ${tr('Run again','إعادة السباق')}</button><button class="btn" onclick="games()">${tr('Back to arcade','رجوع للألعاب')}</button></div></section></div>`}

function finalQuestions(){return [
{lecture:'L1',type:'Definition',en:'Define vulnerability and distinguish it from an attack.',ar:'عرّفي Vulnerability وميّزيها عن Attack.',written:true},
{lecture:'L1',type:'Scenario',en:'Two-factor authentication improves protection but may reduce timely access. Which CIA property is affected?',ar:'المصادقة الثنائية تحسن الحماية لكنها قد تقلل الوصول بوقته. أي عنصر من CIA يتأثر؟',options:['Availability','Confidentiality','Integrity'],aopts:['التوافر','السرية','السلامة'],answer:0},
{lecture:'L2',type:'Practical',en:'Encrypt CAT using Caesar shift 3.',ar:'شفّري CAT باستخدام Caesar بإزاحة 3.',options:['FDW','DBQ','FDU'],aopts:['FDW','DBQ','FDU'],answer:0},
{lecture:'L2',type:'Compare',en:'State one key difference between symmetric and asymmetric cryptography.',ar:'اذكري فرقاً أساسياً بين Symmetric وAsymmetric.',written:true},
{lecture:'L3',type:'Classification',en:'Explain the key behavioural distinction between a worm and a virus.',ar:'اشرحي الفرق السلوكي الأساسي بين Worm وVirus.',written:true},
{lecture:'L4',type:'Scenario',en:'Why can signature-based detection miss a modified malware sample?',ar:'ليش ممكن Signature Detection يفشل ويا Malware متغيّر؟',written:true},
{lecture:'L5',type:'Network',en:'What do source/destination IP addresses and ports help identify in a packet?',ar:'شنو تساعدنا Source/Destination IPs والـPorts نحدد داخل الحزمة؟',written:true},
{lecture:'L6',type:'Firewall',en:'A policy blocks destination port 23. A packet arrives for port 23. What action should the firewall take?',ar:'السياسة تحظر Destination Port 23. وصلت حزمة إلى 23. شنو يسوي الـFirewall؟',options:['BLOCK','ALLOW','IGNORE THE RULE'],aopts:['BLOCK','ALLOW','يتجاهل القاعدة'],answer:0},
{lecture:'L6',type:'VPN',en:'Explain the basic idea of VPN tunnelling.',ar:'اشرحي الفكرة الأساسية لـVPN tunnelling.',written:true},
{lecture:'ALL',type:'Synthesis',en:'A defender identifies a weakness, an adversary exploits it, malware is delivered, and network traffic is filtered. Name the lecture concepts involved in this chain.',ar:'مدافع يحدد نقطة ضعف، خصم يستغلها، Malware يصل للنظام، وبعدها يتم فلترة الترافيك. سمي المفاهيم من المحاضرات المرتبطة بهذا التسلسل.',written:true}
]}
function submitFinalExam(level=3){const qs=examQuestionSet(level);let correct=0;qs.forEach((q,i)=>{if(q.options){const el=document.querySelector(`input[name="fq${i}"]:checked`);if(el&&Number(el.value)===q.answer)correct++}else{const el=document.querySelector(`.final-text[data-fq="${i}"]`);if((el?.value||'').trim().length>=35)correct++}});const score=Math.round(correct/qs.length*100);const pass=levelMeta(level).pass; state.finalExam={score,at:Date.now(),level}; if(score>=pass){xp(level===3?500:150); if(level<3)state.examLevel=level+1;}save();renderExam();setDir();window.scrollTo({top:0,behavior:'smooth'})}
function resetFinalExam(){state.finalExam=null;save();renderExam();setDir()}
function resetExamLevel(){state.finalExam=null;save();renderExam();setDir()}
function studyHint(type,src){const m={Definition:tr("Build the answer from the exact lecture definition, then add one short example.","ابني الجواب من تعريف المحاضرة نفسه، وبعده أضيفي مثالاً قصيراً."),Compare:tr("Use a two-column comparison: what is it, how does it work, and what is the key difference?","قارني بعمودين: شنو هو، شلون يعمل، وشنو الفرق الأساسي؟"),List:tr("Memorise the ordered items, then explain each item in one phrase.","احفظي العناصر بالترتيب، وبعدها فسري كل عنصر بعبارة."),Classification:tr("Start from the classification dimensions used in the lecture: access, behaviour, motivation/capability.","ابدئي بأبعاد التصنيف الموجودة بالمحاضرة: الوصول والسلوك والدافع/القدرة."),Analysis:tr("Give a claim, a reason, and connect it to the lecture example.","اكتبي فكرة، سبب، واربطِيها بمثال المحاضرة."),Practical:tr("Write the steps first, then apply the key carefully. Check your output before submitting.","اكتبي الخطوات أولاً، ثم طبقي المفتاح بدقة وراجعي الناتج قبل التسليم.")};return m[type]||tr("Review the lecture section connected to this question.","راجعي قسم المحاضرة المرتبط بهذا السؤال.")}
function toggleHint(i){const e=document.getElementById("hint"+i);e.style.display=e.style.display==="none"?"block":"none"}

render();

/* =========================================================
   OPERATION ZERO — product-level Home experience.
   This override deliberately leaves lecture content untouched.
   ========================================================= */
function renderHome(){
 const pct=Math.round(state.done.length/6*100);
 const next=lectures.find(l=>!state.done.includes(l.id))||lectures[5];
 const weak=weaknessData().sort((a,b)=>a.score-b.score).slice(0,3);
 const sprint=state.game.lastSprint?.pct||0;
 const doctor=state.doctorPractice?.answered||0;
 const mastered=state.done.length;
 const streak=state.insights?.streak||0;
 document.getElementById('view').innerHTML=`<div class="op-home">
 <section class="op-hero">
  <div>
   <div class="op-kicker"><i class="op-live"></i> CYS101 // CYBER OPERATIONS CENTER</div>
   <h1 class="op-title">${tr('Your mission.','مهمتج.') }<span>${tr('Your mastery.','إتقانج.')}</span></h1>
   <p class="op-sub">${tr('A first-year cybersecurity course rebuilt as an interactive mission system — without changing what the academic material teaches.','مادة الأمن السيبراني للمرحلة الأولى، محوّلة إلى تجربة مهام تفاعلية — بدون تغيير المحتوى الأكاديمي للمادة.')}</p>
   <div class="op-actions"><button class="btn primary" onclick="openLecture(${next.id})">${next.icon} ${tr('Resume mission','كملي المهمة')} →</button><button class="btn" onclick="journey()">◈ ${tr('Open command map','افتحي خريطة العمليات')}</button></div>
   <div class="op-trust"><span>✓ ${tr('Lecture source first','المحاضرة هي المصدر')}</span><span>✓ ${tr('Doctor patterns','نمط أسئلة الدكتور')}</span><span>✓ ${tr('Mastery gates progress','الإتقان يفتح التقدم')}</span></div>
  </div>
  <div class="op-command">
   <div class="op-ring r1"></div><div class="op-ring r2"></div><div class="op-ring r3"></div>
   <div class="op-core"><div class="op-core-inner"><span>OPERATION</span><b>CYS<br>101</b><small>${tr('SYSTEM ONLINE','النظام جاهز')}</small></div></div>
   <div class="op-node n1">🔐<small>${tr('CONCEPTS','مفاهيم')}</small></div><div class="op-node n2">🧪<small>${tr('LABS','مختبرات')}</small></div><div class="op-node n3">⚔️<small>${tr('MISSIONS','مهام')}</small></div><div class="op-node n4">👑<small>${tr('MASTERY','إتقان')}</small></div>
  </div>
 </section>
 <section class="op-stats"><div class="op-stat"><b>${pct}%</b><small>${tr('Course progress','تقدم المادة')}</small></div><div class="op-stat"><b>${state.xp}</b><small>XP</small></div><div class="op-stat"><b>${mastered}/6</b><small>${tr('Mastered levels','مستويات متقنة')}</small></div><div class="op-stat"><b>${doctor}</b><small>${tr('Doctor questions','أسئلة الدكتور')}</small></div></section>
 <section class="op-section"><div class="op-section-head"><div><div class="op-eyebrow">NEXT OBJECTIVE</div><h2>${tr('One clear move.','خطوة واضحة وحدة.')}</h2></div></div><div class="op-next"><div class="op-next-icon">${next.icon}</div><div><div class="op-eyebrow">LEVEL 0${next.id} // ${tr('CURRENT','الحالي')}</div><h3>${tr(next.title,next.ar)}</h3><small>${tr(next.sub,next.arsub)}</small></div><button class="btn primary" onclick="openLecture(${next.id})">${tr('Enter','دخول')} →</button></div></section>
 <section class="op-section"><div class="op-section-head"><div><div class="op-eyebrow">THE ROUTE</div><h2>${tr('Six levels. One system.','ستة مستويات. نظام واحد.')}</h2></div><button class="btn" onclick="journey()">${tr('Full map','الخريطة كاملة')} →</button></div><div class="op-route">${lectures.map(l=>{const d=state.done.includes(l.id),c=l.id===next.id;return `<button class="op-level ${d?'done':''} ${c?'current':''}" onclick="openLecture(${l.id})"><span class="op-level-num">0${l.id}</span><span class="op-level-icon">${l.icon}</span><b>${tr(l.title,l.ar)}</b><small>${tr(l.sub,l.arsub)}</small><em class="op-status">${d?'✓ MASTERED':c?'● ACTIVE':'○ READY'}</em></button>`}).join('')}</div></section>
 <section class="op-section"><div class="op-section-head"><div><div class="op-eyebrow">TRAINING DECK</div><h2>${tr('Tools that make the course stick.','أدوات تخلي المادة تثبت.')}</h2></div></div><div class="op-deck">
  <button class="op-tool" style="--tool:var(--op-cyan)" onclick="doctorLab()"><span class="op-tool-icon">📚</span><em>01</em><b>${tr('Doctor Question Lab','مختبر أسئلة الدكتور')}</b><small>${tr('Train on definition, comparison and practical patterns from the supplied question sheets.','تدربي على التعريف والمقارنة والتطبيق من أنماط ملفات الأسئلة المرفقة.')}</small></button>
  <button class="op-tool" style="--tool:var(--op-violet)" onclick="exam()"><span class="op-tool-icon">👑</span><em>02</em><b>${tr('Exam Arena','ساحة الامتحان')}</b><small>${tr('Climb from foundation to full simulation.','اصعدي من التأسيس إلى المحاكاة الشاملة.')}</small></button>
  <button class="op-tool" style="--tool:var(--op-mint)" onclick="games()"><span class="op-tool-icon">🎮</span><em>03</em><b>${tr('Cyber Arcade','ألعاب سايبر')}</b><small>${tr('Memory, sprint, cases and recall games tied to the course.','ذاكرة وسباق وملفات تحقيق وألعاب استرجاع مرتبطة بالمادة.')}</small></button>
  <button class="op-tool" style="--tool:var(--op-amber)" onclick="studyGuide()"><span class="op-tool-icon">🧭</span><em>04</em><b>${tr('Study Command','قيادة الدراسة')}</b><small>${tr('Turn weak areas into a focused review session.','حوّلي نقاط الضعف إلى جلسة مراجعة مركزة.')}</small></button>
 </div></section>
 <section class="op-section"><div class="op-section-head"><div><div class="op-eyebrow">STUDENT INTELLIGENCE</div><h2>${tr('The platform watches your learning, not your clicks.','المنصة تراقب تعلمج، مو مجرد ضغطاتج.')}</h2></div><button class="btn" onclick="insights()">${tr('Open radar','افتحي الرادار')} →</button></div><div class="op-intel"><div class="op-radar"><div class="op-eyebrow">🧠 WEAKNESS RADAR</div><div class="op-bars">${weak.map(d=>`<div class="op-bar-row"><span>${d.name}</span><div class="op-bar"><i style="width:${d.score}%"></i></div><b>${d.score}%</b></div>`).join('')}</div><p class="op-muted" style="margin-top:18px">${weak[0]&&weak[0].score<80?tr(`Priority review: ${weak[0].name}.`,`أولوية المراجعة: ${weak[0].name}.`):tr('Your current practice is balanced. Keep active recall going.','أداء التدريب متوازن حالياً. استمري بالاسترجاع النشط.')}</p></div><div class="op-daily"><div class="op-eyebrow">🔥 DAILY CYBER CHALLENGE</div><h3>${tr('One mission. Today.','مهمة وحدة. اليوم.')}</h3><p class="op-muted">${tr('Keep the streak alive with a focused CYS101 challenge.','حافظي على الاستمرارية بتحدي مركز من CYS101.')}</p><button class="btn primary" onclick="openDaily()">${tr('Launch challenge','ابدئي التحدي')} →</button></div></div></section>
 <div class="op-quote"><b>${tr('Same curriculum. A completely different experience.','نفس المنهج. تجربة مختلفة تماماً.')}</b><p>${tr('We do not rewrite the academic source. We redesign how the student reaches, practices and proves the knowledge.','ما نعيد كتابة المصدر الأكاديمي. نعيد تصميم طريقة وصول الطالب للمعلومة وتطبيقها وإثبات إتقانها.')}</p></div>
 </div>`;
}

(function(){
  const landing=document.getElementById('landingScreen');
  const start=document.getElementById('ozStart');
  const explore=document.getElementById('ozExplore');
  const lang=document.getElementById('ozLang');
  const title=document.getElementById('ozTitle');
  const sub=document.getElementById('ozSub');
  const startText=document.getElementById('ozStartText');
  let ar=true;

  function enter(){
    if(!landing)return;
    landing.classList.add('oz-leaving');
    setTimeout(()=>{
      landing.classList.add('oz-hide');
      window.scrollTo({top:0,behavior:'instant'});
      const app=document.querySelector('main') || document.querySelector('#app') || document.querySelector('#root') || document.querySelector('.app');
      if(app) app.scrollIntoView({behavior:'smooth',block:'start'});
    },260);
  }
  if(start)start.addEventListener('click',enter);
  if(explore)explore.addEventListener('click',enter);
  if(lang)lang.addEventListener('click',()=>{
    ar=!ar;
    title.innerHTML=ar?'Your first mission<br><em>into cybersecurity.</em>':'مهمتج الأولى<br><em>بعالم الأمن السيبراني.</em>';
    sub.textContent=ar?'نفس المادة الأكاديمية، لكن بطريقة أذكى وأكثر تفاعلاً.':'The same academic material, presented in a smarter, more interactive way.';
    startText.textContent=ar?'ابدأ الرحلة':'START JOURNEY';
  });
})();

/* CYS101 boot sequence: splash -> existing home */
(function(){
  const splash=document.getElementById("cysSplash");
  const bar=document.getElementById("cysProgressBar");
  const pct=document.getElementById("cysSplashPercent");
  const status=document.getElementById("cysSplashStatus");
  const l1=document.getElementById("sLine1"), l2=document.getElementById("sLine2"), l3=document.getElementById("sLine3");
  if(!splash)return;

  const reduced=window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const messages=[
    [18,"INITIALIZING SECURITY ENVIRONMENT..."],
    [37,"LOADING LEARNING MODULES..."],
    [58,"VERIFYING COURSE DATA..."],
    [76,"INITIALIZING CYBER JOURNEY..."],
    [91,"STARTING CYS101..."],
    [100,"SYSTEM READY"]
  ];
  const duration=reduced?900:2600;
  const started=performance.now();

  function tick(now){
    const p=Math.min(100,Math.round(((now-started)/duration)*100));
    if(bar)bar.style.width=p+"%";
    if(pct)pct.textContent=String(p).padStart(2,"0")+"%";
    let msg=messages[0];
    for(const m of messages){if(p>=m[0])msg=m;}
    if(status)status.textContent=msg[1];
    if(l1&&p>=25)l1.style.opacity="1";
    if(l2&&p>=48)l2.style.opacity="1";
    if(l3&&p>=70)l3.style.opacity="1";

    if(p<100){
      requestAnimationFrame(tick);
    }else{
      setTimeout(()=>splash.classList.add("is-done"), reduced?50:320);
    }
  }
  requestAnimationFrame(tick);
})();

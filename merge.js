/* r105: واجهة مركز الدمج كانت 15.5KB HTML ساكنة في index.html تُحلَّل
   وتُبنى DOM في كل فتح رغم أن merge.js نفسه كسول. صارت تُحقن هنا عند
   أول تحميل للمركز فقط — نفس العناصر والمعرفات حرفيًا، فلا يتغير أي
   حفظ أو سلوك، وأول شاشة أخف. */
(function(){try{if(!document.getElementById('mergeRoot')){var d=document.createElement('div');d.innerHTML="<div id=\"mergeRoot\" role=\"dialog\" aria-label=\"مركز الدمج\">\n <div class=\"mergeCard\">\n  <button class=\"mergeClose\" id=\"mergeClose\">✕ إغلاق</button>\n  <h2>🔀 استوديو الأنيميشن الموحد</h2>\n  <p>ده التطبيق الواحد بعد دمج <b>«حرّك»</b> و<b>«استوديو الرسوم»</b>: مكتبة الشخصيات والخلفيات والعناصر والقوالب والمشاهد والقصة والصوت، مع كي-فريم لكل خاصية وتسجيل مفاتيح تلقائي وخط زمني وتصدير MP4 حقيقي، وطبقات وفرش ورسم، وشخصيات مفصلية وتعابير وشفاه، وكاميرا وإضاءة وجسيمات، وكابشن وتعليق صوتي، وحفظ واستيراد وتصدير، وقوالب عمودية 9:16، ومعاينة فورية وأوفلاين.</p>\n  <p id=\"mgFinalNote\" style=\"background:#0b2e1f;border:1px solid #16a34a;border-radius:12px;padding:10px 12px\"><b>🏁 الخطوة الأخيرة هنا واحدة:</b> للقصة العمودية دوس «📤 صدّر فيديو عمودي 9:16» وخلاص. مركز الدمج نفسه أداة إضافية اختيارية — فيديو المشروع العادي خطوته الأخيرة هي «📤 تصدير» في المحرر، ومش لازم تعدي على الدمج ولا محرر المسارات.</p>\n  <div>\n   <span class=\"mergeBadge\">🎭 36 شخصية</span><span class=\"mergeBadge\">🖼️ 41 خلفية</span><span class=\"mergeBadge\">🧸 عناصر</span><span class=\"mergeBadge\">🎞️ 43 قالبًا</span><span class=\"mergeBadge\">◆ كي-فريم تلقائي</span><span class=\"mergeBadge\">📤 MP4 حقيقي</span><span class=\"mergeBadge\">🎵 موسيقى شعبية مولّدة</span><span class=\"mergeBadge\">💬 كابشن VAD</span><span class=\"mergeBadge\">📦 تصدير جماعي</span><span class=\"mergeBadge\">💾 حفظ شكل</span>\n  </div>\n\n  <h3>١) ترحيل مشاريع «حرّك» وحفظه</h3>\n  <p>بيقرأ حفظ «حرّك» من نفس المتصفح (مشاريع ولوكات وصور وأصوات) ويرحّله هنا من غير ما يمسح الأصل.</p>\n  <div class=\"mergeRow\">\n   <button class=\"mergeBtn2\" id=\"mgScan\">🔍 افحص حفظ حرّك</button>\n   <button class=\"mergeBtn2\" id=\"mgImport\">📥 رحّل مشاريع حرّك</button>\n   <button class=\"mergeBtn2\" id=\"mgBackup\">💾 نسخة احتياطية من حفظ التطبيقين</button>\n  </div>\n  <div class=\"mergeOut\" id=\"mgScanOut\">لسه ما فحصناش.</div>\n\n  <h3>٢) سكربت ← مشاهد موقوتة + كابشن</h3>\n  <textarea id=\"mgScript\" rows=\"5\">في حارة مصرية قديمة، كان يا ما كان ولد اسمه سليم بيحب الرسم.\nفي يوم لقى صندوق خشب صغير تحت السلم.\nفتح الصندوق ولقى جواه مفتاح دهبي بيلمع.\nجري على جدته وحكى لها، فابتسمت وقالت: ده مفتاح باب الحكايات.\nومن يومها، كل ليلة سليم يفتح الباب ويسمع حكاية جديدة.</textarea>\n  <div class=\"mergeRow\">\n   <button class=\"mergeBtn2\" id=\"mgScenes\">🎬 حوّل لمشاهد موقوتة</button>\n   <button class=\"mergeBtn2\" id=\"mgSrt\">💬 نزّل كابشن SRT</button>\n   <button class=\"mergeBtn2\" id=\"mgVtt85\">💬 نزّل كابشن WebVTT</button>\n   <button class=\"mergeBtn2\" id=\"mgAss86\">🎤 نزّل كابشن ASS كاريوكي</button>\n   <button class=\"mergeBtn2\" id=\"mgCapImport87\" aria-label=\"استيراد ملف كابشن SRT أو WebVTT أو ASS وتوزيعه على المشاهد\">📥 استورد كابشن SRT/VTT/ASS</button>\n   <button class=\"mergeBtn2\" id=\"mgCapUndo87\" disabled aria-label=\"التراجع عن استيراد الكابشن وإرجاع كابشن المشاهد القديم\">↩️ رجّع قبل الاستيراد</button>\n   <input type=\"file\" id=\"mgCapFile87\" accept=\".srt,.vtt,.ass,text/plain\" hidden aria-label=\"اختيار ملف الكابشن\">\n   <button class=\"mergeBtn2\" data-capshift88=\"-0.5\" aria-label=\"تقديم كل الكابشن نصف ثانية لمزامنته مع الصوت\">⏪ كابشن −0.5ث</button>\n   <button class=\"mergeBtn2\" data-capshift88=\"-0.1\" aria-label=\"تقديم كل الكابشن عُشر ثانية\">⏪ −0.1ث</button>\n   <button class=\"mergeBtn2\" data-capshift88=\"0.1\" aria-label=\"تأخير كل الكابشن عُشر ثانية لمزامنته مع الصوت\">+0.1ث ⏩</button>\n   <button class=\"mergeBtn2\" data-capshift88=\"0.5\" aria-label=\"تأخير كل الكابشن نصف ثانية\">+0.5ث ⏩</button>\n   <button class=\"mergeBtn2\" id=\"mgCapShiftUndo88\" disabled aria-label=\"التراجع عن إزاحة توقيت الكابشن\">↩️ رجّع توقيت الكابشن</button>\n   <button class=\"mergeBtn2\" data-caprate89=\"-0.01\" aria-label=\"ضغط توقيت كل الكابشن واحد بالمئة لتصحيح انحراف يتراكم مع الوقت\">🎚️ كابشن −1%</button>\n   <button class=\"mergeBtn2\" data-caprate89=\"0.01\" aria-label=\"تمديد توقيت كل الكابشن واحد بالمئة لتصحيح انحراف يتراكم مع الوقت\">🎚️ كابشن +1%</button>\n   <button class=\"mergeBtn2\" id=\"mgCapFit89\" aria-label=\"مطابقة معدل توقيت الكابشن على مدة التعليق الصوتي\">🎯 طابِق الكابشن على مدة الصوت</button>\n   <button class=\"mergeBtn2\" id=\"mgCapRateUndo89\" disabled aria-label=\"التراجع عن تعديل معدل توقيت الكابشن\">↩️ رجّع معدل الكابشن</button>\n   <button class=\"mergeBtn2\" id=\"mgCapAudit90\" aria-label=\"فحص سرعة قراءة الكابشن حرفا في الثانية وتسمية أسرع مقطع\">📖 افحص قراءة الكابشن</button>\n   <button class=\"mergeBtn2\" id=\"mgCapReadFix90\" aria-label=\"تمديد مدة المشاهد التي كابشنها أسرع من حد القراءة المريحة\">📖 أصلح سرعة القراءة</button>\n   <button class=\"mergeBtn2\" id=\"mgCapReadUndo90\" disabled aria-label=\"التراجع عن تمديد مدد المشاهد لإصلاح قراءة الكابشن\">↩️ رجّع مدد القراءة</button>\n   <button class=\"mergeBtn2\" id=\"mgStoryTpl\">📱 قالب قصة عمودية 9:16</button>\n  </div>\n  <div class=\"mergeOut\" id=\"mgScenesOut\">اكتب سكربت واضغط التحويل.</div>\n  <h3>٢ب) خط إنتاج قصة عمودية 9:16 — معاينة وتصدير فيديو</h3>\n  <p>من نفس السكربت: مشاهد موقوتة بخلفيات مرسومة وبطل تختاره من ٨ شخصيات مرسومة يتكلم بفم يتشكل حسب حروف الكلام وكابشن داخل مناطق أمان تيك توك وموسيقى مولّدة، ثم تصدير فيديو عمودي جاهز للنشر.</p>\n  <div class=\"mergeRow\" id=\"mgHeroes\" role=\"group\" aria-label=\"بطل القصة العمودية\"></div>\n  <canvas id=\"mgVert\" width=\"540\" height=\"960\" role=\"img\" aria-label=\"معاينة قصة عمودية تسعة على ستة عشر\"></canvas>\n  <div class=\"mergeRow\">\n   <button class=\"mergeBtn2\" id=\"mgVertPlay\">▶️ شغّل المعاينة العمودية</button>\n   <button class=\"mergeBtn2\" id=\"mgVertNarrate\">🔊 معاينة بتعليق صوتي</button>\n   <button class=\"mergeBtn2\" id=\"mgVertExport\">📤 صدّر فيديو عمودي 9:16</button>\n   <select id=\"mgExportQ\" aria-label=\"جودة تصدير الفيديو العمودي\" style=\"min-height:48px;background:#0b0f24;color:#fff;border:1px solid #333c73;border-radius:12px;padding:10px;font-size:15px\"></select>\n   <button class=\"mergeBtn2 hidden\" id=\"mgVertStop\" type=\"button\" aria-label=\"إيقاف المعاينة أو التصدير العمودي\" style=\"min-height:48px;background:#3b1226;color:#fecdd3;border-color:#7f1d3d\">⏹️ إيقاف</button>\n  </div>\n  <div class=\"mergeRow\">\n   <button class=\"mergeBtn2\" id=\"mgVoiceRec\">🎙️ سجّل تعليقك بصوتك</button>\n   <button class=\"mergeBtn2\" id=\"mgVoicePause\" disabled aria-label=\"إيقاف مؤقت أو استئناف تسجيل التعليق\">⏸️ إيقاف مؤقت</button>\n   <button class=\"mergeBtn2\" id=\"mgVoiceUp\">📁 ارفع ملف تعليق</button>\n   <button class=\"mergeBtn2\" id=\"mgVoiceClear\">🗑️ امسح التعليق</button>\n  </div>\n  <div class=\"mergeRow\" role=\"group\" aria-label=\"قص بداية ونهاية التعليق الصوتي\">\n   <label style=\"display:flex;align-items:center;gap:6px;min-height:48px\">✂️ اقص من الأول\n    <input id=\"mgTrimStart77\" type=\"number\" min=\"0\" step=\"0.1\" value=\"0\" inputmode=\"decimal\" aria-label=\"ثواني القص من بداية التعليق\" style=\"width:72px;min-height:48px;background:#0b0f24;color:#fff;border:1px solid #333c73;border-radius:12px;padding:10px;font-size:16px\"> ث</label>\n   <label style=\"display:flex;align-items:center;gap:6px;min-height:48px\">ومن الآخر\n    <input id=\"mgTrimEnd77\" type=\"number\" min=\"0\" step=\"0.1\" value=\"0\" inputmode=\"decimal\" aria-label=\"ثواني القص من نهاية التعليق\" style=\"width:72px;min-height:48px;background:#0b0f24;color:#fff;border:1px solid #333c73;border-radius:12px;padding:10px;font-size:16px\"> ث</label>\n   <button class=\"mergeBtn2\" id=\"mgVoiceTrim77\">✂️ قصّ التعليق</button>\n   <button class=\"mergeBtn2\" id=\"mgVoiceTrimUndo77\" disabled>↩️ رجّع قبل القص</button>\n  </div>\n  <div class=\"mergeRow\" role=\"group\" aria-label=\"سرعة التعليق الصوتي بدون تغيير نبرة الصوت\">\n   <label style=\"display:flex;align-items:center;gap:6px;min-height:48px\">⏩ سرعة التعليق\n    <select id=\"mgVoiceSpeed78\" aria-label=\"سرعة التعليق الصوتي\" style=\"min-height:48px;background:#0b0f24;color:#fff;border:1px solid #333c73;border-radius:12px;padding:10px;font-size:16px\">\n     <option value=\"0.75\">أبطأ ×0.75</option>\n     <option value=\"0.85\">أبطأ شوية ×0.85</option>\n     <option value=\"0.9\">×0.9</option>\n     <option value=\"1.1\">×1.1</option>\n     <option value=\"1.15\" selected>أسرع شوية ×1.15</option>\n     <option value=\"1.25\">أسرع ×1.25</option>\n     <option value=\"1.5\">أسرع بكتير ×1.5</option>\n    </select></label>\n   <button class=\"mergeBtn2\" id=\"mgVoiceSpeedApply78\">⏩ طبّق السرعة</button>\n   <button class=\"mergeBtn2\" id=\"mgVoiceSpeedUndo78\" disabled>↩️ رجّع قبل السرعة</button>\n  </div>\n  <div class=\"mergeRow\" role=\"group\" aria-label=\"تغيير طبقة صوت التعليق لعمل أصوات شخصيات بدون تغيير المدة\">\n   <label style=\"display:flex;align-items:center;gap:6px;min-height:48px\">🎭 طبقة الصوت\n    <select id=\"mgVoicePitch79\" aria-label=\"طبقة صوت التعليق\" style=\"min-height:48px;background:#0b0f24;color:#fff;border:1px solid #333c73;border-radius:12px;padding:10px;font-size:16px\">\n     <option value=\"-6\">غليظ جدًا — وحش 🐲</option>\n     <option value=\"-4\">غليظ — راوي عميق</option>\n     <option value=\"-2\">أغلظ شوية</option>\n     <option value=\"2\">أرفع شوية</option>\n     <option value=\"4\" selected>رفيع — طفل 🧒</option>\n     <option value=\"6\">رفيع جدًا — سنجاب 🐿️</option>\n    </select></label>\n   <button class=\"mergeBtn2\" id=\"mgVoicePitchApply79\">🎭 طبّق الطبقة</button>\n   <button class=\"mergeBtn2\" id=\"mgVoicePitchUndo79\" disabled>↩️ رجّع صوتي الأصلي</button>\n  </div>\n  <div class=\"mergeRow\" role=\"group\" aria-label=\"تنضيف صوت التعليق من ضوضاء الخلفية وتوحيد مستوى الصوت\">\n   <button class=\"mergeBtn2\" id=\"mgVoiceClean80\">✨ نضّف صوتي</button>\n   <button class=\"mergeBtn2\" id=\"mgVoiceCleanUndo80\" disabled>↩️ رجّع قبل التنضيف</button>\n   <span style=\"align-self:center;color:#cbd5f5;font-size:13px\">يشيل وشّ الخلفية والهمهمة ويرفع صوتك لمستوى واضح من غير ما يغيّر المدة</span>\n  </div>\n  <div class=\"mergeRow\" role=\"group\" aria-label=\"صدى مكان للتعليق الصوتي: غرفة أو قاعة أو كهف\">\n   <label style=\"display:flex;align-items:center;gap:6px;min-height:48px\">🏛️ صدى المكان\n    <select id=\"mgVoiceEcho81\" aria-label=\"صدى مكان التعليق\" style=\"min-height:48px;background:#0b0f24;color:#fff;border:1px solid #333c73;border-radius:12px;padding:10px;font-size:16px\">\n     <option value=\"room\">غرفة صغيرة</option>\n     <option value=\"hall\" selected>قاعة كبيرة</option>\n     <option value=\"cave\">كهف 🦇</option>\n    </select></label>\n   <button class=\"mergeBtn2\" id=\"mgVoiceEchoApply81\">🏛️ طبّق الصدى</button>\n   <button class=\"mergeBtn2\" id=\"mgVoiceEchoUndo81\" disabled>↩️ رجّع قبل الصدى</button>\n   <span style=\"align-self:center;color:#cbd5f5;font-size:13px\">صوتك يفضل واضح والصدى وراه، والمدة ثابتة</span>\n  </div>\n  <div class=\"mergeRow\" role=\"group\" aria-label=\"تأثير صوت شخصية للتعليق: هاتف أو راديو قديم أو روبوت\">\n   <label style=\"display:flex;align-items:center;gap:6px;min-height:48px\">📞 صوت الشخصية\n    <select id=\"mgVoiceFx82\" aria-label=\"تأثير صوت الشخصية\" style=\"min-height:48px;background:#0b0f24;color:#fff;border:1px solid #333c73;border-radius:12px;padding:10px;font-size:16px\">\n     <option value=\"phone\" selected>هاتف 📞</option>\n     <option value=\"radio\">راديو قديم 📻</option>\n     <option value=\"robot\">روبوت 🤖</option>\n    </select></label>\n   <button class=\"mergeBtn2\" id=\"mgVoiceFxApply82\">📞 طبّق التأثير</button>\n   <button class=\"mergeBtn2\" id=\"mgVoiceFxUndo82\" disabled>↩️ رجّع قبل التأثير</button>\n   <span style=\"align-self:center;color:#cbd5f5;font-size:13px\">للمكالمة أو الروبوت في المشهد، والمدة ثابتة</span>\n  </div>\n  <div class=\"mergeRow\" role=\"group\" aria-label=\"تلاشي بداية ونهاية التعليق الصوتي لمنع الطقطقة\">\n   <label style=\"display:flex;align-items:center;gap:6px;min-height:48px\">🌅 تلاشي الصوت\n    <select id=\"mgVoiceFade83\" aria-label=\"قوة تلاشي التعليق\" style=\"min-height:48px;background:#0b0f24;color:#fff;border:1px solid #333c73;border-radius:12px;padding:10px;font-size:16px\">\n     <option value=\"soft\" selected>ناعم (دخول ٠٫٣ث وخروج ٠٫٥ث)</option>\n     <option value=\"long\">سينمائي (دخول ٠٫٨ث وخروج ١٫٢ث)</option>\n     <option value=\"out\">خروج بس (نهاية ناعمة)</option>\n    </select></label>\n   <button class=\"mergeBtn2\" id=\"mgVoiceFadeApply83\">🌅 طبّق التلاشي</button>\n   <button class=\"mergeBtn2\" id=\"mgVoiceFadeUndo83\" disabled>↩️ رجّع قبل التلاشي</button>\n   <span style=\"align-self:center;color:#cbd5f5;font-size:13px\">يمنع طقطقة البداية والقطع المفاجئ، والمدة ثابتة</span>\n   <input type=\"file\" id=\"mgVoiceFile\" accept=\"audio/*\" class=\"hidden\" aria-hidden=\"true\" tabindex=\"-1\">\n  </div>\n  <div class=\"mergeRow\" role=\"group\" aria-label=\"تقصير الوقفات الطويلة داخل التعليق الصوتي\">\n   <label style=\"display:flex;align-items:center;gap:6px;min-height:48px\">⏩ وقفات أقصر\n    <select id=\"mgVoicePause84\" aria-label=\"قوة تقصير الوقفات\" style=\"min-height:48px;background:#0b0f24;color:#fff;border:1px solid #333c73;border-radius:12px;padding:10px;font-size:16px\">\n     <option value=\"natural\" selected>طبيعي (وقفة أقصاها ٠٫٤٥ث)</option>\n     <option value=\"tight\">مشدود (وقفة أقصاها ٠٫٣ث)</option>\n     <option value=\"snappy\">سريع (وقفة أقصاها ٠٫١٨ث)</option>\n    </select></label>\n   <button class=\"mergeBtn2\" id=\"mgVoicePauseApply84\">⏩ قصّر الوقفات</button>\n   <button class=\"mergeBtn2\" id=\"mgVoicePauseUndo84\" disabled>↩️ رجّع قبل التقصير</button>\n   <span style=\"align-self:center;color:#cbd5f5;font-size:13px\">يشيل السكوت الطويل بين الجمل من غير ما يلمس كلامك</span>\n  </div>\n  <div class=\"mergeOut\" id=\"mgVertOut\">جاهز: شغّل المعاينة أو صدّر الفيديو مباشرة بجودة 720×1280 مع كابشن يتتبع الكلمة الحالية. سجّل تعليقك أو ارفعه وهيتمزج داخل الفيديو المصدَّر والموسيقى هتوطى تحته.</div>\n\n  <h3>٣) شخصية سبرايت 8 اتجاهات + مشي على مسار</h3>\n  <canvas id=\"mgSprite\" width=\"420\" height=\"420\" role=\"img\" aria-label=\"لوحة شخصية السبرايت — انقر لرسم نقاط مسار المشي\"></canvas>\n  <div class=\"mergeRow\" id=\"mgDirs\"></div>\n  <div class=\"mergeRow\">\n   <button class=\"mergeBtn2\" id=\"mgWalk\">🚶 امشِ على المسار</button>\n   <button class=\"mergeBtn2\" id=\"mgSheet\">🖼️ نزّل ورقة سبرايت PNG</button>\n   <button class=\"mergeBtn2\" id=\"mgSpriteAdd\">➕ أضف الشخصية للمشهد</button>\n   <select id=\"mgChar\" class=\"mergeBtn2\" aria-label=\"الشخصية\">\n    <option value=\"0\">ولد</option><option value=\"1\">بنت</option><option value=\"2\">طفل</option>\n    <option value=\"3\">راجل</option><option value=\"4\">عجوز</option><option value=\"5\">ست</option>\n   </select>\n  </div>\n  <p>انقر على اللوحة لرسم نقاط مسار، والشخصية هتمشي عليها باتجاه تلقائي من الاتجاهات الثمانية.</p>\n\n  <h3>٤) شخصية مفصلية: كوع وركبة وبوزات وحركة بين بوزين</h3>\n  <canvas id=\"mgJoint\" width=\"420\" height=\"420\" role=\"img\" aria-label=\"لوحة الشخصية المفصلية — عدّل البوز بالمنزلقات\"></canvas>\n  <div class=\"mergeRow\" id=\"mgPoses\"></div>\n  <div id=\"mgSliders\"></div>\n  <div class=\"mergeRow\">\n   <button class=\"mergeBtn2\" id=\"mgTalk\">🗣️ جرّب حركة الشفاه</button>\n   <button class=\"mergeBtn2\" id=\"mgPoseA\">◆ احفظ بوز «أ»</button>\n   <button class=\"mergeBtn2\" id=\"mgPoseB\">◆ احفظ بوز «ب»</button>\n   <button class=\"mergeBtn2\" id=\"mgPosePlay\">▶️ حرّك بين البوزين</button>\n   <button class=\"mergeBtn2\" id=\"mgPoseVid\">🎞️ نزّل الحركة فيديو</button>\n   <button class=\"mergeBtn2\" id=\"mgJointPng\">🖼️ نزّل البوز PNG</button>\n   <button class=\"mergeBtn2\" id=\"mgJointAdd\">➕ أضف البوز للمشهد</button>\n  </div>\n  <div class=\"mergeOut\" id=\"mgPoseOut\">المفاصل بقطعتين: كوع وركبة ويد وحذاء. اختار الشخصية، اعمل بوز واحفظه «أ» وبوز تاني «ب» وحرّك بينهم — البوزات بتتحفظ على جهازك وترجع بعد إعادة الفتح.</div>\n\n  <h3>٥) جسيمات وإضاءة وكاميرا</h3>\n  <canvas id=\"mgFx\" width=\"420\" height=\"560\" role=\"img\" aria-label=\"لوحة المؤثرات والإضاءة والجسيمات\"></canvas>\n  <div class=\"mergeRow\" id=\"mgFxBtns\"></div>\n  <div class=\"mergeRow\">\n   <button class=\"mergeBtn2\" id=\"mgFxPng\">🖼️ نزّل لقطة المؤثرات PNG</button>\n   <button class=\"mergeBtn2\" id=\"mgFxAdd\">➕ أضف لقطة المؤثرات للمشهد</button>\n   <button class=\"mergeBtn2\" id=\"mgFxVid\">🎥 سجّل المؤثرات فيديو</button>\n  </div>\n  <div class=\"mergeOut\" id=\"mgFxOut\">اختار جوًّا: مطر، ثلج، نار، نجوم، فقاعات، غروب، ليل، سينمائي.</div>\n </div>\n</div>\n";var root=d.firstElementChild;var apk=document.getElementById('apkBtnMerge');if(apk&&apk.parentNode)apk.parentNode.insertBefore(root,apk);else document.body.appendChild(root);}}catch(e){}})();

(function(){
"use strict";
var $=function(id){return document.getElementById(id)};
function dl(blob,name){var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},800)}
function toast2(m){var t=$('toast');if(t){t.textContent=m;t.style.opacity='1';setTimeout(function(){t.style.opacity='0'},2600)}}
/* زر APK: يختفي داخل المثبت */
var inApp=(document.referrer||'').indexOf('android-app://')===0||matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches;
var apkBtn=$('apkBtnMerge');
if(inApp){apkBtn.style.display='none'}else{apkBtn.onclick=function(){location.href='apk/anim-studio.apk'}}
/* زر مركز الدمج في الشريط العلوي وشاشة المشاريع */
function addMergeBtn(host){if(!host||host.querySelector('#mergeBtn'))return;var b=document.createElement('button');b.id='mergeBtn';b.textContent='🔀 الدمج';b.onclick=function(){$('mergeRoot').classList.add('open')};host.appendChild(b)}
addMergeBtn($('topbar'));addMergeBtn($('projects'));
$('mergeClose').onclick=function(){$('mergeRoot').classList.remove('open')};
/* ===== ١) ترحيل حرّك ===== */
function harrekKeys(){var out=[];for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k&&(k.indexOf('harrek.')===0||k.indexOf('hk_')===0))out.push(k)}return out}
function idbCount(name){return new Promise(function(res){try{var r=indexedDB.open(name);r.onsuccess=function(){var db=r.result;var names=[].slice.call(db.objectStoreNames);if(!names.length){db.close();return res(0)}var total=0,left=names.length;names.forEach(function(n){try{var c=db.transaction(n,'readonly').objectStore(n).count();c.onsuccess=function(){total+=c.result;if(--left===0){db.close();res(total)}};c.onerror=function(){if(--left===0){db.close();res(total)}}}catch(e){if(--left===0){db.close();res(total)}}})};r.onerror=function(){res(-1)}}catch(e){res(-1)}})}
function parseHarrek(){var data={};harrekKeys().forEach(function(k){try{data[k]=JSON.parse(localStorage.getItem(k))}catch(e){data[k]=localStorage.getItem(k)}});return data}
function harrekProjects(data){var list=[];[data['harrek.projects'],data['harrek.proj']].forEach(function(v){if(Array.isArray(v))list=list.concat(v);else if(v&&typeof v==='object')list.push(v)});return list}
$('mgScan').onclick=async function(){
 var keys=harrekKeys(),data=parseHarrek(),projs=harrekProjects(data);
 var img=await idbCount('harrek-img'),aud=await idbCount('harrek-audio');
 var lines=['مفاتيح حفظ حرّك: '+(keys.length?keys.join('، '):'لا شيء في هذا المتصفح'),
  'مشاريع حرّك القابلة للترحيل: '+projs.length,
  'صور حرّك في IndexedDB: '+(img<0?'غير متاحة':img),'أصوات حرّك في IndexedDB: '+(aud<0?'غير متاحة':aud)];
 projs.slice(0,12).forEach(function(p,i){var sc=(p.scenes||[]).length;lines.push((i+1)+'. '+(p.name||p.title||'مشروع بلا اسم')+' — '+sc+' مشهد')});
 if(data['harrek.lookpresets'])lines.push('لوكات محفوظة من حرّك: موجودة وقابلة للترحيل.');
 $('mgScanOut').textContent=lines.join('\n');
};
$('mgImport').onclick=function(){
 var data=parseHarrek(),projs=harrekProjects(data);
 if(!projs.length){$('mgScanOut').textContent='ما لقيناش مشاريع حرّك في هذا المتصفح. افتح التطبيق المدمج من نفس المتصفح اللي اشتغلت فيه على حرّك، أو استورد ملف مشروع من شاشة المشاريع.';return}
 var merged={app:'anim-studio-unified',mergedFrom:'harrek-studio',exportedAt:new Date().toISOString(),
  projects:projs.map(function(p){return{name:p.name||p.title||'مشروع مرحّل من حرّك',aspect:(p.w&&p.h)?(p.w+':'+p.h):'9:16',
   scenes:(p.scenes||[]).map(function(s){return{dur:s.dur||4,layers:(s.layers||[]).length,
    caption:(s.layers||[]).filter(function(l){return l&&l.p&&l.p.text}).map(function(l){return l.p.text}).join(' ')}})}}),
  lookPresets:data['harrek.lookpresets']||null,raw:data};
 try{localStorage.setItem('animstudio_merged_harrek_v1',JSON.stringify(merged))}catch(e){}
 dl(new Blob([JSON.stringify(merged,null,2)],{type:'application/json'}),'harrek-merged-projects.json');
 $('mgScanOut').textContent='اترحّل '+projs.length+' مشروع من حرّك وحُفظ داخل التطبيق الموحد، ونزّل ملف JSON بالنسخة المرحّلة. الأصل في حرّك ما اتمسحش.';
 toast2('اترحّلت مشاريع حرّك ✅');
};
$('mgBackup').onclick=function(){
 var dump={exportedAt:new Date().toISOString(),harrek:parseHarrek(),animstudio:{}};
 for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k&&k.indexOf('animstudio')===0){try{dump.animstudio[k]=JSON.parse(localStorage.getItem(k))}catch(e){dump.animstudio[k]=localStorage.getItem(k)}}}
 dl(new Blob([JSON.stringify(dump,null,2)],{type:'application/json'}),'animation-apps-backup.json');
 toast2('نزلت نسخة احتياطية من حفظ التطبيقين 💾');
};
/* ===== ٢) سكربت ← مشاهد ===== */
var lastScenes=[];
function scriptScenes(text){var parts=text.split(/\n+|(?<=[.!؟?])\s+/).map(function(s){return s.trim()}).filter(Boolean);
 var t=0;return parts.map(function(s,i){var words=s.split(/\s+/).length;var dur=Math.max(2,Math.min(8,words/2.4));
  var sc={i:i+1,text:s,start:t,dur:Math.round(dur*10)/10};t+=sc.dur;return sc})}
function fmtT(s){var m=Math.floor(s/60),x=s-m*60;return String(m).padStart(2,'0')+':'+x.toFixed(1).padStart(4,'0')}
/* جولة 50: حفظ تلقائي لسكربت القصة العمودية — قبلها كان النص يضيع
   عند إغلاق/تحديث الصفحة رغم حفظ إعدادات المخرج. يُستعاد عند فتح
   مركز الدمج، ويُحفظ مع الكتابة (مؤجل 300ms) وعند التحويل لمشاهد
   وعند إخفاء الصفحة، بسقف 20000 حرف حتى لا يمتلئ التخزين.
   مفتاح جديد خاص بالموحد؛ حفظ حرّك لا يُمس. */
var SCRIPT_KEY50='animstudio_vert_script_v1',scriptSaveTimer50=null;
function sanitizeScript50(v){return typeof v==='string'?v.slice(0,20000):''}
function saveScript50(){try{localStorage.setItem(SCRIPT_KEY50,sanitizeScript50($('mgScript').value));return true}catch(e){return false}}
function restoreScript50(){try{var v=localStorage.getItem(SCRIPT_KEY50);
 if(v===null)return false;$('mgScript').value=sanitizeScript50(v);return true}catch(e){return false}}
restoreScript50();
$('mgScript').addEventListener('input',function(){
 clearTimeout(scriptSaveTimer50);scriptSaveTimer50=setTimeout(saveScript50,300)});
document.addEventListener('visibilitychange',function(){if(document.hidden)saveScript50()});
window.addEventListener('pagehide',saveScript50);
$('mgScenes').onclick=function(){
 saveScript50();
 lastScenes=applyDirector(scriptScenes($('mgScript').value));
 if(dirScene>=lastScenes.length)dirScene=0;renderDirector();
 var total=lastScenes.reduce(function(a,s){return a+s.dur},0);
 $('mgScenesOut').textContent=lastScenes.map(function(s){return 'مشهد '+s.i+' · '+fmtT(s.start)+' · '+s.dur+'ث — '+s.text}).join('\n')+'\nالإجمالي: '+total.toFixed(1)+' ثانية في '+lastScenes.length+' مشهد.';
};
/* r85: محرك كابشن مقروء — كان المشهد كله cue واحد بسطر عملاق يغطي
   الشاشة أو يختفي بسرعة. دلوقتي: تقسيم عند حدود الجمل/الفواصل ثم
   الكلمات (≤84 حرفًا للـcue، سطران ≤42)، توقيت متناسب مع طول النص
   داخل مدة المشهد بفجوة 40ms، تخطي الفارغ، وتصدير SRT + WebVTT. */
var CUE85={maxChars:84,lineChars:42,gap:0.04};
function cueClean85(t){return String(t==null?'':t).replace(/\s+/g,' ').trim()}
function cueChunks85(text){
 var t=cueClean85(text);if(!t)return[];
 var parts=t.match(/[^.!؟?؛;،,]+[.!؟?؛;،,]?/g)||[t],chunks=[],cur='';
 function push(){if(cur.trim())chunks.push(cur.trim());cur=''}
 parts.forEach(function(part){
  part=part.trim();if(!part)return;
  if(part.length>CUE85.maxChars){
   push();
   var words=part.split(' ');
   words.forEach(function(w){
    while(w.length>CUE85.maxChars){push();chunks.push(w.slice(0,CUE85.maxChars));w=w.slice(CUE85.maxChars)}
    if(cur&&cur.length+1+w.length>CUE85.maxChars)push();
    cur=cur?cur+' '+w:w;});
   push();return;}
  if(cur&&cur.length+1+part.length>CUE85.maxChars)push();
  cur=cur?cur+' '+part:part;});
 push();return chunks;}
function cueWrap85(text){
 var words=cueClean85(text).split(' '),lines=[],cur='';
 words.forEach(function(w){
  if(cur&&cur.length+1+w.length>CUE85.lineChars){lines.push(cur);cur=w}
  else cur=cur?cur+' '+w:w;});
 if(cur)lines.push(cur);
 if(lines.length>2){var head=lines.slice(0,1),tail=lines.slice(1).join(' ');lines=[head[0],tail]}
 return lines.join('\n');}
function captionCues85(scenes){
 var cues=[];
 (scenes||[]).forEach(function(s){
  var text=cueClean85(s.capEff||s.textEff||s.text||'');
  if(!text)return;
  var rate89=(+s.capRate>0)?Math.max(0.8,Math.min(1.25,+s.capRate)):1;
  var start=Math.max(0,((+s.start||0)+(+s.capOff||0))*rate89),dur=Math.max(0.1,(+s.dur||0)*rate89);
  var chunks=cueChunks85(text);
  var total=chunks.reduce(function(a,c){return a+c.length},0)||1;
  var t=start;
  chunks.forEach(function(c,idx){
   var share=dur*c.length/total;
   var end=idx===chunks.length-1?start+dur:Math.min(start+dur,t+share);
   var cueEnd=idx===chunks.length-1?end:Math.max(t+0.05,end-CUE85.gap);
   cues.push({start:+t.toFixed(3),end:+cueEnd.toFixed(3),text:cueWrap85(c),scene:s.i||cues.length+1});
   t=end;});});
 /* جولة 88: إزاحة موجبة قد تدفع مقطعًا فوق التالي — قصّ النهاية قبل
    بداية التالي بفجوة صغيرة حتى يبقى الملف صالحًا في أي مشغّل. */
 cues.sort(function(a,b){return a.start-b.start});
 for(var qi=0;qi<cues.length-1;qi++){
  var lim=cues[qi+1].start-CUE85.gap;
  if(cues[qi].end>lim)cues[qi].end=+Math.max(cues[qi].start+0.05,lim).toFixed(3);}
 return cues;}
function cueTime85(s,sep){
 s=Math.max(0,+s||0);
 var ms=Math.round(s*1000),h=Math.floor(ms/3600000),m=Math.floor(ms%3600000/60000),
  x=Math.floor(ms%60000/1000),r=ms%1000;
 function p(v,n){return String(v).padStart(n,'0')}
 return p(h,2)+':'+p(m,2)+':'+p(x,2)+sep+p(r,3);}
function buildSrt85(scenes){
 var cues=captionCues85(scenes);
 return cues.map(function(c,i){
  return (i+1)+'\n'+cueTime85(c.start,',')+' --> '+cueTime85(c.end,',')+'\n'+c.text;
 }).join('\n\n')+(cues.length?'\n':'');}
function buildVtt85(scenes){
 var cues=captionCues85(scenes);
 function esc(t){return t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}
 return 'WEBVTT\n\n'+cues.map(function(c){
  return cueTime85(c.start,'.')+' --> '+cueTime85(c.end,'.')+'\n'+esc(c.text);
 }).join('\n\n')+(cues.length?'\n':'');}
/* ===== جولة 86: كابشن ASS منسّق بكاريوكي كلمة-كلمة =====
   SRT/VTT نص خام بلا شكل؛ ASS يحمل تنسيق القصة العمودية نفسه (720×1280،
   خط عربي، هامش سفلي آمن من واجهة تيك توك، حدود وظل) وكاريوكي \k لكل
   كلمة بتوقيت متناسب مع طولها داخل مقطع r85، فيتلوّن الكلام مع النطق
   في أي مشغّل/محرر يدعم ASS. أقواس وباك-سلاش النص تُهرّب حتى لا تتحول
   لأوامر تنسيق، والسطر الجديد \N. */
function assTime86(s){
 s=Math.max(0,+s||0);
 var cs=Math.round(s*100),h=Math.floor(cs/360000),m=Math.floor(cs%360000/6000),
  x=Math.floor(cs%6000/100),r=cs%100;
 function p(v){return String(v).padStart(2,'0')}
 return h+':'+p(m)+':'+p(x)+'.'+p(r);}
function assEsc86(t){
 return String(t==null?'':t).replace(/\\/g,'＼').replace(/\{/g,'｛').replace(/\}/g,'｝');}
function assKaraoke86(text,durSec){
 var lines=String(text||'').split('\n'),words=[];
 lines.forEach(function(line,li){
  line.split(' ').filter(Boolean).forEach(function(w,wi){
   words.push({w:w,br:li>0&&wi===0});});});
 if(!words.length)return'';
 var totalCs=Math.max(words.length,Math.round(Math.max(0.1,durSec)*100));
 var weights=words.map(function(o){return Math.max(1,o.w.length)});
 var wsum=weights.reduce(function(a,b){return a+b},0),used=0;
 return words.map(function(o,i){
  var cs=i===words.length-1?Math.max(1,totalCs-used)
   :Math.max(1,Math.round(totalCs*weights[i]/wsum));
  if(i<words.length-1)used+=cs;
  return (o.br?'\\N':'')+'{\\k'+cs+'}'+assEsc86(o.w)+(i<words.length-1&&!words[i+1].br?' ':'');
 }).join('');}
function buildAss86(scenes){
 var cues=captionCues85(scenes);
 var head='[Script Info]\nTitle: AnimStudio Unified captions\nScriptType: v4.00+\n'+
  'PlayResX: 720\nPlayResY: 1280\nWrapStyle: 0\nScaledBorderAndShadow: yes\n\n'+
  '[V4+ Styles]\n'+
  'Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding\n'+
  'Style: Default,Noto Kufi Arabic,44,&H00FFFFFF,&H0000D7FF,&H00140826,&H96000000,-1,0,0,0,100,100,0,0,1,3,1,2,36,36,150,1\n\n'+
  '[Events]\n'+
  'Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text\n';
 var body=cues.map(function(c){
  return 'Dialogue: 0,'+assTime86(c.start)+','+assTime86(c.end)+
   ',Default,,0,0,0,,'+assKaraoke86(c.text,c.end-c.start);
 }).join('\n');
 return head+body+(cues.length?'\n':'');}
$('mgSrt').onclick=function(){
 if(!lastScenes.length)$('mgScenes').click();
 var cues=captionCues85(lastScenes);
 if(!cues.length){toast2('مفيش كابشن ننزّله — اكتب سكربت الأول 💬');return}
 dl(new Blob([buildSrt85(lastScenes)],{type:'text/plain;charset=utf-8'}),'captions.srt');
 toast2('نزل الكابشن SRT 💬 '+cues.length+' مقطع مقروء');
};
if($('mgVtt85'))$('mgVtt85').onclick=function(){
 if(!lastScenes.length)$('mgScenes').click();
 var cues=captionCues85(lastScenes);
 if(!cues.length){toast2('مفيش كابشن ننزّله — اكتب سكربت الأول 💬');return}
 dl(new Blob([buildVtt85(lastScenes)],{type:'text/vtt;charset=utf-8'}),'captions.vtt');
 toast2('نزل الكابشن WebVTT 💬 '+cues.length+' مقطع مقروء');
};
if($('mgAss86'))$('mgAss86').onclick=function(){
 if(!lastScenes.length)$('mgScenes').click();
 var cues=captionCues85(lastScenes);
 if(!cues.length){toast2('مفيش كابشن ننزّله — اكتب سكربت الأول 💬');return}
 dl(new Blob(['﻿'+buildAss86(lastScenes)],{type:'text/plain;charset=utf-8'}),'captions-karaoke.ass');
 toast2('نزل الكابشن ASS 🎤 '+cues.length+' مقطع منسّق بكاريوكي كلمة-كلمة');
};
/* ===== جولة 87: استيراد كابشن SRT/VTT/ASS وتطبيقه على المشاهد =====
   التصدير وحده (85/86) طريق باتجاه واحد: كابشن عدّله المستخدم بره أو
   نزّله من منصة ما كانش يرجع. دلوقتي: تحليل الصيغ الثلاث (وسوم ASS
   والكاريوكي وHTML تُجرّد، الكيانات تُفك)، توزيع كل مقطع على المشهد
   صاحب أكبر تداخل زمني، وحفظه كابشن هوك للمشهد (≤80 حرفًا عند حد
   كلمة، والاقتطاع يُعلن) دون مساس بنص السرد أو حفظ حرّك، مع تراجع
   كامل لما قبل الاستيراد. مقاطع خارج زمن القصة تُعدّ وتُعلن لا تضيع
   صامتًا. */
var capImportUndo87=null;
function capTime87(t){
 var m=String(t||'').trim().match(/^(?:(\d+):)?(\d{1,2}):(\d{2})[.,](\d{1,3})$/);
 if(!m)return -1;
 var frac=(m[4]+'000').slice(0,3);
 return (+(m[1]||0))*3600+(+m[2])*60+(+m[3])+(+frac)/1000;}
function capText87(t){
 return String(t==null?'':t)
  .replace(/\{[^}]*\}/g,'')
  .replace(/\\[Nnh]/g,' ')
  .replace(/<[^>]*>/g,'')
  .replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"')
  .replace(/&#39;|&apos;/g,"'").replace(/&nbsp;/g,' ').replace(/&amp;/g,'&')
  .replace(/[｛]/g,'{').replace(/[｝]/g,'}').replace(/＼/g,'\\')
  .replace(/\s+/g,' ').trim();}
function parseCaptions87(text){
 var raw=String(text==null?'':text).replace(/^﻿/,'').replace(/\r\n?/g,'\n');
 var cues=[],fmt='srt';
 if(/^\s*WEBVTT/.test(raw))fmt='vtt';
 else if(/^\s*\[Script Info\]/m.test(raw)||/^Dialogue:/m.test(raw))fmt='ass';
 if(fmt==='ass'){
  raw.split('\n').forEach(function(line){
   if(!/^Dialogue:/.test(line))return;
   var parts=line.slice(9).split(',');
   if(parts.length<10)return;
   var start=capTime87(parts[1]),end=capTime87(parts[2]);
   var txt=capText87(parts.slice(9).join(','));
   if(start>=0&&end>start&&txt)cues.push({start:start,end:end,text:txt});});
 }else{
  raw.split(/\n\s*\n/).forEach(function(block){
   var lines=block.split('\n').filter(function(l){return l.trim()});
   var ti=-1;
   for(var i=0;i<lines.length;i++){if(lines[i].indexOf('-->')>=0){ti=i;break}}
   if(ti<0)return;
   var seg=lines[ti].split('-->');
   var start=capTime87(seg[0]),end=capTime87(String(seg[1]||'').trim().split(/\s+/)[0]);
   var txt=capText87(lines.slice(ti+1).join(' '));
   if(start>=0&&end>start&&txt)cues.push({start:start,end:end,text:txt});});}
 cues.sort(function(a,b){return a.start-b.start||a.end-b.end});
 return {format:fmt,cues:cues.slice(0,500),dropped:Math.max(0,cues.length-500)};}
function applyCaptions87(parsed){
 var cues=(parsed&&parsed.cues)||[];
 if(!cues.length)return {ok:false,msg:'مفيش مقاطع كابشن صالحة في الملف — اتأكد إنه SRT أو WebVTT أو ASS فيه توقيتات.'};
 if(!lastScenes.length)$('mgScenes').click();
 if(!lastScenes.length)return {ok:false,msg:'اكتب سكربت الأول عشان الكابشن يتوزع على مشاهد.'};
 var snap={};
 lastScenes.forEach(function(sc){snap[dirKey(sc)]=dirStore[dirKey(sc)]?JSON.parse(JSON.stringify(dirStore[dirKey(sc)])):null});
 var perScene=lastScenes.map(function(){return[]}),outside=0;
 cues.forEach(function(c){
  var best=-1,bestOv=0;
  lastScenes.forEach(function(sc,idx){
   var ov=Math.min(c.end,sc.start+sc.dur)-Math.max(c.start,sc.start);
   if(ov>bestOv){bestOv=ov;best=idx}});
  if(best<0)outside++;else perScene[best].push(c.text);});
 var applied=0,truncated=0;
 lastScenes.forEach(function(sc,idx){
  if(!perScene[idx].length)return;
  var joined=perScene[idx].join(' ');
  var cap=cleanChoiceText(joined,1000);
  if(cap.length>80){
   truncated++;
   cap=cap.slice(0,80);
   var sp=cap.lastIndexOf(' ');
   if(sp>40)cap=cap.slice(0,sp);
   cap=cap.trim();}
  var cur=sanitizeDir(dirStore[dirKey(sc)])||{};
  cur.cap=cap;
  dirStore[dirKey(sc)]=sanitizeDir(cur);
  applied++;});
 if(!applied)return {ok:false,msg:'كل مقاطع الكابشن بره زمن القصة ('+outside+' مقطع) — ما اتطبقش حاجة. راجع توقيتات الملف أو مدد المشاهد.'};
 capImportUndo87=snap;
 var saved=saveDirector();
 applyDirector(lastScenes);renderDirector();
 var msg='اتستورد كابشن '+(parsed.format||'').toUpperCase()+' 📥 '+cues.length+' مقطع اتوزعوا على '+applied+' مشهد'+
  (outside?'، و'+outside+' مقطع بره زمن القصة ما اتطبقش':'')+
  (truncated?'، و'+truncated+' مشهد كابشنه اتقص لحد 80 حرف عند حد كلمة':'')+
  ' — السرد زي ما هو، و«رجّع قبل الاستيراد» يرجّع الكابشن القديم.'+
  (saved?'':' ⚠️ الحفظ على الجهاز فشل (التخزين مليان) فالاستيراد للجلسة دي بس.');
 toast2(msg);
 var out=$('mgScenesOut');if(out)out.textContent=msg;
 var ub=$('mgCapUndo87');if(ub)ub.disabled=false;
 return {ok:true,format:parsed.format,cues:cues.length,applied:applied,outside:outside,truncated:truncated,saved:saved,msg:msg};}
function capImportUndoDo87(){
 if(!capImportUndo87)return {ok:false,msg:'مفيش استيراد كابشن يتراجع عنه — التراجع شغال بعد الاستيراد مباشرة بس.'};
 Object.keys(capImportUndo87).forEach(function(k){
  if(capImportUndo87[k])dirStore[k]=capImportUndo87[k];else delete dirStore[k];});
 capImportUndo87=null;
 saveDirector();
 if(lastScenes.length){applyDirector(lastScenes);renderDirector();}
 var ub=$('mgCapUndo87');if(ub)ub.disabled=true;
 var msg='رجع الكابشن لما قبل الاستيراد ↩️';
 toast2(msg);
 return {ok:true,msg:msg};}
if($('mgCapImport87')&&$('mgCapFile87')){
 $('mgCapImport87').onclick=function(){$('mgCapFile87').click()};
 $('mgCapFile87').onchange=function(){
  var f=this.files&&this.files[0];this.value='';
  if(!f)return;
  if(f.size>2*1024*1024){toast2('ملف الكابشن كبير أوي (أكتر من 2MB) — ملفات الكابشن عادة كيلوبايتات، اتأكد من الملف.');return}
  f.text().then(function(t){
   var r=applyCaptions87(parseCaptions87(t));
   if(!r.ok){toast2(r.msg);var out=$('mgScenesOut');if(out)out.textContent=r.msg;}
  }).catch(function(){toast2('ما قدرناش نقرأ ملف الكابشن — جرّب ملف SRT/VTT/ASS تاني.');});};}
if($('mgCapUndo87'))$('mgCapUndo87').onclick=function(){
 var r=capImportUndoDo87();if(!r.ok)toast2(r.msg);};
/* ===== جولة 88: إزاحة توقيت الكابشن كله ± لمزامنة الصوت =====
   الكابشن المستورد (87) أو المصدَّر قد يسبق الصوت أو يتأخر عنه بثابت
   صغير. أزرار ±0.1/±0.5ث تزحزح كابشن كل المشاهد معًا (محفوظة لكل
   مشهد في إعدادات المخرج، سقف ±2ث والوصول للسقف يُعلن)، وتسري على
   تتبع الكلمة في المعاينة وعلى ملفات SRT/VTT/ASS، مع تراجع كامل.
   نص السرد وحفظ حرّك لا يُمسّان. */
var capShiftUndo88=null;
function shiftCaptions88(delta){
 delta=Math.round((+delta||0)*10)/10;
 if(!delta)return {ok:false,msg:'إزاحة صفر — اختر مقدارًا غير الصفر.'};
 if(!lastScenes.length)$('mgScenes').click();
 if(!lastScenes.length)return {ok:false,msg:'اكتب سكربت الأول عشان الكابشن يتزحزح على مشاهد.'};
 var snap={},changed=0,clamped=0,cur=0;
 lastScenes.forEach(function(sc){
  var k=dirKey(sc);
  snap[k]=dirStore[k]?JSON.parse(JSON.stringify(dirStore[k])):null;
  var now=(sanitizeDir(dirStore[k])||{}).capOff||0;
  var want=Math.round((now+delta)*10)/10;
  var off=Math.max(-2,Math.min(2,want));
  if(off!==want)clamped++;
  if(off!==now)changed++;
  cur=off;
  var entry=sanitizeDir(dirStore[k])||{};
  if(off)entry.capOff=off;else delete entry.capOff;
  var clean=sanitizeDir(entry);
  if(clean)dirStore[k]=clean;else delete dirStore[k];});
 if(!changed)return {ok:false,msg:'الكابشن وصل سقف الإزاحة ('+(delta>0?'+2':'−2')+'ث) — ما اتغيرش حاجة. رجّع التوقيت أو زحزح العكس.'};
 capShiftUndo88=snap;
 var saved=saveDirector();
 applyDirector(lastScenes);renderDirector();
 var ub=$('mgCapShiftUndo88');if(ub)ub.disabled=false;
 var msg='اتزحزح الكابشن '+(delta>0?'+':'−')+Math.abs(delta)+'ث ⏱️ على '+changed+' مشهد، الإزاحة الكلية دلوقتي '+(cur>0?'+':cur<0?'−':'')+Math.abs(cur)+'ث'+
  (clamped?'، و'+clamped+' مشهد وقف عند سقف ±2ث':'')+
  ' — تسري على المعاينة وملفات الكابشن، و«رجّع توقيت الكابشن» يلغيها.'+
  (saved?'':' ⚠️ الحفظ على الجهاز فشل (التخزين مليان) فالإزاحة للجلسة دي بس.');
 toast2(msg);
 var out=$('mgScenesOut');if(out)out.textContent=msg;
 return {ok:true,delta:delta,changed:changed,clamped:clamped,offset:cur,saved:saved,msg:msg};}
function capShiftUndoDo88(){
 if(!capShiftUndo88)return {ok:false,msg:'مفيش إزاحة كابشن يتراجع عنها — التراجع شغال بعد الإزاحة مباشرة بس.'};
 Object.keys(capShiftUndo88).forEach(function(k){
  if(capShiftUndo88[k])dirStore[k]=capShiftUndo88[k];else delete dirStore[k];});
 capShiftUndo88=null;
 saveDirector();
 if(lastScenes.length){applyDirector(lastScenes);renderDirector();}
 var ub=$('mgCapShiftUndo88');if(ub)ub.disabled=true;
 var msg='رجع توقيت الكابشن لما قبل الإزاحة ↩️';
 toast2(msg);
 return {ok:true,msg:msg};}
document.querySelectorAll('[data-capshift88]').forEach(function(b){
 b.onclick=function(){var r=shiftCaptions88(+b.getAttribute('data-capshift88'));if(!r.ok)toast2(r.msg);};});
if($('mgCapShiftUndo88'))$('mgCapShiftUndo88').onclick=function(){
 var r=capShiftUndoDo88();if(!r.ok)toast2(r.msg);};
/* ===== جولة 89: تصحيح انحراف توقيت الكابشن بنسبة + مطابقة مدة الصوت =====
   الإزاحة الثابتة (88) لا تصلح انحرافًا يتراكم: كابشن من نسخة أسرع/أبطأ
   1% يبدأ مضبوطًا وينتهي متأخرًا ثواني. المعدل 0.80–1.25 يمدّد/يضغط
   توقيت كل الكابشن حول بداية القصة (محفوظ لكل مشهد)، وزر «طابِق مدة
   الصوت» يحسبه من مدة التعليق ÷ مدة المشاهد. يسري على تتبع الكلمة
   وملفات SRT/VTT/ASS، قصّ التداخل القائم يحمي الملف، وتراجع كامل. */
var capRateUndo89=null;
function setCapRate89(target,label){
 if(!lastScenes.length)$('mgScenes').click();
 if(!lastScenes.length)return {ok:false,msg:'اكتب سكربت الأول عشان معدل الكابشن يتطبق على مشاهد.'};
 var want=Math.round((+target||1)*100)/100;
 var rate=Math.max(0.8,Math.min(1.25,want)),clamped=rate!==want;
 var snap={},changed=0;
 lastScenes.forEach(function(sc){
  var k=dirKey(sc);
  snap[k]=dirStore[k]?JSON.parse(JSON.stringify(dirStore[k])):null;
  var now=(sanitizeDir(dirStore[k])||{}).capRate||1;
  if(rate!==now)changed++;
  var entry=sanitizeDir(dirStore[k])||{};
  if(rate!==1)entry.capRate=rate;else delete entry.capRate;
  var clean=sanitizeDir(entry);
  if(clean)dirStore[k]=clean;else delete dirStore[k];});
 if(!changed)return {ok:false,rate:rate,msg:'معدل الكابشن أصلًا '+Math.round(rate*100)+'% — ما اتغيرش حاجة.'};
 capRateUndo89=snap;
 var saved=saveDirector();
 applyDirector(lastScenes);renderDirector();
 var ub=$('mgCapRateUndo89');if(ub)ub.disabled=false;
 var msg=(label||'اتضبط معدل الكابشن')+' 🎚️ '+Math.round(rate*100)+'% على '+changed+' مشهد'+
  (clamped?' (وقف عند حد 80–125%)':'')+
  ' — يسري على المعاينة وملفات الكابشن، و«رجّع معدل الكابشن» يلغيه.'+
  (saved?'':' ⚠️ الحفظ على الجهاز فشل (التخزين مليان) فالمعدل للجلسة دي بس.');
 toast2(msg);
 var out=$('mgScenesOut');if(out)out.textContent=msg;
 return {ok:true,rate:rate,changed:changed,clamped:clamped,saved:saved,msg:msg};}
function scaleCaptions89(delta){
 delta=Math.round((+delta||0)*100)/100;
 if(!delta)return {ok:false,msg:'تغيير معدل صفر — اختر ±1%.'};
 if(!lastScenes.length)$('mgScenes').click();
 if(!lastScenes.length)return {ok:false,msg:'اكتب سكربت الأول عشان معدل الكابشن يتطبق على مشاهد.'};
 var cur=(sanitizeDir(dirStore[dirKey(lastScenes[0])])||{}).capRate||1;
 return setCapRate89(cur+delta,'اتعدّل معدل الكابشن '+(delta>0?'+':'−')+Math.abs(Math.round(delta*100))+'% وبقى');}
function fitCapRate89(){
 if(!lastScenes.length)$('mgScenes').click();
 if(!lastScenes.length)return {ok:false,msg:'اكتب سكربت الأول عشان نطابق الكابشن على مشاهد.'};
 var total=lastScenes.reduce(function(a,s){return a+(+s.dur||0)},0);
 if(!(voiceDur>0))return {ok:false,msg:'مفيش تعليق صوتي لسه — سجّل أو ارفع تعليقك الأول وبعدين طابِق الكابشن على مدته.'};
 if(!(total>0))return {ok:false,msg:'مدة المشاهد صفر — جهّز المشاهد الأول.'};
 var r=setCapRate89(voiceDur/total,'اتطابق الكابشن على مدة صوتك ('+voiceDur.toFixed(1)+'ث ÷ مشاهد '+total.toFixed(1)+'ث) وبقى');
 r.voiceDur=voiceDur;r.total=total;return r;}
function capRateUndoDo89(){
 if(!capRateUndo89)return {ok:false,msg:'مفيش تعديل معدل كابشن يتراجع عنه — التراجع شغال بعد التعديل مباشرة بس.'};
 Object.keys(capRateUndo89).forEach(function(k){
  if(capRateUndo89[k])dirStore[k]=capRateUndo89[k];else delete dirStore[k];});
 capRateUndo89=null;
 saveDirector();
 if(lastScenes.length){applyDirector(lastScenes);renderDirector();}
 var ub=$('mgCapRateUndo89');if(ub)ub.disabled=true;
 var msg='رجع معدل الكابشن لما قبل التعديل ↩️';
 toast2(msg);
 return {ok:true,msg:msg};}
document.querySelectorAll('[data-caprate89]').forEach(function(b){
 b.onclick=function(){var r=scaleCaptions89(+b.getAttribute('data-caprate89'));if(!r.ok)toast2(r.msg);};});
if($('mgCapFit89'))$('mgCapFit89').onclick=function(){
 var r=fitCapRate89();if(!r.ok)toast2(r.msg);};
if($('mgCapRateUndo89'))$('mgCapRateUndo89').onclick=function(){
 var r=capRateUndoDo89();if(!r.ok)toast2(r.msg);};
/* ===== جولة 90: فحص قراءة الكابشن وإصلاح سرعتها =====
   تقسيم المقاطع (85) لا يضمن أن تُقرأ: مشهد قصير بنص طويل يعرض
   الكابشن أسرع من عين المشاهد فيضيع المعنى مهما صحّ التوقيت.
   المعيار المهني ~20 حرفًا/ثانية كحد أقصى ومقطع لا يقل عن 0.8ث.
   الفحص يسمّي أسوأ مقطع، والإصلاح يمدّد مدة المشاهد السريعة فقط
   (محفوظة لكل مشهد، سقف 15ث) حتى تنزل السرعة للحد، مع تراجع كامل
   وتنبيه أن التمديد يغيّر توقيت القصة عن التعليق إن وُجد. */
var CAP_CPS90=20,CAP_MIN90=0.8,capReadUndo90=null;
function captionAudit90(scenes){
 var cues=captionCues85(scenes||lastScenes);
 var rows=cues.map(function(c){
  var chars=c.text.replace(/\n/g,'').length;
  var dur=Math.max(0.01,c.end-c.start);
  return {scene:c.scene,start:c.start,end:c.end,chars:chars,
   dur:+dur.toFixed(2),cps:+(chars/dur).toFixed(1),
   fast:chars/dur>CAP_CPS90,brief:dur<CAP_MIN90};});
 var issues=rows.filter(function(r){return r.fast||r.brief});
 var worst=rows.slice().sort(function(a,b){return b.cps-a.cps})[0]||null;
 return {ok:!!rows.length,cues:rows.length,issues:issues.length,
  fast:rows.filter(function(r){return r.fast}).length,
  brief:rows.filter(function(r){return r.brief}).length,
  worst:worst,limit:CAP_CPS90,minDur:CAP_MIN90,rows:rows};}
function captionAuditMsg90(a){
 if(!a.ok)return 'مفيش كابشن ينتفحص — اكتب سكربت وجهّز المشاهد الأول.';
 if(!a.issues)return 'قراءة الكابشن مريحة ✅ '+a.cues+' مقطع، أسرعها '+
  a.worst.cps+' حرف/ثانية (الحد '+CAP_CPS90+') ومفيش مقطع أقصر من '+CAP_MIN90+'ث.';
 return 'الكابشن سريع على العين ⚠️ '+a.issues+' من '+a.cues+' مقطع فوق الحد — '+
  'الأسوأ مشهد '+a.worst.scene+' بسرعة '+a.worst.cps+' حرف/ثانية ('+
  a.worst.chars+' حرف في '+a.worst.dur+'ث). «أصلح سرعة القراءة» يمدّد المشاهد السريعة.';}
function auditCaptions90(){
 if(!lastScenes.length)$('mgScenes').click();
 var a=captionAudit90(lastScenes),msg=captionAuditMsg90(a);
 toast2(msg);
 var out=$('mgScenesOut');if(out)out.textContent=msg;
 a.msg=msg;return a;}
function fixCaptionReading90(){
 if(!lastScenes.length)$('mgScenes').click();
 if(!lastScenes.length)return {ok:false,msg:'اكتب سكربت الأول عشان نصلح قراءة الكابشن على مشاهد.'};
 var snap={},changed=0,capped=0;
 lastScenes.forEach(function(sc){
  var text=cueClean85(sc.capEff||sc.textEff||sc.text||'');
  if(!text)return;
  var rate=(+sc.capRate>0)?Math.max(0.8,Math.min(1.25,+sc.capRate)):1;
  var need=Math.ceil((text.length/((CAP_CPS90-1)*rate))*10)/10;
  var cur=+sc.dur||0;
  if(need<=cur+0.001)return;
  var k=dirKey(sc);
  snap[k]=dirStore[k]?JSON.parse(JSON.stringify(dirStore[k])):null;
  var entry=sanitizeDir(dirStore[k])||{};
  entry.dur=Math.min(15,need);
  if(need>15)capped++;
  var clean=sanitizeDir(entry);
  if(clean)dirStore[k]=clean;else delete dirStore[k];
  changed++;});
 if(!changed){
  var a0=captionAudit90(lastScenes);
  var m0=a0.issues?'لسه فيه مقاطع سريعة بس مدد مشاهدها عند السقف أو التمديد مش هيكفي — قصّر نص الكابشن نفسه.'
   :'قراءة الكابشن أصلًا مريحة — ما اتغيرش حاجة.';
  toast2(m0);return {ok:false,changed:0,msg:m0,audit:a0};}
 capReadUndo90=snap;
 var saved=saveDirector();
 applyDirector(lastScenes);renderDirector();
 var ub=$('mgCapReadUndo90');if(ub)ub.disabled=false;
 var a=captionAudit90(lastScenes);
 var msg='اتمددت مدة '+changed+' مشهد سريع الكابشن 📖 وبقت أسرع قراءة '+
  (a.worst?a.worst.cps:0)+' حرف/ثانية'+
  (capped?' ('+capped+' مشهد وقف عند سقف 15ث ولسه سريع — قصّر نصه)':'')+
  ' — التمديد يغيّر توقيت القصة، و«رجّع مدد القراءة» يلغيه.'+
  (saved?'':' ⚠️ الحفظ على الجهاز فشل (التخزين مليان) فالتعديل للجلسة دي بس.');
 toast2(msg);
 var out=$('mgScenesOut');if(out)out.textContent=msg;
 return {ok:true,changed:changed,capped:capped,saved:saved,msg:msg,audit:a};}
function capReadUndoDo90(){
 if(!capReadUndo90)return {ok:false,msg:'مفيش إصلاح قراءة يتراجع عنه — التراجع شغال بعد الإصلاح مباشرة بس.'};
 Object.keys(capReadUndo90).forEach(function(k){
  if(capReadUndo90[k])dirStore[k]=capReadUndo90[k];else delete dirStore[k];});
 capReadUndo90=null;
 saveDirector();
 if(lastScenes.length){applyDirector(lastScenes);renderDirector();}
 var ub=$('mgCapReadUndo90');if(ub)ub.disabled=true;
 var msg='رجعت مدد المشاهد لما قبل إصلاح القراءة ↩️';
 toast2(msg);
 return {ok:true,msg:msg};}
if($('mgCapAudit90'))$('mgCapAudit90').onclick=function(){auditCaptions90();};
if($('mgCapReadFix90'))$('mgCapReadFix90').onclick=function(){
 var r=fixCaptionReading90();if(!r.ok)toast2(r.msg);};
if($('mgCapReadUndo90'))$('mgCapReadUndo90').onclick=function(){
 var r=capReadUndoDo90();if(!r.ok)toast2(r.msg);};
$('mgStoryTpl').onclick=function(){
 if(!lastScenes.length)$('mgScenes').click();
 var tpl={app:'anim-studio-unified',template:'vertical-story-9x16',aspect:'9:16',width:1080,height:1920,
  safeZones:{tiktok:{top:.085,bottom:.145,right:.185}},
  caption:{style:vertCaption.style,size:vertCaption.size,pos:vertCaption.pos,karaoke:vertCaption.karaoke},scenes:lastScenes.map(function(s){return{dur:s.dur,caption:s.capEff||s.textEff||s.text,
   camera:s.cam||'auto',transition:s.trans||'fade',background:s.bg||'',pose:s.pose||'auto',hero:s.hero||'auto',music:s.musicEff||vertMusic.style,volume:vertMusic.vol,
   choice:s.choiceOn?{question:s.choice.q,options:[s.choice.a,s.choice.b],altNext:s.choice.alt,altNext2:s.choice.alt2||'',altNext3:s.choice.alt3||'',altBg:s.choice.altBg||'',altHero:s.choice.altHero||'',alt2Bg:s.choice.alt2Bg||'',alt2Hero:s.choice.alt2Hero||'',alt3Bg:s.choice.alt3Bg||'',alt3Hero:s.choice.alt3Hero||'',altCam:s.choice.altCam||'',altTrans:s.choice.altTrans||'',altPose:s.choice.altPose||'',altGesture:s.choice.altGesture||'',alt2Gesture:s.choice.alt2Gesture||'',alt3Gesture:s.choice.alt3Gesture||'',alt2Cam:s.choice.alt2Cam||'',alt2Trans:s.choice.alt2Trans||'',alt2Pose:s.choice.alt2Pose||'',alt3Cam:s.choice.alt3Cam||'',alt3Trans:s.choice.alt3Trans||'',alt3Pose:s.choice.alt3Pose||'',altDur:s.choice.altDur||0,altMusic:s.choice.altMusic||'',alt2Dur:s.choice.alt2Dur||0,alt2Music:s.choice.alt2Music||'',alt3Dur:s.choice.alt3Dur||0,alt3Music:s.choice.alt3Music||'',altCap:s.choice.altCap||'',alt2Cap:s.choice.alt2Cap||'',alt3Cap:s.choice.alt3Cap||'',pick:s.choice.pick}:null,branchAlt:!!s.branchAlt,branchDepth:s.branchDepth||0,bgEff:s.bg||'',heroEff:s.hero||'auto',camEff:s.cam||'auto',transEff:s.trans||'fade',poseEff:s.pose||'auto',gesture:s.gesture||'auto',gestureEff:s.gesture||'auto',durEff:s.dur,musicEff:s.musicEff||'',capEff:s.capEff||s.textEff||s.text,cap:s.cap||'',capOff:s.capOff||0,capRate:s.capRate||1}})};
 dl(new Blob([JSON.stringify(tpl,null,2)],{type:'application/json'}),'vertical-story-template.json');
 $('mgScenesOut').textContent='اتعمل قالب قصة عمودية 9:16 بـ'+lastScenes.length+' مشهد ومناطق أمان تيك توك وموسيقى «'+musicLabel()+'» وكابشن «'+captionLabel()+'»، ونزّل ملفه. استورده من شاشة المشاريع أو ابنِ عليه في المحرر.';
};
/* ===== رسم شخصية كودية ===== */
var CHARS=[{skin:'#f2c79b',hair:'#2b2118',shirt:'#2563eb',pants:'#1e3a5f',hijab:null},
{skin:'#f6cf9f',hair:'#4a2c14',shirt:'#db2777',pants:'#581c87',hijab:'#f9a8d4'},
{skin:'#f2c79b',hair:'#111827',shirt:'#16a34a',pants:'#365314',hijab:null},
{skin:'#d99e6a',hair:'#1f2937',shirt:'#0f766e',pants:'#111827',hijab:null},
{skin:'#e8b98a',hair:'#e5e7eb',shirt:'#92400e',pants:'#44403c',hijab:null},
{skin:'#f6cf9f',hair:'#3b0764',shirt:'#7c3aed',pants:'#312e81',hijab:'#c4b5fd'}];
function drawChar(c,x,y,s,ch,dir,step,pose,expr,talk){
 var P=pose||{armL:18,armR:-18,legL:8,legR:-8,head:0,lean:0,elbL:-22,elbR:22,kneeL:6,kneeR:-6};
 var sw=Math.sin(step)*22,front=(dir===0||dir===1||dir===7),back=(dir===3||dir===4||dir===5);
 c.save();c.translate(x,y);c.scale(s,s);c.rotate((P.lean||0)*Math.PI/180);
 c.lineCap='round';c.lineJoin='round';
 function seg(x1,y1,ang,len,w,col){var r=ang*Math.PI/180,x2=x1+Math.sin(r)*len,y2=y1+Math.cos(r)*len;
  c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();return[x2,y2]}
 function shade(hex,f){var n=parseInt(hex.slice(1),16),r=(n>>16)&255,g=(n>>8)&255,b=n&255;
  return 'rgb('+Math.round(r*f)+','+Math.round(g*f)+','+Math.round(b*f)+')'}
 var hipY=-52,shY=-96;
 /* legs: thigh + shin (knee joint) + shoe; walk flexes the swinging knee */
 [[-11,(P.legL||0)+(step?sw:0),(P.kneeL||0)+(step?Math.max(0,Math.sin(step+1.2))*38:0)],
  [11,(P.legR||0)-(step?sw:0),(P.kneeR||0)-(step?Math.max(0,Math.sin(step+Math.PI+1.2))*38:0)]].forEach(function(L){
  var knee=seg(L[0],hipY,L[1],27,14,ch.pants);
  var foot=seg(knee[0],knee[1],L[1]+L[2],25,11,shade(ch.pants,.82));
  c.fillStyle='#1f2937';c.beginPath();c.ellipse(foot[0]+3,foot[1]+1,10,5,0,0,7);c.fill();
  c.fillStyle='rgba(255,255,255,.85)';c.fillRect(foot[0]-6,foot[1]+3,18,3)});
 /* neck + torso with side shade, collar and belt */
 c.fillStyle=shade(ch.skin,.88);c.fillRect(-7,shY-16,14,18);
 var tg=c.createLinearGradient(-24,0,24,0);tg.addColorStop(0,shade(ch.shirt,1.12));tg.addColorStop(.55,ch.shirt);tg.addColorStop(1,shade(ch.shirt,.72));
 c.fillStyle=tg;c.beginPath();c.roundRect(-24,shY-8,48,58,16);c.fill();
 c.fillStyle=shade(ch.shirt,.6);c.beginPath();c.roundRect(-24,hipY-6,48,9,4);c.fill();
 c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=3;c.beginPath();c.arc(0,shY-6,10,Math.PI*.15,Math.PI*.85);c.stroke();
 /* arms: upper arm (sleeve) + forearm (skin, elbow joint) + hand */
 [[-25,(P.armL||0)-(step?sw*.7:0),(P.elbL!=null?P.elbL:-22)+(step?Math.sin(step)*14:0)],
  [25,(P.armR||0)+(step?sw*.7:0),(P.elbR!=null?P.elbR:22)-(step?Math.sin(step)*14:0)]].forEach(function(A){
  var elb=seg(A[0],shY+4,A[1],26,12,ch.shirt);
  var hand=seg(elb[0],elb[1],A[1]+A[2],24,9,ch.skin);
  c.fillStyle=ch.skin;c.beginPath();c.arc(hand[0],hand[1],6.5,0,7);c.fill()});
 c.save();c.translate(0,shY-34);c.rotate((P.head||0)*Math.PI/180);
 if(!back){c.fillStyle=ch.skin;[-27,27].forEach(function(dx){c.beginPath();c.arc(dx,2,6,0,7);c.fill()})}
 c.fillStyle=ch.skin;c.beginPath();c.arc(0,0,27,0,7);c.fill();
 if(ch.hijab){c.fillStyle=ch.hijab;c.beginPath();c.arc(0,-3,31,Math.PI*.95,Math.PI*2.05);c.fill();
  c.beginPath();c.roundRect(-31,-8,62,44,18);c.globalAlpha=.92;c.fill();c.globalAlpha=1;
  c.fillStyle=ch.skin;c.beginPath();c.ellipse(0,2,20,23,0,0,7);c.fill()}
 else{c.fillStyle=ch.hair;c.beginPath();c.arc(0,-7,27,Math.PI,0);c.fill();c.fillRect(-27,-9,54,8);
  c.beginPath();c.ellipse(0,-24,20,9,0,Math.PI,0);c.fill()}
 if(!back){var ex=dir===2?7:(dir===6?-7:0);
  c.fillStyle='rgba(244,114,182,.45)';[-16,16].forEach(function(dx){c.beginPath();c.arc(dx+ex,9,5,0,7);c.fill()});
  c.fillStyle='#111827';
  if(expr==='happy'){c.strokeStyle='#111827';c.lineWidth=3;[-10,10].forEach(function(dx){c.beginPath();c.arc(dx+ex,-1,5,Math.PI*1.1,Math.PI*1.9);c.stroke()})}
  else{[-10,10].forEach(function(dx){c.beginPath();c.arc(dx+ex,0,expr==='surprise'?4.4:3.2,0,7);c.fill()});
   c.strokeStyle=ch.hair;c.lineWidth=2.6;[-10,10].forEach(function(dx){c.beginPath();c.moveTo(dx+ex-5,-9+(expr==='sad'?3:0));c.lineTo(dx+ex+5,-9+(expr==='sad'?-2:0));c.stroke()})}
  c.strokeStyle='#9a3412';c.lineWidth=3;c.beginPath();
  if(talk){c.fillStyle='#7f1d1d';c.beginPath();c.ellipse(ex,13,6,talk,0,0,7);c.fill();
   c.fillStyle='#fda4af';c.beginPath();c.ellipse(ex,13+talk*.45,3.6,Math.max(1,talk*.35),0,0,7);c.fill()}
  else if(expr==='sad'){c.arc(ex,19,8,Math.PI*1.15,Math.PI*1.85);c.stroke()}
  else if(expr==='surprise'){c.beginPath();c.arc(ex,14,5,0,7);c.stroke()}
  else{c.arc(ex,9,9,Math.PI*.15,Math.PI*.85);c.stroke()}}
 c.restore();c.restore();
}

/* ===== جولة 4: إرسال ناتج مركز الدمج للمشهد الحالي كعنصر حقيقي =====
   البوز والسبرايت يُرسمان على خلفية شفافة حتى يندمجا في المشهد،
   ولقطة المؤثرات تذهب كما هي. الإضافة تمر بجسر المحرر نفسه
   (ميزانية صور + حفظ تلقائي + تراجع) فلا يُكسر حفظ أي تطبيق. */
function sendToScene(canvas,label,scale){
 if(!window.__animAddImage){toast2('المحرر لسه بيحمّل — جرّب بعد ثانية');return}
 var ok=false;
 try{ok=window.__animAddImage(canvas.toDataURL('image/png'),label,scale)}catch(e){ok=false}
 if(ok){$('mergeRoot').classList.remove('open');toast2('اتضاف للمشهد ✅ اسحبه لمكانه وحرّكه من تبويب الحركة')}
 else toast2('ما اتضافش — يمكن المشهد مليان عناصر أو الصورة كبيرة');
}
function transparentChar(draw){
 var cv=document.createElement('canvas');cv.width=420;cv.height=420;
 draw(cv.getContext('2d'));return cv;
}

/* ===== ٣) سبرايت 8 اتجاهات ===== */
var DIRS=['جنوب','جنوب شرق','شرق','شمال شرق','شمال','شمال غرب','غرب','جنوب غرب'];
var spr={dir:0,x:210,y:300,path:[],walking:false,step:0};
var sc=$('mgSprite'),sx=sc.getContext('2d');
function drawSprite(){
 sx.clearRect(0,0,420,420);
 var g=sx.createLinearGradient(0,0,0,420);g.addColorStop(0,'#7dd3fc');g.addColorStop(.62,'#bae6fd');g.addColorStop(.63,'#86efac');g.addColorStop(1,'#22c55e');
 sx.fillStyle=g;sx.fillRect(0,0,420,420);
 sx.fillStyle='rgba(255,255,255,.85)';[[70,60],[320,44],[210,86]].forEach(function(p){sx.beginPath();sx.ellipse(p[0],p[1],42,16,0,0,7);sx.fill()});
 if(spr.path.length){sx.strokeStyle='#db2777';sx.lineWidth=3;sx.setLineDash([7,6]);sx.beginPath();sx.moveTo(spr.x,spr.y);
  spr.path.forEach(function(p){sx.lineTo(p[0],p[1])});sx.stroke();sx.setLineDash([]);
  spr.path.forEach(function(p){sx.fillStyle='#db2777';sx.beginPath();sx.arc(p[0],p[1],6,0,7);sx.fill()})}
 sx.fillStyle='rgba(0,0,0,.22)';sx.beginPath();sx.ellipse(spr.x,spr.y+4,34,10,0,0,7);sx.fill();
 drawChar(sx,spr.x,spr.y,1.05,CHARS[+$('mgChar').value],spr.dir,spr.walking?spr.step:0,null,'happy',0);
 sx.fillStyle='#0f172a';sx.font='bold 17px sans-serif';sx.textAlign='center';
 sx.fillText('الاتجاه: '+DIRS[spr.dir],210,404);
}
DIRS.forEach(function(d,i){var b=document.createElement('button');b.className='mergeBtn2'+(i===0?' on':'');b.textContent=d;
 b.onclick=function(){spr.dir=i;[].forEach.call($('mgDirs').children,function(x){x.classList.remove('on')});b.classList.add('on');drawSprite()};
 $('mgDirs').appendChild(b)});
sc.addEventListener('pointerdown',function(e){var r=sc.getBoundingClientRect();
 spr.path.push([(e.clientX-r.left)*420/r.width,(e.clientY-r.top)*420/r.height]);drawSprite()});
$('mgChar').onchange=drawSprite;
$('mgWalk').onclick=function(){
 if(!spr.path.length){spr.path=[[90,150],[330,150],[330,320],[90,320],[210,210]]}
 spr.walking=true;var last=performance.now();
 (function tick(now){var dt=Math.min(.05,(now-last)/1000);last=now;
  if(!spr.path.length){spr.walking=false;spr.step=0;drawSprite();return}
  var p=spr.path[0],dx=p[0]-spr.x,dy=p[1]-spr.y,dist=Math.hypot(dx,dy);
  if(dist<5){spr.path.shift()}else{var ang=Math.atan2(dx,-dy);
   spr.dir=((Math.round(((Math.atan2(dx,dy)*180/Math.PI)+360)%360/45))%8);
   spr.x+=dx/dist*130*dt;spr.y+=dy/dist*130*dt;spr.step+=dt*11}
  drawSprite();requestAnimationFrame(tick)})(last);
};
$('mgSheet').onclick=function(){
 var sheet=document.createElement('canvas');sheet.width=8*140;sheet.height=4*180;var c=sheet.getContext('2d');
 for(var d=0;d<8;d++)for(var f=0;f<4;f++)drawChar(c,d*140+70,f*180+160,.92,CHARS[+$('mgChar').value],d,f*Math.PI/2,null,'happy',0);
 sheet.toBlob(function(b){dl(b,'sprite-8-directions.png');toast2('نزلت ورقة السبرايت 🖼️')});
};
$('mgSpriteAdd').onclick=function(){
 sendToScene(transparentChar(function(c){
  c.fillStyle='rgba(0,0,0,.22)';c.beginPath();c.ellipse(210,396,64,15,0,0,7);c.fill();
  drawChar(c,210,392,1.95,CHARS[+$('mgChar').value],spr.dir,spr.walking?spr.step:0,null,'happy',0);
 }),'شخصية سبرايت '+DIRS[spr.dir]);
};
drawSprite();
/* ===== ٤) مفاصل وبوزات ===== */
var POSES={'واقف':{armL:16,armR:-16,legL:7,legR:-7,head:0,lean:0,elbL:-20,elbR:20,kneeL:4,kneeR:-4},
'تلويح':{armL:14,armR:148,legL:7,legR:-7,head:-6,lean:3,elbL:-24,elbR:24,kneeL:4,kneeR:-4},
'هجوم':{armL:-70,armR:-115,legL:34,legR:-26,head:8,lean:14,elbL:-55,elbR:18,kneeL:-22,kneeR:30},
'تشجيع':{armL:-136,armR:136,legL:14,legR:-14,head:-8,lean:0,elbL:-24,elbR:24,kneeL:6,kneeR:-6},
'تسلق':{armL:140,armR:-60,legL:48,legR:-18,head:-12,lean:8,elbL:48,elbR:-70,kneeL:-52,kneeR:14},
'سقوط':{armL:120,armR:-130,legL:55,legR:-45,head:18,lean:38,elbL:40,elbR:-44,kneeL:-38,kneeR:42},
'رقص':{armL:95,armR:-35,legL:26,legR:-8,head:-10,lean:-8,elbL:64,elbR:-58,kneeL:-30,kneeR:10},
'جري':{armL:-55,armR:55,legL:52,legR:-48,head:6,lean:16,elbL:-72,elbR:72,kneeL:-64,kneeR:58}};
var joint=Object.assign({},POSES['واقف']),expr='happy',talkAmp=0,jointChar=1;
var poseA=Object.assign({},POSES['واقف']),poseB=Object.assign({},POSES['تشجيع']);
try{var savedJoint=JSON.parse(localStorage.getItem('animstudio_joint_v1')||'null');
 if(savedJoint){if(savedJoint.joint)joint=Object.assign({},POSES['واقف'],savedJoint.joint);
  if(savedJoint.poseA)poseA=Object.assign({},POSES['واقف'],savedJoint.poseA);
  if(savedJoint.poseB)poseB=Object.assign({},POSES['واقف'],savedJoint.poseB);
  if(savedJoint.expr)expr=savedJoint.expr;
  if(typeof savedJoint.jointChar==='number')jointChar=Math.max(0,Math.min(CHARS.length-1,savedJoint.jointChar));}}catch(e){}
function saveJoint(){try{localStorage.setItem('animstudio_joint_v1',
 JSON.stringify({joint:joint,poseA:poseA,poseB:poseB,expr:expr,jointChar:jointChar}))}catch(e){}}
var jc=$('mgJoint'),jx=jc.getContext('2d');
var SLIDERS=[['armL','ذراع شمال',-180,180],['armR','ذراع يمين',-180,180],
['elbL','كوع شمال',-150,150],['elbR','كوع يمين',-150,150],
['legL','رجل شمال',-90,90],['legR','رجل يمين',-90,90],
['kneeL','ركبة شمال',-130,130],['kneeR','ركبة يمين',-130,130],
['head','رأس',-45,45],['lean','ميل الجسم',-45,45]];
SLIDERS.forEach(function(s){var row=document.createElement('label');row.className='mergeSl';
 row.innerHTML='<span>'+s[1]+'</span><input type="range" min="'+s[2]+'" max="'+s[3]+'" value="'+joint[s[0]]+'" data-j="'+s[0]+'"><b>'+joint[s[0]]+'°</b>';
 row.querySelector('input').oninput=function(e){joint[s[0]]=+e.target.value;row.querySelector('b').textContent=e.target.value+'°';drawJoint();saveJoint()};
 $('mgSliders').appendChild(row)});
function syncSliders(){[].forEach.call(document.querySelectorAll('[data-j]'),function(inp){
 inp.value=joint[inp.dataset.j];inp.parentElement.querySelector('b').textContent=joint[inp.dataset.j]+'°'})}
function drawJoint(){
 jx.clearRect(0,0,420,420);
 var g=jx.createLinearGradient(0,0,0,420);g.addColorStop(0,'#312e81');g.addColorStop(.7,'#7c3aed');g.addColorStop(.71,'#1e1b4b');g.addColorStop(1,'#111827');
 jx.fillStyle=g;jx.fillRect(0,0,420,420);
 jx.fillStyle='rgba(255,255,255,.9)';for(var i=0;i<40;i++){jx.fillRect((i*97)%420,(i*57)%250,2,2)}
 jx.fillStyle='rgba(0,0,0,.3)';jx.beginPath();jx.ellipse(210,356,72,16,0,0,7);jx.fill();
 drawChar(jx,210,350,1.55,CHARS[jointChar],0,0,joint,expr,talkAmp);
}
Object.keys(POSES).forEach(function(name){var b=document.createElement('button');b.className='mergeBtn2';b.textContent=name;
 b.onclick=function(){joint=Object.assign({},POSES[name]);syncSliders();drawJoint();saveJoint()};$('mgPoses').appendChild(b)});
['happy:😊 سعيد','sad:😢 حزين','surprise:😲 متفاجئ','neutral:😐 عادي'].forEach(function(x){
 var p=x.split(':'),b=document.createElement('button');b.className='mergeBtn2';b.textContent=p[1];
 b.onclick=function(){expr=p[0];drawJoint();saveJoint()};$('mgPoses').appendChild(b)});
/* اختيار شخصية محرر المفاصل (كان ثابتًا على شخصية واحدة) */
['ولد','بنت','طفل','راجل','عجوز','ست'].forEach(function(nm,i){
 var b=document.createElement('button');b.className='mergeBtn2'+(i===jointChar?' on':'');
 b.textContent='👤 '+nm;b.dataset.jchar=i;
 b.onclick=function(){jointChar=i;
  [].forEach.call(document.querySelectorAll('[data-jchar]'),function(x){x.classList.toggle('on',+x.dataset.jchar===i)});
  drawJoint();saveJoint()};
 $('mgPoses').appendChild(b)});
$('mgTalk').onclick=function(){var t0=performance.now();
 (function tick(now){var t=(now-t0)/1000;talkAmp=t<2.4?Math.abs(Math.sin(t*16))*7:0;drawJoint();
  if(t<2.4)requestAnimationFrame(tick)})(t0);
 try{var u=new SpeechSynthesisUtterance('أهلًا بيك في استوديو الأنيميشن الموحد');u.lang='ar-EG';speechSynthesis.speak(u)}catch(e){}};
/* ===== جولة 5: حركة بين بوزين (كي-فريم أ ← ب) ===== */
var posePlaying=false;
function poseOut(m){var o=$('mgPoseOut');if(o)o.textContent=m}
function lerpPose(a,b,t){var o={};Object.keys(b).forEach(function(k){o[k]=(a[k]||0)+((b[k]||0)-(a[k]||0))*t});return o}
function playPoseAB(done){
 if(posePlaying)return;posePlaying=true;
 var t0=performance.now(),dur=1600;
 (function tick(now){var p=Math.min(1,(now-t0)/dur);
  var e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2; /* easeInOut */
  joint=lerpPose(poseA,poseB,e);
  talkAmp=Math.abs(Math.sin(p*Math.PI*7))*6*(p<1?1:0);
  drawJoint();
  if(p<1)requestAnimationFrame(tick);
  else{posePlaying=false;talkAmp=0;joint=Object.assign({},poseB);syncSliders();drawJoint();
   saveJoint();
   poseOut('خلصت الحركة من بوز «أ» لبوز «ب» ✅ غيّر أي بوز واحفظه من جديد أو نزّل الحركة فيديو.');
   if(done)done()}})(t0);
}
$('mgPoseA').onclick=function(){poseA=Object.assign({},joint);saveJoint();poseOut('اتحفظ بوز «أ» الحالي ✅ دلوقتي اعمل بوز تاني واحفظه «ب».')};
$('mgPoseB').onclick=function(){poseB=Object.assign({},joint);saveJoint();poseOut('اتحفظ بوز «ب» الحالي ✅ اضغط «حرّك بين البوزين».')};
$('mgPosePlay').onclick=function(){playPoseAB()};
$('mgPoseVid').onclick=function(){
 if(!jc.captureStream||!window.MediaRecorder){poseOut('تسجيل الفيديو غير مدعوم في هذا المتصفح؛ جرّب كروم حديث.');return}
 var mime=['video/mp4','video/webm;codecs=vp9','video/webm'].filter(function(m){try{return MediaRecorder.isTypeSupported(m)}catch(e){return false}})[0];
 var rec=new MediaRecorder(jc.captureStream(30),mime?{mimeType:mime,videoBitsPerSecond:5000000}:undefined),chunks=[];
 rec.ondataavailable=function(e){if(e.data.size)chunks.push(e.data)};
 rec.onstop=function(){var ext=(rec.mimeType||'').indexOf('mp4')>=0?'mp4':'webm';
  dl(new Blob(chunks,{type:rec.mimeType}),'pose-motion.'+ext);
  poseOut('نزّل فيديو الحركة بين البوزين بصيغة '+ext.toUpperCase()+' 🎞️')};
 rec.start();poseOut('بيسجل الحركة بين البوزين…');
 playPoseAB(function(){setTimeout(function(){if(rec.state!=='inactive')rec.stop()},350)});
};
$('mgJointPng').onclick=function(){jc.toBlob(function(b){dl(b,'joint-pose.png');toast2('نزل البوز 🖼️')})};
$('mgJointAdd').onclick=function(){
 sendToScene(transparentChar(function(c){
  c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.ellipse(210,396,84,17,0,0,7);c.fill();
  drawChar(c,210,392,1.95,CHARS[jointChar],0,0,joint,expr,talkAmp);
 }),'بوز مفصلي');
};
drawJoint();
/* ===== ٥) مؤثرات ===== */
var fxMode='stars',fxT=0,fxRun=false;
var fc=$('mgFx'),fx=fc.getContext('2d');
var FX=[['rain','🌧️ مطر'],['snow','❄️ ثلج'],['fire','🔥 نار وجمر'],['stars','✨ نجوم'],['bubbles','🫧 فقاعات'],
['sunset','🌅 غروب'],['night','🌙 ليل'],['cine','🎬 سينمائي']];
FX.forEach(function(m){var b=document.createElement('button');b.className='mergeBtn2'+(m[0]==='stars'?' on':'');b.textContent=m[1];
 b.onclick=function(){fxMode=m[0];[].forEach.call($('mgFxBtns').children,function(x){x.classList.remove('on')});b.classList.add('on');startFx()};
 $('mgFxBtns').appendChild(b)});
function drawFx(){
 fxT+=1/60;var W=420,H=560;
 var skies={rain:['#334155','#64748b'],snow:['#93c5fd','#e0f2fe'],fire:['#1c0a00','#7c2d12'],stars:['#020617','#312e81'],
  bubbles:['#075985','#38bdf8'],sunset:['#7c2d12','#f59e0b'],night:['#020617','#1e293b'],cine:['#111827','#374151']};
 var sk=skies[fxMode]||skies.stars,g=fx.createLinearGradient(0,0,0,H);g.addColorStop(0,sk[0]);g.addColorStop(1,sk[1]);
 fx.fillStyle=g;fx.fillRect(0,0,W,H);
 if(fxMode==='sunset'||fxMode==='cine'){fx.fillStyle='#fde68a';fx.beginPath();fx.arc(210,330,64,0,7);fx.fill()}
 if(fxMode==='night'||fxMode==='stars'){fx.fillStyle='#fef9c3';fx.beginPath();fx.arc(340,86,34,0,7);fx.fill();
  fx.fillStyle=sk[0];fx.beginPath();fx.arc(326,76,30,0,7);fx.fill()}
 fx.fillStyle='rgba(2,6,23,.88)';
 fx.beginPath();fx.moveTo(0,470);fx.lineTo(90,390);fx.lineTo(180,450);fx.lineTo(280,380);fx.lineTo(420,460);fx.lineTo(420,560);fx.lineTo(0,560);fx.fill();
 var zoom=1+Math.sin(fxT*.7)*.035,shake=fxMode==='cine'?Math.sin(fxT*22)*1.6:0;
 fx.save();fx.translate(210+shake,470);fx.scale(zoom,zoom);fx.translate(-210,-470);
 drawChar(fx,210,468,1.5,CHARS[0],0,0,POSES['تشجيع'],'happy',0);fx.restore();
 for(var i=0;i<90;i++){var seed=i*137.5,x=(seed+fxT*(fxMode==='rain'?260:fxMode==='fire'?24:38))%460-20;
  var y=fxMode==='fire'||fxMode==='bubbles'?560-((seed*3+fxT*(fxMode==='fire'?150:70))%580):((seed*3+fxT*(fxMode==='rain'?520:90))%580)-10;
  if(fxMode==='rain'){fx.strokeStyle='rgba(191,219,254,.75)';fx.lineWidth=2;fx.beginPath();fx.moveTo(x,y);fx.lineTo(x-7,y+24);fx.stroke()}
  else if(fxMode==='snow'||fxMode==='stars'||fxMode==='night'){fx.fillStyle='rgba(255,255,255,.92)';fx.beginPath();fx.arc(x,y,fxMode==='snow'?3.4:2,0,7);fx.fill()}
  else if(fxMode==='fire'){fx.fillStyle=i%3?'rgba(249,115,22,.9)':'rgba(253,224,71,.95)';fx.beginPath();fx.arc(x,y,3+(i%4),0,7);fx.fill()}
  else if(fxMode==='bubbles'){fx.strokeStyle='rgba(224,242,254,.85)';fx.lineWidth=2;fx.beginPath();fx.arc(x,y,5+(i%9),0,7);fx.stroke()}
  else{fx.fillStyle='rgba(253,230,138,.75)';fx.beginPath();fx.arc(x,y,2.4,0,7);fx.fill()}}
 if(fxMode==='cine'){fx.fillStyle='#000';fx.fillRect(0,0,W,54);fx.fillRect(0,H-54,W,54);
  var v=fx.createRadialGradient(210,280,150,210,280,430);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.55)');
  fx.fillStyle=v;fx.fillRect(0,0,W,H)}
 fx.fillStyle='#fff';fx.font='bold 20px sans-serif';fx.textAlign='center';
 fx.fillText('استوديو الأنيميشن الموحد',210,fxMode==='cine'?92:42);
}
var reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
function fxWanted(){return $('mergeRoot').classList.contains('open')&&!document.hidden&&!reduceMotion}
function startFx(){drawFx();if(fxRun||!fxWanted())return;fxRun=true;(function loop(){if(!fxWanted()){fxRun=false;return}drawFx();requestAnimationFrame(loop)})()}
new MutationObserver(function(){if(fxWanted())startFx()}).observe($('mergeRoot'),{attributes:true,attributeFilter:['class']});
document.addEventListener('visibilitychange',function(){if(fxWanted())startFx()});
drawFx();
$('mgFxPng').onclick=function(){fc.toBlob(function(b){dl(b,'fx-scene.png');toast2('نزلت لقطة المؤثرات 🖼️')})};
$('mgFxAdd').onclick=function(){drawFx();sendToScene(fc,'لقطة مؤثرات',3.4)};
$('mgFxVid').onclick=function(){
 if(!fc.captureStream||!window.MediaRecorder){$('mgFxOut').textContent='تسجيل الفيديو من اللوحة غير مدعوم في هذا المتصفح؛ استخدم تصدير MP4 من المحرر.';return}
 var mime=['video/mp4','video/webm;codecs=vp9','video/webm'].filter(function(m){try{return MediaRecorder.isTypeSupported(m)}catch(e){return false}})[0];
 var rec=new MediaRecorder(fc.captureStream(30),mime?{mimeType:mime}:undefined),chunks=[];
 rec.ondataavailable=function(e){if(e.data.size)chunks.push(e.data)};
 rec.onstop=function(){var ext=(rec.mimeType||'').indexOf('mp4')>=0?'mp4':'webm';
  dl(new Blob(chunks,{type:rec.mimeType}),'fx-scene.'+ext);
  $('mgFxOut').textContent='اتسجل فيديو مؤثرات 4 ثوانٍ بصيغة '+ext.toUpperCase()+' ونزّل.'};
 rec.start();$('mgFxOut').textContent='بيسجل 4 ثوانٍ…';setTimeout(function(){rec.stop()},4000);
};

/* ===== ٢ب) خط إنتاج قصة عمودية 9:16: معاينة + تصدير فيديو ===== */
var VBG=['assets/art/bg-street-eg.webp','assets/art/bg-living-room.webp','assets/art/bg-garden.webp',
 'assets/art/bg-library.webp','assets/art/bg-city-night.webp','assets/art/bg-cafe.webp'];
var vImgs={},vPlaying=false;
/* جولة 9: بطل القصة العمودية قابل للاختيار من ٨ شخصيات مرسومة،
   مرساة فم ولون بشرة وعرض فم مضبوطة لكل بطل، والاختيار محفوظ على
   الجهاز. أوضاع البطل المختار فقط تُحمَّل (كسول) فلا يثقل الفتح. */
/* جولة 25: مراسي الفم أُعيد قياسها على شبكة إحداثيات فوق صور الوقوف
   نفسها — كانت أعلى من الفم الحقيقي بـ٠٫٠٣–٠٫٠٧٥ عند ٦ من ٨ أبطال
   (فم الكلام كان يُرسم على الأنف/الخد)، وأُضيفت مراسي عين لكل بطل
   [عين يسرى، عين يمنى، ارتفاع، نصف عرض] لرمش طبيعي. */
/* جولة 26: مراسي مطلقة لكل وضع (مشي/تلويح/قفز) مقاسة على شبكة
   إحداثيات فوق صور كل بطل، بدل إزاحات dx/dy النسبية غير المقاسة:
   كان فم القفز عند البطل الخارق/الفرعون/الملكة/الدكتور أعلى من الفم
   الحقيقي بـ٠٫٠٣–٠٫١١٥ (يُرسم على الأنف/الجبين) والرمش على الحواجب. */
var HEROES={kid:{label:'🧒 ولد',mouth:[.50,.270],eyes:[.37,.63,.190,.060],mw:.115,skin:'#e79a63',poses:{walk:{mouth:[0.610,0.262],eyes:[0.515,0.695,0.178,0.058]},wave:{mouth:[0.615,0.268],eyes:[0.488,0.732,0.185,0.065]},jump:{mouth:[0.508,0.285],eyes:[0.405,0.597,0.192,0.061]}}},
 man:{label:'🧑 راجل',mouth:[.50,.205],eyes:[.37,.58,.135,.045],mw:.055,skin:'#e8a06a',poses:{walk:{mouth:[0.405,0.196],eyes:[0.340,0.485,0.133,0.046]},wave:{mouth:[0.600,0.215],eyes:[0.525,0.675,0.143,0.048]},jump:{mouth:[0.495,0.247],eyes:[0.415,0.555,0.174,0.045]}}},
 woman:{label:'👩 ست',mouth:[.50,.175],eyes:[.42,.59,.120,.042],mw:.050,skin:'#f0b183',poses:{walk:{mouth:[0.631,0.182],eyes:[0.588,0.688,0.121,0.035]},wave:{mouth:[0.566,0.189],eyes:[0.510,0.628,0.134,0.038]},jump:{mouth:[0.500,0.230],eyes:[0.448,0.552,0.176,0.035]}}},
 grandma:{label:'👵 جدة',mouth:[.50,.225],eyes:[.38,.60,.165,.050],mw:.060,skin:'#eebd93',poses:{walk:{mouth:[0.588,0.226],eyes:[0.493,0.667,0.154,0.056]},wave:{mouth:[0.388,0.232],eyes:[0.302,0.475,0.160,0.055]},jump:{mouth:[0.415,0.238],eyes:[0.330,0.473,0.162,0.046]}}},
 hero:{label:'🦸 بطل خارق',mouth:[.50,.175],eyes:[.42,.55,.125,.042],mw:.050,skin:'#e8a06a',poses:{walk:{mouth:[0.595,0.198],eyes:[0.528,0.645,0.146,0.037]},wave:{mouth:[0.528,0.210],eyes:[0.472,0.574,0.156,0.035]},jump:{mouth:[0.462,0.298],eyes:[0.408,0.538,0.242,0.042]}}},
 pharaoh:{label:'👑 فرعون',mouth:[.50,.195],eyes:[.40,.56,.140,.044],mw:.055,skin:'#d99e6a',iris:'#3f7d5a',poses:{walk:{mouth:[0.620,0.215],eyes:[0.540,0.675,0.149,0.043]},wave:{mouth:[0.375,0.238],eyes:[0.287,0.460,0.163,0.055]},jump:{mouth:[0.478,0.322],eyes:[0.405,0.545,0.242,0.045]}}},
 queen:{label:'👸 ملكة',mouth:[.54,.275],eyes:[.43,.65,.225,.052],mw:.050,skin:'#eebd93',poses:{walk:{mouth:[0.572,0.278],eyes:[0.488,0.650,0.215,0.052]},wave:{mouth:[0.527,0.262],eyes:[0.450,0.602,0.208,0.049]},jump:{mouth:[0.540,0.306],eyes:[0.466,0.603,0.242,0.044]}}},
 doctor:{label:'🩺 دكتور',mouth:[.50,.255],eyes:[.35,.63,.180,.060],mw:.070,skin:'#e8a06a',poses:{walk:{mouth:[0.595,0.262],eyes:[0.480,0.702,0.184,0.065]},wave:{mouth:[0.520,0.265],eyes:[0.400,0.640,0.185,0.065]},jump:{mouth:[0.498,0.278],eyes:[0.398,0.582,0.195,0.059]}}}};
function heroAnchor(hero,pose){var a=hero&&hero.poses&&hero.poses[pose];return a||{mouth:hero.mouth,eyes:hero.eyes}}
var vertHero='kid';
try{var vh=localStorage.getItem('animstudio_vert_hero_v1');if(vh&&HEROES[vh])vertHero=vh}catch(e){}
/* جولة 47: صورة فشل تحميلها لا تبقى عالقة في vImgs للأبد — تُحذف
   وتُعاد محاولتها مرتين بتأخير، فلا يختفي بطل/خلفية طول الجلسة
   بسبب هزة شبكة واحدة. */
var _artRetry47={};
function loadArt47(f,t){
 if(!f||vImgs[f])return vImgs[f];
 var im=new Image();
 im.onload=function(){delete _artRetry47[f];
  if(!vPlaying&&lastScenes.length)drawVert($('mgVert').getContext('2d'),540,960,lastScenes,t==null?0.1:t)};
 im.onerror=function(){if(vImgs[f]===im)delete vImgs[f];
  var n=(_artRetry47[f]||0)+1;_artRetry47[f]=n;
  if(n<=2)setTimeout(function(){loadArt47(f,t)},1200*n)};
 im.src=f;vImgs[f]=im;return im}
function loadHeroPoses(heroId){var hid=HEROES[heroId]?heroId:vertHero;
 ['stand','walk','wave','jump'].forEach(function(p){
  loadArt47('assets/art/char-'+hid+'-'+p+'.webp',0.1)})}
function setVertHero(id){if(!HEROES[id])return false;vertHero=id;
 try{localStorage.setItem('animstudio_vert_hero_v1',id)}catch(e){}
 loadHeroPoses();
 [].forEach.call(document.querySelectorAll('[data-hero]'),function(b){b.classList.toggle('on',b.dataset.hero===id)});
 if(lastScenes.length)drawVert($('mgVert').getContext('2d'),540,960,lastScenes,0.1);
 return true}
Object.keys(HEROES).forEach(function(id){var b=document.createElement('button');
 b.className='mergeBtn2'+(id===vertHero?' on':'');b.textContent=HEROES[id].label;b.dataset.hero=id;
 b.setAttribute('aria-label','بطل القصة: '+HEROES[id].label);
 b.onclick=function(){setVertHero(id);voiceOut('بطل القصة العمودية دلوقتي: '+HEROES[id].label+' — هيظهر في المعاينة والتصدير وفمه هيتحرك مع التعليق.')};
 $('mgHeroes').appendChild(b)});
loadHeroPoses();
/* جولة 10: الخلفيات تُحمَّل كسولًا عند الحاجة فقط (كانت 6 خلفيات ~600KB
   تُحمَّل كلها عند فتح مركز الدمج) — فتح أخف وبيانات موبايل أقل. */
function ensureBg(f){loadArt47(f,vertPreviewT())}
function vertPreviewT(){var acc=0;for(var i=0;i<Math.min(dirScene,lastScenes.length);i++)acc+=lastScenes[i].dur;var d=lastScenes[dirScene]?lastScenes[dirScene].dur:1;return acc+Math.min(.55,d*.6)}
/* ===== جولة 10: مخرج المشاهد العمودية =====
   لكل مشهد: خلفية من مكتبة الـ41 ببحث عربي، حركة كاميرا، انتقال،
   وضع بطل، ومدة قابلة للضبط. الاختيارات محفوظة على الجهاز وتُستعاد
   عند إعادة بناء نفس السكربت، والقيم التالفة/المستحيلة تُطهَّر. */
var BG_LIB=[['bg-street-eg','حارة مصرية'],['bg-old-cairo','القاهرة القديمة'],['bg-ancient-market','سوق قديم'],
['bg-market','سوق'],['bg-living-room','غرفة معيشة'],['bg-kids-bedroom','غرفة أطفال'],['bg-garden','حديقة'],
['bg-library','مكتبة'],['bg-city-night','مدينة ليلًا'],['bg-city-day','مدينة نهارًا'],['bg-cafe','مقهى'],
['bg-school','مدرسة'],['bg-schoolyard','فناء مدرسة'],['bg-classroom','فصل دراسي'],['bg-beach','شاطئ'],
['bg-nile','النيل'],['bg-nile-boat','مركب في النيل'],['bg-pyramid-in','داخل هرم'],['bg-temple','معبد'],
['bg-tomb','مقبرة فرعونية'],['bg-desert','صحراء'],['bg-forest','غابة'],['bg-farm','مزرعة'],
['bg-ramadan','رمضان'],['bg-eid','عيد'],['bg-birthday-party','حفلة عيد ميلاد'],['bg-hospital','مستشفى'],
['bg-office','مكتب'],['bg-gym','صالة رياضة'],['bg-stadium','استاد'],['bg-station','محطة'],
['bg-sunset','غروب'],['bg-rain','مطر'],['bg-space','فضاء'],['bg-space-station','محطة فضاء'],
['bg-moon-surface','سطح القمر'],['bg-planet-bg','كوكب'],['bg-underwater','تحت الماء'],
['bg-seabed','قاع البحر'],['bg-reef','شعاب مرجانية'],['bg-shipwreck','حطام سفينة']];
var CAMS=[['auto','🎥 كاميرا تلقائية'],['zoom-in','🔍 زوم للداخل'],['zoom-out','🔎 زوم للخارج'],
['pan-r','➡️ بان يمين'],['pan-l','⬅️ بان شمال'],['static','⏸️ ثابتة']];
var TRANS=[['fade','🌫️ تلاشي'],['slide','↔️ انزلاق'],['zoom','🌀 زوم دخول'],['none','🚫 بلا انتقال']];
var POSE_OV=[['auto','🤖 وضع تلقائي'],['stand','🧍 وقوف'],['walk','🚶 مشي'],['wave','👋 تلويح'],['jump','🦘 قفز']];
/* جولة 44: إيماءات يد مصوّرة للبطل — إشارة/تلويح/إبهام/تصفيق تُرسم
   فوق صورة البطل متزامنة مع الكلام، تلقائيًا حسب المشهد أو باختيار
   المخرج لكل مشهد ولمشهدي الفرع. */
var GESTURES=[['auto','🤖 إيماءة تلقائية'],['point','☝️ إشارة'],['wave','👋 يد تلوّح'],['thumb','👍 إبهام'],['clap','👏 تصفيق'],['wow','😲 دهشة'],['sad','😢 حزن'],['think','🤔 تفكير'],['angry','😡 غضب'],['fear','😱 خوف'],['love','❤️ حب'],['laugh','😂 ضحك'],['yawn','🥱 تثاؤب'],['cry','😭 بكاء'],['win','🏆 فوز'],['shrug','🤷 حيرة'],['dua','🤲 دعاء'],['salam','🙏 سلام وشكر'],['stop','✋ توقف'],['beckon','🫴 تعال'],['self','🫵 أنا'],['listen','👂 اسمعني'],['ok','👌 تمام'],['letsgo','🏃 يلا بينا'],['nono','🙅 لا لا'],['idea','💡 وجدتها'],['hug','🫂 حضن'],['sorry','🙇 اعتذار'],['please','🫴 من فضلك'],['bravo','👍👍 برافو'],['calm','👐 اهدى'],['whisper','🤫 وشوش'],['warn','⚠️ خد بالك'],['wait','⏳ استنى'],['count','🔢 عدّ معايا'],['focus','🎯 ركّز معايا'],['sleep','🌙 تصبح على خير'],['strong','💪 أنا قوي'],['cold','🥶 بردان'],['thirsty','🥤 عطشان'],['hungry','🍽️ جعان'],['sick','🤒 عيان'],['tired','😮‍💨 تعبان'],['hot','🥵 حرّان'],['sleepy','😪 نعسان'],['makeup','🤝 صلح'],['dance','💃 رقص وغنا'],['read','📖 قراءة'],['ball','⚽ لعب بالكرة'],['paint','🎨 رسم وتلوين'],['wash','🧼 غسل اليدين'],['eat','🥪 أكل وشرب'],['wake','🌅 استيقاظ وتمدد'],['brush','🪥 تنظيف الأسنان'],['dress','👕 لبس الهدوم'],['bag','🎒 شنطة المدرسة'],['bus','🚌 ركوب الأتوبيس'],['school','🏫 الوصول للمدرسة'],['raise','🙋 رفع اليد للإجابة'],['write','✏️ الكتابة والواجب'],['recess','🛝 اللعب في الفسحة'],['home','🏠 العودة للبيت'],['dinner','🍲 العشاء مع العيلة'],['story','🌙 حكاية قبل النوم'],['pajama','🛌 لبس البيجامة'],['lights','💡 طفي النور'],['eyes','😴 غمّض عينك'],['openeyes','👀 افتح عينك'],['facewash','🚰 اغسل وشك'],['hair','🪮 سرّح شعرك'],['shoes','👟 البس حذاءك'],['door','🚪 افتح الباب'],['walk','🚶 امشِ للمدرسة'],['cross','🚸 عدّي الشارع بأمان'],['queue','🧍 قف في الطابور'],['hangbag','🎒 علّق شنطتك'],['sit','🪑 اقعد على الكرسي'],['notebook','📓 طلّع كراستك'],['lesson','✍️ اكتب الدرس'],['review','🔁 راجع درسك'],['solve','🧮 حل التمرين'],['openbook','📚 افتح الكتاب'],['closebook','📕 اقفل الكتاب'],['packbook','🎒 حط الكتاب في الشنطة'],['wearbag','🎒 البس الشنطة'],['closedoor','🚪 اقفل باب الفصل'],['closewindow','🪟 اقفل الشباك'],['eraseboard','🧽 امسح السبورة'],['distribute','📚 وزّع الكراسات'],['collect','📥 اجمع الكراسات'],['openbag','🎒 افتح الشنطة'],['closebag','🔒 اقفل الشنطة'],['leaveclass','🚪 يلا نخرج من الفصل'],['waitfriend','🧑‍🤝‍🧑 استنى صاحبك'],['holdhand','🤝 امسك إيد صاحبك'],['greetfriend','👋 سلّم على صاحبك'],['playfriend','⚽ العب مع صاحبك'],['laughfriend','🤣 اضحك مع صاحبك'],['encouragefriend','💪 شجّع صاحبك'],['helpfriend','🤲 ساعد صاحبك'],['sharefriend','🎁 شارك صاحبك'],['listenfriend','🧏 اسمع صاحبك'],['apologizefriend','🫶 اعتذر لصاحبك'],['farewellfriend','👋 ودّع صاحبك'],['reconcilefriend','🤝 صالح صاحبك'],['visitfriend','🏠 زار صاحبك'],['thankfriend','🌹 اشكر صاحبك'],['celebratefriend','🎉 احتفل مع صاحبك'],['surprisefriend','🎁 فاجئ صاحبك'],['singfriend','🎤 غنّي مع صاحبك'],['drawfriend','🎨 ارسم مع صاحبك'],['readfriend','📚 اقرأ مع صاحبك'],['cookfriend','🍲 اطبخ مع صاحبك'],['plantfriend','🌱 ازرع مع صاحبك'],['studyfriend','📚 ذاكر مع صاحبك'],['bikefriend','🚲 اركب عجلة مع صاحبك'],['swimfriend','🏊 اسبح مع صاحبك'],['chessfriend','♟️ العب شطرنج مع صاحبك'],['dominofriend','🁢 العب دومينو مع صاحبك'],['puzzlefriend','🧩 العب بازل مع صاحبك'],['moviefriend','🎬 اتفرج على فيلم مع صاحبك'],['fishingfriend','🎣 اصطاد سمك مع صاحبك'],['kitefriend','🪁 طيّر طيارة ورق مع صاحبك'],['blocksfriend','🧱 ابنِ برج مكعبات مع صاحبك'],['sandfriend','🏖️ اعمل بيت رمل مع صاحبك'],['hidefriend','🙈 العب استغماية مع صاحبك'],['ropefriend','🪢 العب نط الحبل مع صاحبك'],['none','🚫 بلا إيماءة']];
/* جولة 93: جسيمات جوّية لكل مشهد — كانت المؤثرات محبوسة في لوحة
   منفصلة والقصة العمودية بلا جو: مشهد مطر أو ليل أو تحت الماء
   يبدو صورة ثابتة. الآن طبقة جسيمات بعمق ثلاثي (قريب أكبر وأسرع
   وأوضح، بعيد أصغر وأبطأ وأبهت) تُختار لكل مشهد من المخرج وتُحفظ
   معه، حتمية في زمن القصة فتتطابق المعاينة والتصدير إطارًا
   بإطار، وتتلاشى عند طرفي المشهد فلا تقفز عند القطع، وتُرسم فوق
   البطل وتحت الكابشن فتبقى القراءة واضحة. الافتراضي «بلا» فلا
   يتغير أي مشهد قديم، وتقليل الحركة يطفئها. */
var AMBIENT93=[['none','🚫 بلا جو'],['rain','🌧️ مطر'],['snow','❄️ ثلج'],
['stars','✨ نجوم تلمع'],['fireflies','🪲 يراعات'],['bubbles','🫧 فقاعات'],['embers','🔥 جمر صاعد']];
/* جولة 94: إضاءة وتدرّج لوني لكل مشهد — كانت كل المشاهد بنفس
   إضاءة الخلفية الخام: مشهد الليل كالنهار، والذكريات كالحاضر،
   فلا مزاج بصري يفرّق مشهدًا عن مشهد. الآن درجة إضاءة سينمائية
   تُختار لكل مشهد من المخرج وتُحفظ معه: ذهبي دافئ، بارد، ليل
   أزرق معتم، ألوان نابضة، أبيض وأسود — بمزج لوني حقيقي
   (overlay/multiply/color/saturation) وتوهّج علوي وفينييت
   حواف، تُرسم فوق البطل والجو وتحت الكابشن فتبقى القراءة
   واضحة، وتتلاشى عند طرفي المشهد فلا تقفز عند القطع.
   الافتراضي «بلا» فلا يتغير أي مشهد قديم. */
var GRADES94=[['none','🚫 إضاءة طبيعية'],['golden','🌇 ذهبي دافئ'],
['cool','🧊 بارد'],['night','🌙 ليل أزرق'],['vivid','🌈 ألوان نابضة'],
['mono','🎞️ أبيض وأسود']];
/* جولة 95: تأطير لقطة البطل لكل مشهد — كان البطل بنفس الحجم
   والمكان في كل مشهد (34% من الارتفاع عند 42% عرضًا) فلا لقطة
   قريبة لوجهٍ يبكي ولا واسعة تُظهر المدينة ولا حوار يمين/يسار.
   الآن تأطير يُختار لكل مشهد من المخرج ويُحفظ معه: واسعة
   (البطل أصغر والخلفية هي البطل)، متوسطة (الافتراضية الحالية
   بلا أي تغيير)، قريبة (الوجه والشفاه أكبر للهوك والحوار)،
   يسار/يمين (مكان لشخصية ثانية وكابشن حر). الظل والغبار
   وحلقة الإيقاع والميل والفم والإيماءة تتبع التأطير كلها لأنها
   تُحسب من نفس المركز والأرضية والحجم، فلا ينفصل شيء عن
   البطل. الافتراضي «متوسطة» فلا يتغير أي مشهد قديم. */
var FRAMES95=[['medium','🎬 لقطة متوسطة'],['wide','🏙️ لقطة واسعة'],
['close','🔎 لقطة قريبة'],['left','⬅️ البطل يسار'],['right','➡️ البطل يمين']];
/* جولة 96: دخول البطل لكل مشهد — كان البطل موجودًا بكامل حجمه
   من أول إطار في كل مشهد، فالهوك يبدأ ساكنًا والمفاجأة والكوميديا
   بلا لحظة وصول. الآن دخول يُختار لكل مشهد ويُحفظ معه في أول
   0.65ث: ظهور نابض (يكبر من الأرض بتجاوز خفيف)، انزلاق من
   اليمين، سقوط من فوق بارتداد أرضي، تلاشٍ هادئ. الظل والغبار
   وحلقة الإيقاع والميل والفم والإيماءة تدخل معه لأن التحويل
   يلفّ رسم البطل كله حول نقطة قدميه، والكابشن والخلفية ثابتان
   فتُقرأ أول كلمة من أول لحظة. حتمي من زمن المشهد المحلي فتتطابق
   المعاينة والتصدير، وتقليل الحركة يلغيه. الافتراضي «بلا دخول»
   فلا يتغير أي مشهد قديم. */
var ENTER96=[['none','🚫 بلا دخول'],['pop','💥 ظهور نابض'],
['slide','➡️ انزلاق من اليمين'],['drop','⬇️ سقوط من فوق'],
['fade','🌫️ تلاشٍ هادئ']];
/* جولة 97: خروج البطل آخر المشهد — بعد دخول جولة 96 كان البطل
   يُقطع فجأة عند حد المشهد مهما كان الدخول جميلًا. الآن خروج
   يُختار لكل مشهد ويُحفظ معه في آخر 0.65ث: انكماش نابض نحو
   الأرض، انزلاق لليسار (عكس اتجاه الدخول من اليمين)، طيران
   لفوق، تلاشٍ هادئ. يتركّب مع الدخول في تحويل واحد حول نقطة
   القدمين (ألفا تُضرب والإزاحات تُجمع والمقياس يُضرب) فلا
   ينفصل الظل والغبار والفم عن البطل، والكابشن والخلفية ثابتان
   فتُقرأ آخر كلمة حتى النهاية. حتمي من الزمن المحلي ومدة المشهد
   فتتطابق المعاينة والتصدير، وتقليل الحركة يلغيه، والافتراضي
   «بلا خروج» فلا يتغير أي مشهد قديم. مشهد أقصر من 1.3ث يتداخل
   فيه الدخول والخروج بسلاسة بدل القطع. */
var EXIT97=[['none','🚫 بلا خروج'],['pop','💨 انكماش نابض'],
['slide','⬅️ انزلاق لليسار'],['rise','⬆️ طيران لفوق'],
['fade','🌫️ تلاشٍ هادئ']];
/* جولة 38: موسيقى بديلة لمشهدي الفرع — نفس معرّفات MUSIC_STYLES */
var MUSIC_OV=[['shaabi','🥁 شعبي مصري'],['calm','🌙 هادئ'],['epic','⚔️ ملحمي'],['kids','🧒 أطفال مرح'],['mystery','🕵️ غموض'],['none','🔇 بدون موسيقى']];
function cleanAltDur(v){var d=+v;return (isFinite(d)&&d>=1.5&&d<=10)?Math.round(d*10)/10:0}
var dirScene=0,dirStore={};
try{var _ds=JSON.parse(localStorage.getItem('animstudio_vert_director_v1')||'{}');
 if(_ds&&typeof _ds==='object'&&!Array.isArray(_ds))dirStore=_ds}catch(e){dirStore={}}
function dirKey(sc){return sc.i+'|'+String(sc.text||'').slice(0,40)}
function sanitizeDir(d){if(!d||typeof d!=='object')return null;var o={};
 if(BG_LIB.some(function(b){return b[0]===d.bg}))o.bg=d.bg;
 if(CAMS.some(function(c){return c[0]===d.cam}))o.cam=d.cam;
 if(TRANS.some(function(c){return c[0]===d.trans}))o.trans=d.trans;
 if(POSE_OV.some(function(c){return c[0]===d.pose}))o.pose=d.pose;
 if(GESTURES.some(function(c){return c[0]===d.gesture}))o.gesture=d.gesture;
 if(AMBIENT93.some(function(c){return c[0]===d.amb&&c[0]!=='none'}))o.amb=d.amb;
 if(GRADES94.some(function(c){return c[0]===d.grade&&c[0]!=='none'}))o.grade=d.grade;
 if(FRAMES95.some(function(c){return c[0]===d.frame&&c[0]!=='medium'}))o.frame=d.frame;
 if(ENTER96.some(function(c){return c[0]===d.enter&&c[0]!=='none'}))o.enter=d.enter;
 if(EXIT97.some(function(c){return c[0]===d.exit&&c[0]!=='none'}))o.exit=d.exit;
 if(d.hero==='auto'||HEROES[d.hero])o.hero=d.hero;
 var dur=+d.dur;if(isFinite(dur)&&dur>=1.2&&dur<=15)o.dur=Math.round(dur*10)/10; /* r63: مدى مدد الصوت */
 /* جولة 40: كابشن هوك قصير لكل مشهد — منفصل عن نص السرد */
 var cap=cleanChoiceText(d.cap,80);if(cap)o.cap=cap;
 /* جولة 88: إزاحة توقيت كابشن المشهد ±2ث بخطوة 0.1 لمزامنة الصوت */
 var coff=Math.round((+d.capOff||0)*10)/10;
 if(isFinite(coff)&&coff!==0)o.capOff=Math.max(-2,Math.min(2,coff));
 /* جولة 89: معدل انحراف الكابشن 0.80–1.25 بخطوة 0.01 (1 = بلا تخزين) */
 var crate=Math.round((+d.capRate||1)*100)/100;
 if(isFinite(crate)&&crate!==1)o.capRate=Math.max(0.8,Math.min(1.25,crate));
 var ch=sanitizeChoice(d.choice);if(ch)o.choice=ch;
 return Object.keys(o).length?o:null}
/* جولة 33: فرع تفاعلي داخل القصة العمودية — سؤال بعد مشهد وخياران:
   الأول يكمل النص كما هو، والثاني يستبدل نص المشهد التالي بنص بديل
   ثم تلتقي القصة. النصوص مقصوصة ومعقمة من الوسوم، والاختيار
   المحفوظ a/b فقط، والفرع لا يعمل إلا مكتملًا وله مشهد تالٍ. */
function cleanChoiceText(v,max){if(typeof v!=='string')return '';
 return v.replace(/[<>&"']/g,'').replace(/\s+/g,' ').trim().slice(0,max)}
function sanitizeChoice(ch){if(!ch||typeof ch!=='object'||Array.isArray(ch))return null;
 var o={q:cleanChoiceText(ch.q,90),a:cleanChoiceText(ch.a,60),
  b:cleanChoiceText(ch.b,60),alt:cleanChoiceText(ch.alt,160),
  alt2:cleanChoiceText(ch.alt2,160),
  /* جولة 47: مشهد فرع ثالث alt3 — فرع من ثلاثة مشاهد ثم التقاء */
  alt3:cleanChoiceText(ch.alt3,160),
  /* جولة 36: خلفية/بطل بديلان لمشهدي الفرع — قيم من المكتبة فقط */
  altBg:BG_LIB.some(function(x){return x[0]===ch.altBg})?ch.altBg:'',
  altHero:HEROES[ch.altHero]?ch.altHero:'',
  alt2Bg:BG_LIB.some(function(x){return x[0]===ch.alt2Bg})?ch.alt2Bg:'',
  alt2Hero:HEROES[ch.alt2Hero]?ch.alt2Hero:'',
  alt3Bg:BG_LIB.some(function(x){return x[0]===ch.alt3Bg})?ch.alt3Bg:'',
  alt3Hero:HEROES[ch.alt3Hero]?ch.alt3Hero:'',
  /* جولة 37: كاميرا/انتقال/وضع بديلة لمشهدي الفرع — من القوائم فقط */
  altCam:CAMS.some(function(x){return x[0]===ch.altCam})?ch.altCam:'',
  altTrans:TRANS.some(function(x){return x[0]===ch.altTrans})?ch.altTrans:'',
  altPose:POSE_OV.some(function(x){return x[0]===ch.altPose})?ch.altPose:'',
  altGesture:GESTURES.some(function(x){return x[0]===ch.altGesture&&x[0]!=='auto'})?ch.altGesture:'',
  alt2Gesture:GESTURES.some(function(x){return x[0]===ch.alt2Gesture&&x[0]!=='auto'})?ch.alt2Gesture:'',
  alt2Cam:CAMS.some(function(x){return x[0]===ch.alt2Cam})?ch.alt2Cam:'',
  alt2Trans:TRANS.some(function(x){return x[0]===ch.alt2Trans})?ch.alt2Trans:'',
  alt2Pose:POSE_OV.some(function(x){return x[0]===ch.alt2Pose})?ch.alt2Pose:'',
  alt3Gesture:GESTURES.some(function(x){return x[0]===ch.alt3Gesture&&x[0]!=='auto'})?ch.alt3Gesture:'',
  alt3Cam:CAMS.some(function(x){return x[0]===ch.alt3Cam})?ch.alt3Cam:'',
  alt3Trans:TRANS.some(function(x){return x[0]===ch.alt3Trans})?ch.alt3Trans:'',
  alt3Pose:POSE_OV.some(function(x){return x[0]===ch.alt3Pose})?ch.alt3Pose:'',
  /* جولة 38: مدة وموسيقى بديلتان لمشهدي الفرع */
  altDur:cleanAltDur(ch.altDur),alt2Dur:cleanAltDur(ch.alt2Dur),alt3Dur:cleanAltDur(ch.alt3Dur),
  altMusic:MUSIC_OV.some(function(x){return x[0]===ch.altMusic})?ch.altMusic:'',
  alt2Music:MUSIC_OV.some(function(x){return x[0]===ch.alt2Music})?ch.alt2Music:'',
  alt3Music:MUSIC_OV.some(function(x){return x[0]===ch.alt3Music})?ch.alt3Music:'',
  /* جولة 39: كابشن بديل قصير لمشهدي الفرع — هوك مكتوب منفصل عن نص السرد */
  altCap:cleanChoiceText(ch.altCap,80),alt2Cap:cleanChoiceText(ch.alt2Cap,80),alt3Cap:cleanChoiceText(ch.alt3Cap,80),
  pick:ch.pick==='b'?'b':'a'};
 return (o.q||o.a||o.b||o.alt||o.alt2||o.alt3)?o:null}
function choiceComplete(ch){return !!(ch&&ch.q&&ch.a&&ch.b&&ch.alt)}
function branchPath(scenes){return (scenes||[]).map(function(sc){return{
 branchAlt:!!sc.branchAlt,depth:sc.branchDepth||0,textEff:sc.textEff||sc.text,
 bgEff:sc.bg||'',heroEff:sc.hero||'auto',camEff:sc.cam||'auto',transEff:sc.trans||'fade',poseEff:sc.pose||'auto',gestureEff:sc.gesture||'auto',ambEff:sc.amb||'none',gradeEff:sc.grade||'none',frameEff:sc.frame||'medium',enterEff:sc.enter||'none',exitEff:sc.exit||'none',durEff:sc.dur,musicEff:sc.musicEff||'',capEff:sc.capEff||sc.textEff||sc.text,cap:sc.cap||'',
 choiceOn:!!sc.choiceOn,pick:sc.choice?sc.choice.pick:null}})}
/* جولة 52: خريطة شجرة الفروع — كل فرع في القصة في مكان واحد:
   مكانه، سؤاله، الاختيار المحفوظ، المشاهد البديلة التي ستصل فعلًا،
   والمقطوع منها بنهاية القصة (alt2/alt3 بلا مشهد يستبدلانه كانا
   يضيعان صامتًا)، والمسودة الناقصة. لا حفظ جديد ولا مساس بحرّك. */
function branchTree52(scenes){
 var list=scenes||lastScenes||[],nodes=[];
 list.forEach(function(sc,idx){
  var ch=sc&&sc.choice?sanitizeChoice(sc.choice):null;
  if(!ch)return;
  var defined=[],available=[],truncated=[];
  [['alt',1],['alt2',2],['alt3',3]].forEach(function(pair){
   if(!ch[pair[0]])return;defined.push(pair[1]);
   if(idx+pair[1]<list.length)available.push(pair[1]);else truncated.push(pair[1])});
  nodes.push({idx:idx,scene:idx+1,q:ch.q,a:ch.a,b:ch.b,pick:ch.pick,
   complete:choiceComplete(ch),on:!!sc.choiceOn,defined:defined,
   available:available,truncated:truncated,
   altScenes:available.map(function(d){return idx+d+1})})});
 return {nodes:nodes,total:list.length,
  warnings:nodes.filter(function(n){return n.truncated.length||!n.complete}).length}}
function branchTreeText52(tree){
 if(!tree.nodes.length)return 'لا فروع بعد — ضيف فرعًا من محرر الفرع فوق أي مشهد له مشهد تالٍ، وهتظهر شجرته هنا.';
 return tree.nodes.map(function(n){
  var head=(n.on?'✅':'⚠️')+' بعد مشهد '+n.scene+': '+(n.q||'فرع بلا سؤال');
  var a='  أ) '+(n.a||'—')+' ← يكمل النص كما هو'+(n.pick==='a'?' (المحفوظ للتصدير)':'');
  var b='  ب) '+(n.b||'—')+' ← '+(n.altScenes.length
    ?'مشاهد بديلة: '+n.altScenes.join('، ')+' ثم تلتقي القصة':'لا مشهد بديل يصل')
    +(n.pick==='b'?' (المحفوظ للتصدير)':'');
  var warn=n.truncated.length
    ?'\n  ⚠️ مقطوع بنهاية القصة: المشهد البديل '+n.truncated.join(' و')
      +' مكتوب لكن لا مشهد يستبدله فلن يظهر — زوّد مشاهد في السكربت أو قدّم الفرع بدري.'
    :(!n.complete?'\n  ⚠️ مسودة ناقصة — أكمل السؤال والخيارين ونص البديل الأول عشان يشتغل.':'');
  return head+'\n'+a+'\n'+b+warn}).join('\n')}
function applyDirector(scenes){var t=0;scenes.forEach(function(sc,idx){
 var d=sanitizeDir(dirStore[dirKey(sc)]);
 sc.bg=d&&d.bg?'assets/art/'+d.bg+'.webp':VBG[(sc.i-1)%VBG.length];
 sc.cam=d&&d.cam?d.cam:'auto';sc.trans=d&&d.trans?d.trans:'fade';
 sc.pose=d&&d.pose?d.pose:'auto';sc.amb=d&&d.amb?d.amb:'none';
 sc.grade=d&&d.grade?d.grade:'none';
 sc.frame=d&&d.frame?d.frame:'medium';
 sc.enter=d&&d.enter?d.enter:'none';
 sc.exit=d&&d.exit?d.exit:'none';
 sc.gesture=d&&d.gesture?d.gesture:'auto';
 sc.hero=d&&d.hero?d.hero:'auto';
 sc.choice=d&&d.choice?d.choice:null;
 sc.choiceOn=choiceComplete(sc.choice)&&idx<scenes.length-1;
 var prev=idx>0?scenes[idx-1]:null,prev2=idx>1?scenes[idx-2]:null,prev3=idx>2?scenes[idx-3]:null;
 /* جولة 35: فرع متداخل — اختيار الثاني يبدّل مشهدين متتاليين (alt ثم alt2)
    ثم تلتقي القصة؛ وفرعٌ جديد داخل المشهد البديل نفسه يفوز على alt2
    لأنه الأقرب، فتتعمق الحكاية بلا كسر مسار الأول. */
 if(d&&d.dur)sc.dur=d.dur;
 sc.bgOrig=sc.bg;sc.heroOrig=sc.hero;sc.camOrig=sc.cam;sc.transOrig=sc.trans;sc.poseOrig=sc.pose;sc.gestureOrig=sc.gesture;sc.ambOrig=sc.amb;sc.gradeOrig=sc.grade;sc.frameOrig=sc.frame;sc.enterOrig=sc.enter;sc.exitOrig=sc.exit;sc.durOrig=sc.dur;sc.musicEff='';sc.cap=(d&&d.cap)||'';sc.capOff=(d&&d.capOff)||0;sc.capRate=(d&&d.capRate)||1;sc.capEff=sc.cap||sc.text;
 if(prev&&prev.choiceOn&&prev.choice.pick==='b'){
  sc.branchAlt=true;sc.branchDepth=1;sc.textEff=prev.choice.alt;
  if(prev.choice.altBg)sc.bg='assets/art/'+prev.choice.altBg+'.webp';
  if(prev.choice.altHero)sc.hero=prev.choice.altHero;
  if(prev.choice.altCam)sc.cam=prev.choice.altCam;
  if(prev.choice.altTrans)sc.trans=prev.choice.altTrans;
  if(prev.choice.altPose)sc.pose=prev.choice.altPose;
  if(prev.choice.altGesture)sc.gesture=prev.choice.altGesture;
  if(prev.choice.altDur)sc.dur=prev.choice.altDur;
  if(prev.choice.altMusic)sc.musicEff=prev.choice.altMusic;
  sc.capEff=prev.choice.altCap||sc.cap||sc.textEff}
 else if(prev2&&prev2.choiceOn&&prev2.choice.pick==='b'&&prev2.choice.alt2){
  sc.branchAlt=true;sc.branchDepth=2;sc.textEff=prev2.choice.alt2;
  if(prev2.choice.alt2Bg)sc.bg='assets/art/'+prev2.choice.alt2Bg+'.webp';
  if(prev2.choice.alt2Hero)sc.hero=prev2.choice.alt2Hero;
  if(prev2.choice.alt2Cam)sc.cam=prev2.choice.alt2Cam;
  if(prev2.choice.alt2Trans)sc.trans=prev2.choice.alt2Trans;
  if(prev2.choice.alt2Pose)sc.pose=prev2.choice.alt2Pose;
  if(prev2.choice.alt2Gesture)sc.gesture=prev2.choice.alt2Gesture;
  if(prev2.choice.alt2Dur)sc.dur=prev2.choice.alt2Dur;
  if(prev2.choice.alt2Music)sc.musicEff=prev2.choice.alt2Music;
  sc.capEff=prev2.choice.alt2Cap||sc.cap||sc.textEff}
 /* جولة 47: المشهد الثالث من الفرع — الأقرب (فرع جديد/alt/alt2) يفوز دائمًا */
 else if(prev3&&prev3.choiceOn&&prev3.choice.pick==='b'&&prev3.choice.alt3){
  sc.branchAlt=true;sc.branchDepth=3;sc.textEff=prev3.choice.alt3;
  if(prev3.choice.alt3Bg)sc.bg='assets/art/'+prev3.choice.alt3Bg+'.webp';
  if(prev3.choice.alt3Hero)sc.hero=prev3.choice.alt3Hero;
  if(prev3.choice.alt3Cam)sc.cam=prev3.choice.alt3Cam;
  if(prev3.choice.alt3Trans)sc.trans=prev3.choice.alt3Trans;
  if(prev3.choice.alt3Pose)sc.pose=prev3.choice.alt3Pose;
  if(prev3.choice.alt3Gesture)sc.gesture=prev3.choice.alt3Gesture;
  if(prev3.choice.alt3Dur)sc.dur=prev3.choice.alt3Dur;
  if(prev3.choice.alt3Music)sc.musicEff=prev3.choice.alt3Music;
  sc.capEff=prev3.choice.alt3Cap||sc.cap||sc.textEff}
 else{sc.branchAlt=false;sc.branchDepth=0;sc.textEff=sc.text;sc.capEff=sc.cap||sc.text}
 if(sc.hero!=='auto')loadHeroPoses(sc.hero);
 sc.start=t;t+=sc.dur;ensureBg(sc.bg)});return scenes}
function saveDirector(){try{var keys=Object.keys(dirStore);
 if(keys.length>300)keys.slice(0,keys.length-300).forEach(function(k){delete dirStore[k]});
 try{localStorage.setItem('animstudio_vert_director_v1',JSON.stringify(dirStore));return true}
 catch(e1){/* r63: امتلاء التخزين كان يبتلع الحفظ صامتًا فتضيع المدد
   المضبوطة عند الإغلاق — نقصّ أقدم إعدادات المخرج ونعيد المحاولة
   بدل ضياع الجديد كله. الأحدث (شغلك الحالي) يبقى دائمًا. */
  [150,60,20].forEach(function(keep){var ks=Object.keys(dirStore);
   if(ks.length>keep)ks.slice(0,ks.length-keep).forEach(function(k){delete dirStore[k]})});
  try{localStorage.setItem('animstudio_vert_director_v1',JSON.stringify(dirStore));return true}
  catch(e2){return false}}}catch(e){return false}}
function setSceneDir(patch){var sc=lastScenes[dirScene];if(!sc)return;
 var cur=sanitizeDir(dirStore[dirKey(sc)])||{};
 Object.keys(patch).forEach(function(k){cur[k]=patch[k]});
 dirStore[dirKey(sc)]=sanitizeDir(cur);saveDirector();
 applyDirector(lastScenes);renderDirector();
 drawVert($('mgVert').getContext('2d'),540,960,lastScenes,vertPreviewT());
 voiceOut('مشهد '+(dirScene+1)+' اتضبط ✅ الخلفية والكاميرا والانتقال والوضع وجسيمات الجو والإضاءة وتأطير اللقطة والمدة هيظهروا في المعاينة والتصدير، واتحفظوا على جهازك.')}

/* واجهة مخرج المشاهد + قوالب عمودية جاهزة (تُبنى برمجيًا، بلا تضخيم هيكل) */
var V_TEMPLATES=[
 ['🏺 حكاية مصرية','في حارة مصرية قديمة، كان يا ما كان ولد اسمه سليم بيحب الرسم.\nفي يوم لقى صندوق خشب صغير تحت السلم.\nفتح الصندوق ولقى جواه مفتاح دهبي بيلمع.\nجري على جدته وحكى لها، فابتسمت وقالت: ده مفتاح باب الحكايات.\nومن يومها، كل ليلة سليم يفتح الباب ويسمع حكاية جديدة.',
  [['bg-old-cairo','zoom-in','fade','wave','auto','🏺 ولد بيحب الرسم في حارة قديمة'],['bg-living-room','static','slide','stand','auto','📦 صندوق خشب تحت السلم!'],['bg-library','zoom-in','zoom','jump','auto','🗝️ مفتاح دهبي بيلمع!'],['bg-living-room','pan-r','fade','wave','auto','🚪 ده مفتاح باب الحكايات'],['bg-city-night','zoom-out','fade','jump','auto','🌙 كل ليلة حكاية جديدة','stars','night','wide']],'shaabi','classic'],
 ['🔢 تعليمي للأطفال','أهلًا يا أبطال! النهاردة هنتعلم الألوان.\nده اللون الأحمر، زي التفاحة.\nوده اللون الأزرق، زي السما والبحر.\nوده اللون الأخضر، زي الشجر والعشب.\nبرافو عليكم! قولوا معايا: أحمر، أزرق، أخضر.',
  [['bg-classroom','zoom-in','fade','wave'],['bg-garden','pan-r','slide','jump'],['bg-beach','pan-l','slide','walk'],['bg-garden','zoom-in','zoom','wave'],['bg-schoolyard','zoom-out','fade','jump']],'kids','pop'],
 ['📣 إعلان منتج','استنى! قبل ما تعدي، شوف ده.\nمنتجنا الجديد بيحل مشكلتك في ثواني.\nجودة عالية وسعر على قد الإيد.\nاطلبه دلوقتي قبل ما العرض يخلص!',
  [['bg-market','zoom-in','zoom','wave'],['bg-office','static','slide','stand'],['bg-cafe','pan-r','fade','walk'],['bg-city-day','zoom-out','zoom','jump']],'epic','neon'],
 ['❓ لغز وسؤال','عندي لك لغز صعب، ركز معايا.\nحاجة كل ما تاخد منها تكبر، إيه هي؟\nفكر ثواني قبل ما أقول الإجابة.\nالإجابة: الحفرة، كتبتها في التعليقات؟',
  [['bg-library','zoom-in','fade','wave'],['bg-desert','pan-r','slide','walk'],['bg-city-night','static','fade','stand'],['bg-garden','zoom-out','zoom','jump']],'mystery','cinema'],
 ['👵 حوار جدة وحفيد','سليم: يا جدتي، لقيت صندوق خشب تحت السلم!\nالجدة: افتحه بحذر يا سليم، يمكن جواه كنز.\nسليم: مفتاح دهبي، بيفتح إيه ده؟\nالجدة: ده مفتاح باب الحكايات، كان بتاع جدك.\nسليم: طب لو خفت من اللي ورا الباب؟\nالجدة: الخوف طبيعي، بس الفضول أشجع.\nسليم: هفتحه الليلة وأحكيلك كل حاجة.\nالجدة: وأنا هعمل الشاي وأستنى الحكاية.',
  [['bg-old-cairo','zoom-in','fade','wave','kid'],['bg-living-room','static','slide','stand','grandma'],['bg-library','zoom-in','zoom','jump','kid'],['bg-living-room','pan-r','fade','wave','grandma'],['bg-city-night','static','fade','stand','kid'],['bg-living-room','zoom-in','slide','wave','grandma'],['bg-library','pan-l','zoom','jump','kid'],['bg-garden','zoom-out','fade','wave','grandma']],'shaabi','classic'],
 ['👑 مغامرة فرعونية','الفرعون: من يجرؤ على دخول المعبد؟\nالملكة: أنا، ومعايا خريطة الكنز المفقود.\nالفرعون: الخريطة دي سرقتيها من الخزنة!\nالملكة: لا، دي ورثي من أمي الملكة.\nالفرعون: طب أثبتي إنك تعرفي السر.\nالملكة: الباب بيفتح لما الشمس تلمس العين.\nالفرعون: صدقتك، يلا بينا قبل الغروب.\nالملكة: الكنز للشعب، مش لينا لوحدنا.',
  [['bg-temple','zoom-in','fade','wave','pharaoh'],['bg-pyramid-in','pan-r','slide','walk','queen'],['bg-temple','static','zoom','stand','pharaoh'],['bg-tomb','zoom-in','fade','wave','queen'],['bg-temple','pan-l','slide','jump','pharaoh'],['bg-desert','zoom-out','zoom','wave','queen'],['bg-sunset','pan-r','fade','walk','pharaoh'],['bg-nile-boat','zoom-out','fade','jump','queen']],'epic','cinema'],
 ['🔀 قصة تفاعلية: باب الكنز','سليم وصل قدام بابين في المعبد القديم.\nالجدّة حذّرته: كل باب له حكاية مختلفة.\nوقف سليم يفكر، وقلبه بيدق بسرعة.\nفتح الباب الدهبي ولقى أوضة مليانة كنوز بتلمع.\nلكن الكنز الحقيقي كان خريطة لمدينة مفقودة.\nرجع سليم يحكي لجدته، وبدأت مغامرة جديدة.',
  [['bg-temple','zoom-in','fade','wave','kid'],['bg-living-room','static','slide','stand','grandma'],['bg-temple','static','zoom','stand','kid'],['bg-tomb','zoom-in','zoom','jump','kid'],['bg-library','pan-r','fade','wave','kid'],['bg-garden','zoom-out','fade','wave','grandma']],'mystery','classic',
  {2:{q:'سليم يفتح أي باب؟',a:'🟡 الباب الدهبي',b:'🟤 الباب الخشبي',
      alt:'فتح الباب الخشبي ولقى مكتبة سرية مليانة كتب قديمة.',alt2:'وفي المكتبة لقى خريطة مرسومة على جلد قديم بتشاور على مدينة تحت الرمل.',altBg:'bg-library',altHero:'kid',alt2Bg:'bg-desert',alt2Hero:'kid',altCam:'pan-r',altTrans:'slide',altPose:'walk',alt2Cam:'zoom-in',alt2Trans:'zoom',alt2Pose:'jump',altDur:4.5,altMusic:'calm',alt2Dur:5,alt2Music:'epic',altCap:'📚 مكتبة سرية ورا الباب الخشبي!',alt2Cap:'🗺️ خريطة مدينة تحت الرمل!',alt3:'وفي آخر الخريطة لقوا باب مدينة تحت الرمل بيفتح مع أول ضوء.',alt3Bg:'bg-desert',alt3Hero:'kid',alt3Cam:'zoom-out',alt3Trans:'fade',alt3Pose:'jump',alt3Gesture:'wave',alt3Dur:5,alt3Music:'epic',alt3Cap:'🏜️ باب المدينة تحت الرمل!',pick:'a'}}],
 ['🏛️ أرشيف التاريخ — هوك ونتيجة','تخيل مدينة كاملة غرقت تحت البحر من ألف سنة!\nالعلماء لقوا تماثيلها لسه واقفة تحت المية.\nالمدينة دي كانت ميناء غني بيستقبل سفن العالم.\nزلزال واحد في ليلة واحدة قلب كل حاجة.\nوالنهاردة الغواصين بيصوروها كأنها متحف تحت البحر.\nتفتكر إيه أغرب حاجة ممكن تكون لسه مستخبية تحت؟',
  [['bg-underwater','zoom-in','fade','wave','auto','🏛️ مدينة غرقت تحت البحر!','bubbles','cool','close','pop'],['bg-underwater','pan-r','slide','stand','auto','🗿 تماثيل لسه واقفة تحت المية'],['bg-nile-boat','zoom-in','zoom','wave','auto','⚓ ميناء كان بيستقبل سفن العالم'],['bg-city-night','static','fade','stand','auto','🌊 زلزال قلب كل حاجة في ليلة','','night'],['bg-beach','pan-l','slide','walk','auto','🤿 متحف كامل تحت البحر'],['bg-sunset','zoom-out','fade','wave','auto','❓ إيه لسه مستخبي تحت؟','','golden','close','none','fade']],'mystery','cinema'],
 ['🌙 حكاية قبل النوم تفاعلية','في قرية صغيرة جنب النيل، نامت ليلى وهي بتسمع صوت المية.\nفي الحلم لقت مركب ورق صغيرة بتنده عليها.\nركبت المركب ومشيت بيها تحت القمر.\nالمركب وقفت عند جزيرة فيها شجرة بتلمع.\nليلى قطفت نجمة صغيرة وحطتها في جيبها.\nصحيت الصبح ولقت النجمة بتنور أوضتها.',
  [['bg-nile-boat','zoom-in','fade','wave','kid','🌙 ليلى نامت على صوت النيل','none','none','medium','fade'],['bg-nile','pan-r','slide','walk','kid','⛵ مركب ورق بتنده عليها!'],['bg-city-night','zoom-in','zoom','stand','kid','🌕 رحلة تحت القمر','stars','night','wide'],['bg-garden','pan-l','slide','jump','kid','🌳 شجرة بتلمع في جزيرة'],['bg-garden','zoom-in','fade','wave','kid','⭐ نجمة صغيرة في جيبها','fireflies','golden'],['bg-kids-bedroom','zoom-out','fade','wave','kid','💡 النجمة بتنور أوضتها','none','none','medium','none','fade']],
  'calm','classic',
  {3:{q:'ليلى تقطف النجمة ولا تسيبها؟',a:'⭐ تقطفها وتحطها في جيبها',b:'🌳 تسيبها تنور الشجرة',
      alt:'ليلى سابت النجمة مكانها، فالشجرة نورت أكتر ودلتها على طريق الرجوع.',alt2:'صحيت ليلى ولقت نور خفيف على شباكها، كأن الشجرة بتشكرها.',
      altBg:'bg-garden',altHero:'kid',alt2Bg:'bg-kids-bedroom',alt2Hero:'kid',altCam:'pan-r',altTrans:'slide',altPose:'wave',
      alt2Cam:'zoom-out',alt2Trans:'fade',alt2Pose:'wave',altDur:4.5,altMusic:'calm',alt2Dur:5,alt2Music:'calm',
      altCap:'🌳 الشجرة نورت ودلتها على الطريق',alt2Cap:'💡 نور الشكر على الشباك',alt3:'وكل ليلة، النور الصغير يرسم لها حكاية جديدة على الحيطة.',alt3Bg:'bg-kids-bedroom',alt3Hero:'kid',alt3Cam:'zoom-in',alt3Trans:'fade',alt3Pose:'wave',alt3Gesture:'wave',alt3Dur:4.5,alt3Music:'calm',alt3Cap:'✨ حكاية جديدة كل ليلة',pick:'a'}}]];
function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;
 if(txt!=null)e.textContent=txt;return e}
var dirBox=el('div');dirBox.id='mgDirector';
dirBox.setAttribute('aria-label','مخرج المشاهد العمودية');
var dirTitle=el('h3',null,'🎬 مخرج المشاهد — خلفية وكاميرا وانتقال لكل مشهد');
var tplRow=el('div','mergeRow');tplRow.setAttribute('role','group');
tplRow.setAttribute('aria-label','قوالب قصة عمودية جاهزة');
V_TEMPLATES.forEach(function(t){var b=el('button','mergeBtn2',t[0]);
 b.onclick=function(){$('mgScript').value=t[1];$('mgScenes').click();
  lastScenes.forEach(function(sc,i){var p=t[2][Math.min(i,t[2].length-1)];
   dirStore[dirKey(sc)]={bg:p[0],cam:p[1],trans:p[2],pose:p[3],hero:p[4]||'auto',cap:p[5]||'',amb:p[6]||'none',grade:p[7]||'none',frame:p[8]||'medium',enter:p[9]||'none',exit:p[10]||'none'};
   if(t[5]&&t[5][i]){var _old=sanitizeDir(dirStore[dirKey(sc)]);
    var _ch=sanitizeChoice(t[5][i]);
    if(_old&&_old.choice&&_ch)_ch.pick=_old.choice.pick;
    dirStore[dirKey(sc)].choice=_ch}});
  saveDirector();applyDirector(lastScenes);dirScene=0;renderDirector();if(t[3])setMusic({style:t[3]});if(t[4])setCaption({style:t[4]});
  drawVert($('mgVert').getContext('2d'),540,960,lastScenes,0.1);
  voiceOut('اتحمل قالب «'+t[0]+'» بمشاهده وخلفياته وكاميراته ✅ عدّل النص أو أي مشهد ثم عاين وصدّر.')};
 tplRow.appendChild(b)});
var sceneRow=el('div','mergeRow');sceneRow.id='mgDirScenes';
sceneRow.setAttribute('role','group');sceneRow.setAttribute('aria-label','اختيار المشهد');
var bgSearch=el('input');bgSearch.type='text';bgSearch.id='mgBgSearch';
bgSearch.placeholder='🔍 ابحث في 41 خلفية… (نيل، هرم، مدرسة)';
bgSearch.setAttribute('aria-label','بحث في مكتبة الخلفيات');
bgSearch.style.cssText='width:100%;min-height:48px;background:#0b0f24;color:#fff;border:1px solid #333c73;border-radius:12px;padding:10px;font-size:16px;margin:6px 0';
var bgSel=el('select');bgSel.id='mgBgSel';
bgSel.setAttribute('aria-label','خلفية المشهد المختار');
bgSel.style.cssText='width:100%;min-height:48px;background:#0b0f24;color:#fff;border:1px solid #333c73;border-radius:12px;padding:10px;font-size:15px;margin:6px 0';
function fillBgSel(q){var cur=lastScenes[dirScene];
 var curBg=cur&&cur.bg?cur.bg.replace('assets/art/','').replace('.webp',''):'';
 bgSel.innerHTML='';var n=0;
 if(q&&curBg&&!BG_LIB.some(function(b){return b[0]===curBg&&(b[1].indexOf(q)>=0||b[0].indexOf(q)>=0)})){
  var co=el('option',null,'🖼️ الحالية: '+((BG_LIB.filter(function(b){return b[0]===curBg})[0]||[])[1]||curBg));
  co.value=curBg;co.selected=true;bgSel.appendChild(co);n++}
 BG_LIB.forEach(function(b){if(q&&b[1].indexOf(q)<0&&b[0].indexOf(q)<0)return;
  var o=el('option',null,'🖼️ '+b[1]);o.value=b[0];
  if(b[0]===curBg)o.selected=true;bgSel.appendChild(o);n++});
 if(!n){var o2=el('option',null,'لا خلفية مطابقة — جرّب كلمة تانية');o2.value='';bgSel.appendChild(o2)}}
bgSearch.oninput=function(){fillBgSel(bgSearch.value.trim())};
bgSel.onchange=function(){if(bgSel.value)setSceneDir({bg:bgSel.value})};
function chipRow(id,label,opts,key){var row=el('div','mergeRow');row.id=id;
 row.setAttribute('role','group');row.setAttribute('aria-label',label);
 opts.forEach(function(o){var b=el('button','mergeBtn2',o[1]);b.dataset.val=o[0];
  b.onclick=function(){var p={};p[key]=o[0];setSceneDir(p)};row.appendChild(b)});
 return row}
var camRow=chipRow('mgDirCam','حركة الكاميرا',CAMS,'cam');
var transRow=chipRow('mgDirTrans','انتقال المشهد',TRANS,'trans');
var poseRow=chipRow('mgDirPose','وضع البطل',POSE_OV,'pose');
var gestureRow=chipRow('mgDirGesture','إيماءة يد البطل',GESTURES,'gesture');
var ambRow=chipRow('mgDirAmb','جسيمات جو المشهد',AMBIENT93,'amb');
var gradeRow=chipRow('mgDirGrade','إضاءة المشهد',GRADES94,'grade');
var frameRow=chipRow('mgDirFrame','تأطير لقطة البطل',FRAMES95,'frame');
var enterRow=chipRow('mgDirEnter','دخول البطل',ENTER96,'enter');
var exitRow=chipRow('mgDirExit','خروج البطل',EXIT97,'exit');
/* جولة 22: بطل مختلف لكل مشهد (حوار بين شخصيات) — تلقائي = بطل القصة العام */
var HERO_OV=[['auto','🎭 بطل القصة']].concat(Object.keys(HEROES).map(function(id){return[id,HEROES[id].label]}));
var heroRow=chipRow('mgDirHero','بطل المشهد',HERO_OV,'hero');
var durRow=el('div','mergeRow');
var durMinus=el('button','mergeBtn2','⏱️ −٠٫٥ث'),durLbl=el('span',null,''),
 durPlus=el('button','mergeBtn2','⏱️ +٠٫٥ث');
durLbl.style.cssText='align-self:center;font-weight:800;min-width:110px;text-align:center';
durMinus.onclick=function(){var sc=lastScenes[dirScene];
 if(sc)setSceneDir({dur:Math.max(1.2,Math.round((sc.dur-.5)*10)/10)})};
durPlus.onclick=function(){var sc=lastScenes[dirScene];
 if(sc)setSceneDir({dur:Math.min(15,Math.round((sc.dur+.5)*10)/10)})};
durRow.appendChild(durMinus);durRow.appendChild(durLbl);durRow.appendChild(durPlus);
/* جولة 33: محرر الفرع التفاعلي للمشهد المختار */
var choiceBox=el('div');choiceBox.id='mgChoiceEdit';
choiceBox.setAttribute('aria-label','فرع تفاعلي بعد هذا المشهد');
choiceBox.appendChild(el('h4',null,'🔀 فرع تفاعلي بعد هذا المشهد — المشاهد يختار في المعاينة'));
var choiceInputs={};
[['q','سؤال الفرع (مثال: يفتح أي باب؟)',90],['a','الخيار الأول — يكمل النص كما هو',60],
 ['b','الخيار الثاني — يغيّر المشاهد التالية (لحد ثلاثة)',60],['alt','نص المشهد التالي البديل عند اختيار الثاني',160],
 ['alt2','نص المشهد اللي بعده البديل (اختياري — فرع من مشهدين)',160],
 ['alt3','نص المشهد الثالث البديل (اختياري — فرع من ثلاثة مشاهد)',160],
 ['altCap','💬 كابشن المشهد البديل الأول القصير (اختياري — هوك بدل النص الكامل)',80],
 ['alt2Cap','💬 كابشن المشهد البديل الثاني القصير (اختياري)',80],
 ['alt3Cap','💬 كابشن المشهد البديل الثالث القصير (اختياري)',80]
].forEach(function(f){var inp=el('input');inp.type='text';inp.id='mgChoice_'+f[0];
 inp.maxLength=f[2];inp.placeholder=f[1];inp.setAttribute('aria-label',f[1]);
 inp.style.cssText='width:100%;min-height:48px;background:#0b0f24;color:#fff;border:1px solid #333c73;border-radius:12px;padding:10px;font-size:15px;margin:4px 0';
 choiceInputs[f[0]]=inp;choiceBox.appendChild(inp)});
/* جولة 36: قوائم خلفية/بطل بديلين لمشهدي الفرع (اختيارية) */
var choiceSel={};
[['altBg','🖼️ خلفية المشهد البديل الأول (اختياري)','bg'],
 ['altHero','🎭 بطل المشهد البديل الأول (اختياري)','hero'],
 ['alt2Bg','🖼️ خلفية المشهد البديل الثاني (اختياري)','bg'],
 ['alt2Hero','🎭 بطل المشهد البديل الثاني (اختياري)','hero'],
 ['altCam','🎥 كاميرا المشهد البديل الأول (اختياري)','cam'],
 ['altTrans','🌫️ انتقال المشهد البديل الأول (اختياري)','trans'],
 ['altPose','🧍 وضع المشهد البديل الأول (اختياري)','pose'],
 ['altGesture','☝️ إيماءة المشهد البديل الأول (اختياري)','gesture'],
 ['alt2Gesture','☝️ إيماءة المشهد البديل الثاني (اختياري)','gesture'],
 ['alt2Cam','🎥 كاميرا المشهد البديل الثاني (اختياري)','cam'],
 ['alt2Trans','🌫️ انتقال المشهد البديل الثاني (اختياري)','trans'],
 ['alt2Pose','🧍 وضع المشهد البديل الثاني (اختياري)','pose'],
 ['altDur','⏱️ مدة المشهد البديل الأول (اختياري)','dur'],
 ['altMusic','🎵 موسيقى المشهد البديل الأول (اختياري)','music'],
 ['alt2Dur','⏱️ مدة المشهد البديل الثاني (اختياري)','dur'],
 ['alt2Music','🎵 موسيقى المشهد البديل الثاني (اختياري)','music'],
 ['alt3Bg','🖼️ خلفية المشهد البديل الثالث (اختياري)','bg'],
 ['alt3Hero','🎭 بطل المشهد البديل الثالث (اختياري)','hero'],
 ['alt3Gesture','☝️ إيماءة المشهد البديل الثالث (اختياري)','gesture'],
 ['alt3Cam','🎥 كاميرا المشهد البديل الثالث (اختياري)','cam'],
 ['alt3Trans','🌫️ انتقال المشهد البديل الثالث (اختياري)','trans'],
 ['alt3Pose','🧍 وضع المشهد البديل الثالث (اختياري)','pose'],
 ['alt3Dur','⏱️ مدة المشهد البديل الثالث (اختياري)','dur'],
 ['alt3Music','🎵 موسيقى المشهد البديل الثالث (اختياري)','music']
].forEach(function(f){var sel=el('select');sel.id='mgChoice_'+f[0];
 sel.setAttribute('aria-label',f[1]);
 sel.style.cssText='width:100%;min-height:48px;background:#0b0f24;color:#fff;border:1px solid #333c73;border-radius:12px;padding:10px;font-size:15px;margin:4px 0';
 var o0=el('option',null,f[1]+' — نفس الأصلي');o0.value='';sel.appendChild(o0);
 if(f[2]==='bg')BG_LIB.forEach(function(b){var o=el('option',null,'🖼️ '+b[1]);o.value=b[0];sel.appendChild(o)});
 else if(f[2]==='hero')Object.keys(HEROES).forEach(function(id){var o=el('option',null,HEROES[id].label);o.value=id;sel.appendChild(o)});
 else if(f[2]==='dur'){for(var dv=1.5;dv<=10.01;dv+=.5){var od=el('option',null,'⏱️ '+dv.toFixed(1)+' ثانية');od.value=dv.toFixed(1);sel.appendChild(od)}}
 else (f[2]==='cam'?CAMS:f[2]==='trans'?TRANS:f[2]==='music'?MUSIC_OV:f[2]==='gesture'?GESTURES.filter(function(x){return x[0]!=='auto'}):POSE_OV).forEach(function(x){var o=el('option',null,x[1]);o.value=x[0];sel.appendChild(o)});
 choiceSel[f[0]]=sel;choiceBox.appendChild(sel)});
var choiceBtnRow=el('div','mergeRow');
var choiceSave=el('button','mergeBtn2','💾 احفظ الفرع');choiceSave.id='mgChoiceSave';
var choiceDel=el('button','mergeBtn2','🗑️ احذف الفرع');choiceDel.id='mgChoiceDel';
var choiceStatus=el('div',null,'');choiceStatus.id='mgChoiceStatus';
choiceStatus.setAttribute('role','status');
choiceStatus.style.cssText='color:#c4b5e8;font-size:13px;margin:4px 0';
choiceSave.onclick=function(){var sc=lastScenes[dirScene];if(!sc)return;
 if(dirScene>=lastScenes.length-1){choiceStatus.textContent='⚠️ الفرع محتاج مشهدًا تاليًا — اختر مشهدًا قبل الأخير.';return}
 var ch=sanitizeChoice({q:choiceInputs.q.value,a:choiceInputs.a.value,
  b:choiceInputs.b.value,alt:choiceInputs.alt.value,alt2:choiceInputs.alt2.value,alt3:choiceInputs.alt3.value,
  altBg:choiceSel.altBg.value,altHero:choiceSel.altHero.value,
  alt2Bg:choiceSel.alt2Bg.value,alt2Hero:choiceSel.alt2Hero.value,
  altCam:choiceSel.altCam.value,altTrans:choiceSel.altTrans.value,altPose:choiceSel.altPose.value,altGesture:choiceSel.altGesture.value,alt2Gesture:choiceSel.alt2Gesture.value,
  alt2Cam:choiceSel.alt2Cam.value,alt2Trans:choiceSel.alt2Trans.value,alt2Pose:choiceSel.alt2Pose.value,
  altDur:choiceSel.altDur.value,altMusic:choiceSel.altMusic.value,
  alt2Dur:choiceSel.alt2Dur.value,alt2Music:choiceSel.alt2Music.value,
  alt3Bg:choiceSel.alt3Bg.value,alt3Hero:choiceSel.alt3Hero.value,alt3Gesture:choiceSel.alt3Gesture.value,
  alt3Cam:choiceSel.alt3Cam.value,alt3Trans:choiceSel.alt3Trans.value,alt3Pose:choiceSel.alt3Pose.value,
  alt3Dur:choiceSel.alt3Dur.value,alt3Music:choiceSel.alt3Music.value,
  altCap:choiceInputs.altCap.value,alt2Cap:choiceInputs.alt2Cap.value,alt3Cap:choiceInputs.alt3Cap.value,
  pick:sc.choice?sc.choice.pick:'a'});
 if(!choiceComplete(ch)){choiceStatus.textContent='⚠️ اكتب السؤال والخيارين ونص المشهد البديل عشان الفرع يشتغل.';return}
 setSceneDir({choice:ch})};
choiceDel.onclick=function(){setSceneDir({choice:null})};
choiceBtnRow.appendChild(choiceSave);choiceBtnRow.appendChild(choiceDel);
choiceBox.appendChild(choiceBtnRow);choiceBox.appendChild(choiceStatus);
dirBox.appendChild(dirTitle);dirBox.appendChild(tplRow);dirBox.appendChild(sceneRow);
dirBox.appendChild(bgSearch);dirBox.appendChild(bgSel);
dirBox.appendChild(camRow);dirBox.appendChild(transRow);
dirBox.appendChild(poseRow);dirBox.appendChild(gestureRow);dirBox.appendChild(ambRow);dirBox.appendChild(gradeRow);dirBox.appendChild(frameRow);dirBox.appendChild(enterRow);dirBox.appendChild(exitRow);dirBox.appendChild(heroRow);dirBox.appendChild(durRow);
/* جولة 40: كابشن هوك قصير للمشهد المختار */
var sceneCapRow=el('div','mergeRow');
var capInput=el('input');capInput.type='text';capInput.id='mgSceneCap';capInput.maxLength=80;
capInput.placeholder='💬 كابشن هوك قصير للمشهد (اختياري — يظهر بدل النص الكامل، والسرد يفضل زي ما هو)';
capInput.setAttribute('aria-label','كابشن هوك قصير للمشهد المختار');
capInput.style.cssText='flex:1;min-height:48px;background:#0b0f24;color:#fff;border:1px solid #333c73;border-radius:12px;padding:10px;font-size:15px;margin:4px 0';
var capSave=el('button','mergeBtn2','💾 احفظ الهوك');capSave.id='mgSceneCapSave';
capSave.onclick=function(){setSceneDir({cap:capInput.value})};
sceneCapRow.appendChild(capInput);sceneCapRow.appendChild(capSave);
dirBox.appendChild(sceneCapRow);

/* ===== جولة 41: حزمة نشر القصة العمودية — فحص احتفاظ + عنوان/وصف/هاشتاغات + غلاف + مناطق أمان ===== */
function stripTags41(t){return String(t||'').replace(/<[^>]*>/g,'').replace(/\s+/g,' ').trim()}
function vertAudit41(){
 var sc=lastScenes||[];var checks=[];
 function add(ok,label,fix,pts){checks.push({ok:!!ok,label:label,fix:fix,pts:pts})}
 var total=sc.reduce(function(a,s){return a+(+s.dur||0)},0);
 var first=sc[0]||{},last=sc[sc.length-1]||{};
 var firstText=stripTags41(first.capEff||first.cap||first.textEff||first.text);
 add(sc.length>=4,'عدد المشاهد '+sc.length+' (٤ على الأقل لقصة كاملة)','زوّد مشاهد من السكربت أو اختر قالبًا جاهزًا.',15);
 add(firstText.length>0&&firstText.length<=60,'هوك أول مشهد قصير ومقروء ('+firstText.length+' حرف)','اكتب كابشن هوك قصير للمشهد الأول من مخرج المشاهد.',20);
 add(/[؟?!]/.test(firstText)||/تخيل|استنى|سر|محدش|أغرب|ليه|إزاي/.test(firstText),'الهوك فيه سؤال أو فضول من أول ثانية','ابدأ بسؤال أو كلمة فضول: تخيل، استنى، سر…',15);
 add(total>=18&&total<=60,'المدة الكلية '+total.toFixed(1)+' ثانية (قصص القناة المثالية ٣٥–٥٠)','ظبط مدد المشاهد من مخرج المشاهد.',15);
 var changes=0;for(var i=1;i<sc.length;i++){if(sc[i].bg!==sc[i-1].bg||sc[i].cam!==sc[i-1].cam||sc[i].trans!==sc[i-1].trans)changes++}
 add(sc.length<2||changes>=Math.ceil((sc.length-1)*0.7),'تغيير بصري في '+changes+' من '+Math.max(0,sc.length-1)+' انتقالات','غيّر خلفية أو كاميرا أو انتقال كل مشهد تقريبًا.',15);
 var longCap=sc.filter(function(s){return stripTags41(s.capEff||s.textEff||s.text).length>90}).length;
 add(longCap===0,'الكابشن مقروء في كل مشهد'+(longCap?' ('+longCap+' مشهد طويل)':''),'قصّر النص أو اكتب كابشن هوك قصير للمشاهد الطويلة.',10);
 var lastText=stripTags41(last.capEff||last.cap||last.textEff||last.text);
 add(/[؟?]/.test(lastText)||sc.some(function(s){return s.choiceOn}),'النهاية بسؤال جدلي أو فرع تفاعلي','اختم بسؤال للتعليقات أو ضيف فرعًا تفاعليًا.',10);
 var score=checks.reduce(function(a,c){return a+(c.ok?c.pts:0)},0);
 return {score:score,total:total,checks:checks,firstText:firstText};
}
function suggestHook41(text){
 var t=stripTags41(text).replace(/^[^:：]{1,24}[:：]\s*/,'');
 if(!t)return '';
 var clause=t.split(/[،,؛;.!…]/)[0].trim()||t;
 if(clause.length>48){var cut=clause.slice(0,48);var sp=cut.lastIndexOf(' ');
  clause=(sp>20?cut.slice(0,sp):cut).trim();}
 var curious=/[؟?]/.test(clause)||/تخيل|استنى|سر|محدش|أغرب|ليه|إزاي|عمرك|مستحيل/.test(clause);
 var hook=curious?clause:('تخيل: '+clause);
 if(!/[؟?!]$/.test(hook))hook+='!';
 return hook.slice(0,60);
}
function vertPackText41(){
 var a=vertAudit41();var sc=lastScenes||[];
 var hook=a.firstText.replace(/[👀🎬🏛️🌙⭐📦🗝️🚪]/g,'').trim()||'حكاية جديدة في دقيقة';
 var title=hook.length>70?hook.slice(0,67)+'…':hook;
 var lines=sc.map(function(s){return stripTags41(s.textEff||s.text)}).filter(Boolean);
 var desc=lines.slice(0,3).join(' ');if(desc.length>300)desc=desc.slice(0,297).trim()+'…';
 var tags=['#قصص','#حكايات','#انيميشن','#كرتون','#ريلز','#شورتس'];
 if(sc.some(function(s){return s.choiceOn}))tags.push('#اختر_النهاية');
 return {title:title,desc:desc,tags:tags.join(' '),audit:a};
}
var packBox=el('div');packBox.id='mgVertPack';packBox.setAttribute('aria-label','حزمة نشر القصة العمودية');
packBox.appendChild(el('h4',null,'📦 حزمة النشر — فحص احتفاظ وعنوان وغلاف قبل التصدير'));
var packRow=el('div','mergeRow');
var packBtn=el('button','mergeBtn2','🔍 افحص الاحتفاظ وجهّز الحزمة');packBtn.id='mgPackBtn';
var packCopy=el('button','mergeBtn2','📋 انسخ العنوان والوصف');packCopy.id='mgPackCopy';
var coverBtn=el('button','mergeBtn2','🖼️ نزّل غلاف 720×1280');coverBtn.id='mgCoverBtn';
var safeBtn=el('button','mergeBtn2','📱 مناطق الأمان');safeBtn.id='mgSafeBtn';safeBtn.setAttribute('aria-pressed','false');
/* جولة 64: فحص قبل التصدير — سطوع أول فريم + سرعة قراءة الكابشن + مطابقة الصوت */
var preBtn=el('button','mergeBtn2','🔎 فحص قبل التصدير');preBtn.id='mgPreflight64';
preBtn.style.cssText='min-height:52px;background:linear-gradient(90deg,#b45309,#db2777);border:2px solid #fbbf24;font-weight:900;font-size:16px';
preBtn.setAttribute('aria-label','فحص قبل التصدير: سطوع أول فريم وسرعة قراءة الكابشن ومطابقة التعليق الصوتي');
var fixReadBtn=el('button','mergeBtn2','🐢 مدّ مدد المشاهد السريعة لسرعة قراءة مريحة');fixReadBtn.id='mgFixReading64';
fixReadBtn.setAttribute('aria-label','مدّ مدد المشاهد التي كابشنها أسرع من القراءة المريحة حتى حد القراءة، بسقف 15 ثانية للمشهد');
/* جولة 65: مزامنة الصوت لكل مشهد، لا للإجمالي فقط */
var syncBtn65=el('button','mergeBtn2','🎧 تقرير مزامنة الصوت لكل مشهد');syncBtn65.id='mgVoiceSync65';
syncBtn65.style.cssText='min-height:52px;background:linear-gradient(90deg,#0f766e,#2563eb);border:2px solid #5eead4;font-weight:900;font-size:16px';
syncBtn65.setAttribute('aria-label','تقرير مزامنة التعليق الصوتي لكل مشهد: حدود تقطع وسط الكلام ومشاهد صامتة وسكوت طويل');
var fixSyncBtn65=el('button','mergeBtn2','🎯 صلّح حدود المشاهد على وقفاتي');fixSyncBtn65.id='mgFixVoiceSync65';
fixSyncBtn65.setAttribute('aria-label','إصلاح حدود المشاهد لتنقطع عند وقفات التعليق الصوتي مع تقرير قبل وبعد');
var hookBtn=el('button','mergeBtn2','✨ صلّح الهوك تلقائيًا');hookBtn.id='mgHookBtn';
var fixAllBtn=el('button','mergeBtn2','🛠️ صلّح الاحتفاظ كله');fixAllBtn.id='mgFixAllBtn';
fixAllBtn.setAttribute('aria-label','إصلاح الاحتفاظ كله تلقائيًا: الهوك والمدة والتغيير البصري والكابشن الطويل والنهاية، دون تغيير السرد');
var fixUndoBtn=el('button','mergeBtn2','↩️ تراجع عن الإصلاح');fixUndoBtn.id='mgFixUndoBtn';
fixUndoBtn.disabled=true;fixUndoBtn.style.opacity='.45';
packRow.appendChild(preBtn);packRow.appendChild(fixReadBtn);packRow.appendChild(syncBtn65);packRow.appendChild(fixSyncBtn65);packRow.appendChild(packBtn);packRow.appendChild(hookBtn);packRow.appendChild(fixAllBtn);packRow.appendChild(fixUndoBtn);packRow.appendChild(packCopy);packRow.appendChild(coverBtn);packRow.appendChild(safeBtn);
var packOut=el('div','mergeOut','');packOut.id='mgPackOut';packOut.setAttribute('role','status');
packOut.textContent='حمّل قالبًا عموديًا أو اكتب سكربتًا وحوّله لمشاهد، ثم دوس «افحص الاحتفاظ».';
packBox.appendChild(packRow);packBox.appendChild(packOut);
dirBox.appendChild(packBox);
packBtn.onclick=function(){
 if(!lastScenes.length){packOut.textContent='⚠️ لا مشاهد بعد — اكتب سكربتًا ودوس «حوّل لمشاهد» أو اختر قالبًا عموديًا.';return}
 var p=vertPackText41(),a=p.audit;
 var out=['درجة الاحتفاظ: '+a.score+'/100 — '+a.checks.filter(function(c){return c.ok}).length+' من '+a.checks.length+' فحوص ناجحة، المدة '+a.total.toFixed(1)+' ثانية.'];
 a.checks.forEach(function(c){out.push((c.ok?'✅ ':'⚠️ ')+c.label+(c.ok?'':' — الإصلاح: '+c.fix))});
 var _bt=branchTree52(lastScenes);if(_bt.nodes.length)out.push('','🌳 شجرة الفروع:',branchTreeText52(_bt));
 out.push('','العنوان المقترح: '+p.title,'الوصف: '+p.desc,'الهاشتاغات: '+p.tags);
 packOut.textContent=out.join('\n');
};
hookBtn.onclick=function(){
 if(!lastScenes.length){packOut.textContent='⚠️ لا مشاهد بعد — جهّز القصة الأول.';return}
 var first=lastScenes[0];
 var hook=suggestHook41(first.textEff||first.text);
 if(!hook){packOut.textContent='⚠️ أول مشهد بلا نص — اكتب نصه أو هوكه يدويًا.';return}
 dirScene=0;setSceneDir({cap:hook});
 var a=vertAudit41();
 packOut.textContent='✨ الهوك الجديد لأول مشهد: «'+hook+'»\nدرجة الاحتفاظ دلوقتي: '+a.score+'/100 — دوس «افحص الاحتفاظ» للتفاصيل، والسرد الأصلي ما اتغيرش.';
};
/* ===== جولة 43: إصلاح الاحتفاظ الكامل بضغطة واحدة =====
   فحص الجولة 41 كان يشخّص ويصلح الهوك فقط؛ الآن كل فحص قابل للإصلاح
   الآمن يُصلح دفعة واحدة: هوك قصير فضولي، مدة كلية ٣٥–٥٠ ثانية
   بتناسب مدد المشاهد (١.٥–١٠ لكل مشهد)، تغيير بصري عند كل انتقال
   راكد (كاميرا وانتقال فقط — الخلفية ثابتة لاستمرارية القصة)،
   كابشن قصير للمشاهد الطويلة، ونهاية بسؤال تعليقات. السرد نفسه
   لا يُمس أبدًا (كابشن ومدد وكاميرا فقط)، وعدد المشاهد لا يُخترع:
   أقل من ٤ مشاهد يبقى ملاحظة للمستخدم. قبل الإصلاح تُحفظ نسخة من
   إعدادات مخرج هذه المشاهد فقط لزر التراجع، وحفظ حرّك لا يُمس. */
function shortCaption43(text){
 var t=stripTags41(text).replace(/^[^:：]{1,24}[:：]\s*/,'');
 if(!t)return '';
 var clause=t.split(/[،,؛;…]/)[0].trim()||t;
 if(clause.length>60){var cut=clause.slice(0,60);var sp=cut.lastIndexOf(' ');
  clause=(sp>24?cut.slice(0,sp):cut).trim();}
 return clause.replace(/[<>&"']/g,'').slice(0,60);
}
var fixUndo43=null;
function autoFixRetention43(){
 if(!lastScenes.length)return null;
 var before=vertAudit41(),changes=[],unfixed=[];
 var snap={};
 lastScenes.forEach(function(sc){var k=dirKey(sc);
  /* المدة الفعلية تُحفظ صراحة: applyDirector يعدّل sc.dur ولا يعيد
     الأساس عند غياب dur من الإعدادات، فالتراجع بدونها لا يرجّع المدد */
  snap[k]={store:dirStore[k]?JSON.parse(JSON.stringify(dirStore[k])):null,dur:+sc.dur||0}});
 function patch(i,p){var sc=lastScenes[i];
  var cur=sanitizeDir(dirStore[dirKey(sc)])||{};
  Object.keys(p).forEach(function(k){cur[k]=p[k]});
  dirStore[dirKey(sc)]=sanitizeDir(cur);}
 var plan=lastScenes.map(function(sc){return{bg:sc.bg,cam:sc.cam,trans:sc.trans,
  dur:+sc.dur||0,cap:sc.cap||'',capEff:sc.capEff||sc.text}});
 if(plan.length<4)unfixed.push('عدد المشاهد '+plan.length+' — زوّد مشاهد من السكربت، الإصلاح لا يخترع مشاهد.');
 /* الهوك */
 var firstText=stripTags41(plan[0].capEff);
 var curious=/[؟?!]/.test(firstText)||/تخيل|استنى|سر|محدش|أغرب|ليه|إزاي/.test(firstText);
 if(!(firstText.length>0&&firstText.length<=60&&curious)){
  var hook=suggestHook41(lastScenes[0].textEff||lastScenes[0].text);
  if(hook&&hook!==plan[0].cap){patch(0,{cap:hook});plan[0].cap=hook;plan[0].capEff=hook;
   changes.push('هوك أول مشهد بقى قصيرًا وفضوليًا: «'+hook+'»');}}
 /* المدة الكلية نحو ٣٥–٥٠ بتناسب المدد */
 var total=plan.reduce(function(a,p){return a+p.dur},0);
 var target=total<35?Math.min(35,plan.length*10):total>50?Math.max(50,plan.length*1.5):total;
 if(Math.abs(target-total)>=0.15&&total>0){
  var durs=plan.map(function(p){return Math.max(1.5,Math.min(10,Math.round(p.dur*target/total*10)/10))});
  var sum=durs.reduce(function(a,d){return a+d},0),guard=0;
  while(Math.abs(sum-target)>=0.05&&guard++<400){
   var step=sum<target?0.1:-0.1,best=-1;
   for(var i=0;i<durs.length;i++){
    if(step>0&&durs[i]>=10)continue;
    if(step<0&&durs[i]<=1.5)continue;
    if(best<0||durs[i]>durs[best])best=i;}
   if(best<0)break;
   durs[best]=Math.round((durs[best]+step)*10)/10;sum=Math.round((sum+step)*10)/10;}
  var durChanged=0;
  durs.forEach(function(d,i){if(Math.abs(d-plan[i].dur)>=0.05){patch(i,{dur:d});plan[i].dur=d;durChanged++}});
  if(durChanged)changes.push('المدة الكلية '+total.toFixed(1)+' ← '+sum.toFixed(1)+' ثانية (هدف قصص القناة ٣٥–٥٠، بتناسب مدد المشاهد)');
  if(sum<35||sum>50)unfixed.push('المدة وصلت '+sum.toFixed(1)+' ثانية فقط — حدّ كل مشهد ١.٥–١٠ ثوانٍ يمنع الوصول للهدف بعدد المشاهد الحالي.');}
 /* التغيير البصري: كاميرا وانتقال عند كل انتقال راكد */
 var camCycle=['zoom-in','pan-r','zoom-out','pan-l'],transCycle=['slide','zoom','fade'],vis=0;
 for(var vi=1;vi<plan.length;vi++){
  if(plan[vi].bg===plan[vi-1].bg&&plan[vi].cam===plan[vi-1].cam&&plan[vi].trans===plan[vi-1].trans){
   var cam=camCycle.filter(function(c){return c!==plan[vi-1].cam})[vi%3];
   var trans=transCycle.filter(function(c){return c!==plan[vi-1].trans})[vi%2];
   patch(vi,{cam:cam,trans:trans});plan[vi].cam=cam;plan[vi].trans=trans;vis++;}}
 if(vis)changes.push('تغيير بصري في '+vis+' انتقالات راكدة (كاميرا وانتقال، الخلفية ثابتة لاستمرارية القصة)');
 /* الكابشن الطويل */
 var caps=0;
 plan.forEach(function(p,i){
  if(i>0&&stripTags41(p.capEff).length>90){
   if(lastScenes[i].branchAlt){unfixed.push('كابشن المشهد '+(i+1)+' البديل طويل — قصّره من كابشن الفرع في مخرج المشاهد.');return}
   var c=shortCaption43(lastScenes[i].textEff||lastScenes[i].text);
   if(c){patch(i,{cap:c});p.cap=c;p.capEff=c;caps++}}});
 if(caps)changes.push('كابشن قصير مقروء لـ'+caps+' مشاهد طويلة (السرد كامل كما هو)');
 /* النهاية الجدلية */
 var li=plan.length-1,lastText=stripTags41(plan[li].capEff);
 if(!/[؟?]/.test(lastText)&&!lastScenes.some(function(s){return s.choiceOn})){
  if(lastScenes[li].branchAlt)unfixed.push('النهاية مشهد بديل — ضيف سؤال التعليقات في كابشن الفرع.');
  else{
   var q='إيه رأيك؟ اكتب في التعليقات';
   var base=stripTags41(plan[li].cap||shortCaption43(lastScenes[li].textEff||lastScenes[li].text)).replace(/[.!…]+$/,'');
   if(base.length>80-q.length-3)base=shortCaption43(base).slice(0,80-q.length-3).trim();
   var endCap=(base?base+' — ':'')+q;
   patch(li,{cap:endCap});plan[li].cap=endCap;plan[li].capEff=endCap;
   changes.push('النهاية بقت سؤالًا للتعليقات (كابشن فقط، السرد ثابت)');}}
 if(!changes.length)return{before:before,after:before,changes:changes,unfixed:unfixed};
 fixUndo43=snap;saveDirector();applyDirector(lastScenes);renderDirector();
 drawVert($('mgVert').getContext('2d'),540,960,lastScenes,vertPreviewT());
 fixUndoBtn.disabled=false;fixUndoBtn.style.opacity='1';
 return{before:before,after:vertAudit41(),changes:changes,unfixed:unfixed};
}
function undoRetentionFix43(){
 if(!fixUndo43)return false;
 Object.keys(fixUndo43).forEach(function(k){
  var entry=fixUndo43[k].store?JSON.parse(JSON.stringify(fixUndo43[k].store)):{};
  if(fixUndo43[k].dur)entry.dur=fixUndo43[k].dur;
  dirStore[k]=sanitizeDir(entry);});
 fixUndo43=null;saveDirector();applyDirector(lastScenes);renderDirector();
 drawVert($('mgVert').getContext('2d'),540,960,lastScenes,vertPreviewT());
 fixUndoBtn.disabled=true;fixUndoBtn.style.opacity='.45';
 return true;
}
fixAllBtn.onclick=function(){
 if(!lastScenes.length){packOut.textContent='⚠️ لا مشاهد بعد — جهّز القصة الأول.';return}
 var r=autoFixRetention43();if(!r)return;
 var out=['🛠️ إصلاح الاحتفاظ: الدرجة '+r.before.score+' ← '+r.after.score+'/100، المدة '+r.after.total.toFixed(1)+' ثانية.'];
 if(r.changes.length)r.changes.forEach(function(c){out.push('✅ '+c)});
 else out.push('✅ لا شيء يحتاج إصلاحًا آمنًا — القصة جاهزة كما هي.');
 r.unfixed.forEach(function(u){out.push('⚠️ يتبقى بيدك: '+u)});
 out.push('السرد الأصلي ما اتغيرش، و«↩️ تراجع عن الإصلاح» يرجّع إعدادات المشاهد كما كانت.');
 packOut.textContent=out.join('\n');
};
fixUndoBtn.onclick=function(){
 if(undoRetentionFix43()){
  var a=vertAudit41();
  packOut.textContent='↩️ اتراجع عن إصلاح الاحتفاظ — إعدادات المشاهد رجعت كما كانت، والدرجة دلوقتي '+a.score+'/100.';
 }};
packCopy.onclick=function(){
 if(!lastScenes.length){packOut.textContent='⚠️ لا مشاهد بعد — جهّز القصة الأول.';return}
 var p=vertPackText41();var txt=p.title+'\n\n'+p.desc+'\n\n'+p.tags;
 function done(){packOut.textContent='اتنسخ العنوان والوصف والهاشتاغات 📋 الصقهم عند النشر.\n\n'+txt}
 if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(done,function(){packOut.textContent=txt});
 else packOut.textContent=txt;
};
coverBtn.onclick=function(){
 if(!lastScenes.length){packOut.textContent='⚠️ لا مشاهد بعد — جهّز القصة الأول.';return}
 var cv=document.createElement('canvas');cv.width=720;cv.height=1280;
 drawVert(cv.getContext('2d'),720,1280,lastScenes,0.1);
 var p=vertPackText41();var c=cv.getContext('2d');
 c.fillStyle='rgba(5,8,25,0.55)';c.fillRect(0,150,720,205);
 c.fillStyle='#fff';c.textAlign='center';c.font='900 52px system-ui,sans-serif';
 var words=p.title.split(/\s+/),lines=[],cur='';
 words.forEach(function(w){if((cur+' '+w).trim().length>22){lines.push(cur.trim());cur=w}else cur+=' '+w});
 if(cur.trim())lines.push(cur.trim());
 lines.slice(0,3).forEach(function(l,i){c.fillText(l,360,222+i*62)});
 cv.toBlob(function(b){if(b){dl(b,'vertical-cover-720x1280.png');packOut.textContent='نزل الغلاف 720×1280 🖼️ من أول مشهد بهوك العنوان — اختاره غلافًا عند النشر.'}},'image/png');
};
/* مناطق أمان 9:16 فوق المعاينة: عنوان فوق، كابشن وأزرار تحت، شريط تفاعل يمين */
var safeOv=null,safePlace=null;
safeBtn.onclick=function(){
 var cv=$('mgVert');if(!cv)return;
 if(safeOv){safeOv.remove();safeOv=null;window.removeEventListener('resize',safePlace);safeBtn.setAttribute('aria-pressed','false');safeBtn.classList.remove('on');return}
 var wrap=cv.parentNode;wrap.style.position='relative';
 safeOv=el('div');safeOv.id='mgSafeOverlay';safeOv.setAttribute('aria-hidden','true');
 safeOv.style.cssText='position:absolute;pointer-events:none;border:3px dashed #fbbf24;border-radius:12px;z-index:5';
 function place(){if(!safeOv)return;var w=cv.offsetWidth,hh=cv.offsetHeight;
  safeOv.style.left=(cv.offsetLeft+w*0.04)+'px';safeOv.style.top=(cv.offsetTop+hh*0.10)+'px';
  safeOv.style.width=(w*0.74)+'px';safeOv.style.height=(hh*0.72)+'px';}
 safePlace=place;window.addEventListener('resize',safePlace);
 safeOv.innerHTML='<span style="position:absolute;top:4px;inset-inline-start:8px;background:#000a;color:#fde68a;padding:2px 8px;border-radius:8px;font-size:12px;font-weight:800">منطقة آمنة: الهوك والوش هنا</span>';
 wrap.appendChild(safeOv);place();requestAnimationFrame(place);
 safeBtn.setAttribute('aria-pressed','true');safeBtn.classList.add('on');
 packOut.textContent='📱 الإطار الأصفر هو المنطقة الآمنة: فوقه عنوان المنصة، وتحته الكابشن والأزرار، ويمينه شريط التفاعل — خلي الهوك ووش البطل جواه.';
};

/* ===== جولة 64: فحص قبل التصدير =====
   ثلاث بوابات كانت تُكتشف بعد النشر: أول فريم غامق لا يوقف المتصفح
   (عتبة المالك ~55 متوسط إضاءة)، كابشن أسرع من أن يُقرأ، وتعليق
   صوتي لا يطابق مجموع مدد المشاهد. السطوع يُقاس من بكسلات فريم
   t=0.1 مرسوم فعليًا بـdrawVert على كانفس صغير — لا تقدير من اسم
   الخلفية. سرعة القراءة من الكابشن الفعلي capEff حرفًا/ثانية،
   والإصلاح بضغطة يمدّ المدة لحد القراءة بسقف 15ث ويُحفظ في
   dirStore كمدد r63 فلا يضيع عند إعادة التوليد. الغامق لا يُصلح
   تلقائيًا — نقترح خلفية أفتح/هوك ولا ندّعي غير ذلك. */
var READ_CPS64=17,LUM_MIN64=55;
function firstFrameLuminance64(){
 if(!lastScenes.length)return null;
 var cv=document.createElement('canvas');cv.width=108;cv.height=192;
 var c=cv.getContext('2d');if(!c)return null;
 drawVert(c,108,192,lastScenes,0.1);
 var d;try{d=c.getImageData(0,0,108,192).data}catch(e){return null}
 var sum=0,n=0;
 for(var i=0;i<d.length;i+=16){sum+=0.2126*d[i]+0.7152*d[i+1]+0.0722*d[i+2];n++}
 return n?Math.round(sum/n*10)/10:null}
function readingScenes64(){
 return (lastScenes||[]).map(function(sc,idx){
  var cap=stripTags41(sc.capEff||sc.textEff||sc.text);
  var dur=+sc.dur||0,cps=dur>0?cap.length/dur:0;
  return {scene:idx+1,chars:cap.length,dur:Math.round(dur*10)/10,
   cps:Math.round(cps*10)/10,need:Math.ceil(cap.length/READ_CPS64*10)/10,
   fast:cps>READ_CPS64}})}
function preflight64(lumMin){ /* عتبة قابلة للمعايرة، الافتراضي حد المالك ~55 */
 var LUM=(typeof lumMin==='number'&&isFinite(lumMin)&&lumMin>0)?lumMin:LUM_MIN64;
 var sc=lastScenes||[];
 if(!sc.length)return {ok:false,ready:false,issues:0,notes:0,
  msg:'⚠️ لا مشاهد بعد — جهّز القصة الأول وبعدين افحص قبل التصدير.'};
 var lum=firstFrameLuminance64(),total=sc.reduce(function(a,s){return a+(+s.dur||0)},0);
 var read=readingScenes64(),fast=read.filter(function(r){return r.fast});
 var voice=(typeof voiceDur==='number'&&voiceDur>0)?voiceDur:0;
 var vdiff=voice?Math.round((voice-total)*10)/10:0;
 var issues=[],notes=[],lines=['🔎 فحص قبل التصدير — '+sc.length+' مشهد، الإجمالي '+total.toFixed(1)+' ثانية.'];
 if(lum==null){notes.push('تعذر قياس سطوع أول فريم في المتصفح ده');
  lines.push('ℹ️ سطوع أول فريم: تعذر قياسه هنا — بص على المعاينة بعينك قبل التصدير.')}
 else if(lum<LUM){issues.push('أول فريم غامق ('+lum+')');
  lines.push('⚠️ أول فريم غامق: متوسط إضاءته '+lum+' من 255 (الحد المريح ~'+LUM+') — اللي يشوف من بره ممكن ما يدخلش. الإصلاح المقترح بيدك: اختر خلفية أفتح للمشهد الأول من مخرج المشاهد أو اكتب هوكًا فاتحًا واضحًا، وبعدين أعد الفحص. (لا إصلاح تلقائي هنا — الخلفية قرارك.)')}
 else lines.push('✅ أول فريم فاتح: متوسط إضاءته '+lum+' من 255 (فوق حد ~'+LUM+').');
 if(fast.length){fast.forEach(function(r){
   issues.push('كابشن مشهد '+r.scene+' سريع ('+r.cps+' حرف/ث)');
   lines.push('⚠️ مشهد '+r.scene+': الكابشن '+r.chars+' حرف في '+r.dur+' ثانية = '+r.cps+' حرف/ثانية، أسرع من قراءة مريحة (~'+READ_CPS64+') — يحتاج '+r.need+' ثانية'+(r.need>15?'، وحتى سقف 15 ثانية لا يكفيه وحده: قصّر الكابشن كمان من كابشن هوك المشهد.':'. دوس «🐢 مدّ مدد المشاهد السريعة» ويتمد لحد القراءة.'))})}
 else lines.push('✅ سرعة قراءة الكابشن مريحة في كل المشاهد (≤'+READ_CPS64+' حرف/ثانية).');
 if(!voice){notes.push('بلا تعليق صوتي');
  lines.push('ℹ️ بلا تعليق صوتي — ملاحظة لا خطأ: الفيديو هيتصدّر بالموسيقى والكابشن بس.')}
 else if(Math.abs(vdiff)>1){issues.push(vdiff>0?'الصوت أطول من المشاهد':'الصوت أقصر من المشاهد');
  lines.push('⚠️ التعليق الصوتي '+(vdiff>0?'أطول':'أقصر')+' من إجمالي المشاهد بـ'+Math.abs(vdiff).toFixed(1)+' ثانية (صوتك '+voice.toFixed(1)+'ث والمشاهد '+total.toFixed(1)+'ث) — '+(vdiff>0?'آخر كلامك هيتقطع أو يفضل صوت بعد آخر مشهد.':'هيبقى سكوت في آخر الفيديو بعد ما صوتك يخلص.')+' الإصلاح: دوس «🎙️ زامن المشاهد مع وقفات صوتي» أو «⏱️ اضبط مدد المشاهد على صوتي» تحت، وبعدين أعد الفحص.')}
 else lines.push('✅ التعليق الصوتي مطابق: صوتك '+voice.toFixed(1)+'ث والمشاهد '+total.toFixed(1)+'ث (فرق '+Math.abs(vdiff).toFixed(1)+'ث).');
 var ready=issues.length===0;
 lines.push(ready?'✅ جاهز للتصدير — لا مشاكل في الفحص ده. دوس «📤 صدّر فيديو عمودي 9:16».'
  :'⛔ '+issues.length+' مشكلة قبل التصدير: '+issues.join('؛ ')+'. صلّحها وأعد الفحص — التصدير شغال لو عايز، بس دي اللي هتوجع المشاهد.');
 return {ok:true,ready:ready,issues:issues.length,issueList:issues,notes:notes.length,
  luminance:lum,total:Math.round(total*10)/10,voice:voice,voiceDiff:vdiff,
  reading:read,fast:fast,msg:lines.join('\n')}}
function fixReadingSpeed64(){
 if(!lastScenes.length)return {ok:false,changed:[],remaining:[],
  msg:'⚠️ لا مشاهد بعد — جهّز القصة الأول.'};
 var read=readingScenes64(),changed=[],remaining=[];
 read.forEach(function(r,idx){
  if(!r.fast)return;
  var target=Math.min(15,r.need),sc=lastScenes[idx];
  if(target>(+sc.dur||0)+0.049){
   var cur=sanitizeDir(dirStore[dirKey(sc)])||{};cur.dur=target;
   delete dirStore[dirKey(sc)];dirStore[dirKey(sc)]=sanitizeDir(cur);
   changed.push({scene:r.scene,from:r.dur,to:target,cps:r.cps,
    chars:r.chars,need:r.need});}
  if(r.need>15)remaining.push({scene:r.scene,chars:r.chars,need:r.need,
   cpsAfter:Math.round(r.chars/15*10)/10})});
 if(!changed.length&&!remaining.length)return {ok:true,changed:changed,
  remaining:remaining,msg:'✅ سرعة قراءة الكابشن مريحة أصلًا في كل المشاهد (≤'+READ_CPS64+' حرف/ثانية) — ما اتغيرش حاجة.'};
 var saved=saveDirector();applyDirector(lastScenes);renderDirector();
 drawVert($('mgVert').getContext('2d'),540,960,lastScenes,vertPreviewT());
 var lines=[changed.length?'🐢 اتمدّت مدد المشاهد السريعة لحد قراءة مريحة (~'+READ_CPS64+' حرف/ثانية):'
  :'🐢 لا مدد جديدة تُمدّ — اللي يتبقى أسرع من أن تصلحه المدة وحدها:'];
 changed.forEach(function(ch){lines.push('✅ مشهد '+ch.scene+': '+ch.from+' ← '+ch.to+' ثانية ('+ch.chars+' حرف كانت '+ch.cps+' حرف/ثانية).')});
 remaining.forEach(function(rm){lines.push('⚠️ مشهد '+rm.scene+' لسه سريع حتى بعد سقف 15 ثانية: '+rm.chars+' حرف تحتاج '+rm.need+' ثانية ('+rm.cpsAfter+' حرف/ثانية عند السقف) — قصّر كابشنه من كابشن هوك المشهد، المدة وحدها لا تكفي.')});
 lines.push(saved?'المدد الجديدة اتحفظت على جهازك وهتفضل بعد إعادة توليد المشاهد. دوس «🔎 فحص قبل التصدير» للتأكد.'
  :'⚠️ تخزين الجهاز مليان فالحفظ المحلي اترفض — احفظ القصة في المكتبة عشان المدد تفضل جواها.');
 return {ok:true,changed:changed,remaining:remaining,saved:saved,msg:lines.join('\n')}}
preBtn.onclick=function(){packOut.textContent=preflight64().msg};
fixReadBtn.onclick=function(){packOut.textContent=fixReadingSpeed64().msg};

/* جولة 52: لوحة شجرة الفروع تحت محرر الفرع */
var treeBox52=el('div');treeBox52.id='mgBranchTree52';
treeBox52.setAttribute('aria-label','خريطة شجرة الفروع التفاعلية');
treeBox52.appendChild(el('h4',null,'🌳 شجرة الفروع — كل اختيارات القصة في مكان واحد'));
var treeOut52=el('div','mergeOut','');treeOut52.id='mgBranchTreeOut52';
treeOut52.setAttribute('role','status');
var treeBtns52=el('div','mergeRow');treeBtns52.id='mgBranchTreeBtns52';
treeBox52.appendChild(treeOut52);treeBox52.appendChild(treeBtns52);
function renderBranchTree52(){
 var tree=branchTree52(lastScenes);
 treeOut52.textContent=branchTreeText52(tree);
 treeBtns52.innerHTML='';
 tree.nodes.forEach(function(n){
  var jump=el('button','mergeBtn2','✏️ عدّل فرع مشهد '+n.scene);
  jump.setAttribute('aria-label','تعديل فرع ما بعد المشهد '+n.scene);
  jump.onclick=function(){dirScene=n.idx;renderDirector();
   drawVert($('mgVert').getContext('2d'),540,960,lastScenes,vertPreviewT())};
  treeBtns52.appendChild(jump);
  if(n.complete&&n.on){
   var tog=el('button','mergeBtn2','🔀 بدّل اختيار مشهد '+n.scene+' لـ'+(n.pick==='b'?'أ':'ب'));
   tog.setAttribute('aria-label','تبديل الاختيار المحفوظ لفرع ما بعد المشهد '+n.scene);
   tog.onclick=function(){var sc=lastScenes[n.idx];if(!sc||!sc.choice)return;
    var ch=JSON.parse(JSON.stringify(sc.choice));
    ch.pick=ch.pick==='b'?'a':'b';dirScene=n.idx;setSceneDir({choice:ch})};
   treeBtns52.appendChild(tog)}});
 return tree}
dirBox.appendChild(choiceBox);
dirBox.appendChild(treeBox52);
var heroesRow=$('mgHeroes');
if(heroesRow&&heroesRow.parentNode)heroesRow.parentNode.insertBefore(dirBox,heroesRow.nextSibling);
function renderDirector(){
 sceneRow.innerHTML='';
 lastScenes.forEach(function(sc,i){var b=el('button','mergeBtn2'+(i===dirScene?' on':''),
   'مشهد '+(i+1)+' · '+sc.dur+'ث');
  b.setAttribute('aria-label','تعديل المشهد '+(i+1)+': '+String(sc.text||'').slice(0,40));
  b.onclick=function(){dirScene=i;renderDirector();
   drawVert($('mgVert').getContext('2d'),540,960,lastScenes,vertPreviewT())};
  sceneRow.appendChild(b)});
 var sc=lastScenes[dirScene];
 [[camRow,sc?sc.cam:'auto'],[transRow,sc?sc.trans:'fade'],[poseRow,sc?sc.pose:'auto'],[gestureRow,sc?sc.gesture:'auto'],[ambRow,sc?sc.amb:'none'],[gradeRow,sc?sc.grade:'none'],[frameRow,sc?sc.frame:'medium'],[enterRow,sc?sc.enter:'none'],[exitRow,sc?sc.exit:'none'],[heroRow,sc?sc.hero:'auto']]
 .forEach(function(pair){[].forEach.call(pair[0].children,function(b){
   b.classList.toggle('on',b.dataset.val===pair[1])})});
 durLbl.textContent=sc?'مدة المشهد: '+sc.dur+' ثانية':'';
 if(document.activeElement!==capInput)capInput.value=sc?(sc.cap||''):'';
 var ch=sc?sc.choice:null;
 ['q','a','b','alt','alt2','alt3','altCap','alt2Cap','alt3Cap'].forEach(function(k){
  if(document.activeElement!==choiceInputs[k])choiceInputs[k].value=ch?ch[k]:''});
 ['altBg','altHero','alt2Bg','alt2Hero','alt3Bg','alt3Hero','altCam','altTrans','altPose','altGesture','alt2Gesture','alt3Gesture','alt2Cam','alt2Trans','alt2Pose','alt3Cam','alt3Trans','alt3Pose','altMusic','alt2Music','alt3Music'].forEach(function(k){
  if(document.activeElement!==choiceSel[k])choiceSel[k].value=ch?(ch[k]||''):''});
 ['altDur','alt2Dur','alt3Dur'].forEach(function(k){
  if(document.activeElement!==choiceSel[k])choiceSel[k].value=ch&&ch[k]?String(ch[k].toFixed(1)):''});
 choiceStatus.textContent=!sc?'':dirScene>=lastScenes.length-1
  ?'الفرع بيتحط بعد مشهد له مشهد تالٍ.'
  :sc.choiceOn?('✅ فرع شغال بعد هذا المشهد — الاختيار المحفوظ للتصدير: '
    +(ch.pick==='b'?ch.b:ch.a)+(ch.alt3?' — فرع من ثلاثة مشاهد ثم التقاء':ch.alt2?' — فرع من مشهدين ثم التقاء':'')+((ch.altBg||ch.altHero||ch.alt2Bg||ch.alt2Hero||ch.alt3Bg||ch.alt3Hero)?' — بخلفية/بطل بديلة':'')+((ch.altCam||ch.altTrans||ch.altPose||ch.alt2Cam||ch.alt2Trans||ch.alt2Pose||ch.alt3Cam||ch.alt3Trans||ch.alt3Pose)?' — بكاميرا/انتقال/وضع بديلة':'')+((ch.altGesture||ch.alt2Gesture||ch.alt3Gesture)?' — بإيماءة بديلة':'')+((ch.altDur||ch.altMusic||ch.alt2Dur||ch.alt2Music||ch.alt3Dur||ch.alt3Music)?' — بمدة/موسيقى بديلة':'')+((ch.altCap||ch.alt2Cap||ch.alt3Cap)?' — بكابشن بديل':''))
  :ch?'مسودة فرع ناقصة — أكمل الحقول الأساسية واحفظ.'
  :'لا فرع بعد هذا المشهد — اكتبه واحفظه (والمشهد الثاني البديل اختياري)، والمشاهد هيختار أثناء المعاينة.';
 fillBgSel(bgSearch.value.trim());renderBranchTree52()}
function wrapText(c,text,maxW){var words=text.split(/\s+/),lines=[],line='';
 words.forEach(function(w){var t=line?line+' '+w:w;if(c.measureText(t).width>maxW&&line){lines.push(line);line=w}else line=t});
 if(line)lines.push(line);return lines.slice(0,4)}
/* كلمة الكابشن الحالية بتوقيت المشهد (تتبع كاريوكي) */
function captionWordAt(text,frac){var words=text.split(/\s+/).filter(Boolean);
 if(!words.length)return -1;
 return Math.min(words.length-1,Math.max(0,Math.floor(frac*words.length)))}
/* ===== جولة 12: مخرج كابشن القصة العمودية =====
   النمط/الحجم/المكان/تتبع الكلمة محفوظة على الجهاز ومطهّرة من القيم
   التالفة، وتظهر في المعاينة والتصدير مع احترام مناطق الأمان. */
var CAPTION_STYLES=[
 ['classic','💬 كلاسيكي',{box:'rgba(8,6,24,.82)',text:'#ffffff',hi:'#f59e0b',hiText:'#1b0b2e',stroke:null}],
 ['pop','🟡 صارخ',{box:'none',text:'#fde047',hi:'#db2777',hiText:'#ffffff',stroke:'rgba(0,0,0,.92)'}],
 ['cinema','🎞️ سينمائي',{box:'rgba(0,0,0,.68)',text:'#f8fafc',hi:'#f8fafc',hiText:'#111827',stroke:null}],
 ['neon','🌃 نيون',{box:'rgba(12,4,36,.80)',text:'#a5f3fc',hi:'#ec4899',hiText:'#ffffff',stroke:'rgba(8,47,73,.9)'}]];
var CAPTION_SIZES=[['s','🔡 صغير',.85],['m','🔤 متوسط',1],['l','🔠 كبير',1.18],['xl','🅰️ ضخم',1.38]];
var CAPTION_POS=[['bottom','⬇️ تحت'],['mid','↕️ وسط'],['top','⬆️ فوق']];
function sanitizeCaption(c){var o={style:'classic',size:'m',pos:'bottom',karaoke:true};
 if(c&&typeof c==='object'){
  if(CAPTION_STYLES.some(function(x){return x[0]===c.style}))o.style=c.style;
  if(CAPTION_SIZES.some(function(x){return x[0]===c.size}))o.size=c.size;
  if(CAPTION_POS.some(function(x){return x[0]===c.pos}))o.pos=c.pos;
  if(typeof c.karaoke==='boolean')o.karaoke=c.karaoke;}
 return o}
var vertCaption=sanitizeCaption(null);
try{vertCaption=sanitizeCaption(JSON.parse(localStorage.getItem('animstudio_vert_caption_v1')||'null'))}catch(e){}
function captionCfg(style){return (CAPTION_STYLES.filter(function(x){return x[0]===style})[0]||CAPTION_STYLES[0])[2]}
function captionLabel(){var f=CAPTION_STYLES.filter(function(x){return x[0]===vertCaption.style})[0];
 return f?f[1].replace(/^\S+\s/,''):vertCaption.style}
function vertPoseFor(idx,p,total){
 if(idx===0&&p<.45)return 'wave';           /* هوك: البطل يلوّح */
 if(idx===total-1&&p>.5)return 'jump';      /* خاتمة: قفزة فرحة */
 if(p>.18&&p<.85)return 'walk';             /* وسط المشهد: حركة */
 return 'stand';
}
/* جولة 8: مزامنة شفاه البطل مع مستوى صوت التعليق (مرساة فم لكل وضع) */

/* جولة 9: شكل الفم حسب حرف الكابشن الحالي (viseme عربي تقريبي):
   م/ب إغلاق، و/ش/ج تدوير، س/ز/ف أسنان، ا/ع/ه فتح واسع */
function mouthShapeAt(text,frac){
 var letters=String(text||'').replace(/[^\u0621-\u064A]/g,'');
 if(!letters.length)return 'open';
 var ch=letters[Math.min(letters.length-1,Math.max(0,Math.floor(frac*letters.length)))];
 if('مب'.indexOf(ch)>=0)return 'closed';
 if('وشج'.indexOf(ch)>=0)return 'round';
 if('سزصثذظف'.indexOf(ch)>=0)return 'teeth';
 if('اآأإعهحخغ'.indexOf(ch)>=0)return 'wide';
 return 'open'}
var voiceEnv=null,ttsTalking=false;
function voiceLevelAt(t){
 if(voiceEnv&&voiceEnv.length&&t>=0&&t<voiceDur){
  var i=Math.min(voiceEnv.length-1,Math.floor(t/.05));
  var a=voiceEnv[Math.max(0,i-1)],b=voiceEnv[i],d=voiceEnv[Math.min(voiceEnv.length-1,i+1)];
  return Math.max(0,Math.min(1,(a+b*2+d)/4));}
 if(ttsTalking)return Math.max(0,Math.min(1,.38+.34*Math.sin(t*12.7)*Math.sin(t*5.3+1.2)));
 return -1;}
/* جولة 18: شكل الفم من تحليل طيفي لصوت التعليق نفسه لا من توقيت
   الكابشن: طاقة نطاقات (300/700/1500/3500/6500 هرتز بغورتزل) ومعدل
   عبور الصفر لكل إطار 50ms — عالٍ+عبور كثير = أسنان (س/ش/ف)،
   منخفض مهيمن = تدوير (و/م)، متوسط قوي = فتح واسع (ا)، غيره فتح.
   بلا تعليق مسجل يرجع لشكل حرف الكابشن كما كان. */
var voiceSpec=null;
function voiceShapeAt(t,text,frac){
 if(voiceSpec&&voiceSpec.length&&t>=0&&t<voiceDur)
  return voiceSpec[Math.min(voiceSpec.length-1,Math.floor(t/.05))];
 return mouthShapeAt(text,frac);}
/* جولة 19: FFT حقيقي 1024 بدل غورتزل أحادي التردد — غورتزل كان
   يفوّت فورمانت «إي» الثاني (~2290 هرتز بين نطاقيه) فيصنّفها تدويرًا،
   ويفوّت طاقة «س» عريضة النطاق فيصنّفها فتحًا واسعًا. نطاقات FFT:
   منخفض 120-450، متوسط 450-1200، علوي 1200-1900، مفرود 1900-3400
   (فورمانت إي)، عالٍ 4000-9500 (صفير س/ش)، وجزئي 90-260 لهمهمة م.
   عالٍ+عبور صفر كثير=أسنان، مفرود قوي=أسنان مفرودة (إي)، همهمة
   منخفضة شبه خالصة=إغلاق (م/ب)، منخفض مهيمن=تدوير (و)،
   متوسط/علوي مهيمن=فتح واسع (ا/ع)، غيره فتح. */
function fftBands1024(re,im){
 var n=1024;
 for(var i=1,j=0;i<n;i++){var bit=n>>1;for(;j&bit;bit>>=1)j^=bit;j|=bit;
  if(i<j){var tr=re[i];re[i]=re[j];re[j]=tr;var ti=im[i];im[i]=im[j];im[j]=ti}}
 for(var len=2;len<=n;len<<=1){var ang=-2*Math.PI/len,wr=Math.cos(ang),wi=Math.sin(ang);
  for(var i2=0;i2<n;i2+=len){var cwr=1,cwi=0;
   for(var k=0;k<len/2;k++){var a=i2+k,b=a+len/2;
    var vr=re[b]*cwr-im[b]*cwi,vi=re[b]*cwi+im[b]*cwr;
    re[b]=re[a]-vr;im[b]=im[a]-vi;re[a]+=vr;im[a]+=vi;
    var nwr=cwr*wr-cwi*wi;cwi=cwr*wi+cwi*wr;cwr=nwr}}}
 return [re,im]}
/* جولة 21: تقدير f0 بارتباط ذاتي على عيّنة مخفّضة ×4 (~30 ألف عملية
   للإطار) لتطبيع النطاقات لصوت طفل عالٍ: عند f0=400 كانت توافقيات
   الأساسي تملأ النطاق المنخفض فيُصنَّف «و/إي» إغلاقًا. الحل: إزاحة
   حدود النطاقات بمعامل (f0/120)^0.35 (إزاحة الفورمانت الفعلية) +
   تعويض ميل طيفي (f/500)^t يتدرج من صفر عند f0≤290 إلى 1 عند
   f0≥420 فيرفع الفورمانت العليا فوق هيمنة الأساسي. بلا ثقة ارتباط
   (صفير/ضوضاء) يبقى السلوك كما جولة 20. قياس اصطناعي: 15/20 ← 19/20
   عبر رجل/نسائية/طفل 330/400/450؛ «م» طفل 450 تظل تدويرًا (طيفها
   شبه مطابق لـ«و» في الاصطناعي — حد موثق). */
function estimateF0(mono,sr){
 var dsr=sr/4,dn=Math.min(512,Math.floor(mono.length/4));
 if(dn<64)return{f0:0,conf:0};
 var d=new Float64Array(dn),e0=0,j,lag;
 for(j=0;j<dn;j++){var o=j*4;d[j]=(mono[o]+mono[o+1]+mono[o+2]+mono[o+3])*.25;e0+=d[j]*d[j]}
 if(e0<=0)return{f0:0,conf:0};
 var minLag=Math.max(2,Math.floor(dsr/520)),maxLag=Math.min(Math.floor(dsr/65),dn-1);
 var best=-1,bestLag=0,ac=new Float64Array(maxLag+1);
 for(lag=minLag;lag<=maxLag;lag++){var s=0,m=dn-lag;
  for(j=0;j<m;j++)s+=d[j]*d[j+lag];
  ac[lag]=s/e0;if(ac[lag]>best){best=ac[lag];bestLag=lag}}
 /* أقصر تأخر ضمن 90% من الأفضل حتى لا نهبط أوكتافًا كاملًا */
 for(lag=minLag;lag<=maxLag;lag++)if(ac[lag]>=best*.9){bestLag=lag;best=ac[lag];break}
 return{f0:bestLag?dsr/bestLag:0,conf:best}}
function computeVoiceSpec(buf,env){try{
 var sr=buf.sampleRate,win=Math.max(1,Math.floor(sr*.05)),n=Math.ceil(buf.length/win),chs=[];
 for(var k=0;k<buf.numberOfChannels;k++)chs.push(buf.getChannelData(k));
 var baseRanges=[[90,260],[120,450],[450,1200],[1200,1900],[1900,3800],[4000,9500]],shapes=[];
 var re=new Float64Array(1024),im=new Float64Array(1024),mono=new Float64Array(win);
 for(var i=0;i<n;i++){
  if(env&&env[i]<.08){shapes.push('closed');continue}
  var start=i*win,len=Math.min(1024,buf.length-start);
  if(len<64){shapes.push('closed');continue}
  var zcr=0,prev=0,mlen=Math.min(win,buf.length-start);
  for(var j0=0;j0<mlen;j0++){var mv=0;
   for(var k0=0;k0<chs.length;k0++)mv+=chs[k0][start+j0];mono[j0]=mv/chs.length}
  for(var j=0;j<1024;j++){
   var v=j<len?mono[j]:0;
   if(j<len){if(j&&((v>=0)!==(prev>=0)))zcr++;prev=v}
   re[j]=v*(.5-.5*Math.cos(2*Math.PI*j/1023));im[j]=0}
  zcr/=len;
  var est=estimateF0(mono.subarray(0,mlen),sr),scale=1,tilt=0;
  if(est.conf>.45&&est.f0>140){
   scale=Math.min(1.75,Math.pow(est.f0/120,.35));
   tilt=Math.max(0,Math.min(1,(est.f0-290)/130));}
  var ranges=baseRanges.map(function(rg){return[rg[0]*scale,rg[1]*scale]});
  fftBands1024(re,im);
  var bands=[0,0,0,0,0,0],binHz=sr/1024,cenN=0,cenD=0;
  for(var b=1;b<512;b++){var f=b*binHz,
    e=(re[b]*re[b]+im[b]*im[b])*(tilt?Math.pow(f/500,tilt):1);
   for(var r=0;r<6;r++)if(f>=ranges[r][0]&&f<ranges[r][1])bands[r]+=e;
   if(f>=90*scale&&f<9500*scale){cenN+=f*e;cenD+=e}}
  var tot=bands[1]+bands[2]+bands[3]+bands[4]+bands[5]+1e-12;
  var low=bands[1]/tot,mid=bands[2]/tot,up=bands[3]/tot,
      spread=bands[4]/tot,hi=bands[5]/tot,cen=cenD?cenN/cenD:0,
      rest=mid+up+spread;
  /* جولة 20: ضبط لأصوات نسائية/أطفال (f0 أعلى وفورمانت مزاحة لأعلى):
     نطاق المفرود اتسع لـ3800 (فورمانت إي الطفل ~3200) وعتبته نزلت،
     والإغلاق لم يعد يشترط نطاق 90-260 (f0 الطفل فوقه أصلًا) بل منخفض
     مهيمن + بقية طيفية ضعيفة لكن موجودة + مركز طيفي منخفض — فالنغمة
     النقية 300 بلا بقية تظل تدويرًا لا إغلاقًا. */
  shapes.push(
   hi>.32&&zcr>.12?'teeth':
   spread>.13&&spread>mid*1.4?'teeth':
   low>.72&&rest>.015&&rest<.28&&cen<620*scale?'closed':
   low>.50?'round':
   mid+up>.48?'wide':'open');}
 /* تنعيم وسيطي: إطار شاذ وحده بين جارين متفقين يُصحَّح فلا يرفّ الفم */
 for(var m=1;m<shapes.length-1;m++)
  if(shapes[m-1]===shapes[m+1]&&shapes[m]!==shapes[m-1])shapes[m]=shapes[m-1];
 return shapes}catch(e){return null}}
function drawTalkMouth(c,cx,top,cw,ch,pose,level,u,shape,heroId){
 if(level<0)return;
 var hero=HEROES[heroId]||HEROES[vertHero]||HEROES.kid;
 var an26=heroAnchor(hero,pose);var mx=cx-cw/2+an26.mouth[0]*cw,my=top+an26.mouth[1]*ch;
 var mw=ch*hero.mw,mh=2+level*ch*.030;
 /* تغطية الفم المرسوم بلون بشرة البطل ثم فم يتشكل حسب الحرف والصوت */
 var covRx=Math.min(mw*.88,ch*.050);c.fillStyle=hero.skin;c.beginPath();c.ellipse(mx,my,covRx,covRx*.74,0,0,7);c.fill();
 if(level<.08||shape==='closed'){c.strokeStyle='#7c2d12';c.lineWidth=Math.max(2,3*u);c.lineCap='round';
  c.beginPath();c.arc(mx,my-ch*.012,mw*(shape==='closed'?.26:.34),Math.PI*.18,Math.PI*.82);c.stroke();return}
 var rx=mw*.40,ry=mh*.62;
 if(shape==='round'){rx=mw*.20;ry=mh*.78}
 else if(shape==='teeth'){rx=mw*.46;ry=Math.max(2.2*u,mh*.30)}
 else if(shape==='wide'){rx=mw*.38;ry=mh*.85}
 c.fillStyle='#5b1a10';c.beginPath();c.ellipse(mx,my+mh*.18,rx,ry,0,0,7);c.fill();
 c.fillStyle='#fff';c.beginPath();c.ellipse(mx,my+mh*.18-ry*.55,rx*.85,Math.max(1.6*u,ry*(shape==='teeth'?.62:.34)),0,Math.PI,0);c.fill();
 if(shape!=='teeth'){c.fillStyle='#d95d6a';c.beginPath();c.ellipse(mx,my+mh*.18+ry*.55,rx*.6,ry*.38,0,0,7);c.fill()}
 c.strokeStyle='rgba(90,35,15,.85)';c.lineWidth=Math.max(1.4,2*u);
 c.beginPath();c.ellipse(mx,my+mh*.18,rx,ry,0,0,7);c.stroke();}
/* جولة 24: حيوية مفصلية للبطل المصوّر — الصورة الثابتة تُرسم ثلاث
   شرائح (رأس/جذع/ساقان) تدور كلٌّ حول مفصلها (رقبة/خصر) بزوايا صغيرة:
   تنفس للجذع، تمايل وإيماء كلام للرأس، معاكسة دوران عند المشي، والساقان
   ثابتتان على الأرض. محور الدوران عند خط القص نفسه فلا تنفتح فجوة عند
   المفصل، وتداخل ٣٪ يخفي الحد. تقليل الحركة = رسم واحد ثابت كما قبل. */
function heroAliveAngles(t,pose,level){
 if(reduceMotion)return{head:0,torso:0,breath:1};
 var lv=Math.max(0,Math.min(1,level||0));
 /* جولة 30: متابعة وتداخل (follow-through) — الرأس يتأخر طوريًا خلف
    الجذع (~0.35ث تنفسًا، ~0.08ث مشيًا) فلا يتحرك الجسم كقطعة واحدة */
 var head=Math.sin(t*1.7-.6)*.018+lv*Math.sin(t*11-.5)*.012;
 var torso=Math.sin(t*2.2)*.006;
 if(pose==='walk'){torso+=Math.sin(t*9)*.02;head-=Math.sin(t*9-.75)*.013}
 else if(pose==='wave'){head+=.02+Math.sin(t*6)*.01;torso+=.008}
 else if(pose==='jump'){head-=.015;torso-=.012}
 return{head:head,torso:torso,breath:1+Math.sin(t*2.2)*.004}}
/* جولة 31: حركة ثانوية للشعر وحافة الملابس — شريحتان إضافيتان فوق
   شرائح الجسم: شريحة الشعر (أعلى الرأس) تدور بزاوية إضافية متأخرة
   الطور خلف الرأس، وشريحة حافة الملابس حول الخصر تتأرجح عكس طور
   الجذع، فلا يبدو البطل صورة صلبة. زوايا صغيرة (≤0.035) ومحاور عند
   خط القص نفسه وتداخل يخفي الحد، والوجه (عين/فم) أسفل شريحة الشعر
   فلا يتشوه. حتمية في (الزمن،الوضع،مستوى الصوت) فتتطابق المعاينة
   والتصدير. تقليل الحركة = صفر. */
function secondaryAt(t,pose,level){
 if(reduceMotion)return{hair:0,hem:0};
 var lv=Math.max(0,Math.min(1,level||0));
 var hair=Math.sin(t*1.7-1.15)*.014+lv*Math.sin(t*11-1.1)*.008;
 var hem=Math.sin(t*2.2-1.0)*.010;
 if(pose==='walk'){hair-=Math.sin(t*9-1.35)*.020;hem+=Math.sin(t*9-1.6)*.022}
 else if(pose==='wave'){hair+=Math.sin(t*6-1.0)*.014;hem+=Math.sin(t*6-1.4)*.012}
 else if(pose==='jump'){hair-=.026+Math.sin(t*7)*.006;hem+=.020+Math.sin(t*7-1.2)*.008}
 return{hair:Math.max(-.04,Math.min(.04,hair)),hem:Math.max(-.04,Math.min(.04,hem))}}
function drawHeroAlive(c,img,cx,top,cw,ch,hero,t,pose,level){
 var a=heroAliveAngles(t,pose,level);
 if(!a.head&&!a.torso&&a.breath===1){c.drawImage(img,cx-cw/2,top,cw,ch);return a}
 var neck=Math.min(.42,(heroAnchor(hero,pose).mouth[1]+.095)),waist=.60,ov=.03;
 var bands=[[waist,1,0,waist],[neck,waist+ov,a.torso,waist],[0,neck+ov,a.head,neck]];
 for(var i=0;i<bands.length;i++){var b=bands[i];
  c.save();c.beginPath();c.rect(cx-cw,top+b[0]*ch,cw*2,(b[1]-b[0])*ch);c.clip();
  var py=top+b[3]*ch;
  c.translate(cx,py);c.rotate(b[2]);
  if(i===1)c.scale(1,a.breath);
  c.translate(-cx,-py);
  c.drawImage(img,cx-cw/2,top,cw,ch);c.restore()}
 /* جولة 31: شريحتا الحركة الثانوية فوق الجسم — الشعر يدور مع الرأس
    مضافًا إليه تأخره الخاص حول خط أسفل الشعر، وحافة الملابس تدور مع
    الجذع مضافًا إليها تأرجحها حول الخصر */
 var sec=secondaryAt(t,pose,level);a.secondary=sec;
 var hairLine=Math.max(.10,neck*.58);
 var over=[[0,hairLine+ov,a.head+sec.hair,hairLine],
           [waist-.10,waist+.02,a.torso+sec.hem,waist]];
 for(var j=0;j<over.length;j++){var o=over[j];
  c.save();c.beginPath();c.rect(cx-cw,top+o[0]*ch,cw*2,(o[1]-o[0])*ch);c.clip();
  var oy=top+o[3]*ch;
  c.translate(cx,oy);c.rotate(o[2]);c.translate(-cx,-oy);
  c.drawImage(img,cx-cw/2,top,cw,ch);c.restore()}
 return a}
/* جولة 25: رمش طبيعي — دورة ~٣٫٧ث بتوقيت يتنوع حتميًا بين الدورات
   (لا رفرفة منتظمة كالروبوت)، إغلاق ٠٫١٦ث بمنحنى جيبي. الجفن بلون
   بشرة البطل يغطي العين بمقدار الإغلاق مع خط رمش عند الإغلاق الكامل،
   ويتبع دوران الرأس حول الرقبة كالفم تمامًا. تقليل الحركة = لا رمش. */
function blinkPhase(t){
 if(reduceMotion)return 0;
 var cyc=Math.floor(t/3.7),ph=t-cyc*3.7;
 var off=((cyc*2654435761)%1000)/1000*1.6; /* إزاحة حتمية ٠–١٫٦ث */
 var x=ph-off;if(x<0||x>.16)return 0;
 return Math.sin(Math.PI*x/.16)}
function drawBlink(c,cx,top,cw,ch,pose,t,headAng,heroId){
 var amt=blinkPhase(t);if(amt<=0)return 0;
 var hero=HEROES[heroId]||HEROES[vertHero]||HEROES.kid;
 if(!hero.eyes)return 0;
 var an26=heroAnchor(hero,pose);if(!an26.eyes)return 0;
 var neck=Math.min(.42,an26.mouth[1]+.095);
 for(var i=0;i<2;i++){
  var ey=an26.eyes[2];
  var ex=cx-cw/2+an26.eyes[i]*cw-(ey-neck)*ch*Math.sin(headAng||0);
  var eyy=top+ey*ch,rx=an26.eyes[3]*cw,ry=rx*.78*amt;
  c.fillStyle=hero.skin;c.beginPath();c.ellipse(ex,eyy-ry*.18,rx*1.12,Math.max(1,ry),0,0,7);c.fill();
  if(amt>.55){c.strokeStyle='rgba(60,30,15,.9)';c.lineWidth=Math.max(1.6,ch*.004);c.lineCap='round';
   c.beginPath();c.arc(ex,eyy-ry*.55,rx*.92,Math.PI*.22,Math.PI*.78);c.stroke()}}
 return amt}
/* جولة 27: نظرة وحواجب حية فوق مراسي العين المقاسة — قزحية تُرسم داخل
   بياض العين وتتحرك بحركات عين سريعة حتمية (saccades) كل ~١٫٥ث مع
   انتقال ناعم، تنجذب للكاميرا أثناء الكلام، وتنظر للأمام في المشي
   ولأعلى في القفز؛ والحاجب يُغطى بلون البشرة ويُعاد رسمه مرفوعًا
   بمقدار الحماس (صوت/تلويح/قفز). الرمش يُرسم بعدها فيغطيها طبيعيًا.
   تقليل الحركة = نظرة مستقيمة بلا إعادة رسم. */
function gazeAt(t,pose,level){
 if(reduceMotion)return{x:0,y:0,brow:0};
 var dirs=[[0,0],[.75,.08],[-.75,.08],[0,.5],[.5,-.32],[-.5,-.32],[0,0],[.6,.3],[-.6,.3]];
 var cyc=Math.floor(t/1.5),ph=t-cyc*1.5;
 var pick=function(k){return dirs[((k*2654435761)>>>8)%dirs.length]};
 var cur=pick(cyc),prev=pick(cyc-1);
 var m=ph<.14?(function(x){return x*x*(3-2*x)})(ph/.14):1;
 var x=prev[0]+(cur[0]-prev[0])*m,y=prev[1]+(cur[1]-prev[1])*m;
 var lv=Math.max(0,Math.min(1,level||0));
 if(lv>.22){x*=.38;y=y*.38-.08} /* أثناء الكلام: نظرة للكاميرا */
 if(pose==='walk')x+=.34;else if(pose==='wave')y-=.16;else if(pose==='jump')y-=.42;
 var brow=Math.min(1,(pose==='jump'?.75:pose==='wave'?.45:0)+lv*.75+Math.max(0,Math.sin(t*1.3))*.08);
 return{x:Math.max(-1,Math.min(1,x)),y:Math.max(-.65,Math.min(.65,y)),brow:brow}}
function drawGaze(c,cx,top,cw,ch,pose,t,headAng,heroId,level){
 if(reduceMotion)return{x:0,y:0,brow:0};
 var hero=HEROES[heroId]||HEROES[vertHero]||HEROES.kid;
 var an=heroAnchor(hero,pose);if(!an.eyes)return{x:0,y:0,brow:0};
 var g=gazeAt(t,pose,level);
 var neck=Math.min(.42,an.mouth[1]+.095);
 for(var i=0;i<2;i++){
  var ey=an.eyes[2];
  var ex=cx-cw/2+an.eyes[i]*cw-(ey-neck)*ch*Math.sin(headAng||0);
  var eyy=top+ey*ch,rx=an.eyes[3]*cw;
  /* حاجب: تغطية الأصلي ثم إعادة رسم مرفوع بالحماس */
  var browY=eyy-rx*1.22;
  c.fillStyle=hero.skin;c.beginPath();c.ellipse(ex,browY,rx*.98,rx*.23,0,0,7);c.fill();
  var by=browY-g.brow*rx*.30;
  c.strokeStyle='rgba(45,25,12,.88)';c.lineWidth=Math.max(1.6,ch*.0052);c.lineCap='round';
  c.beginPath();c.moveTo(ex-rx*.85,by+rx*.12);
  c.quadraticCurveTo(ex,by-rx*(.26+g.brow*.14),ex+rx*.85,by+rx*.12);c.stroke();
  /* بياض + قزحية متحركة + بؤبؤ + لمعة + خط رمش علوي */
  var erx=rx*.84;
  c.fillStyle='#fdf6ee';c.beginPath();c.ellipse(ex,eyy,erx,erx*.66,0,0,7);c.fill();
  var ix=ex+g.x*erx*.32,iy=eyy+g.y*erx*.16;
  c.fillStyle=hero.iris||'#6b3a1a';c.beginPath();c.arc(ix,iy,erx*.52,0,7);c.fill();
  c.fillStyle='#1a0f08';c.beginPath();c.arc(ix,iy,erx*.26,0,7);c.fill();
  c.fillStyle='#fff';c.beginPath();c.arc(ix-erx*.16,iy-erx*.18,Math.max(.8,erx*.11),0,7);c.fill();
  c.strokeStyle='rgba(40,20,10,.9)';c.lineWidth=Math.max(1.4,ch*.004);c.lineCap='round';
  c.beginPath();c.ellipse(ex,eyy,erx*1.02,erx*.64,0,Math.PI*1.04,Math.PI*1.96);c.stroke()}
 return g}
/* جولة 28: ابتسامة وخدود حية — الفم الصامت كان ثابتًا كما رُسم في
   الصورة مهما حماس المشهد. مقدار الابتسامة من الوضع (قفز/تلويح أعلى)
   ومستوى الصوت وتنفس بطيء حتمي؛ صامتًا تُغطى الشفاه الأصلية بلون
   البشرة ويُرسم قوس ابتسامة بعرض وعمق المقدار مع غمازتين وخدين
   ورديين يشتدان معه، وأثناء الكلام تبقى الخدود والغمازتان حول فم
   النطق فلا يتعارضان. تقليل الحركة = لا إعادة رسم. */
function smileAt(t,pose,level){
 if(reduceMotion)return 0;
 var base=pose==='jump'?.92:pose==='wave'?.72:pose==='walk'?.48:.38;
 var lv=Math.max(0,Math.min(1,level||0));
 return Math.max(0,Math.min(1,base+lv*.22+Math.sin(t*.9)*.05))}
function drawSmile(c,cx,top,cw,ch,pose,t,headAng,heroId,level){
 var amt=smileAt(t,pose,level);if(amt<=0)return 0;
 var hero=HEROES[heroId]||HEROES[vertHero]||HEROES.kid;
 var an=heroAnchor(hero,pose);
 var neck=Math.min(.42,an.mouth[1]+.095);
 var mx=cx-cw/2+an.mouth[0]*cw-(an.mouth[1]-neck)*ch*Math.sin(headAng||0);
 var my=top+an.mouth[1]*ch,mw=ch*hero.mw;
 /* خدان ورديان تحت العينين باتجاه الفم، يشتدان ويرتفعان مع الابتسامة */
 if(an.eyes){for(var i=0;i<2;i++){
  var ex=cx-cw/2+an.eyes[i]*cw-(an.eyes[2]-neck)*ch*Math.sin(headAng||0);
  var chx=ex+(mx-ex)*.30,chy=top+an.eyes[2]*ch+(my-(top+an.eyes[2]*ch))*.58-amt*ch*.006;
  var cr=Math.max(3,mw*.26);
  c.fillStyle='rgba(232,110,105,'+(0.05+amt*.08).toFixed(3)+')';
  c.beginPath();c.ellipse(chx,chy,cr,cr*.55,0,0,7);c.fill()}}
 var half=mw*(.26+amt*.15),lift=amt*ch*.010,depth=ch*(.004+amt*.011);
 if(level>=.08){ /* أثناء الكلام: غمازتان فقط حول فم النطق */
  c.strokeStyle='rgba(124,45,18,.75)';c.lineWidth=Math.max(1.4,ch*.0038);c.lineCap='round';
  [-1,1].forEach(function(d){c.beginPath();
   c.arc(mx+d*(half+mw*.10),my-lift*.4,mw*.10,d>0?Math.PI*1.15:Math.PI*1.55,d>0?Math.PI*1.85:Math.PI*1.25,d<0);c.stroke()});
  return amt}
 var covRx=Math.min(mw*.84,ch*.046);
 c.fillStyle=hero.skin;c.beginPath();c.ellipse(mx,my,covRx,covRx*.52,0,0,7);c.fill();
 if(amt>.78){ /* ابتسامة عريضة: هلال مفتوح بأسنان علوية */
  c.fillStyle='#5b1a10';c.beginPath();
  c.moveTo(mx-half,my-lift);
  c.quadraticCurveTo(mx,my+depth*2.1,mx+half,my-lift);
  c.quadraticCurveTo(mx,my+depth*.35,mx-half,my-lift);c.fill();
  c.fillStyle='#fff';c.beginPath();
  c.moveTo(mx-half*.86,my-lift+depth*.12);
  c.quadraticCurveTo(mx,my+depth*.62,mx+half*.86,my-lift+depth*.12);
  c.quadraticCurveTo(mx,my+depth*.30,mx-half*.86,my-lift+depth*.12);c.fill();
  c.strokeStyle='rgba(124,45,18,.9)';c.lineWidth=Math.max(1.6,ch*.0042);c.lineCap='round';
  c.beginPath();c.moveTo(mx-half,my-lift);
  c.quadraticCurveTo(mx,my+depth*2.1,mx+half,my-lift);c.stroke();
 }else{
  c.strokeStyle='#7c2d12';c.lineWidth=Math.max(2,ch*.005);c.lineCap='round';
  c.beginPath();c.moveTo(mx-half,my-lift);
  c.quadraticCurveTo(mx,my+depth*1.45,mx+half,my-lift);c.stroke();
  c.strokeStyle='rgba(190,90,70,.55)';c.lineWidth=Math.max(1.2,ch*.003);
  c.beginPath();c.moveTo(mx-half*.55,my+depth*1.15);
  c.quadraticCurveTo(mx,my+depth*1.75,mx+half*.55,my+depth*1.15);c.stroke()}
 [-1,1].forEach(function(d){c.strokeStyle='rgba(124,45,18,.7)';
  c.lineWidth=Math.max(1.3,ch*.0035);c.lineCap='round';c.beginPath();
  c.arc(mx+d*(half+mw*.07),my-lift,mw*.09,d>0?Math.PI*1.1:Math.PI*1.6,d>0?Math.PI*1.8:Math.PI*1.3,d<0);c.stroke()});
 return amt}
/* جولة 29: مبادئ تحريك كلاسيكية غائبة — انضغاط وتمدد مع ترقّب قبل
   القفز وانضغاط هبوط، ظل تلامس ناعم متعدد الطبقات يصغر ويخفت مع
   الارتفاع ويشتد عند ملامسة الأرض، وغبار حتمي عند خطوات المشي
   ولحظة الهبوط. كلها دوال حتمية في (الوضع، تقدم المشهد، الزمن)
   فتتطابق المعاينة والتصدير إطارًا بإطار. تقليل الحركة = ثابت. */
function squashAt(pose,p,t){
 if(reduceMotion)return 1;
 if(pose==='jump'){
  if(p<.12)return 1-.085*Math.sin(Math.PI*p/.12);        /* ترقّب: انحناء */
  if(p<.82)return 1+.06*Math.sin(Math.PI*(p-.12)/.7);    /* تمدد في الهواء */
  return 1-.10*Math.sin(Math.PI*(p-.82)/.18)}            /* انضغاط الهبوط */
 if(pose==='walk')return 1+Math.sin(t*18)*.018;          /* نبض خطوات */
 if(pose==='wave')return 1+Math.abs(Math.sin(t*6))*.012;
 return 1+Math.sin(t*2.2)*.006}                          /* تنفس وقوف */
function contactShadowAt(pose,p,t,bobU){
 /* bobU: ارتفاع البطل عن الأرض بوحدة u (0 = ملامس) */
 var h=Math.max(0,Math.min(60,bobU||0))/60;               /* 0 أرض، 1 أعلى قفزة */
 var step=pose==='walk'?Math.abs(Math.sin(t*9)):0;        /* اشتداد عند الخطوة */
 var rx=(1-.38*h)*(1+.05*step),alpha=.34*(1-.62*h)+.05*step*(1-h);
 return{rx:rx,ry:1-.30*h,alpha:Math.max(.06,Math.min(.42,alpha)),h:h}}
function drawContactShadow(c,cx,groundY,W,u,pose,p,t,bobU){
 var sh=contactShadowAt(pose,p,t,bobU);
 for(var i=3;i>=1;i--){ /* طبقات ناعمة: الأوسع أخفت */
  c.fillStyle='rgba(0,0,0,'+(sh.alpha*(i===1?.55:i===2?.28:.15)).toFixed(3)+')';
  c.beginPath();c.ellipse(cx,groundY,W*.17*sh.rx*(1+(i-1)*.22),16*u*sh.ry*(1+(i-1)*.30),0,0,7);c.fill()}
 return sh}
function dustAt(pose,p,t){
 /* شدة الغبار 0..1: ذروة عند ملامسة القدم (مشي) والهبوط (قفز) */
 if(reduceMotion)return 0;
 if(pose==='jump')return p>.86?Math.sin(Math.PI*(p-.86)/.14):0;
 if(pose==='walk'){var ph=Math.abs(Math.sin(t*9));return ph<.25?1-ph/.25:0}
 return 0}
function drawDust(c,cx,groundY,u,pose,p,t){
 var amt=dustAt(pose,p,t);if(amt<=0)return 0;
 var seed=pose==='jump'?Math.floor(p*10):Math.floor(t*9/Math.PI);
 for(var i=0;i<7;i++){
  var r=((seed*2654435761+i*40503)>>>8)%1000/1000;       /* حتمي لكل خطوة */
  var dir=i%2?1:-1,spread=(18+r*46)*(1.15-amt*.4)*u;
  var px=cx+dir*spread,py=groundY-(2+r*10)*u-(1-amt)*14*u;
  var rad=(5+r*9)*(1.6-amt*.7)*u;
  c.fillStyle='rgba(226,205,175,'+(amt*.38*(1-r*.5)).toFixed(3)+')';
  c.beginPath();c.ellipse(px,py,rad,rad*.55,0,0,7);c.fill()}
 return amt}
/* جولة 30: ميلان الجسم كله حول نقطة القدمين (قوس الحركة) — ترقّب
   القفز يميل للخلف، الصعود للأمام، القمة شبه مستقيمة، الهبوط للأمام
   مع تجاوز واهتزاز استقرار مخمد، والمشي يميل باتجاه الانجراف
   وسرعته، والتلويح تمايل جانبي. حتمي في (الوضع،التقدم،الزمن)
   فتتطابق المعاينة والتصدير. الظل والغبار لا يميلان (على الأرض).
   تقليل الحركة = صفر. */
function leanAt(pose,p,t){
 if(reduceMotion)return 0;
 if(pose==='jump'){
  if(p<.12)return -.038*Math.sin(Math.PI*p/.12);              /* ترقّب: للخلف */
  if(p<.82){var q=(p-.12)/.7;
   return .052*Math.sin(Math.PI*q)*Math.cos(Math.PI*q*.5)+.018*Math.sin(Math.PI*q)} /* قوس: أمام صعودًا، يخف عند القمة، يعود هبوطًا */
  var r=(p-.82)/.18;
  return .058*Math.sin(Math.PI*r)-.02*Math.sin(2*Math.PI*r)*r} /* هبوط: تجاوز ثم استقرار */
 if(pose==='walk')return .042*Math.cos(2*Math.PI*p)+.010*Math.sin(t*9-.4); /* مع اتجاه/سرعة الانجراف */
 if(pose==='wave')return .020*Math.sin(t*3)+.008;
 return .006*Math.sin(t*1.1-.6)}
/* جولة 34: مزامنة نبض الموسيقى — خطوة النغمة في أسلوب الموسيقى
   الحالي هي النبضة نفسها (playMusic يبدأ من t=0 بخطوات cfg.step
   وباص كل bassEvery)، فنحسب طور النبضة حتميًا من زمن القصة t:
   نبضة قوية عند الباص وضعيفة بينها، تنبض بها حركة البطل وجسيمات
   المشاعر وحلقة عند القدمين، فتتطابق المعاينة والتصدير إطارًا
   بإطار مع ما يُسمع فعلًا. صامت/بدون موسيقى/تقليل حركة/إيقاف
   المزامنة = صفر نبض. */
var vertBeatSync=true;
try{var _bs=localStorage.getItem('animstudio_vert_beatsync_v1');if(_bs!==null)vertBeatSync=_bs==='1'}catch(e){}
function setBeatSync(on){vertBeatSync=!!on;
 try{localStorage.setItem('animstudio_vert_beatsync_v1',vertBeatSync?'1':'0')}catch(e){}
 if(typeof renderMusic==='function')renderMusic();
 voiceOut('مزامنة نبض الموسيقى '+(vertBeatSync?'شغالة: البطل والجسيمات ينبضون مع إيقاع الموسيقى 🎵':'مقفولة')+' — هتظهر في المعاينة والتصدير واتحفظت على جهازك.')}
function beatAt(t){
 var off={pulse:0,accent:0,phase:0,step:0,bpm:0,active:false};
 if(reduceMotion||!vertBeatSync||typeof MUSIC_STYLES==='undefined'||typeof vertMusic==='undefined')return off;
 /* جولة 38: نبض أسلوب المشهد الحالي (موسيقى الفرع البديلة) من بدء مقطعه */
 var style=vertMusic.style,segStart=0;
 if(typeof lastScenes!=='undefined'&&lastScenes.length&&t>=0){
  var accB=0,ciB=-1;
  for(var bi=0;bi<lastScenes.length;bi++){if(t<accB+lastScenes[bi].dur){ciB=bi;break}accB+=lastScenes[bi].dur}
  if(ciB>=0){style=lastScenes[ciB].musicEff||vertMusic.style;segStart=accB;
   for(var bj=ciB-1;bj>=0&&(lastScenes[bj].musicEff||vertMusic.style)===style;bj--)segStart-=lastScenes[bj].dur}}
 var st=MUSIC_STYLES.filter(function(x){return x[0]===style})[0];
 if(!st||!st[2]||!vertMusic.vol||!(t>=0))return off;
 var lt=Math.max(0,t-segStart);
 var cfg=st[2],idx=Math.floor(lt/cfg.step),phase=(lt-idx*cfg.step)/cfg.step;
 var accent=(idx%cfg.bassEvery===0)?1:0;
 var decay=Math.pow(1-phase,2.2);
 var pulse=decay*(accent?1:.45)*(0.35+0.65*vertMusic.vol/100);
 return{pulse:pulse,accent:accent,phase:phase,step:cfg.step,bpm:Math.round(60/cfg.step),active:true}}
function drawBeatRing(c,cx,groundY,u,t){
 var b=beatAt(t);if(!b.active||!b.accent||b.phase>.55)return b;
 var k=b.phase/.55,r=(26+k*86)*u;
 c.save();c.globalAlpha=(1-k)*.5*b.pulse+.08*(1-k);
 c.strokeStyle='#f472b6';c.lineWidth=Math.max(1.5,(4.5-k*3)*u);
 c.beginPath();c.ellipse(cx,groundY,r,r*.26,0,0,7);c.stroke();c.restore();
 return b}
/* جولة 32: جسيمات مشاعر مرتبطة بالوضع والصوت — تلويح=قلوب وردية،
   قفز=نجوم ذهبية تبلغ ذروتها عند قمة القوس، مشي=بريق خفيف عند
   القدمين، وكلام حماسي (مستوى صوت عالٍ)=نغمات موسيقية تصعد من
   جانبَي الرأس. حتمية تمامًا في (الزمن،الوضع،مستوى الصوت،تقدم
   المشهد) فتتطابق المعاينة والتصدير إطارًا بإطار، وعددها ≤14
   فلا تثقل الهاتف، وتتجنب مركز الوجه فلا تحجب العينين والفم،
   وأشكال متجهة مرسومة (لا إيموجي) فتبدو جزءًا من الرسوم.
   تقليل الحركة = لا جسيمات. */
function emotionAt(t,pose,level,p){
 if(reduceMotion)return{kind:'none',intensity:0,count:0};
 var lv=Math.max(0,Math.min(1,level||0)),kind='spark',inten=.18;
 if(pose==='wave'){kind='hearts';inten=.72}
 else if(pose==='jump'){kind='stars';inten=.35+.65*Math.sin(Math.PI*Math.max(0,Math.min(1,p||0)))}
 else if(pose==='walk'){kind='spark';inten=.34}
 if(lv>.5&&pose!=='jump'){kind='notes';inten=Math.max(inten,.45+lv*.55)}
 else if(lv>.22)inten=Math.min(1,inten+lv*.3);
 var bt=beatAt(t); /* جولة 34: النبضة ترفع كثافة الجسيمات لحظيًا */
 if(bt.active)inten=Math.min(1,inten+bt.pulse*.34);
 inten=Math.max(0,Math.min(1,inten));
 return{kind:kind,intensity:inten,count:Math.round(3+inten*11)}}
function drawEmotionShape(c,kind,x,y,r,rot,alpha){
 c.save();c.translate(x,y);c.rotate(rot);c.globalAlpha=alpha;
 if(kind==='hearts'){c.fillStyle='#f472b6';c.beginPath();
  c.moveTo(0,r*.85);c.bezierCurveTo(-r*1.15,r*.05,-r*.72,-r*.95,0,-r*.38);
  c.bezierCurveTo(r*.72,-r*.95,r*1.15,r*.05,0,r*.85);c.fill();
  c.fillStyle='rgba(255,255,255,.55)';c.beginPath();
  c.ellipse(-r*.38,-r*.32,r*.22,r*.13,-.6,0,7);c.fill()}
 else if(kind==='stars'){c.fillStyle='#fbbf24';c.beginPath();
  for(var i=0;i<8;i++){var a=i*Math.PI/4,rr=i%2?r*.38:r;
   var px=Math.cos(a)*rr,py=Math.sin(a)*rr;
   if(i)c.lineTo(px,py);else c.moveTo(px,py)}
  c.closePath();c.fill();
  c.fillStyle='rgba(255,255,255,.7)';c.beginPath();c.arc(0,0,r*.18,0,7);c.fill()}
 else if(kind==='notes'){c.fillStyle='#a78bfa';
  c.beginPath();c.ellipse(0,r*.55,r*.52,r*.38,-.35,0,7);c.fill();
  c.fillRect(r*.34,-r*.95,r*.16,r*1.5);
  c.beginPath();c.moveTo(r*.34,-r*.95);
  c.quadraticCurveTo(r*1.05,-r*.75,r*.92,-r*.05);
  c.quadraticCurveTo(r*.72,-r*.5,r*.5,-r*.55);c.closePath();c.fill()}
 else{c.fillStyle='#fde68a';c.beginPath();c.arc(0,0,r*.42,0,7);c.fill();
  c.strokeStyle='rgba(253,224,71,.85)';c.lineWidth=Math.max(1,r*.16);c.lineCap='round';
  c.beginPath();c.moveTo(-r,0);c.lineTo(r,0);c.moveTo(0,-r);c.lineTo(0,r);c.stroke()}
 c.restore()}
function drawEmotion(c,cx,top,cw,ch,pose,t,level,p,u){
 var e=emotionAt(t,pose,level,p);if(!e.count)return e;
 var bt34=beatAt(t),cyc=1.7;
 for(var i=0;i<e.count;i++){
  var h1=((i*2654435761)>>>8)%1000/1000,h2=((i*40503+97)>>>4)%1000/1000;
  var ph=((t/cyc)+h1)%1;                     /* دورة صعود وتلاشٍ */
  var side=i%2?1:-1;
  var baseY=pose==='walk'?top+ch*.92:top+ch*.30;
  var x=cx+side*cw*(.30+h2*.34)+Math.sin(t*2.1+i*1.7)*7*u;
  var y=baseY-ph*ch*(pose==='walk'?.20:.34);
  var fade=Math.sin(Math.PI*ph);
  var r=(7+h2*7)*u*(0.7+e.intensity*.55)*(0.55+fade*.45)*(1+bt34.pulse*.38);
  drawEmotionShape(c,e.kind,x,y,r,Math.sin(t*1.6+i)*.35,
   Math.min(.95,fade*(.35+e.intensity*.65)+bt34.pulse*.22))}
 return e}

/* ===== جولة 44: إيماءات يد مصوّرة =====
   اليد تُرسم برمجيًا (كف وأصابع وإبهام وكم) بلون بشرة البطل فوق
   صورته، وحركتها حتمية ومحدودة ومتصلة: الإشارة تنبض مع مستوى
   الصوت، التلويح يتأرجح، الإبهام يبرز بسلاسة، والتصفيق يدان
   تتقاربان وتتباعدان. التلقائي: تلويح للهوك، إبهام للخاتمة،
   إشارة للسؤال وأثناء الكلام، وبلا يد في الصمت الطويل. */
/* جولة 98: إيماءة وداع تلقائية مع خروج البطل — خروج جولة 97
   كان ينقل البطل ويخفيه لكن يده تبقى على إيماءة الكلام أو
   الصمت فيخرج كأنه يُسحب. الآن في آخر 0.65ث (نافذة الخروج
   نفسها) مع خروج انزلاق/طيران/تلاشٍ والإيماءة تلقائية، يلوّح
   البطل وداعًا بتأرجح أسرع وأوسع ويد أعلى كلما اقترب القطع.
   الانكماش النابض مستثنى (يختفي قبل أن يُقرأ التلويح)، وأي
   إيماءة صريحة من المستخدم لا تُمس، وتقليل الحركة يلغيها،
   وقبل النافذة صفر كامل فلا يتغير جسم أي مشهد قديم. الذراع
   المفصلية ومسح الذراع الأصلية يتبعان تلقائيًا لأنهما يمران
   بـ gestureFor44 نفسها. حتمية من p ومدة المشهد فتتطابق
   المعاينة والتصدير. */
function farewellAt98(sc,p){
 if(reduceMotion||!sc)return 0;
 if(sc.exit!=='slide'&&sc.exit!=='rise'&&sc.exit!=='fade')return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var rem=dur*(1-Math.max(0,Math.min(1,+p||0)));
 if(rem>=.65||rem<0)return 0;
 var k=Math.min(1,(1-rem/.65)*2);return k*k*(3-2*k)}
/* جولة 99: تحية دخول تلقائية — دخول جولة 96 كان ينقل البطل
   إلى المشهد لكن يده على إيماءة الكلام أو الصمت فيصل كأنه
   دُفع دفعًا، ووداع جولة 98 غطى الخروج فقط. الآن في أول
   0.65ث (نافذة الدخول نفسها) مع دخول انزلاق/تلاشٍ/ظهور
   نابض والإيماءة تلقائية، يلوّح البطل مرحّبًا: الشدة تصعد
   بسلاسة لذروتها منتصف النافذة ثم تهدأ إلى صفر عند نهايتها
   فتنساب اليد إلى إيماءة جسم المشهد بلا قفزة. السقوط من فوق
   مستثنى (تلويح أثناء السقوط يُقرأ ذعرًا لا تحية)، وأي إيماءة
   صريحة لا تُمس، وتقليل الحركة يلغيها، وبعد النافذة صفر
   كامل فلا يتغير جسم أي مشهد قديم. مشهد قصير يتداخل فيه
   الدخول والخروج: الوداع يغلب لأنه آخر ما يراه المشاهد.
   الذراع المفصلية ومسح الذراع الأصلية يتبعان عبر
   gestureFor44 نفسها، وحتمية من p والمدة فتتطابق المعاينة
   والتصدير. قالبا الأرشيف (ظهور نابض) وحكاية النوم (تلاشٍ)
   يرحّبان الآن تلقائيًا من أول مشهد. */
function greetAt99(sc,p){
 if(reduceMotion||!sc)return 0;
 if(sc.enter!=='slide'&&sc.enter!=='fade'&&sc.enter!=='pop')return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 if(local>=.65||local<=0)return 0;
 var k=local/.65,h=k<.5?k*2:(1-k)*2;return h*h*(3-2*h)}
/* جولة 100: تصفيق احتفالي تلقائي في الختام السعيد — إيماءة
   التصفيق موجودة منذ جولة 44 لكن التلقائي لم يخترها أبدًا،
   فكانت نهاية القصة السعيدة تنتهي بإبهام ساكن. الآن في آخر
   مشهد فقط، إذا دلّ النص على فرح (علامة تعجب أو كلمات
   مبروك/نجح/فاز/انتصر/أحسنت/رائع/سعيد/فرح أو رموز احتفال)
   أو كان الوضع قفزًا، يصفّق البطل في آخر 1.2ث: الشدة تصعد
   بسلاسة في أول 0.35ث من النافذة وتبقى ذروة حتى القطع،
   فتصبح اليدان أعلى وأقرب وأسرع وأكبر بقدر الشدة. إن كان
   للمشهد خروج مودّع (انزلاق/طيران/تلاشٍ) تبدأ النافذة أبكر
   وتنتهي عند بدء الوداع فلا يتصارع التصفيق مع التلويح.
   ختام حزين أو سؤال أو مشهد غير أخير لا يصفّق أبدًا، وأي
   إيماءة صريحة لا تُمس، وتقليل الحركة يلغيها، وقبل النافذة
   صفر كامل فلا يتغير جسم أي مشهد قديم. حتمية من p والمدة
   فتتطابق المعاينة والتصدير، والذراعان المفصليتان ومسح
   الذراعين الأصليتين يتبعان عبر gestureFor44 نفسها. */
function celebrateAt100(sc,idx,p,total){
 if(reduceMotion||!sc)return 0;
 if(!(total>=1)||idx!==total-1)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var happy=sc.pose==='jump'||/[!🎉👏🥳🏆🎊]/.test(txt)||
  /(مبروك|نجح|فاز|انتصر|أحسنت|رائع|سعيد|فرح|سعادة|انتصار)/.test(txt);
 if(!happy||/[؟?]/.test(txt))return 0;
 var pp=Math.max(0,Math.min(1,+p||0));
 if(pp<.5)return 0;
 var rem=dur*(1-pp);
 var fare=(sc.exit==='slide'||sc.exit==='rise'||sc.exit==='fade');
 var end=fare?.65:0,win=fare?1.85:1.2;
 if(rem>=win||rem<end)return 0;
 var k=Math.min(1,(win-rem)/.35);return k*k*(3-2*k)}
/* جولة 101: إيماءة دهشة (يدان على الخدين) — لحظة المفاجأة في
   القصة كانت تُروى بإشارة كلام عادية فلا يقرأ المشاهد الصدمة
   من جسم البطل. الآن إيماءة جديدة قابلة للاختيار يدويًا،
   والتلقائي يختارها إذا دلّ النص على مفاجأة (يا للهول/فجأة/
   مفاجأة/مستحيل/لا أصدق/معقول/مذهل أو 😲😱🤯 أو ؟!) في نافذة
   تبدأ بعد تحية الدخول (0.7ث) وتنتهي قبل آخر نصف ثانية أو
   عند 2.6ث أيهما أبكر: الشدة تصعد بسلاسة في 0.25ث وتهدأ في
   آخر 0.45ث فتنساب اليدان إلى إيماءة الجسم بلا قفزة، وكلما
   اشتدت اقتربت اليدان من الخدين وارتفعتا وكبرتا مع رجفة
   خفيفة. مشهد أقصر من أن تتسع النافذة أو سؤال عادي أو نص
   بلا مفاجأة لا يدهش أبدًا، وأي إيماءة صريحة لا تُمس،
   وتقليل الحركة يلغيها، وخارج النافذة صفر كامل فلا يتغير
   جسم أي مشهد قديم. الذراعان المفصليتان ومسح الذراعين
   الأصليتين يتبعان عبر gestureFor44 نفسها، وحتمية من p
   والمدة فتتطابق المعاينة والتصدير. حفظ حرّك لا يُمس. */
function surpriseAt101(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var wow=/[😲😱🤯😮]/.test(txt)||/[؟?][!]|[!][؟?]/.test(txt)||
  /(يا للهول|فجأة|مفاجأة|مستحيل|لا أصدق|لا اصدق|معقول|مذهل|اندهش|دهشة)/.test(txt);
 if(!wow)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.7,end=Math.min(2.6,dur-.5);
 if(end<=start+.25||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.25,(end-local)/.45,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 102: إيماءة حزن (يد على الجبهة تنزلق ببطء) — مشهد
   الوداع الحزين أو الفقد كان يُروى بإشارة كلام أو إبهام خاتمة
   فلا يقرأ المشاهد الحزن من جسم البطل، ولم يكن الحزن موجودًا
   أصلًا في قائمة الإيماءات. الآن إيماءة جديدة قابلة للاختيار
   يدويًا، والتلقائي يختارها إذا دلّ النص على حزن (حزين/وداع/
   رحل/فقد/بكى/دموع/آسف/خسر/وحيد/ألم/مات أو 😢😭🥺💔) في
   نافذة أطول من الدهشة تبدأ بعد تحية الدخول (0.7ث) وتنتهي
   قبل آخر نصف ثانية أو عند 3.4ث أيهما أبكر: الشدة تصعد
   ببطء في 0.6ث وتهدأ في آخر 0.6ث، وكلما اشتدت اقتربت اليد
   من الجبهة وانخفضت قليلًا وكبرت مع انزلاق بطيء للأسفل
   كأنها تمسح الدمع. سؤال عادي أو نص بلا حزن أو مشهد قصير
   لا يحزن أبدًا، وأي إيماءة صريحة لا تُمس، وتقليل الحركة
   يلغيها، وخارج النافذة صفر كامل فلا يتغير جسم أي مشهد
   قديم، والوداع الملوّح يغلبها في آخر 0.65ث. الذراع
   المفصلية ومسح الذراع الأصلية يتبعان عبر gestureFor44
   نفسها، وحتمية من p والمدة فتتطابق المعاينة والتصدير.
   حفظ حرّك لا يُمس. */
function sadAt102(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var sad=/[😢😭💔]/.test(txt)||
  /(حزين|حزن|وداع|رحل|فقد|بكى|يبكي|دموع|دمعة|خسر|وحيد|ألم|مات|موت|فراق|اشتقت)/.test(txt)||
  /(^|[^ء-ي])الم([^ء-ي]|$)/.test(txt); /* جولة 112: «الم» وحدها ألم، لا داخل المفتاح/المدينة */
 if(!sad)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.7,end=Math.min(3.4,dur-.5);
 if(end<=start+.6||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.6,(end-local)/.6,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 103: إيماءة تفكير (يد على الذقن تفركه ببطء) — مشهد
   الحيرة أو القرار كان يُروى بإشارة سؤال عادية فلا يُقرأ
   التردد من جسم البطل، ولم يكن التفكير موجودًا أصلًا في
   قائمة الإيماءات. الآن إيماءة جديدة قابلة للاختيار يدويًا،
   والتلقائي يختارها إذا دلّ النص على تفكير (أفكر/تفكير/
   حيرة/محتار/ربما/ماذا لو/خطة/قرار/أقرر/أختار أو 🤔🧐💭)
   في نافذة تبدأ بعد تحية الدخول (0.7ث) وتنتهي قبل آخر نصف
   ثانية أو عند 3.0ث أيهما أبكر: الشدة تصعد في 0.4ث وتهدأ
   في آخر 0.5ث، وكلما اشتدت اقتربت اليد من الذقن وارتفعت
   إليه وكبرت مع فرك أفقي بطيء. سؤال عادي بلا تفكير أو نص
   عادي أو مشهد قصير لا يفكّر أبدًا، وأي إيماءة صريحة لا
   تُمس، وتقليل الحركة يلغيها، والحزن والدهشة والاحتفال
   يغلبونها، وخارج النافذة صفر كامل فلا يتغير جسم أي مشهد
   قديم. الذراع المفصلية ومسح الذراع الأصلية يتبعان عبر
   gestureFor44 نفسها، وحتمية من p والمدة فتتطابق المعاينة
   والتصدير. حفظ حرّك لا يُمس. */
function thinkAt103(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var think=/[🤔🧐💭]/.test(txt)||
  /(أفكر|افكر|يفكر|تفكير|حيرة|محتار|حائر|ربما|ماذا لو|خطة|قرار|أقرر|اقرر|أختار|اختار|اختيار|أتردد|متردد)/.test(txt);
 if(!think)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.7,end=Math.min(3.0,dur-.5);
 if(end<=start+.4||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.4,(end-local)/.5,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 104: إيماءة غضب (قبضتان عند الخصر تهتزان) — مشهد
   المواجهة أو الظلم كان يُروى بإشارة كلام أو إبهام فلا يُقرأ
   الغضب من جسم البطل، ولم يكن الغضب موجودًا أصلًا في قائمة
   الإيماءات. الآن إيماءة جديدة قابلة للاختيار يدويًا،
   والتلقائي يختارها إذا دلّ النص على غضب (غاضب/غضب/صرخ/
   كفى/لن أسمح/ابتعد/ظالم/خدعتني أو 😡😠🤬👊) في نافذة تبدأ
   بعد تحية الدخول (0.7ث) وتنتهي قبل آخر نصف ثانية أو عند
   2.8ث أيهما أبكر: الشدة تصعد بسرعة في 0.3ث وتهدأ في آخر
   0.5ث، وكلما اشتدت اقتربت القبضتان من الخصر وارتفعتا
   وكبرتا مع اهتزاز سريع صغير كتوتر مكبوت. سؤال عادي بلا
   غضب أو نص عادي أو مشهد قصير لا يغضب أبدًا، وأي إيماءة
   صريحة لا تُمس، وتقليل الحركة يلغيها، والحزن والدهشة
   والاحتفال والوداع يغلبونها وهي تغلب التفكير، وخارج
   النافذة صفر كامل فلا يتغير جسم أي مشهد قديم. الذراعان
   المفصليتان ومسح الذراعين الأصليتين يتبعان عبر
   gestureFor44 نفسها، وحتمية من p والمدة فتتطابق المعاينة
   والتصدير. حفظ حرّك لا يُمس. */
function angryAt104(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var angry=/[😡😠🤬👊]/.test(txt)||
  /(غاضب|غضب|يغضب|غضبان|عصبي|صرخ|يصرخ|كفى|لن أسمح|لن اسمح|ابتعد|اتركه|ظالم|خدعتني|كذبت علي|توقف عن)/.test(txt);
 if(!angry)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.7,end=Math.min(2.8,dur-.5);
 if(end<=start+.3||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.3,(end-local)/.5,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 106: إيماءة خوف (كفّان دفاعيان أمام الصدر يرتجفان) —
   مشهد الخطر أو المطاردة كان يُروى بإشارة كلام أو إبهام فلا
   يُقرأ الخوف من جسم البطل، ولم يكن الخوف موجودًا أصلًا في
   قائمة الإيماءات. الآن إيماءة جديدة قابلة للاختيار يدويًا،
   والتلقائي يختارها إذا دلّ النص على خوف (خائف/أخاف/مرعب/
   وحش/اهرب/نجدة/ساعدوني أو 😱😨🫣👻) في نافذة تبدأ بعد
   تحية الدخول (0.7ث) وتنتهي قبل آخر نصف ثانية أو عند 2.8ث
   أيهما أبكر: الشدة تصعد بسرعة في 0.3ث وتهدأ في آخر 0.5ث،
   وكلما اشتدت ارتفع الكفّان المفتوحان أمام الصدر واقتربا من
   الجسم وكبرا مع ارتجاف سريع صغير كدفاع غريزي. سؤال عادي
   بلا خوف أو نص عادي أو مشهد قصير لا يخاف أبدًا، وأي إيماءة
   صريحة لا تُمس، وتقليل الحركة يلغيها، والحزن والدهشة
   والاحتفال والوداع يغلبونها وهي تغلب الغضب والتفكير،
   وخارج النافذة صفر كامل فلا يتغير جسم أي مشهد قديم.
   الذراعان المفصليتان ومسح الذراعين الأصليتين يتبعان عبر
   gestureFor44 نفسها، وحتمية من p والمدة فتتطابق المعاينة
   والتصدير. حفظ حرّك لا يُمس. */
function fearAt106(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var fear=/[😱😨🫣👻]/.test(txt)||
  /(خائف|خايف|أخاف|اخاف|يخاف|خوف|مرعب|رعب|وحش(?!ت)|اهرب|هرب|نجدة|ساعدوني|ساعدني|خطر|مطاردة|يلاحقني|يرتجف)/.test(txt);
 /* جولة 127: «من فضلك ساعدني» طلب مهذب لا صرخة خوف —
    علامة الأدب تلغي ابتلاع الخوف لطلب المساعدة ما لم
    يوجد خوف صريح آخر في النص نفسه. */
 if(fear&&/(من فضلك|من فضلكم|لو سمحت|لو سمحتي|أرجوك|ارجوك)/.test(txt)&&
  !/(خائف|خايف|أخاف|اخاف|يخاف|خوف|مرعب|رعب|وحش(?!ت)|اهرب|هرب|نجدة|خطر|مطاردة|يلاحقني|يرتجف)/.test(txt))fear=false;
 if(!fear)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.7,end=Math.min(2.8,dur-.5);
 if(end<=start+.3||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.3,(end-local)/.5,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 107: إيماءة حب/إعجاب (كفّان متقاطعان على القلب بنبض
   هادئ) — المشهد العاطفي كان يُروى بإشارة كلام أو إبهام
   فلا يُقرأ الحب من جسم البطل، ولم يكن الحب موجودًا أصلًا
   في قائمة الإيماءات. الآن إيماءة جديدة قابلة للاختيار
   يدويًا، والتلقائي يختارها إذا دلّ النص على حب أو إعجاب
   (أحبك/حبيبي/قلبي/عشق/مغرم/معجب أو ❤️💖💕🥰😍🫶) في
   نافذة تبدأ بعد تحية الدخول (0.7ث) وتنتهي قبل آخر نصف
   ثانية أو عند 3.2ث أيهما أبكر: الشدة تصعد برقة في 0.5ث
   وتهدأ في آخر 0.6ث، وكلما اشتدت اقترب الكفّان من مركز
   الصدر وتقاطعا فوق القلب وكبرا قليلًا مع نبض هادئ صغير
   كدقات قلب. سؤال عادي بلا حب أو نص عادي أو مشهد قصير
   لا يحب أبدًا، وأي إيماءة صريحة لا تُمس، وتقليل الحركة
   يلغيها، والحزن والدهشة والاحتفال والوداع والخوف
   يغلبونها وهي تغلب الغضب والتفكير، وخارج النافذة صفر
   كامل فلا يتغير جسم أي مشهد قديم. الذراعان المفصليتان
   ومسح الذراعين الأصليتين يتبعان عبر gestureFor44 نفسها،
   وحتمية من p والمدة فتتطابق المعاينة والتصدير. حفظ
   حرّك لا يُمس. */
function loveAt107(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var love=/[❤💖💕🥰😍🫶]/.test(txt)||
  /((?<!ص)أحبك|(?<!ص)احبك|(?<!ص)أحب|(?<!ص)احب|يحب|تحب|حبيبي|حبيبتي|حبيب|قلبي|عشق|أعشق|اعشق|مغرم|إعجاب|اعجاب|معجب|رومانسي)/.test(txt);
 if(!love)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.7,end=Math.min(3.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.5,(end-local)/.6,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 108: إيماءة ضحك (يدان تمسكان البطن وتهتزان مع
   ضحكة مكتومة) — المشهد الكوميدي كان يُروى بإشارة كلام
   أو إبهام فلا يُقرأ الضحك من جسم البطل، ولم يكن الضحك
   موجودًا أصلًا في قائمة الإيماءات. الآن إيماءة جديدة
   قابلة للاختيار يدويًا، والتلقائي يختارها إذا دلّ النص
   على ضحك (ههه/ضحك/يضحك/نكتة/مضحك أو 😂🤣😆) في
   نافذة تبدأ بعد تحية الدخول (0.6ث) وتنتهي قبل آخر نصف
   ثانية أو عند 3.4ث أيهما أبكر: الشدة تصعد بسرعة في
   0.4ث وتهدأ في آخر 0.6ث، وكلما اشتدت نزل الكفّان إلى
   البطن واقتربا من مركزه وكبرا قليلًا مع اهتزاز ضحك
   سريع صغير متعاكس الطور بين اليدين. سؤال عادي بلا ضحك
   أو نص عادي أو مشهد قصير لا يضحك أبدًا، وأي إيماءة
   صريحة لا تُمس، وتقليل الحركة يلغيها، والحزن والدهشة
   والاحتفال والوداع والخوف يغلبونها وهي تغلب الحب
   والغضب والتفكير، وخارج النافذة صفر كامل فلا يتغير
   جسم أي مشهد قديم. الذراعان المفصليتان ومسح الذراعين
   الأصليتين يتبعان عبر gestureFor44 نفسها، وحتمية من p
   والمدة فتتطابق المعاينة والتصدير. حفظ حرّك لا يُمس. */
function laughAt108(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var laugh=/[😂🤣😆]/.test(txt)||
  /(ههه|ضحك|يضحك|تضحك|نضحك|أضحك|اضحك|نكتة|نكته|مضحك|كوميدي|فكاهي)/.test(txt);
 if(!laugh)return 0;
 /* جولة 202: طلب «اضحك مع صاحبك» الصريح لإيماءة الصاحب لا للضحك المنفرد */
 if(/(اضحك مع صاحبك|إضحك مع صاحبك|اضحكي مع صاحبتك|إضحكي مع صاحبتك|اضحك مع زميلك|إضحك مع زميلك|اضحكي مع زميلتك|إضحكي مع زميلتك|اضحك مع صديقك|إضحك مع صديقك|اضحكي مع صديقتك|إضحكي مع صديقتك|اضحكوا مع بعض|إضحكوا مع بعض)/.test(txt))return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.6,end=Math.min(3.4,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.4,(end-local)/.6,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 109: إيماءة تثاؤب/نعاس (يد تغطي الفم ببطء) —
   المشهد الليلي أو المتعب كان يُروى بإشارة كلام أو إبهام
   فلا يُقرأ النعاس من جسم البطل، ولم يكن التثاؤب موجودًا
   أصلًا في قائمة الإيماءات. الآن إيماءة جديدة قابلة
   للاختيار يدويًا، والتلقائي يختارها إذا دلّ النص على
   نعاس (نعسان/يتثاءب/تثاؤب/تعبان/مرهق أو 🥱😴💤) في
   نافذة تبدأ بعد تحية الدخول (0.8ث) وتنتهي قبل آخر نصف
   ثانية أو عند 3.6ث أيهما أبكر: الشدة تصعد ببطء في 0.6ث
   وتهدأ في آخر 0.7ث، وكلما اشتدت ارتفعت اليد إلى الفم
   واقتربت من مركزه وكبرت قليلًا مع تمايل بطيء كثقل
   الجفون. سؤال عادي بلا نعاس أو نص عادي أو مشهد قصير
   لا يتثاءب أبدًا، وأي إيماءة صريحة لا تُمس، وتقليل
   الحركة يلغيها، والحزن والدهشة والاحتفال والوداع
   والخوف والضحك والحب يغلبونها وهي تغلب الغضب
   والتفكير، وخارج النافذة صفر كامل فلا يتغير جسم أي
   مشهد قديم. الذراع المفصلية ومسح الذراع الأصلية
   يتبعان عبر gestureFor44 نفسها، وحتمية من p والمدة
   فتتطابق المعاينة والتصدير. حفظ حرّك لا يُمس. */
function yawnAt109(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var yawn=/[🥱😴💤]/.test(txt)||
  /(نعسان|نعاس|يتثاءب|تثاءب|تثاؤب|تعبان|مرهق|إرهاق|ارهاق)/.test(txt);
 if(!yawn)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.8,end=Math.min(3.6,dur-.5);
 if(end<=start+.6||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.6,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 110: إيماءة بكاء (كفّان يمسحان الدموع عن العينين
   بحركة دائرية صغيرة متعاكسة) — مشهد البكاء الصريح كان
   يُقرأ حزنًا عامًا بيد على الجبهة فلا تظهر الدموع في جسم
   البطل، ولم يكن البكاء موجودًا أصلًا في قائمة الإيماءات.
   الآن إيماءة جديدة قابلة للاختيار يدويًا، والتلقائي
   يختارها إذا دلّ النص على بكاء صريح (بكى/يبكي/دموع/
   دمعة/نحيب/ينتحب أو 😭😢🥺) في نافذة تبدأ بعد تحية
   الدخول (0.7ث) وتنتهي قبل آخر نصف ثانية أو عند 3.4ث
   أيهما أبكر: الشدة تصعد في 0.5ث وتهدأ في آخر 0.6ث،
   وكلما اشتدت اقترب الكفّان من العينين وارتفعا وكبرا
   قليلًا مع مسح دائري صغير متعاكس الطور بين اليدين.
   الحزن العام بلا بكاء (وداع/فقد/حزين) يبقى إيماءة حزن،
   وسؤال عادي أو نص عادي أو مشهد قصير لا يبكي أبدًا، وأي
   إيماءة صريحة لا تُمس، وتقليل الحركة يلغيها، والوداع
   والتحية يغلبانها وهي تغلب الحزن العام وباقي المشاعر،
   وخارج النافذة صفر كامل فلا يتغير جسم أي مشهد قديم.
   الذراعان المفصليتان ومسح الذراعين الأصليتين يتبعان عبر
   gestureFor44 نفسها، وحتمية من p والمدة فتتطابق المعاينة
   والتصدير. حفظ حرّك لا يُمس. */
function cryAt110(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var cry=/[😭😢🥺]/.test(txt)||
  /(بكى|يبكي|تبكي|بكاء|دموع|دمعة|نحيب|ينتحب|انتحب)/.test(txt);
 if(!cry)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.7,end=Math.min(3.4,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.5,(end-local)/.6,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 111: إيماءة فوز (قبضتان مرفوعتان فوق الرأس تنبضان
   حماسًا) — لحظة الفوز أو النجاح وسط القصة كانت تُروى
   بإشارة كلام أو إبهام، والتصفيق الاحتفالي لا يعمل إلا في
   آخر 1.2ث من المشهد الأخير، فلا يُقرأ الانتصار من جسم
   البطل لحظة حدوثه، ولم يكن الفوز موجودًا أصلًا في قائمة
   الإيماءات. الآن إيماءة جديدة قابلة للاختيار يدويًا،
   والتلقائي يختارها إذا دلّ النص على فوز صريح (فاز/يفوز/
   انتصر/نجح/كسب/كأس/ميدالية/بطولة أو 🏆🥇💪) في نافذة
   تبدأ بعد تحية الدخول (0.6ث) وتنتهي قبل آخر نصف ثانية
   أو عند 3.0ث أيهما أبكر: الشدة تصعد بسرعة في 0.35ث
   وتهدأ في آخر 0.55ث، وكلما اشتدت ارتفعت القبضتان فوق
   الرأس واتسعتا للجانبين وكبرتا قليلًا مع نبض حماسي
   متزامن كرفع الكأس. سؤال عادي أو نص عادي أو مشهد قصير
   لا يفوز أبدًا، وأي إيماءة صريحة لا تُمس، وتقليل الحركة
   يلغيها، والوداع والتحية والبكاء والحزن والتصفيق الختامي
   يغلبونها وهي تغلب الدهشة والضحك وباقي المشاعر، وخارج
   النافذة صفر كامل فلا يتغير جسم أي مشهد قديم (في المشهد
   الأخير يرفع قبضتيه عند الفوز ثم يصفّق في الختام).
   الذراعان المفصليتان ومسح الذراعين الأصليتين يتبعان عبر
   gestureFor44 نفسها، وحتمية من p والمدة فتتطابق المعاينة
   والتصدير. حفظ حرّك لا يُمس. */
function winAt111(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var win=/[🏆🥇💪]/.test(txt)||
  /(فاز|يفوز|فوز|انتصر|ينتصر|انتصار|نجح|ينجح|نجاح|كسب|يكسب|كأس|ميدالية|بطولة)/.test(txt);
 if(!win)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.6,end=Math.min(3.0,dur-.5);
 if(end<=start+.45||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.35,(end-local)/.55,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 112: إيماءة حيرة/هز كتفين (كفّان مفتوحان لأعلى عند
   مستوى الكتفين يرتفعان معًا) — لحظة «لا أعرف» وسط القصة
   كانت تُروى بإشارة سؤال أو يد على الذقن، فلا تُقرأ الحيرة
   وعدم المعرفة من جسم البطل، ولم تكن موجودة أصلًا في قائمة
   الإيماءات. الآن إيماءة جديدة قابلة للاختيار يدويًا،
   والتلقائي يختارها إذا دلّ النص صراحة على عدم المعرفة
   (لا أعرف/مش عارف/معرفش/لا أدري/محتار/حائر أو 🤷) في نافذة
   تبدأ بعد تحية الدخول (0.6ث) وتنتهي قبل آخر نصف ثانية أو
   عند 3.0ث أيهما أبكر: الشدة تصعد في 0.4ث وتهدأ في آخر
   0.6ث، وكلما اشتدت ارتفع الكفّان المفتوحان لأعلى عند
   الكتفين واتسعا للجانبين وكبرا قليلًا مع تمايل خفيف
   متعاكس كهز الكتفين. سؤال عادي بلا نفي معرفة يبقى إشارة،
   ونص عادي أو مشهد قصير لا يحتار أبدًا، وأي إيماءة صريحة
   لا تُمس، وتقليل الحركة يلغيها، والوداع والتحية والبكاء
   والحزن والتصفيق والفوز والدهشة والخوف والضحك والحب
   والتثاؤب يغلبونها وهي تغلب الغضب والتفكير، وخارج النافذة
   صفر كامل فلا يتغير جسم أي مشهد قديم. الذراعان المفصليتان
   ومسح الذراعين الأصليتين يتبعان عبر gestureFor44 نفسها،
   وحتمية من p والمدة فتتطابق المعاينة والتصدير. حفظ حرّك
   لا يُمس. */
function shrugAt112(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var shrug=/🤷/.test(txt)||
  /(لا أعرف|لا اعرف|مش عارف|معرفش|ما أعرف|لا أدري|لا ادري|محتار|حائر|مش فاهم|لا أفهم)/.test(txt);
 if(!shrug)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.6,end=Math.min(3.0,dur-.5);
 if(end<=start+.45||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.4,(end-local)/.6,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 113: إيماءة دعاء (كفّان مضمومتان متجاورتان أمام
   الصدر أصابعهما لأعلى) — لحظة «اللهم/يا رب» وسط القصة
   كانت تُروى بإشارة كلام أو كفّين على القلب، فلا تُقرأ
   المناجاة من جسم البطل، ولم تكن موجودة أصلًا في قائمة
   الإيماءات. الآن إيماءة جديدة قابلة للاختيار يدويًا،
   والتلقائي يختارها إذا دلّ النص صراحة على دعاء (اللهم/
   يا رب/يارب/دعاء/يدعو/دعا/آمين أو 🤲 — و«دعوة» بمعنى
   عزومة لا تُحتسب) في نافذة تبدأ بعد تحية الدخول (0.6ث)
   وتنتهي قبل آخر نصف ثانية أو عند 3.2ث أيهما أبكر: الشدة
   تصعد بهدوء في 0.5ث وتهدأ في آخر 0.7ث، وكلما اشتدت
   اقترب الكفّان المضمومتان من منتصف الصدر وارتفعا وكبرا
   قليلًا مع تمايل خفيف متزامن كالمناجاة. سؤال عادي أو نص
   عادي أو مشهد قصير لا يدعو أبدًا، وأي إيماءة صريحة لا
   تُمس، وتقليل الحركة يلغيها، والوداع والتحية والبكاء
   والحزن والتصفيق والفوز والدهشة والخوف والضحك والحب
   يغلبونها وهي تغلب التثاؤب والحيرة والغضب والتفكير،
   وخارج النافذة صفر كامل فلا يتغير جسم أي مشهد قديم.
   الذراعان المفصليتان ومسح الذراعين الأصليتين يتبعان عبر
   gestureFor44 نفسها، وحتمية من p والمدة فتتطابق المعاينة
   والتصدير. حفظ حرّك لا يُمس. */
function duaAt113(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var dua=/🤲/.test(txt)||
  /(اللهم|يا رب|يارب|دعاء|يدعو|تدعو|دعا |آمين)/.test(txt);
 if(!dua)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.6,end=Math.min(3.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.5,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 115: إيماءة سلام وشكر (كف يمنى مسطحة على الصدر
   أصابعها مائلة نحو الكتف المقابل) — لحظة «السلام عليكم»
   أو «شكرًا» وسط القصة كانت تُروى بإشارة كلام أو إبهام،
   فلا تُقرأ التحية المهذبة ولا الامتنان من جسم البطل، ولم
   تكن موجودة أصلًا في قائمة الإيماءات (تحية الدخول تلويح
   فقط في أول 0.65ث). الآن إيماءة جديدة قابلة للاختيار
   يدويًا، والتلقائي يختارها إذا دلّ النص صراحة على سلام
   أو شكر (السلام عليكم/وعليكم السلام/سلام قائمة بنفسها/
   شكرا/شكرًا/متشكر/ممتن أو 🙏 — و«مع السلامة» وداع لا
   تُحتسب) في نافذة تبدأ بعد تحية الدخول (0.6ث) وتنتهي
   قبل آخر نصف ثانية أو عند 3ث أيهما أبكر: الشدة تصعد في
   0.45ث وتهدأ في آخر 0.6ث، وكلما اشتدت اقتربت الكف من
   منتصف الصدر وارتفعت وكبرت قليلًا مع ضغطة خفيفة نابضة
   كأنها تستقر على القلب. سؤال عادي أو نص عادي أو مشهد
   قصير لا يسلّم أبدًا، وأي إيماءة صريحة لا تُمس، وتقليل
   الحركة يلغيها، والوداع والتحية والبكاء والحزن والتصفيق
   والفوز والدهشة والخوف والضحك والحب والدعاء يغلبونها
   وهي تغلب التثاؤب والحيرة والغضب والتفكير، وخارج
   النافذة صفر كامل فلا يتغير جسم أي مشهد قديم. الذراع
   المفصلية ومسح الذراع الأصلية يتبعان عبر gestureFor44
   نفسها، وحتمية من p والمدة فتتطابق المعاينة والتصدير.
   حفظ حرّك لا يُمس. */
function salamAt115(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var salam=/🙏/.test(txt)||
  /(السلام عليكم|وعليكم السلام|شكرا|شكرًا|متشكر|ممتن|(^|\s)سلام(\s|!|،|\.|$))/.test(txt);
 if(!salam)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.6,end=Math.min(3,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.6,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 116: إيماءة توقف (كف يمنى مفتوح للأمام أصابعه
   لأعلى مضمومة قليلًا وإبهامه خارجي) — لحظة «استنى!» أو
   «توقف!» وسط القصة كانت تُروى بإشارة كلام أو إبهام، فلا
   تُقرأ الوقفة الحاسمة من جسم البطل، ولم تكن موجودة أصلًا
   في قائمة الإيماءات. الآن إيماءة جديدة قابلة للاختيار
   يدويًا، والتلقائي يختارها إذا دلّ النص صراحة على وقف
   (توقف/استنى/استني/انتظر/مهلا/مهلًا/لحظة واحدة/لحظة من
   فضلك أو ✋/🛑 — و«لحظة» وحدها في السرد لا تُحتسب) في
   نافذة عاجلة تبدأ عند 0.4ث وتنتهي قبل آخر نصف ثانية أو
   عند 2.6ث أيهما أبكر: الشدة تصعد بسرعة في 0.3ث وتهدأ في
   آخر 0.5ث، وكلما اشتدت تقدّمت الكف للخارج وارتفعت وكبرت
   كأنها تقترب من المشاهد مع دفعة خفيفة نابضة. سؤال عادي
   أو نص عادي أو مشهد قصير لا يوقف أبدًا، وأي إيماءة صريحة
   لا تُمس، وتقليل الحركة يلغيها، والوداع والتحية والبكاء
   والحزن والتصفيق والفوز والدهشة والخوف والضحك والحب
   والدعاء يغلبونها وهي تغلب السلام والتثاؤب والحيرة
   والغضب والتفكير، وخارج النافذة صفر كامل فلا يتغير جسم
   أي مشهد قديم. الذراع المفصلية ومسح الذراع الأصلية
   يتبعان عبر gestureFor44 نفسها، وحتمية من p والمدة
   فتتطابق المعاينة والتصدير. حفظ حرّك لا يُمس. */
function stopAt116(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var stop=/[✋🛑]/.test(txt)||
  /(توقف|توقّف|استنى(?! (صاحب|زميل|صديق))|استني(?! (صاحب|زميل|صديق))|انتظر|مهلا|مهلًا|لحظة واحدة|لحظة من فضلك|لحظة بس)/.test(txt);
 if(!stop)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.4,end=Math.min(2.6,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.3,(end-local)/.5,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 117: إيماءة «تعال» (كف يمنى مفتوح لأعلى أصابعه
   تنثني نحو البطل كخطاف يستدعي) — لحظة «تعال هنا!» وسط
   القصة كانت تُروى بإشارة كلام أو إبهام، فلا تُقرأ الدعوة
   للاقتراب من جسم البطل، ولم تكن موجودة أصلًا في قائمة
   الإيماءات. الآن إيماءة جديدة قابلة للاختيار يدويًا،
   والتلقائي يختارها إذا دلّ النص صراحة على استدعاء
   (تعال/تعالي/تعالى/تعالوا/اقترب/قرب هنا أو 🫴 — و«تعاليم»
   لا تُحتسب) في نافذة تبدأ عند 0.5ث وتنتهي قبل آخر نصف
   ثانية أو عند 3.2ث أيهما أبكر: الشدة تصعد في 0.4ث وتهدأ
   في آخر 0.6ث، وكلما اشتدت امتدت الكف للخارج ثم انثنت
   راجعة نحو الصدر مرارًا كأنها تسحب الصديق إليه. سؤال
   عادي أو نص عادي أو مشهد قصير لا يستدعي أبدًا، وأي
   إيماءة صريحة لا تُمس، وتقليل الحركة يلغيها، والوداع
   والتحية والبكاء والحزن والتصفيق والفوز والدهشة والخوف
   والضحك والحب والدعاء والتوقف والسلام يغلبونها وهي
   تغلب التثاؤب والحيرة والغضب والتفكير، وخارج النافذة
   صفر كامل فلا يتغير جسم أي مشهد قديم. الذراع المفصلية
   ومسح الذراع الأصلية يتبعان عبر gestureFor44 نفسها،
   وحتمية من p والمدة فتتطابق المعاينة والتصدير. حفظ
   حرّك لا يُمس. */
function beckonAt117(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var beckon=/🫴/.test(txt)||
  /((^|\s)(تعال|تعالي|تعالى|تعالوا|اقترب|اقتربي)(\s|!|،|\.|$)|قرب هنا|قربي هنا)/.test(txt);
 if(!beckon)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.5,end=Math.min(3.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.4,(end-local)/.6,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 118: إيماءة «أنا» (قبضة يمنى عند الصدر إبهامها
   ممدود أفقيًا نحو البطل نفسه وينقر صدره) — لحظة تأكيد
   الذات «أنا اللي عملت كده / أنا بنفسي / أنا أقدر» كانت
   تُروى بإشارة كلام أو إبهام مرفوع للإعجاب، فلا تُقرأ
   «أنا» من جسم البطل، ولم تكن موجودة أصلًا في قائمة
   الإيماءات. الآن إيماءة جديدة قابلة للاختيار يدويًا،
   والتلقائي يختارها فقط عند تأكيد ذات صريح (أنا اللي/
   أنا بنفسي/أنا وحدي/أنا أقدر/أنا المسؤول/أنا جاهز/
   أنا البطل أو 🫵 — و«أنا» العادية وحدها لا تُحتسب حتى
   لا يتغير كل مشهد) في نافذة تبدأ عند 0.5ث وتنتهي قبل
   آخر نصف ثانية أو عند 3.2ث أيهما أبكر: الشدة تصعد في
   0.4ث وتهدأ في آخر 0.6ث، وكلما اشتدت اقتربت القبضة من
   الصدر ونقرته مرارًا. سؤال عادي أو نص عادي أو مشهد
   قصير لا يؤكد أبدًا، وأي إيماءة صريحة لا تُمس، وتقليل
   الحركة يلغيها، والوداع والتحية والبكاء والحزن
   والتصفيق والفوز والدهشة والخوف والضحك والحب والدعاء
   والتوقف والسلام و«تعال» يغلبونها وهي تغلب التثاؤب
   والحيرة والغضب والتفكير، وخارج النافذة صفر كامل فلا
   يتغير جسم أي مشهد قديم. الذراع المفصلية ومسح الذراع
   الأصلية يتبعان عبر gestureFor44 نفسها، وحتمية من p
   والمدة فتتطابق المعاينة والتصدير. حفظ حرّك لا يُمس. */
function selfAt118(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var self=/🫵/.test(txt)||
  /أنا (اللي|بنفسي|وحدي|أقدر|اقدر|المسؤول|جاهز|جاهزة|البطل|البطلة|هعمل|هقدر|سأفعل)/.test(txt);
 if(!self)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.5,end=Math.min(3.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.4,(end-local)/.6,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 119: إيماءة «اسمعني» (كف يمنى مقعّرة قرب الأذن
   تميل كأنها تلتقط الصوت) — لحظة الإنصات «اسمعني/سامع/
   سمعت الصوت ده؟» كانت تُروى بإشارة كلام، فلا يُقرأ
   الاستماع من جسم البطل، ولم تكن موجودة أصلًا في قائمة
   الإيماءات. الآن إيماءة جديدة قابلة للاختيار يدويًا،
   والتلقائي يختارها فقط عند إنصات صريح (اسمعني/اسمعوا/
   اسمع كده/اسمع الصوت/سامع/سمعت أو 👂) في نافذة تبدأ
   عند 0.5ث وتنتهي قبل آخر نصف ثانية أو عند 3.2ث أيهما
   أبكر: الشدة تصعد في 0.4ث وتهدأ في آخر 0.6ث، وكلما
   اشتدت اقتربت الكف من الأذن ومالت ببطء كأنها تتبع
   الصوت. سؤال عادي أو نص عادي أو مشهد قصير لا ينصت
   أبدًا، وأي إيماءة صريحة لا تُمس، وتقليل الحركة
   يلغيها، والوداع والتحية والبكاء والحزن والتصفيق
   والفوز والدهشة والخوف والضحك والحب والدعاء والتوقف
   والسلام و«تعال» و«أنا» يغلبونها وهي تغلب التثاؤب
   والحيرة والغضب والتفكير، وخارج النافذة صفر كامل فلا
   يتغير جسم أي مشهد قديم. الذراع المفصلية ومسح الذراع
   الأصلية يتبعان عبر gestureFor44 نفسها، وحتمية من p
   والمدة فتتطابق المعاينة والتصدير. حفظ حرّك لا يُمس. */
function listenAt119(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var listen=/👂/.test(txt)||
  /(اسمعني|اسمعوا(?! بعض)|اسمع كده|اسمع الصوت|سامع|سمعت)/.test(txt);
 if(!listen)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.5,end=Math.min(3.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.4,(end-local)/.6,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 120: إيماءة «تمام» (دائرة إبهام وسبابة وثلاث
   أصابع مرفوعة، تنبض بنقرتين خفيفتين) — لحظة الموافقة
   «تمام/أوكي/ماشي اتفقنا» كانت تُروى بإبهام إعجاب أو
   إشارة كلام، فلا تُقرأ الموافقة من جسم البطل، ولم تكن
   موجودة أصلًا في قائمة الإيماءات. الآن إيماءة جديدة
   قابلة للاختيار يدويًا، والتلقائي يختارها فقط عند
   موافقة صريحة (تمام/أوكي/اوكي/اتفقنا/ماشي كده أو 👌 —
   و«ماشي» وحدها لا تُحتسب حتى لا يتغير مشهد المشي) في
   نافذة تبدأ عند 0.5ث وتنتهي قبل آخر نصف ثانية أو عند
   3.2ث أيهما أبكر: الشدة تصعد في 0.4ث وتهدأ في آخر
   0.6ث، وكلما اشتدت ارتفعت اليد وكبرت ونقرت. سؤال
   عادي أو نص عادي أو مشهد قصير لا يوافق أبدًا، وأي
   إيماءة صريحة لا تُمس، وتقليل الحركة يلغيها، والوداع
   والتحية والبكاء والحزن والتصفيق والفوز والدهشة
   والخوف والضحك والحب والدعاء والتوقف والسلام و«تعال»
   و«أنا» و«اسمعني» يغلبونها وهي تغلب التثاؤب والحيرة
   والغضب والتفكير، وخارج النافذة صفر كامل فلا يتغير
   جسم أي مشهد قديم. الذراع المفصلية ومسح الذراع
   الأصلية يتبعان عبر gestureFor44 نفسها، وحتمية من p
   والمدة فتتطابق المعاينة والتصدير. حفظ حرّك لا يُمس. */
function okAt120(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var ok=/👌/.test(txt)||
  /(تمام|أوكي|اوكي|اتفقنا|ماشي كده|حاضر يا|مفهوم يا)/.test(txt);
 if(!ok)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.5,end=Math.min(3.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.4,(end-local)/.6,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 121: إيماءة «يلا بينا» (كف مفتوحة تدفع للأمام
   وتتأرجح كأنها تسحب الفريق للحركة) — لحظة الانطلاق
   «يلا/هيا بنا» كانت تُروى بإشارة كلام أو إبهام، فلا
   تُقرأ الدعوة للتحرك من جسم البطل، ولم تكن موجودة
   أصلًا في قائمة الإيماءات. الآن إيماءة جديدة قابلة
   للاختيار يدويًا، والتلقائي يختارها فقط عند دعوة
   صريحة للتحرك (يلا/يلّا/هيا بنا/هيا ن…/قوم بينا/
   امشينا أو 🏃 — و«يلامس» لا تُحتسب لأن يلا فيها جزء
   من كلمة أخرى) في نافذة تبدأ عند 0.35ث وتنتهي قبل
   آخر نصف ثانية أو عند 3.4ث أيهما أبكر: الشدة تصعد
   في 0.35ث وتهدأ في آخر 0.6ث، وكلما اشتدت دفعت اليد
   للأمام وتأرجحت وكبرت. سؤال عادي أو نص عادي أو مشهد
   قصير لا ينطلق أبدًا، وأي إيماءة صريحة لا تُمس،
   وتقليل الحركة يلغيها، والوداع والتحية والبكاء
   والحزن والتصفيق والفوز والدهشة والخوف والضحك والحب
   والدعاء والتوقف والسلام و«تعال» و«أنا» و«اسمعني»
   و«تمام» يغلبونها وهي تغلب التثاؤب والحيرة والغضب
   والتفكير، وخارج النافذة صفر كامل فلا يتغير جسم أي
   مشهد قديم. الذراع المفصلية ومسح الذراع الأصلية
   يتبعان عبر gestureFor44 نفسها، وحتمية من p والمدة
   فتتطابق المعاينة والتصدير. حفظ حرّك لا يُمس. */
function letsgoAt121(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var go=/🏃/.test(txt)||
  /(^|[\s،.!؟:«(])(يلا|يلّا|قوم بينا|امشينا)(?=[\s،.!؟:»)]|$)/.test(txt)||
  /هيا بنا|هيا ن(?=[\u0600-\u06FF])/.test(txt);
 if(!go)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.35,end=Math.min(3.4,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.35,(end-local)/.6,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 122: إيماءة «لا لا» (سبابة مرفوعة تهتز يمينًا
   ويسارًا وباقي الأصابع مطوية) — لحظة الرفض الصريح
   «لا لا/ممنوع/إياك» كانت تُروى بإشارة كلام أو إبهام،
   فلا يُقرأ الرفض من جسم البطل، ولم تكن موجودة أصلًا
   في قائمة الإيماءات. الآن إيماءة جديدة قابلة للاختيار
   يدويًا، والتلقائي يختارها فقط عند رفض صريح مكرر أو
   تحذير (لا لا/لأ لأ/لا، لا/ممنوع/إياك/اوعى/أوعى أو
   🙅 — و«لا» وحدها في السرد لا تُحتسب) في نافذة تبدأ
   عند 0.4ث وتنتهي قبل آخر نصف ثانية أو عند 3.0ث أيهما
   أبكر: الشدة تصعد في 0.35ث وتهدأ في آخر 0.6ث، وكلما
   اشتدت ارتفعت اليد وخرجت وكبرت واهتزت السبابة أسرع.
   سؤال عادي أو نص عادي أو «لا أعرف» أو مشهد قصير لا
   يرفض أبدًا، وأي إيماءة صريحة لا تُمس، وتقليل الحركة
   يلغيها، والوداع والتحية والبكاء والحزن والتصفيق
   والفوز والدهشة والخوف والضحك والحب والدعاء والتوقف
   والسلام و«تعال» و«أنا» و«اسمعني» و«تمام» و«يلا»
   يغلبونها وهي تغلب التثاؤب والحيرة والغضب والتفكير،
   وخارج النافذة صفر كامل فلا يتغير جسم أي مشهد قديم.
   الذراع المفصلية ومسح الذراع الأصلية يتبعان عبر
   gestureFor44 نفسها، وحتمية من p والمدة فتتطابق
   المعاينة والتصدير. حفظ حرّك لا يُمس. */
function nonoAt122(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var no=/🙅/.test(txt)||
  /(لا[،]?\s*لا|لأ[،]?\s*لأ|ممنوع|إياك|اوعى|أوعى)/.test(txt);
 if(!no)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.4,end=Math.min(3.0,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.35,(end-local)/.6,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 123: إيماءة «وجدتها!» (سبابة طويلة لأعلى بجوار
   الرأس مع شرارة ذهبية حول طرفها وباقي الأصابع مطوية)
   — لحظة اكتشاف الحل «وجدتها/عندي فكرة» كانت تُروى
   بإشارة كلام أو إبهام، فلا تُقرأ اللمعة من جسم البطل،
   ولم تكن موجودة أصلًا في قائمة الإيماءات. الآن إيماءة
   جديدة قابلة للاختيار يدويًا، والتلقائي يختارها فقط
   عند إعلان اكتشاف صريح (وجدتها/وجدته/لقيتها/وجدت
   الحل/عندي فكرة/جاتني فكرة/جت لي فكرة أو 💡 — وكلمة
   «فكرة» وحدها في السرد لا تُحتسب) في نافذة تبدأ عند
   0.35ث وتنتهي قبل آخر نصف ثانية أو عند 3.2ث أيهما
   أبكر: الشدة تصعد في 0.35ث وتهدأ في آخر 0.6ث، وكلما
   اشتدت قفزت اليد لأعلى بجوار الرأس وكبرت ونبضت.
   سؤال عادي أو نص عادي أو «فكرة قديمة» أو مشهد قصير لا
   يكتشف أبدًا، وأي إيماءة صريحة لا تُمس، وتقليل الحركة
   يلغيها، والوداع والتحية والبكاء والحزن والتصفيق
   والفوز والدهشة والخوف والضحك والحب والدعاء والتوقف
   والسلام و«تعال» و«أنا» و«اسمعني» و«تمام» و«يلا» و«لا
   لا» يغلبونها وهي تغلب التثاؤب والحيرة والغضب
   والتفكير، وخارج النافذة صفر كامل فلا يتغير جسم أي
   مشهد قديم. الذراع المفصلية ومسح الذراع الأصلية
   يتبعان عبر gestureFor44 نفسها، وحتمية من p والمدة
   فتتطابق المعاينة والتصدير. حفظ حرّك لا يُمس. */
function ideaAt123(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var idea=/💡/.test(txt)||
  /(وجدتها|وجدته|لقيتها|وجدت الحل|عندي فكرة|جاتني فكرة|جت لي فكرة|جتلي فكرة)/.test(txt);
 if(!idea)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.35,end=Math.min(3.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.35,(end-local)/.6,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 125: إيماءة «حضن/افتقدتك» (ذراعان مفتوحتان على
   وسعهما بكفين مفتوحين منحنيين للداخل وضغطة حضن هادئة)
   — لحظة اللقاء «وحشتني/افتقدتك/تعالى في حضني» كانت
   تُروى بإشارة كلام أو إبهام، فلا يُقرأ الشوق من جسم
   البطل، ولم تكن موجودة أصلًا في قائمة الإيماءات. الآن
   إيماءة جديدة قابلة للاختيار يدويًا، والتلقائي يختارها
   فقط عند شوق أو طلب حضن صريح (افتقدتك/وحشتني/
   وحشتيني/احضني/في حضني/حضن كبير أو 🫂 — وكلمة «حضن»
   وحدها في السرد لا تُحتسب) في نافذة تبدأ عند 0.4ث
   وتنتهي قبل آخر نصف ثانية أو عند 3.6ث أيهما أبكر:
   الشدة تصعد في 0.45ث وتهدأ في آخر 0.7ث، وكلما اشتدت
   اتسعت الذراعان وارتفعتا وكبر الكفان وانضغطا للداخل
   بنبض هادئ كضغطة حضن. سؤال عادي أو نص عادي أو «حضن
   الأم» في السرد أو مشهد قصير لا يحتضن أبدًا، وأي
   إيماءة صريحة لا تُمس، وتقليل الحركة يلغيها، والوداع
   والتحية والبكاء والحزن والتصفيق والفوز والدهشة
   والخوف والضحك والحب والدعاء والتوقف والسلام يغلبونها
   وهي تغلب «تعال» و«أنا» و«اسمعني» و«تمام» و«يلا» و«لا
   لا» و«وجدتها» والتثاؤب والحيرة والغضب والتفكير،
   وخارج النافذة صفر كامل فلا يتغير جسم أي مشهد قديم.
   الذراعان المفصليتان ومسح الذراعين الأصليتين يتبعان
   عبر gestureFor44 نفسها، وحتمية من p والمدة فتتطابق
   المعاينة والتصدير. حفظ حرّك لا يُمس. */
function hugAt125(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var hug=/🫂/.test(txt)||
  /(افتقدتك|افتقدتكم|وحشتني|وحشتيني|وحشتوني|احضني|احضنيني|في حضني|حضن كبير)/.test(txt);
 if(!hug)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.4,end=Math.min(3.6,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 126: إيماءة «اعتذار» (كفان مضمومان معًا أمام
   الصدر أصابعهما لأعلى مع انحناءة خفيفة نابضة) — لحظة
   «أنا آسف/سامحني/حقك عليا» كانت تُروى بإشارة كلام أو
   إبهام، فلا يُقرأ الندم وطلب الصفح من جسم البطل، ولم
   تكن موجودة أصلًا في قائمة الإيماءات. الآن إيماءة جديدة
   قابلة للاختيار يدويًا، والتلقائي يختارها فقط عند
   اعتذار صريح بصيغة المتكلم أو طلب صفح (آسف/اسف/أعتذر/
   اعتذر/سامحني/سامحيني/حقك عليا/أنا غلطان أو 🙇/🥺 —
   و«اعتذار» في السرد وحده لا يُحتسب) في نافذة تبدأ عند
   0.45ث وتنتهي قبل آخر نصف ثانية أو عند 3.4ث أيهما
   أبكر: الشدة تصعد في 0.45ث وتهدأ في آخر 0.65ث، وكلما
   اشتدت تقارب الكفان حتى يلتصقا وارتفعا إلى الصدر
   وكبرا قليلًا مع انحناءة هادئة نابضة كأنه يطلب الصفح.
   سؤال عادي أو نص عادي أو «قدّم اعتذارًا» في السرد أو
   مشهد قصير لا يعتذر أبدًا، وأي إيماءة صريحة لا تُمس،
   وتقليل الحركة يلغيها، والوداع والتحية والبكاء والحزن
   والتصفيق والفوز والدهشة والخوف والضحك والحب والدعاء
   والتوقف والسلام والحضن يغلبونها وهي تغلب «تعال» و«أنا»
   و«اسمعني» و«تمام» و«يلا» و«لا لا» و«وجدتها» والتثاؤب
   والحيرة والغضب والتفكير، وخارج النافذة صفر كامل فلا
   يتغير جسم أي مشهد قديم. الذراعان المفصليتان ومسح
   الذراعين الأصليتين يتبعان عبر gestureFor44 نفسها،
   وحتمية من p والمدة فتتطابق المعاينة والتصدير. حفظ
   حرّك لا يُمس. */
function sorryAt126(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var sorry=/[🙇🥺]/.test(txt)||
  /(آسف|اسف|أعتذر(?!(ي|وا)? ل)|اعتذر(?!(ي|وا)? ل)|سامحني|سامحيني|حقك عليا|حقك عليّا|أنا غلطان|انا غلطان)/.test(txt);
 if(!sorry)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(3.4,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.65,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 127: إيماءة «من فضلك» (كف مفتوح ممدود للأمام
   راحته لأعلى مع إيماءة ترجٍّ خفيفة) — لحظة الطلب المهذب
   «من فضلك/لو سمحت/أرجوك» كانت تُروى بإشارة كلام أو
   إبهام، فلا يُقرأ الرجاء من جسم البطل، ولم تكن موجودة
   أصلًا في قائمة الإيماءات («لحظة من فضلك» وحدها كانت
   توقفًا). الآن إيماءة جديدة قابلة للاختيار يدويًا،
   والتلقائي يختارها فقط عند طلب مهذب صريح (من فضلك/
   من فضلكم/لو سمحت/لو سمحتي/أرجوك/ارجوك — و«طلب بأدب»
   في السرد وحده لا يُحتسب) في نافذة تبدأ عند 0.45ث
   وتنتهي قبل آخر نصف ثانية أو عند 3.4ث أيهما أبكر:
   الشدة تصعد في 0.45ث وتهدأ في آخر 0.65ث، وكلما اشتدت
   امتد الكف للأمام وارتفع وكبر قليلًا مع نبضة ترجٍّ
   هادئة كأنه يمد يده راجيًا. سؤال عادي أو نص عادي أو
   سرد مهذب أو مشهد قصير لا يترجى أبدًا، وأي إيماءة
   صريحة لا تُمس، وتقليل الحركة يلغيها، والوداع والتحية
   والبكاء والحزن والتصفيق والفوز والدهشة والخوف والضحك
   والحب والدعاء والتوقف والسلام والحضن والاعتذار
   يغلبونها وهي تغلب «تعال» و«أنا» و«اسمعني» و«تمام»
   و«يلا» و«لا لا» و«وجدتها» والتثاؤب والحيرة والغضب
   والتفكير، وخارج النافذة صفر كامل فلا يتغير جسم أي
   مشهد قديم. الذراع المفصلية ومسح الذراع الأصلية
   يتبعان عبر gestureFor44 نفسها، وحتمية من p والمدة
   فتتطابق المعاينة والتصدير. حفظ حرّك لا يُمس. */
function pleaseAt127(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var please=/(من فضلك|من فضلكم|لو سمحت|لو سمحتي|أرجوك|ارجوك)/.test(txt);
 if(!please)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(3.4,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.65,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 128: إيماءة «برافو» (إبهامان مرفوعان معًا
   يضخّان تشجيعًا) — لحظة المدح في منتصف القصة «برافو
   عليك/أحسنت/شاطر» كانت تُروى بإبهام واحد ساكن أو
   إشارة كلام، فلا يقرأ الطفل التشجيع من جسم البطل،
   ولم تكن موجودة في قائمة الإيماءات (التصفيق الاحتفالي
   للختام الأخير فقط). الآن إيماءة جديدة قابلة للاختيار
   يدويًا، والتلقائي يختارها فقط عند مدح صريح (برافو/
   أحسنت/احسنت/شاطر/شاطرة/عاش/ممتاز — و«مدح البطل» في
   السرد وحده لا يُحتسب) في نافذة تبدأ عند 0.45ث وتنتهي
   قبل آخر نصف ثانية أو عند 3.4ث أيهما أبكر: الشدة تصعد
   في 0.45ث وتهدأ في آخر 0.65ث، وكلما اشتدت ابتعد
   الإبهامان وارتفعا وكبرا مع ضخّة تشجيع إيقاعية.
   سؤال عادي أو نص عادي أو سرد مدح أو مشهد قصير لا
   يشجّع أبدًا، وأي إيماءة صريحة لا تُمس، وتقليل الحركة
   يلغيها، والوداع والتحية والتصفيق الختامي والبكاء
   والحزن والفوز والدهشة والخوف والضحك والحب والدعاء
   والتوقف والسلام والحضن والاعتذار و«من فضلك» يغلبونها
   وهي تغلب «تعال» و«أنا» و«اسمعني» و«تمام» و«يلا»
   و«لا لا» و«وجدتها» والتثاؤب والحيرة والغضب والتفكير،
   وخارج النافذة صفر كامل فلا يتغير جسم أي مشهد قديم.
   الذراعان المفصليتان ومسح الذراعين الأصليتين يتبعان
   عبر gestureFor44 نفسها، وحتمية من p والمدة فتتطابق
   المعاينة والتصدير. حفظ حرّك لا يُمس. */
function bravoAt128(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var bravo=/(برافو|أحسنت|احسنت|شاطر|شاطرة|عاش|ممتاز)/.test(txt);
 if(!bravo)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(3.4,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.65,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 129: إيماءة «اهدى» (كفان مفتوحان لأسفل يضغطان
   الهواء بهدوء) — لحظة التهدئة في منتصف القصة «اهدى يا
   بطل/روق/بالراحة/خد نفس» كانت تُروى بإشارة كلام أو
   إبهام، فلا يقرأ الطفل التهدئة من جسم البطل، ولم تكن
   موجودة في قائمة الإيماءات. الآن إيماءة جديدة قابلة
   للاختيار يدويًا، والتلقائي يختارها فقط عند تهدئة
   صريحة (اهدى/اهدي/اهدأ/روق/روقي/بالراحة/على مهلك/خد
   نفس/خذ نفس/تنفس بعمق — و«هدوء» في السرد وحده لا
   يُحتسب) في نافذة تبدأ عند 0.45ث وتنتهي قبل آخر نصف
   ثانية أو عند 3.6ث أيهما أبكر: الشدة تصعد في 0.5ث
   وتهدأ في آخر 0.7ث، وكلما اشتدت ابتعد الكفان وارتفعا
   قليلًا وكبرا مع ضغطة تهدئة بطيئة لأسفل. سؤال عادي أو
   نص عادي أو سرد هدوء أو مشهد قصير لا يهدّئ أبدًا، وأي
   إيماءة صريحة لا تُمس، وتقليل الحركة يلغيها، والوداع
   والتحية والتصفيق الختامي والبكاء والحزن والفوز
   والدهشة والخوف والضحك والحب والدعاء والتوقف والسلام
   والحضن والاعتذار و«من فضلك» و«برافو» يغلبونها وهي
   تغلب «تعال» و«أنا» و«اسمعني» و«تمام» و«يلا» و«لا لا»
   و«وجدتها» والتثاؤب والحيرة والغضب والتفكير، وخارج
   النافذة صفر كامل فلا يتغير جسم أي مشهد قديم. الذراعان
   المفصليتان ومسح الذراعين الأصليتين يتبعان عبر
   gestureFor44 نفسها، وحتمية من p والمدة فتتطابق
   المعاينة والتصدير. حفظ حرّك لا يُمس. */
function calmAt129(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var calm=/(اهدى|اهدي|اهدأ|اهدئي|روق|روقي|بالراحة|على مهلك|خد نفس|خذ نفس|تنفس بعمق)/.test(txt);
 if(!calm)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(3.6,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.5,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 130: إيماءة «وشوش» (كف مقعّرة قرب جانب الفم
   كأنها تحجب السر) — لحظة السر في منتصف القصة «هقولك
   سر/وشوشني/بيننا وبينك» كانت تُروى بإشارة كلام أو
   إبهام، فلا يقرأ الطفل الهمس من جسم البطل، ولم تكن
   موجودة في قائمة الإيماءات. الآن إيماءة جديدة قابلة
   للاختيار يدويًا، والتلقائي يختارها فقط عند وشوشة
   صريحة (وشوش/وشوشني/هقولك سر/أقولك سر/سر بيننا/بيننا
   وبينك/محدش يسمع/قرب ودنك/في ودنك/سر صغير — و«سرية»
   أو «سر» وحده في السرد لا يُحتسب) في نافذة تبدأ عند
   0.45ث وتنتهي قبل آخر نصف ثانية أو عند 3.8ث أيهما
   أبكر: الشدة تصعد في 0.45ث وتهدأ في آخر 0.7ث، وكلما
   اشتدت اقتربت الكف من الفم وارتفعت وكبرت مع تمايل
   همس خفيف. سؤال عادي أو نص عادي أو سرد سرية أو مشهد
   قصير لا يوشوش أبدًا، وأي إيماءة صريحة لا تُمس،
   وتقليل الحركة يلغيها، والوداع والتحية والتصفيق
   الختامي والبكاء والحزن والفوز والدهشة والخوف والضحك
   والحب والدعاء والتوقف والسلام والحضن والاعتذار و«من
   فضلك» و«برافو» و«اهدى» يغلبونها وهي تغلب «تعال»
   و«أنا» و«اسمعني» و«تمام» و«يلا» و«لا لا» و«وجدتها»
   والتثاؤب والحيرة والغضب والتفكير، وخارج النافذة صفر
   كامل فلا يتغير جسم أي مشهد قديم. الذراع المفصلية
   ومسح الذراع الأصلية يتبعان عبر gestureFor44 نفسها
   (جهة ذراع واحدة)، وحتمية من p والمدة فتتطابق
   المعاينة والتصدير. حفظ حرّك لا يُمس. */
function whisperAt130(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var whisper=/(وشوش|هقولك سر|أقولك سر|اقولك سر|سر بيننا|بيننا وبينك|محدش يسمع|ما حدش يسمع|قرب ودنك|قرّب ودنك|في ودنك|سر صغير)/.test(txt);
 if(!whisper)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(3.8,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 131: إيماءة «خد بالك» (سبابة تحذير تنكز للأمام
   بعلامتي تنبيه كهرمانيتين) — لحظة التحذير في منتصف
   القصة «خد بالك/احذر/اوعى تقع» كانت تُروى بإشارة
   كلام أو إبهام، فلا يقرأ الطفل الخطر من جسم البطل،
   ولم تكن موجودة في قائمة الإيماءات. الآن إيماءة
   جديدة قابلة للاختيار يدويًا، والتلقائي يختارها فقط
   عند تحذير صريح (خد بالك/خدي بالك/خلي بالك/احذر/
   احذري/انتبه/انتبهي/حاسب/اوعى/أوعى/إياك/حذاري —
   و«خطر» أو «المحاسب» في السرد لا يُحتسبان) في نافذة
   تبدأ عند 0.45ث وتنتهي قبل آخر نصف ثانية أو عند
   3.8ث أيهما أبكر: الشدة تصعد في 0.45ث وتهدأ في آخر
   0.7ث، وكلما اشتدت تقدّمت السبابة وارتفعت وكبرت مع
   نكزات تحذير إيقاعية. سؤال عادي أو نص عادي أو سرد
   خطر أو مشهد قصير لا يحذّر أبدًا، وأي إيماءة صريحة
   لا تُمس، وتقليل الحركة يلغيها، والوداع والتحية
   والتصفيق الختامي والبكاء والحزن والفوز والدهشة
   والخوف والضحك والحب والدعاء والتوقف والسلام والحضن
   والاعتذار و«من فضلك» و«برافو» و«اهدى» و«وشوش»
   يغلبونها وهي تغلب «تعال» و«أنا» و«اسمعني» و«تمام»
   و«يلا» و«لا لا» و«وجدتها» والتثاؤب والحيرة والغضب
   والتفكير، وخارج النافذة صفر كامل فلا يتغير جسم أي
   مشهد قديم. الذراع المفصلية ومسح الذراع الأصلية
   يتبعان عبر gestureFor44 نفسها (جهة ذراع واحدة)،
   وحتمية من p والمدة فتتطابق المعاينة والتصدير. حفظ
   حرّك لا يُمس. */
function warnAt131(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var warn=/(خد بالك|خدي بالك|خلي بالك|خلّي بالك|احذر|احذري|انتبه|انتبهي|(^|[\s،!])حاسب|حاسبي|اوعى|أوعى|إياك|اياك|حذاري)/.test(txt);
 if(!warn)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(3.8,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 132: إيماءة «استنى» (راحة انتظار مسطّحة ممدودة
   للأمام تتموّج بهدوء كأنها تثبّت اللحظة، ونقطتا ساعة
   رملية فوقها) — لحظة «ثواني/دقيقة واحدة/اصبر» في
   منتصف القصة كانت تُروى بإشارة كلام أو إبهام فلا يقرأ
   الطفل التريّث من جسم البطل، ولم تكن موجودة في قائمة
   الإيماءات. الآن إيماءة جديدة قابلة للاختيار يدويًا،
   والتلقائي يختارها فقط عند طلب انتظار صريح (استنى/
   استني/استناني/استنوني/لحظة واحدة/لحظة بس/دقيقة
   واحدة/دقيقة بس/ثانية واحدة/ثواني/مهلًا/مهلا/على
   مهلك/اصبر/اصبري/اصبر شوية/انتظرني/انتظريني/خليك
   مكانك — و«الانتظار» و«لحظة» وحدها في السرد لا
   يُحتسبان) في نافذة تبدأ عند 0.45ث وتنتهي قبل آخر
   نصف ثانية أو عند 3.8ث أيهما أبكر: الشدة تصعد في
   0.45ث وتهدأ في آخر 0.7ث، وكلما اشتدت تقدّمت الراحة
   وارتفعت وكبرت مع تموّج تثبيت بطيء. سؤال عادي أو نص
   عادي أو سرد انتظار أو «لحظة» وحدها أو مشهد قصير لا
   ينتظر أبدًا، وأي إيماءة صريحة لا تُمس، وتقليل الحركة
   يلغيها، والوداع والتحية والتصفيق الختامي والبكاء
   والحزن والفوز والدهشة والخوف والضحك والحب والدعاء
   والتوقف والسلام والحضن والاعتذار و«من فضلك» و«برافو»
   و«اهدى» و«وشوش» و«خد بالك» يغلبونها وهي تغلب «تعال»
   و«أنا» و«اسمعني» و«تمام» و«يلا» و«لا لا» و«وجدتها»
   والتثاؤب والحيرة والغضب والتفكير، وخارج النافذة صفر
   كامل فلا يتغير جسم أي مشهد قديم. الذراع المفصلية
   ومسح الذراع الأصلية يتبعان عبر gestureFor44 نفسها
   (جهة ذراع واحدة)، وحتمية من p والمدة فتتطابق
   المعاينة والتصدير. حفظ حرّك لا يُمس. */
function waitAt132(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var wait=/(استناني|استنوني|دقيقة واحدة|دقيقة بس|ثانية واحدة|ثواني|على مهلك|اصبر شوية|اصبري|(^|[\s،!])اصبر|انتظرني|انتظريني|خليك مكانك|خليكي مكانك)/.test(txt);
 if(!wait)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(3.8,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 133: إيماءة «عدّ معايا» (ثلاث أصابع مرفوعة
   تنبض على إيقاع العدّ وثلاث نقاط عدّ خضراء فوقها
   تكبر تباعًا) — لحظة العدّ التعليمي في قصص الأطفال
   «عدّ معايا: واحد اتنين تلاتة» كانت تُروى بإشارة كلام
   أو إبهام فلا يقرأ الطفل العدّ من جسم البطل، ولم تكن
   موجودة في قائمة الإيماءات. الآن إيماءة جديدة قابلة
   للاختيار يدويًا، والتلقائي يختارها فقط عند عدّ
   صريح (عدّ معايا/عدي معايا/نعد سوا/نعد مع بعض/واحد
   اتنين تلاتة/واحد اثنين ثلاثة/١ ٢ ٣/1 2 3 — و«عدّ
   النجوم» أو «واحد» وحده في السرد لا يُحتسبان) في
   نافذة تبدأ عند 0.45ث وتنتهي قبل آخر نصف ثانية أو
   عند 3.8ث أيهما أبكر: الشدة تصعد في 0.45ث وتهدأ في
   آخر 0.7ث، وكلما اشتدت تقدّمت اليد وارتفعت وكبرت مع
   نبضات عدّ إيقاعية كأنها تنقر كل رقم. سؤال عادي أو
   نص عادي أو سرد عدّ أو مشهد قصير لا يعدّ أبدًا، وأي
   إيماءة صريحة لا تُمس، وتقليل الحركة يلغيها، والوداع
   والتحية والتصفيق الختامي والبكاء والحزن والفوز
   والدهشة والخوف والضحك والحب والدعاء والتوقف والسلام
   والحضن والاعتذار و«من فضلك» و«برافو» و«اهدى» و«وشوش»
   و«خد بالك» و«استنى» يغلبونها وهي تغلب «تعال» و«أنا»
   و«اسمعني» و«تمام» و«يلا» و«لا لا» و«وجدتها» والتثاؤب
   والحيرة والغضب والتفكير، وخارج النافذة صفر كامل فلا
   يتغير جسم أي مشهد قديم. الذراع المفصلية ومسح الذراع
   الأصلية يتبعان عبر gestureFor44 نفسها (جهة ذراع
   واحدة)، وحتمية من p والمدة فتتطابق المعاينة
   والتصدير. حفظ حرّك لا يُمس. */
function countAt133(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var count=/(عدّ معايا|عد معايا|عدي معايا|عدّي معايا|نعد سوا|نعدّ سوا|نعد مع بعض|واحد اتنين تلاتة|واحد اثنين ثلاثة|١\s*٢\s*٣|1[\s،,]+2[\s،,]+3)/.test(txt);
 if(!count)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(3.8,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 135: إيماءة «ركّز معايا» (سبابة ووسطى على
   هيئة V تشيران للأمام وحلقتا هدف كهرمانيتان فوقهما
   بنقطة مركز) — لحظة شدّ الانتباه في قصص الأطفال
   والألغاز «ركّز معايا… بص هنا» كانت تُروى بإشارة
   كلام عامة فلا يقرأ الطفل أن عليه التركيز، ولم تكن
   موجودة في قائمة الإيماءات. الآن إيماءة جديدة قابلة
   للاختيار يدويًا، والتلقائي يختارها فقط عند طلب
   تركيز صريح (ركّز معايا/ركز معايا/ركزوا معايا/بص
   هنا/بصوا هنا/انتبه معايا/ركز كده — و«ركز البطل
   نظره» في السرد و«بص على الصورة» لا يُحتسبان) في
   نافذة تبدأ عند 0.45ث وتنتهي قبل آخر نصف ثانية أو
   عند 3.8ث أيهما أبكر: الشدة تصعد في 0.45ث وتهدأ في
   آخر 0.7ث، وكلما اشتدت تقدّمت اليد وارتفعت وكبرت مع
   نقرات تنبيه مزدوجة الإيقاع. سؤال عادي أو نص عادي
   أو سرد تركيز أو مشهد قصير لا يركّز أبدًا، وأي إيماءة
   صريحة لا تُمس، وتقليل الحركة يلغيها، وكل الإيماءات
   السابقة حتى «عدّ معايا» تغلبها وهي تغلب «تعال» و«أنا»
   و«اسمعني» و«تمام» و«يلا» و«لا لا» و«وجدتها» والتثاؤب
   والحيرة والغضب والتفكير، وخارج النافذة صفر كامل فلا
   يتغير جسم أي مشهد قديم. الذراع المفصلية ومسح الذراع
   الأصلية يتبعان عبر gestureFor44 نفسها (جهة ذراع
   واحدة)، وحتمية من p والمدة فتتطابق المعاينة
   والتصدير. حفظ حرّك لا يُمس. */
function focusAt135(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var focus=/(ركّز معايا|ركز معايا|ركّزوا معايا|ركزوا معايا|بص هنا|بصّ هنا|بصوا هنا|انتبه معايا|ركّز كده|ركز كده)/.test(txt);
 if(!focus)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(3.8,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 136: إيماءة «تصبح على خير» (كفان مضمومان
   مائلان تحت الخد وحروف نوم زرقاء تصعد فوقهما) —
   ختام قصص قبل النوم «تصبح على خير… يلا ننام» كان
   يُروى بتلويح وداع أو تثاؤب، فلا يقرأ الطفل أن
   القصة انتهت وحان النوم، ولم تكن موجودة في قائمة
   الإيماءات. الآن إيماءة جديدة قابلة للاختيار يدويًا،
   والتلقائي يختارها فقط عند وداع نوم صريح (تصبح على
   خير/تصبحوا على خير/يلا ننام/وقت النوم/حان وقت
   النوم/نام دلوقتي/نوم الهنا — و«نام البطل» في السرد
   و«النوم مهم» لا يُحتسبان) في نافذة تبدأ عند 0.45ث
   وتنتهي قبل آخر نصف ثانية أو عند 3.8ث أيهما أبكر:
   الشدة تصعد في 0.45ث وتهدأ في آخر 0.7ث، وكلما
   اشتدت اقترب الكفان من الخد وارتفعا وكبرا مع تنفس
   هادئ بطيء. سؤال عادي أو نص عادي أو سرد نوم أو مشهد
   قصير لا ينام أبدًا، وأي إيماءة صريحة لا تُمس، وتقليل
   الحركة يلغيها، وكل الإيماءات السابقة حتى «ركّز
   معايا» تغلبها وهي تغلب «تعال» و«أنا» و«اسمعني»
   و«تمام» و«يلا» و«لا لا» و«وجدتها» والتثاؤب والحيرة
   والغضب والتفكير، وخارج النافذة صفر كامل فلا يتغير
   جسم أي مشهد قديم. الكفان على جهة ذراع واحدة فتتبع
   الذراع المفصلية ومسح الذراع الأصلية عبر
   gestureFor44 نفسها، وحتمية من p والمدة فتتطابق
   المعاينة والتصدير. حفظ حرّك لا يُمس. */
function sleepAt136(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var sleep=/(تصبح على خير|تصبحوا على خير|يلا ننام|يلّا ننام|وقت النوم|نام دلوقتي|نام دلوقت|نوم الهنا)/.test(txt);
 if(!sleep)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(3.8,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 137: إيماءة «أنا قوي» (قبضتان مرفوعتان على
   الجانبين تنبضان كاستعراض عضلات وخطوط قوة حمراء
   فوق كل قبضة) — لحظة استعراض القوة في قصص الأطفال
   «أنا قوي! شوف عضلاتي» كانت تُروى بإبهام إعجاب أو
   قبضة فوز واحدة، فلا يقرأ الطفل استعراض العضلات،
   ولم تكن موجودة في قائمة الإيماءات. الآن إيماءة
   جديدة قابلة للاختيار يدويًا، والتلقائي يختارها فقط
   عند كلام قوة صريح من البطل نفسه (أنا قوي/أنا
   أقوى/عضلاتي/شوف عضلاتي/أنا البطل القوي — و«كان
   البطل قويًا» في السرد و«القوة مهمة» لا يُحتسبان)
   في نافذة تبدأ عند 0.45ث وتنتهي قبل آخر نصف ثانية
   أو عند 3.8ث أيهما أبكر: الشدة تصعد في 0.45ث وتهدأ
   في آخر 0.7ث، وكلما اشتدت ابتعدت القبضتان عن
   الجسم وارتفعتا وكبرتا مع نبض عضلات مزدوج. سؤال
   عادي أو نص عادي أو سرد قوة أو مشهد قصير لا
   يستعرض أبدًا، وأي إيماءة صريحة لا تُمس، وتقليل
   الحركة يلغيها، وكل الإيماءات السابقة حتى «تصبح
   على خير» تغلبها وهي تغلب «تعال» و«أنا» و«اسمعني»
   و«تمام» و«يلا» و«لا لا» و«وجدتها» والتثاؤب والحيرة
   والغضب والتفكير، وخارج النافذة صفر كامل فلا يتغير
   جسم أي مشهد قديم. القبضتان على جهتي الذراعين
   فتتبع الذراعان المفصليتان ومسحهما عبر
   gestureFor44 نفسها، وحتمية من p والمدة فتتطابق
   المعاينة والتصدير. حفظ حرّك لا يُمس. */
function strongAt137(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var strong=/(أنا قوي|انا قوي|أنا أقوى|انا اقوى|عضلاتي|شوف عضلات|أنا البطل القوي|انا البطل القوي)/.test(txt);
 if(!strong)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(3.8,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 138: إيماءة «بردان» (ذراعان متقاطعتان تحتضنان
   الجسم وكفان تقبضان على الذراع المقابلة مع رعشة برد
   سريعة وندفة ثلج زرقاء فوق كل كف) — لحظة «أنا بردان!»
   في قصص الشتاء والثلج كانت تُروى بإشارة أو إبهام، فلا
   يقرأ الطفل البرد ولا الرعشة، ولم تكن في قائمة
   الإيماءات. الآن إيماءة جديدة قابلة للاختيار يدويًا،
   والتلقائي يختارها فقط عند كلام برد صريح من البطل
   نفسه (أنا بردان/بردان أوي/أنا سقعان/برتعش من البرد/
   إيدي سقعة — و«كان الجو باردًا» في السرد و«الشتاء
   بارد» لا يُحتسبان) في نافذة تبدأ عند 0.45ث وتنتهي
   قبل آخر نصف ثانية أو عند 3.8ث أيهما أبكر: الشدة
   تصعد في 0.45ث وتهدأ في آخر 0.7ث، وكلما اشتدت
   اقتربت الكفان من الجسم متقاطعتين وكبرتا مع رعشة
   أفقية سريعة. سؤال عادي أو نص عادي أو سرد برد أو
   مشهد قصير لا يرتعش أبدًا، وأي إيماءة صريحة لا تُمس،
   وتقليل الحركة يلغيها، وكل الإيماءات السابقة حتى
   «أنا قوي» تغلبها وهي تغلب «تعال» و«أنا» و«اسمعني»
   و«تمام» و«يلا» و«لا لا» و«وجدتها» والتثاؤب والحيرة
   والغضب والتفكير، وخارج النافذة صفر كامل فلا يتغير
   جسم أي مشهد قديم. الكفان على جهتي الذراعين فتتبع
   الذراعان المفصليتان ومسحهما عبر gestureFor44
   نفسها، وحتمية من p والمدة فتتطابق المعاينة
   والتصدير. حفظ حرّك لا يُمس. */
function coldAt138(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var cold=/(أنا بردان|انا بردان|بردان أوي|بردان اوي|أنا سقعان|انا سقعان|سقعان أوي|سقعان اوي|برتعش من البرد|بترعش من البرد|إيدي سقعة|ايدي سقعة|الجو برد أوي|الجو برد اوي)/.test(txt);
 if(!cold)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(3.8,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 139: إيماءة «عطشان» (كف يمسك كوب ماء ويميل به
   نحو الفم مع قطرة زرقاء تنزلق من حافة الكوب) — لحظة
   «أنا عطشان!» في قصص الصحراء والحر كانت تُروى بإشارة
   أو إبهام، فلا يقرأ الطفل العطش ولا طلب الماء، ولم
   تكن في قائمة الإيماءات. الآن إيماءة جديدة قابلة
   للاختيار يدويًا، والتلقائي يختارها فقط عند كلام عطش
   صريح من البطل نفسه (أنا عطشان/عطشان أوي/ريقي ناشف/
   عايز أشرب مية/محتاج مية — و«كان عطشانًا في الصحراء»
   في السرد و«النهر جف» لا يُحتسبان) في نافذة تبدأ عند
   0.45ث وتنتهي قبل آخر نصف ثانية أو عند 3.8ث أيهما
   أبكر: الشدة تصعد في 0.45ث وتهدأ في آخر 0.7ث، وكلما
   اشتدت اقترب الكوب من الفم وارتفع وكبر ومال أكثر مع
   تمايل شرب بطيء. سؤال عادي أو نص عادي أو سرد عطش أو
   مشهد قصير لا يعطش أبدًا، وأي إيماءة صريحة لا تُمس،
   وتقليل الحركة يلغيها، وكل الإيماءات السابقة حتى
   «بردان» تغلبها وهي تغلب «تعال» و«أنا» و«اسمعني»
   و«تمام» و«يلا» و«لا لا» و«وجدتها» والتثاؤب والحيرة
   والغضب والتفكير، وخارج النافذة صفر كامل فلا يتغير
   جسم أي مشهد قديم. الكف على جهة ذراع واحدة فتتبعها
   الذراع المفصلية ومسحها عبر gestureFor44 نفسها،
   وحتمية من p والمدة فتتطابق المعاينة والتصدير.
   حفظ حرّك لا يُمس. */
function thirstyAt139(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var thirsty=/(أنا عطشان|انا عطشان|عطشان أوي|عطشان اوي|أنا عطشانة|انا عطشانة|ريقي ناشف|عايز أشرب مية|عايز اشرب مية|عايز أشرب ميه|عايز اشرب ميه|محتاج مية|محتاج ميه|نفسي في شربة مية|نفسي في شربة ميه)/.test(txt);
 if(!thirsty)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(3.8,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 140: إيماءة «جعان» (كف يحمل طبقًا ساخنًا يتصاعد
   منه البخار) — لحظة «أنا جعان!» في قصص السوق والمطبخ
   كانت تُروى بإشارة أو إبهام، فلا يقرأ الطفل الجوع ولا
   طلب الأكل، ولم تكن في قائمة الإيماءات. الآن إيماءة
   جديدة قابلة للاختيار يدويًا، والتلقائي يختارها فقط
   عند كلام جوع صريح من البطل نفسه (أنا جعان/جعان أوي/
   بطني فاضية/عايز آكل/محتاج آكل/نفسي في أكلة — و«كان
   جائعًا في الطريق» في السرد و«الأكل جاهز» لا يُحتسبان)
   في نافذة تبدأ عند 0.45ث وتنتهي قبل آخر نصف ثانية أو
   عند 3.8ث أيهما أبكر: الشدة تصعد في 0.45ث وتهدأ في
   آخر 0.7ث، وكلما اشتدت اقترب الطبق وارتفع وكبر ومال
   أكثر مع تمايل تقديم بطيء. سؤال عادي أو نص عادي أو
   سرد جوع أو مشهد قصير لا يجوع أبدًا، وأي إيماءة صريحة
   لا تُمس، وتقليل الحركة يلغيها، وكل الإيماءات السابقة
   حتى «عطشان» تغلبها وهي تغلب «تعال» و«أنا» و«اسمعني»
   و«تمام» و«يلا» و«لا لا» و«وجدتها» والتثاؤب والحيرة
   والغضب والتفكير، وخارج النافذة صفر كامل فلا يتغير
   جسم أي مشهد قديم. الكف على جهة ذراع واحدة فتتبعها
   الذراع المفصلية ومسحها عبر gestureFor44 نفسها،
   وحتمية من p والمدة فتتطابق المعاينة والتصدير.
   حفظ حرّك لا يُمس. */
function hungryAt140(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var hungry=/(أنا جعان|انا جعان|جعان أوي|جعان اوي|أنا جعانة|انا جعانة|بطني فاضية|عايز آكل|عايز اكل|عايزة آكل|محتاج آكل|محتاج اكل|نفسي في أكلة|نفسي في اكلة|ماكلتش من الصبح|ما كلتش من الصبح)/.test(txt);
 if(!hungry)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(3.8,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 141: إيماءة «عيان» (كف يرفع ترمومترًا أحمر العمود
   وصليبًا طبيًا فوقه) — لحظة «أنا عيان!» في قصص الدكتور
   والمستشفى كانت تُروى بإشارة أو إبهام، فلا يقرأ الطفل
   المرض ولا طلب العلاج، ولم تكن في قائمة الإيماءات. الآن
   إيماءة جديدة قابلة للاختيار يدويًا، والتلقائي يختارها
   فقط عند كلام مرض صريح من البطل نفسه (أنا عيان/أنا
   مريض/عندي حرارة/راسي بتوجعني/بطني بتوجعني/محتاج
   دكتور — و«كان مريضًا في بيته» في السرد و«الدكتور وصل»
   لا يُحتسبان) في نافذة تبدأ عند 0.45ث وتنتهي قبل آخر
   نصف ثانية أو عند 3.8ث أيهما أبكر: الشدة تصعد في
   0.45ث وتهدأ في آخر 0.7ث، وكلما اشتدت اقترب الترمومتر
   وارتفع وكبر ومال أكثر مع تمايل وهن بطيء. سؤال عادي أو
   نص عادي أو سرد مرض أو مشهد قصير لا يعيي أبدًا، وأي
   إيماءة صريحة لا تُمس، وتقليل الحركة يلغيها، وكل
   الإيماءات السابقة حتى «جعان» تغلبها وهي تغلب «تعال»
   و«أنا» و«اسمعني» و«تمام» و«يلا» و«لا لا» و«وجدتها»
   والتثاؤب والحيرة والغضب والتفكير، وخارج النافذة صفر
   كامل فلا يتغير جسم أي مشهد قديم. الكف على جهة ذراع
   واحدة فتتبعها الذراع المفصلية ومسحها عبر
   gestureFor44 نفسها، وحتمية من p والمدة فتتطابق
   المعاينة والتصدير. حفظ حرّك لا يُمس. */
function sickAt141(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var sick=/(أنا عيان|انا عيان|أنا عيانة|انا عيانة|أنا مريض|انا مريض|أنا مريضة|انا مريضة|عندي حرارة|عندي سخونية|جسمي سخن|راسي بتوجعني|دماغي بتوجعني|بطني بتوجعني|محتاج دكتور|محتاجة دكتور)/.test(txt);
 if(!sick)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(3.8,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 142: إيماءة «تعبان» (كف مسطّح يمسح الجبهة وقطرات
   عرق زرقاء تتطاير فوقه) — لحظة «أنا تعبان!» بعد الجري أو
   الشغل كانت تُروى بإشارة أو تثاؤب، فلا يقرأ الطفل الإرهاق
   ولا طلب الراحة، ولم تكن في قائمة الإيماءات. الآن إيماءة
   جديدة قابلة للاختيار يدويًا، والتلقائي يختارها فقط عند
   كلام تعب صريح من البطل نفسه (أنا تعبان/أنا مرهق/تعبت
   أوي/عايز أرتاح/محتاج أرتاح — و«كان تعبانًا من السفر» في
   السرد و«الطريق طويل» لا يُحتسبان) في نافذة تبدأ عند
   0.45ث وتنتهي قبل آخر نصف ثانية أو عند 3.8ث أيهما أبكر:
   الشدة تصعد في 0.45ث وتهدأ في آخر 0.7ث، وكلما اشتدت
   اقترب الكف من الجبهة وارتفع وكبر ومال أكثر مع مسح
   ذهابًا وإيابًا. سؤال عادي أو نص عادي أو سرد تعب أو مشهد
   قصير لا يتعب أبدًا، وأي إيماءة صريحة لا تُمس، وتقليل
   الحركة يلغيها، وكل الإيماءات السابقة حتى «عيان» تغلبها
   وهي تغلب «تعال» و«أنا» و«اسمعني» و«تمام» و«يلا» و«لا
   لا» و«وجدتها» والتثاؤب والحيرة والغضب والتفكير، وخارج
   النافذة صفر كامل فلا يتغير جسم أي مشهد قديم. الكف على
   جهة ذراع واحدة فتتبعها الذراع المفصلية ومسحها عبر
   gestureFor44 نفسها، وحتمية من p والمدة فتتطابق
   المعاينة والتصدير. حفظ حرّك لا يُمس. */
function tiredAt142(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var tired=/(أنا تعبان|انا تعبان|أنا تعبانة|انا تعبانة|أنا مرهق|انا مرهق|أنا مرهقة|انا مرهقة|تعبت أوي|تعبت اوي|عايز أرتاح|عايزة أرتاح|محتاج أرتاح|محتاجة أرتاح)/.test(txt);
 if(!tired)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(3.8,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 143: إيماءة «حرّان» (كف مسطّح يهوّي بسرعة قرب
   الوجه وموجات حر برتقالية وشمس صغيرة فوقه) — لحظة «أنا
   حرّان!» في الصيف أو تحت الشمس كانت تُروى بتلويح أو
   إشارة، فلا يقرأ الطفل الحر ولا طلب الهواء، ولم تكن في
   قائمة الإيماءات. الآن إيماءة جديدة قابلة للاختيار
   يدويًا، والتلقائي يختارها فقط عند كلام حر صريح من
   البطل نفسه (أنا حرّان/حرّان أوي/عايز هوا/محتاج هوا/
   بسيح من الحر — و«كان الجو حرًا في الصيف» في السرد
   و«الشمس طلعت بدري» لا يُحتسبان) في نافذة تبدأ عند
   0.45ث وتنتهي قبل آخر نصف ثانية أو عند 3.8ث أيهما
   أبكر: الشدة تصعد في 0.45ث وتهدأ في آخر 0.7ث، وكلما
   اشتدت اقترب الكف من الوجه وارتفع وكبر ومال أكثر مع
   تهوية ذهابًا وإيابًا سريعة. سؤال عادي أو نص عادي أو
   سرد حر أو مشهد قصير لا يحرّ أبدًا، وأي إيماءة صريحة
   لا تُمس، وتقليل الحركة يلغيها، وكل الإيماءات السابقة
   حتى «تعبان» تغلبها وهي تغلب «تعال» و«أنا» و«اسمعني»
   و«تمام» و«يلا» و«لا لا» و«وجدتها» والتثاؤب والحيرة
   والغضب والتفكير، وخارج النافذة صفر كامل فلا يتغير
   جسم أي مشهد قديم. الكف على جهة ذراع واحدة فتتبعها
   الذراع المفصلية وتهويتها عبر gestureFor44 نفسها،
   وحتمية من p والمدة فتتطابق المعاينة والتصدير. حفظ
   حرّك لا يُمس. */
function hotAt143(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var hot=/(أنا حرّان|انا حرّان|أنا حران|انا حران|أنا حرّانة|أنا حرانة|حرّان أوي|حران أوي|حران اوي|عايز هوا|عايزة هوا|محتاج هوا|محتاجة هوا|بسيح من الحر|الحر شديد عليا|الشمس حامية عليا)/.test(txt);
 if(!hot)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(3.8,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 144: إيماءة «نعسان» (قبضة تفرك العين في دوائر
   صغيرة وحروف Zzz صاعدة ونجوم نيلية فوقها) — لحظة «أنا
   نعسان، عايز أنام» قبل النوم كانت تُروى بتثاؤب أو
   «تصبح على خير» الوداعية، فلا يقرأ الطفل النعاس نفسه
   ولا فرك العينين، ولم تكن في قائمة الإيماءات. الآن
   إيماءة جديدة قابلة للاختيار يدويًا، والتلقائي يختارها
   فقط عند كلام نعاس صريح من البطل نفسه (أنا نعسان/
   نعسان أوي/عايز أنام/محتاج أنام/عيني بتقفل — و«نام
   البطل بدري» في السرد و«الليل جه والدنيا ضلمت» لا
   يُحتسبان) في نافذة تبدأ عند 0.45ث وتنتهي قبل آخر نصف
   ثانية أو عند 3.8ث أيهما أبكر: الشدة تصعد في 0.45ث
   وتهدأ في آخر 0.7ث، وكلما اشتدت اقتربت القبضة من
   العين وارتفعت وكبرت ومالت أكثر مع فرك دائري. سؤال
   عادي أو نص عادي أو سرد نوم أو مشهد قصير لا ينعس
   أبدًا، وأي إيماءة صريحة لا تُمس، وتقليل الحركة
   يلغيها، وكل الإيماءات السابقة حتى «حرّان» و«تصبح
   على خير» تغلبها وهي تغلب «تعال» و«أنا» و«اسمعني»
   و«تمام» و«يلا» و«لا لا» و«وجدتها» والتثاؤب والحيرة
   والغضب والتفكير، وخارج النافذة صفر كامل فلا يتغير
   جسم أي مشهد قديم. القبضة على جهة ذراع واحدة فتتبعها
   الذراع المفصلية وفركها عبر gestureFor44 نفسها،
   وحتمية من p والمدة فتتطابق المعاينة والتصدير. حفظ
   حرّك لا يُمس. */
function sleepyAt144(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var sleepy=/(أنا نعسان|انا نعسان|أنا نعسانة|انا نعسانة|نعسان أوي|نعسان اوي|عايز أنام|عايزة أنام|محتاج أنام|محتاجة أنام|عيني بتقفل|عيوني بتقفل|مش قادر أفتح عيني|مش قادرة أفتح عيني)/.test(txt);
 if(!sleepy)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(3.8,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 146: إيماءة «صلح» (يد ممدودة للمصافحة تهتز
   صعودًا وهبوطًا وقلب وردي وشرارات فوقها) — لحظة
   «زعلان مني؟ خلينا نتصالح» بعد خصام كانت تُروى بإشارة
   سؤال أو إبهام، فلا يقرأ الطفل مدّ اليد للصلح ولا
   عودة الصحبة، ولم تكن في قائمة الإيماءات. الآن إيماءة
   جديدة قابلة للاختيار يدويًا، والتلقائي يختارها فقط
   عند كلام صلح صريح (زعلان مني/زعلانة مني/متزعلش/
   ما تزعلش/متزعليش/خلينا نتصالح/نتصالح/صافي يا لبن/
   إحنا صحاب/لسه صحاب أو 🤝 — و«تصالح الصديقان في
   النهاية» و«زعل البطل من صديقه» في السرد لا يُحتسبان)
   في نافذة تبدأ عند 0.45ث وتنتهي قبل آخر نصف ثانية أو
   عند 3.8ث أيهما أبكر: الشدة تصعد في 0.45ث وتهدأ في
   آخر 0.7ث، وكلما اشتدت امتدت اليد أبعد وارتفعت وكبرت
   مع اهتزاز مصافحة. سؤال عادي أو نص عادي أو سرد صلح
   أو مشهد قصير لا يصالح أبدًا، وأي إيماءة صريحة لا
   تُمس، وتقليل الحركة يلغيها، وكل الإيماءات السابقة
   حتى «نعسان» و«اعتذار» و«حضن» تغلبها وهي تغلب
   «تعال» و«أنا» و«اسمعني» و«تمام» و«يلا» و«لا لا»
   و«وجدتها» والتثاؤب والحيرة والغضب والتفكير وإشارة
   السؤال، وخارج النافذة صفر كامل فلا يتغير جسم أي
   مشهد قديم. اليد على جهة ذراع واحدة فتتبعها الذراع
   المفصلية واهتزازها عبر gestureFor44 نفسها، وحتمية
   من p والمدة فتتطابق المعاينة والتصدير. حفظ حرّك لا
   يُمس. */
function makeupAt146(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var makeup=/🤝/.test(txt)||
  /(زعلان مني|زعلانة مني|زعلان منّي|متزعلش|ما تزعلش|متزعليش|ما تزعليش|خلينا نتصالح|عايزين نتصالح|نتصالح|صافي يا لبن|إحنا صحاب|احنا صحاب|لسه صحاب|لسا صحاب)/.test(txt);
 if(!makeup)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(3.8,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 147: إيماءة «رقص وغنا» (يدان مرفوعتان تتمايلان
   بالتناوب صعودًا وهبوطًا ونغمات موسيقية ملونة فوقهما) —
   لحظة «يلا نرقص ونغني» كانت تُروى بتصفيق أو إبهام، فلا
   يقرأ الطفل الرقص ولا الغناء الجماعي، ولم تكن في قائمة
   الإيماءات. الآن إيماءة جديدة قابلة للاختيار يدويًا،
   والتلقائي يختارها فقط عند دعوة رقص/غنا صريحة (يلا
   نرقص/نرقص/ارقص/ارقصي/يلا نغني/نغني/غني معايا/غنوا
   معايا أو 💃/🕺/🎶 — و«رقص البطل في الحفلة» و«سمعنا
   أغنية جميلة» في السرد لا يُحتسبان) في نافذة تبدأ عند
   0.45ث وتنتهي قبل آخر نصف ثانية أو عند 3.8ث أيهما
   أبكر: الشدة تصعد في 0.45ث وتهدأ في آخر 0.7ث، وكلما
   اشتدت ارتفعت اليدان وابتبعدتا وكبرتا مع تمايل متناوب
   (يد تصعد والأخرى تهبط). سؤال عادي أو نص عادي أو سرد
   رقص أو مشهد قصير لا يرقّص أبدًا، وأي إيماءة صريحة لا
   تُمس، وتقليل الحركة يلغيها، وكل الإيماءات السابقة
   حتى «صلح» و«نعسان» و«اعتذار» تغلبها وهي تغلب «تعال»
   و«أنا» و«اسمعني» و«تمام» و«يلا» و«لا لا» و«وجدتها»
   والتثاؤب والحيرة والغضب والتفكير وإشارة السؤال،
   وخارج النافذة صفر كامل فلا يتغير جسم أي مشهد قديم.
   اليدان على جهتي الذراعين فتتبعهما الذراعان المفصليتان
   وتمايلهما عبر gestureFor44 نفسها، وحتمية من p والمدة
   فتتطابق المعاينة والتصدير. حفظ حرّك لا يُمس. */
function danceAt147(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var dance=/💃|🕺|🎶/.test(txt)||
  /(يلا نرقص|يلّا نرقص|نرقص|ارقص|ارقصي|ارقصوا|يلا نغني|يلّا نغني|نغني|غني معايا|غنّي معايا|غنوا معايا|غنّوا معايا)/.test(txt);
 if(!dance)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(3.8,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 148: إيماءة «قراءة» (يدان تمسكان كتابًا مفتوحًا
   بسطور واضحة ونجوم معرفة فوقه وتمايل قراءة هادئ) —
   لحظة «يلا نقرا الحكاية» كانت تُروى بإشارة أو إبهام،
   فلا يقرأ الطفل الكتاب ولا فعل القراءة، ولم تكن في
   قائمة الإيماءات. الآن إيماءة جديدة قابلة للاختيار
   يدويًا، والتلقائي يختارها فقط عند دعوة قراءة صريحة
   (يلا نقرا/نقرا/اقرا/اقرأ/اقرئي/اقروا/نقرأ/أقرأ لكم/
   أقرا لكم/افتح الكتاب/افتحي الكتاب أو 📖/📚 — و«قرأ
   البطل الكتاب» و«كان الكتاب على الرف» في السرد لا
   يُحتسبان) في نافذة تبدأ عند 0.45ث وتنتهي قبل آخر
   نصف ثانية أو عند 3.8ث أيهما أبكر: الشدة تصعد في
   0.45ث وتهدأ في آخر 0.7ث، وكلما اشتدت تقاربت اليدان
   كأنهما تمسكان كتابًا واحدًا وارتفعتا وكبرتا مع تمايل
   قراءة هادئ. سؤال عادي أو نص عادي أو سرد قراءة أو
   مشهد قصير لا يقرأ أبدًا، وأي إيماءة صريحة لا تُمس،
   وتقليل الحركة يلغيها، وكل الإيماءات السابقة حتى
   «رقص وغنا» و«صلح» تغلبها وهي تغلب «تعال» و«أنا»
   و«اسمعني» و«تمام» و«يلا» و«لا لا» و«وجدتها»
   والتثاؤب والحيرة والغضب والتفكير وإشارة السؤال،
   وخارج النافذة صفر كامل فلا يتغير جسم أي مشهد قديم.
   اليدان على جهتي الذراعين فتتبعهما الذراعان
   المفصليتان وتمايلهما عبر gestureFor44 نفسها،
   وحتمية من p والمدة فتتطابق المعاينة والتصدير.
   حفظ حرّك لا يُمس. */
function readAt148(sc,p){
 if(reduceMotion||!sc)return 0;
 /* جولة 216: عبارات «اقرأ مع صاحبك» تذهب لإيماءة الصداقة لا للقراءة المفردة */
 if(/(اقرأ مع صاحبك|اقرأ مع صاحبتك|اقرأ مع زميلك|اقرأ مع زميلتك|اقرأ مع صديقك|اقرأ مع صديقتك|اقرأوا مع بعض|اقرأوا مع أصحابكم)/.test(String(sc.capEff||sc.textEff||sc.text||sc.cap||'')))return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var read=/📖|📚/.test(txt)||
  /(يلا نقرا|يلّا نقرا|نقرا|اقرا|اقرأ|اقرئي|اقروا|نقرأ|أقرأ لكم|أقرا لكم)/.test(txt); /* r186: افتح الكتاب صارت إيماءة مخصصة openbook */
 if(!read)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(3.8,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 149: إيماءة «لعب بالكرة» (كف مفتوح ينطّط كرة قدم
   بيضاء بخماسيات سوداء فوقه مع أقواس حركة) — لحظة «يلا
   نلعب كورة» كانت تُروى بإشارة أو إبهام، فلا يقرأ الطفل
   الكرة ولا دعوة اللعب، ولم تكن في قائمة الإيماءات. الآن
   إيماءة جديدة قابلة للاختيار يدويًا، والتلقائي يختارها
   فقط عند دعوة لعب بالكرة صريحة (يلا نلعب كورة/نلعب
   كورة/العب كورة/العبوا كورة/شوط الكورة/ارمي الكورة/
   امسك الكورة/يلا نلعب أو ⚽/🏀 — و«لعب البطل بالكرة في
   الملعب» و«كانت الكرة على الأرض» في السرد لا يُحتسبان)
   في نافذة تبدأ عند 0.45ث وتنتهي قبل آخر نصف ثانية أو
   عند 3.8ث أيهما أبكر: الشدة تصعد في 0.45ث وتهدأ في
   آخر 0.7ث، وكلما اشتدت ابتعد الكف وارتفع وكبر مع
   تنطيط سريع ذهابًا وإيابًا. سؤال عادي أو نص عادي أو
   سرد لعب أو مشهد قصير لا يلعب أبدًا، وأي إيماءة صريحة
   لا تُمس، وتقليل الحركة يلغيها، وكل الإيماءات السابقة
   حتى «قراءة» و«رقص وغنا» و«صلح» تغلبها وهي تغلب
   «تعال» و«أنا» و«اسمعني» و«تمام» و«يلا» و«لا لا»
   و«وجدتها» والتثاؤب والحيرة والغضب والتفكير وإشارة
   السؤال، وخارج النافذة صفر كامل فلا يتغير جسم أي مشهد
   قديم. الكف على جهة ذراع واحدة فتتبعها الذراع
   المفصلية وتنطيطها عبر gestureFor44 نفسها، وحتمية من
   p والمدة فتتطابق المعاينة والتصدير. حفظ حرّك لا يُمس. */
function ballAt149(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var ball=/⚽|🏀/.test(txt)||
  /(يلا نلعب كورة|يلّا نلعب كورة|نلعب كورة|العب كورة|العبوا كورة|شوط الكورة|ارمي الكورة|امسك الكورة|يلا نلعب|يلّا نلعب)/.test(txt);
 if(!ball)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(3.8,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 153: إيماءة «رسم وتلوين» (يد تمسك فرشاة تخربش دوائر
   صغيرة فوق لوحة ألوان بنقط ملوّنة وقوس قزح يظهر فوقها) —
   لحظة «يلا نرسم ونلوّن» كانت تُروى بإشارة أو إبهام، فلا
   يقرأ الطفل الفرشاة ولا دعوة الرسم، ولم تكن في قائمة
   الإيماءات. الآن إيماءة جديدة قابلة للاختيار يدويًا،
   والتلقائي يختارها فقط عند دعوة رسم/تلوين صريحة (يلا
   نرسم/نرسم/ارسم/ارسموا/يلا نلوّن/نلوّن/لوّن/لوّنوا/هات
   الألوان أو 🎨/🖌️ — و«رسم البطل لوحة جميلة» و«كانت
   الألوان على الطاولة» في السرد لا يُحتسبان) في نافذة
   تبدأ عند 0.45ث وتنتهي قبل آخر نصف ثانية أو عند 3.8ث
   أيهما أبكر: الشدة تصعد في 0.45ث وتهدأ في آخر 0.7ث،
   وكلما اشتدت ابتعدت اليد وارتفعت وكبرت مع خربشة دائرية
   سريعة. سؤال عادي أو نص عادي أو سرد رسم أو مشهد قصير لا
   يرسم أبدًا، وأي إيماءة صريحة لا تُمس، وتقليل الحركة
   يلغيها، وكل الإيماءات السابقة حتى «لعب بالكرة» و«قراءة»
   و«رقص وغنا» و«صلح» تغلبها وهي تغلب «تعال» و«أنا»
   و«اسمعني» و«تمام» و«يلا» و«لا لا» و«وجدتها» والتثاؤب
   والحيرة والغضب والتفكير وإشارة السؤال، وخارج النافذة
   صفر كامل فلا يتغير جسم أي مشهد قديم. اليد على جهة ذراع
   واحدة فتتبعها الذراع المفصلية وخربشتها عبر gestureFor44
   نفسها، وحتمية من p والمدة فتتطابق المعاينة والتصدير.
   حفظ حرّك لا يُمس. */
function paintAt153(sc,p){
 if(reduceMotion||!sc)return 0;
 /* جولة 215: عبارات «ارسم مع صاحبك» تذهب لإيماءة الصداقة لا للرسم المفرد */
 if(/(ارسم مع صاحبك|ارسم مع صاحبتك|ارسم مع زميلك|ارسم مع زميلتك|ارسم مع صديقك|ارسم مع صديقتك|ارسموا مع بعض|ارسموا مع أصحابكم)/.test(String(sc.capEff||sc.textEff||sc.text||sc.cap||'')))return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var paint=/🎨|🖌️/.test(txt)||
  /(يلا نرسم|يلّا نرسم|نرسم|ارسم|ارسموا|يلا نلوّن|يلا نلون|نلوّن|نلون|لوّن|لوّنوا|لونوا|هات الألوان|هات الالوان)/.test(txt);
 if(!paint)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(3.8,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 154: إيماءة «غسل اليدين» (يدان تفركان بعضهما برغوة
   صابون وفقاعات وقطرة ماء فوقهما) — لحظة «يلا نغسل ايدينا
   بالصابون» كانت تُروى بإشارة أو إبهام، فلا يقرأ الطفل فعل
   النظافة نفسه، ولم تكن في قائمة الإيماءات. الآن إيماءة
   جديدة قابلة للاختيار يدويًا، والتلقائي يختارها فقط عند
   دعوة غسل صريحة (يلا نغسل/نغسل/اغسل/اغسلوا/اغسلي/هات
   الصابون/بالصابون أو 🧼/🫧 — و«غسل البطل يديه» و«هل
   غسلت يديك؟» في السرد والسؤال لا يُحتسبان) في نافذة تبدأ
   عند 0.45ث وتنتهي قبل آخر نصف ثانية أو عند 3.8ث أيهما
   أبكر: الشدة تصعد في 0.45ث وتهدأ في آخر 0.7ث، وكلما
   اشتدت تقاربت اليدان وارتفعتا وكبرتا مع فرك متعاكس سريع.
   سؤال عادي أو نص عادي أو سرد غسل أو مشهد قصير لا يغسل
   أبدًا، وأي إيماءة صريحة لا تُمس، وتقليل الحركة يلغيها،
   وكل الإيماءات السابقة حتى «رسم وتلوين» و«لعب بالكرة»
   تغلبها وهي تغلب «تعال» و«أنا» و«اسمعني» و«تمام» و«يلا»
   و«لا لا» و«وجدتها» والتثاؤب والحيرة والغضب والتفكير
   وإشارة السؤال، وخارج النافذة صفر كامل فلا يتغير جسم أي
   مشهد قديم. اليدان على جهتي الذراعين فتتبعهما الذراعان
   المفصليتان وفركهما عبر gestureFor44 نفسها، وحتمية من p
   والمدة فتتطابق المعاينة والتصدير. حفظ حرّك لا يُمس. */
function washAt154(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var wash=/🧼|🫧/.test(txt)||
  /(يلا نغسل|يلّا نغسل|نغسل|اغسل|اغسلوا|اغسلي|هات الصابون|بالصابون)/.test(txt);
 if(/(سنان|أسنان|اسنان|🪥)/.test(txt)&&!/(ايدينا|إيدينا|ايدين|إيدين|يدينا|أيدينا)/.test(txt))return 0;
 if(/(وشك|وشنا|وشكم|وجهك|وجهنا|وجهكم)/.test(txt)&&!/(ايدينا|إيدينا|ايدين|إيدين|يدينا|أيدينا|ايديك|إيديك|يديك)/.test(txt))return 0;
 if(/(شعرك|شعرنا|شعركم)/.test(txt)&&!/(ايدينا|إيدينا|ايدين|إيدين|يدينا|أيدينا|ايديك|إيديك|يديك)/.test(txt))return 0;
 if(!wash)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(3.8,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 155: إيماءة «أكل وشرب» (يد تحمل ساندويتشًا مثلثًا
   بخس وطماطم وفتات وتقرّبه من الفم بقضمات) — «جعان»
   و«عطشان» حالتان، أما لحظة الدعوة «يلا ناكل/كلوا/اشربوا/
   بالهنا والشفا» فكانت تُروى بإبهام أو إشارة فلا يقرأ الطفل
   فعل الأكل نفسه، ولم تكن في قائمة الإيماءات. الآن إيماءة
   جديدة قابلة للاختيار يدويًا، والتلقائي يختارها فقط عند
   دعوة أكل/شرب صريحة (يلا ناكل/ناكل مع بعض/كلوا/كلي/يلا
   نشرب/اشربوا/اشربي/هات الساندويتش/بالهنا والشفا أو
   🥪/🧃 — و«أكل البطل ساندويتشه» و«هل أكلت؟» والساندويتش
   على الطاولة في السرد والسؤال لا تُحتسب) في نافذة تبدأ
   عند 0.45ث وتنتهي قبل آخر نصف ثانية أو عند 3.8ث أيهما
   أبكر: الشدة تصعد في 0.45ث وتهدأ في آخر 0.7ث، وكلما
   اشتدت اقتربت اليد من الفم وارتفعت وكبرت مع قضمات
   متتابعة. سؤال عادي أو نص عادي أو سرد أكل أو مشهد قصير
   لا يأكل أبدًا، وأي إيماءة صريحة لا تُمس، وتقليل الحركة
   يلغيها، وكل الإيماءات السابقة حتى «غسل اليدين» و«رسم
   وتلوين» تغلبها وهي تغلب «تعال» و«أنا» و«اسمعني» و«تمام»
   و«يلا» و«لا لا» و«وجدتها» والتثاؤب والحيرة والغضب
   والتفكير وإشارة السؤال، وخارج النافذة صفر كامل فلا يتغير
   جسم أي مشهد قديم. اليد على جهة ذراع واحدة فتتبعها
   الذراع المفصلية وقضماتها عبر gestureFor44 نفسها، وحتمية
   من p والمدة فتتطابق المعاينة والتصدير. حفظ حرّك لا يُمس. */
function eatAt155(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var eat=/🥪|🧃/.test(txt)||
  /(يلا ناكل|يلّا ناكل|ناكل مع بعض|كلوا|كلي يا|يلا نشرب|اشربوا|اشربي|هات الساندويتش|بالهنا والشفا)/.test(txt);
 if(!eat)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(3.8,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 156: إيماءة «استيقاظ وتمدد» (كفان مفتوحان
   يرتفعان ويتباعدان في تمدد صباحي وشمس صغيرة بأشعة
   فوقهما) — بداية قصص الصباح «صباح الخير! يلا نصحى»
   كانت تُروى بتلويح تحية أو إشارة، فلا يقرأ الطفل
   الاستيقاظ والتمدد، ولم تكن في قائمة الإيماءات (النوم
   والنعسان موجودتان والصباح لا). الآن إيماءة جديدة
   قابلة للاختيار يدويًا، والتلقائي يختارها فقط عند
   استيقاظ صريح (صباح الخير/يلا نصحى/اصحى يا/اصحوا/
   قوم من النوم/صحيت من النوم أو 🌅 — وسرد «صحي البطل
   بدري» وسؤال «هل صحيت؟» والشمس في السماء لا تُحتسب)
   في نافذة 0.45ث–3.8ث بشدة تصعد/تهدأ بنعومة، وكلما
   اشتدت ارتفع الكفان وتباعدا وكبرا مع تمدد بطيء
   متموّج. أي إيماءة صريحة لا تُمس، وتقليل الحركة
   يلغيها، وكل الإيماءات السابقة حتى «أكل وشرب»
   و«غسل اليدين» تغلبها، وخارج النافذة صفر كامل فلا
   يتغير جسم أي مشهد قديم. الكفان على جهتي الذراعين
   فتتبع الذراعان المفصليتان عبر gestureFor44 نفسها،
   وحتمية من p والمدة. حفظ حرّك لا يُمس. */
function wakeAt156(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var wake=/🌅/.test(txt)||
  /(صباح الخير|يلا نصحى|يلّا نصحى|اصحى يا|اصحوا|قوم من النوم|صحيت من النوم|وقت الصحيان)/.test(txt);
 if(!wake)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(3.8,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 157: إيماءة «تنظيف الأسنان» (يد تمسك فرشاة
   أسنان تتحرك يمينًا ويسارًا قرب الفم مع رغوة معجون
   وسنّ يلمع) — روتين الصباح «يلا نغسل سنانا» كان
   يُروى بغسل اليدين أو إشارة، فلا يقرأ الطفل الفرشاة
   والمعجون، ولم تكن في قائمة الإيماءات. الآن إيماءة
   جديدة قابلة للاختيار يدويًا، والتلقائي يختارها فقط
   عند تنظيف أسنان صريح (نغسل سنانا/اغسل سنانك/ننضف
   سنانا/فرشاة الأسنان/معجون الأسنان أو 🪥 — وسرد
   «غسل البطل أسنانه» وسؤال «هل غسلت أسنانك؟» ووجع
   الأسنان لا تُحتسب) في نافذة 0.45ث–4.2ث بشدة
   تصعد/تهدأ بنعومة، وكلما اشتدت اقتربت اليد من الفم
   وكبرت مع فرك أفقي سريع. أي إيماءة صريحة لا تُمس،
   وتقليل الحركة يلغيها، وكل الإيماءات السابقة حتى
   «استيقاظ وتمدد» و«أكل وشرب» تغلبها، وخارج النافذة
   صفر كامل فلا يتغير جسم أي مشهد قديم. اليد على جهة
   الذراع فتتبعها الذراع المفصلية عبر gestureFor44
   نفسها، وحتمية من p والمدة. حفظ حرّك لا يُمس. */
function brushAt157(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var brush=/🪥/.test(txt)||
  /(نغسل سنانا|اغسل سنانك|اغسلي سنانك|ننضف سنانا|ننظف سنانا|فرشاة الأسنان|فرشاة الاسنان|معجون الأسنان|معجون الاسنان|نغسل أسنانا|نغسل اسنانا)/.test(txt);
 if(!brush)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 158: إيماءة «لبس الهدوم» (يد تمسك تيشرت على
   شماعة وتشده لتحت كأنها بتلبسه، مع نجمة جاهزية) —
   روتين الصباح «يلا نلبس هدومنا» كان يُروى بإشارة
   عامة، فلا يقرأ الطفل الهدوم، ولم تكن في قائمة
   الإيماءات. الآن إيماءة جديدة قابلة للاختيار يدويًا،
   والتلقائي يختارها فقط عند لبس صريح (نلبس هدومنا/
   البس هدومك/يلا نلبس/لبس المدرسة أو 👕 — وسرد
   «لبس البطل هدومه» وسؤال «هل لبست هدومك؟» وشراء
   الهدوم لا تُحتسب) في نافذة 0.45ث–4.2ث بشدة
   تصعد/تهدأ بنعومة، وكلما اشتدت اقتربت اليد من
   الجسم وكبرت مع شدّ لتحت متكرر. أي إيماءة صريحة
   لا تُمس، وتقليل الحركة يلغيها، وكل الإيماءات
   السابقة حتى «تنظيف الأسنان» و«استيقاظ وتمدد»
   تغلبها، وخارج النافذة صفر كامل فلا يتغير جسم أي
   مشهد قديم. اليد على جهة الذراع فتتبعها الذراع
   المفصلية عبر gestureFor44 نفسها، وحتمية من p
   والمدة. حفظ حرّك لا يُمس. */
function dressAt158(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var dress=/👕/.test(txt)||
  /(نلبس هدومنا|البس هدومك|البسي هدومك|يلا نلبس(?! البيجامة)|يلّا نلبس(?! البيجامة)|نلبس لبس المدرسة|لبس المدرسة|نلبس هدوم المدرسة|البس لبس المدرسة)/.test(txt);
 if(!dress)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 159: إيماءة «شنطة المدرسة» (يد ترفع شنطة ظهر
   ملونة من يدها العلوية وتهزها بخفة كأنها جاهزة
   للخروج) — روتين الصباح اكتمل بالاستيقاظ وتنظيف
   الأسنان ولبس الهدوم لكن لحظة «خد شنطتك ويلا
   عالمدرسة» كانت تُروى بإشارة عامة، فلا يقرأ الطفل
   الشنطة، ولم تكن في قائمة الإيماءات. الآن إيماءة
   جديدة قابلة للاختيار يدويًا، والتلقائي يختارها
   فقط عند أخذ/تجهيز صريح (خد شنطتك/ناخد شنطتنا/
   نجهز شنطتنا/شنطة المدرسة جاهزة أو 🎒 — وسرد
   «حمل البطل شنطته» وسؤال «فين شنطتك؟» وشراء
   الشنطة لا تُحتسب) في نافذة 0.45ث–4.2ث بشدة
   تصعد/تهدأ بنعومة، وكلما اشتدت اقتربت اليد من
   الجسم وكبرت مع تأرجح خفيف للشنطة. أي إيماءة
   صريحة لا تُمس، وتقليل الحركة يلغيها، وكل
   الإيماءات السابقة حتى «لبس الهدوم» و«تنظيف
   الأسنان» تغلبها، وخارج النافذة صفر كامل فلا
   يتغير جسم أي مشهد قديم. اليد على جهة الذراع
   فتتبعها الذراع المفصلية عبر gestureFor44 نفسها،
   وحتمية من p والمدة. حفظ حرّك لا يُمس. */
function bagAt159(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var bag=/🎒/.test(txt)||
  /(خد شنطتك|خدي شنطتك|ناخد شنطتنا|يلا ناخد الشنطة|يلّا ناخد الشنطة|نجهز شنطتنا|جهز شنطتك|شنطة المدرسة جاهزة|شنطتنا جاهزة|نحضر شنطتنا)/.test(txt);
 if(!bag)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 160: إيماءة «ركوب الأتوبيس» (يد ترفع أتوبيس
   مدرسة أصفر بنوافذ وعجلتين وباب وكشاف ونجمة وصول،
   يهتز بخفة كأنه يتحرك) — روتين الصباح اكتمل حتى
   الشنطة لكن لحظة «يلا نركب الأتوبيس» كانت تُروى
   بإشارة عامة، فلا يقرأ الطفل الأتوبيس، ولم تكن في
   قائمة الإيماءات. الآن إيماءة جديدة قابلة للاختيار
   يدويًا، والتلقائي يختارها فقط عند ركوب/وصول صريح
   (يلا نركب الأتوبيس/اركب الأتوبيس/نركب الباص/
   أتوبيس المدرسة وصل أو 🚌 — وسرد «ركب البطل
   الأتوبيس» وسؤال «فين الأتوبيس؟» وشراء أتوبيس
   لعبة لا تُحتسب) في نافذة 0.45ث–4.2ث بشدة
   تصعد/تهدأ بنعومة، وكلما اشتدت اقتربت اليد من
   الجسم وكبرت مع اهتزاز خفيف للأتوبيس. أي إيماءة
   صريحة لا تُمس، وتقليل الحركة يلغيها، وكل
   الإيماءات السابقة حتى «شنطة المدرسة» و«لبس
   الهدوم» تغلبها، وخارج النافذة صفر كامل فلا
   يتغير جسم أي مشهد قديم. اليد على جهة الذراع
   فتتبعها الذراع المفصلية عبر gestureFor44 نفسها،
   وحتمية من p والمدة. حفظ حرّك لا يُمس. */
function busAt160(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var bus=/🚌/.test(txt)||
  /(يلا نركب الأتوبيس|يلّا نركب الأتوبيس|اركب الأتوبيس|اركبي الأتوبيس|نركب الباص|يلا نركب الباص|أتوبيس المدرسة وصل|الأتوبيس وصل|نطلع الأتوبيس)/.test(txt);
 if(!bus)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 161: إيماءة «الوصول للمدرسة» (يد ترفع مبنى
   مدرسة بسقف أحمر وباب ونوافذ وساعة وعلم يرفرف وجرس
   ونجمة وصول) — روتين الصباح اكتمل حتى ركوب الأتوبيس
   لكن لحظة «وصلنا المدرسة/يلا ندخل الفصل» كانت تُروى
   بإشارة عامة، فلا يقرأ الطفل المدرسة، ولم تكن في
   قائمة الإيماءات. الآن إيماءة جديدة قابلة للاختيار
   يدويًا، والتلقائي يختارها فقط عند وصول/دخول صريح
   (وصلنا المدرسة/يلا ندخل الفصل/ادخل الفصل/وصلنا
   الفصل/جرس المدرسة رن أو 🏫 — وسرد «وصل البطل
   المدرسة» وسؤال «فين المدرسة؟» وشراء مدرسة لعبة
   لا تُحتسب) في نافذة 0.45ث–4.2ث بشدة تصعد/تهدأ
   بنعومة، وكلما اشتدت اقتربت اليد من الجسم وكبرت
   مع نبضة جرس خفيفة. أي إيماءة صريحة لا تُمس،
   وتقليل الحركة يلغيها، وكل الإيماءات السابقة حتى
   «ركوب الأتوبيس» و«شنطة المدرسة» تغلبها، وخارج
   النافذة صفر كامل فلا يتغير جسم أي مشهد قديم.
   اليد على جهة الذراع فتتبعها الذراع المفصلية عبر
   gestureFor44 نفسها، وحتمية من p والمدة. حفظ
   حرّك لا يُمس. */
function schoolAt161(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var school=/🏫/.test(txt)||
  /(وصلنا المدرسة|يلا ندخل الفصل|يلّا ندخل الفصل|ادخل الفصل|ادخلي الفصل|وصلنا الفصل|جرس المدرسة رن|يلا على الفصل|دخلنا المدرسة)/.test(txt);
 if(!school)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 162: إيماءة «رفع اليد للإجابة» (يد مرفوعة عاليًا
   بأصابع مستقيمة تهتز بحماس وفقاعة كلام فيها علامة تعجب
   ونجمة) — روتين المدرسة اكتمل حتى الوصول، لكن لحظة
   «أنا أعرف الإجابة/ارفع إيدك» داخل الفصل كانت تُروى
   بإشارة عامة فلا يقرأ الطفل الحماس، ولم تكن في قائمة
   الإيماءات. الآن إيماءة جديدة قابلة للاختيار يدويًا،
   والتلقائي يختارها فقط عند طلب/إعلان صريح (أنا أعرف
   الإجابة/ارفع إيدك/ارفعي إيدك/مين يعرف الإجابة/أنا أنا
   أو 🙋 — وسرد «رفع سليم يده» وسؤال «ليه رفع إيده؟»
   وشراء لعبة رفع اليد لا تُحتسب) في نافذة 0.45ث–4.2ث
   بشدة تصعد/تهدأ بنعومة، وكلما اشتدت ارتفعت اليد أكثر
   وكبرت مع اهتزاز حماس. أي إيماءة صريحة لا تُمس،
   وتقليل الحركة يلغيها، وكل الإيماءات السابقة حتى
   «الوصول للمدرسة» و«ركوب الأتوبيس» تغلبها، وخارج
   النافذة صفر كامل فلا يتغير جسم أي مشهد قديم.
   اليد على جهة الذراع فتتبعها الذراع المفصلية عبر
   gestureFor44 نفسها، وحتمية من p والمدة. حفظ
   حرّك لا يُمس. */
function raiseAt162(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var raise=/🙋/.test(txt)||
  /(أنا أعرف الإجابة|انا اعرف الاجابة|أنا عارف الإجابة|ارفع إيدك|ارفعي إيدك|ارفع ايدك|ارفعي ايدك|مين يعرف الإجابة|من يعرف الإجابة|أنا أنا|انا انا|عندي الإجابة)/.test(txt);
 if(!raise)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 164: إيماءة «الكتابة والواجب» (يد تمسك قلمًا
   وتخربش فوق كراسة مسطرة فيها سطور ونجمة تشجيع) —
   روتين المدرسة وصل لرفع اليد داخل الفصل، لكن لحظة
   «اكتب الواجب/اكتب على السبورة» كانت تُروى بإشارة
   عامة فلا يقرأ الطفل فعل الكتابة، ولم تكن في قائمة
   الإيماءات. الآن إيماءة جديدة قابلة للاختيار يدويًا،
   والتلقائي يختارها فقط عند أمر/إعلان صريح (اكتب
   الواجب/اكتبي الواجب/اكتب على السبورة/اكتب الدرس/
   وقت الواجب أو ✏️/📝 — وسرد «كتب سليم الواجب»
   وسؤال «هل كتبت الواجب؟» وشراء قلم للواجب لا
   تُحتسب) في نافذة 0.45ث–4.2ث بشدة تصعد/تهدأ
   بنعومة، وكلما اشتدت اقتربت اليد وكبرت مع خربشة
   قلم ذهابًا وإيابًا. أي إيماءة صريحة لا تُمس،
   وتقليل الحركة يلغيها، وكل الإيماءات السابقة حتى
   «رفع اليد للإجابة» و«الوصول للمدرسة» تغلبها،
   وخارج النافذة صفر كامل فلا يتغير جسم أي مشهد
   قديم. اليد على جهة الذراع فتتبعها الذراع المفصلية
   عبر gestureFor44 نفسها، وحتمية من p والمدة.
   حفظ حرّك لا يُمس. */
function writeAt164(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var write=/✏️|📝/.test(txt)||
  /(اكتب الواجب|اكتبي الواجب|اكتب على السبورة|اكتبي على السبورة|يلا نكتب الواجب|وقت الواجب)/.test(txt);
 if(!write)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 165: إيماءة «اللعب في الفسحة» (زحليقة ملونة
   بسلم وشمس وعلم، واليد تقبض على درابزين السلم
   وتتأرجح) — روتين المدرسة وصل للكتابة داخل الفصل،
   لكن لحظة «وقت الفسحة/يلا نلعب في الحوش» كانت تُروى
   بإشارة عامة فلا يقرأ الطفل اللعب، ولم تكن في قائمة
   الإيماءات. الآن إيماءة جديدة قابلة للاختيار يدويًا،
   والتلقائي يختارها فقط عند إعلان/دعوة صريحة (وقت
   الفسحة/يلا نلعب في الفسحة/نلعب في الحوش/وقت اللعب
   في الملعب أو 🛝 — وسرد «لعب سليم في الفسحة أمس»
   وسؤال «هل لعبت في الفسحة؟» وشراء لعبة لا تُحتسب)
   في نافذة 0.45ث–4.2ث بشدة تصعد/تهدأ بنعومة، وكلما
   اشتدت اقتربت اليد وكبرت مع تأرجح مرح. أي إيماءة
   صريحة لا تُمس، وتقليل الحركة يلغيها، وكل الإيماءات
   السابقة حتى «الكتابة والواجب» تغلبها، وخارج النافذة
   صفر كامل فلا يتغير جسم أي مشهد قديم. اليد على جهة
   الذراع فتتبعها الذراع المفصلية عبر gestureFor44
   نفسها، وحتمية من p والمدة. حفظ حرّك لا يُمس. */
function recessAt165(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var recess=/🛝/.test(txt)||
  /(وقت الفسحة|يلا نلعب في الفسحة|نلعب في الفسحة|نلعب في الحوش|يلا نلعب في الحوش|وقت اللعب في الملعب|يلا على الزحليقة|ننزل على الزحليقة)/.test(txt);
 if(!recess)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 166: إيماءة «العودة للبيت» (بيت بسقف أحمر
   وباب ونافذة مضيئة وشجرة وطريق، واليد تمسك مفتاحًا
   ذهبيًا يتأرجح) — روتين المدرسة وصل للفسحة، لكن لحظة
   «يلا نرجع البيت/وصلنا البيت» كانت تُروى بإشارة عامة
   فلا يقرأ الطفل ختام اليوم، ولم تكن في قائمة
   الإيماءات. الآن إيماءة جديدة قابلة للاختيار يدويًا،
   والتلقائي يختارها فقط عند إعلان/دعوة صريحة (وقت
   العودة للبيت/يلا نرجع البيت/نرجع البيت/يلا على
   البيت/وصلنا البيت/رجعنا البيت أو 🏠 — وسرد «رجع
   سليم إلى البيت أمس» وسؤال «هل رجعت إلى البيت؟»
   وشراء بيت لعبة لا تُحتسب) في نافذة 0.45ث–4.2ث
   بشدة تصعد/تهدأ بنعومة، وكلما اشتدت اقتربت اليد
   وكبرت مع تأرجح المفتاح. أي إيماءة صريحة لا تُمس،
   وتقليل الحركة يلغيها، وكل الإيماءات السابقة حتى
   «اللعب في الفسحة» تغلبها، وخارج النافذة صفر كامل
   فلا يتغير جسم أي مشهد قديم. اليد على جهة الذراع
   فتتبعها الذراع المفصلية عبر gestureFor44 نفسها،
   وحتمية من p والمدة. حفظ حرّك لا يُمس. */
function homeAt166(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var home=/🏠/.test(txt)||
  /(وقت العودة للبيت|يلا نرجع البيت|نرجع البيت|يلا على البيت|وصلنا البيت|رجعنا البيت|وقت الرجوع للبيت|يلا نروح البيت)/.test(txt);
 if(!home)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 167: إيماءة «العشاء مع العيلة» (سفرة عليها حلة
   يتصاعد منها بخار وأطباق ملونة وكوبايات، واليد تمسك
   ملعقة تتأرجح كأنها تغرف) — تسلسل اليوم وصل للعودة
   للبيت، لكن لحظة «يلا نتعشى/العشاء جاهز» كانت تُروى
   بإشارة عامة أو أكل ساندويتش، فلا يقرأ الطفل سفرة
   العيلة، ولم تكن في قائمة الإيماءات. الآن إيماءة جديدة
   قابلة للاختيار يدويًا، والتلقائي يختارها فقط عند
   إعلان/دعوة صريحة (وقت العشاء/يلا نتعشى/العشاء جاهز/
   يلا على العشاء/سفرة العشاء/نتعشى مع بعض أو 🍲 — وسرد
   «تعشى سليم مع أهله أمس» وسؤال «هل تعشيت؟» وشراء حلة
   جديدة لا تُحتسب) في نافذة 0.45ث–4.2ث بشدة تصعد/تهدأ
   بنعومة، وكلما اشتدت اقتربت اليد وكبرت مع تأرجح
   الملعقة. أي إيماءة صريحة لا تُمس، وتقليل الحركة
   يلغيها، وكل الإيماءات السابقة حتى «العودة للبيت»
   و«أكل وشرب» تغلبها، وخارج النافذة صفر كامل فلا
   يتغير جسم أي مشهد قديم. اليد على جهة الذراع فتتبعها
   الذراع المفصلية عبر gestureFor44 نفسها، وحتمية من p
   والمدة. حفظ حرّك لا يُمس. */
function dinnerAt167(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var dinner=/🍲/.test(txt)||
  /(وقت العشاء|يلا نتعشى|العشاء جاهز|يلا على العشاء|سفرة العشاء|نتعشى مع بعض|يلا على السفرة)/.test(txt);
 if(!dinner)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 168: إيماءة «حكاية قبل النوم» (كتاب مفتوح بصفحتين
   ونجوم وقمر ومصباح دافئ، واليد تقلب الصفحة بتأرجح هادئ)
   — تسلسل اليوم وصل للعشاء مع العيلة، لكن لحظة «وقت
   الحكاية/احكيلي حكاية قبل النوم» كانت تُروى بقراءة عامة
   أو إشارة، فلا يقرأ الطفل طقس ما قبل النوم، ولم تكن في
   قائمة الإيماءات. الآن إيماءة جديدة قابلة للاختيار
   يدويًا، والتلقائي يختارها فقط عند دعوة صريحة (وقت
   الحكاية/حكاية قبل النوم/احكيلي حكاية/وقت القصة/يلا
   نسمع حكاية/حكاية النهارده أو 🌙📖 — وسرد «سمع سليم
   حكاية أمس» وسؤال «هل سمعت الحكاية؟» وشراء كتاب قصص
   لا تُحتسب) في نافذة 0.45ث–4.2ث بشدة تصعد/تهدأ بنعومة،
   وكلما اشتدت اقتربت اليد وكبرت مع تأرجح تقليب الصفحة.
   أي إيماءة صريحة لا تُمس، وتقليل الحركة يلغيها، وكل
   الإيماءات السابقة حتى «العشاء مع العيلة» و«قراءة»
   و«تصبح على خير» تغلبها، وخارج النافذة صفر كامل فلا
   يتغير جسم أي مشهد قديم. اليد على جهة الذراع فتتبعها
   الذراع المفصلية عبر gestureFor44 نفسها، وحتمية من p
   والمدة. حفظ حرّك لا يُمس. */
function storyAt168(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var story=/🌙\s*📖|📖\s*🌙/.test(txt)||
  /(وقت الحكاية|حكاية قبل النوم|احكيلي حكاية|احكي لي حكاية|وقت القصة|يلا نسمع حكاية|حكاية النهارده|حكاية النهاردة)/.test(txt);
 if(!story)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 169: إيماءة «لبس البيجامة» (قميص بيجامة أزرق
   بأزرار ونجوم وبنطلون وشبشب، واليد تقفل الأزرار
   بتأرجح صغير) — طقس قبل النوم اكتمل بالعشاء والحكاية،
   لكن لحظة «يلا نلبس البيجامة» كانت تلتقطها إيماءة لبس
   الهدوم العامة (يلا نلبس) فتظهر هدوم مدرسة لا بيجامة،
   ولم تكن في قائمة الإيماءات. الآن إيماءة جديدة قابلة
   للاختيار يدويًا، والتلقائي يختارها فقط عند دعوة صريحة
   (يلا نلبس البيجامة/البس البيجامة/نلبس البيجامة/وقت
   البيجامة/بيجامة النوم/جهز البيجامة أو 🛌 — وسرد «لبس
   سليم البيجامة أمس» وسؤال «هل لبست البيجامة؟» وشراء
   بيجامة جديدة لا تُحتسب، ولبس الهدوم العامة لا يلتقط
   البيجامة بعد الآن) في نافذة 0.45ث–4.2ث بشدة
   تصعد/تهدأ بنعومة، وكلما اشتدت اقتربت اليد وكبرت مع
   تأرجح تقفيل الأزرار. أي إيماءة صريحة لا تُمس، وتقليل
   الحركة يلغيها، وكل الإيماءات السابقة حتى «حكاية قبل
   النوم» و«تصبح على خير» تغلبها، وخارج النافذة صفر كامل
   فلا يتغير جسم أي مشهد قديم. اليد على جهة الذراع
   فتتبعها الذراع المفصلية عبر gestureFor44 نفسها،
   وحتمية من p والمدة. حفظ حرّك لا يُمس. */
function pajamaAt169(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var pajama=/🛌/.test(txt)||
  /(يلا نلبس البيجامة|يلّا نلبس البيجامة|البس البيجامة|البسي البيجامة|نلبس البيجامة|وقت البيجامة|بيجامة النوم|جهز البيجامة)/.test(txt);
 if(!pajama)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 170: إيماءة «طفي النور» (مصباح طاولة مضيء
   بهالة نور وقمر ونجوم، والإصبع يقلب مفتاح القاعدة
   بتأرجح صغير) — طقس قبل النوم اكتمل بالعشاء والحكاية
   والبيجامة، لكن لحظة «طفي النور» الختامية لم تكن في
   قائمة الإيماءات وكانت تسقط على إشارة كلام عامة. الآن
   إيماءة جديدة قابلة للاختيار يدويًا، والتلقائي يختارها
   فقط عند طلب صريح (طفي النور/اطفي النور/إطفاء
   النور/طفي اللمبة/اقفل النور/طفي الضوء/نطفي النور —
   وسرد «طفى سليم النور أمس» وسؤال «هل طفيت النور؟»
   وانقطاع النور وشراء لمبة جديدة لا تُحتسب) في نافذة
   0.45ث–4.2ث بشدة تصعد/تهدأ بنعومة، وكلما اشتدت
   اقتربت اليد وكبرت مع تأرجح قلب المفتاح. أي إيماءة
   صريحة لا تُمس، وتقليل الحركة يلغيها، وكل الإيماءات
   السابقة حتى «لبس البيجامة» و«حكاية قبل النوم» و«تصبح
   على خير» تغلبها، وخارج النافذة صفر كامل فلا يتغير
   جسم أي مشهد قديم. اليد على جهة الذراع فتتبعها الذراع
   المفصلية عبر gestureFor44 نفسها، وحتمية من p والمدة.
   حفظ حرّك لا يُمس. */
function lightsAt170(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var lights=/(طفي النور|اطفي النور|أطفي النور|إطفاء النور|اطفاء النور|طفي اللمبة|اطفي اللمبة|اقفل النور|طفي الضوء|اطفي الضوء|نطفي النور)/.test(txt);
 if(!lights)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 171: إيماءة «غمّض عينك» (وسادة زرقاء وبطانية
   بنجوم وقمر وحروف Zzz صاعدة، واليد تدسّ طرف البطانية
   بتأرجح تنفّس بطيء) — طقس قبل النوم اكتمل بالعشاء
   والحكاية والبيجامة وطفي النور، لكن لحظة إغماض العين
   نفسها لم تكن في قائمة الإيماءات وكانت تسقط على إشارة
   كلام عامة. الآن إيماءة جديدة قابلة للاختيار يدويًا،
   والتلقائي يختارها فقط عند طلب صريح (غمض عينك/غمّض
   عينيك/اقفل عينك/غمض عيونك/نام وغمض — وسرد «غمّض
   سليم عينه أمس» وسؤال «هل غمضت عينك؟» ودخول تراب في
   العين وشراء مخدة جديدة لا تُحتسب) في نافذة
   0.45ث–4.2ث بشدة تصعد/تهدأ بنعومة، وكلما اشتدت
   اقتربت اليد وكبرت مع تأرجح دسّ البطانية. أي إيماءة
   صريحة لا تُمس، وتقليل الحركة يلغيها، وكل الإيماءات
   السابقة حتى «طفي النور» و«لبس البيجامة» و«تصبح على
   خير» تغلبها، وخارج النافذة صفر كامل فلا يتغير جسم
   أي مشهد قديم. اليد على جهة الذراع فتتبعها الذراع
   المفصلية عبر gestureFor44 نفسها، وحتمية من p والمدة.
   حفظ حرّك لا يُمس. */
function eyesAt171(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var eyes=/(غمض عينك|غمّض عينك|غمض عينيك|غمّض عينيك|اقفل عينك|اقفل عينيك|غمض عيونك|غمّض عيونك|نام وغمض)/.test(txt);
 if(!eyes)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 172: إيماءة «افتح عينك» (نافذة بستائر تنفتح وشمس
   تطلع وعينان مفتوحتان، واليد تشدّ حلقة الستارة بتأرجح
   فتح) — طقس النوم اكتمل حتى «غمّض عينك» لكن لحظة فتح
   العين صباحًا لم تكن في القائمة («استيقاظ وتمدد» للتمدد
   لا لفتح العين) وكانت تسقط على إشارة كلام عامة. الآن
   إيماءة جديدة قابلة للاختيار يدويًا، والتلقائي يختارها
   فقط عند طلب صريح (افتح عينك/افتح عينيك/افتح عيونك/
   فتح عينك وشوف — وسرد «فتح سليم عينه أمس» وسؤال «هل
   فتحت عينك؟» ووجع العين وشراء ستارة جديدة لا تُحتسب)
   في نافذة 0.45ث–4.2ث بشدة تصعد/تهدأ بنعومة، وكلما
   اشتدت اقتربت اليد وكبرت مع تأرجح شدّ الستارة. أي
   إيماءة صريحة لا تُمس، وتقليل الحركة يلغيها، وكل
   الإيماءات السابقة حتى «غمّض عينك» و«استيقاظ وتمدد»
   و«تصبح على خير» تغلبها، وخارج النافذة صفر كامل فلا
   يتغير جسم أي مشهد قديم. اليد على جهة الذراع فتتبعها
   الذراع المفصلية عبر gestureFor44 نفسها، وحتمية من p
   والمدة. حفظ حرّك لا يُمس. */
function openeyesAt172(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var oe=/(افتح عينك|افتح عينيك|افتح عيونك|فتح عينك وشوف|فتح عينيك وشوف)/.test(txt);
 if(!oe)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 173: إيماءة «اغسل وشك» (صنبور يقطر وحوض ووجه
   مبتسم بعينين مغمضتين ورغوة ورذاذ ومنشفة، واليد ترشّ
   الماء بحركة دائرية) — «اغسل وشك» كانت تسقط على غسل
   اليدين لأن washAt154 يطابق «اغسل» العامة، فيقرأ الطفل
   فعلًا غير المقصود. الآن إيماءة جديدة قابلة للاختيار
   يدويًا، وغسل اليدين يستثني الوجه وحده من جذره (يبقى
   عند ذكر اليدين معًا)، والتلقائي يختارها فقط عند طلب
   صريح (اغسل وشك/اغسلي وشك/نغسل وشنا/اغسل وجهك — وسرد
   «غسل سليم وشه أمس» وسؤال «هل غسلت وشك؟» وشراء منشفة
   و«اغسل ايديك» و«اغسل سنانك» لا تُحتسب) في نافذة
   0.45ث–4.2ث بشدة تصعد/تهدأ بنعومة. أي إيماءة صريحة
   لا تُمس، وتقليل الحركة يلغيها، وكل الإيماءات السابقة
   حتى «افتح عينك» و«استيقاظ وتمدد» وغسل اليدين عند ذكر
   اليدين تغلبها، وخارج النافذة صفر كامل فلا يتغير جسم
   أي مشهد قديم. اليد على جهة الذراع فتتبعها الذراع
   المفصلية عبر gestureFor44 نفسها، وحتمية من p والمدة.
   حفظ حرّك لا يُمس. */
function facewashAt173(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var fw=/(اغسل وشك|اغسلي وشك|اغسلوا وشكم|نغسل وشنا|اغسل وجهك|اغسلي وجهك|نغسل وجهنا)/.test(txt);
 if(!fw)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 174: إيماءة «سرّح شعرك» (مرآة بيضاوية ووجه مبتسم
   بشعر مرتب ومشط بأسنان يمرّ في الشعر ولمعة وبخاخ) —
   روتين الصباح بعد «اغسل وشك» كان بلا فعل يقرأه الطفل،
   و«اغسل شعرك» كانت تسقط على غسل اليدين لأن washAt154
   يطابق «اغسل» العامة. الآن إيماءة جديدة قابلة للاختيار
   يدويًا، وغسل اليدين يستثني الشعر وحده من جذره (يبقى
   عند ذكر اليدين معًا)، والتلقائي يختارها فقط عند طلب
   صريح (سرح شعرك/سرّحي شعرك/نسرح شعرنا/مشط شعرك — وسرد
   «سرح سليم شعره أمس» وسؤال «هل سرحت شعرك؟» وشراء مشط
   و«اغسل شعرك» و«اغسل وشك» لا تُحتسب) في نافذة
   0.45ث–4.2ث بشدة تصعد/تهدأ بنعومة. أي إيماءة صريحة
   لا تُمس، وتقليل الحركة يلغيها، وكل الإيماءات السابقة
   حتى «اغسل وشك» و«استيقاظ وتمدد» تغلبها، وخارج النافذة
   صفر كامل فلا يتغير جسم أي مشهد قديم. اليد على جهة
   الذراع فتتبعها الذراع المفصلية عبر gestureFor44 نفسها،
   وحتمية من p والمدة. حفظ حرّك لا يُمس. */
function hairAt174(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var hr=/(سرح شعرك|سرّح شعرك|سرحي شعرك|سرّحي شعرك|سرحوا شعركم|نسرح شعرنا|مشط شعرك|مشّط شعرك|مشطي شعرك)/.test(txt);
 if(!hr)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 175: إيماءة «البس حذاءك» (زوج حذاء رياضي ملوّن
   برباط متقاطع ونعل أبيض وشراب مخطط فوقه ولمعة جاهزية) —
   روتين الصباح اكتمل بالاستيقاظ وغسل الوجه وتسريح الشعر
   ولبس الهدوم والشنطة، لكن لحظة «البس شرابك وحذاءك»
   قبل باب البيت كانت تُروى بإشارة عامة فلا يقرأ الطفل
   الفعل. الآن إيماءة جديدة قابلة للاختيار يدويًا،
   والتلقائي يختارها فقط عند طلب صريح (البس شرابك/البس
   حذاءك/البسي جزمتك/نلبس حذاءنا/اربط رباطك — وسرد «لبس
   سليم حذاءه أمس» وسؤال «هل لبست حذاءك؟» وشراء حذاء جديد
   لا تُحتسب) في نافذة 0.45ث–4.2ث بشدة تصعد/تهدأ بنعومة.
   أي إيماءة صريحة لا تُمس، وتقليل الحركة يلغيها، وكل
   الإيماءات السابقة حتى «سرّح شعرك» و«لبس الهدوم» تغلبها،
   وخارج النافذة صفر كامل فلا يتغير جسم أي مشهد قديم.
   اليد على جهة الذراع فتتبعها الذراع المفصلية عبر
   gestureFor44 نفسها، وحتمية من p والمدة. حفظ حرّك لا يُمس. */
function shoesAt175(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var sh=/(البس شرابك|البسي شرابك|البس حذاءك|البسي حذاءك|البس جزمتك|البسي جزمتك|نلبس شرابنا|نلبس حذاءنا|اربط رباطك|اربطي رباطك)/.test(txt);
 if(!sh)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 176: إيماءة «افتح الباب» (باب موارب يخرج منه نور
   دافئ ومقبض ذهبي يدور وخطوات خروج) — روتين الصباح اكتمل
   بالاستيقاظ والغسل والتسريح والهدوم والحذاء والشنطة، لكن
   لحظة «افتح الباب واخرج» قبل المدرسة كانت تُروى بإشارة
   عامة فلا يقرأ الطفل الفعل. الآن إيماءة جديدة قابلة
   للاختيار يدويًا، والتلقائي يختارها فقط عند طلب صريح
   (افتح الباب/افتحي الباب/نفتح الباب/اخرج من الباب/يلا
   نخرج — وسرد «فتح سليم الباب أمس» وسؤال «هل فتحت الباب؟»
   وشراء باب جديد لا تُحتسب) في نافذة 0.45ث–4.2ث بشدة
   تصعد/تهدأ بنعومة. أي إيماءة صريحة لا تُمس، وتقليل
   الحركة يلغيها، وكل الإيماءات السابقة حتى «البس حذاءك»
   و«سرّح شعرك» تغلبها، وخارج النافذة صفر كامل فلا يتغير
   جسم أي مشهد قديم. اليد على جهة الذراع فتتبعها الذراع
   المفصلية عبر gestureFor44 نفسها، وحتمية من p والمدة.
   حفظ حرّك لا يُمس. */
function doorAt176(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var dr=/(افتح الباب|افتحي الباب|نفتح الباب|اخرج من الباب|اخرجي من الباب|يلا نخرج(?! من الفصل)|افتح باب البيت|افتحي باب البيت)/.test(txt);
 if(!dr)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 177: إيماءة «امشِ للمدرسة» (طريق متعرج وخطوات
   متناوبة ومدرسة بعيدة بسقف أحمر وعلم وشمس وشجرة) —
   روتين الصباح اكتمل حتى فتح الباب، لكن لحظة المشي
   للمدرسة على القدمين كانت تُروى بإشارة عامة أو
   «يلا بينا» فلا يقرأ الطفل الطريق والخطوات. الآن
   إيماءة جديدة قابلة للاختيار يدويًا، والتلقائي
   يختارها فقط عند طلب صريح (امش للمدرسة/امشي
   للمدرسة/يلا نمشي للمدرسة/نمشي للمدرسة/نروح
   المدرسة ماشيين — وسرد «مشى سليم للمدرسة أمس»
   وسؤال «هل مشيت للمدرسة؟» وشراء حذاء مشي جديد
   لا تُحتسب) في نافذة 0.45ث–4.2ث بشدة تصعد/تهدأ
   بنعومة. أي إيماءة صريحة لا تُمس، وتقليل الحركة
   يلغيها، وكل الإيماءات السابقة حتى «افتح الباب»
   و«البس حذاءك» تغلبها، وخارج النافذة صفر كامل
   فلا يتغير جسم أي مشهد قديم. اليد تتأرجح كبندول
   المشي على جهة الذراع فتتبعها الذراع المفصلية
   عبر gestureFor44 نفسها، وحتمية من p والمدة.
   حفظ حرّك لا يُمس. */
function walkAt177(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var wk=/(امش للمدرسة|امشي للمدرسة|يلا نمشي للمدرسة|يلّا نمشي للمدرسة|نمشي للمدرسة|نروح المدرسة ماشيين|يلا نروح المدرسة ماشيين)/.test(txt);
 if(!wk)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 178: إيماءة «عدّي الشارع بأمان» (معبر مشاة
   مخطط وإشارة مرور خضراء وسيارة واقفة ورصيف وسهما
   نظر يمينًا وشمالًا) — روتين الصباح وصل بالمشي
   للمدرسة، لكن لحظة عبور الشارع الأخطر على الطفل
   كانت تُروى بإشارة عامة فلا يقرأ المعبر والإشارة.
   الآن إيماءة جديدة قابلة للاختيار يدويًا، والتلقائي
   يختارها فقط عند طلب صريح (عدي الشارع/عدّي الشارع
   بأمان/اعبر الشارع/بص يمين وشمال وعدي/عدي من
   المعبر — وسرد «عدّى سليم الشارع أمس» وسؤال «هل
   عدّيت الشارع؟» وشراء لعبة شارع لا تُحتسب) في
   نافذة 0.45ث–4.2ث بشدة تصعد/تهدأ بنعومة. أي إيماءة
   صريحة لا تُمس، وتقليل الحركة يلغيها، وكل الإيماءات
   السابقة حتى «امشِ للمدرسة» و«افتح الباب» تغلبها،
   وخارج النافذة صفر كامل فلا يتغير جسم أي مشهد قديم.
   اليد تمسح يمينًا وشمالًا كفحص الطريق قبل العبور
   فتتبعها الذراع المفصلية عبر gestureFor44 نفسها،
   وحتمية من p والمدة. حفظ حرّك لا يُمس. */
function crossAt178(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var cr=/(عدي الشارع|عدّي الشارع|اعبر الشارع|بص يمين وشمال وعدي|بص يمين وشمال وعدّي|عدي من المعبر|عدّي من المعبر)/.test(txt);
 if(!cr)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 179: إيماءة «قف في الطابور» (طابور أطفال
   بمنظور متناقص وسارية علم وشمس الصباح وخط أرض)
   — روتين الصباح وصل بالمشي وعبور الشارع، لكن
   لحظة طابور الصباح داخل المدرسة كانت تُروى
   بإشارة عامة فلا يقرأ الطفل الوقوف وراء زملائه.
   الآن إيماءة جديدة قابلة للاختيار يدويًا، والتلقائي
   يختارها فقط عند طلب صريح (قف في الطابور/اقف في
   الطابور/يلا نقف في الطابور/طابور الصباح/قف ورا
   زميلك — وسرد «وقف سليم في الطابور أمس» وسؤال
   «هل وقفت في الطابور؟» وشراء لعبة طابور لا تُحتسب)
   في نافذة 0.45ث–4.2ث بشدة تصعد/تهدأ بنعومة. أي
   إيماءة صريحة لا تُمس، وتقليل الحركة يلغيها، وكل
   الإيماءات السابقة حتى «عدّي الشارع» تغلبها، وخارج
   النافذة صفر كامل فلا يتغير جسم أي مشهد قديم.
   اليد تتمايل بخفة كنقل الوزن أثناء الوقوف فتتبعها
   الذراع المفصلية عبر gestureFor44 نفسها، وحتمية
   من p والمدة. حفظ حرّك لا يُمس. */
function queueAt179(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var qu=/(قف في الطابور|اقف في الطابور|يلا نقف في الطابور|يلّا نقف في الطابور|طابور الصباح|قف ورا زميلك|اقف ورا زميلك)/.test(txt);
 if(!qu)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 180: إيماءة «علّق شنطتك» (شماعات فصل وشنطة
   معلقة تتأرجح وبطاقة اسم وجاكيت على شماعة مجاورة)
   — روتين الصباح وصل بطابور الفناء، لكن أول لحظة
   داخل الفصل (تعليق الشنطة على الشماعة) كانت تُروى
   بإشارة عامة فلا يقرأ الطفل أين تذهب شنطته.
   الآن إيماءة جديدة قابلة للاختيار يدويًا، والتلقائي
   يختارها فقط عند طلب صريح (علق شنطتك/علّق شنطتك/
   علقي شنطتك/يلا نعلق الشنطة/علق الشنطة على الشماعة/
   حط شنطتك على الشماعة — وسرد «علق سليم شنطته أمس»
   وسؤال «هل علقت شنطتك؟» وشراء شماعة لا تُحتسب)
   في نافذة 0.45ث–4.2ث بشدة تصعد/تهدأ بنعومة. أي
   إيماءة صريحة لا تُمس، وتقليل الحركة يلغيها، وكل
   الإيماءات السابقة حتى «قف في الطابور» تغلبها،
   وخارج النافذة صفر كامل فلا يتغير جسم أي مشهد
   قديم. اليد تتأرجح كبندول الشنطة المعلقة فتتبعها
   الذراع المفصلية عبر gestureFor44 نفسها، وحتمية
   من p والمدة. حفظ حرّك لا يُمس. */
function hangbagAt180(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var hb=/(علق شنطتك|علّق شنطتك|علقي شنطتك|علّقي شنطتك|يلا نعلق الشنطة|يلّا نعلق الشنطة|علق الشنطة على الشماعة|علّق الشنطة على الشماعة|حط شنطتك على الشماعة)/.test(txt);
 if(!hb)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 181: إيماءة «اقعد على الكرسي» (كرسي فصل وديسك
   بكتاب وقلم وشنطة على الأرض ويد تنزل تستقر على
   المقعد) — روتين الصباح وصل تعليق الشنطة، لكن لحظة
   الجلوس في المكان كانت تُروى بإشارة عامة فلا يقرأ
   الطفل أين يجلس. الآن إيماءة جديدة قابلة للاختيار
   يدويًا، والتلقائي يختارها فقط عند طلب صريح (اقعد
   على الكرسي/اقعدي على الكرسي/اقعد مكانك/اقعد في
   مكانك/يلا نقعد/اجلس على الكرسي — وسرد «قعد سليم
   على الكرسي أمس» وسؤال «هل قعدت؟» وشراء كرسي لا
   تُحتسب) في نافذة 0.45ث–4.2ث بشدة تصعد/تهدأ بنعومة.
   أي إيماءة صريحة لا تُمس، وتقليل الحركة يلغيها،
   وكل الإيماءات السابقة حتى «علّق شنطتك» تغلبها،
   وخارج النافذة صفر كامل فلا يتغير جسم أي مشهد
   قديم. اليد تنزل وتستقر بنبضة جلوس خفيفة فتتبعها
   الذراع المفصلية عبر gestureFor44 نفسها، وحتمية
   من p والمدة. حفظ حرّك لا يُمس. */
function sitAt181(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var st=/(اقعد على الكرسي|اقعدي على الكرسي|اقعد مكانك|اقعدي مكانك|اقعد في مكانك|اقعدي في مكانك|يلا نقعد|يلّا نقعد|اجلس على الكرسي|اجلسي على الكرسي)/.test(txt);
 if(!st)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 182: إيماءة «طلّع كراستك» (كراسة مسطرة مفتوحة
   على الديسك ومقلمة بأقلام ومسطرة وممحاة وقلم رصاص،
   واليد تقلب صفحة) — روتين الفصل وصل الجلوس على
   الكرسي، لكن لحظة إخراج الكراسة كانت تُروى بإشارة
   عامة فلا يقرأ الطفل ماذا يخرج من الشنطة. الآن
   إيماءة جديدة قابلة للاختيار يدويًا، والتلقائي
   يختارها فقط عند طلب صريح (طلع كراستك/طلعي كراستك/
   افتح كراستك/افتحي كراستك/طلعوا الكراسات/افتحوا
   الكراسات/هات كراستك — وسرد «طلع سليم كراسته أمس»
   وسؤال «هل طلعت كراستك؟» وشراء كراسة لا تُحتسب)
   في نافذة 0.45ث–4.2ث بشدة تصعد/تهدأ بنعومة. أي
   إيماءة صريحة لا تُمس، وتقليل الحركة يلغيها، وكل
   الإيماءات السابقة حتى «اقعد على الكرسي» تغلبها،
   وخارج النافذة صفر كامل فلا يتغير جسم أي مشهد
   قديم. اليد تتقدم وتقلب الصفحة بنبضة تقليب خفيفة
   فتتبعها الذراع المفصلية عبر gestureFor44 نفسها،
   وحتمية من p والمدة. حفظ حرّك لا يُمس. */
function notebookAt182(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var st=/(طلع كراستك|طلعي كراستك|طلّع كراستك|طلّعي كراستك|افتح كراستك|افتحي كراستك|طلعوا الكراسات|افتحوا الكراسات|هات كراستك|هاتي كراستك)/.test(txt);
 if(!st)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 183: إيماءة «اكتب الدرس» (قلم رصاص يكتب سطورًا
   متموجة على كراسة مفتوحة بغلاف فيروزي وشريط عنوان
   وعلامة صح وممحاة ومسطرة، واليد تتحرك بحركة كتابة
   حتمية يمينًا ويسارًا مع نبضة سطر) — روتين الفصل وصل
   إخراج الكراسة، لكن لحظة كتابة الدرس نفسها كانت
   تُروى بإيماءة الواجب العامة. الآن إيماءة جديدة
   قابلة للاختيار يدويًا، والتلقائي يختارها فقط عند
   طلب صريح (اكتب الدرس/اكتبي الدرس/اكتبوا الدرس/
   اكتب في كراستك/اكتبي في كراستك/اكتبوا في كراساتكم/
   اكتب درسك — وسرد «كتب سليم الدرس أمس» وسؤال «هل
   كتبت الدرس؟» وشراء قلم لا تُحتسب) في نافذة
   0.45ث–4.2ث بشدة تصعد/تهدأ بنعومة. أي إيماءة صريحة
   لا تُمس، وتقليل الحركة يلغيها، وكل الإيماءات
   السابقة حتى «طلّع كراستك» تغلبها، وخارج النافذة
   صفر كامل فلا يتغير جسم أي مشهد قديم. اليد على جهة
   الذراع فتتبعها الذراع المفصلية عبر gestureFor44
   نفسها، وحتمية من p والمدة. حفظ حرّك لا يُمس. */
function lessonAt183(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var st=/(اكتب الدرس|اكتبي الدرس|اكتبوا الدرس|اكتب في كراستك|اكتبي في كراستك|اكتبوا في كراساتكم|اكتب درسك|اكتبي درسك|اكتبوا درسكم)/.test(txt);
 if(!st)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 184: إيماءة «راجع درسك» (كتاب مفتوح بصفحتين
   وخطوط مظللة صفراء وشريط علامة أحمر وقائمة مراجعة
   بعلامات صح ونظارة قراءة على الديسك، واليد تتتبع
   السطور بحركة مسح بطيئة حتمية) — روتين الفصل وصل
   كتابة الدرس، لكن لحظة المراجعة قبل الاختبار كانت
   تُروى بإيماءة قراءة عامة. الآن إيماءة جديدة قابلة
   للاختيار يدويًا، والتلقائي يختارها فقط عند طلب
   صريح (راجع درسك/راجعي درسك/راجعوا درسكم/راجع
   الدرس/راجعي الدرس/راجعوا الدرس/وقت المراجعة —
   وسرد «راجع سليم درسه أمس» وسؤال «هل راجعت
   الدرس؟» وشراء كتاب لا تُحتسب) في نافذة
   0.45ث–4.2ث بشدة تصعد/تهدأ بنعومة. أي إيماءة
   صريحة لا تُمس، وتقليل الحركة يلغيها، وكل
   الإيماءات السابقة حتى «اكتب الدرس» تغلبها، وخارج
   النافذة صفر كامل فلا يتغير جسم أي مشهد قديم.
   اليد على جهة الذراع فتتبعها الذراع المفصلية عبر
   gestureFor44 نفسها، وحتمية من p والمدة. حفظ
   حرّك لا يُمس. */
function reviewAt184(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var st=/(راجع درسك|راجعي درسك|راجعوا درسكم|راجع الدرس|راجعي الدرس|راجعوا الدرس|وقت المراجعة|يلا نراجع)/.test(txt);
 if(!st)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 185: إيماءة «حل التمرين» (ورقة تمرين رياضيات
   بمعادلات مكتوبة وعلامة استفهام وآلة حاسبة صغيرة
   ومسطرة مثلث ونجمة إنجاز على الديسك، واليد تكتب
   الحل بحركة حتمية) — روتين الفصل وصل مراجعة الدرس،
   لكن لحظة حل التمرين والمسألة كانت تُروى بإيماءة
   كتابة عامة. الآن إيماءة جديدة قابلة للاختيار
   يدويًا، والتلقائي يختارها فقط عند طلب صريح (حل
   التمرين/حلي التمرين/حلوا التمرين/حل المسألة/حلي
   المسألة/حلوا المسألة/وقت التمرين — وسرد «حل سليم
   التمرين أمس» وسؤال «هل حليت التمرين؟» وشراء آلة
   حاسبة لا تُحتسب) في نافذة 0.45ث–4.2ث بشدة
   تصعد/تهدأ بنعومة. أي إيماءة صريحة لا تُمس، وتقليل
   الحركة يلغيها، وكل الإيماءات السابقة حتى «راجع
   درسك» تغلبها، وخارج النافذة صفر كامل فلا يتغير
   جسم أي مشهد قديم. اليد على جهة الذراع فتتبعها
   الذراع المفصلية عبر gestureFor44 نفسها، وحتمية
   من p والمدة. حفظ حرّك لا يُمس. */
function solveAt185(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var st=/(حل التمرين|حلي التمرين|حلوا التمرين|حل المسألة|حلي المسألة|حلوا المسألة|وقت التمرين|يلا نحل)/.test(txt);
 if(!st)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 186: إيماءة «افتح الكتاب» (كتاب مفتوح بصفحتين
   وغلاف وكعب وشريط علامة أحمر وسطور قراءة مظللة
   وصفحة تنقلب بحركة حتمية ومصباح قراءة بهالة دافئة
   ونظارة على الديسك، واليد تقلب الصفحة) — روتين
   الفصل وصل حل التمرين، لكن لحظة فتح الكتاب وبدء
   القراءة كانت تُروى بإيماءة قراءة عامة. الآن إيماءة
   جديدة قابلة للاختيار يدويًا، والتلقائي يختارها فقط
   عند طلب صريح (افتح الكتاب/افتحي الكتاب/افتحوا
   الكتاب/افتح كتابك/افتحي كتابك/افتحوا كتابكم/يلا
   نفتح الكتاب — وسرد «فتح سليم الكتاب أمس» وسؤال
   «هل فتحت الكتاب؟» وشراء كتاب جديد لا تُحتسب) في
   نافذة 0.45ث–4.2ث بشدة تصعد/تهدأ بنعومة. أي إيماءة
   صريحة لا تُمس، وتقليل الحركة يلغيها، وكل الإيماءات
   السابقة حتى «حل التمرين» تغلبها، وخارج النافذة صفر
   كامل فلا يتغير جسم أي مشهد قديم. اليد على جهة
   الذراع فتتبعها الذراع المفصلية عبر gestureFor44
   نفسها، وحتمية من p والمدة. حفظ حرّك لا يُمس. */
function openbookAt186(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var st=/(افتح الكتاب|افتحي الكتاب|افتحوا الكتاب|افتح كتابك|افتحي كتابك|افتحوا كتابكم|يلا نفتح الكتاب)/.test(txt);
 if(!st)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 187: إيماءة «اقفل الكتاب» (كتاب مغلق بغلاف
   أخضر وإطار ذهبي وعنوان وحافة صفحات كريمية وشريط
   علامة أحمر يخرج من أسفله ويد تضغط الغلاف بحركة
   حتمية ونظارة ومصباح مطفأ على الديسك وختم «تمت»)
   — روتين الفصل فتح الكتاب وقرأ وحل وراجع، لكن لحظة
   إغلاق الكتاب وانتهاء القراءة كانت بلا إيماءة. الآن
   إيماءة جديدة قابلة للاختيار يدويًا، والتلقائي
   يختارها فقط عند طلب صريح (اقفل الكتاب/اقفلي الكتاب/
   اقفلوا الكتاب/اقفل كتابك/اقفلي كتابك/اقفلوا كتابكم/
   أغلق الكتاب/يلا نقفل الكتاب — وسرد «قفل سليم الكتاب
   أمس» وسؤال «هل قفلت الكتاب؟» وشراء كتاب لا تُحتسب)
   في نافذة 0.45ث–4.2ث بشدة تصعد/تهدأ بنعومة. أي
   إيماءة صريحة لا تُمس، وتقليل الحركة يلغيها، وكل
   الإيماءات السابقة حتى «افتح الكتاب» تغلبها، وخارج
   النافذة صفر كامل فلا يتغير جسم أي مشهد قديم. اليد
   على جهة الذراع فتتبعها الذراع المفصلية عبر
   gestureFor44 نفسها، وحتمية من p والمدة. حفظ حرّك
   لا يُمس. */
function closebookAt187(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var st=/(اقفل الكتاب|اقفلي الكتاب|اقفلوا الكتاب|اقفل كتابك|اقفلي كتابك|اقفلوا كتابكم|أغلق الكتاب|اغلق الكتاب|يلا نقفل الكتاب)/.test(txt);
 if(!st)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 188: إيماءة «حط الكتاب في الشنطة» (شنطة ظهر
   مفتوحة بسحّاب وكتاب أخضر ينزلق داخلها مائلًا ويد
   تدفعه بحركة حتمية ومقلمة وزجاجة مياه في الجيب
   الجانبي وبطاقة اسم وجيب أمامي) — روتين الفصل اكتمل
   فتحًا وقراءة وحلًّا ومراجعة وإغلاقًا، لكن لحظة
   تجهيز الشنطة قبل الانصراف كانت بلا إيماءة. الآن
   إيماءة جديدة قابلة للاختيار يدويًا، والتلقائي
   يختارها فقط عند طلب صريح (حط الكتاب في الشنطة/
   حطي الكتاب في الشنطة/حطوا الكتاب في الشنطة/حط كتابك
   في الشنطة/حطي كتابك في الشنطة/حطوا كتابكم في
   الشنطة/ضع الكتاب في الحقيبة/يلا نحط الكتاب في
   الشنطة — وسرد «حط سليم الكتاب في الشنطة أمس» وسؤال
   «هل حطيت الكتاب في الشنطة؟» وشراء شنطة لا تُحتسب)
   في نافذة 0.45ث–4.2ث بشدة تصعد/تهدأ بنعومة. أي
   إيماءة صريحة لا تُمس، وتقليل الحركة يلغيها، وكل
   الإيماءات السابقة حتى «اقفل الكتاب» تغلبها، وخارج
   النافذة صفر كامل فلا يتغير جسم أي مشهد قديم. اليد
   على جهة الذراع فتتبعها الذراع المفصلية عبر
   gestureFor44 نفسها، وحتمية من p والمدة. حفظ حرّك
   لا يُمس. */
function packbookAt188(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var st=/(حط الكتاب في الشنطة|حطي الكتاب في الشنطة|حطوا الكتاب في الشنطة|حط كتابك في الشنطة|حطي كتابك في الشنطة|حطوا كتابكم في الشنطة|ضع الكتاب في الحقيبة|يلا نحط الكتاب في الشنطة)/.test(txt);
 if(!st)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 189: إيماءة «البس الشنطة» (شنطة ظهر مغلقة
   بسحّاب وحزاما كتف عريضان وبكلة شد ويد تمسك الحزام
   وتشده بحركة حتمية وبطاقة اسم وزجاجة مياه في الجيب
   الجانبي وقوس حركة) — بعد حط الكتاب في الشنطة كانت
   لحظة لبسها على الظهر قبل الانصراف بلا إيماءة. الآن
   إيماءة جديدة قابلة للاختيار يدويًا، والتلقائي
   يختارها فقط عند طلب صريح (البس الشنطة/البسي
   الشنطة/البسوا الشنطة/البس شنطتك/البسي شنطتك/البسوا
   شنطكم/يلا نلبس الشنطة/ضع الحقيبة على ظهرك — وسرد
   «لبس سليم الشنطة أمس» وسؤال «هل لبست الشنطة؟» وشراء
   شنطة لا تُحتسب) في نافذة 0.45ث–4.2ث بشدة
   تصعد/تهدأ بنعومة. أي إيماءة صريحة لا تُمس، وتقليل
   الحركة يلغيها، وكل الإيماءات السابقة حتى «حط
   الكتاب في الشنطة» تغلبها، وخارج النافذة صفر كامل
   فلا يتغير جسم أي مشهد قديم. اليد على جهة الذراع
   فتتبعها الذراع المفصلية عبر gestureFor44 نفسها،
   وحتمية من p والمدة. حفظ حرّك لا يُمس. */
function wearbagAt189(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var st=/(البس الشنطة|البسي الشنطة|البسوا الشنطة|البس شنطتك|البسي شنطتك|البسوا شنطكم|يلا نلبس الشنطة|ضع الحقيبة على ظهرك)/.test(txt);
 if(!st)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 190: إيماءة «اقفل باب الفصل» (باب فصل أخضر
   بلافتة «الفصل» ونافذة زجاجية ومفصلات ومقبض ذهبي
   وشق نور يضيق ونجمة طقة الإغلاق ويد تمسك المقبض
   وتدفعه بحركة حتمية) — بعد لبس الشنطة كانت لحظة
   قفل باب الفصل قبل الانصراف بلا إيماءة (الموجود
   «افتح الباب» فقط). الآن إيماءة جديدة قابلة
   للاختيار يدويًا، والتلقائي يختارها فقط عند طلب
   صريح (اقفل باب الفصل/اقفلي/اقفلوا/اقفل الباب
   وراك/وراكي/وراكم/يلا نقفل باب الفصل/أغلق باب
   الفصل — وسرد «قفل سليم باب الفصل أمس» وسؤال
   «هل قفلت باب الفصل؟» وشراء باب جديد لا تُحتسب)
   في نافذة 0.45ث–4.2ث بشدة تصعد/تهدأ بنعومة. أي
   إيماءة صريحة لا تُمس، وتقليل الحركة يلغيها، وكل
   الإيماءات السابقة حتى «البس الشنطة» و«افتح
   الباب» تغلبها، وخارج النافذة صفر كامل فلا يتغير
   جسم أي مشهد قديم. اليد على جهة الذراع فتتبعها
   الذراع المفصلية عبر gestureFor44 نفسها، وحتمية
   من p والمدة. حفظ حرّك لا يُمس. */
function closedoorAt190(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var st=/(اقفل باب الفصل|اقفلي باب الفصل|اقفلوا باب الفصل|اقفل الباب وراك|اقفلي الباب وراكي|اقفلوا الباب وراكم|يلا نقفل باب الفصل|أغلق باب الفصل)/.test(txt);
 if(!st)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 191: إيماءة «اقفل الشباك» (شباك فصل بإطار
   خشبي وضلفتين زجاجيتين تنزلقان للإغلاق وستارة
   جانبية ومزلاج ذهبي ويد تمسك المزلاج وتسحبه
   بحركة حتمية) — بعد قفل باب الفصل كانت لحظة قفل
   الشباك قبل الانصراف بلا إيماءة (الموجود «افتح
   عينك» بنافذة صباح فقط). الآن إيماءة جديدة قابلة
   للاختيار يدويًا، والتلقائي يختارها فقط عند طلب
   صريح (اقفل الشباك/اقفلي/اقفلوا/يلا نقفل الشباك/
   أغلق الشباك/اقفل شباك الفصل — وسرد «قفل سليم
   الشباك أمس» وسؤال «هل قفلت الشباك؟» و«افتح
   الشباك» لا تُحتسب) في نافذة 0.45ث–4.2ث بشدة
   تصعد/تهدأ بنعومة. أي إيماءة صريحة لا تُمس،
   وتقليل الحركة يلغيها، وكل الإيماءات السابقة حتى
   «اقفل باب الفصل» تغلبها، وخارج النافذة صفر كامل
   فلا يتغير جسم أي مشهد قديم. اليد على جهة الذراع
   فتتبعها الذراع المفصلية عبر gestureFor44 نفسها،
   وحتمية من p والمدة. حفظ حرّك لا يُمس. */
function closewindowAt191(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var st=/(اقفل الشباك|اقفلي الشباك|اقفلوا الشباك|يلا نقفل الشباك|أغلق الشباك|اقفل شباك الفصل)/.test(txt);
 if(!st)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 192: إيماءة «امسح السبورة» (سبورة فصل خضراء
   بإطار خشبي وكتابة طباشير بيضاء وممحاة خشبية بلباد
   تمسحها بحركة ذهاب وإياب حتمية وغبار طباشير ورف
   طباشير) — بعد قفل الشباك كانت لحظة مسح السبورة
   قبل الدرس الجديد بلا إيماءة (الموجود «اكتب على
   السبورة» للكتابة فقط). الآن إيماءة جديدة قابلة
   للاختيار يدويًا، والتلقائي يختارها فقط عند طلب
   صريح (امسح السبورة/امسحي/امسحوا/يلا نمسح السبورة/
   امسح سبورة الفصل/نظف السبورة — وسرد «مسح سليم
   السبورة أمس» وسؤال «هل مسحت السبورة؟» و«اكتب على
   السبورة» لا تُحتسب) في نافذة 0.45ث–4.2ث بشدة
   تصعد/تهدأ بنعومة. أي إيماءة صريحة لا تُمس،
   وتقليل الحركة يلغيها، وكل الإيماءات السابقة حتى
   «اقفل الشباك» تغلبها، وخارج النافذة صفر كامل فلا
   يتغير جسم أي مشهد قديم. اليد على جهة الذراع فتتبعها
   الذراع المفصلية عبر gestureFor44 نفسها، وحتمية من
   p والمدة. حفظ حرّك لا يُمس. */
function eraseboardAt192(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var st=/(امسح السبورة|امسحي السبورة|امسحوا السبورة|يلا نمسح السبورة|امسح سبورة الفصل|نظف السبورة)/.test(txt);
 if(!st)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 193: إيماءة «وزّع الكراسات» (كومة كراسات
   ملونة على مكتب المعلم وكراسة زرقاء تمتد بها اليد
   نحو الفصل وبطاقة اسم وعلامة صح ويد زميل تستلم)
   — بعد مسح السبورة كانت لحظة توزيع الكراسات قبل
   الدرس بلا إيماءة (الموجود «طلّع كراستك» لكراسة
   الطالب نفسه فقط). الآن إيماءة جديدة قابلة للاختيار
   يدويًا، والتلقائي يختارها فقط عند طلب صريح (وزع
   الكراسات/وزعي/وزعوا/يلا نوزع الكراسات/وزع كراسات
   الفصل/سلّم الكراسات — وسرد «وزع سليم الكراسات
   أمس» وسؤال «هل وزعت الكراسات؟» و«اجمع الكراسات»
   لا تُحتسب) في نافذة 0.45ث–4.2ث بشدة تصعد/تهدأ
   بنعومة. أي إيماءة صريحة لا تُمس، وتقليل الحركة
   يلغيها، وكل الإيماءات السابقة حتى «امسح السبورة»
   تغلبها، وخارج النافذة صفر كامل فلا يتغير جسم أي
   مشهد قديم. اليد على جهة الذراع فتتبعها الذراع
   المفصلية عبر gestureFor44 نفسها، وحتمية من p
   والمدة. حفظ حرّك لا يُمس. */
function distributeAt193(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var st=/(وزع الكراسات|وزعي الكراسات|وزعوا الكراسات|يلا نوزع الكراسات|وزع كراسات الفصل|سلم الكراسات)/.test(txt);
 if(!st)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 194: إيماءة «اجمع الكراسات» (كومة كراسات
   تكبر على مكتب المعلم وكراسة برتقالية واردة من يد
   زميل بأسهم حركة نحو الكومة وقائمة استلام بعلامات
   صح) — بعد توزيع الكراسات كانت لحظة جمعها في آخر
   الحصة بلا إيماءة. الآن إيماءة جديدة قابلة للاختيار
   يدويًا، والتلقائي يختارها فقط عند طلب صريح (اجمع
   الكراسات/اجمعي/اجمعوا/يلا نجمع الكراسات/اجمع
   كراسات الفصل/لم الكراسات — وسرد «جمع سليم الكراسات
   أمس» وسؤال «هل جمعت الكراسات؟» و«وزع الكراسات»
   لا تُحتسب) في نافذة 0.45ث–4.2ث بشدة تصعد/تهدأ
   بنعومة. أي إيماءة صريحة لا تُمس، وتقليل الحركة
   يلغيها، وكل الإيماءات السابقة حتى «وزّع الكراسات»
   تغلبها، وخارج النافذة صفر كامل فلا يتغير جسم أي
   مشهد قديم. اليد على جهة الذراع فتتبعها الذراع
   المفصلية عبر gestureFor44 نفسها، وحتمية من p
   والمدة. حفظ حرّك لا يُمس. */
function collectAt194(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var st=/(اجمع الكراسات|اجمعي الكراسات|اجمعوا الكراسات|يلا نجمع الكراسات|اجمع كراسات الفصل|لم الكراسات)/.test(txt);
 if(!st)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 195: إيماءة «افتح الشنطة» (شنطة ظهر زرقاء
   بسحّاب ذهبي ينفتح وكتاب ومقلمة يطلّان من الفتحة
   ويد تسحب لسان السحّاب وبطاقة اسم وزجاجة مياه) —
   بعد حط الكتاب والبس الشنطة كانت لحظة فتحها في
   أول الحصة بلا إيماءة. الآن إيماءة جديدة قابلة
   للاختيار يدويًا، والتلقائي يختارها فقط عند طلب
   صريح (افتح الشنطة/افتحي/افتحوا/يلا نفتح الشنطة/
   افتح شنطتك — وسرد «فتح سليم الشنطة أمس» وسؤال
   «هل فتحت الشنطة؟» و«اقفل الشنطة» لا تُحتسب) في
   نافذة 0.45ث–4.2ث بشدة تصعد/تهدأ بنعومة. أي
   إيماءة صريحة لا تُمس، وتقليل الحركة يلغيها، وكل
   الإيماءات السابقة حتى «اجمع الكراسات» تغلبها،
   وخارج النافذة صفر كامل فلا يتغير جسم أي مشهد
   قديم. اليد على جهة الذراع فتتبعها الذراع
   المفصلية عبر gestureFor44 نفسها، وحتمية من p
   والمدة. حفظ حرّك لا يُمس. */
function openbagAt195(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var st=/(افتح الشنطة|افتحي الشنطة|افتحوا الشنطة|يلا نفتح الشنطة|افتح شنطتك|افتحي شنطتك)/.test(txt);
 if(!st)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 196: إيماءة «اقفل الشنطة» (شنطة ظهر زرقاء
   بسحّاب ذهبي مستقيم مقفل وقفل ذهبي وشارة صح خضراء
   ويد تسحب لسان السحّاب لإغلاقه وبطاقة اسم وزجاجة
   مياه) — بعد افتح الشنطة كانت لحظة إقفالها آخر
   اليوم بلا إيماءة. الآن إيماءة جديدة قابلة
   للاختيار يدويًا، والتلقائي يختارها فقط عند طلب
   صريح (اقفل الشنطة/اقفلي/اقفلوا/يلا نقفل الشنطة/
   اقفل شنطتك — وسرد «قفل سليم الشنطة أمس» وسؤال
   «هل قفلت الشنطة؟» و«افتح الشنطة» لا تُحتسب) في
   نافذة 0.45ث–4.2ث بشدة تصعد/تهدأ بنعومة. أي
   إيماءة صريحة لا تُمس، وتقليل الحركة يلغيها، وكل
   الإيماءات السابقة حتى «افتح الشنطة» تغلبها،
   وخارج النافذة صفر كامل فلا يتغير جسم أي مشهد
   قديم. اليد على جهة الذراع فتتبعها الذراع
   المفصلية عبر gestureFor44 نفسها، وحتمية من p
   والمدة. حفظ حرّك لا يُمس. */
function closebagAt196(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var st=/(اقفل الشنطة|اقفلي الشنطة|اقفلوا الشنطة|يلا نقفل الشنطة|اقفل شنطتك|اقفلي شنطتك)/.test(txt);
 if(!st)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 197: إيماءة «يلا نخرج من الفصل» (باب فصل
   مفتوح على مصراعيه يتدفق منه نور دافئ ولافتة خروج
   خضراء بسهم وخطوات أقدام تقود للخارج ويد تشير
   نحو الباب) — بعد اقفل الشنطة كانت لحظة الخروج
   من الفصل آخر اليوم بلا إيماءة. الآن إيماءة جديدة
   قابلة للاختيار يدويًا، والتلقائي يختارها فقط عند
   طلب صريح (يلا نخرج من الفصل/اخرج/اخرجي/اخرجوا
   من الفصل/يلا نطلع من الفصل — وسرد «خرج سليم من
   الفصل أمس» وسؤال «هل خرجت من الفصل؟» و«اقفل باب
   الفصل» لا تُحتسب) في نافذة 0.45ث–4.2ث بشدة
   تصعد/تهدأ بنعومة. أي إيماءة صريحة لا تُمس،
   وتقليل الحركة يلغيها، وكل الإيماءات السابقة حتى
   «اقفل الشنطة» تغلبها، وخارج النافذة صفر كامل فلا
   يتغير جسم أي مشهد قديم. اليد على جهة الذراع
   فتتبعها الذراع المفصلية عبر gestureFor44 نفسها،
   وحتمية من p والمدة. حفظ حرّك لا يُمس. */
function leaveclassAt197(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var st=/(يلا نخرج من الفصل|اخرج من الفصل|اخرجي من الفصل|اخرجوا من الفصل|يلا نطلع من الفصل|وقت الخروج من الفصل)/.test(txt);
 if(!st)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 198: إيماءة «استنى صاحبك» (صاحب قادم من
   بعيد بشنطة ظهر يلوّح وساعة انتظار ومسار منقط
   وقلب صداقة وكف مرفوعة بمعنى استنى) — بعد يلا
   نخرج من الفصل كانت لحظة انتظار الصاحب عند باب
   المدرسة بلا إيماءة. الآن إيماءة جديدة قابلة
   للاختيار يدويًا، والتلقائي يختارها فقط عند طلب
   صريح (استنى صاحبك/استني صاحبك/استنوا صاحبكم/
   استنى زميلك/استني زميلتك/استنى صديقك — وسرد
   «استنى سليم صاحبه أمس» وسؤال «هل استنيت صاحبك؟»
   و«يلا نخرج من الفصل» لا تُحتسب) في نافذة
   0.45ث–4.2ث بشدة تصعد/تهدأ بنعومة. أي إيماءة
   صريحة لا تُمس، وتقليل الحركة يلغيها، وكل
   الإيماءات السابقة حتى «يلا نخرج من الفصل»
   تغلبها، وخارج النافذة صفر كامل فلا يتغير جسم
   أي مشهد قديم. اليد على جهة الذراع فتتبعها
   الذراع المفصلية عبر gestureFor44 نفسها،
   وحتمية من p والمدة. حفظ حرّك لا يُمس. */
function waitfriendAt198(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var st=/(استنى صاحبك|استني صاحبك|استنوا صاحبكم|استنى زميلك|استني زميلتك|استنى صديقك|استني صديقتك)/.test(txt);
 if(!st)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 199: إيماءة «امسك إيد صاحبك» (يدان متشابكتان
   تتصافحان بحرارة وقلب صداقة ونجوم وذراع صاحب
   بكم أخضر تمتد من اليمين) — تلقائيًا فقط عند طلب
   صريح (امسك إيد صاحبك/امسكي إيد صاحبتك/امسك ايد
   زميلك/امسك يد صديقك...) في نافذة 0.45ث–4.2ث
   بشدة تصعد/تهدأ بنعومة. سرد «مسك سليم إيد صاحبه
   أمس» وسؤال «هل مسكت إيد صاحبك؟» و«استنى صاحبك»
   و«يلا نخرج من الفصل» لا تُحتسب. أي إيماءة صريحة
   لا تُمس، وتقليل الحركة يلغيها، وكل الإيماءات
   السابقة حتى «استنى صاحبك» تغلبها، وخارج النافذة
   صفر كامل فلا يتغير جسم أي مشهد قديم. اليد على
   جهة الذراع فتتبعها الذراع المفصلية عبر
   gestureFor44 نفسها، وحتمية من p والمدة. حفظ
   حرّك لا يُمس. */
function holdhandAt199(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var st=/(امسك إيد صاحبك|امسكي إيد صاحبتك|امسك ايد صاحبك|امسكي ايد صاحبتك|امسك إيد زميلك|امسكي إيد زميلتك|امسك ايد زميلك|امسكي ايد زميلتك|امسك إيد صديقك|امسكي إيد صديقتك|امسك ايد صديقك|امسكي ايد صديقتك|امسك يد صاحبك|امسكي يد صاحبتك|امسك يد زميلك|امسكي يد زميلتك|امسك يد صديقك|امسكي يد صديقتك|امسكوا إيد بعض|امسكوا ايد بعض)/.test(txt);
 if(!st)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 200: إيماءة «سلّم على صاحبك» (صاحب يقف على
   اليمين يلوّح بيده وبالونة كلام «أهلًا!» وشمس
   وقلوب صداقة وأقواس حركة تلويح) — تلقائيًا فقط عند
   طلب صريح (سلّم على صاحبك/سلم على صاحبك/سلّمي على
   صاحبتك/سلّم على زميلك/سلّم على صديقك/سلّموا على
   بعض...) في نافذة 0.45ث–4.2ث بشدة تصعد/تهدأ
   بنعومة. سرد «سلّم سليم على صاحبه أمس» وسؤال «هل
   سلّمت على صاحبك؟» و«امسك إيد صاحبك» و«استنى
   صاحبك» لا تُحتسب. أي إيماءة صريحة لا تُمس،
   وتقليل الحركة يلغيها، وكل الإيماءات السابقة حتى
   «امسك إيد صاحبك» تغلبها، وخارج النافذة صفر كامل
   فلا يتغير جسم أي مشهد قديم. اليد الملوّحة على جهة
   الذراع فتتبعها الذراع المفصلية عبر gestureFor44
   نفسها، وحتمية من p والمدة. حفظ حرّك لا يُمس. */
function greetfriendAt200(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var st=/(سلّم على صاحبك|سلم على صاحبك|سلّمي على صاحبتك|سلمي على صاحبتك|سلّم على زميلك|سلم على زميلك|سلّمي على زميلتك|سلمي على زميلتك|سلّم على صديقك|سلم على صديقك|سلّمي على صديقتك|سلمي على صديقتك|سلّموا على بعض|سلموا على بعض)/.test(txt);
 if(!st)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 201: إيماءة «العب مع صاحبك» (صاحب بقميص
   برتقالي على اليمين يرمي كرة ملونة بخطوط وبالونة
   «يلا نلعب!» ونجوم وقلوب فرح وأقواس حركة رمي
   وكفنا مفتوحة بأصابع تستعد لالتقاط الكرة) —
   تلقائيًا فقط عند طلب صريح (العب/إلعب مع صاحبك،
   العبي/إلعبي مع صاحبتك، العب مع زميلك/صديقك،
   العبي مع زميلتك/صديقتك، العبوا مع بعض) في نافذة
   0.45ث–4.2ث بشدة تصعد/تهدأ بنعومة. سرد «لعب سليم
   مع صاحبه أمس» وسؤال «هل لعبت مع صاحبك؟» و«سلّم
   على صاحبك» و«امسك إيد صاحبك» لا تُحتسب. أي
   إيماءة صريحة لا تُمس، وتقليل الحركة يلغيها، وكل
   الإيماءات السابقة حتى «سلّم على صاحبك» تغلبها،
   وهي تغلب «يلا بينا»، وخارج النافذة صفر كامل فلا
   يتغير جسم أي مشهد قديم. اليد الملتقطة على جهة
   الذراع فتتبعها الذراع المفصلية عبر gestureFor44
   نفسها، وحتمية من p والمدة. حفظ حرّك لا يُمس. */
function playfriendAt201(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var st=/(العب مع صاحبك|إلعب مع صاحبك|العبي مع صاحبتك|إلعبي مع صاحبتك|العب مع زميلك|إلعب مع زميلك|العبي مع زميلتك|إلعبي مع زميلتك|العب مع صديقك|إلعب مع صديقك|العبي مع صديقتك|إلعبي مع صديقتك|العبوا مع بعض|إلعبوا مع بعض)/.test(txt);
 if(!st)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 202: إيماءة «اضحك مع صاحبك» (صاحب بقميص
   بنفسجي على اليمين يضحك بعينين مغمضتين فرحًا وفم
   مفتوح ودموع فرح ويدين على بطنه وبالونة «هههه!»
   ونجوم وقلوب فرح وأقواس اهتزاز كتفين وكفنا على
   البطن تهتز بإيقاع ضحك) — تلقائيًا فقط عند طلب
   صريح (اضحك/إضحك مع صاحبك، اضحكي/إضحكي مع
   صاحبتك، اضحك مع زميلك/صديقك، اضحكي مع
   زميلتك/صديقتك، اضحكوا مع بعض) في نافذة
   0.45ث–4.2ث بشدة تصعد/تهدأ بنعومة. سرد «ضحك
   سليم مع صاحبه أمس» وسؤال «هل ضحكت مع صاحبك؟»
   و«العب مع صاحبك» و«سلّم على صاحبك» لا تُحتسب،
   والضحك المنفرد r108 يتنازل عن هذه العبارات
   الصريحة لها. أي إيماءة صريحة لا تُمس، وتقليل
   الحركة يلغيها، وكل الإيماءات السابقة حتى «العب
   مع صاحبك» تغلبها، وهي تغلب «يلا بينا»، وخارج
   النافذة صفر كامل فلا يتغير جسم أي مشهد قديم.
   اليد على جهة الذراع فتتبعها الذراع المفصلية عبر
   gestureFor44 نفسها، وحتمية من p والمدة. حفظ
   حرّك لا يُمس. */
function laughfriendAt202(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var st=/(اضحك مع صاحبك|إضحك مع صاحبك|اضحكي مع صاحبتك|إضحكي مع صاحبتك|اضحك مع زميلك|إضحك مع زميلك|اضحكي مع زميلتك|إضحكي مع زميلتك|اضحك مع صديقك|إضحك مع صديقك|اضحكي مع صديقتك|إضحكي مع صديقتك|اضحكوا مع بعض|إضحكوا مع بعض)/.test(txt);
 if(!st)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 203: إيماءة «شجّع صاحبك» (صاحب بقميص أحمر
   على اليمين يشجع بقبضتين مرفوعتين وإبهامين مرفوعين
   ووجه متحمس وبالونة «أنت تقدر!» ونجوم وقلوب وأقواس
   حركة وكفنا بإبهام مرفوع تهتز بإيقاع تشجيع) —
   تلقائيًا فقط عند طلب صريح (شجّع/شجع صاحبك،
   شجّعي/شجعي صاحبتك، شجع زميلك/صديقك، شجعي
   زميلتك/صديقتك، شجعوا بعض) في نافذة 0.45ث–4.2ث
   بشدة تصعد/تهدأ بنعومة. سرد «شجع سليم صاحبه أمس»
   وسؤال «هل شجعت صاحبك؟» و«اضحك مع صاحبك» و«العب
   مع صاحبك» لا تُحتسب، ولا إيماءة أقدم تلتقط «شجع»
   (برافو r128 على برافو/أحسنت فقط فيبقى التشجيع
   العادي سليمًا). أي إيماءة صريحة لا تُمس، وتقليل
   الحركة يلغيها، وكل الإيماءات السابقة حتى «اضحك
   مع صاحبك» تغلبها، وهي تغلب «يلا بينا»، وخارج
   النافذة صفر كامل فلا يتغير جسم أي مشهد قديم.
   اليد على جهة الذراع فتتبعها الذراع المفصلية عبر
   gestureFor44 نفسها، وحتمية من p والمدة. حفظ
   حرّك لا يُمس. */
function encouragefriendAt203(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var st=/(شجّع صاحبك|شجع صاحبك|شجّعي صاحبتك|شجعي صاحبتك|شجّع زميلك|شجع زميلك|شجّعي زميلتك|شجعي زميلتك|شجّع صديقك|شجع صديقك|شجّعي صديقتك|شجعي صديقتك|شجّعوا بعض|شجعوا بعض)/.test(txt);
 if(!st)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 204: إيماءة «ساعد صاحبك» (صاحب بقميص فيروزي
   على اليمين يمد يده للمساعدة ويمسك يد البطل بوجه
   ودود وبالونة «أنا جنبك!» وقلوب ونجوم خفيفة وأقواس
   حركة وكفنا المفتوحة بأصابع واضحة تمتد نحوه وتهتز
   بإيقاع مساعدة) — تلقائيًا فقط عند طلب صريح (ساعد
   صاحبك، ساعدي صاحبتك، ساعد زميلك/صديقك، ساعدي
   زميلتك/صديقتك، ساعدوا بعض) في نافذة 0.45ث–4.2ث
   بشدة تصعد/تهدأ بنعومة. سرد «ساعد سليم صاحبه أمس»
   وسؤال «هل ساعدت صاحبك؟» و«شجّع صاحبك» و«اضحك مع
   صاحبك» لا تُحتسب، ولا إيماءة أقدم تلتقط «ساعد
   صاحبك» (الخوف r106 على ساعدني/ساعدوني فقط فيبقى
   طلب النجدة سليمًا). أي إيماءة صريحة لا تُمس،
   وتقليل الحركة يلغيها، وكل الإيماءات السابقة حتى
   «شجّع صاحبك» تغلبها، وهي تغلب «يلا بينا»، وخارج
   النافذة صفر كامل فلا يتغير جسم أي مشهد قديم.
   اليد على جهة الذراع فتتبعها الذراع المفصلية عبر
   gestureFor44 نفسها، وحتمية من p والمدة. حفظ
   حرّك لا يُمس. */
function helpfriendAt204(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var st=/(ساعد صاحبك|ساعدي صاحبتك|ساعد زميلك|ساعدي زميلتك|ساعد صديقك|ساعدي صديقتك|ساعدوا بعض)/.test(txt);
 if(!st)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 205: إيماءة «شارك صاحبك» (صاحب بقميص عنبري
   على اليمين يمد يديه حاملًا صندوق هدية بشريط نحو
   البطل بوجه سعيد ودود وبالونة «دي ليك!» وقلوب ونجوم
   خفيفة وأقواس حركة وكفنا المفتوحة بأصابع واضحة تمتد
   للاستلام وتهتز بإيقاع مشاركة) — تلقائيًا فقط عند
   طلب صريح (شارك صاحبك، شاركي صاحبتك، شارك
   زميلك/صديقك، شاركي زميلتك/صديقتك، شاركوا بعض) في
   نافذة 0.45ث–4.2ث بشدة تصعد/تهدأ بنعومة. سرد «شارك
   سليم صاحبه أمس» وسؤال «هل شاركت صاحبك؟» و«ساعد
   صاحبك» و«شجّع صاحبك» لا تُحتسب، ولا إيماءة أقدم
   تلتقط «شارك» (بحث grep: فقط مشاركة قصة/رابط في
   نصوص الواجهة). أي إيماءة صريحة لا تُمس، وتقليل
   الحركة يلغيها، وكل الإيماءات السابقة حتى «ساعد
   صاحبك» تغلبها، وهي تغلب «يلا بينا»، وخارج النافذة
   صفر كامل فلا يتغير جسم أي مشهد قديم. اليد على جهة
   الذراع فتتبعها الذراع المفصلية عبر gestureFor44
   نفسها، وحتمية من p والمدة. حفظ حرّك لا يُمس. */
function sharefriendAt205(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var st=/(شارك صاحبك|شاركي صاحبتك|شارك زميلك|شاركي زميلتك|شارك صديقك|شاركي صديقتك|شاركوا بعض)/.test(txt);
 if(!st)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 206: إيماءة «اسمع صاحبك» (صاحب بقميص سماوي
   على اليمين يتكلم بفم مفتوح وبالونة كلام فيها نقاط
   وموجات صوت متجهة للبطل وقلوب خفيفة، وكفنا المفتوحة
   بأصابع واضحة قرب الأذن بإصغاء وتهتز بإيماء إصغاء
   هادئ 5.8 مميز عدديًا عن مشاركة r205 (10.6) ومساعدة
   r204 (9.4)) — تلقائيًا فقط عند طلب صريح (اسمع صاحبك،
   اسمعي صاحبتك، اسمع زميلك/صديقك، اسمعي
   زميلتك/صديقتك، اسمعوا بعض) في نافذة 0.45ث–4.2ث بشدة
   تصعد/تهدأ بنعومة. سرد «استمع سليم لصاحبه أمس» و«سمع
   صاحبك» وسؤال «هل سمعت صاحبك؟» و«شارك صاحبك» و«اسمعني»
   لا تُحتسب لها (اسمعني تبقى لإيماءة r119 القديمة،
   وتنازلت القديمة عن «اسمعوا بعض» فقط عبر lookahead
   حتى لا تلتقطها بـ«اسمعوا» المجردة، وباقي عباراتها
   كما هي). أي إيماءة صريحة لا تُمس، وتقليل الحركة
   يلغيها، وكل الإيماءات السابقة حتى «شارك صاحبك»
   تغلبها، وهي تغلب «يلا بينا»، وخارج النافذة صفر كامل
   فلا يتغير جسم أي مشهد قديم. اليد على جهة الذراع
   فتتبعها الذراع المفصلية عبر gestureFor44 نفسها،
   وحتمية من p والمدة. حفظ حرّك لا يُمس. */
function listenfriendAt206(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var st=/(اسمع صاحبك|اسمعي صاحبتك|اسمع زميلك|اسمعي زميلتك|اسمع صديقك|اسمعي صديقتك|اسمعوا بعض)/.test(txt);
 if(!st)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 207: إيماءة «اعتذر لصاحبك» (صاحب بقميص وردي
   على اليمين يلين وجهه بابتسامة صغيرة متسامحة وحاجبين
   مرتفعين بلطف وخدين ورديين بشرة طبيعية مصرية
   #c68642، يده على قلبه تقبل الاعتذار، بالونة كلام
   «أنا آسف» من البطل، قلوب صلح ونجوم خفيفة وأقواس
   لطف، وكفنا المفتوحة بأصابع واضحة على الصدر
   باعتذار صادق تهتز بانحناءة اعتذار هادئة 4.6 مميزة
   عدديًا عن إصغاء r206 (5.8) ومشاركة r205 (10.6)
   ومساعدة r204 (9.4)) — تلقائيًا فقط عند طلب صريح
   (اعتذر لصاحبك، اعتذري لصاحبتك، اعتذر لزميلك/صديقك،
   اعتذري لزميلتك/صديقتك، اعتذروا لبعض، وبهمزة أعتذر)
   في نافذة 0.45ث–4.2ث بشدة تصعد/تهدأ بنعومة. سرد
   «اعتذر سليم لصاحبه أمس» وسؤال «هل اعتذرت لصاحبك؟»
   و«اسمع صاحبك» و«أنا آسف» المجردة لا تُحتسب لها
   (آسف تبقى لإيماءة r126 القديمة، وتنازلت القديمة
   عن «اعتذر ل...» فقط عبر lookahead حتى لا تلتقطها
   بـ«اعتذر» المجردة، وباقي عباراتها كما هي). أي
   إيماءة صريحة لا تُمس، وتقليل الحركة يلغيها، وكل
   الإيماءات السابقة حتى «اسمع صاحبك» تغلبها، وهي
   تغلب «يلا بينا»، وخارج النافذة صفر كامل فلا يتغير
   جسم أي مشهد قديم. اليد على جهة الذراع فتتبعها
   الذراع المفصلية عبر gestureFor44 نفسها، وحتمية من
   p والمدة. حفظ حرّك لا يُمس. */
function apologizefriendAt207(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var st=/(اعتذر لصاحبك|أعتذر لصاحبك|اعتذري لصاحبتك|أعتذري لصاحبتك|اعتذر لزميلك|أعتذر لزميلك|اعتذري لزميلتك|أعتذري لزميلتك|اعتذر لصديقك|أعتذر لصديقك|اعتذري لصديقتك|أعتذري لصديقتك|اعتذروا لبعض|أعتذروا لبعض)/.test(txt);
 if(!st)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 208: إيماءة «ودّع صاحبك» (صاحب بقميص أخضر
   مزرقّ #0f766e على اليمين يلوّح بيده المرفوعة بأصابع
   واضحة عائدًا، وجه ودود مبتسم بشرة طبيعية مصرية
   #c68642 وشعر داكن وخدان ورديان وعينان تنظران
   للبطل، بالونة كلام «مع السلامة» من البطل، قلوب
   صداقة ونجوم خفيفة وأقواس حركة تلويح، وكفنا
   المفتوحة بأصابع واضحة مرفوعة تلوّح بإيقاع وداع
   6.9 مميز عدديًا عن اعتذار r207 (4.6) وإصغاء r206
   (5.8) ومشاركة r205 (10.6) ومساعدة r204 (9.4)) —
   تلقائيًا فقط عند طلب صريح (ودّع/ودع صاحبك،
   ودّعي/ودعي صاحبتك، ودّع/ودع زميلك/صديقك،
   ودّعي/ودعي زميلتك/صديقتك، ودّعوا/ودعوا بعض)
   في نافذة 0.45ث–4.2ث بشدة تصعد/تهدأ بنعومة. سرد
   «ودّع سليم صاحبه أمس» وسؤال «هل ودّعت صاحبك؟»
   و«مع السلامة» المجردة و«اعتذر لصاحبك» لا تُحتسب
   لها (لا نمط قديم يلتقطها: وداع r98 خروج فقط،
   وسلام r115 يستثني «مع السلامة» صراحة). أي إيماءة
   صريحة لا تُمس، وتقليل الحركة يلغيها، وكل
   الإيماءات السابقة حتى «اعتذر لصاحبك» تغلبها،
   وهي تغلب «يلا بينا»، وخارج النافذة صفر كامل فلا
   يتغير جسم أي مشهد قديم. اليد على جهة الذراع
   فتتبعها الذراع المفصلية عبر gestureFor44 نفسها،
   وحتمية من p والمدة. حفظ حرّك لا يُمس. */
function farewellfriendAt208(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var st=/(ودّع صاحبك|ودع صاحبك|ودّعي صاحبتك|ودعي صاحبتك|ودّع زميلك|ودع زميلك|ودّعي زميلتك|ودعي زميلتك|ودّع صديقك|ودع صديقك|ودّعي صديقتك|ودعي صديقتك|ودّعوا بعض|ودعوا بعض)/.test(txt);
 if(!st)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 209: إيماءة «صالح صاحبك» (صاحب بقميص سماوي
   غامق #0891b2 على اليمين يمد يده للمصافحة، وجه ودود
   مبتسم بشرة طبيعية مصرية #c68642 وشعر داكن وخدان
   ورديان وعينان تنظران للبطل، بالونة كلام «خلاص صافي
   يا لبن» من البطل، قلوب صداقة ونجوم خفيفة وأقواس
   حركة حول المصافحة، وكفنا المفتوحة بأصابع واضحة
   ممتدة للمصافحة تهتز بإيقاع صلح 3.7 مميز عدديًا عن
   اعتذار r207 (4.6) وإصغاء r206 (5.8) ووداع r208
   (6.9) ومساعدة r204 (9.4) ومشاركة r205 (10.6)) —
   تلقائيًا فقط عند طلب صريح (صالح صاحبك، صالحي
   صاحبتك، صالح زميلك/صديقك، صالحي زميلتك/صديقتك،
   صالحوا بعض/تصالحوا) في نافذة 0.45ث–4.2ث بشدة
   تصعد/تهدأ بنعومة. سرد «صالح سليم صاحبه أمس» وسؤال
   «هل صالحت صاحبك؟» و«صافي يا لبن» المجردة (تلتقطها
   صلح r146) و«سامحني» (يلتقطها اعتذار r126) و«ودّع
   صاحبك» لا تُحتسب لها؛ بحث grep أكد أن لا نمط
   قديمًا يلتقط عباراتها فلا تنازل احتاجته. أي إيماءة
   صريحة لا تُمس، وتقليل الحركة يلغيها، وكل
   الإيماءات السابقة حتى «ودّع صاحبك» تغلبها، وهي
   تغلب «يلا بينا»، وخارج النافذة صفر كامل فلا يتغير
   جسم أي مشهد قديم. اليد على جهة الذراع فتتبعها
   الذراع المفصلية عبر gestureFor44 نفسها، وحتمية من
   p والمدة. حفظ حرّك لا يُمس. */
function reconcilefriendAt209(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var st=/(صالح صاحبك|صالحي صاحبتك|صالح زميلك|صالحي زميلتك|صالح صديقك|صالحي صديقتك|صالحوا بعض|تصالحوا)/.test(txt);
 if(!st)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 210: إيماءة «زار صاحبك» (صاحب بقميص زيتوني
   غامق #3f6212 — لون غير مستخدم سابقًا في إيماءات
   الأصدقاء، و#0f766e مستخدم أصلًا لقميص «ودّع
   صاحبك» r208 فلم يُستخدم — يقف عند باب بيت مفتوح
   يخرج منه نور دافئ مرحّبًا بذراع مفتوحة للترحيب،
   وجه ودود مبتسم بشرة طبيعية مصرية #c68642 وشعر
   داكن وخدان ورديان وعينان تنظران للبطل، بالونة
   كلام «أهلًا وسهلًا!» من الصاحب، قلوب صداقة ونجوم
   خفيفة وأقواس حركة ترحيب، وكفنا المفتوحة بأصابع
   واضحة مرفوعة للتحية تهتز بإيقاع ترحيب 5.1 مميز
   عدديًا عن صلح r209 (3.7) واعتذار r207 (4.6)
   وإصغاء r206 (5.8) ووداع r208 (6.9) ومساعدة r204
   (9.4) ومشاركة r205 (10.6) وغير مستخدم في أي
   Math.sin(t*5.1) سابق) — تلقائيًا فقط عند طلب
   صريح (زار صاحبك، زوري صاحبتك، زار زميلك/صديقك،
   زوري زميلتك/صديقتك، زوروا بعض/تزاوروا) في نافذة
   0.45ث–4.2ث بشدة تصعد/تهدأ بنعومة. سرد «زار سليم
   صاحبه أمس» وسؤال «هل زرت صاحبك؟» و«أهلًا وسهلًا»
   المجردة و«سلّم على صاحبك» (يلتقطها greetfriend
   r200) و«صالح صاحبك» لا تُحتسب لها؛ بحث grep أكد
   أن لا نمط قديمًا يلتقط عباراتها (لا نمط فيه «زار»
   أو «أهلًا»؛ greetfriend يلتقط «سلّم على» فقط،
   وhome r166 يلتقط عبارات الرجوع للبيت فقط) فلا
   تنازل احتاجته. أي إيماءة صريحة لا تُمس، وتقليل
   الحركة يلغيها، وكل الإيماءات السابقة حتى «صالح
   صاحبك» تغلبها، وهي تغلب «يلا بينا»، وخارج
   النافذة صفر كامل فلا يتغير جسم أي مشهد قديم.
   اليد على جهة الذراع فتتبعها الذراع المفصلية عبر
   gestureFor44 نفسها، وحتمية من p والمدة. حفظ
   حرّك لا يُمس. */
function visitfriendAt210(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var st=/(زار صاحبك|زوري صاحبتك|زار زميلك|زوري زميلتك|زار صديقك|زوري صديقتك|زوروا بعض|تزاوروا)/.test(txt);
 if(!st)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 211: إيماءة «اشكر صاحبك» (صاحب بقميص فوشيا
   غامق #a21caf — لون غير مستخدم سابقًا في أي موضع
   بالملف، فليس من قمصان الأصدقاء السابقين — يقدّم
   وردة حمراء وبطاقة شكر بيد ويضع يده الأخرى على
   قلبه ممتنًا، وجه ودود مبتسم بشرة طبيعية مصرية
   #c68642 وشعر داكن وخدان ورديان وعينان تنظران
   للبطل، بالونة كلام «شكرًا يا صاحبي!» من الصاحب،
   قلوب صداقة ونجوم خفيفة وأقواس امتنان، وكفنا
   المفتوحة بأصابع واضحة على الصدر مرفوعة بامتنان
   تهتز بإيقاع امتنان 4.9 مميز عدديًا عن زيارة r210
   (5.1) وصلح r209 (3.7) واعتذار r207 (4.6) وإصغاء
   r206 (5.8) ووداع r208 (6.9) ومساعدة r204 (9.4)
   ومشاركة r205 (10.6) وغير مستخدم في أي
   Math.sin(t*4.9) سابق) — تلقائيًا فقط عند طلب
   صريح (اشكر صاحبك، اشكري صاحبتك، اشكر زميلك/
   صديقك، اشكري زميلتك/صديقتك، اشكروا بعض/
   تشاكروا) في نافذة 0.45ث–4.2ث بشدة تصعد/تهدأ
   بنعومة. سرد «شكر سليم صاحبه أمس» وسؤال «هل شكرت
   صاحبك؟» و«شكرًا» المجردة و«سلّم على صاحبك»
   و«زار صاحبك» لا تُحتسب لها؛ بحث grep أكد أن لا
   نمط قديمًا يلتقط عباراتها: salam r115 «سلام وشكر»
   يلتقط «شكرا/شكرًا/متشكر/ممتن» فقط، وعبارات
   «اشكر/اشكري/اشكروا/تشاكروا» لا تحوي «شكرا» ولا
   «شكرًا» فلا يلتقطها، ولا نمط آخر فيه «اشكر» أو
   «تشاكروا» — فلا تنازل (yield) احتاجته، و«شكرًا»
   المجردة تبقى salam كما هي. أي إيماءة صريحة لا
   تُمس، وتقليل الحركة يلغيها، وكل الإيماءات
   السابقة حتى «زار صاحبك» تغلبها، وهي تغلب «يلا
   بينا»، وخارج النافذة صفر كامل فلا يتغير جسم أي
   مشهد قديم. اليد على جهة الذراع فتتبعها الذراع
   المفصلية عبر gestureFor44 نفسها، وحتمية من p
   والمدة. حفظ حرّك لا يُمس. */
function thankfriendAt211(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var st=/(اشكر صاحبك|اشكري صاحبتك|اشكر زميلك|اشكري زميلتك|اشكر صديقك|اشكري صديقتك|اشكروا بعض|تشاكروا)/.test(txt);
 if(!st)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 212: إيماءة «احتفل مع صاحبك» (صاحب بقميص
   سماوي غامق #0e7490 — لون غير مستخدم سابقًا في أي
   موضع بالملف، فليس من قمصان الأصدقاء السابقين —
   بقبعة حفلة مخططة ويرفع ذراعيه فرحًا ويمسك بالونة
   حمراء بخيط، وجه ضاحك بشرة طبيعية مصرية #c68642
   وشعر داكن وخدان ورديان وعينان تنظران للبطل،
   بالونة كلام «يلا نحتفل!» من الصاحب، قصاصات ملونة
   ونجوم وقلوب خفيفة، وكفنا المفتوحة بأصابع واضحة
   مرفوعة عاليًا تقفز بإيقاع احتفال 7.5 مميز عدديًا
   عن شكر r211 (4.9) وزيارة r210 (5.1) وصلح r209
   (3.7) وغير مستخدم في أي Math.sin(t*7.5) سابق) —
   تلقائيًا فقط عند طلب صريح (احتفل مع صاحبك،
   احتفلي مع صاحبتك، احتفل مع زميلك/صديقك، احتفلي
   مع زميلتك/صديقتك، احتفلوا مع بعض/سوا) في نافذة
   0.45ث–4.2ث بشدة تصعد/تهدأ بنعومة. سرد «احتفل
   سليم مع صاحبه أمس» وسؤال «هل احتفلت مع صاحبك؟»
   و«الحفلة» المجردة و«اشكر صاحبك» و«زار صاحبك» لا
   تُحتسب لها؛ بحث grep أكد أن «احتفل» غير موجودة
   أصلًا في الملف قبل هذه الجولة، واحتفال r100 غطاء
   وداع أخير لا إيماءة ولا يلتقط عباراتها — فلا
   تنازل (yield) احتاجته. أي إيماءة صريحة لا تُمس،
   وتقليل الحركة يلغيها، وكل الإيماءات السابقة حتى
   «اشكر صاحبك» تغلبها، وهي تغلب «يلا بينا»، وخارج
   النافذة صفر كامل فلا يتغير جسم أي مشهد قديم.
   اليد على جهة الذراع فتتبعها الذراع المفصلية عبر
   gestureFor44 نفسها، وحتمية من p والمدة. حفظ
   حرّك لا يُمس. */
function celebratefriendAt212(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var st=/(احتفل مع صاحبك|احتفلي مع صاحبتك|احتفل مع زميلك|احتفلي مع زميلتك|احتفل مع صديقك|احتفلي مع صديقتك|احتفلوا مع بعض|احتفلوا سوا)/.test(txt);
 if(!st)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 213: إيماءة «فاجئ صاحبك» (صاحب بقميص
   بنفسجي #9333ea — لون غير مستخدم سابقًا في أي
   موضع بالملف، فليس من قمصان الأصدقاء السابقين —
   يمد يديه حاملًا علبة هدية فيروزية #14b8a6 بشريط
   وفيونكة نحو البطل، وجه مندهش فرحان بشرة طبيعية
   مصرية #c68642 وشعر داكن وخدان ورديان وعينان
   واسعتان تنظران للبطل وحاجبان مرفوعان، بالونة
   كلام «دي مفاجأة ليك!» من الصاحب، نجوم وقلوب
   خفيفة وبريق حول الهدية، وكفنا المفتوحة بأصابع
   واضحة مرفوعة تقدم الهدية تنبض بإيقاع مفاجأة
   6.5 مميز عدديًا عن احتفال r212 (7.5) وشكر r211
   (4.9) وزيارة r210 (5.1) وغير مستخدم في أي
   Math.sin(t*6.5) سابق) — تلقائيًا فقط عند طلب
   صريح (فاجئ صاحبك، فاجئي صاحبتك، فاجئ زميلك/
   صديقك، فاجئي زميلتك/صديقتك، فاجئوا بعض/أصحابكم)
   في نافذة 0.45ث–4.2ث بشدة تصعد/تهدأ بنعومة.
   سرد «فاجأ سليم صاحبه أمس» وسؤال «هل فاجأت
   صاحبك؟» و«المفاجأة» المجردة و«الهدية» المجردة
   و«احتفل مع صاحبك» و«اشكر صاحبك» لا تُحتسب لها؛
   بحث grep أكد أن «فاجئ» كأمر مستقل غير موجودة
   أصلًا في الملف قبل هذه الجولة (فقط «المفاجئ/
   متفاجئ»)، و«مفاجأة» المجردة عند دهشة r101
   فلا تلتقط عباراتها — فلا تنازل (yield) احتاجته.
   أي إيماءة صريحة لا تُمس، وتقليل الحركة يلغيها،
   وكل الإيماءات السابقة حتى «احتفل مع صاحبك»
   تغلبها، وهي تغلب «يلا بينا»، وخارج النافذة
   صفر كامل فلا يتغير جسم أي مشهد قديم. اليد على
   جهة الذراع فتتبعها الذراع المفصلية عبر
   gestureFor44 نفسها، وحتمية من p والمدة. حفظ
   حرّك لا يُمس. */
function surprisefriendAt213(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var st=/(فاجئ صاحبك|فاجئي صاحبتك|فاجئ زميلك|فاجئي زميلتك|فاجئ صديقك|فاجئي صديقتك|فاجئوا بعض|فاجئوا أصحابكم)/.test(txt);
 if(!st)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 214: إيماءة «غنّي مع صاحبك» (صاحب بقميص
   زمردي #059669 — لون غير مستخدم سابقًا في أي
   موضع بالملف، فليس من قمصان الأصدقاء السابقين —
   يمسك ميكروفونًا قرب فمه المفتوح يغني ويرفع يده
   الأخرى تتمايل مع الإيقاع، وجه فرحان بعينين
   مغمضتين سعادة بشرة طبيعية مصرية #c68642 وشعر
   داكن وخدان ورديان وحاجبان مرفوعان، بالونة كلام
   «يلا نغنّي سوا!» من الصاحب، نوتات موسيقية ملونة
   ونجوم وقلوب خفيفة حوله، وكفنا المفتوحة بأصابع
   واضحة مرفوعة تتمايل كقائد فرقة بإيقاع غناء 5.7
   مميز عدديًا عن مفاجأة r213 (6.5) واحتفال r212
   (7.5) وشكر r211 (4.9) وزيارة r210 (5.1) وغير
   مستخدم في أي Math.sin(t*5.7) سابق) — تلقائيًا
   فقط عند طلب صريح (غنّي مع صاحبك/صاحبتك/زميلك/
   زميلتك/صديقك/صديقتك، غنّوا مع بعض/أصحابكم)
   في نافذة 0.45ث–4.2ث بشدة تصعد/تهدأ بنعومة.
   سرد «غنّى سليم مع صاحبه أمس» وسؤال «هل غنّيت
   مع صاحبك؟» و«الغناء» المجرد و«أغنية» المجردة
   و«احتفل مع صاحبك» و«فاجئ صاحبك» لا تُحتسب لها؛
   بحث grep أكد أن عبارات «غنّي مع صاحبك» غير
   موجودة أصلًا في الملف قبل هذه الجولة، وإيماءة
   رقص r147 تلتقط «غني معايا/نغني» فقط فلا تلتقط
   عباراتها — فلا تنازل (yield) احتاجته. أي إيماءة
   صريحة لا تُمس، وتقليل الحركة يلغيها، وكل
   الإيماءات السابقة حتى «فاجئ صاحبك» تغلبها، وهي
   تغلب «يلا بينا»، وخارج النافذة صفر كامل فلا
   يتغير جسم أي مشهد قديم. اليد على جهة الذراع
   فتتبعها الذراع المفصلية عبر gestureFor44 نفسها،
   وحتمية من p والمدة. حفظ حرّك لا يُمس. */
function singfriendAt214(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var st=/(غنّي مع صاحبك|غنّي مع صاحبتك|غنّي مع زميلك|غنّي مع زميلتك|غنّي مع صديقك|غنّي مع صديقتك|غنّوا مع بعض|غنّوا مع أصحابكم)/.test(txt);
 if(!st)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 215: إيماءة «ارسم مع صاحبك» (صاحب بقميص
   أصفر غامق #a16207 — لون غير مستخدم سابقًا في أي
   موضع بالملف، فليس من قمصان الأصدقاء السابقين —
   يمسك فرشة يرسم بها بيتًا وشمسًا على لوحة على
   حامل ويمسك باليتة ألوان بيده الأخرى، وجه فرحان
   مركز بعينين مفتوحتين بشرة طبيعية مصرية #c68642
   وشعر داكن وخدان ورديان وحاجبان مرفوعان، بالونة
   كلام «يلا نرسم سوا!» من الصاحب، بقع ألوان
   ونجوم وقلوب خفيفة حوله، وكفنا المفتوحة بأصابع
   واضحة مرفوعة تتمايل كفرشة بإيقاع رسم 5.9 مميز
   عدديًا عن غناء r214 (5.7) ومفاجأة r213 (6.5)
   واحتفال r212 (7.5) وغير مستخدم في أي
   Math.sin(t*5.9) سابق) — تلقائيًا فقط عند طلب
   صريح (ارسم مع صاحبك/صاحبتك/زميلك/زميلتك/صديقك/
   صديقتك، ارسموا مع بعض/أصحابكم) في نافذة
   0.45ث–4.2ث بشدة تصعد/تهدأ بنعومة. سرد «رسم
   سليم مع صاحبه أمس» وسؤال «هل رسمت مع صاحبك؟»
   و«الرسم» المجرد و«لوحة» المجردة و«غنّي مع
   صاحبك» و«فاجئ صاحبك» لا تُحتسب لها؛ بحث grep
   أكد أن عبارات «ارسم مع صاحبك» غير موجودة أصلًا
   في الملف قبل هذه الجولة، وإيماءة رسم r153 كانت
   تلتقط «ارسم» المجردة فأضيف لها تنازل (yield)
   صريح لعبارات الصداقة فقط وبقي «ارسم» المفرد
   لها كما هو. أي إيماءة صريحة لا تُمس، وتقليل
   الحركة يلغيها، وكل الإيماءات السابقة حتى
   «غنّي مع صاحبك» تغلبها، وهي تغلب «يلا بينا»،
   وخارج النافذة صفر كامل فلا يتغير جسم أي مشهد
   قديم. اليد على جهة الذراع فتتبعها الذراع
   المفصلية عبر gestureFor44 نفسها، وحتمية من p
   والمدة. حفظ حرّك لا يُمس. */
function drawfriendAt215(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var st=/(ارسم مع صاحبك|ارسم مع صاحبتك|ارسم مع زميلك|ارسم مع زميلتك|ارسم مع صديقك|ارسم مع صديقتك|ارسموا مع بعض|ارسموا مع أصحابكم)/.test(txt);
 if(!st)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 216: إيماءة «اقرأ مع صاحبك» (صاحب بقميص
   فوشيا غامق #86198f — لون غير مستخدم سابقًا في أي
   موضع بالملف، فليس من قمصان الأصدقاء السابقين —
   يمسك مع البطل كتابًا مفتوحًا كبيرًا بصفحتين
   وسطور ورسمة نجمة وشريط علامة أحمر ويشير بإصبعه
   إلى سطر، وجه فرحان مركّز بعينين مفتوحتين تنظران
   للكتاب بشرة طبيعية مصرية #c68642 وشعر داكن وخدان
   ورديان وحاجبان مرفوعان، بالونة كلام «يلا نقرا
   سوا!» من الصاحب، نجوم معرفة وقلوب خفيفة حول
   الكتاب، وكفنا المفتوحة بأصابع واضحة مرفوعة
   تتمايل بهدوء كأنها تتبع السطور بإيقاع قراءة
   4.7 مميز عدديًا عن رسم r215 (5.9) وغناء r214
   (5.7) ومفاجأة r213 (6.5) وغير مستخدم في أي
   Math.sin(t*4.7) سابق) — تلقائيًا فقط عند طلب
   صريح (اقرأ مع صاحبك/صاحبتك/زميلك/زميلتك/صديقك/
   صديقتك، اقرأوا مع بعض/أصحابكم) في نافذة
   0.45ث–4.2ث بشدة تصعد/تهدأ بنعومة. سرد «قرأ
   سليم مع صاحبه أمس» وسؤال «هل قرأت مع صاحبك؟»
   و«القراءة» المجردة و«كتاب» المجرد و«ارسم مع
   صاحبك» و«غنّي مع صاحبك» لا تُحتسب لها؛ بحث grep
   أكد أن عبارات «اقرأ مع صاحبك» غير موجودة أصلًا
   في الملف قبل هذه الجولة، وإيماءة قراءة r148
   كانت تلتقط «اقرأ» المجردة فأضيف لها تنازل
   (yield) صريح لعبارات الصداقة فقط وبقي «اقرأ»
   المفرد لها كما هو. أي إيماءة صريحة لا تُمس،
   وتقليل الحركة يلغيها، وكل الإيماءات السابقة
   حتى «ارسم مع صاحبك» تغلبها، وهي تغلب «يلا
   بينا»، وخارج النافذة صفر كامل فلا يتغير جسم أي
   مشهد قديم. اليد على جهة الذراع فتتبعها الذراع
   المفصلية عبر gestureFor44 نفسها، وحتمية من p
   والمدة. حفظ حرّك لا يُمس. */
function readfriendAt216(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var st=/(اقرأ مع صاحبك|اقرأ مع صاحبتك|اقرأ مع زميلك|اقرأ مع زميلتك|اقرأ مع صديقك|اقرأ مع صديقتك|اقرأوا مع بعض|اقرأوا مع أصحابكم)/.test(txt);
 if(!st)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 217: إيماءة «اطبخ مع صاحبك» (صاحب بقميص
   عنابي غامق #500724 — لون غير مستخدم سابقًا في أي
   موضع بالملف، فليس من قمصان الأصدقاء السابقين —
   يقف بجوار حلة طبخ كبيرة على موقد بشعلة، يقلّب
   بملعقة خشبية، بخار يتصاعد من الحلة، خضار وطماطم
   وجزر بجوار الحلة، وجه فرحان بعينين مفتوحتين
   بشرة طبيعية مصرية #c68642 وشعر داكن وخدان
   ورديان وحاجبان مرفوعان، بالونة كلام «يلا نطبخ
   سوا!» من الصاحب، قلوب ونجوم خفيفة، وكفنا
   المفتوحة بأصابع واضحة تتمايل بإيقاع تقليب
   Math.sin(t*6.1) غير مستخدم سابقًا ومميز عدديًا
   عن قراءة r216 (4.7) ورسم r215 (5.9) وغناء r214
   (5.7)) — تلقائيًا فقط عند طلب صريح (اطبخ مع
   صاحبك/صاحبتك/زميلك/زميلتك/صديقك/صديقتك، اطبخوا
   مع بعض/أصحابكم) في نافذة 0.45ث–4.2ث بشدة
   تصعد/تهدأ بنعومة smoothstep. سرد «طبخ سليم مع
   صاحبه أمس» وسؤال «هل طبخت مع صاحبك؟» و«الطبخ»
   المجردة و«حلة» المجردة و«اقرأ مع صاحبك» و«ارسم
   مع صاحبك» و«غنّي مع صاحبك» لا تُحتسب لها؛ بحث
   grep أكد أن لا إيماءة سابقة تلتقط «اطبخ» المجردة
   (أنماط hungry/eat/dinner بلا طبخ/اطبخ/حلة) فلم
   يلزم تنازل yield. أي إيماءة صريحة لا تُمس،
   وتقليل الحركة يلغيها، وكل الإيماءات السابقة
   حتى «اقرأ مع صاحبك» تغلبها، وهي تغلب «يلا
   بينا»، وخارج النافذة صفر كامل فلا يتغير جسم أي
   مشهد قديم. اليد على جهة الذراع فتتبعها الذراع
   المفصلية عبر gestureFor44 نفسها، وحتمية من p
   والمدة. حفظ حرّك لا يُمس. */
function cookfriendAt217(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var st=/(اطبخ مع صاحبك|اطبخ مع صاحبتك|اطبخ مع زميلك|اطبخ مع زميلتك|اطبخ مع صديقك|اطبخ مع صديقتك|اطبخوا مع بعض|اطبخوا مع أصحابكم)/.test(txt);
 if(!st)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 218: إيماءة «ازرع مع صاحبك» (صاحب بقميص
   زيتوني غامق #556b2f — لون غير مستخدم سابقًا في
   أي موضع بالملف، فليس من قمصان الأصدقاء السابقين
   ولا قميص «زار صاحبك» الزيتوني #3f6212 — يقف
   بجوار أصيص فخاري فيه تربة وشتلة خضراء بأوراق
   ووردة وردية، يمسك إبريق سقي ويسقي الشتلة
   بقطرات ماء زرقاء، بذور وأداة حفر صغيرة بجوار
   الأصيص، شمس صغيرة ونجوم وقلوب خفيفة، وجه
   فرحان بعينين مفتوحتين بشرة طبيعية مصرية
   #c68642 وشعر داكن وخدان ورديان وحاجبان مرفوعان
   وفم مبتسم، بالونة كلام «يلا نزرع سوا!» من
   الصاحب، وكفنا المفتوحة بأصابع واضحة تتمايل
   بإيقاع سقي Math.sin(t*5.5) غير مستخدم سابقًا
   في أي موضع بالملف ومميز عدديًا عن طبخ r217
   (6.1) وقراءة r216 (4.7) ورسم r215 (5.9) وغناء
   r214 (5.7)) — تلقائيًا فقط عند طلب صريح (ازرع
   مع صاحبك/صاحبتك/زميلك/زميلتك/صديقك/صديقتك،
   ازرعوا مع بعض/أصحابكم) في نافذة 0.45ث–4.2ث
   بشدة تصعد/تهدأ بنعومة smoothstep. سرد «زرع
   سليم مع صاحبه أمس» وسؤال «هل زرعت مع صاحبك؟»
   و«الزرع» المجردة و«ازرع» المجردة و«شتلة»
   المجردة و«اطبخ مع صاحبك» و«اقرأ مع صاحبك»
   و«ارسم مع صاحبك» و«غنّي مع صاحبك» لا تُحتسب
   لها؛ بحث grep أكد أن لا إيماءة سابقة تلتقط
   «ازرع» المجردة (لا زرع/ازرع/شتلة في أي نمط
   إيماءة، فقط «مزرعة» اسم خلفية) فلم يلزم تنازل
   yield. أي إيماءة صريحة لا تُمس، وتقليل الحركة
   يلغيها، وكل الإيماءات السابقة حتى «اطبخ مع
   صاحبك» تغلبها، وهي تغلب «يلا بينا»، وخارج
   النافذة صفر كامل فلا يتغير جسم أي مشهد قديم.
   اليد على جهة الذراع فتتبعها الذراع المفصلية
   عبر gestureFor44 نفسها، وحتمية من p والمدة.
   حفظ حرّك لا يُمس. */
function plantfriendAt218(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var st=/(ازرع مع صاحبك|ازرع مع صاحبتك|ازرع مع زميلك|ازرع مع زميلتك|ازرع مع صديقك|ازرع مع صديقتك|ازرعوا مع بعض|ازرعوا مع أصحابكم)/.test(txt);
 if(!st)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 219: إيماءة «ذاكر مع صاحبك» (صاحب بقميص
   أخضر مزرق غامق #115e59 — لون غير مستخدم سابقًا
   في أي موضع بالملف، فليس من قمصان الأصدقاء
   السابقين — يقف بجوار مكتب عليه كتاب مفتوح
   بصفحتين وكراسة مسطرة وقلم ومصباح مكتب مضيء
   بهالة نور وساعة منبه، وجه فرحان بعينين
   مفتوحتين بشرة طبيعية مصرية #c68642 وشعر داكن
   وخدان ورديان وحاجبان مرفوعان وفم مبتسم، بالونة
   كلام «يلا نذاكر سوا!» من الصاحب، وكفنا المفتوحة
   بأصابع واضحة تتمايل بإيقاع مذاكرة Math.sin(t*6.3)
   غير مستخدم سابقًا في أي موضع بالملف ومميز
   عدديًا عن زرع r218 (5.5) وطبخ r217 (6.1) وقراءة
   r216 (4.7) ورسم r215 (5.9) وغناء r214 (5.7)) —
   تلقائيًا فقط عند طلب صريح (ذاكر/ذاكري مع
   صاحبك/صاحبتك/زميلك/زميلتك/صديقك/صديقتك، ذاكروا
   مع بعض/أصحابكم) في نافذة 0.45ث–4.2ث بشدة
   تصعد/تهدأ بنعومة smoothstep. سرد «ذاكر سليم مع
   صاحبه أمس» وسؤال «هل ذاكرت مع صاحبك؟» و«ذاكر»
   المجردة و«المذاكرة» المجردة و«ازرع/اطبخ/اقرأ/
   ارسم/غنّي مع صاحبك» لا تُحتسب لها؛ بحث grep
   أكد أن «ذاكر» ترد مرة واحدة في الملف داخل
   «ذاكرة الموبايل» في تعليق فقط، فلا إيماءة سابقة
   تلتقط الصيغة المجردة ولم يلزم تنازل yield. أي
   إيماءة صريحة لا تُمس، وتقليل الحركة يلغيها،
   وكل الإيماءات السابقة حتى «ازرع مع صاحبك»
   تغلبها، وهي تغلب «يلا بينا»، وخارج النافذة صفر
   كامل فلا يتغير جسم أي مشهد قديم. اليد على جهة
   الذراع فتتبعها الذراع المفصلية عبر gestureFor44
   نفسها، وحتمية من p والمدة. حفظ حرّك لا يُمس. */
function studyfriendAt219(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var st=/(ذاكر مع صاحبك|ذاكري مع صاحبك|ذاكر مع صاحبتك|ذاكري مع صاحبتك|ذاكر مع زميلك|ذاكري مع زميلك|ذاكر مع زميلتك|ذاكري مع زميلتك|ذاكر مع صديقك|ذاكري مع صديقك|ذاكر مع صديقتك|ذاكري مع صديقتك|ذاكروا مع بعض|ذاكروا مع أصحابكم)/.test(txt);
 if(!st)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 220: إيماءة «اركب عجلة مع صاحبك» (صاحب بقميص
   وردي غامق #9d174d — لون غير مستخدم سابقًا في أي
   موضع بالملف، فليس من قمصان الأصدقاء السابقين —
   يقف بجوار عجلة بعجلتين بسلوك وهيكل ومقعد
   وجيدون وسلة أمامية فيها ورد، لابس خوذة صفراء
   ويمسك الجيدون، وجه فرحان بعينين مفتوحتين بشرة
   طبيعية مصرية #c68642 وشعر داكن وخدان ورديان
   وحاجبان مرفوعان وفم مبتسم، طريق بخطوط متقطعة
   وشمس صغيرة، بالونة كلام «يلا نركب عجلة!» من
   الصاحب، وكفنا المفتوحة بأصابع واضحة تتمايل
   بإيقاع بدّال Math.sin(t*7.1) غير مستخدم سابقًا
   في أي موضع بالملف ومميز عدديًا عن مذاكرة r219
   (6.3) وزرع r218 (5.5) وطبخ r217 (6.1)) —
   تلقائيًا فقط عند طلب صريح (اركب/اركبي عجلة مع
   صاحبك/صاحبتك/زميلك/زميلتك/صديقك/صديقتك، اركبوا
   عجلة مع بعض/أصحابكم) في نافذة 0.45ث–4.2ث بشدة
   تصعد/تهدأ بنعومة smoothstep. سرد «ركب سليم عجلة
   مع صاحبه أمس» وسؤال «هل ركبت عجلة مع صاحبك؟»
   و«اركب عجلة» المجردة و«العجلة» المجردة و«اركب
   الأتوبيس» و«ذاكر/ازرع/اطبخ/اقرأ/ارسم/غنّي مع
   صاحبك» لا تُحتسب لها؛ بحث grep أكد أن «عجلة» لا
   ترد في الملف أصلًا وأن «اركب» ترد فقط في «اركب
   الأتوبيس» فلا إيماءة سابقة تلتقط الصيغة ولم يلزم
   تنازل yield. أي إيماءة صريحة لا تُمس، وتقليل
   الحركة يلغيها، وكل الإيماءات السابقة حتى «ذاكر
   مع صاحبك» تغلبها، وهي تغلب «يلا بينا»، وخارج
   النافذة صفر كامل فلا يتغير جسم أي مشهد قديم.
   اليد على جهة الذراع فتتبعها الذراع المفصلية عبر
   gestureFor44 نفسها، وحتمية من p والمدة. حفظ
   حرّك لا يُمس. */
function bikefriendAt220(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var st=/(اركب عجلة مع صاحبك|اركبي عجلة مع صاحبك|اركب عجلة مع صاحبتك|اركبي عجلة مع صاحبتك|اركب عجلة مع زميلك|اركبي عجلة مع زميلك|اركب عجلة مع زميلتك|اركبي عجلة مع زميلتك|اركب عجلة مع صديقك|اركبي عجلة مع صديقك|اركب عجلة مع صديقتك|اركبي عجلة مع صديقتك|اركبوا عجلة مع بعض|اركبوا عجلة مع أصحابكم)/.test(txt);
 if(!st)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 221: إيماءة «اسبح مع صاحبك» (صاحب بقميص
   سماوي غامق #0c4a6e — لون غير مستخدم سابقًا في أي
   موضع بالملف، فليس من قمصان الأصدقاء السابقين —
   يعوم في مسبح بماء أزرق وموجات بيضاء وعوامة
   مخططة حول وسطه وقبعة سباحة ونظارة سباحة على
   جبهته يلوّح بيد ويطرطش بالأخرى، وجه فرحان
   بعينين مفتوحتين بشرة طبيعية مصرية #c68642 وشعر
   داكن وخدان ورديان وحاجبان مرفوعان وفم مبتسم،
   شمس صغيرة بوجه فرحان وكرة شاطئ ملونة وقطرات
   ماء، بالونة كلام «يلا نعوم سوا!» من الصاحب،
   وكفنا المفتوحة بأصابع واضحة تتمايل بإيقاع سباحة
   Math.sin(t*6.8) غير مستخدم سابقًا في أي موضع
   بالملف ومميز عدديًا عن عجلة r220 (7.1) ومذاكرة
   r219 (6.3) وزرع r218 (5.5)) — تلقائيًا فقط عند
   طلب صريح (اسبح/اسبحي مع صاحبك/صاحبتك/زميلك/
   زميلتك/صديقك/صديقتك، اسبحوا مع بعض/أصحابكم) في
   نافذة 0.45ث–4.2ث بشدة تصعد/تهدأ بنعومة
   smoothstep. سرد «سبح سليم مع صاحبه أمس» وسؤال
   «هل سبحت مع صاحبك؟» و«اسبح» المجردة و«السباحة»
   المجردة و«اركب عجلة/ذاكر/ازرع/اطبخ/اقرأ/ارسم/
   غنّي مع صاحبك» لا تُحتسب لها؛ بحث grep أكد أن
   «اسبح» و«سباحة» و«يعوم» و«عوامة» و«مسبح» لا ترد
   في الملف أصلًا فلا إيماءة سابقة تلتقط الصيغة ولم
   يلزم تنازل yield. أي إيماءة صريحة لا تُمس،
   وتقليل الحركة يلغيها، وكل الإيماءات السابقة حتى
   «اركب عجلة مع صاحبك» تغلبها، وهي تغلب «يلا
   بينا»، وخارج النافذة صفر كامل فلا يتغير جسم أي
   مشهد قديم. اليد على جهة الذراع فتتبعها الذراع
   المفصلية عبر gestureFor44 نفسها، وحتمية من p
   والمدة. حفظ حرّك لا يُمس. */
function swimfriendAt221(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var st=/(اسبح مع صاحبك|اسبحي مع صاحبك|اسبح مع صاحبتك|اسبحي مع صاحبتك|اسبح مع زميلك|اسبحي مع زميلك|اسبح مع زميلتك|اسبحي مع زميلتك|اسبح مع صديقك|اسبحي مع صديقك|اسبح مع صديقتك|اسبحي مع صديقتك|اسبحوا مع بعض|اسبحوا مع أصحابكم)/.test(txt);
 if(!st)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 222: إيماءة «العب شطرنج مع صاحبك» (صاحب
   بقميص أخضر ليموني غامق #4d7c0f — لون غير مستخدم
   سابقًا في أي موضع بالملف، فليس من قمصان الأصدقاء
   السابقين — يقف بجوار رقعة شطرنج خشبية بمربعات
   فاتحة وغامقة وقطع واضحة ملك ووزير وحصان وبيادق
   سوداء وبيضاء، يمد يده يحرّك قطعة بيضاء على
   الرقعة ويرفع يده الأخرى فرحًا، وجه فرحان بعينين
   مفتوحتين بشرة طبيعية مصرية #c68642 وشعر داكن
   وخدان ورديان وحاجبان مرفوعان وفم مبتسم، بالونة
   كلام «دورك يا بطل!» من الصاحب، نجوم وقلوب خفيفة،
   وكفنا المفتوحة بأصابع واضحة تتمايل بإيقاع تفكير
   Math.sin(t*7.4) غير مستخدم سابقًا في أي موضع
   بالملف ومميز عدديًا عن سباحة r221 (6.8) وعجلة
   r220 (7.1) ومذاكرة r219 (6.3) وزرع r218 (5.5)) —
   تلقائيًا فقط عند طلب صريح (العب/العبي شطرنج مع
   صاحبك/صاحبتك/زميلك/زميلتك/صديقك/صديقتك، العبوا
   شطرنج مع بعض/أصحابكم) في نافذة 0.45ث–4.2ث بشدة
   تصعد/تهدأ بنعومة smoothstep. سرد «لعب سليم شطرنج
   مع صاحبه أمس» وسؤال «هل لعبت شطرنج مع صاحبك؟»
   و«شطرنج» المجردة و«العب» المجردة و«العب مع صاحبك»
   و«اسبح/اركب عجلة/ذاكر/ازرع/اطبخ/اقرأ/ارسم/غنّي
   مع صاحبك» لا تُحتسب لها؛ بحث grep أكد أن «شطرنج»
   و«رقعة» لا ترد في الملف أصلًا وأن playfriend
   r201 تشترط «العب مع» مباشرة فلا تلتقط الصيغة ولم
   يلزم تنازل yield. أي إيماءة صريحة لا تُمس،
   وتقليل الحركة يلغيها، وكل الإيماءات السابقة حتى
   «اسبح مع صاحبك» تغلبها، وهي تغلب «يلا بينا»،
   وخارج النافذة صفر كامل فلا يتغير جسم أي مشهد
   قديم. اليد على جهة الذراع فتتبعها الذراع
   المفصلية عبر gestureFor44 نفسها، وحتمية من p
   والمدة. حفظ حرّك لا يُمس. */
function chessfriendAt222(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var st=/(العب شطرنج مع صاحبك|إلعب شطرنج مع صاحبك|العبي شطرنج مع صاحبك|إلعبي شطرنج مع صاحبك|العب شطرنج مع صاحبتك|إلعب شطرنج مع صاحبتك|العبي شطرنج مع صاحبتك|إلعبي شطرنج مع صاحبتك|العب شطرنج مع زميلك|إلعب شطرنج مع زميلك|العبي شطرنج مع زميلك|إلعبي شطرنج مع زميلك|العب شطرنج مع زميلتك|إلعب شطرنج مع زميلتك|العبي شطرنج مع زميلتك|إلعبي شطرنج مع زميلتك|العب شطرنج مع صديقك|إلعب شطرنج مع صديقك|العبي شطرنج مع صديقك|إلعبي شطرنج مع صديقك|العب شطرنج مع صديقتك|إلعب شطرنج مع صديقتك|العبي شطرنج مع صديقتك|إلعبي شطرنج مع صديقتك|العبوا شطرنج مع بعض|إلعبوا شطرنج مع بعض|العبوا شطرنج مع أصحابكم|إلعبوا شطرنج مع أصحابكم)/.test(txt);
 if(!st)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 223: إيماءة «العب دومينو مع صاحبك» (صاحب
   بقميص بني ذهبي غامق #854d0e — لون غير مستخدم
   سابقًا في أي موضع بالملف، فليس من قمصان الأصدقاء
   السابقين — يقف بجوار طاولة خشبية عليها سلسلة
   قطع دومينو بيضاء بنقاط سوداء وخط منتصف وقطعة
   مزدوجة واقفة، يمد يده يضع قطعة جديدة في نهاية
   السلسلة ويرفع يده الأخرى فرحًا، وجه فرحان بعينين
   مفتوحتين بشرة طبيعية مصرية #c68642 وشعر داكن
   وخدان ورديان وحاجبان مرفوعان وفم مبتسم، بالونة
   كلام «قفلت اللعبة!» من الصاحب، نجوم وقلوب خفيفة،
   وكفنا المفتوحة بأصابع واضحة تتمايل بإيقاع وضع
   Math.sin(t*7.6) غير مستخدم سابقًا في أي موضع
   بالملف ومميز عدديًا عن شطرنج r222 (7.4) وسباحة
   r221 (6.8) وعجلة r220 (7.1)) — تلقائيًا فقط عند
   طلب صريح (العب/العبي دومينو مع
   صاحبك/صاحبتك/زميلك/زميلتك/صديقك/صديقتك، العبوا
   دومينو مع بعض/أصحابكم) في نافذة 0.45ث–4.2ث بشدة
   تصعد/تهدأ بنعومة smoothstep. سرد «لعب سليم دومينو
   مع صاحبه أمس» وسؤال «هل لعبت دومينو مع صاحبك؟»
   و«دومينو» المجردة و«العب» المجردة و«العب مع
   صاحبك» و«العب شطرنج/اسبح/اركب عجلة/ذاكر/ازرع/
   اطبخ/اقرأ/ارسم/غنّي مع صاحبك» لا تُحتسب لها؛ بحث
   grep أكد أن «دومينو» لا ترد في الملف أصلًا وأن
   playfriend r201 تشترط «العب مع» مباشرة فلا تلتقط
   الصيغة ولم يلزم تنازل yield (و«العب كورة مع
   صاحبك» رُفضت لأن ball r149 تلتقط «العب كورة»
   أصلًا). أي إيماءة صريحة لا تُمس، وتقليل الحركة
   يلغيها، وكل الإيماءات السابقة حتى «العب شطرنج مع
   صاحبك» تغلبها، وهي تغلب «يلا بينا»، وخارج
   النافذة صفر كامل فلا يتغير جسم أي مشهد قديم.
   اليد على جهة الذراع فتتبعها الذراع المفصلية عبر
   gestureFor44 نفسها، وحتمية من p والمدة. حفظ حرّك
   لا يُمس. */
function dominofriendAt223(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var st=/(العب دومينو مع صاحبك|إلعب دومينو مع صاحبك|العبي دومينو مع صاحبك|إلعبي دومينو مع صاحبك|العب دومينو مع صاحبتك|إلعب دومينو مع صاحبتك|العبي دومينو مع صاحبتك|إلعبي دومينو مع صاحبتك|العب دومينو مع زميلك|إلعب دومينو مع زميلك|العبي دومينو مع زميلك|إلعبي دومينو مع زميلك|العب دومينو مع زميلتك|إلعب دومينو مع زميلتك|العبي دومينو مع زميلتك|إلعبي دومينو مع زميلتك|العب دومينو مع صديقك|إلعب دومينو مع صديقك|العبي دومينو مع صديقك|إلعبي دومينو مع صديقك|العب دومينو مع صديقتك|إلعب دومينو مع صديقتك|العبي دومينو مع صديقتك|إلعبي دومينو مع صديقتك|العبوا دومينو مع بعض|إلعبوا دومينو مع بعض|العبوا دومينو مع أصحابكم|إلعبوا دومينو مع أصحابكم)/.test(txt);
 if(!st)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 224: إيماءة «العب بازل مع صاحبك» (صاحب
   بقميص أخضر مزرقّ داكن جدًا #042f2e — لون غير
   مستخدم سابقًا في أي موضع بالملف، فليس من قمصان
   الأصدقاء السابقين — يقف بجوار طاولة خشبية عليها
   لوحة بازل بقطع ملونة متراكبة بنتوءات وتجاويف
   ومكان فارغ أخير، يمد يده يركّب القطعة الأخيرة
   الوردية في مكانها ويرفع يده الأخرى فرحًا، وجه
   فرحان بعينين مفتوحتين بشرة طبيعية مصرية #c68642
   وشعر داكن وخدان ورديان وحاجبان مرفوعان وفم
   مبتسم، بالونة كلام «آخر قطعة!» من الصاحب، نجوم
   وقلوب خفيفة، وكفنا المفتوحة بأصابع واضحة تتمايل
   بإيقاع تركيب Math.sin(t*7.8) غير مستخدم سابقًا
   في أي موضع بالملف ومميز عدديًا عن دومينو r223
   (7.6) وشطرنج r222 (7.4) وسباحة r221 (6.8)) —
   تلقائيًا فقط عند طلب صريح (العب/العبي بازل مع
   صاحبك/صاحبتك/زميلك/زميلتك/صديقك/صديقتك، العبوا
   بازل مع بعض/أصحابكم) في نافذة 0.45ث–4.2ث بشدة
   تصعد/تهدأ بنعومة smoothstep. سرد «لعب سليم بازل
   مع صاحبه أمس» وسؤال «هل لعبت بازل مع صاحبك؟»
   و«بازل» المجردة و«العب» المجردة و«العب مع
   صاحبك» و«العب دومينو/العب شطرنج/اسبح/اركب
   عجلة/ذاكر/ازرع/اطبخ/اقرأ/ارسم/غنّي مع صاحبك» لا
   تُحتسب لها؛ بحث grep أكد أن «بازل» لا ترد في
   الملف أصلًا وأن playfriend r201 تشترط «العب مع»
   مباشرة فلا تلتقط الصيغة ولم يلزم تنازل yield. أي
   إيماءة صريحة لا تُمس، وتقليل الحركة يلغيها، وكل
   الإيماءات السابقة حتى «العب دومينو مع صاحبك»
   تغلبها، وهي تغلب «يلا بينا»، وخارج النافذة صفر
   كامل فلا يتغير جسم أي مشهد قديم. اليد على جهة
   الذراع فتتبعها الذراع المفصلية عبر gestureFor44
   نفسها، وحتمية من p والمدة. حفظ حرّك لا يُمس. */
function puzzlefriendAt224(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var st=/(العب بازل مع صاحبك|إلعب بازل مع صاحبك|العبي بازل مع صاحبك|إلعبي بازل مع صاحبك|العب بازل مع صاحبتك|إلعب بازل مع صاحبتك|العبي بازل مع صاحبتك|إلعبي بازل مع صاحبتك|العب بازل مع زميلك|إلعب بازل مع زميلك|العبي بازل مع زميلك|إلعبي بازل مع زميلك|العب بازل مع زميلتك|إلعب بازل مع زميلتك|العبي بازل مع زميلتك|إلعبي بازل مع زميلتك|العب بازل مع صديقك|إلعب بازل مع صديقك|العبي بازل مع صديقك|إلعبي بازل مع صديقك|العب بازل مع صديقتك|إلعب بازل مع صديقتك|العبي بازل مع صديقتك|إلعبي بازل مع صديقتك|العبوا بازل مع بعض|إلعبوا بازل مع بعض|العبوا بازل مع أصحابكم|إلعبوا بازل مع أصحابكم)/.test(txt);
 if(!st)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 225: إيماءة «اتفرج على فيلم مع صاحبك» (صاحب
   بقميص أحمر داكن جدًا #450a0a — لون غير مستخدم
   سابقًا في أي موضع بالملف، فليس من قمصان الأصدقاء
   السابقين — يجلس بجوار شاشة سينما كبيرة عليها
   مثلث تشغيل ونجوم وشريط فيلم، يمسك علبة فشار
   حمراء وبيضاء ويرفع يده الأخرى فرحًا، وجه فرحان
   بعينين مفتوحتين بشرة طبيعية مصرية #c68642 وشعر
   داكن وخدان ورديان وحاجبان مرفوعان وفم مبتسم،
   بالونة كلام «الفيلم بدأ!» من الصاحب، نجوم وقلوب
   خفيفة، وكفنا المفتوحة بأصابع واضحة تتمايل بإيقاع
   مشاهدة Math.sin(t*8.0) غير مستخدم سابقًا في أي
   موضع بالملف ومميز عدديًا عن بازل r224 (7.8)
   ودومينو r223 (7.6) وشطرنج r222 (7.4)) — تلقائيًا
   فقط عند طلب صريح (اتفرج/اتفرجي على فيلم مع
   صاحبك/صاحبتك/زميلك/زميلتك/صديقك/صديقتك، اتفرجوا
   على فيلم مع بعض/أصحابكم) في نافذة 0.45ث–4.2ث
   بشدة تصعد/تهدأ بنعومة smoothstep. سرد «اتفرج
   سليم على فيلم مع صاحبه أمس» وسؤال «هل اتفرجت على
   فيلم مع صاحبك؟» و«فيلم» المجردة و«اتفرج» المجردة
   و«العب بازل/العب دومينو/العب شطرنج/اسبح/اركب
   عجلة/ذاكر/ازرع/اطبخ/اقرأ/ارسم/غنّي مع صاحبك» لا
   تُحتسب لها؛ بحث grep أكد أن «فيلم» و«اتفرج» لا
   تردان في الملف أصلًا فلا تعارض ولم يلزم تنازل
   yield. أي إيماءة صريحة لا تُمس، وتقليل الحركة
   يلغيها، وكل الإيماءات السابقة حتى «العب بازل مع
   صاحبك» تغلبها، وهي تغلب «يلا بينا»، وخارج
   النافذة صفر كامل فلا يتغير جسم أي مشهد قديم.
   اليد على جهة الذراع فتتبعها الذراع المفصلية عبر
   gestureFor44 نفسها، وحتمية من p والمدة. حفظ
   حرّك لا يُمس. */
function moviefriendAt225(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var st=/(اتفرج على فيلم مع صاحبك|إتفرج على فيلم مع صاحبك|اتفرجي على فيلم مع صاحبك|إتفرجي على فيلم مع صاحبك|اتفرج على فيلم مع صاحبتك|إتفرج على فيلم مع صاحبتك|اتفرجي على فيلم مع صاحبتك|إتفرجي على فيلم مع صاحبتك|اتفرج على فيلم مع زميلك|إتفرج على فيلم مع زميلك|اتفرجي على فيلم مع زميلك|إتفرجي على فيلم مع زميلك|اتفرج على فيلم مع زميلتك|إتفرج على فيلم مع زميلتك|اتفرجي على فيلم مع زميلتك|إتفرجي على فيلم مع زميلتك|اتفرج على فيلم مع صديقك|إتفرج على فيلم مع صديقك|اتفرجي على فيلم مع صديقك|إتفرجي على فيلم مع صديقك|اتفرج على فيلم مع صديقتك|إتفرج على فيلم مع صديقتك|اتفرجي على فيلم مع صديقتك|إتفرجي على فيلم مع صديقتك|اتفرجوا على فيلم مع بعض|إتفرجوا على فيلم مع بعض|اتفرجوا على فيلم مع أصحابكم|إتفرجوا على فيلم مع أصحابكم)/.test(txt);
 if(!st)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 226: إيماءة «اصطاد سمك مع صاحبك» (صاحب
   بقميص سماوي داكن جدًا #083344 — لون غير مستخدم
   سابقًا في أي موضع بالملف، فليس من قمصان الأصدقاء
   السابقين — يقف على رصيف صيد خشبي بجوار ماء أزرق
   بموجات، يمسك صنارة بخيط وخطاف وسمكة فضية معلقة
   في طرفه، ودلو صيد بجوار قدميه فيه سمكة، وجه
   فرحان بعينين مفتوحتين بشرة طبيعية مصرية #c68642
   وشعر داكن وخدان ورديان وحاجبان مرفوعان وفم
   مبتسم، بالونة كلام «اصطدت سمكة!» من الصاحب، نجوم
   وقلوب خفيفة، وكفنا المفتوحة بأصابع واضحة تتمايل
   بإيقاع صيد Math.sin(t*8.3) غير مستخدم سابقًا في
   أي موضع بالملف ومميز عدديًا عن فيلم r225 (8.0)
   وبازل r224 (7.8) وغسل الوجه (8.2)) — تلقائيًا
   فقط عند طلب صريح (اصطاد/اصطادي سمك مع
   صاحبك/صاحبتك/زميلك/زميلتك/صديقك/صديقتك، اصطادوا
   سمك مع بعض/أصحابكم، وبصيغة إصطاد الإملائية) في
   نافذة 0.45ث–4.2ث بشدة تصعد/تهدأ بنعومة
   smoothstep. سرد «اصطاد سليم سمك مع صاحبه أمس»
   وسؤال «هل اصطدت سمك مع صاحبك؟» و«سمك» المجردة
   و«اصطاد» المجردة و«اتفرج على فيلم/العب بازل/العب
   دومينو/العب شطرنج/اسبح/اركب عجلة/ذاكر/ازرع/اطبخ/
   اقرأ/ارسم/غنّي/العب مع صاحبك» لا تُحتسب لها؛ بحث
   grep أكد أن «اصطاد» و«صيد» لا تردان في الملف
   أصلًا وأن «سمك» لا ترد إلا بمعنى السُّمك في
   تعليقين، فلا تعارض ولم يلزم تنازل yield. أي
   إيماءة صريحة لا تُمس، وتقليل الحركة يلغيها، وكل
   الإيماءات السابقة حتى «اتفرج على فيلم مع صاحبك»
   تغلبها، وهي تغلب «يلا بينا»، وخارج النافذة صفر
   كامل فلا يتغير جسم أي مشهد قديم. اليد على جهة
   الذراع فتتبعها الذراع المفصلية عبر gestureFor44
   نفسها، وحتمية من p والمدة. حفظ حرّك لا يُمس. */
function fishingfriendAt226(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var st=/(اصطاد سمك مع صاحبك|إصطاد سمك مع صاحبك|اصطادي سمك مع صاحبك|إصطادي سمك مع صاحبك|اصطاد سمك مع صاحبتك|إصطاد سمك مع صاحبتك|اصطادي سمك مع صاحبتك|إصطادي سمك مع صاحبتك|اصطاد سمك مع زميلك|إصطاد سمك مع زميلك|اصطادي سمك مع زميلك|إصطادي سمك مع زميلك|اصطاد سمك مع زميلتك|إصطاد سمك مع زميلتك|اصطادي سمك مع زميلتك|إصطادي سمك مع زميلتك|اصطاد سمك مع صديقك|إصطاد سمك مع صديقك|اصطادي سمك مع صديقك|إصطادي سمك مع صديقك|اصطاد سمك مع صديقتك|إصطاد سمك مع صديقتك|اصطادي سمك مع صديقتك|إصطادي سمك مع صديقتك|اصطادوا سمك مع بعض|إصطادوا سمك مع بعض|اصطادوا سمك مع أصحابكم|إصطادوا سمك مع أصحابكم)/.test(txt);
 if(!st)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 227: إيماءة «طيّر طيارة ورق مع صاحبك» (صاحب
   بقميص بنفسجي داكن جدًا #2e1065 — لون غير مستخدم
   سابقًا في أي موضع بالملف، فليس من قمصان الأصدقاء
   السابقين — يقف على عشب أخضر يمسك بكرة خيط تصل
   إلى طيارة ورق معيّنة ملونة تطير عاليًا بذيل فيه
   فيونكات، وشمس صغيرة وسحابتان، وجه فرحان بعينين
   مفتوحتين بشرة طبيعية مصرية #c68642 وشعر داكن وخدان
   ورديان وحاجبان مرفوعان وفم مبتسم، بالونة كلام
   «طارت عاليًا!» من الصاحب، نجوم وقلوب خفيفة، وكفنا
   المفتوحة بأصابع واضحة تتمايل بإيقاع طيران
   Math.sin(t*8.4) غير مستخدم سابقًا في أي موضع
   بالملف ومميز عدديًا عن صيد r226 (8.3) وفيلم r225
   (8.0)) — تلقائيًا فقط عند طلب صريح (طيّر/طير/طيّري/
   طيري طيارة ورق مع صاحبك/صاحبتك/زميلك/زميلتك/صديقك/
   صديقتك، طيّروا/طيروا طيارة ورق مع بعض/أصحابكم) في
   نافذة 0.45ث–4.2ث بشدة تصعد/تهدأ بنعومة smoothstep.
   سرد «طيّر سليم طيارة ورق مع صاحبه أمس» وسؤال «هل
   طيّرت طيارة ورق مع صاحبك؟» و«طيارة» المجردة و«طيّر»
   المجردة و«اصطاد سمك/اتفرج على فيلم/العب بازل/العب
   دومينو/العب شطرنج/اسبح/اركب عجلة/ذاكر/ازرع/اطبخ/اقرأ/
   ارسم/غنّي/العب مع صاحبك» لا تُحتسب لها؛ بحث grep أكد
   أن «طيارة ورق» لا ترد في الملف أصلًا فلا تعارض ولم
   يلزم تنازل yield. أي إيماءة صريحة لا تُمس، وتقليل
   الحركة يلغيها، وكل الإيماءات السابقة حتى «اصطاد سمك
   مع صاحبك» تغلبها، وهي تغلب «يلا بينا»، وخارج النافذة
   صفر كامل فلا يتغير جسم أي مشهد قديم. اليد على جهة
   الذراع فتتبعها الذراع المفصلية عبر gestureFor44
   نفسها، وحتمية من p والمدة. حفظ حرّك لا يُمس. */
function kitefriendAt227(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var st=/(طيّر طيارة ورق مع صاحبك|طيّر طيارة ورق مع صاحبتك|طيّر طيارة ورق مع زميلك|طيّر طيارة ورق مع زميلتك|طيّر طيارة ورق مع صديقك|طيّر طيارة ورق مع صديقتك|طير طيارة ورق مع صاحبك|طير طيارة ورق مع صاحبتك|طير طيارة ورق مع زميلك|طير طيارة ورق مع زميلتك|طير طيارة ورق مع صديقك|طير طيارة ورق مع صديقتك|طيّري طيارة ورق مع صاحبك|طيّري طيارة ورق مع صاحبتك|طيّري طيارة ورق مع زميلك|طيّري طيارة ورق مع زميلتك|طيّري طيارة ورق مع صديقك|طيّري طيارة ورق مع صديقتك|طيري طيارة ورق مع صاحبك|طيري طيارة ورق مع صاحبتك|طيري طيارة ورق مع زميلك|طيري طيارة ورق مع زميلتك|طيري طيارة ورق مع صديقك|طيري طيارة ورق مع صديقتك|طيّروا طيارة ورق مع بعض|طيروا طيارة ورق مع بعض|طيّروا طيارة ورق مع أصحابكم|طيروا طيارة ورق مع أصحابكم)/.test(txt);
 if(!st)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 228: إيماءة «ابنِ برج مكعبات مع صاحبك» (صاحب
   بقميص كحلي سماوي داكن جدًا #082f49 — لون غير مستخدم
   سابقًا في أي موضع بالملف، فليس من قمصان الأصدقاء
   السابقين — يقف بجوار برج مكعبات ملونة متراكبة عليها
   نجمة وقلب وحروف، ويمسك بيده المكعب الأخير يضعه فوق
   البرج ويرفع يده الأخرى فرحًا، وجه فرحان بعينين
   مفتوحتين بشرة طبيعية مصرية #c68642 وشعر داكن وخدان
   ورديان وحاجبان مرفوعان وفم مبتسم، بالونة كلام
   «برجنا عالي!» من الصاحب، نجوم وقلوب خفيفة، وكفنا
   المفتوحة بأصابع واضحة تتمايل بإيقاع بناء
   Math.sin(t*8.6) غير مستخدم سابقًا في أي موضع
   بالملف ومميز عدديًا عن طيران r227 (8.4) وصيد r226
   (8.3)؛ ملحوظة: 8.5 مستخدم أصلًا في كتابة r183 فلم
   يُستخدم هنا) — تلقائيًا فقط عند طلب صريح (ابنِ/ابني
   برج مكعبات مع صاحبك/صاحبتك/زميلك/زميلتك/صديقك/
   صديقتك، ابنوا برج مكعبات مع بعض/أصحابكم) في نافذة
   0.45ث–4.2ث بشدة تصعد/تهدأ بنعومة smoothstep.
   سرد «بنى سليم برج مكعبات مع صاحبه أمس» وسؤال «هل
   بنيت برج مكعبات مع صاحبك؟» و«مكعبات» المجردة و«ابنِ»
   المجردة و«طيّر طيارة ورق/اصطاد سمك/اتفرج على فيلم/
   العب بازل/العب دومينو/العب شطرنج/اسبح/اركب عجلة/
   ذاكر/ازرع/اطبخ/اقرأ/ارسم/غنّي/العب مع صاحبك» لا
   تُحتسب لها؛ بحث grep أكد أن «مكعبات» و«برج» لا
   يردان في الملف أصلًا فلا تعارض ولم يلزم تنازل
   yield. أي إيماءة صريحة لا تُمس، وتقليل الحركة
   يلغيها، وكل الإيماءات السابقة حتى «طيّر طيارة ورق
   مع صاحبك» تغلبها، وهي تغلب «يلا بينا»، وخارج
   النافذة صفر كامل فلا يتغير جسم أي مشهد قديم. اليد
   على جهة الذراع فتتبعها الذراع المفصلية عبر
   gestureFor44 نفسها، وحتمية من p والمدة. حفظ حرّك
   لا يُمس. */
function blocksfriendAt228(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var st=/(ابنِ برج مكعبات مع صاحبك|ابنِ برج مكعبات مع صاحبتك|ابنِ برج مكعبات مع زميلك|ابنِ برج مكعبات مع زميلتك|ابنِ برج مكعبات مع صديقك|ابنِ برج مكعبات مع صديقتك|ابني برج مكعبات مع صاحبك|ابني برج مكعبات مع صاحبتك|ابني برج مكعبات مع زميلك|ابني برج مكعبات مع زميلتك|ابني برج مكعبات مع صديقك|ابني برج مكعبات مع صديقتك|ابنوا برج مكعبات مع بعض|ابنوا برج مكعبات مع أصحابكم)/.test(txt);
 if(!st)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 229: إيماءة «اعمل بيت رمل مع صاحبك» (صاحب
   بقميص أخضر داكن #0f5132 — لون غير مستخدم سابقًا في
   أي موضع بالملف، فليس من قمصان الأصدقاء السابقين —
   يقف على رمل الشاطئ بجوار بيت/قلعة رمل بأبراج وعلم
   صغير على القمة وجاروف ودلو رمل، ويمد يده يربّت على
   برج الرمل ويرفع يده الأخرى فرحًا، وجه فرحان بعينين
   مفتوحتين بشرة طبيعية مصرية #c68642 وشعر داكن وخدان
   ورديان وحاجبان مرفوعان وفم مبتسم، بالونة كلام
   «بيتنا الرملي!» من الصاحب، نجوم وقلوب خفيفة، وكفنا
   المفتوحة بأصابع واضحة تتمايل بإيقاع بناء رمل
   Math.sin(t*8.7) غير مستخدم سابقًا في أي موضع
   بالملف ومميز عدديًا عن مكعبات r228 (8.6) وطيران
   r227 (8.4)) — تلقائيًا فقط عند طلب صريح (اعمل/اعملي
   بيت رمل مع صاحبك/صاحبتك/زميلك/زميلتك/صديقك/
   صديقتك، اعملوا بيت رمل مع بعض/أصحابكم) في نافذة
   0.45ث–4.2ث بشدة تصعد/تهدأ بنعومة smoothstep.
   سرد «عمل سليم بيت رمل مع صاحبه أمس» وسؤال «هل عملت
   بيت رمل مع صاحبك؟» و«رمل» المجردة و«اعمل» المجردة
   و«ابنِ برج مكعبات/طيّر طيارة ورق/اصطاد سمك/اتفرج
   على فيلم/العب بازل/العب دومينو/العب شطرنج/اسبح/
   اركب عجلة/ذاكر/ازرع/اطبخ/اقرأ/ارسم/غنّي/العب مع
   صاحبك» لا تُحتسب لها؛ بحث grep أكد أن «رمل» لا يرد
   إلا في قصة مدينة تحت الرمل وتعليق رملية، فلا ينطلق
   التلقائي إلا بالطلب الصريح أعلاه ولم يلزم تنازل
   yield. أي إيماءة صريحة لا تُمس، وتقليل الحركة
   يلغيها، وكل الإيماءات السابقة حتى «ابنِ برج مكعبات
   مع صاحبك» تغلبها، وهي تغلب «يلا بينا»، وخارج
   النافذة صفر كامل فلا يتغير جسم أي مشهد قديم. اليد
   على جهة الذراع فتتبعها الذراع المفصلية عبر
   gestureFor44 نفسها، وحتمية من p والمدة. حفظ حرّك
   لا يُمس. */
function sandfriendAt229(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var st=/(اعمل بيت رمل مع صاحبك|اعمل بيت رمل مع صاحبتك|اعمل بيت رمل مع زميلك|اعمل بيت رمل مع زميلتك|اعمل بيت رمل مع صديقك|اعمل بيت رمل مع صديقتك|اعملي بيت رمل مع صاحبك|اعملي بيت رمل مع صاحبتك|اعملي بيت رمل مع زميلك|اعملي بيت رمل مع زميلتك|اعملي بيت رمل مع صديقك|اعملي بيت رمل مع صديقتك|اعملوا بيت رمل مع بعض|اعملوا بيت رمل مع أصحابكم)/.test(txt);
 if(!st)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 230: إيماءة «العب استغماية مع صاحبك» (صاحب
   بقميص بنفسجي داكن #5b2a86 — لون غير مستخدم سابقًا في
   أي موضع بالملف — يطلّ من وراء جذع شجرة كبيرة بأوراق
   خضراء وشجيرة وآثار أقدام منقطة على عشب وشمس صغيرة،
   يلوّح بيده فرحًا بعدما وجده البطل، وجه فرحان بعينين
   مفتوحتين بشرة طبيعية مصرية #c68642 وشعر داكن وخدان
   ورديان وحاجبان مرفوعان وفم مبتسم، بالونة كلام
   «لقيتك!» من الصاحب، نجوم وقلوب خفيفة، وكفنا المفتوحة
   بأصابع واضحة تتمايل بإيقاع بحث Math.sin(t*8.8) غير
   مستخدم سابقًا في أي موضع بالملف ومميز عدديًا عن رمل
   r229 (8.7) ومكعبات r228 (8.6)) — تلقائيًا فقط عند
   طلب صريح (العب/العبي استغماية مع صاحبك/صاحبتك/
   زميلك/زميلتك/صديقك/صديقتك، العبوا استغماية مع
   بعض/أصحابكم) في نافذة 0.45ث–4.2ث بشدة smoothstep.
   سرد «لعب سليم استغماية مع صاحبه أمس» وسؤال «هل لعبت
   استغماية مع صاحبك؟» و«استغماية» المجردة و«العب»
   المجردة وكل إيماءات الأصدقاء السابقة لا تُحتسب لها؛
   بحث grep أكد أن «استغماية» لا ترد في الملف أصلًا فلا
   تعارض ولم يلزم تنازل yield، و«العب استغماية مع
   صاحبك» لا تلتقطها playfriend (تشترط «العب مع صاحبك»)
   ولا ball (تشترط «العب كورة»). أي إيماءة صريحة لا
   تُمس، وتقليل الحركة يلغيها، وكل الإيماءات السابقة
   حتى «اعمل بيت رمل مع صاحبك» تغلبها، وهي تغلب «يلا
   بينا»، وخارج النافذة صفر كامل. حفظ حرّك لا يُمس. */
function hidefriendAt230(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var st=/(العب استغماية مع صاحبك|العب استغماية مع صاحبتك|العب استغماية مع زميلك|العب استغماية مع زميلتك|العب استغماية مع صديقك|العب استغماية مع صديقتك|إلعب استغماية مع صاحبك|إلعب استغماية مع صاحبتك|العبي استغماية مع صاحبك|العبي استغماية مع صاحبتك|العبي استغماية مع زميلك|العبي استغماية مع زميلتك|العبي استغماية مع صديقك|العبي استغماية مع صديقتك|إلعبي استغماية مع صاحبك|إلعبي استغماية مع صاحبتك|العبوا استغماية مع بعض|العبوا استغماية مع أصحابكم|إلعبوا استغماية مع بعض|إلعبوا استغماية مع أصحابكم)/.test(txt);
 if(!st)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
/* جولة 231: إيماءة «العب نط الحبل مع صاحبك» (صاحب
   بقميص عنابي وردي داكن #7c1d3f — لون غير مستخدم سابقًا
   في أي موضع بالملف — ينط في الهواء فوق حبل قفز دوّار
   بمقبضين خشبيين في يديه على عشب حديقة وشمس صغيرة
   بوجه فرحان، وجه فرحان بعينين مفتوحتين بشرة طبيعية
   مصرية #c68642 وشعر داكن وخدان ورديان وحاجبان مرفوعان
   وفم مبتسم، بالونة كلام «نط معايا!» من الصاحب، نجوم
   وقلوب خفيفة، وكفنا المفتوحة بأصابع واضحة تتمايل
   بإيقاع نط Math.sin(t*8.9) غير مستخدم سابقًا في أي
   موضع بالملف ومميز عدديًا عن استغماية r230 (8.8) ورمل
   r229 (8.7)) — تلقائيًا فقط عند طلب صريح (العب/العبي/
   إلعب/إلعبي نط الحبل مع صاحبك/صاحبتك/زميلك/زميلتك/
   صديقك/صديقتك، العبوا/إلعبوا نط الحبل مع بعض/أصحابكم)
   في نافذة 0.45ث–4.2ث بشدة smoothstep. سرد «لعب سليم
   نط الحبل مع صاحبه أمس» وسؤال «هل لعبت نط الحبل مع
   صاحبك؟» و«نط الحبل» المجردة و«العب» المجردة وكل
   إيماءات الأصدقاء السابقة لا تُحتسب لها؛ بحث grep أكد
   أن «حبل» لا يرد في الملف أصلًا فلا تعارض ولم يلزم
   تنازل yield، و«العب نط الحبل مع صاحبك» لا تلتقطها
   playfriend (تشترط «العب مع صاحبك») ولا ball (تشترط
   «العب كورة»). أي إيماءة صريحة لا تُمس، وتقليل الحركة
   يلغيها، وكل الإيماءات السابقة حتى «العب استغماية مع
   صاحبك» تغلبها، وهي تغلب «يلا بينا»، وخارج النافذة
   صفر كامل. حفظ حرّك لا يُمس. */
function ropefriendAt231(sc,p){
 if(reduceMotion||!sc)return 0;
 var dur=+sc.dur;if(!(dur>0))return 0;
 var txt=String(sc.capEff||sc.textEff||sc.text||sc.cap||'');
 var st=/(العب نط الحبل مع صاحبك|العب نط الحبل مع صاحبتك|العب نط الحبل مع زميلك|العب نط الحبل مع زميلتك|العب نط الحبل مع صديقك|العب نط الحبل مع صديقتك|إلعب نط الحبل مع صاحبك|إلعب نط الحبل مع صاحبتك|إلعب نط الحبل مع زميلك|إلعب نط الحبل مع زميلتك|إلعب نط الحبل مع صديقك|إلعب نط الحبل مع صديقتك|العبي نط الحبل مع صاحبك|العبي نط الحبل مع صاحبتك|العبي نط الحبل مع زميلك|العبي نط الحبل مع زميلتك|العبي نط الحبل مع صديقك|العبي نط الحبل مع صديقتك|إلعبي نط الحبل مع صاحبك|إلعبي نط الحبل مع صاحبتك|إلعبي نط الحبل مع زميلك|إلعبي نط الحبل مع زميلتك|إلعبي نط الحبل مع صديقك|إلعبي نط الحبل مع صديقتك|العبوا نط الحبل مع بعض|إلعبوا نط الحبل مع بعض|العبوا نط الحبل مع أصحابكم|إلعبوا نط الحبل مع أصحابكم)/.test(txt);
 if(!st)return 0;
 var local=dur*Math.max(0,Math.min(1,+p||0));
 var start=.45,end=Math.min(4.2,dur-.5);
 if(end<=start+.5||local<=start||local>=end)return 0;
 var k=Math.min((local-start)/.45,(end-local)/.7,1);
 k=Math.max(0,k);return k*k*(3-2*k)}
function gestureFor44(sc,idx,p,total,level){
 var g=sc&&sc.gesture?sc.gesture:'auto';
 if(g!=='auto')return g;
 if(farewellAt98(sc,p)>0)return 'wave';
 if(greetAt99(sc,p)>0)return 'wave';
 if(cryAt110(sc,p)>0)return 'cry';
 if(sadAt102(sc,p)>0)return 'sad';
 if(celebrateAt100(sc,idx,p,total)>0)return 'clap';
 if(winAt111(sc,p)>0)return 'win';
 if(surpriseAt101(sc,p)>0)return 'wow';
 if(fearAt106(sc,p)>0)return 'fear';
 if(laughAt108(sc,p)>0)return 'laugh';
 if(loveAt107(sc,p)>0)return 'love';
 if(duaAt113(sc,p)>0)return 'dua';
 if(stopAt116(sc,p)>0)return 'stop';
 if(salamAt115(sc,p)>0)return 'salam';
 if(hugAt125(sc,p)>0)return 'hug';
 if(sorryAt126(sc,p)>0)return 'sorry';
 if(pleaseAt127(sc,p)>0)return 'please';
 if(bravoAt128(sc,p)>0)return 'bravo';
 if(calmAt129(sc,p)>0)return 'calm';
 if(whisperAt130(sc,p)>0)return 'whisper';
 if(warnAt131(sc,p)>0)return 'warn';
 if(waitAt132(sc,p)>0)return 'wait';
 if(countAt133(sc,p)>0)return 'count';
 if(focusAt135(sc,p)>0)return 'focus';
 if(sleepAt136(sc,p)>0)return 'sleep';
 if(strongAt137(sc,p)>0)return 'strong';
 if(coldAt138(sc,p)>0)return 'cold';
 if(thirstyAt139(sc,p)>0)return 'thirsty';
 if(hungryAt140(sc,p)>0)return 'hungry';
 if(sickAt141(sc,p)>0)return 'sick';
 if(tiredAt142(sc,p)>0)return 'tired';
 if(hotAt143(sc,p)>0)return 'hot';
 if(sleepyAt144(sc,p)>0)return 'sleepy';
 if(makeupAt146(sc,p)>0)return 'makeup';
 if(danceAt147(sc,p)>0)return 'dance';
 if(readAt148(sc,p)>0)return 'read';
 if(ballAt149(sc,p)>0)return 'ball';
 if(paintAt153(sc,p)>0)return 'paint';
 if(washAt154(sc,p)>0)return 'wash';
 if(eatAt155(sc,p)>0)return 'eat';
 if(wakeAt156(sc,p)>0)return 'wake';
 if(brushAt157(sc,p)>0)return 'brush';
 if(dressAt158(sc,p)>0)return 'dress';
 if(bagAt159(sc,p)>0)return 'bag';
 if(busAt160(sc,p)>0)return 'bus';
 if(schoolAt161(sc,p)>0)return 'school';
 if(raiseAt162(sc,p)>0)return 'raise';
 if(writeAt164(sc,p)>0)return 'write';
 if(recessAt165(sc,p)>0)return 'recess';
 if(homeAt166(sc,p)>0)return 'home';
 if(dinnerAt167(sc,p)>0)return 'dinner';
 if(storyAt168(sc,p)>0)return 'story';
 if(pajamaAt169(sc,p)>0)return 'pajama';
 if(lightsAt170(sc,p)>0)return 'lights';
 if(eyesAt171(sc,p)>0)return 'eyes';
 if(openeyesAt172(sc,p)>0)return 'openeyes';
 if(facewashAt173(sc,p)>0)return 'facewash';
 if(hairAt174(sc,p)>0)return 'hair';
 if(shoesAt175(sc,p)>0)return 'shoes';
 if(doorAt176(sc,p)>0)return 'door';
 if(walkAt177(sc,p)>0)return 'walk';
 if(crossAt178(sc,p)>0)return 'cross';
 if(queueAt179(sc,p)>0)return 'queue';
 if(hangbagAt180(sc,p)>0)return 'hangbag';
 if(sitAt181(sc,p)>0)return 'sit';
 if(notebookAt182(sc,p)>0)return 'notebook';
 if(lessonAt183(sc,p)>0)return 'lesson';
 if(reviewAt184(sc,p)>0)return 'review';
 if(solveAt185(sc,p)>0)return 'solve';
 if(openbookAt186(sc,p)>0)return 'openbook';
 if(closebookAt187(sc,p)>0)return 'closebook';
 if(packbookAt188(sc,p)>0)return 'packbook';
 if(wearbagAt189(sc,p)>0)return 'wearbag';
 if(closedoorAt190(sc,p)>0)return 'closedoor';
 if(closewindowAt191(sc,p)>0)return 'closewindow';
 if(eraseboardAt192(sc,p)>0)return 'eraseboard';
 if(distributeAt193(sc,p)>0)return 'distribute';
 if(collectAt194(sc,p)>0)return 'collect';
 if(openbagAt195(sc,p)>0)return 'openbag';
 if(closebagAt196(sc,p)>0)return 'closebag';
 if(leaveclassAt197(sc,p)>0)return 'leaveclass';
 if(waitfriendAt198(sc,p)>0)return 'waitfriend';
 if(holdhandAt199(sc,p)>0)return 'holdhand';
 if(greetfriendAt200(sc,p)>0)return 'greetfriend';
 if(playfriendAt201(sc,p)>0)return 'playfriend';
 if(laughfriendAt202(sc,p)>0)return 'laughfriend';
 if(encouragefriendAt203(sc,p)>0)return 'encouragefriend';
 if(helpfriendAt204(sc,p)>0)return 'helpfriend';
 if(sharefriendAt205(sc,p)>0)return 'sharefriend';
 if(listenfriendAt206(sc,p)>0)return 'listenfriend';
 if(apologizefriendAt207(sc,p)>0)return 'apologizefriend';
 if(farewellfriendAt208(sc,p)>0)return 'farewellfriend';
 if(reconcilefriendAt209(sc,p)>0)return 'reconcilefriend';
 if(visitfriendAt210(sc,p)>0)return 'visitfriend';
 if(thankfriendAt211(sc,p)>0)return 'thankfriend';
 if(celebratefriendAt212(sc,p)>0)return 'celebratefriend';
 if(surprisefriendAt213(sc,p)>0)return 'surprisefriend';
 if(singfriendAt214(sc,p)>0)return 'singfriend';
 if(drawfriendAt215(sc,p)>0)return 'drawfriend';
 if(readfriendAt216(sc,p)>0)return 'readfriend';
 if(cookfriendAt217(sc,p)>0)return 'cookfriend';
 if(plantfriendAt218(sc,p)>0)return 'plantfriend';
 if(studyfriendAt219(sc,p)>0)return 'studyfriend';
 if(bikefriendAt220(sc,p)>0)return 'bikefriend';
 if(swimfriendAt221(sc,p)>0)return 'swimfriend';
 if(chessfriendAt222(sc,p)>0)return 'chessfriend';
 if(dominofriendAt223(sc,p)>0)return 'dominofriend';
 if(puzzlefriendAt224(sc,p)>0)return 'puzzlefriend';
 if(moviefriendAt225(sc,p)>0)return 'moviefriend';
 if(fishingfriendAt226(sc,p)>0)return 'fishingfriend';
 if(kitefriendAt227(sc,p)>0)return 'kitefriend';
 if(blocksfriendAt228(sc,p)>0)return 'blocksfriend';
 if(sandfriendAt229(sc,p)>0)return 'sandfriend';
 if(hidefriendAt230(sc,p)>0)return 'hidefriend';
 if(ropefriendAt231(sc,p)>0)return 'ropefriend';
 if(beckonAt117(sc,p)>0)return 'beckon';
 if(selfAt118(sc,p)>0)return 'self';
 if(listenAt119(sc,p)>0)return 'listen';
 if(okAt120(sc,p)>0)return 'ok';
 if(letsgoAt121(sc,p)>0)return 'letsgo';
 if(nonoAt122(sc,p)>0)return 'nono';
 if(ideaAt123(sc,p)>0)return 'idea';
 if(yawnAt109(sc,p)>0)return 'yawn';
 if(shrugAt112(sc,p)>0)return 'shrug';
 if(angryAt104(sc,p)>0)return 'angry';
 if(thinkAt103(sc,p)>0)return 'think';
 if(idx===0&&p<.6)return 'wave';
 if(idx===total-1&&p>.45)return 'thumb';
 var txt=String((sc&&(sc.capEff||sc.textEff||sc.text))||'');
 if(/[؟?]/.test(txt))return 'point';
 if(/!/.test(txt))return 'thumb';
 return level>.06?'point':'none'}
function gestureAt44(kind,t,level,p,fare98){
 level=Math.max(0,Math.min(1,level||0));p=Math.max(0,Math.min(1,p||0));
 if(kind==='point')return{kind:kind,hands:[{dx:.56,dy:.42+Math.sin(t*7)*.012-level*.03,rot:-.5+Math.sin(t*7)*.08+level*.12,flip:1,scale:.92+level*.18}]};
 if(kind==='wave'){var f98=Math.max(0,Math.min(1,+fare98||0));
  return{kind:kind,hands:[{dx:.60,dy:.28-.04*f98,
   rot:Math.sin(t*(4.4+2.6*f98))*(.48+.14*f98),flip:1,scale:1+.06*f98}]}};
 if(kind==='thumb'){var e=Math.min(1,p*3),pop=e*e*(3-2*e);
  return{kind:kind,hands:[{dx:.56,dy:.44-pop*.05,rot:-.12+Math.sin(t*3)*.04,flip:1,scale:.55+.5*pop}]}}
 if(kind==='clap'){var c100=Math.max(0,Math.min(1,+fare98||0));
  var gap=(.44+Math.abs(Math.sin(t*(5.6+2.4*c100)))*.11)*(1-.22*c100);
  var dy100=.47-.06*c100,sc100=.82+.14*c100;
  return{kind:kind,hands:[{dx:-gap,dy:dy100,rot:.35,flip:-1,scale:sc100},{dx:gap,dy:dy100,rot:-.35,flip:1,scale:sc100}]}}
 if(kind==='wow'){var w101=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var tr101=Math.sin(t*18)*.004*w101;
  return{kind:kind,hands:[
   {dx:-(.32-.045*w101)+tr101,dy:.255-.035*w101,rot:-.55,flip:-1,scale:.88+.17*w101},
   {dx:(.32-.045*w101)-tr101,dy:.255-.035*w101,rot:.55,flip:1,scale:.88+.17*w101}]}}
 if(kind==='sad'){var s102=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var slide102=Math.sin(t*1.6)*.006*s102;
  return{kind:kind,hands:[
   {dx:.30-.055*s102,dy:.20+.045*s102+slide102,rot:-1.15+.18*s102,flip:1,scale:.86+.16*s102}]}}
 if(kind==='think'){var t103=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var rub103=Math.sin(t*2.2)*.008*t103;
  return{kind:kind,hands:[
   {dx:.30-.09*t103+rub103,dy:.42-.075*t103,rot:-.55+.25*t103,flip:1,scale:.86+.15*t103}]}}
 if(kind==='angry'){var a104=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var shake104=Math.sin(t*14)*.010*a104;
  var dx104=.44-.06*a104,dy104=.60-.05*a104,sc104=.88+.16*a104;
  return{kind:kind,hands:[
   {dx:-dx104+shake104,dy:dy104,rot:.30,flip:-1,scale:sc104},
   {dx:dx104-shake104,dy:dy104,rot:-.30,flip:1,scale:sc104}]}}
 if(kind==='fear'){var f106=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var trem106=Math.sin(t*16)*.008*f106;
  var dx106=.40-.05*f106,dy106=.46-.06*f106,sc106=.88+.17*f106;
  return{kind:kind,hands:[
   {dx:-dx106+trem106,dy:dy106,rot:.18,flip:-1,scale:sc106},
   {dx:dx106-trem106,dy:dy106,rot:-.18,flip:1,scale:sc106}]}}
 if(kind==='love'){var l107=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var pulse107=Math.max(0,Math.sin(t*4.4))*.018*l107;
  var dx107=.20-.09*l107,dy107=.45-.035*l107,sc107=.86+.15*l107+pulse107;
  return{kind:kind,hands:[
   {dx:-dx107,dy:dy107+pulse107*.4,rot:.55,flip:-1,scale:sc107},
   {dx:dx107,dy:dy107-pulse107*.4,rot:-.55,flip:1,scale:sc107}]}}
 if(kind==='laugh'){var g108=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var bounce108=Math.sin(t*9)*.02*g108;
  var dx108=.30-.08*g108,dy108=.58+.05*g108,sc108=.86+.15*g108;
  return{kind:kind,hands:[
   {dx:-dx108,dy:dy108+bounce108,rot:.85,flip:-1,scale:sc108},
   {dx:dx108,dy:dy108-bounce108,rot:-.85,flip:1,scale:sc108}]}}
 if(kind==='yawn'){var g109=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var sway109=Math.sin(t*1.9)*.008*g109;
  var dx109=.24-.13*g109,dy109=.44-.10*g109,sc109=.86+.15*g109;
  return{kind:kind,hands:[
   {dx:dx109,dy:dy109+sway109,rot:-.35,flip:1,scale:sc109}]}}
 if(kind==='cry'){var g110=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var wipe110=Math.sin(t*5.2)*.014*g110;
  var dx110=.34-.10*g110,dy110=.34-.08*g110,sc110=.86+.15*g110;
  return{kind:kind,hands:[
   {dx:-dx110+wipe110,dy:dy110+Math.cos(t*5.2)*.008*g110,rot:.45,flip:-1,scale:sc110},
   {dx:dx110-wipe110,dy:dy110-Math.cos(t*5.2)*.008*g110,rot:-.45,flip:1,scale:sc110}]}}
 if(kind==='win'){var g111=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var pump111=Math.abs(Math.sin(t*6.4))*.028*g111;
  var dx111=.44+.07*g111,dy111=.34-.17*g111-pump111,sc111=.88+.16*g111;
  return{kind:kind,hands:[
   {dx:-dx111,dy:dy111,rot:.28,flip:-1,scale:sc111},
   {dx:dx111,dy:dy111,rot:-.28,flip:1,scale:sc111}]}}
 if(kind==='shrug'){var g112=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var bob112=Math.sin(t*3.1)*.012*g112;
  var dx112=.46+.08*g112,dy112=.52-.14*g112,sc112=.86+.15*g112;
  return{kind:kind,hands:[
   {dx:-dx112,dy:dy112+bob112,rot:.95,flip:-1,scale:sc112},
   {dx:dx112,dy:dy112-bob112,rot:-.95,flip:1,scale:sc112}]}}
 if(kind==='dua'){var g113=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var sway113=Math.sin(t*2.3)*.008*g113;
  var dx113=.17-.055*g113,dy113=.52-.11*g113,sc113=.86+.15*g113;
  return{kind:kind,hands:[
   {dx:-dx113,dy:dy113+sway113,rot:.16,flip:-1,scale:sc113},
   {dx:dx113,dy:dy113+sway113,rot:-.16,flip:1,scale:sc113}]}}
 if(kind==='salam'){var g114=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var press114=Math.sin(t*2)*.006*g114;
  var dx114=.30-.16*g114,dy114=.54-.11*g114,sc114=.86+.15*g114;
  return{kind:kind,hands:[
   {dx:dx114,dy:dy114+press114,rot:-.95,flip:1,scale:sc114}]}}
 if(kind==='stop'){var g116=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var push116=Math.sin(t*3)*.008*g116;
  var dx116=.42+.10*g116+push116,dy116=.46-.08*g116,sc116=.90+.22*g116;
  return{kind:kind,hands:[
   {dx:dx116,dy:dy116,rot:-.08,flip:1,scale:sc116}]}}
 if(kind==='beckon'){var g117=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var curl117=Math.sin(t*4.2)*.038*g117;
  var dx117=.46+.07*g117-curl117,dy117=.50-.07*g117,sc117=.88+.16*g117;
  return{kind:kind,hands:[
   {dx:dx117,dy:dy117,rot:-.55-Math.sin(t*4.2)*.18*g117,flip:1,scale:sc117}]}}
 if(kind==='self'){var g118=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var tap118=Math.abs(Math.sin(t*5))*.030*g118;
  var dx118=.34-.13*g118+tap118,dy118=.56-.07*g118,sc118=.88+.15*g118;
  return{kind:kind,hands:[
   {dx:dx118,dy:dy118,rot:.12,flip:1,scale:sc118}]}}
 if(kind==='listen'){var g119=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var tilt119=Math.sin(t*2.1)*.055*g119;
  var dx119=.44-.13*g119,dy119=.42-.12*g119,sc119=.88+.15*g119;
  return{kind:kind,hands:[
   {dx:dx119,dy:dy119,rot:.95+tilt119,flip:1,scale:sc119}]}}
 if(kind==='ok'){var g120=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var nod120=Math.abs(Math.sin(t*4.6))*.020*g120;
  var dx120=.48+.06*g120,dy120=.50-.10*g120+nod120,sc120=.88+.16*g120;
  return{kind:kind,hands:[
   {dx:dx120,dy:dy120,rot:-.10+Math.sin(t*4.6)*.05*g120,flip:1,scale:sc120}]}}
 if(kind==='letsgo'){var g121=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var sweep121=Math.sin(t*5.2)*.055*g121;
  var dx121=.46+.10*g121+sweep121,dy121=.52-.08*g121-Math.abs(Math.sin(t*5.2))*.015*g121,sc121=.88+.16*g121;
  return{kind:kind,hands:[
   {dx:dx121,dy:dy121,rot:-.35+Math.sin(t*5.2)*.22*g121,flip:1,scale:sc121}]}}
 if(kind==='nono'){var g122=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var wag122=Math.sin(t*6.4)*g122;
  var dx122=.47+.07*g122+wag122*.035,dy122=.52-.09*g122,sc122=.88+.16*g122;
  return{kind:kind,hands:[
   {dx:dx122,dy:dy122,rot:wag122*.38,flip:1,scale:sc122}]}}
 if(kind==='idea'){var g123=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var pop123=Math.abs(Math.sin(t*5.8))*.030*g123;
  var dx123=.40+.06*g123,dy123=.44-.15*g123-pop123,sc123=.88+.16*g123;
  return{kind:kind,hands:[
   {dx:dx123,dy:dy123,rot:-.06+Math.sin(t*5.8)*.05*g123,flip:1,scale:sc123}]}}
 if(kind==='hug'){var g125=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var squeeze125=(Math.sin(t*2.6)*.5+.5)*.040*g125;
  var dx125=.50+.09*g125-squeeze125,dy125=.55-.08*g125+Math.sin(t*2.6)*.008*g125,sc125=.88+.16*g125;
  return{kind:kind,hands:[
   {dx:-dx125,dy:dy125,rot:.68,flip:-1,scale:sc125},
   {dx:dx125,dy:dy125,rot:-.68,flip:1,scale:sc125}]}}
 if(kind==='sorry'){var g126=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var bow126=(Math.sin(t*2.4)*.5+.5)*.022*g126;
  var dx126=.16-.115*g126,dy126=.58-.11*g126+bow126,sc126=.88+.15*g126;
  return{kind:kind,hands:[
   {dx:-dx126,dy:dy126,rot:.14,flip:-1,scale:sc126},
   {dx:dx126,dy:dy126,rot:-.14,flip:1,scale:sc126}]}}
 if(kind==='please'){var g127=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var bob127=Math.sin(t*2.2)*.012*g127;
  return{kind:kind,hands:[{dx:.30+.14*g127,dy:.62-.10*g127+bob127,
   rot:-.35-.15*g127,flip:1,scale:.88+.16*g127}]}}
 if(kind==='bravo'){var g128=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var pump128=Math.abs(Math.sin(t*3.4))*.018*g128;
  var dx128=.34+.13*g128,dy128=.58-.12*g128-pump128,sc128=.86+.17*g128;
  return{kind:kind,hands:[
   {dx:-dx128,dy:dy128,rot:.16,flip:-1,scale:sc128},
   {dx:dx128,dy:dy128,rot:-.16,flip:1,scale:sc128}]}}
 if(kind==='calm'){var g129=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var press129=(Math.sin(t*2.2)*.5+.5)*.030*g129;
  var dx129=.36+.10*g129,dy129=.58-.07*g129+press129,sc129=.86+.16*g129;
  return{kind:kind,hands:[
   {dx:-dx129,dy:dy129,rot:1.25,flip:-1,scale:sc129},
   {dx:dx129,dy:dy129,rot:-1.25,flip:1,scale:sc129}]}}
 if(kind==='whisper'){var g130=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var sway130=Math.sin(t*3.0)*.008*g130;
  return{kind:kind,hands:[{dx:.24-.08*g130,dy:.44-.08*g130+sway130,
   rot:-.30-.28*g130,flip:1,scale:.86+.16*g130}]}}
 if(kind==='warn'){var g131=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var jab131=Math.sin(t*7.2)*.022*g131;
  return{kind:kind,hands:[{dx:.46+.10*g131+jab131,dy:.54-.10*g131-Math.abs(Math.sin(t*7.2))*.012*g131,
   rot:-.18+Math.sin(t*7.2)*.16*g131,flip:1,scale:.86+.18*g131}]}}
 if(kind==='wait'){var g132=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var hold132=Math.sin(t*2.4)*.014*g132;
  return{kind:kind,hands:[{dx:.34+.16*g132,dy:.58-.12*g132+hold132,
   rot:-1.05-.30*g132+Math.sin(t*2.4)*.05*g132,flip:1,scale:.86+.18*g132}]}}
 if(kind==='count'){var g133=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var beat133=Math.abs(Math.sin(t*4.2))*.020*g133;
  return{kind:kind,hands:[{dx:.38+.12*g133,dy:.56-.10*g133-beat133,
   rot:-.06+Math.sin(t*4.2)*.06*g133,flip:1,scale:.86+.18*g133}]}}
 if(kind==='focus'){var g135=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var tap135=Math.abs(Math.sin(t*5.2))*.022*g135;
  return{kind:kind,hands:[{dx:.40+.11*g135,dy:.55-.11*g135-tap135,
   rot:-.10+Math.sin(t*5.2)*.07*g135,flip:1,scale:.86+.18*g135}]}}
 if(kind==='sleep'){var g136=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var breath136=Math.sin(t*1.6)*.011*g136;
  return{kind:kind,hands:[
   {dx:.34-.07*g136,dy:.40-.05*g136+breath136,rot:1.12,flip:1,scale:.86+.16*g136},
   {dx:.41-.07*g136,dy:.47-.05*g136+breath136,rot:1.12,flip:1,scale:.86+.16*g136}]}}
 if(kind==='strong'){var g137=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var pump137=Math.abs(Math.sin(t*4.4))*.020*g137;
  var dx137=.42+.14*g137,dy137=.46-.10*g137-pump137,sc137=.86+.18*g137;
  return{kind:kind,hands:[
   {dx:-dx137,dy:dy137,rot:.30,flip:-1,scale:sc137},
   {dx:dx137,dy:dy137,rot:-.30,flip:1,scale:sc137}]}}
 if(kind==='cold'){var g138=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var shiver138=Math.sin(t*22)*.010*g138;
  var dx138=.40-.16*g138,sc138=.86+.16*g138;
  return{kind:kind,hands:[
   {dx:dx138+shiver138,dy:.50-.04*g138,rot:-1.05,flip:-1,scale:sc138},
   {dx:-dx138-shiver138,dy:.58-.04*g138,rot:1.05,flip:1,scale:sc138}]}}
 if(kind==='thirsty'){var g139=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var sip139=Math.sin(t*3.2)*.012*g139;
  return{kind:kind,hands:[
   {dx:.40-.13*g139,dy:.46-.11*g139+sip139,rot:-.35-.55*g139+sip139*2,flip:1,scale:.86+.16*g139}]}}
 if(kind==='hungry'){var g140=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var offer140=Math.sin(t*2.6)*.012*g140;
  return{kind:kind,hands:[
   {dx:.44-.12*g140,dy:.54-.10*g140+offer140,rot:-.06-.22*g140+offer140*2,flip:1,scale:.86+.16*g140}]}}
 if(kind==='sick'){var g141=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var sway141=Math.sin(t*2.2)*.010*g141;
  return{kind:kind,hands:[
   {dx:.42-.10*g141,dy:.48-.12*g141+sway141,rot:-.18-.30*g141+sway141*2,flip:1,scale:.86+.16*g141}]}}
 if(kind==='tired'){var g142=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var wipe142=Math.sin(t*3.4)*.022*g142;
  return{kind:kind,hands:[
   {dx:.38-.12*g142+wipe142,dy:.42-.14*g142,rot:-.30-.38*g142+wipe142*2,flip:1,scale:.86+.16*g142}]}}
 if(kind==='hot'){var g143=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var fan143=Math.sin(t*6.2)*.16*g143;
  return{kind:kind,hands:[
   {dx:.40-.10*g143,dy:.44-.12*g143,rot:-.18-.26*g143+fan143,flip:1,scale:.86+.16*g143}]}}
 if(kind==='sleepy'){var g144=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var rub144x=Math.sin(t*5.4)*.016*g144,rub144y=Math.cos(t*5.4)*.010*g144;
  return{kind:kind,hands:[
   {dx:.37-.11*g144+rub144x,dy:.41-.13*g144+rub144y,rot:-.22-.30*g144+rub144x*2,flip:1,scale:.86+.16*g144}]}}
 if(kind==='makeup'){var g146=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var pump146=Math.sin(t*5.6)*.018*g146;
  return{kind:kind,hands:[
   {dx:.34+.18*g146,dy:.58-.08*g146+pump146,rot:-1.05-.30*g146+pump146*2,flip:1,scale:.86+.18*g146}]}}
 if(kind==='dance'){var g147=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var sway147=Math.sin(t*6.0)*.032*g147;
  var dx147=.40+.14*g147,dy147=.36-.13*g147,sc147=.86+.18*g147;
  return{kind:kind,hands:[
   {dx:-dx147,dy:dy147+sway147,rot:.34+sway147*3,flip:-1,scale:sc147},
   {dx:dx147,dy:dy147-sway147,rot:-.34+sway147*3,flip:1,scale:sc147}]}}
 if(kind==='read'){var g148=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var bob148=Math.sin(t*2.6)*.014*g148;
  var dx148=.46-.10*g148,dy148=.50-.10*g148,sc148=.86+.18*g148;
  return{kind:kind,hands:[
   {dx:-dx148,dy:dy148+bob148,rot:.22+bob148*2,flip:-1,scale:sc148},
   {dx:dx148,dy:dy148+bob148,rot:-.22+bob148*2,flip:1,scale:sc148}]}}
 if(kind==='ball'){var g149=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var bounce149=Math.abs(Math.sin(t*7.0))*.030*g149;
  return{kind:kind,hands:[
   {dx:.38+.16*g149,dy:.52-.14*g149-bounce149,rot:-.18-.22*g149+bounce149*2,flip:1,scale:.86+.18*g149}]}}
 if(kind==='paint'){var g153=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var scrib153x=Math.sin(t*6.4)*.020*g153,scrib153y=Math.cos(t*6.4)*.014*g153;
  return{kind:kind,hands:[
   {dx:.38+.15*g153+scrib153x,dy:.50-.13*g153+scrib153y,rot:-.20-.24*g153+scrib153x*2,flip:1,scale:.86+.18*g153}]}}
 if(kind==='wash'){var g154=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var rub154=Math.sin(t*8.2)*.022*g154,gap154=.34-.13*g154;
  var dy154=.52-.14*g154,sc154=.86+.18*g154;
  return{kind:kind,hands:[
   {dx:-gap154,dy:dy154+rub154,rot:.55+.25*g154,flip:-1,scale:sc154},
   {dx:gap154,dy:dy154-rub154,rot:-.55-.25*g154,flip:1,scale:sc154}]}}
 if(kind==='eat'){var g155=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var bite155=Math.abs(Math.sin(t*5.2))*.020*g155;
  return{kind:kind,hands:[
   {dx:.42-.16*g155,dy:.52-.17*g155+bite155,rot:-.30-.28*g155-bite155*2,flip:1,scale:.86+.18*g155}]}}
 if(kind==='wake'){var g156=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var stretch156=Math.sin(t*2.6)*.018*g156,gap156=.30+.22*g156;
  var dy156=.50-.24*g156+stretch156,sc156=.86+.18*g156;
  return{kind:kind,hands:[
   {dx:-gap156,dy:dy156,rot:.35+.30*g156,flip:-1,scale:sc156},
   {dx:gap156,dy:dy156,rot:-.35-.30*g156,flip:1,scale:sc156}]}}
 if(kind==='brush'){var g157=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var scrub157=Math.sin(t*11)*.035*g157;
  return{kind:kind,hands:[
   {dx:.40-.14*g157+scrub157,dy:.50-.16*g157,rot:-.55-.20*g157+scrub157*1.4,flip:1,scale:.86+.18*g157}]}}
 if(kind==='dress'){var g158=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var tug158=Math.abs(Math.sin(t*3.2))*.045*g158;
  return{kind:kind,hands:[
   {dx:.42-.15*g158,dy:.44-.13*g158+tug158,rot:-.18-.14*g158+tug158*1.2,flip:1,scale:.86+.18*g158}]}}
 if(kind==='bag'){var g159=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var swing159=Math.sin(t*3.6)*.05*g159;
  return{kind:kind,hands:[
   {dx:.44-.16*g159+swing159,dy:.46-.14*g159,rot:-.10-.12*g159+swing159*1.6,flip:1,scale:.86+.18*g159}]}}
 if(kind==='bus'){var g160=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var roll160=Math.sin(t*5.2)*.035*g160;
  return{kind:kind,hands:[
   {dx:.46-.17*g160+roll160,dy:.47-.15*g160-Math.abs(Math.sin(t*5.2))*.02*g160,rot:-.06-.10*g160+roll160*1.4,flip:1,scale:.86+.18*g160}]}}
 if(kind==='school'){var g161=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var bell161=Math.sin(t*6.4)*.028*g161;
  return{kind:kind,hands:[
   {dx:.45-.16*g161+bell161,dy:.47-.15*g161-Math.abs(Math.sin(t*6.4))*.018*g161,rot:-.05-.09*g161+bell161*1.5,flip:1,scale:.86+.18*g161}]}}
 if(kind==='raise'){var g162=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var eager162=Math.sin(t*7.0)*.032*g162;
  return{kind:kind,hands:[
   {dx:.42-.14*g162+eager162,dy:.40-.21*g162-Math.abs(Math.sin(t*7.0))*.03*g162,rot:-.10-.10*g162+eager162*1.6,flip:1,scale:.86+.20*g162}]}}
 if(kind==='write'){var g164=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var scrib164=Math.sin(t*9.0)*.022*g164;
  return{kind:kind,hands:[
   {dx:.44-.15*g164+scrib164,dy:.48-.13*g164-Math.abs(Math.cos(t*9.0))*.012*g164,rot:-.08-.08*g164+scrib164*1.8,flip:1,scale:.86+.17*g164}]}}
 if(kind==='recess'){var g165=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var swing165=Math.sin(t*5.6)*.034*g165;
  return{kind:kind,hands:[
   {dx:.45-.16*g165+swing165,dy:.46-.16*g165-Math.abs(Math.sin(t*5.6))*.022*g165,rot:-.06-.10*g165+swing165*1.5,flip:1,scale:.86+.18*g165}]}}
 if(kind==='home'){var g166=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var key166=Math.sin(t*4.8)*.030*g166;
  return{kind:kind,hands:[
   {dx:.45-.16*g166+key166,dy:.46-.15*g166-Math.abs(Math.sin(t*4.8))*.020*g166,rot:-.05-.09*g166+key166*1.6,flip:1,scale:.86+.18*g166}]}}
 if(kind==='dinner'){var g167=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var spoon167=Math.sin(t*5.2)*.032*g167;
  return{kind:kind,hands:[
   {dx:.45-.16*g167+spoon167,dy:.46-.15*g167-Math.abs(Math.sin(t*5.2))*.021*g167,rot:-.05-.09*g167+spoon167*1.6,flip:1,scale:.86+.18*g167}]}}
 if(kind==='story'){var g168=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var page168=Math.sin(t*3.4)*.030*g168;
  return{kind:kind,hands:[
   {dx:.45-.16*g168+page168,dy:.46-.15*g168-Math.abs(Math.sin(t*3.4))*.018*g168,rot:-.05-.09*g168+page168*1.6,flip:1,scale:.86+.18*g168}]}}
 if(kind==='pajama'){var g169=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var btn169=Math.sin(t*4.6)*.024*g169;
  return{kind:kind,hands:[
   {dx:.45-.16*g169+btn169,dy:.46-.15*g169-Math.abs(Math.sin(t*4.6))*.02*g169,rot:-.05-.09*g169+btn169*1.6,flip:1,scale:.86+.18*g169}]}}
 if(kind==='lights'){var g170=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var flip170=Math.sin(t*5.2)*.026*g170;
  return{kind:kind,hands:[
   {dx:.45-.16*g170+flip170,dy:.46-.15*g170-Math.abs(Math.sin(t*5.2))*.022*g170,rot:-.05-.09*g170+flip170*1.6,flip:1,scale:.86+.18*g170}]}}
 if(kind==='eyes'){var g171=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var tuck171=Math.sin(t*3.4)*.024*g171;
  return{kind:kind,hands:[
   {dx:.45-.16*g171+tuck171,dy:.46-.15*g171-Math.abs(Math.sin(t*3.4))*.02*g171,rot:-.05-.09*g171+tuck171*1.6,flip:1,scale:.86+.18*g171}]}}
 if(kind==='openeyes'){var g172=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var pull172=Math.sin(t*4.6)*.026*g172;
  return{kind:kind,hands:[
   {dx:.45-.16*g172+pull172,dy:.46-.15*g172-Math.abs(Math.sin(t*4.6))*.022*g172,rot:-.05-.09*g172+pull172*1.6,flip:1,scale:.86+.18*g172}]}}
 if(kind==='facewash'){var g173=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var splash173=Math.sin(t*5.2)*.03*g173;
  return{kind:kind,hands:[
   {dx:.45-.16*g173+splash173,dy:.46-.15*g173-Math.abs(Math.cos(t*5.2))*.026*g173,rot:-.05-.09*g173+splash173*1.6,flip:1,scale:.86+.18*g173}]}}
 if(kind==='hair'){var g174=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var stroke174=Math.sin(t*4.8)*.03*g174;
  return{kind:kind,hands:[
   {dx:.45-.16*g174+stroke174,dy:.46-.18*g174+Math.abs(Math.cos(t*4.8))*.03*g174,rot:-.05-.09*g174+stroke174*1.6,flip:1,scale:.86+.18*g174}]}}
 if(kind==='shoes'){var g175=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var tap175=Math.abs(Math.sin(t*5.4))*.028*g175;
  return{kind:kind,hands:[
   {dx:.45-.16*g175,dy:.46-.14*g175+tap175,rot:-.05-.09*g175+tap175*.9,flip:1,scale:.86+.18*g175}]}}
 if(kind==='door'){var g176=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var turn176=Math.sin(t*3.6)*.03*g176;
  return{kind:kind,hands:[
   {dx:.45-.16*g176+turn176,dy:.46-.15*g176,rot:-.05-.09*g176+turn176*1.4,flip:1,scale:.86+.18*g176}]}}
 if(kind==='walk'){var g177=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var swing177=Math.sin(t*5.2)*.045*g177;
  return{kind:kind,hands:[
   {dx:.45-.16*g177+swing177,dy:.46-.15*g177+Math.abs(Math.cos(t*5.2))*.02*g177,rot:-.05-.09*g177+swing177*1.6,flip:1,scale:.86+.18*g177}]}}
 if(kind==='cross'){var g178=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var scan178=Math.sin(t*2.4)*.06*g178;
  return{kind:kind,hands:[
   {dx:.45-.16*g178+scan178,dy:.46-.15*g178,rot:-.05-.09*g178+scan178*1.8,flip:1,scale:.86+.18*g178}]}}
 if(kind==='queue'){var g179=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var sway179=Math.sin(t*1.8)*.035*g179;
  return{kind:kind,hands:[
   {dx:.45-.16*g179+sway179,dy:.46-.15*g179+Math.abs(Math.sin(t*1.8))*.015*g179,rot:-.05-.09*g179+sway179*1.6,flip:1,scale:.86+.18*g179}]}}
 if(kind==='hangbag'){var g180=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var pend180=Math.sin(t*2.2)*.04*g180;
  return{kind:kind,hands:[
   {dx:.45-.16*g180+pend180,dy:.46-.15*g180+Math.abs(Math.cos(t*2.2))*.012*g180,rot:-.05-.09*g180+pend180*1.7,flip:1,scale:.86+.18*g180}]}}
 if(kind==='sit'){var g181=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var settle181=Math.abs(Math.sin(t*2.6))*.02*g181;
  return{kind:kind,hands:[
   {dx:.45-.16*g181,dy:.46-.02*g181+settle181,rot:-.05-.04*g181,flip:1,scale:.86+.18*g181}]}}
 if(kind==='notebook'){var g182=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var flip182=Math.abs(Math.sin(t*2.4))*.025*g182;
  return{kind:kind,hands:[
   {dx:.45-.16*g182,dy:.46-.12*g182-flip182,rot:-.05-.08*g182+flip182*1.8,flip:1,scale:.86+.18*g182}]}}
 if(kind==='lesson'){var g183=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var write183=Math.sin(t*8.5)*.026*g183;
  var line183=Math.abs(Math.cos(t*8.5))*.014*g183;
  return{kind:kind,hands:[
   {dx:.44-.15*g183+write183,dy:.47-.13*g183-line183,rot:-.07-.08*g183+write183*1.7,flip:1,scale:.86+.18*g183}]}}
 if(kind==='review'){var g184=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var scan184=Math.sin(t*2.8)*.034*g184;
  var row184=Math.abs(Math.cos(t*2.8))*.016*g184;
  return{kind:kind,hands:[
   {dx:.44-.15*g184+scan184,dy:.47-.14*g184+row184,rot:-.06-.07*g184+scan184*1.5,flip:1,scale:.86+.18*g184}]}}
 if(kind==='solve'){var g185=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var write185=Math.sin(t*4.6)*.03*g185;
  var row185=Math.abs(Math.cos(t*4.6))*.014*g185;
  return{kind:kind,hands:[
   {dx:.44-.15*g185+write185,dy:.47-.14*g185+row185,rot:-.06-.07*g185+write185*1.5,flip:1,scale:.86+.18*g185}]}}
 if(kind==='openbook'){var g186=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var flip186=Math.sin(t*2.4)*.038*g186;
  var lift186=Math.abs(Math.cos(t*2.4))*.018*g186;
  return{kind:kind,hands:[
   {dx:.44-.15*g186+flip186,dy:.47-.14*g186-lift186,rot:-.05-.08*g186+flip186*1.6,flip:1,scale:.86+.18*g186}]}}
 if(kind==='closebook'){var g187=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var press187=Math.abs(Math.sin(t*2.1))*.03*g187;
  var sway187=Math.cos(t*2.1)*.02*g187;
  return{kind:kind,hands:[
   {dx:.40-.14*g187+sway187,dy:.50-.15*g187+press187,rot:.04+.06*g187+sway187*1.4,flip:1,scale:.86+.18*g187}]}}
 if(kind==='packbook'){var g188=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var push188=Math.abs(Math.sin(t*2.3))*.035*g188;
  var sway188=Math.cos(t*2.3)*.02*g188;
  return{kind:kind,hands:[
   {dx:.40-.14*g188+sway188,dy:.50-.15*g188+push188,rot:.04+.06*g188+sway188*1.4,flip:1,scale:.86+.18*g188}]}}
 if(kind==='wearbag'){var g189=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var pull189=Math.abs(Math.sin(t*2.1))*.04*g189;
  var sway189=Math.cos(t*2.1)*.02*g189;
  return{kind:kind,hands:[
   {dx:.38-.13*g189+sway189,dy:.46-.16*g189+pull189,rot:-.05-.07*g189+sway189*1.3,flip:1,scale:.86+.18*g189}]}}
 if(kind==='closedoor'){var g190=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var push190=Math.abs(Math.sin(t*2.3))*.045*g190;
  var sway190=Math.cos(t*2.3)*.018*g190;
  return{kind:kind,hands:[
   {dx:.40-.14*g190+sway190,dy:.42-.13*g190+push190,rot:-.04-.06*g190+sway190*1.2,flip:1,scale:.86+.18*g190}]}}
 if(kind==='closewindow'){var g191=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var slide191=Math.abs(Math.sin(t*2.1))*.05*g191;
  var sway191=Math.cos(t*2.1)*.02*g191;
  return{kind:kind,hands:[
   {dx:.38-.13*g191+sway191-slide191*.6,dy:.40-.12*g191,rot:-.03-.05*g191+sway191*1.1,flip:1,scale:.86+.18*g191}]}}
 if(kind==='eraseboard'){var g192=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var wipe192=Math.sin(t*3.4)*.07*g192;
  var bob192=Math.abs(Math.cos(t*3.4))*.025*g192;
  return{kind:kind,hands:[
   {dx:.38-.13*g192+wipe192,dy:.40-.12*g192-bob192,rot:-.03-.05*g192+wipe192*.9,flip:1,scale:.86+.18*g192}]}}
 if(kind==='distribute'){var g193=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var give193=Math.sin(t*2.6)*.055*g193;
  var bob193=Math.abs(Math.cos(t*2.6))*.02*g193;
  return{kind:kind,hands:[
   {dx:.38-.14*g193+give193,dy:.40-.10*g193-bob193,rot:-.04-.05*g193+give193*.8,flip:1,scale:.86+.18*g193}]}}
 if(kind==='collect'){var g194=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var pull194=Math.sin(t*2.6)*.055*g194;
  var bob194=Math.abs(Math.cos(t*2.6))*.02*g194;
  return{kind:kind,hands:[
   {dx:.38-.14*g194-pull194,dy:.40-.10*g194-bob194,rot:.04+.05*g194-pull194*.8,flip:1,scale:.86+.18*g194}]}}
 if(kind==='openbag'){var g195=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var pull195=Math.sin(t*2.6)*.055*g195;
  var bob195=Math.abs(Math.cos(t*2.6))*.02*g195;
  return{kind:kind,hands:[
   {dx:.38-.14*g195-pull195,dy:.40-.10*g195-bob195,rot:.04+.05*g195-pull195*.8,flip:1,scale:.86+.18*g195}]}}
 if(kind==='closebag'){var g196=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var pull196=Math.sin(t*2.6)*.055*g196;
  var bob196=Math.abs(Math.cos(t*2.6))*.02*g196;
  return{kind:kind,hands:[
   {dx:.38-.14*g196+pull196,dy:.40-.10*g196-bob196,rot:.04+.05*g196+pull196*.8,flip:1,scale:.86+.18*g196}]}}
 if(kind==='leaveclass'){var g197=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var point197=Math.sin(t*3.1)*.05*g197;
  var bob197=Math.abs(Math.cos(t*3.1))*.018*g197;
  return{kind:kind,hands:[
   {dx:.40-.15*g197+point197,dy:.34-.12*g197-bob197,rot:-.06-.05*g197+point197*.8,flip:1,scale:.86+.18*g197}]}}
 if(kind==='waitfriend'){var g198=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var palm198=Math.sin(t*2.2)*.04*g198;
  var bob198=Math.abs(Math.cos(t*2.2))*.016*g198;
  return{kind:kind,hands:[
   {dx:.38-.14*g198+palm198,dy:.30-.12*g198-bob198,rot:-.03-.04*g198+palm198*.8,flip:1,scale:.86+.18*g198}]}}
 if(kind==='holdhand'){var g199=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var shake199=Math.sin(t*3.4)*.035*g199;
  var bob199=Math.abs(Math.cos(t*3.4))*.018*g199;
  return{kind:kind,hands:[
   {dx:.36-.13*g199+shake199,dy:.36-.11*g199-bob199,rot:.10+.06*g199+shake199*.8,flip:1,scale:.86+.18*g199}]}}
 if(kind==='greetfriend'){var g200=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var wave200=Math.sin(t*4.2)*.05*g200;
  var bob200=Math.abs(Math.cos(t*4.2))*.02*g200;
  return{kind:kind,hands:[
   {dx:.36-.12*g200+wave200,dy:.22-.10*g200-bob200,rot:-.08-.06*g200+wave200*.9,flip:1,scale:.86+.18*g200}]}}
 if(kind==='playfriend'){var g201=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var catch201=Math.sin(t*5.3)*.045*g201;
  var bob201=Math.abs(Math.cos(t*5.3))*.022*g201;
  return{kind:kind,hands:[
   {dx:.36-.13*g201+catch201,dy:.28-.11*g201-bob201,rot:-.04-.05*g201+catch201*.9,flip:1,scale:.86+.18*g201}]}}
 if(kind==='laughfriend'){var g202=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var shake202=Math.sin(t*6.7)*.032*g202;
  var bob202=Math.abs(Math.cos(t*6.7))*.024*g202;
  return{kind:kind,hands:[
   {dx:.36-.16*g202+shake202,dy:.34+.10*g202-bob202,rot:.06+.07*g202+shake202*1.1,flip:1,scale:.86+.18*g202}]}}
 if(kind==='encouragefriend'){var g203=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var pump203=Math.sin(t*7.9)*.028*g203;
  var bob203=Math.abs(Math.cos(t*7.9))*.026*g203;
  return{kind:kind,hands:[
   {dx:.36-.14*g203+pump203,dy:.26-.14*g203-bob203,rot:-.10-.08*g203+pump203*1.2,flip:1,scale:.88+.20*g203}]}}
 if(kind==='helpfriend'){var g204=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var reach204=Math.sin(t*9.4)*.030*g204;
  var bob204=Math.abs(Math.cos(t*9.4))*.024*g204;
  return{kind:kind,hands:[
   {dx:.36-.16*g204+reach204,dy:.22-.16*g204-bob204,rot:-.16-.10*g204+reach204*1.1,flip:1,scale:.90+.22*g204}]}}
 if(kind==='sharefriend'){var g205=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var offer205=Math.sin(t*10.6)*.032*g205;
  var bob205=Math.abs(Math.cos(t*10.6))*.022*g205;
  return{kind:kind,hands:[
   {dx:.36-.18*g205+offer205,dy:.20-.16*g205-bob205,rot:-.20-.10*g205+offer205*1.1,flip:1,scale:.92+.24*g205}]}}
 if(kind==='listenfriend'){var g206=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var nod206=Math.sin(t*5.8)*.026*g206;
  var bob206=Math.abs(Math.cos(t*5.8))*.018*g206;
  return{kind:kind,hands:[
   {dx:.36-.12*g206+nod206,dy:.24-.16*g206-bob206,rot:-.30-.18*g206+nod206*1.2,flip:1,scale:.90+.20*g206}]}}
 if(kind==='apologizefriend'){var g207=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var bow207=Math.sin(t*4.6)*.024*g207;
  var bob207=Math.abs(Math.cos(t*4.6))*.016*g207;
  return{kind:kind,hands:[
   {dx:.36-.16*g207+bow207,dy:.26-.10*g207-bob207,rot:-.18-.14*g207+bow207*1.1,flip:1,scale:.90+.18*g207}]}}
 if(kind==='farewellfriend'){var g208=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var wave208=Math.sin(t*6.9)*.030*g208;
  var bob208=Math.abs(Math.cos(t*6.9))*.020*g208;
  return{kind:kind,hands:[
   {dx:.36-.14*g208+wave208,dy:.22-.16*g208-bob208,rot:-.25-.20*g208+wave208*1.2,flip:1,scale:.90+.22*g208}]}}
 if(kind==='reconcilefriend'){var g209=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var shake209=Math.sin(t*3.7)*.026*g209;
  var bob209=Math.abs(Math.cos(t*3.7))*.018*g209;
  return{kind:kind,hands:[
   {dx:.36-.20*g209+shake209,dy:.30-.08*g209-bob209,rot:-.10-.16*g209+shake209*1.1,flip:1,scale:.90+.20*g209}]}}
 if(kind==='visitfriend'){var g210=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var wave210=Math.sin(t*5.1)*.028*g210;
  var bob210=Math.abs(Math.cos(t*5.1))*.019*g210;
  return{kind:kind,hands:[
   {dx:.36-.16*g210+wave210,dy:.24-.18*g210-bob210,rot:-.18-.20*g210+wave210*1.2,flip:1,scale:.90+.22*g210}]}}
 if(kind==='thankfriend'){var g211=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var pulse211=Math.sin(t*4.9)*.024*g211;
  var bob211=Math.abs(Math.cos(t*4.9))*.016*g211;
  return{kind:kind,hands:[
   {dx:.36-.22*g211+pulse211,dy:.34-.12*g211-bob211,rot:-.06-.24*g211+pulse211*1.1,flip:1,scale:.90+.20*g211}]}}
 if(kind==='celebratefriend'){var g212=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var jump212=Math.sin(t*7.5)*.030*g212;
  var bob212=Math.abs(Math.cos(t*7.5))*.026*g212;
  return{kind:kind,hands:[
   {dx:.36-.10*g212+jump212,dy:.30-.26*g212-bob212,rot:-.10-.30*g212+jump212*1.2,flip:1,scale:.90+.24*g212}]}}
 if(kind==='surprisefriend'){var g213=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var pop213=Math.sin(t*6.5)*.032*g213;
  var bob213=Math.abs(Math.cos(t*6.5))*.022*g213;
  return{kind:kind,hands:[
   {dx:.36-.18*g213+pop213,dy:.32-.20*g213-bob213,rot:-.08-.26*g213+pop213*1.1,flip:1,scale:.90+.22*g213}]}}
 if(kind==='singfriend'){var g214=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var sway214=Math.sin(t*5.7)*.030*g214;
  var bob214=Math.abs(Math.cos(t*5.7))*.020*g214;
  return{kind:kind,hands:[
   {dx:.36-.12*g214+sway214,dy:.30-.24*g214-bob214,rot:-.08-.28*g214+sway214*1.3,flip:1,scale:.90+.22*g214}]}}
 if(kind==='drawfriend'){var g215=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var brush215=Math.sin(t*5.9)*.028*g215;
  var bob215=Math.abs(Math.cos(t*5.9))*.018*g215;
  return{kind:kind,hands:[
   {dx:.36-.14*g215+brush215,dy:.30-.22*g215-bob215,rot:-.08-.24*g215+brush215*1.4,flip:1,scale:.90+.22*g215}]}}
 if(kind==='readfriend'){var g216=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var sway216=Math.sin(t*4.7)*.026*g216;
  var bob216=Math.abs(Math.cos(t*4.7))*.014*g216;
  return{kind:kind,hands:[
   {dx:.36-.13*g216+sway216,dy:.30-.20*g216-bob216,rot:-.08-.20*g216+sway216*1.2,flip:1,scale:.90+.22*g216}]}}
 if(kind==='cookfriend'){var g217=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var stir217=Math.sin(t*6.1)*.028*g217;
  var bob217=Math.abs(Math.cos(t*6.1))*.016*g217;
  return{kind:kind,hands:[
   {dx:.36-.14*g217+stir217,dy:.30-.21*g217-bob217,rot:-.08-.22*g217+stir217*1.4,flip:1,scale:.90+.22*g217}]}}
 if(kind==='plantfriend'){var g218=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var water218=Math.sin(t*5.5)*.027*g218;
  var bob218=Math.abs(Math.cos(t*5.5))*.015*g218;
  return{kind:kind,hands:[
   {dx:.36-.135*g218+water218,dy:.30-.205*g218-bob218,rot:-.08-.21*g218+water218*1.3,flip:1,scale:.90+.22*g218}]}}
 if(kind==='studyfriend'){var g219=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var page219=Math.sin(t*6.3)*.026*g219;
  var bob219=Math.abs(Math.cos(t*6.3))*.014*g219;
  return{kind:kind,hands:[
   {dx:.36-.13*g219+page219,dy:.30-.20*g219-bob219,rot:-.08-.20*g219+page219*1.2,flip:1,scale:.90+.22*g219}]}}
 if(kind==='bikefriend'){var g220=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var pedal220=Math.sin(t*7.1)*.027*g220;
  var bob220=Math.abs(Math.cos(t*7.1))*.015*g220;
  return{kind:kind,hands:[
   {dx:.36-.125*g220+pedal220,dy:.30-.195*g220-bob220,rot:-.08-.19*g220+pedal220*1.25,flip:1,scale:.90+.22*g220}]}}
 if(kind==='swimfriend'){var g221=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var stroke221=Math.sin(t*6.8)*.026*g221;
  var bob221=Math.abs(Math.cos(t*6.8))*.016*g221;
  return{kind:kind,hands:[
   {dx:.36-.13*g221+stroke221,dy:.30-.20*g221-bob221,rot:-.08-.18*g221+stroke221*1.3,flip:1,scale:.90+.22*g221}]}}
 if(kind==='chessfriend'){var g222=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var think222=Math.sin(t*7.4)*.025*g222;
  var bob222=Math.abs(Math.cos(t*7.4))*.014*g222;
  return{kind:kind,hands:[
   {dx:.36-.125*g222+think222,dy:.30-.195*g222-bob222,rot:-.08-.17*g222+think222*1.35,flip:1,scale:.90+.22*g222}]}}
 if(kind==='dominofriend'){var g223=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var place223=Math.sin(t*7.6)*.025*g223;
  var bob223=Math.abs(Math.cos(t*7.6))*.014*g223;
  return{kind:kind,hands:[
   {dx:.36-.125*g223+place223,dy:.30-.195*g223-bob223,rot:-.08-.17*g223+place223*1.35,flip:1,scale:.90+.22*g223}]}}
 if(kind==='puzzlefriend'){var g224=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var fit224=Math.sin(t*7.8)*.025*g224;
  var bob224=Math.abs(Math.cos(t*7.8))*.014*g224;
  return{kind:kind,hands:[
   {dx:.36-.125*g224+fit224,dy:.30-.195*g224-bob224,rot:-.08-.17*g224+fit224*1.35,flip:1,scale:.90+.22*g224}]}}
 if(kind==='moviefriend'){var g225=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var watch225=Math.sin(t*8.0)*.025*g225;
  var bob225=Math.abs(Math.cos(t*8.0))*.014*g225;
  return{kind:kind,hands:[
   {dx:.36-.125*g225+watch225,dy:.30-.195*g225-bob225,rot:-.08-.17*g225+watch225*1.35,flip:1,scale:.90+.22*g225}]}}
 if(kind==='fishingfriend'){var g226=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var fish226=Math.sin(t*8.3)*.025*g226;
  var bob226=Math.abs(Math.cos(t*8.3))*.014*g226;
  return{kind:kind,hands:[
   {dx:.36-.125*g226+fish226,dy:.30-.195*g226-bob226,rot:-.08-.17*g226+fish226*1.35,flip:1,scale:.90+.22*g226}]}}
 if(kind==='kitefriend'){var g227=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var kite227=Math.sin(t*8.4)*.025*g227;
  var bob227=Math.abs(Math.cos(t*8.4))*.014*g227;
  return{kind:kind,hands:[
   {dx:.36-.125*g227+kite227,dy:.30-.195*g227-bob227,rot:-.08-.17*g227+kite227*1.35,flip:1,scale:.90+.22*g227}]}}
 if(kind==='blocksfriend'){var g228=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var blocks228=Math.sin(t*8.6)*.025*g228;
  var bob228=Math.abs(Math.cos(t*8.6))*.014*g228;
  return{kind:kind,hands:[
   {dx:.36-.125*g228+blocks228,dy:.30-.195*g228-bob228,rot:-.08-.17*g228+blocks228*1.35,flip:1,scale:.90+.22*g228}]}}
 if(kind==='sandfriend'){var g229=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var sand229=Math.sin(t*8.7)*.025*g229;
  var bob229=Math.abs(Math.cos(t*8.7))*.014*g229;
  return{kind:kind,hands:[
   {dx:.36-.125*g229+sand229,dy:.30-.195*g229-bob229,rot:-.08-.17*g229+sand229*1.35,flip:1,scale:.90+.22*g229}]}}
 if(kind==='hidefriend'){var g230=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var hide230=Math.sin(t*8.8)*.025*g230;
  var bob230=Math.abs(Math.cos(t*8.8))*.014*g230;
  return{kind:kind,hands:[
   {dx:.36-.125*g230+hide230,dy:.30-.195*g230-bob230,rot:-.08-.17*g230+hide230*1.35,flip:1,scale:.90+.22*g230}]}}
 if(kind==='ropefriend'){var g231=.55+.45*Math.max(0,Math.min(1,+fare98||0));
  var rope231=Math.sin(t*8.9)*.025*g231;
  var bob231=Math.abs(Math.cos(t*8.9))*.014*g231;
  return{kind:kind,hands:[
   {dx:.36-.125*g231+rope231,dy:.30-.195*g231-bob231,rot:-.08-.17*g231+rope231*1.35,flip:1,scale:.90+.22*g231}]}}
 return{kind:'none',hands:[]}}
function drawHand44(c,x,y,s,rot,flip,kind,skin){
 c.save();c.translate(x,y);c.rotate(rot);c.scale(flip*s,s);
 c.lineCap='round';c.lineJoin='round';
 var edge='rgba(90,45,20,.55)';
 function finger(x1,y1,x2,y2,w){c.strokeStyle=edge;c.lineWidth=w+3.2;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();
  c.strokeStyle=skin;c.lineWidth=w;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()}
 /* كم القميص عند الرسغ */
 c.fillStyle=skin;c.beginPath();c.roundRect(-13,16,26,15,5);c.fill();c.strokeStyle=edge;c.lineWidth=2;c.stroke();
 c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=2.4;c.beginPath();c.moveTo(-13,19);c.lineTo(13,19);c.stroke();
 if(kind==='point'){
  finger(-4,-8,-13,-26,8.5); /* سبابة ممدودة لأعلى-يسار (اتجاه الإشارة) */
  [-9,-2,5,11].forEach(function(fx,i){finger(fx,2,fx+(i-1.5)*1.5,-7-(i===1||i===2?2:0),7.5)});
  finger(12,8,4,0,8); /* إبهام مطوي فوق الأصابع */
 }else if(kind==='thumb'){
  finger(-9,4,-11,-24,9.5); /* إبهام مرفوع */
  [-4,3,9].forEach(function(fx){finger(fx,6,fx,-4,8)});
  finger(13,10,6,2,7.5);
 }else if(kind==='clap'){ /* كف تصفيق: أصابع مضمومة مستقيمة وإبهام ملتصق */
  [[-9,-30],[-3,-34],[3,-33],[9,-28]].forEach(function(f){finger(f[0]*.8,-6,f[0],f[1],7.8)});
  finger(11,6,15,-10,7.6);
 }else if(kind==='wow'){ /* كف دهشة على الخد: أصابع مفتوحة لأعلى وإبهام نحو الوجه */
  [[-15,-22],[-6,-32],[4,-32],[13,-24]].forEach(function(f){finger(f[0]*.62,-6,f[0],f[1],7.6)});
  finger(-11,5,-20,-4,8);
 }else if(kind==='sad'){ /* كف حزن على الجبهة: أصابع مضمومة منحنية وإبهام مطوي */
  [[-10,-20],[-4,-26],[3,-26],[9,-20]].forEach(function(f){finger(f[0]*.72,-5,f[0],f[1],7.8)});
  finger(11,7,4,1,7.8);
 }else if(kind==='think'){ /* كف تفكير على الذقن: سبابة وإبهام يمسكان الذقن وباقي الأصابع مطوية */
  finger(-6,-6,-9,-24,8.2); /* سبابة ممدودة على الخد */
  finger(11,4,2,-6,8.4); /* إبهام تحت الذقن */
  [[2,-14],[8,-11]].forEach(function(f){finger(f[0]*.7,-2,f[0],f[1],7.6)});
 }else if(kind==='angry'){ /* قبضة غضب: أصابع مطوية قصيرة وإبهام يعبرها */
  [[-10,-13],[-4,-16],[3,-16],[9,-13]].forEach(function(f){finger(f[0]*.8,-4,f[0],f[1],8.4)});
  finger(12,6,-2,-6,8.6); /* إبهام يعبر القبضة */
 }else if(kind==='fear'){ /* كف خوف دفاعي: أصابع مفتوحة متباعدة بقوة وإبهام خارجي */
  [[-16,-20],[-7,-30],[3,-31],[12,-23]].forEach(function(f){finger(f[0]*.6,-6,f[0],f[1],7.6)});
  finger(12,5,22,-3,8);
 }else if(kind==='love'){ /* كف حب على القلب: أصابع مضمومة منحنية للداخل وإبهام ملتصق */
  [[-10,-19],[-4,-25],[3,-25],[9,-19]].forEach(function(f){finger(f[0]*.72,-5,f[0],f[1],7.8)});
  finger(11,6,16,-7,7.8);
 }else if(kind==='laugh'){ /* كف ضحك على البطن: أصابع مطوية تمسك البطن وإبهام ملتصق */
  [[-10,-14],[-4,-18],[3,-18],[9,-14]].forEach(function(f){finger(f[0]*.8,-4,f[0],f[1],8.2)});
  finger(11,6,15,-6,8);
 }else if(kind==='yawn'){ /* كف تثاؤب يغطي الفم: أصابع مضمومة منحنية وإبهام مطوي */
  [[-10,-16],[-4,-21],[3,-21],[9,-16]].forEach(function(f){finger(f[0]*.75,-5,f[0],f[1],8)});
  finger(11,7,4,1,8);
 }else if(kind==='cry'){ /* كف بكاء يمسح الدموع: أصابع مضمومة منحنية وإبهام مطوي */
  [[-10,-18],[-4,-24],[3,-24],[9,-18]].forEach(function(f){finger(f[0]*.72,-5,f[0],f[1],8)});
  finger(11,7,4,1,8);
 }else if(kind==='win'){ /* قبضة فوز مرفوعة: أصابع مطوية بإحكام وإبهام يعبر أسفلها */
  [[-10,-12],[-4,-15],[3,-15],[9,-12]].forEach(function(f){finger(f[0]*.8,-4,f[0],f[1],8.6)});
  finger(12,8,-3,-3,8.8);
 }else if(kind==='shrug'){ /* كف حيرة مفتوح لأعلى: أصابع قصيرة متباعدة وإبهام خارجي */
  [[-14,-16],[-6,-21],[3,-21],[11,-15]].forEach(function(f){finger(f[0]*.68,-5,f[0],f[1],7.8)});
  finger(11,5,21,-2,8);
 }else if(kind==='dua'){ /* كف دعاء: أصابع مضمومة مستقيمة لأعلى وإبهام ملتصق بالجانب الداخلي */
  [[-9,-29],[-3,-33],[3,-32],[9,-27]].forEach(function(f){finger(f[0]*.8,-6,f[0],f[1],7.8)});
  finger(-11,6,-15,-9,7.6);
 }else if(kind==='salam'){ /* كف سلام على الصدر: أصابع مضمومة مستقيمة وإبهام ملتصق بالجانب */
  [[-9,-27],[-3,-31],[3,-30],[9,-25]].forEach(function(f){finger(f[0]*.8,-6,f[0],f[1],7.8)});
  finger(11,6,15,-8,7.6);
 }else if(kind==='stop'){ /* كف توقف للأمام: أصابع لأعلى مضمومة قليلًا وإبهام خارجي */
  [[-11,-28],[-4,-33],[3,-32],[10,-26]].forEach(function(f){finger(f[0]*.78,-6,f[0],f[1],7.9)});
  finger(11,5,22,-6,8);
 }else if(kind==='beckon'){ /* كف تعال: أصابع منثنية كخطاف نحو البطل وإبهام جانبي */
  [[-11,-17],[-4,-21],[3,-20],[10,-15]].forEach(function(f){finger(f[0]*.8,-5,f[0],f[1],8.1)});
  finger(11,5,20,-4,8);
 }else if(kind==='self'){ /* قبضة أنا: أصابع مطوية وإبهام ممدود أفقيًا نحو الصدر */
  [[-10,-12],[-4,-15],[3,-15],[9,-12]].forEach(function(f){finger(f[0]*.8,-4,f[0],f[1],8.6)});
  finger(-6,2,-26,-4,9.5);
 }else if(kind==='listen'){ /* كف اسمعني: أصابع مضمومة مقعّرة كقمع حول الأذن */
  [[-11,-24],[-4,-28],[3,-27],[10,-22]].forEach(function(f){finger(f[0]*.72,-6,f[0],f[1],8.2)});
  finger(11,6,13,-9,7.8);
 }else if(kind==='ok'){ /* كف تمام: ثلاث أصابع مرفوعة ودائرة إبهام وسبابة أسفلها */
  [[-2,-32],[6,-33],[13,-28]].forEach(function(f){finger(f[0]*.75,-8,f[0],f[1],7.8)});
  finger(-12,-4,-6,-17,8.2); /* سبابة منحنية نحو الإبهام */
  finger(2,6,-5,-13,8.6); /* إبهام يقابل السبابة في دائرة */
 }else if(kind==='letsgo'){ /* كف يلا: أصابع مضمومة مائلة للأمام وإبهام مفتوح يدفع */
  [[-11,-26],[-4,-30],[3,-29],[10,-24]].forEach(function(f){finger(f[0]*.6,-8,f[0],f[1],7.8)});
  finger(9,4,19,-8,8.4); /* إبهام مفتوح جانبًا */
 }else if(kind==='nono'){ /* كف لا لا: سبابة طويلة مرفوعة وباقي الأصابع مطوية وإبهام يعبرها */
  finger(-3,-8,-4,-34,8.6); /* سبابة الرفض */
  [[4,-13],[10,-11]].forEach(function(f){finger(f[0]*.8,-3,f[0],f[1],7.8)});
  finger(12,7,0,-4,8.4); /* إبهام يعبر الأصابع المطوية */
 }else if(kind==='idea'){ /* كف وجدتها: سبابة طويلة لأعلى وباقي الأصابع مطوية وشرارة حول الطرف */
  finger(-2,-8,-2,-38,8.6); /* سبابة اللمعة */
  [[5,-13],[11,-11]].forEach(function(f){finger(f[0]*.8,-3,f[0],f[1],7.8)});
  finger(12,7,1,-4,8.4); /* إبهام يعبر الأصابع المطوية */
  c.strokeStyle='#ffd166';c.lineWidth=3.4;
  [[-16,-46,-9,-40],[14,-46,7,-40],[-2,-52,-2,-44]].forEach(function(r){
   c.beginPath();c.moveTo(r[0],r[1]);c.lineTo(r[2],r[3]);c.stroke()});
 }else if(kind==='hug'){ /* كف حضن: أصابع مفتوحة منحنية للداخل وإبهام داخلي يستقبل */
  [[-15,-19],[-8,-27],[1,-29],[10,-24]].forEach(function(f){finger(f[0]*.62,-7,f[0],f[1],7.8)});
  finger(11,5,20,-3,8.4); /* إبهام مفتوح نحو الداخل */
 }else if(kind==='sorry'){ /* كف اعتذار: أصابع مضمومة لأعلى ملتصقة بالكف الآخر وإبهام داخلي */
  [[-8,-29],[-3,-33],[3,-32],[8,-27]].forEach(function(f){finger(f[0]*.82,-6,f[0],f[1],7.8)});
  finger(-11,6,-17,-8,7.6); /* إبهام نحو الداخل يلتصق بالكف المقابل */
 }else if(kind==='please'){ /* كف رجاء: راحة مفتوحة لأعلى أصابعها مجتمعة ممدودة للأمام */
  [[-9,-24],[-3,-28],[3,-27],[9,-22]].forEach(function(f){finger(f[0]*.8,-5,f[0],f[1],7.8)});
  finger(-11,4,-19,-6,7.6); /* إبهام مفتوح جانبيًا */
 }else if(kind==='bravo'){ /* كف برافو: إبهام طويل مرفوع وأصابع مطوية بإحكام */
  finger(-9,4,-12,-27,9.8); /* إبهام التشجيع */
  [[-3,-6],[4,-7],[10,-5]].forEach(function(f){finger(f[0]*.8,4,f[0],f[1],8.2)});
  finger(13,9,5,1,7.8);
 }else if(kind==='calm'){ /* كف اهدى: أصابع مفتوحة منحنية لأسفل وإبهام جانبي */
  [[-14,-15],[-6,-20],[3,-20],[11,-14]].forEach(function(f){finger(f[0]*.68,-5,f[0],f[1],7.8)});
  finger(11,5,20,-1,8);
 }else if(kind==='whisper'){ /* كف وشوش: أصابع مقعّرة منحنية تحجب جانب الفم وإبهام يعبر أسفلها */
  [[-13,-20],[-6,-26],[2,-26],[9,-21]].forEach(function(f){finger(f[0]*.66,-6,f[0],f[1],8.2)});
  finger(12,7,-3,-5,8.4); /* إبهام يعبر الكف كحاجب للسر */
 }else if(kind==='warn'){ /* كف تحذير: سبابة طويلة تنكز للأمام وباقي الأصابع مطوية وعلامتا تنبيه */
  finger(-3,-8,-6,-36,8.8); /* سبابة التحذير */
  [[4,-13],[10,-11]].forEach(function(f){finger(f[0]*.8,-3,f[0],f[1],7.8)});
  finger(12,7,0,-4,8.4); /* إبهام يعبر الأصابع المطوية */
  c.strokeStyle='#f59e0b';c.lineWidth=3.6;c.lineCap='round';
  [[-20,-44,-13,-38],[9,-46,4,-39]].forEach(function(r){
   c.beginPath();c.moveTo(r[0],r[1]);c.lineTo(r[2],r[3]);c.stroke()});
 }else if(kind==='wait'){ /* كف انتظار: أصابع مجتمعة مسطّحة تثبّت اللحظة وإبهام جانبي ونقطتا ساعة */
  [[-10,-27],[-4,-31],[3,-30],[9,-25]].forEach(function(f){finger(f[0]*.84,-6,f[0],f[1],7.9)});
  finger(11,5,21,-5,8); /* إبهام مفتوح جانبًا */
  c.fillStyle='#38bdf8';
  [[-16,-42],[12,-44]].forEach(function(d){c.beginPath();c.arc(d[0],d[1],3.4,0,Math.PI*2);c.fill()});
 }else if(kind==='count'){ /* كف عدّ: ثلاث أصابع مرفوعة وباقي الأصابع مطوية وثلاث نقاط عدّ تكبر تباعًا */
  [[-8,-34],[-1,-38],[6,-35]].forEach(function(f){finger(f[0]*.8,-6,f[0],f[1],8.2)});
  finger(12,-2,12,-13,7.8); /* خنصر مطوي */
  finger(13,8,2,-2,8.4); /* إبهام يعبر أسفل الأصابع */
  c.fillStyle='#22c55e';
  [[-17,-48,3.0],[0,-55,3.8],[17,-48,4.6]].forEach(function(d){c.beginPath();c.arc(d[0],d[1],d[2],0,Math.PI*2);c.fill()});
 }else if(kind==='focus'){ /* كف تركيز: سبابة ووسطى على هيئة V وباقي الأصابع مطوية وحلقتا هدف فوقهما */
  finger(-4,-6,-11,-36,8.2); /* سبابة */
  finger(3,-6,10,-35,8.2); /* وسطى */
  finger(10,-2,11,-14,7.8); /* بنصر مطوي */
  finger(14,2,14,-9,7.4); /* خنصر مطوي */
  finger(13,9,1,-1,8.4); /* إبهام يعبر أسفل الأصابع */
  c.strokeStyle='#f59e0b';c.lineWidth=3;
  c.beginPath();c.arc(0,-52,10,0,Math.PI*2);c.stroke();
  c.lineWidth=2.4;c.beginPath();c.arc(0,-52,5.5,0,Math.PI*2);c.stroke();
  c.fillStyle='#f59e0b';c.beginPath();c.arc(0,-52,2.2,0,Math.PI*2);c.fill();
 }else if(kind==='sleep'){ /* كف نوم: أصابع مضمومة مستقيمة كوسادة وحروف نوم فوقها */
  [[-9,-29],[-3,-33],[3,-32],[9,-27]].forEach(function(f){finger(f[0]*.8,-6,f[0],f[1],7.8)});
  finger(11,6,15,-8,7.6); /* إبهام ملتصق بالجانب */
  c.fillStyle='#38bdf8';c.font='bold 15px sans-serif';c.textAlign='center';
  c.fillText('Z',-14,-44);c.font='bold 11px sans-serif';c.fillText('Z',-4,-54);
 }else if(kind==='strong'){ /* قبضة عضلات: أصابع مطوية بإحكام وإبهام يعبرها وخطوط قوة فوقها */
  [[-10,-13],[-4,-16],[3,-16],[9,-13]].forEach(function(f){finger(f[0]*.8,-4,f[0],f[1],8.8)});
  finger(12,7,-3,-5,9.0); /* إبهام يعبر القبضة */
  c.strokeStyle='#ef4444';c.lineWidth=3.6;c.lineCap='round';
  [[-19,-30,-12,-24],[0,-36,0,-27],[19,-30,12,-24]].forEach(function(r){
   c.beginPath();c.moveTo(r[0],r[1]);c.lineTo(r[2],r[3]);c.stroke()});
 }else if(kind==='cold'){ /* كف بردانة: أصابع قابضة منحنية على الذراع وندفة ثلج فوقها */
  [[-11,-20],[-4,-24],[4,-23],[11,-18]].forEach(function(f){finger(f[0]*.8,-5,f[0],f[1],8.4)});
  finger(13,5,2,-6,8.8); /* إبهام يقبض على الذراع المقابلة */
  c.strokeStyle='#38bdf8';c.lineWidth=2.8;c.lineCap='round';
  [[0,-44,0,-30],[-7,-41,7,-33],[7,-41,-7,-33]].forEach(function(r){
   c.beginPath();c.moveTo(r[0],r[1]);c.lineTo(r[2],r[3]);c.stroke()});
 }else if(kind==='thirsty'){ /* كف عطشان: أصابع قابضة على كوب ماء وقطرة تنزلق من حافته */
  [[-11,-18],[-4,-22],[4,-21],[11,-16]].forEach(function(f){finger(f[0]*.8,-5,f[0],f[1],8.4)});
  finger(13,5,3,-8,8.8); /* إبهام يقبض على الكوب */
  c.strokeStyle='#0284c7';c.lineWidth=3;c.lineCap='round';c.lineJoin='round';
  c.beginPath();c.moveTo(-13,-34);c.lineTo(-10,-16);c.lineTo(10,-16);c.lineTo(13,-34);c.stroke();
  c.fillStyle='rgba(56,189,248,.55)';c.beginPath();
  c.moveTo(-12,-32);c.lineTo(12,-32);c.lineTo(10,-18);c.lineTo(-10,-18);c.closePath();c.fill();
  c.fillStyle='#0284c7';c.beginPath();
  c.moveTo(0,-52);c.quadraticCurveTo(6,-42,0,-38);c.quadraticCurveTo(-6,-42,0,-52);c.fill();
 }else if(kind==='hungry'){ /* كف جعان: أصابع تحمل طبقًا ساخنًا يتصاعد منه البخار */
  [[-14,-4],[-6,-7],[3,-7],[12,-4]].forEach(function(f){finger(f[0]*.7,8,f[0],f[1],8.4)});
  finger(15,10,8,-2,8.8); /* إبهام يسند الطبق */
  c.fillStyle='#f8fafc';c.strokeStyle='#94a3b8';c.lineWidth=2.6;c.lineJoin='round';
  c.beginPath();c.ellipse(0,-12,24,8,0,0,Math.PI*2);c.fill();c.stroke();
  c.fillStyle='#f59e0b';c.beginPath();c.ellipse(0,-15,15,5.5,0,Math.PI,0);c.fill();
  c.fillStyle='#dc2626';[[-8,-17],[0,-19],[8,-17]].forEach(function(d){c.beginPath();c.arc(d[0],d[1],2.6,0,Math.PI*2);c.fill()});
  c.strokeStyle='rgba(100,116,139,.85)';c.lineWidth=2.4;c.lineCap='round';
  [-8,0,8].forEach(function(x){c.beginPath();c.moveTo(x,-26);c.quadraticCurveTo(x+4,-33,x,-40);c.stroke()});
 }else if(kind==='sick'){ /* كف عيان: أصابع تقبض على ترمومتر أحمر العمود */
  [[-11,-16],[-4,-20],[4,-19],[11,-14]].forEach(function(f){finger(f[0]*.8,-5,f[0],f[1],8.4)});
  finger(13,5,3,-6,8.8); /* إبهام يقبض على الترمومتر */
  c.fillStyle='#f8fafc';c.strokeStyle='#94a3b8';c.lineWidth=2.4;c.lineJoin='round';
  c.beginPath();c.roundRect(-5,-52,10,38,5);c.fill();c.stroke();
  c.fillStyle='#dc2626';c.beginPath();c.roundRect(-1.8,-40,3.6,24,1.8);c.fill();
  c.beginPath();c.arc(0,-12,5.5,0,Math.PI*2);c.fill();
  c.strokeStyle='#64748b';c.lineWidth=1.6;c.lineCap='round';
  [-46,-40,-34,-28].forEach(function(y){c.beginPath();c.moveTo(2,y);c.lineTo(5,y);c.stroke()});
  c.fillStyle='#dc2626';c.beginPath();c.roundRect(-3,-66,6,16,2);c.fill();
  c.beginPath();c.roundRect(-8,-61,16,6,2);c.fill();
 }else if(kind==='tired'){ /* كف تعبان: أصابع مسطّحة تمسح وقطرات عرق فوقها */
  [[-12,-14],[-5,-18],[3,-18],[10,-14]].forEach(function(f){finger(f[0]*.8,-5,f[0],f[1],8.6)});
  finger(13,4,4,-5,8.8); /* إبهام مضموم لمسح الجبهة */
  c.fillStyle='#38bdf8';c.strokeStyle='#0369a1';c.lineWidth=1.8;c.lineJoin='round';
  [[-20,-34,6],[0,-46,7.5],[20,-34,6],[-10,-58,5],[12,-56,5]].forEach(function(d){
   c.beginPath();c.moveTo(d[0],d[1]-d[2]*1.5);
   c.quadraticCurveTo(d[0]+d[2],d[1],d[0],d[1]+d[2]*.8);
   c.quadraticCurveTo(d[0]-d[2],d[1],d[0],d[1]-d[2]*1.5);c.fill();c.stroke()});
 }else if(kind==='hot'){ /* كف حرّان: أصابع مضمومة تهوّي وموجات حر وشمس فوقها */
  [[-11,-16],[-4,-19],[3,-19],[10,-15]].forEach(function(f){finger(f[0]*.8,-5,f[0],f[1],8.6)});
  finger(13,4,5,-5,8.8); /* إبهام مضموم للتهوية */
  c.strokeStyle='#f97316';c.lineWidth=3;c.lineCap='round';
  [-18,-8,2].forEach(function(x){c.beginPath();c.moveTo(x,-30);
   c.quadraticCurveTo(x+5,-38,x,-46);c.quadraticCurveTo(x-5,-54,x,-62);c.stroke()});
  c.fillStyle='#facc15';c.strokeStyle='#d97706';c.lineWidth=2;
  c.beginPath();c.arc(22,-52,8,0,Math.PI*2);c.fill();c.stroke();
  c.strokeStyle='#f59e0b';c.lineWidth=2.6;
  for(var ri=0;ri<8;ri++){var ra=ri*Math.PI/4;
   c.beginPath();c.moveTo(22+Math.cos(ra)*11,-52+Math.sin(ra)*11);
   c.lineTo(22+Math.cos(ra)*16,-52+Math.sin(ra)*16);c.stroke()}
 }else if(kind==='sleepy'){ /* قبضة نعسان: أصابع مطوية تفرك وZzz ونجوم فوقها */
  [[-11,-9],[-4,-11],[3,-11],[10,-8]].forEach(function(f){finger(f[0]*.8,-2,f[0],f[1],9)});
  finger(13,5,3,-4,9); /* إبهام مطوي فوق القبضة للفرك */
  c.fillStyle='#6366f1';c.strokeStyle='#4338ca';c.lineWidth=1.6;c.lineJoin='round';
  c.font='900 15px system-ui,sans-serif';c.fillText('Z',-24,-34);
  c.font='900 20px system-ui,sans-serif';c.fillText('Z',-10,-52);
  c.font='900 26px system-ui,sans-serif';c.fillText('Z',8,-74);
  c.fillStyle='#facc15';c.strokeStyle='#d97706';c.lineWidth=1.6;
  [[26,-38,7],[-30,-62,5.5],[30,-66,5]].forEach(function(st){
   c.beginPath();
   c.moveTo(st[0],st[1]-st[2]);c.quadraticCurveTo(st[0],st[1],st[0]+st[2],st[1]);
   c.quadraticCurveTo(st[0],st[1],st[0],st[1]+st[2]);
   c.quadraticCurveTo(st[0],st[1],st[0]-st[2],st[1]);
   c.quadraticCurveTo(st[0],st[1],st[0],st[1]-st[2]);
   c.fill();c.stroke()});
 }else if(kind==='makeup'){ /* يد صلح: أصابع مضمومة ممدودة للمصافحة وقلب وشرارات فوقها */
  [[-11,-26],[-4,-30],[3,-30],[10,-25]].forEach(function(f){finger(f[0]*.8,-6,f[0],f[1],8.4)});
  finger(13,2,19,-12,8.6); /* إبهام مرفوع على جانب المصافحة */
  c.fillStyle='#f472b6';c.strokeStyle='#be185d';c.lineWidth=2;c.lineJoin='round';
  c.beginPath();c.moveTo(0,-40);
  c.bezierCurveTo(-16,-56,-6,-70,0,-60);
  c.bezierCurveTo(6,-70,16,-56,0,-40);
  c.fill();c.stroke();
  c.fillStyle='#facc15';c.strokeStyle='#d97706';c.lineWidth=1.6;
  [[-26,-48,6],[26,-52,6.5],[-24,-70,5]].forEach(function(st){
   c.beginPath();
   c.moveTo(st[0],st[1]-st[2]);c.quadraticCurveTo(st[0],st[1],st[0]+st[2],st[1]);
   c.quadraticCurveTo(st[0],st[1],st[0],st[1]+st[2]);
   c.quadraticCurveTo(st[0],st[1],st[0]-st[2],st[1]);
   c.quadraticCurveTo(st[0],st[1],st[0],st[1]-st[2]);
   c.fill();c.stroke()});
 }else if(kind==='dance'){ /* يد رقص: أصابع مفتوحة تتمايل ونغمة موسيقية فوقها */
  [[-14,-22],[-6,-31],[3,-32],[11,-25]].forEach(function(f){finger(f[0]*.62,-6,f[0],f[1],7.6)});
  finger(12,5,21,-4,8);
  c.strokeStyle='#7c3aed';c.fillStyle='#a855f7';c.lineWidth=3.4;c.lineCap='round';
  c.beginPath();c.moveTo(8,-66);c.lineTo(8,-44);c.stroke();
  c.beginPath();c.moveTo(8,-66);c.quadraticCurveTo(20,-62,18,-50);
  c.quadraticCurveTo(14,-58,8,-58);c.closePath();c.fill();
  c.save();c.translate(2,-42);c.rotate(-.35);
  c.beginPath();c.ellipse(0,0,7.5,5.2,0,0,Math.PI*2);c.fill();c.restore();
  c.strokeStyle='#0d9488';c.fillStyle='#2dd4bf';c.lineWidth=2.8;
  c.beginPath();c.moveTo(-16,-56);c.lineTo(-16,-40);c.stroke();
  c.save();c.translate(-20,-38);c.rotate(-.35);
  c.beginPath();c.ellipse(0,0,5.6,4,0,0,Math.PI*2);c.fill();c.restore();
 }else if(kind==='read'){ /* يد قراءة: أصابع تمسك حافة كتاب مفتوح بسطور ونجوم فوقه */
  [[-13,-20],[-5,-27],[4,-27],[12,-20]].forEach(function(f){finger(f[0]*.7,-6,f[0],f[1],7.8)});
  finger(12,4,20,-6,8.2);
  c.fillStyle='#fff7e6';c.strokeStyle='#92400e';c.lineWidth=2.4;c.lineJoin='round';
  c.beginPath();c.moveTo(0,-34);
  c.quadraticCurveTo(-14,-42,-28,-38);c.lineTo(-28,-62);
  c.quadraticCurveTo(-14,-66,0,-58);
  c.quadraticCurveTo(14,-66,28,-62);c.lineTo(28,-38);
  c.quadraticCurveTo(14,-42,0,-34);c.closePath();c.fill();c.stroke();
  c.strokeStyle='#b45309';c.lineWidth=2;
  c.beginPath();c.moveTo(0,-58);c.lineTo(0,-34);c.stroke();
  c.strokeStyle='rgba(120,80,30,.75)';c.lineWidth=2.2;c.lineCap='round';
  [-52,-46,-40].forEach(function(y){
   c.beginPath();c.moveTo(-23,y);c.quadraticCurveTo(-12,y-3,-4,y);c.stroke();
   c.beginPath();c.moveTo(4,y);c.quadraticCurveTo(12,y-3,23,y);c.stroke()});
  c.fillStyle='#facc15';c.strokeStyle='#d97706';c.lineWidth=1.6;
  [[-30,-74,6],[30,-78,6.5],[0,-84,5]].forEach(function(st){
   c.beginPath();
   c.moveTo(st[0],st[1]-st[2]);c.quadraticCurveTo(st[0],st[1],st[0]+st[2],st[1]);
   c.quadraticCurveTo(st[0],st[1],st[0],st[1]+st[2]);
   c.quadraticCurveTo(st[0],st[1],st[0]-st[2],st[1]);
   c.quadraticCurveTo(st[0],st[1],st[0],st[1]-st[2]);
   c.fill();c.stroke()});
 }else if(kind==='ball'){ /* يد لعب: كف مفتوح ينطّط كرة قدم فوقه وأقواس حركة */
  [[-14,-22],[-6,-31],[3,-32],[11,-25]].forEach(function(f){finger(f[0]*.62,-6,f[0],f[1],7.6)});
  finger(12,5,21,-4,8);
  c.strokeStyle='#16a34a';c.lineWidth=2.6;c.lineCap='round';
  c.beginPath();c.arc(0,-58,27,Math.PI*1.15,Math.PI*1.55);c.stroke();
  c.beginPath();c.arc(0,-58,27,Math.PI*1.45,Math.PI*1.85);c.stroke();
  c.fillStyle='#ffffff';c.strokeStyle='#1f2937';c.lineWidth=2.6;
  c.beginPath();c.arc(0,-58,21,0,Math.PI*2);c.fill();c.stroke();
  c.fillStyle='#1f2937';
  c.beginPath();
  for(var pi=0;pi<5;pi++){var pa=-Math.PI/2+pi*Math.PI*2/5;
   var px=Math.cos(pa)*7.5,py=-58+Math.sin(pa)*7.5;
   if(pi===0)c.moveTo(px,py);else c.lineTo(px,py)}
  c.closePath();c.fill();
  c.strokeStyle='#1f2937';c.lineWidth=2;
  for(var pj=0;pj<5;pj++){var qa=-Math.PI/2+pj*Math.PI*2/5;
   c.beginPath();c.moveTo(Math.cos(qa)*7.5,-58+Math.sin(qa)*7.5);
   c.lineTo(Math.cos(qa)*20,-58+Math.sin(qa)*20);c.stroke()}
 }else if(kind==='paint'){ /* يد رسم: أصابع تمسك فرشاة فوق لوحة ألوان وقوس قزح */
  [[-13,-21],[-5,-28],[4,-28],[12,-22]].forEach(function(f){finger(f[0]*.66,-6,f[0],f[1],7.6)});
  finger(12,5,21,-5,8);
  /* لوحة ألوان خشبية بيضاوية بنقط ملوّنة وفتحة إبهام */
  c.save();c.translate(-4,-52);c.rotate(-.18);
  c.fillStyle='#d9a05b';c.strokeStyle='#92400e';c.lineWidth=2.4;
  c.beginPath();c.ellipse(0,0,30,20,0,0,Math.PI*2);c.fill();c.stroke();
  c.fillStyle='#fff7e6';c.strokeStyle='#92400e';c.lineWidth=1.8;
  c.beginPath();c.ellipse(13,7,6,4.4,0,0,Math.PI*2);c.fill();c.stroke();
  [['#ef4444',-19,-8],['#f97316',-7,-12],['#facc15',6,-11],['#22c55e',-20,5],['#3b82f6',-8,2],['#a855f7',3,7]].forEach(function(d){
   c.fillStyle=d[0];c.beginPath();c.arc(d[1],d[2],5,0,Math.PI*2);c.fill();
   c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.arc(d[1]-1.6,d[2]-1.6,1.7,0,Math.PI*2);c.fill()});
  c.restore();
  /* فرشاة مائلة من بين الأصابع نحو اللوحة، رأسها ملوّن */
  c.strokeStyle='#92400e';c.lineWidth=5;c.lineCap='round';
  c.beginPath();c.moveTo(16,-14);c.lineTo(-2,-44);c.stroke();
  c.strokeStyle='#d1d5db';c.lineWidth=6.4;
  c.beginPath();c.moveTo(1,-39);c.lineTo(-3,-46);c.stroke();
  c.fillStyle='#ef4444';c.beginPath();
  c.moveTo(-3,-46);c.quadraticCurveTo(-9,-56,-12,-60);
  c.quadraticCurveTo(-4,-57,1,-50);c.closePath();c.fill();
  /* قوس قزح صغير فوق اللوحة */
  [['#ef4444',24],['#facc15',19],['#22c55e',14],['#3b82f6',9]].forEach(function(a){
   c.strokeStyle=a[0];c.lineWidth=3.4;c.lineCap='round';
   c.beginPath();c.arc(-16,-66,a[1],Math.PI*1.08,Math.PI*1.92);c.stroke()});
 }else if(kind==='wash'){ /* يد غسل: أصابع منحنية ورغوة صابون وفقاعات وقطرة ماء */
  [[-13,-19],[-5,-25],[4,-25],[12,-20]].forEach(function(f){finger(f[0]*.66,-6,f[0],f[1],7.6)});
  finger(12,5,20,-4,8);
  /* رغوة بيضاء فوق الأصابع */
  [[-14,-24,8],[-4,-30,9.5],[7,-29,8.5],[15,-22,7],[-9,-18,6.5],[3,-19,7]].forEach(function(b){
   c.fillStyle='rgba(255,255,255,.95)';c.strokeStyle='rgba(125,211,252,.9)';c.lineWidth=1.8;
   c.beginPath();c.arc(b[0],b[1],b[2],0,Math.PI*2);c.fill();c.stroke();
   c.fillStyle='rgba(186,230,253,.8)';c.beginPath();c.arc(b[0]-b[2]*.35,b[1]-b[2]*.35,b[2]*.28,0,Math.PI*2);c.fill()});
  /* فقاعات صاعدة وقطرة ماء */
  [[-22,-42,4.5],[18,-46,5.5],[2,-52,3.6]].forEach(function(b){
   c.fillStyle='rgba(186,230,253,.45)';c.strokeStyle='rgba(56,189,248,.95)';c.lineWidth=1.8;
   c.beginPath();c.arc(b[0],b[1],b[2],0,Math.PI*2);c.fill();c.stroke()});
  c.fillStyle='rgba(56,189,248,.95)';c.beginPath();
  c.moveTo(0,-66);c.quadraticCurveTo(7,-54,6,-48);
  c.quadraticCurveTo(4,-43,0,-43);c.quadraticCurveTo(-4,-43,-6,-48);
  c.quadraticCurveTo(-7,-54,0,-66);c.fill();
 }else if(kind==='eat'){ /* يد أكل: أصابع تمسك ساندويتشًا مثلثًا محمّصًا وفتات */
  [[-13,-14],[-5,-19],[4,-19],[12,-15]].forEach(function(f){finger(f[0]*.66,-2,f[0],f[1],7.6)});
  finger(12,7,20,-2,8);
  /* ساندويتش مثلث: خبز محمّص وخس وطماطم وجبن */
  c.fillStyle='#f6c177';c.strokeStyle='rgba(146,84,32,.9)';c.lineWidth=2.2;
  c.beginPath();c.moveTo(-24,-18);c.lineTo(22,-30);c.lineTo(14,2);c.lineTo(-16,-2);c.closePath();c.fill();c.stroke();
  c.strokeStyle='#65a30d';c.lineWidth=4;c.beginPath();
  c.moveTo(-20,-12);c.quadraticCurveTo(-8,-6,2,-11);c.quadraticCurveTo(10,-15,16,-9);c.stroke();
  c.fillStyle='#ef4444';c.beginPath();c.arc(-4,-17,5.5,0,Math.PI*2);c.fill();
  c.fillStyle='#facc15';c.beginPath();c.moveTo(-14,-20);c.lineTo(8,-24);c.lineTo(2,-14);c.closePath();c.fill();
  /* تحميص على وجه الخبز وفتات متساقط */
  c.fillStyle='rgba(217,119,6,.55)';
  [[-12,-24,3.2],[6,-27,2.6],[-2,-21,2.2]].forEach(function(b){
   c.beginPath();c.arc(b[0],b[1],b[2],0,Math.PI*2);c.fill()});
  [[-8,10,2.6],[4,14,2.1],[14,9,1.8]].forEach(function(b){
   c.fillStyle='#d97706';c.beginPath();c.arc(b[0],b[1],b[2],0,Math.PI*2);c.fill()});
 }else if(kind==='wake'){ /* كف استيقاظ: أصابع مفتوحة تتمدد وشمس صغيرة بأشعة */
  [[-13,-16],[-5,-21],[4,-21],[12,-17]].forEach(function(f){finger(f[0]*.66,-2,f[0],f[1],7.6)});
  finger(12,7,20,-2,8);
  /* شمس صباحية فوق الكف */
  c.strokeStyle='#f59e0b';c.lineWidth=3;c.lineCap='round';
  for(var i156=0;i156<8;i156++){var a156=i156*Math.PI/4;
   c.beginPath();c.moveTo(Math.cos(a156)*13,-40+Math.sin(a156)*13);
   c.lineTo(Math.cos(a156)*19,-40+Math.sin(a156)*19);c.stroke()}
  c.fillStyle='#fbbf24';c.strokeStyle='rgba(180,83,9,.9)';c.lineWidth=2;
  c.beginPath();c.arc(0,-40,11,0,Math.PI*2);c.fill();c.stroke();
  c.fillStyle='#92400e';
  c.beginPath();c.arc(-3.5,-42,1.6,0,Math.PI*2);c.fill();
  c.beginPath();c.arc(3.5,-42,1.6,0,Math.PI*2);c.fill();
  c.strokeStyle='#92400e';c.lineWidth=1.8;c.beginPath();c.arc(0,-39,4.5,.15*Math.PI,.85*Math.PI);c.stroke();
 }else if(kind==='brush'){ /* يد تنظيف: فرشاة أسنان برغوة وسنّ يلمع */
  /* مقبض الفرشاة مائل لأعلى */
  c.strokeStyle='#0ea5e9';c.lineWidth=7;c.lineCap='round';
  c.beginPath();c.moveTo(-4,16);c.lineTo(16,-26);c.stroke();
  c.strokeStyle='#38bdf8';c.lineWidth=3;
  c.beginPath();c.moveTo(-1,10);c.lineTo(15,-22);c.stroke();
  /* رأس الفرشاة وشعيراته */
  c.fillStyle='#0284c7';c.strokeStyle='rgba(2,80,120,.9)';c.lineWidth=1.8;
  c.beginPath();c.roundRect(10,-38,15,13,4);c.fill();c.stroke();
  c.strokeStyle='#e0f2fe';c.lineWidth=2.2;
  for(var i157=0;i157<4;i157++){c.beginPath();
   c.moveTo(13+i157*3.4,-38);c.lineTo(13+i157*3.4,-44);c.stroke()}
  /* رغوة معجون فوق الشعيرات */
  c.fillStyle='rgba(255,255,255,.95)';
  [[12,-45,4.6],[18,-48,5.4],[24,-45,4.2]].forEach(function(b){
   c.beginPath();c.arc(b[0],b[1],b[2],0,Math.PI*2);c.fill()});
  /* سنّ أبيض يلمع بجوار الفرشاة */
  c.fillStyle='#ffffff';c.strokeStyle='rgba(100,116,139,.85)';c.lineWidth=1.8;
  c.beginPath();c.moveTo(-26,-34);c.quadraticCurveTo(-26,-46,-17,-46);
  c.quadraticCurveTo(-8,-46,-8,-34);c.quadraticCurveTo(-8,-28,-12,-24);
  c.quadraticCurveTo(-14,-20,-17,-25);c.quadraticCurveTo(-20,-20,-22,-24);
  c.quadraticCurveTo(-26,-28,-26,-34);c.closePath();c.fill();c.stroke();
  c.strokeStyle='#f59e0b';c.lineWidth=2.2;c.lineCap='round';
  [[-32,-48],[-4,-50]].forEach(function(sp){
   c.beginPath();c.moveTo(sp[0]-4,sp[1]);c.lineTo(sp[0]+4,sp[1]);
   c.moveTo(sp[0],sp[1]-4);c.lineTo(sp[0],sp[1]+4);c.stroke()});
  /* أصابع تقبض على المقبض */
  [[-9,-4],[-2,-9],[5,-13]].forEach(function(f){finger(f[0],f[1]+10,f[0]+3,f[1],7.4)});
  finger(12,7,20,-2,8);
 }else if(kind==='dress'){ /* يد لبس: تيشرت على شماعة يُشد لتحت */
  /* خطاف الشماعة */
  c.strokeStyle='#64748b';c.lineWidth=3.4;c.lineCap='round';
  c.beginPath();c.arc(2,-40,7,Math.PI*.9,Math.PI*2.05);c.stroke();
  c.beginPath();c.moveTo(2,-33);c.lineTo(2,-24);c.stroke();
  /* قضيبا الشماعة */
  c.beginPath();c.moveTo(2,-24);c.lineTo(-30,-10);
  c.moveTo(2,-24);c.lineTo(34,-10);c.stroke();
  /* جسم التيشرت بأكمام قصيرة */
  c.fillStyle='#f97316';c.strokeStyle='rgba(154,52,18,.9)';c.lineWidth=2.2;
  c.beginPath();c.moveTo(-14,-22);c.lineTo(-34,-12);c.lineTo(-26,2);
  c.lineTo(-18,-2);c.lineTo(-18,30);c.lineTo(22,30);c.lineTo(22,-2);
  c.lineTo(30,2);c.lineTo(38,-12);c.lineTo(18,-22);
  c.quadraticCurveTo(2,-13,-14,-22);c.closePath();c.fill();c.stroke();
  /* ياقة وشريط أسفل وجيب */
  c.strokeStyle='#ffedd5';c.lineWidth=3;
  c.beginPath();c.moveTo(-13,-21);c.quadraticCurveTo(2,-12,17,-21);c.stroke();
  c.beginPath();c.moveTo(-18,23);c.lineTo(22,23);c.stroke();
  c.fillStyle='#ffedd5';c.strokeStyle='rgba(154,52,18,.8)';c.lineWidth=1.8;
  c.beginPath();c.roundRect(-4,4,13,11,2);c.fill();c.stroke();
  /* نجمة جاهزية بجوار التيشرت */
  c.fillStyle='#facc15';c.strokeStyle='rgba(161,98,7,.9)';c.lineWidth=1.8;
  c.beginPath();
  for(var i158=0;i158<10;i158++){var a158=-Math.PI/2+i158*Math.PI/5;
   var r158=i158%2?4.2:9.5;
   var px158=-34+Math.cos(a158)*r158,py158=-34+Math.sin(a158)*r158;
   if(i158===0)c.moveTo(px158,py158);else c.lineTo(px158,py158)}
  c.closePath();c.fill();c.stroke();
  /* أصابع تقبض على طرف التيشرت من تحت */
  [[-12,32],[-2,34],[8,34]].forEach(function(f){finger(f[0],f[1],f[0]+2,f[1]-12,7.4)});
  finger(20,36,24,24,8);
 }else if(kind==='bag'){ /* يد شنطة: شنطة ظهر تُرفع من يدها العلوية */
  /* حزاما الكتف خلف الجسم */
  c.strokeStyle='#1d4ed8';c.lineWidth=6;c.lineCap='round';
  c.beginPath();c.moveTo(-22,-14);c.quadraticCurveTo(-34,8,-24,30);c.stroke();
  c.beginPath();c.moveTo(26,-14);c.quadraticCurveTo(38,8,28,30);c.stroke();
  /* جسم الشنطة */
  c.fillStyle='#2563eb';c.strokeStyle='rgba(23,37,84,.9)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(-26,-18,56,52,13);c.fill();c.stroke();
  /* غطاء علوي بلون أفتح */
  c.fillStyle='#60a5fa';
  c.beginPath();c.roundRect(-26,-18,56,17,8);c.fill();
  c.strokeStyle='rgba(23,37,84,.55)';c.lineWidth=1.8;
  c.beginPath();c.moveTo(-26,-1);c.lineTo(30,-1);c.stroke();
  /* جيب أمامي بسوستة */
  c.fillStyle='#f59e0b';c.strokeStyle='rgba(146,64,14,.9)';c.lineWidth=2;
  c.beginPath();c.roundRect(-15,6,34,24,7);c.fill();c.stroke();
  c.strokeStyle='#fff7ed';c.lineWidth=2.4;
  c.beginPath();c.moveTo(-11,12);c.lineTo(15,12);c.stroke();
  c.fillStyle='#fff7ed';c.beginPath();c.arc(11,12,3,0,7);c.fill();
  /* قلم وكتاب يطلان من الجيب الجانبي */
  c.fillStyle='#ef4444';c.fillRect(31,-2,5,17);
  c.fillStyle='#22c55e';c.fillRect(-35,2,6,15);
  /* نجمة جاهزية بجوار الشنطة */
  c.fillStyle='#facc15';c.strokeStyle='rgba(161,98,7,.9)';c.lineWidth=1.8;
  c.beginPath();
  for(var i159=0;i159<10;i159++){var a159=-Math.PI/2+i159*Math.PI/5;
   var r159=i159%2?4.2:9.5;
   var px159=-36+Math.cos(a159)*r159,py159=-32+Math.sin(a159)*r159;
   if(i159===0)c.moveTo(px159,py159);else c.lineTo(px159,py159)}
  c.closePath();c.fill();c.stroke();
  /* أصابع تقبض على اليد العلوية للشنطة */
  c.strokeStyle='#1e40af';c.lineWidth=5;
  c.beginPath();c.arc(2,-19,11,Math.PI,0);c.stroke();
  [[-8,-30],[1,-33],[10,-30]].forEach(function(f){finger(f[0],f[1],f[0]+1,f[1]+11,7.4)});
  finger(19,-26,14,-17,8);
 }else if(kind==='bus'){ /* يد أتوبيس: أتوبيس مدرسة يُرفع من سقفه */
  /* جسم الأتوبيس الأصفر */
  c.fillStyle='#facc15';c.strokeStyle='rgba(133,77,14,.95)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-38,-20,78,44,10);c.fill();c.stroke();
  /* شريط جانبي برتقالي */
  c.fillStyle='#f97316';c.fillRect(-38,10,78,7);
  /* نوافذ زرقاء */
  c.fillStyle='#bae6fd';c.strokeStyle='rgba(12,74,110,.85)';c.lineWidth=1.8;
  [-31,-13,5].forEach(function(x160){
   c.beginPath();c.roundRect(x160,-14,14,15,3);c.fill();c.stroke()});
  /* باب أمامي بخط عمودي */
  c.fillStyle='#fef08a';c.strokeStyle='rgba(133,77,14,.9)';c.lineWidth=2;
  c.beginPath();c.roundRect(24,-14,13,34,3);c.fill();c.stroke();
  c.beginPath();c.moveTo(30.5,-14);c.lineTo(30.5,20);c.stroke();
  /* كشاف أمامي */
  c.fillStyle='#fff7ed';c.strokeStyle='rgba(133,77,14,.9)';c.lineWidth=1.8;
  c.beginPath();c.arc(38,6,4.5,0,7);c.fill();c.stroke();
  /* عجلتان بمحاور */
  [[-22,25],[22,25]].forEach(function(w160){
   c.fillStyle='#1f2937';c.beginPath();c.arc(w160[0],w160[1],10,0,7);c.fill();
   c.fillStyle='#e5e7eb';c.beginPath();c.arc(w160[0],w160[1],4.2,0,7);c.fill()});
  /* نجمة وصول بجوار الأتوبيس */
  c.fillStyle='#22c55e';c.strokeStyle='rgba(20,83,45,.9)';c.lineWidth=1.8;
  c.beginPath();
  for(var i160=0;i160<10;i160++){var a160=-Math.PI/2+i160*Math.PI/5;
   var r160=i160%2?4.2:9.5;
   var px160=-44+Math.cos(a160)*r160,py160=-32+Math.sin(a160)*r160;
   if(i160===0)c.moveTo(px160,py160);else c.lineTo(px160,py160)}
  c.closePath();c.fill();c.stroke();
  /* أصابع تقبض على سقف الأتوبيس */
  [[-14,-32],[-4,-35],[6,-32]].forEach(function(f){finger(f[0],f[1],f[0]+1,f[1]+12,7.4)});
  finger(16,-29,12,-19,8);
 }else if(kind==='school'){ /* يد مدرسة: مبنى مدرسة يُرفع من سقفه */
  /* جسم المبنى */
  c.fillStyle='#fef3c7';c.strokeStyle='rgba(146,64,14,.95)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-36,-12,72,40,6);c.fill();c.stroke();
  /* سقف أحمر مثلث */
  c.fillStyle='#dc2626';c.strokeStyle='rgba(127,29,29,.95)';c.lineWidth=2.4;
  c.beginPath();c.moveTo(-42,-12);c.lineTo(0,-34);c.lineTo(42,-12);c.closePath();c.fill();c.stroke();
  /* علم يرفرف فوق السقف */
  c.strokeStyle='rgba(55,65,81,.95)';c.lineWidth=2.6;
  c.beginPath();c.moveTo(0,-34);c.lineTo(0,-50);c.stroke();
  c.fillStyle='#16a34a';c.strokeStyle='rgba(20,83,45,.9)';c.lineWidth=1.8;
  c.beginPath();c.moveTo(0,-50);c.lineTo(20,-45);c.lineTo(0,-40);c.closePath();c.fill();c.stroke();
  /* ساعة دائرية تحت السقف */
  c.fillStyle='#ffffff';c.strokeStyle='rgba(146,64,14,.9)';c.lineWidth=2;
  c.beginPath();c.arc(0,-4,8,0,7);c.fill();c.stroke();
  c.strokeStyle='#374151';c.lineWidth=2;
  c.beginPath();c.moveTo(0,-4);c.lineTo(0,-9);c.moveTo(0,-4);c.lineTo(4,-2);c.stroke();
  /* باب أوسط مقوس */
  c.fillStyle='#92400e';c.strokeStyle='rgba(69,26,3,.95)';c.lineWidth=2.2;
  c.beginPath();c.roundRect(-10,6,20,22,8);c.fill();c.stroke();
  c.fillStyle='#facc15';c.beginPath();c.arc(5,18,2.4,0,7);c.fill();
  /* نافذتان زرقاوان */
  c.fillStyle='#bae6fd';c.strokeStyle='rgba(12,74,110,.85)';c.lineWidth=1.8;
  [-30,17].forEach(function(x161){
   c.beginPath();c.roundRect(x161,-4,13,14,3);c.fill();c.stroke();
   c.beginPath();c.moveTo(x161+6.5,-4);c.lineTo(x161+6.5,10);c.stroke()});
  /* جرس ذهبي بجوار المبنى */
  c.fillStyle='#f59e0b';c.strokeStyle='rgba(146,64,14,.95)';c.lineWidth=2;
  c.beginPath();c.arc(44,-28,7,Math.PI,0);c.lineTo(50,-16);c.lineTo(38,-16);c.closePath();c.fill();c.stroke();
  c.fillStyle='#92400e';c.beginPath();c.arc(44,-13,3,0,7);c.fill();
  /* نجمة وصول */
  c.fillStyle='#22c55e';c.strokeStyle='rgba(20,83,45,.9)';c.lineWidth=1.8;
  c.beginPath();
  for(var i161=0;i161<10;i161++){var a161=-Math.PI/2+i161*Math.PI/5;
   var r161=i161%2?4.2:9.5;
   var px161=-46+Math.cos(a161)*r161,py161=-30+Math.sin(a161)*r161;
   if(i161===0)c.moveTo(px161,py161);else c.lineTo(px161,py161)}
  c.closePath();c.fill();c.stroke();
  /* أصابع تقبض على طرفي السقف */
  [[-22,-22],[-12,-27],[14,-26]].forEach(function(f){finger(f[0],f[1],f[0]+1,f[1]+11,7.4)});
  finger(26,-20,21,-11,8);
 }else if(kind==='raise'){ /* يد مرفوعة للإجابة: أصابع مستقيمة وفقاعة حماس */
  /* أقواس حركة الحماس حول اليد */
  c.strokeStyle='rgba(37,99,235,.75)';c.lineWidth=3;
  c.beginPath();c.arc(0,-16,34,Math.PI*1.15,Math.PI*1.55);c.stroke();
  c.beginPath();c.arc(0,-16,34,Math.PI*1.45,Math.PI*1.85);c.stroke();
  /* فقاعة كلام بعلامة تعجب */
  c.fillStyle='#ffffff';c.strokeStyle='rgba(37,99,235,.95)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(24,-58,40,34,12);c.fill();c.stroke();
  c.beginPath();c.moveTo(34,-25);c.lineTo(26,-14);c.lineTo(46,-24);c.closePath();c.fill();c.stroke();
  c.fillStyle='#dc2626';
  c.beginPath();c.roundRect(41,-51,6,17,3);c.fill();
  c.beginPath();c.arc(44,-29,3.4,0,7);c.fill();
  /* نجمة حماس */
  c.fillStyle='#facc15';c.strokeStyle='rgba(146,64,14,.9)';c.lineWidth=1.8;
  c.beginPath();
  for(var i162=0;i162<10;i162++){var a162=-Math.PI/2+i162*Math.PI/5;
   var r162=i162%2?4.2:9.5;
   var px162=-38+Math.cos(a162)*r162,py162=-44+Math.sin(a162)*r162;
   if(i162===0)c.moveTo(px162,py162);else c.lineTo(px162,py162)}
  c.closePath();c.fill();c.stroke();
  /* أصابع مستقيمة ممدودة لأعلى */
  [[-13,-38],[-5,-44],[4,-43],[12,-36]].forEach(function(f){finger(f[0]*.62,-6,f[0],f[1],7.8)});
  finger(11,2,22,-10,8.2); /* إبهام جانبي */
 }else if(kind==='write'){ /* كتابة الواجب: كراسة مسطرة وقلم يخربش ونجمة */
  /* كراسة بيضاء بحافة حمراء وسطور زرقاء */
  c.fillStyle='#ffffff';c.strokeStyle='rgba(37,99,235,.9)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-52,-6,64,52,6);c.fill();c.stroke();
  c.strokeStyle='rgba(220,38,38,.85)';c.lineWidth=2;
  c.beginPath();c.moveTo(-42,-6);c.lineTo(-42,46);c.stroke();
  c.strokeStyle='rgba(96,165,250,.9)';c.lineWidth=2.2;
  [8,20,32].forEach(function(yy){c.beginPath();c.moveTo(-50,yy);c.lineTo(8,yy);c.stroke()});
  /* خربشة مكتوبة على أول سطرين */
  c.strokeStyle='#1e3a8a';c.lineWidth=2.6;c.beginPath();
  for(var i164=0;i164<=16;i164++){var px164=-38+i164*2.4,py164=4+Math.sin(i164*1.7)*3;
   if(i164===0)c.moveTo(px164,py164);else c.lineTo(px164,py164)}
  c.stroke();c.beginPath();
  for(var j164=0;j164<=10;j164++){var qx164=-38+j164*2.4,qy164=16+Math.sin(j164*1.9+1)*3;
   if(j164===0)c.moveTo(qx164,qy164);else c.lineTo(qx164,qy164)}
  c.stroke();
  /* نجمة تشجيع ذهبية على الكراسة */
  c.fillStyle='#facc15';c.strokeStyle='rgba(146,64,14,.9)';c.lineWidth=1.6;
  c.beginPath();
  for(var k164=0;k164<10;k164++){var a164=-Math.PI/2+k164*Math.PI/5;
   var r164=k164%2?3.4:8;
   var sx164=2+Math.cos(a164)*r164,sy164=38+Math.sin(a164)*r164;
   if(k164===0)c.moveTo(sx164,sy164);else c.lineTo(sx164,sy164)}
  c.closePath();c.fill();c.stroke();
  /* قلم أصفر مائل سنّه على السطر */
  c.save();c.translate(6,-2);c.rotate(.62);
  c.fillStyle='#f59e0b';c.strokeStyle='rgba(146,64,14,.95)';c.lineWidth=2.2;
  c.beginPath();c.roundRect(-4.5,-46,9,40,3);c.fill();c.stroke();
  c.fillStyle='#fde68a';c.beginPath();c.moveTo(-4.5,-6);c.lineTo(4.5,-6);c.lineTo(0,4);c.closePath();c.fill();c.stroke();
  c.fillStyle='#111827';c.beginPath();c.moveTo(-1.8,-1);c.lineTo(1.8,-1);c.lineTo(0,4);c.closePath();c.fill();
  c.fillStyle='#f9a8d4';c.beginPath();c.roundRect(-4.5,-52,9,7,3);c.fill();c.stroke();
  c.restore();
  /* أصابع مقبوضة على القلم */
  finger(-6,-4,4,-16,8);finger(2,-2,12,-13,7.6);finger(10,2,18,-7,7.2);
  finger(-10,6,-2,-6,8.4); /* إبهام يسند */
 }else if(kind==='recess'){ /* فسحة: زحليقة بسلم وشمس وعلم */
  /* شمس صغيرة بأشعة */
  c.fillStyle='#fde047';c.strokeStyle='rgba(202,138,4,.9)';c.lineWidth=2;
  c.beginPath();c.arc(38,-38,9,0,Math.PI*2);c.fill();c.stroke();
  c.strokeStyle='#facc15';c.lineWidth=2.6;c.beginPath();
  for(var i165=0;i165<8;i165++){var a165=i165*Math.PI/4;
   c.moveTo(38+Math.cos(a165)*12,-38+Math.sin(a165)*12);
   c.lineTo(38+Math.cos(a165)*16,-38+Math.sin(a165)*16)}
  c.stroke();
  /* أرض خضراء */
  c.fillStyle='#4ade80';c.strokeStyle='rgba(21,101,52,.85)';c.lineWidth=2.2;
  c.beginPath();c.roundRect(-56,34,112,14,7);c.fill();c.stroke();
  /* سلم الزحليقة: قائمتان ودرجات */
  c.strokeStyle='#2563eb';c.lineWidth=5;c.beginPath();
  c.moveTo(-34,36);c.lineTo(-34,-22);c.moveTo(-14,36);c.lineTo(-14,-22);c.stroke();
  c.strokeStyle='#60a5fa';c.lineWidth=4;c.beginPath();
  [-12,2,16,28].forEach(function(yy){c.moveTo(-34,yy);c.lineTo(-14,yy)});
  c.stroke();
  /* منصة علوية ودرابزين */
  c.fillStyle='#f97316';c.strokeStyle='rgba(154,52,18,.9)';c.lineWidth=2.2;
  c.beginPath();c.roundRect(-40,-30,34,9,4);c.fill();c.stroke();
  c.strokeStyle='#ea580c';c.lineWidth=3.4;c.beginPath();
  c.moveTo(-38,-30);c.lineTo(-38,-44);c.moveTo(-38,-44);c.lineTo(-10,-44);c.stroke();
  /* مجرى الزحليقة الأحمر المنحدر */
  c.fillStyle='#ef4444';c.strokeStyle='rgba(153,27,27,.9)';c.lineWidth=2.4;
  c.beginPath();c.moveTo(-8,-26);c.lineTo(42,26);c.quadraticCurveTo(50,33,42,36);
  c.lineTo(-2,-14);c.closePath();c.fill();c.stroke();
  c.strokeStyle='rgba(254,202,202,.95)';c.lineWidth=3;c.beginPath();
  c.moveTo(-4,-20);c.lineTo(38,26);c.stroke();
  /* علم مثلث فوق المنصة */
  c.strokeStyle='#374151';c.lineWidth=2.4;c.beginPath();
  c.moveTo(-24,-30);c.lineTo(-24,-52);c.stroke();
  c.fillStyle='#22c55e';c.beginPath();c.moveTo(-24,-52);c.lineTo(-6,-47);
  c.lineTo(-24,-42);c.closePath();c.fill();
  /* أصابع مقبوضة على درابزين السلم */
  finger(-8,-6,2,-18,8);finger(0,-4,10,-15,7.6);finger(8,0,16,-9,7.2);
  finger(-12,4,-4,-8,8.4); /* إبهام يسند */
 }else if(kind==='home'){ /* عودة للبيت: بيت ومفتاح ذهبي */
  /* شجرة جانب البيت */
  c.fillStyle='#92400e';c.beginPath();c.roundRect(34,8,7,30,3);c.fill();
  c.fillStyle='#22c55e';c.strokeStyle='rgba(21,101,52,.85)';c.lineWidth=2.2;
  c.beginPath();c.arc(38,-8,17,0,Math.PI*2);c.fill();c.stroke();
  c.fillStyle='#4ade80';c.beginPath();c.arc(28,-18,11,0,Math.PI*2);c.fill();
  /* جسم البيت */
  c.fillStyle='#fef3c7';c.strokeStyle='rgba(146,64,14,.9)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(-44,-12,72,50,5);c.fill();c.stroke();
  /* سقف أحمر */
  c.fillStyle='#dc2626';c.strokeStyle='rgba(127,29,29,.95)';c.lineWidth=2.6;
  c.beginPath();c.moveTo(-52,-12);c.lineTo(-8,-44);c.lineTo(36,-12);c.closePath();c.fill();c.stroke();
  c.strokeStyle='rgba(254,202,202,.9)';c.lineWidth=3;c.beginPath();
  c.moveTo(-44,-15);c.lineTo(-8,-40);c.stroke();
  /* مدخنة */
  c.fillStyle='#b45309';c.strokeStyle='rgba(120,53,15,.9)';c.lineWidth=2;
  c.beginPath();c.roundRect(14,-42,11,20,2);c.fill();c.stroke();
  /* باب بني بمقبض ذهبي */
  c.fillStyle='#92400e';c.strokeStyle='rgba(69,26,3,.95)';c.lineWidth=2.2;
  c.beginPath();c.roundRect(-20,4,24,34,9);c.fill();c.stroke();
  c.fillStyle='#fbbf24';c.beginPath();c.arc(-2,22,3.2,0,Math.PI*2);c.fill();
  /* نافذة مضيئة */
  c.fillStyle='#fde047';c.strokeStyle='rgba(146,64,14,.9)';c.lineWidth=2.2;
  c.beginPath();c.roundRect(-38,-2,14,14,3);c.fill();c.stroke();
  c.strokeStyle='rgba(146,64,14,.8)';c.lineWidth=1.8;c.beginPath();
  c.moveTo(-31,-2);c.lineTo(-31,12);c.moveTo(-38,5);c.lineTo(-24,5);c.stroke();
  /* طريق للباب وأرض */
  c.fillStyle='#86efac';c.strokeStyle='rgba(21,101,52,.7)';c.lineWidth=2;
  c.beginPath();c.roundRect(-56,36,112,12,6);c.fill();c.stroke();
  c.fillStyle='#d6d3d1';c.beginPath();c.moveTo(-16,38);c.lineTo(0,38);
  c.lineTo(8,48);c.lineTo(-24,48);c.closePath();c.fill();
  /* مفتاح ذهبي في اليد */
  c.strokeStyle='#d97706';c.lineWidth=4.6;c.beginPath();c.arc(8,-24,8,0,Math.PI*2);c.stroke();
  c.strokeStyle='#f59e0b';c.lineWidth=4.2;c.beginPath();
  c.moveTo(13,-18);c.lineTo(26,-4);c.moveTo(21,-9);c.lineTo(27,-11);
  c.moveTo(17,-13);c.lineTo(23,-15);c.stroke();
  /* أصابع مقبوضة على حلقة المفتاح */
  finger(-6,-8,4,-20,8);finger(2,-6,12,-17,7.6);finger(10,-2,18,-12,7.2);
  finger(-12,4,-4,-8,8.4); /* إبهام يسند */
 }else if(kind==='dinner'){ /* عشاء العيلة: سفرة وحلة وملعقة */
  /* بخار الحلة */
  c.strokeStyle='rgba(148,163,184,.85)';c.lineWidth=3.4;c.lineCap='round';
  [-24,-8,8].forEach(function(bx){c.beginPath();
   c.moveTo(bx,-26);c.bezierCurveTo(bx-6,-34,bx+6,-40,bx,-48);c.stroke()});
  /* حلة بغطاء ومقبض */
  c.fillStyle='#e2e8f0';c.strokeStyle='rgba(71,85,105,.9)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(-38,-24,60,34,8);c.fill();c.stroke();
  c.fillStyle='#f97316';c.beginPath();c.ellipse(-8,-24,30,7,0,0,Math.PI*2);c.fill();c.stroke();
  c.fillStyle='#7c2d12';c.beginPath();c.arc(-8,-32,5,0,Math.PI*2);c.fill();
  c.strokeStyle='rgba(71,85,105,.9)';c.lineWidth=3.4;c.beginPath();
  c.arc(-40,-8,7,Math.PI*.5,Math.PI*1.5);c.stroke();
  c.beginPath();c.arc(24,-8,7,-Math.PI*.5,Math.PI*.5);c.stroke();
  /* سفرة */
  c.fillStyle='#b45309';c.strokeStyle='rgba(120,53,15,.95)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(-58,12,116,14,6);c.fill();c.stroke();
  c.fillStyle='#92400e';c.beginPath();c.roundRect(-50,26,10,22,3);c.fill();
  c.beginPath();c.roundRect(40,26,10,22,3);c.fill();
  /* أطباق ملونة على السفرة */
  [['#ef4444',-44],['#22c55e',28],['#3b82f6',44]].forEach(function(pl){
   c.fillStyle='#ffffff';c.strokeStyle='rgba(100,116,139,.9)';c.lineWidth=2;
   c.beginPath();c.ellipse(pl[1],10,13,5,0,0,Math.PI*2);c.fill();c.stroke();
   c.fillStyle=pl[0];c.beginPath();c.ellipse(pl[1],9,8,3.2,0,0,Math.PI*2);c.fill()});
  /* كوباية عصير */
  c.fillStyle='#fde047';c.strokeStyle='rgba(146,64,14,.85)';c.lineWidth=2;
  c.beginPath();c.roundRect(-58,-8,13,20,3);c.fill();c.stroke();
  c.strokeStyle='#dc2626';c.lineWidth=2.6;c.beginPath();
  c.moveTo(-50,-8);c.lineTo(-44,-20);c.stroke();
  /* ملعقة في اليد */
  c.strokeStyle='#64748b';c.lineWidth=4.4;c.beginPath();
  c.moveTo(2,-6);c.lineTo(24,-26);c.stroke();
  c.fillStyle='#cbd5e1';c.strokeStyle='rgba(71,85,105,.9)';c.lineWidth=2;
  c.beginPath();c.ellipse(29,-31,9,6,-.7,0,Math.PI*2);c.fill();c.stroke();
  /* أصابع مقبوضة على يد الملعقة */
  finger(-8,-2,2,-12,8);finger(0,0,10,-9,7.6);finger(8,3,16,-5,7.2);
  finger(-14,8,-6,-2,8.4); /* إبهام يسند */
 }else if(kind==='story'){ /* حكاية قبل النوم: كتاب وقمر ومصباح */
  /* قمر هلال ونجوم */
  c.fillStyle='#fde68a';c.beginPath();
  c.moveTo(44,-56);c.quadraticCurveTo(28,-42,44,-28);
  c.quadraticCurveTo(36,-42,44,-56);c.closePath();c.fill();
  c.fillStyle='#fbbf24';
  [[-46,-44],[-30,-34],[16,-52]].forEach(function(st){
   c.beginPath();c.moveTo(st[0],st[1]-6);c.lineTo(st[0]+2,st[1]-2);
   c.lineTo(st[0]+6,st[1]);c.lineTo(st[0]+2,st[1]+2);c.lineTo(st[0],st[1]+6);
   c.lineTo(st[0]-2,st[1]+2);c.lineTo(st[0]-6,st[1]);c.lineTo(st[0]-2,st[1]-2);
   c.closePath();c.fill()});
  /* مصباح دافئ */
  c.strokeStyle='rgba(120,53,15,.9)';c.lineWidth=3;c.beginPath();
  c.moveTo(-52,-6);c.lineTo(-52,22);c.stroke();
  c.fillStyle='#f59e0b';c.strokeStyle='rgba(146,64,14,.9)';c.lineWidth=2;
  c.beginPath();c.moveTo(-64,-6);c.lineTo(-40,-6);c.lineTo(-46,-24);
  c.lineTo(-58,-24);c.closePath();c.fill();c.stroke();
  c.fillStyle='rgba(253,224,71,.35)';c.beginPath();
  c.arc(-52,-2,17,0,Math.PI*2);c.fill();
  /* كتاب مفتوح بصفحتين */
  c.fillStyle='#7c3aed';c.strokeStyle='rgba(76,29,149,.95)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(-44,-16,88,52,7);c.fill();c.stroke();
  c.fillStyle='#fffbeb';c.beginPath();
  c.moveTo(0,-10);c.quadraticCurveTo(-20,-17,-38,-11);
  c.lineTo(-38,29);c.quadraticCurveTo(-19,23,0,30);c.closePath();c.fill();c.stroke();
  c.beginPath();c.moveTo(0,-10);c.quadraticCurveTo(20,-17,38,-11);
  c.lineTo(38,29);c.quadraticCurveTo(19,23,0,30);c.closePath();c.fill();c.stroke();
  /* سطور الحكاية وصورة صغيرة */
  c.strokeStyle='rgba(100,116,139,.85)';c.lineWidth=2.2;c.lineCap='round';
  [-2,6,14].forEach(function(ly){c.beginPath();
   c.moveTo(-32,ly);c.quadraticCurveTo(-17,ly-3,-6,ly+1);c.stroke()});
  c.fillStyle='#38bdf8';c.beginPath();c.arc(19,2,8,0,Math.PI*2);c.fill();
  c.fillStyle='#fde047';c.beginPath();c.arc(16,-1,3,0,Math.PI*2);c.fill();
  [16,23].forEach(function(ly){c.beginPath();
   c.moveTo(7,ly);c.quadraticCurveTo(19,ly-3,31,ly);c.stroke()});
  /* صفحة تُقلب */
  c.fillStyle='rgba(255,251,235,.92)';c.strokeStyle='rgba(146,64,14,.7)';c.lineWidth=1.8;
  c.beginPath();c.moveTo(0,-10);c.quadraticCurveTo(14,-26,30,-22);
  c.quadraticCurveTo(16,-12,2,4);c.closePath();c.fill();c.stroke();
  /* أصابع على حافة الصفحة */
  finger(18,-14,30,-22,7.6);finger(24,-8,34,-15,7.2);finger(28,-2,36,-8,7);
  finger(8,2,18,-8,8.2); /* إبهام يسند */
 }else if(kind==='pajama'){ /* لبس البيجامة: قميص وبنطلون وشبشب */
  /* شبشب */
  c.fillStyle='#f472b6';c.strokeStyle='rgba(157,23,77,.9)';c.lineWidth=2;
  c.beginPath();c.ellipse(-34,48,17,7,-.12,0,Math.PI*2);c.fill();c.stroke();
  c.beginPath();c.ellipse(34,48,17,7,.12,0,Math.PI*2);c.fill();c.stroke();
  /* بنطلون البيجامة المخطط */
  c.fillStyle='#2dd4bf';c.strokeStyle='rgba(15,118,110,.95)';c.lineWidth=2.4;
  c.beginPath();c.moveTo(-30,16);c.lineTo(30,16);c.lineTo(26,44);c.lineTo(6,44);
  c.lineTo(0,26);c.lineTo(-6,44);c.lineTo(-26,44);c.closePath();c.fill();c.stroke();
  c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=3;c.lineCap='round';
  [-18,-9,9,18].forEach(function(lx){c.beginPath();
   c.moveTo(lx,20);c.lineTo(lx*.85,42);c.stroke()});
  /* أكمام */
  c.fillStyle='#3b82f6';c.strokeStyle='rgba(30,64,175,.95)';c.lineWidth=2.4;
  c.beginPath();c.moveTo(-34,-30);c.lineTo(-56,-12);c.lineTo(-44,2);
  c.lineTo(-32,-8);c.closePath();c.fill();c.stroke();
  c.beginPath();c.moveTo(34,-30);c.lineTo(56,-12);c.lineTo(44,2);
  c.lineTo(32,-8);c.closePath();c.fill();c.stroke();
  /* قميص البيجامة */
  c.beginPath();c.roundRect(-36,-38,72,58,9);c.fill();c.stroke();
  /* ياقة على شكل V وخط الأزرار */
  c.fillStyle='#dbeafe';c.beginPath();
  c.moveTo(-13,-38);c.lineTo(0,-22);c.lineTo(13,-38);
  c.lineTo(7,-38);c.lineTo(0,-29);c.lineTo(-7,-38);c.closePath();c.fill();
  c.strokeStyle='rgba(30,64,175,.8)';c.lineWidth=2;c.beginPath();
  c.moveTo(0,-22);c.lineTo(0,18);c.stroke();
  c.fillStyle='#fff';
  [-14,-2,10].forEach(function(by){c.beginPath();
   c.arc(0,by,3.4,0,Math.PI*2);c.fill();c.stroke()});
  /* جيب ونجوم وقمر على القميص */
  c.strokeStyle='rgba(219,234,254,.95)';c.lineWidth=2;
  c.strokeRect(-28,-8,15,13);
  c.fillStyle='#fde047';
  [[-20,-26],[20,-28],[-24,12],[24,8]].forEach(function(st){
   c.beginPath();c.moveTo(st[0],st[1]-5);c.lineTo(st[0]+1.6,st[1]-1.6);
   c.lineTo(st[0]+5,st[1]);c.lineTo(st[0]+1.6,st[1]+1.6);c.lineTo(st[0],st[1]+5);
   c.lineTo(st[0]-1.6,st[1]+1.6);c.lineTo(st[0]-5,st[1]);c.lineTo(st[0]-1.6,st[1]-1.6);
   c.closePath();c.fill()});
  c.fillStyle='#fde68a';c.beginPath();
  c.moveTo(22,-14);c.quadraticCurveTo(14,-7,22,0);
  c.quadraticCurveTo(17,-7,22,-14);c.closePath();c.fill();
  /* أصابع تقفل الزر الأوسط */
  finger(9,-10,21,-17,7.6);finger(12,-3,23,-9,7.2);finger(11,4,21,-1,7);
  finger(2,6,11,-4,8.2); /* إبهام يسند */
 }else if(kind==='lights'){ /* طفي النور: مصباح ومفتاح وقمر */
  /* هالة النور حول المصباح */
  var halo170=c.createRadialGradient(0,-14,6,0,-14,64);
  halo170.addColorStop(0,'rgba(253,224,71,.55)');
  halo170.addColorStop(1,'rgba(253,224,71,0)');
  c.fillStyle=halo170;c.beginPath();c.arc(0,-14,64,0,Math.PI*2);c.fill();
  /* قمر ونجوم تنتظر الظلام */
  c.fillStyle='#fde68a';c.beginPath();
  c.moveTo(-48,-44);c.quadraticCurveTo(-58,-34,-48,-24);
  c.quadraticCurveTo(-53,-34,-48,-44);c.closePath();c.fill();
  c.fillStyle='#fde047';
  [[44,-46],[56,-30],[-56,-14]].forEach(function(st){
   c.beginPath();c.moveTo(st[0],st[1]-5);c.lineTo(st[0]+1.6,st[1]-1.6);
   c.lineTo(st[0]+5,st[1]);c.lineTo(st[0]+1.6,st[1]+1.6);c.lineTo(st[0],st[1]+5);
   c.lineTo(st[0]-1.6,st[1]+1.6);c.lineTo(st[0]-5,st[1]);c.lineTo(st[0]-1.6,st[1]-1.6);
   c.closePath();c.fill()});
  /* غطاء المصباح */
  c.fillStyle='#f59e0b';c.strokeStyle='rgba(146,64,14,.95)';c.lineWidth=2.6;
  c.beginPath();c.moveTo(-16,-46);c.lineTo(16,-46);c.lineTo(30,-14);
  c.lineTo(-30,-14);c.closePath();c.fill();c.stroke();
  c.fillStyle='#fde68a';c.beginPath();c.ellipse(0,-14,30,6,0,0,Math.PI*2);c.fill();c.stroke();
  /* لمبة متوهجة تحت الغطاء */
  c.fillStyle='#fef9c3';c.strokeStyle='rgba(202,138,4,.9)';c.lineWidth=2;
  c.beginPath();c.arc(0,-6,9,0,Math.PI*2);c.fill();c.stroke();
  /* عمود المصباح وقاعدته */
  c.fillStyle='#475569';c.strokeStyle='rgba(30,41,59,.95)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(-4,2,8,30,3);c.fill();c.stroke();
  c.beginPath();c.ellipse(0,38,30,9,0,0,Math.PI*2);c.fill();c.stroke();
  /* مفتاح التشغيل على القاعدة */
  c.fillStyle='#e2e8f0';c.strokeStyle='rgba(71,85,105,.95)';c.lineWidth=2;
  c.beginPath();c.roundRect(10,26,18,13,3);c.fill();c.stroke();
  c.fillStyle='#ef4444';c.beginPath();c.arc(19,32.5,3.6,0,Math.PI*2);c.fill();
  /* إصبع يقلب المفتاح وإبهام يسند */
  finger(30,20,20,30,7.6);finger(34,28,24,35,7.2);finger(33,36,24,40,7);
  finger(8,44,17,37,8.2); /* إبهام يسند */
 }else if(kind==='eyes'){ /* غمّض عينك: وسادة وبطانية وZzz */
  /* قمر ونجوم الليل */
  c.fillStyle='#fde68a';c.beginPath();
  c.moveTo(-50,-46);c.quadraticCurveTo(-60,-36,-50,-26);
  c.quadraticCurveTo(-55,-36,-50,-46);c.closePath();c.fill();
  c.fillStyle='#fde047';
  [[-34,-50],[52,-48]].forEach(function(st){
   c.beginPath();c.moveTo(st[0],st[1]-5);c.lineTo(st[0]+1.6,st[1]-1.6);
   c.lineTo(st[0]+5,st[1]);c.lineTo(st[0]+1.6,st[1]+1.6);c.lineTo(st[0],st[1]+5);
   c.lineTo(st[0]-1.6,st[1]+1.6);c.lineTo(st[0]-5,st[1]);c.lineTo(st[0]-1.6,st[1]-1.6);
   c.closePath();c.fill()});
  /* حروف Zzz صاعدة تكبر */
  c.fillStyle='#93c5fd';c.textAlign='center';
  c.font='bold 13px sans-serif';c.fillText('Z',30,-34);
  c.font='bold 18px sans-serif';c.fillText('Z',42,-46);
  c.font='bold 24px sans-serif';c.fillText('Z',56,-60);
  /* الوسادة */
  c.fillStyle='#dbeafe';c.strokeStyle='rgba(59,130,246,.9)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-46,-26,92,40,16);c.fill();c.stroke();
  c.strokeStyle='rgba(147,197,253,.95)';c.lineWidth=2;
  c.beginPath();c.roundRect(-38,-19,76,26,11);c.stroke();
  /* عينان مغمضتان على الوسادة */
  c.strokeStyle='#1e3a8a';c.lineWidth=3;c.lineCap='round';
  c.beginPath();c.arc(-16,-8,9,.15*Math.PI,.85*Math.PI);c.stroke();
  c.beginPath();c.arc(16,-8,9,.15*Math.PI,.85*Math.PI);c.stroke();
  /* البطانية بنجوم تحت الوسادة */
  c.fillStyle='#0f766e';c.strokeStyle='rgba(19,78,74,.95)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-50,12,100,38,12);c.fill();c.stroke();
  c.fillStyle='#99f6e4';c.beginPath();c.roundRect(-50,12,100,12,6);c.fill();
  c.fillStyle='#fde047';
  [[-30,36],[-6,42],[20,35]].forEach(function(st){
   c.beginPath();c.moveTo(st[0],st[1]-5);c.lineTo(st[0]+1.6,st[1]-1.6);
   c.lineTo(st[0]+5,st[1]);c.lineTo(st[0]+1.6,st[1]+1.6);c.lineTo(st[0],st[1]+5);
   c.lineTo(st[0]-1.6,st[1]+1.6);c.lineTo(st[0]-5,st[1]);c.lineTo(st[0]-1.6,st[1]-1.6);
   c.closePath();c.fill()});
  /* أصابع تدسّ طرف البطانية وإبهام يسند */
  finger(38,4,28,16,7.6);finger(42,12,32,22,7.2);finger(41,20,32,28,7);
  finger(14,34,26,26,8.2); /* إبهام يسند */
 }else if(kind==='openeyes'){ /* افتح عينك: نافذة وستائر وشمس وعينان مفتوحتان */
  /* إطار النافذة وسماء الصباح */
  c.fillStyle='#bae6fd';c.strokeStyle='rgba(2,132,199,.95)';c.lineWidth=3;
  c.beginPath();c.roundRect(-48,-58,96,86,8);c.fill();c.stroke();
  c.strokeStyle='rgba(2,132,199,.7)';c.lineWidth=2.4;
  c.beginPath();c.moveTo(0,-58);c.lineTo(0,28);c.stroke();
  /* شمس تطلع بأشعة */
  c.strokeStyle='#f59e0b';c.lineWidth=3;c.lineCap='round';
  for(var ri=0;ri<8;ri++){var ra=ri*Math.PI/4;
   c.beginPath();c.moveTo(Math.cos(ra)*20,-34+Math.sin(ra)*20);
   c.lineTo(Math.cos(ra)*27,-34+Math.sin(ra)*27);c.stroke()}
  c.fillStyle='#fde047';c.strokeStyle='rgba(217,119,6,.95)';c.lineWidth=2.6;
  c.beginPath();c.arc(0,-34,16,0,7);c.fill();c.stroke();
  /* ستارتان تنفتحان على الجانبين */
  c.fillStyle='#f472b6';c.strokeStyle='rgba(190,24,93,.95)';c.lineWidth=2.6;
  c.beginPath();c.moveTo(-48,-58);c.quadraticCurveTo(-30,-40,-38,-8);
  c.quadraticCurveTo(-42,14,-48,28);c.closePath();c.fill();c.stroke();
  c.beginPath();c.moveTo(48,-58);c.quadraticCurveTo(30,-40,38,-8);
  c.quadraticCurveTo(42,14,48,28);c.closePath();c.fill();c.stroke();
  c.fillStyle='#fbcfe8';
  c.beginPath();c.arc(-42,-44,3,0,7);c.fill();
  c.beginPath();c.arc(42,-44,3,0,7);c.fill();
  /* عينان مفتوحتان أسفل النافذة */
  [[-20,44],[20,44]].forEach(function(ey){
   c.fillStyle='#ffffff';c.strokeStyle='#1e3a8a';c.lineWidth=2.6;
   c.beginPath();c.ellipse(ey[0],ey[1],14,10,0,0,7);c.fill();c.stroke();
   c.fillStyle='#1e3a8a';c.beginPath();c.arc(ey[0],ey[1],4.6,0,7);c.fill();
   c.fillStyle='#ffffff';c.beginPath();c.arc(ey[0]+1.6,ey[1]-1.6,1.6,0,7);c.fill()});
  /* حلقة الستارة والأصابع تشدّها وإبهام يسند */
  c.strokeStyle='#b45309';c.lineWidth=3.4;
  c.beginPath();c.arc(40,6,7,0,7);c.stroke();
  finger(44,-6,40,2,7.6);finger(48,2,43,8,7.2);finger(46,10,41,13,7);
  finger(18,24,32,14,8.2); /* إبهام يسند */
 }else if(kind==='facewash'){ /* اغسل وشك: صنبور وحوض ووجه ورغوة ورذاذ ومنشفة */
  /* الصنبور وقطرات الماء */
  c.strokeStyle='#64748b';c.lineWidth=7;c.lineCap='round';
  c.beginPath();c.moveTo(-44,-52);c.lineTo(-44,-34);c.quadraticCurveTo(-44,-24,-32,-24);c.lineTo(-20,-24);c.stroke();
  c.fillStyle='#38bdf8';
  [[-18,-12,3.4],[-14,2,2.8],[-22,8,2.4]].forEach(function(dr){
   c.beginPath();c.ellipse(dr[0],dr[1],dr[2]*.7,dr[2]*1.25,0,0,7);c.fill()});
  /* الوجه المبتسم بعينين مغمضتين */
  c.fillStyle='#fde68a';c.strokeStyle='rgba(180,83,9,.95)';c.lineWidth=2.8;
  c.beginPath();c.ellipse(8,-6,30,34,0,0,7);c.fill();c.stroke();
  c.strokeStyle='#92400e';c.lineWidth=3;c.lineCap='round';
  c.beginPath();c.arc(-4,-14,6,.15*Math.PI,.85*Math.PI);c.stroke();
  c.beginPath();c.arc(20,-14,6,.15*Math.PI,.85*Math.PI);c.stroke();
  c.beginPath();c.arc(8,4,9,.15*Math.PI,.85*Math.PI);c.stroke();
  c.fillStyle='rgba(244,114,182,.55)';
  c.beginPath();c.arc(-12,2,5,0,7);c.fill();
  c.beginPath();c.arc(28,2,5,0,7);c.fill();
  /* رغوة على الجبهة والخدين */
  c.fillStyle='rgba(255,255,255,.95)';c.strokeStyle='rgba(125,211,252,.9)';c.lineWidth=1.8;
  [[-6,-34,8],[8,-38,9],[22,-33,7],[-16,-4,6],[32,10,6]].forEach(function(bb){
   c.beginPath();c.arc(bb[0],bb[1],bb[2],0,7);c.fill();c.stroke()});
  /* الحوض أسفل الوجه */
  c.fillStyle='#e0f2fe';c.strokeStyle='rgba(2,132,199,.95)';c.lineWidth=2.8;
  c.beginPath();c.moveTo(-42,34);c.lineTo(52,34);
  c.quadraticCurveTo(46,54,26,56);c.lineTo(-16,56);
  c.quadraticCurveTo(-36,54,-42,34);c.closePath();c.fill();c.stroke();
  c.strokeStyle='rgba(56,189,248,.85)';c.lineWidth=2.4;
  c.beginPath();c.moveTo(-30,42);c.quadraticCurveTo(-10,36,8,42);
  c.quadraticCurveTo(26,48,42,42);c.stroke();
  /* منشفة على الجانب */
  c.fillStyle='#34d399';c.strokeStyle='rgba(5,150,105,.95)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(44,-30,16,44,5);c.fill();c.stroke();
  c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=2;
  c.beginPath();c.moveTo(44,-16);c.lineTo(60,-16);c.stroke();
  c.beginPath();c.moveTo(44,2);c.lineTo(60,2);c.stroke();
  /* رذاذ وأصابع ترشّ وإبهام يسند */
  c.fillStyle='#38bdf8';
  [[30,24,2.6],[40,30,2.2],[22,30,2]].forEach(function(sp){
   c.beginPath();c.arc(sp[0],sp[1],sp[2],0,7);c.fill()});
  finger(44,-6,34,8,7.6);finger(48,2,38,14,7.2);finger(46,10,36,19,7);
  finger(16,28,30,20,8.2); /* إبهام يسند */
 }else if(kind==='hair'){ /* سرّح شعرك: مرآة ووجه وشعر مرتب ومشط ولمعة وبخاخ */
  /* المرآة البيضاوية بإطار */
  c.fillStyle='#e0f2fe';c.strokeStyle='rgba(180,83,9,.95)';c.lineWidth=4;
  c.beginPath();c.ellipse(-26,-8,30,44,0,0,7);c.fill();c.stroke();
  c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=3;c.lineCap='round';
  c.beginPath();c.moveTo(-42,-34);c.lineTo(-28,-12);c.stroke();
  c.beginPath();c.moveTo(-34,-38);c.lineTo(-24,-22);c.stroke();
  /* الوجه المبتسم */
  c.fillStyle='#fde68a';c.strokeStyle='rgba(180,83,9,.95)';c.lineWidth=2.8;
  c.beginPath();c.ellipse(16,-2,30,34,0,0,7);c.fill();c.stroke();
  /* الشعر المرتب بخطوط تمشيط */
  c.fillStyle='#7c2d12';
  c.beginPath();c.ellipse(16,-28,31,16,0,Math.PI,0);c.fill();
  c.strokeStyle='rgba(254,215,170,.9)';c.lineWidth=2.2;
  [[-8,-36],[4,-40],[16,-41],[28,-38]].forEach(function(ln){
   c.beginPath();c.moveTo(ln[0],ln[1]);c.quadraticCurveTo(ln[0]+6,ln[1]+6,ln[0]+10,ln[1]+12);c.stroke()});
  /* عينان مفتوحتان وابتسامة وخدان */
  c.fillStyle='#451a03';
  c.beginPath();c.arc(4,-8,3.4,0,7);c.fill();
  c.beginPath();c.arc(28,-8,3.4,0,7);c.fill();
  c.strokeStyle='#92400e';c.lineWidth=3;
  c.beginPath();c.arc(16,6,9,.15*Math.PI,.85*Math.PI);c.stroke();
  c.fillStyle='rgba(244,114,182,.55)';
  c.beginPath();c.arc(-4,4,5,0,7);c.fill();
  c.beginPath();c.arc(36,4,5,0,7);c.fill();
  /* المشط بأسنانه فوق الشعر */
  c.fillStyle='#ec4899';c.strokeStyle='rgba(190,24,93,.95)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(6,-56,44,10,4);c.fill();c.stroke();
  c.strokeStyle='rgba(190,24,93,.95)';c.lineWidth=2.6;
  for(var ti=0;ti<7;ti++){c.beginPath();c.moveTo(11+ti*6,-46);c.lineTo(11+ti*6,-36);c.stroke()}
  /* لمعة نجوم على الشعر */
  c.fillStyle='#facc15';
  [[-14,-30],[44,-24],[38,-44]].forEach(function(st){
   c.beginPath();c.moveTo(st[0],st[1]-6);c.lineTo(st[0]+2,st[1]-2);c.lineTo(st[0]+6,st[1]);
   c.lineTo(st[0]+2,st[1]+2);c.lineTo(st[0],st[1]+6);c.lineTo(st[0]-2,st[1]+2);
   c.lineTo(st[0]-6,st[1]);c.lineTo(st[0]-2,st[1]-2);c.closePath();c.fill()});
  /* بخاخ شعر على الجانب */
  c.fillStyle='#38bdf8';c.strokeStyle='rgba(2,132,199,.95)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(48,16,15,34,5);c.fill();c.stroke();
  c.fillStyle='#0369a1';c.fillRect(52,8,7,9);
  c.strokeStyle='rgba(125,211,252,.9)';c.lineWidth=2;
  c.beginPath();c.moveTo(44,4);c.lineTo(38,-2);c.stroke();
  c.beginPath();c.moveTo(48,2);c.lineTo(44,-6);c.stroke();
  /* أصابع تمسك المشط وإبهام يسند */
  finger(44,-6,34,8,7.6);finger(48,2,38,14,7.2);finger(46,10,36,19,7);
  finger(16,28,30,20,8.2); /* إبهام يسند */
 }else if(kind==='shoes'){ /* البس حذاءك: زوج حذاء رياضي وشراب مخطط ورباط متقاطع ولمعة */
  /* شراب مخطط فوق الحذاء الأول */
  c.fillStyle='#f8fafc';c.strokeStyle='rgba(71,85,105,.95)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-52,-52,20,34,6);c.fill();c.stroke();
  c.fillStyle='#ef4444';c.fillRect(-52,-52,20,7);
  c.fillStyle='#38bdf8';c.fillRect(-52,-42,20,6);
  /* الحذاء الأول: جسم ونعل ومقدمة */
  c.fillStyle='#2563eb';c.strokeStyle='rgba(30,58,138,.95)';c.lineWidth=2.8;
  c.beginPath();c.moveTo(-58,-18);c.lineTo(-58,8);c.quadraticCurveTo(-58,18,-44,18);
  c.lineTo(-2,18);c.quadraticCurveTo(10,18,8,8);c.quadraticCurveTo(4,-2,-16,-8);
  c.lineTo(-34,-18);c.closePath();c.fill();c.stroke();
  c.fillStyle='#f8fafc';c.strokeStyle='rgba(71,85,105,.9)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(-60,16,72,11,5);c.fill();c.stroke();
  c.fillStyle='#facc15';c.beginPath();c.ellipse(2,10,9,7,-.3,0,7);c.fill();
  /* رباط متقاطع */
  c.strokeStyle='#ffffff';c.lineWidth=3;c.lineCap='round';
  [[-40,-14,-24,-4],[-24,-14,-40,-4],[-32,-10,-16,0],[-16,-10,-32,0]].forEach(function(l){
   c.beginPath();c.moveTo(l[0],l[1]);c.lineTo(l[2],l[3]);c.stroke()});
  /* الحذاء الثاني أصغر خلفه */
  c.fillStyle='#dc2626';c.strokeStyle='rgba(127,29,29,.95)';c.lineWidth=2.6;
  c.beginPath();c.moveTo(16,-26);c.lineTo(16,-4);c.quadraticCurveTo(16,4,28,4);
  c.lineTo(58,4);c.quadraticCurveTo(68,4,66,-4);c.quadraticCurveTo(62,-12,46,-16);
  c.lineTo(32,-26);c.closePath();c.fill();c.stroke();
  c.fillStyle='#f8fafc';c.strokeStyle='rgba(71,85,105,.9)';c.lineWidth=2.2;
  c.beginPath();c.roundRect(14,2,56,10,5);c.fill();c.stroke();
  c.strokeStyle='#ffffff';c.lineWidth=2.6;
  [[28,-22,42,-14],[42,-22,28,-14]].forEach(function(l){
   c.beginPath();c.moveTo(l[0],l[1]);c.lineTo(l[2],l[3]);c.stroke()});
  /* شراب الثاني */
  c.fillStyle='#f8fafc';c.strokeStyle='rgba(71,85,105,.95)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(22,-56,17,30,6);c.fill();c.stroke();
  c.fillStyle='#22c55e';c.fillRect(22,-56,17,6);
  /* لمعة جاهزية */
  c.fillStyle='#facc15';
  [[-64,-34],[66,-34],[58,-50]].forEach(function(st){
   c.beginPath();c.moveTo(st[0],st[1]-6);c.lineTo(st[0]+2,st[1]-2);c.lineTo(st[0]+6,st[1]);
   c.lineTo(st[0]+2,st[1]+2);c.lineTo(st[0],st[1]+6);c.lineTo(st[0]-2,st[1]+2);
   c.lineTo(st[0]-6,st[1]);c.lineTo(st[0]-2,st[1]-2);c.closePath();c.fill()});
  /* أصابع تمسك كعب الحذاء وإبهام يسند */
  finger(-16,34,-30,24,7.6);finger(-6,38,-20,29,7.2);finger(4,40,-10,33,7);
  finger(26,42,12,34,8.2); /* إبهام يسند */
 }else if(kind==='door'){ /* افتح الباب: باب موارب ونور دافئ ومقبض ذهبي وخطوات خروج */
  /* إطار الباب */
  c.fillStyle='#7c4a21';c.strokeStyle='rgba(69,39,15,.95)';c.lineWidth=3;
  c.beginPath();c.roundRect(-46,-62,92,104,7);c.fill();c.stroke();
  /* النور الخارج من الشق */
  c.fillStyle='#fde68a';
  c.beginPath();c.moveTo(6,-56);c.lineTo(40,-56);c.lineTo(40,36);c.lineTo(6,36);c.closePath();c.fill();
  c.fillStyle='rgba(253,224,71,.55)';
  c.beginPath();c.moveTo(40,-50);c.lineTo(70,-34);c.lineTo(70,30);c.lineTo(40,36);c.closePath();c.fill();
  /* ضلفة الباب المواربة */
  c.fillStyle='#b45309';c.strokeStyle='rgba(69,39,15,.95)';c.lineWidth=2.8;
  c.beginPath();c.moveTo(-40,-56);c.lineTo(8,-50);c.lineTo(8,36);c.lineTo(-40,36);c.closePath();c.fill();c.stroke();
  /* ألواح داخلية */
  c.strokeStyle='rgba(69,39,15,.75)';c.lineWidth=2.2;
  c.beginPath();c.roundRect(-32,-46,30,32,5);c.stroke();
  c.beginPath();c.roundRect(-32,-6,30,34,5);c.stroke();
  /* مفصلات */
  c.fillStyle='#374151';
  c.fillRect(-43,-40,7,12);c.fillRect(-43,12,7,12);
  /* مقبض ذهبي يدور */
  c.fillStyle='#facc15';c.strokeStyle='rgba(113,63,18,.95)';c.lineWidth=2.4;
  c.beginPath();c.arc(0,-6,8,0,7);c.fill();c.stroke();
  c.fillStyle='#fef08a';c.beginPath();c.arc(-3,-9,3,0,7);c.fill();
  /* خطوات خروج أسفل الباب */
  c.fillStyle='rgba(55,65,81,.85)';
  [[-18,48,-.3],[6,54,.25],[30,48,-.2]].forEach(function(st){
   c.save();c.translate(st[0],st[1]);c.rotate(st[2]);
   c.beginPath();c.ellipse(0,0,9,4.5,0,0,7);c.fill();c.restore()});
  /* لمعة ترحيب */
  c.fillStyle='#facc15';
  [[-58,-52],[58,-58]].forEach(function(st){
   c.beginPath();c.moveTo(st[0],st[1]-6);c.lineTo(st[0]+2,st[1]-2);c.lineTo(st[0]+6,st[1]);
   c.lineTo(st[0]+2,st[1]+2);c.lineTo(st[0],st[1]+6);c.lineTo(st[0]-2,st[1]+2);
   c.lineTo(st[0]-6,st[1]);c.lineTo(st[0]-2,st[1]-2);c.closePath();c.fill()});
  /* أصابع تمسك المقبض وإبهام يسند */
  finger(-14,20,-4,8,7.6);finger(-4,24,4,12,7.2);finger(6,26,12,14,7);
  finger(28,28,14,16,8.2); /* إبهام يسند */
 }else if(kind==='walk'){ /* امش للمدرسة: طريق متعرج وخطوات ومدرسة بعيدة وشمس وشجرة */
  /* شمس صباحية */
  c.fillStyle='#facc15';c.strokeStyle='rgba(180,83,9,.9)';c.lineWidth=2.2;
  c.beginPath();c.arc(-52,-50,13,0,7);c.fill();c.stroke();
  c.strokeStyle='#f59e0b';c.lineWidth=2.6;
  for(var ri=0;ri<8;ri++){var ra=ri*Math.PI/4;
   c.beginPath();c.moveTo(-52+Math.cos(ra)*17,-50+Math.sin(ra)*17);
   c.lineTo(-52+Math.cos(ra)*23,-50+Math.sin(ra)*23);c.stroke()}
  /* مدرسة بعيدة بسقف أحمر وعلم */
  c.fillStyle='#fef3c7';c.strokeStyle='rgba(120,53,15,.9)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(18,-46,52,40,4);c.fill();c.stroke();
  c.fillStyle='#dc2626';
  c.beginPath();c.moveTo(12,-46);c.lineTo(44,-64);c.lineTo(76,-46);c.closePath();c.fill();c.stroke();
  c.fillStyle='#93c5fd';
  c.fillRect(26,-36,11,11);c.fillRect(51,-36,11,11);
  c.fillStyle='#92400e';c.fillRect(39,-22,11,16);
  c.strokeStyle='#374151';c.lineWidth=2;
  c.beginPath();c.moveTo(44,-64);c.lineTo(44,-78);c.stroke();
  c.fillStyle='#16a34a';
  c.beginPath();c.moveTo(44,-78);c.lineTo(60,-74);c.lineTo(44,-70);c.closePath();c.fill();
  /* شجرة على الطريق */
  c.fillStyle='#92400e';c.fillRect(-62,-6,7,26);
  c.fillStyle='#22c55e';c.strokeStyle='rgba(21,101,52,.9)';c.lineWidth=2.2;
  c.beginPath();c.arc(-58,-18,17,0,7);c.fill();c.stroke();
  c.fillStyle='#4ade80';c.beginPath();c.arc(-66,-26,10,0,7);c.fill();
  /* طريق متعرج يقود للمدرسة */
  c.fillStyle='#d6c7a8';c.strokeStyle='rgba(120,90,40,.85)';c.lineWidth=2.4;
  c.beginPath();c.moveTo(-34,58);c.quadraticCurveTo(-6,30,16,14);
  c.quadraticCurveTo(30,4,40,-4);c.lineTo(52,-4);
  c.quadraticCurveTo(38,10,24,24);c.quadraticCurveTo(4,44,18,58);c.closePath();c.fill();c.stroke();
  /* خطوات متناوبة على الطريق */
  c.fillStyle='rgba(55,65,81,.9)';
  [[-14,50,-.35],[2,40,.3],[-2,28,-.3],[14,18,.25],[22,8,-.2]].forEach(function(st){
   c.save();c.translate(st[0],st[1]);c.rotate(st[2]);
   c.beginPath();c.ellipse(0,0,8,4,0,0,7);c.fill();c.restore()});
  /* أصابع تتأرجح مع المشي وإبهام يسند */
  finger(-14,20,-6,6,7.6);finger(-4,24,2,10,7.2);finger(6,26,10,12,7);
  finger(28,28,14,16,8.2); /* إبهام يسند */
 }else if(kind==='cross'){ /* عدي الشارع بأمان: معبر مخطط وإشارة خضراء وسيارة واقفة */
  /* رصيف علوي */
  c.fillStyle='#e7e5e4';c.fillRect(-78,-58,156,16);
  /* شارع أسفلتي */
  c.fillStyle='#44403c';c.strokeStyle='rgba(28,25,23,.9)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(-78,-42,156,92,6);c.fill();c.stroke();
  /* خط أصفر متقطع */
  c.fillStyle='#facc15';
  [-70,-38,-6,26,58].forEach(function(x){c.fillRect(x,2,20,4)});
  /* معبر مشاة مخطط */
  c.fillStyle='rgba(255,255,255,.95)';
  [-30,-12,6,24].forEach(function(x){c.fillRect(x,-38,11,84)});
  /* سيارة واقفة قبل المعبر */
  c.fillStyle='#2563eb';c.strokeStyle='rgba(30,58,138,.95)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(-74,-34,34,20,6);c.fill();c.stroke();
  c.fillStyle='#93c5fd';c.fillRect(-66,-31,17,8);
  c.fillStyle='#1c1917';
  c.beginPath();c.arc(-64,-13,5,0,7);c.arc(-48,-13,5,0,7);c.fill();
  c.fillStyle='#fde68a';c.beginPath();c.arc(-41,-26,3,0,7);c.fill();
  /* إشارة مرور خضراء */
  c.strokeStyle='#374151';c.lineWidth=3.4;
  c.beginPath();c.moveTo(64,-42);c.lineTo(64,18);c.stroke();
  c.fillStyle='#1f2937';c.strokeStyle='rgba(0,0,0,.9)';c.lineWidth=2.2;
  c.beginPath();c.roundRect(52,-84,24,44,6);c.fill();c.stroke();
  c.fillStyle='#7f1d1d';c.beginPath();c.arc(64,-73,6,0,7);c.fill();
  c.fillStyle='#713f12';c.beginPath();c.arc(64,-59,6,0,7);c.fill();
  c.fillStyle='#22c55e';c.beginPath();c.arc(64,-45,6.5,0,7);c.fill();
  /* سهما نظر يمين وشمال */
  c.strokeStyle='#16a34a';c.lineWidth=3.4;c.lineCap='round';
  c.beginPath();c.moveTo(-6,-66);c.lineTo(-34,-66);c.stroke();
  c.beginPath();c.moveTo(-34,-66);c.lineTo(-26,-72);c.moveTo(-34,-66);c.lineTo(-26,-60);c.stroke();
  c.beginPath();c.moveTo(10,-66);c.lineTo(38,-66);c.stroke();
  c.beginPath();c.moveTo(38,-66);c.lineTo(30,-72);c.moveTo(38,-66);c.lineTo(30,-60);c.stroke();
  /* أصابع تشير للمعبر وإبهام يسند */
  finger(-14,20,-6,6,7.6);finger(-4,24,2,10,7.2);finger(6,26,10,12,7);
  finger(28,28,14,16,8.2); /* إبهام يسند */
 }else if(kind==='queue'){ /* قف في الطابور: أطفال بمنظور متناقص وسارية علم وشمس */
  /* شمس الصباح */
  c.fillStyle='#fbbf24';c.strokeStyle='rgba(217,119,6,.9)';c.lineWidth=2.2;
  c.beginPath();c.arc(-62,-64,13,0,7);c.fill();c.stroke();
  c.strokeStyle='#f59e0b';c.lineWidth=2.6;c.lineCap='round';
  [[-62,-86,-62,-80],[-84,-64,-78,-64],[-78,-80,-74,-76],[-46,-80,-50,-76]].forEach(function(L){
   c.beginPath();c.moveTo(L[0],L[1]);c.lineTo(L[2],L[3]);c.stroke()});
  /* سارية علم */
  c.strokeStyle='#78716c';c.lineWidth=3.6;
  c.beginPath();c.moveTo(58,-86);c.lineTo(58,34);c.stroke();
  c.fillStyle='#dc2626';c.strokeStyle='rgba(153,27,27,.9)';c.lineWidth=2;
  c.beginPath();c.moveTo(58,-86);c.lineTo(84,-78);c.lineTo(58,-68);c.closePath();c.fill();c.stroke();
  c.fillStyle='#facc15';c.beginPath();c.arc(58,-89,4,0,7);c.fill();
  /* خط أرض الفناء */
  c.fillStyle='#d6d3d1';c.fillRect(-80,32,160,10);
  c.strokeStyle='rgba(120,113,108,.8)';c.lineWidth=2;
  c.beginPath();c.moveTo(-80,32);c.lineTo(80,32);c.stroke();
  /* طابور أطفال بمنظور متناقص */
  var kids179=[[-52,30,1,'#2563eb'],[-24,28,.86,'#dc2626'],[0,26,.73,'#16a34a'],[20,24,.62,'#d97706'],[36,22,.52,'#7c3aed']];
  kids179.forEach(function(K){
   var x=K[0],y=K[1],sc2=K[2];
   c.fillStyle='#f2c79b';c.strokeStyle='rgba(146,64,14,.85)';c.lineWidth=2;
   c.beginPath();c.arc(x,y-44*sc2,11*sc2,0,7);c.fill();c.stroke();
   c.fillStyle=K[3];c.strokeStyle='rgba(0,0,0,.55)';
   c.beginPath();c.roundRect(x-10*sc2,y-32*sc2,20*sc2,24*sc2,5*sc2);c.fill();c.stroke();
   c.strokeStyle='#334155';c.lineWidth=4.4*sc2;c.lineCap='round';
   c.beginPath();c.moveTo(x-5*sc2,y-8*sc2);c.lineTo(x-5*sc2,y);c.stroke();
   c.beginPath();c.moveTo(x+5*sc2,y-8*sc2);c.lineTo(x+5*sc2,y);c.stroke()});
  /* أصابع تشير للطابور وإبهام يسند */
  finger(-14,20,-6,6,7.6);finger(-4,24,2,10,7.2);finger(6,26,10,12,7);
  finger(28,28,14,16,8.2); /* إبهام يسند */
 }else if(kind==='hangbag'){ /* علّق شنطتك: شماعات فصل وشنطة تتأرجح وبطاقة اسم */
  /* لوح شماعات على الحائط */
  c.fillStyle='#b45309';c.strokeStyle='rgba(120,53,15,.9)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(-82,-72,164,18,6);c.fill();c.stroke();
  c.fillStyle='#fde68a';
  [-64,-32,0,32,64].forEach(function(x){c.beginPath();c.arc(x,-63,3,0,7);c.fill()});
  /* شماعات معدنية */
  c.strokeStyle='#78716c';c.lineWidth=3.4;c.lineCap='round';
  [-64,-32,0,32,64].forEach(function(x){
   c.beginPath();c.moveTo(x,-54);c.lineTo(x,-44);c.stroke();
   c.beginPath();c.arc(x+4,-46,5,Math.PI*.9,Math.PI*2.05);c.stroke()});
  /* جاكيت على شماعة مجاورة */
  c.fillStyle='#16a34a';c.strokeStyle='rgba(20,83,45,.9)';c.lineWidth=2;
  c.beginPath();c.roundRect(46,-40,36,44,8);c.fill();c.stroke();
  c.strokeStyle='rgba(20,83,45,.85)';c.lineWidth=2;
  c.beginPath();c.moveTo(64,-40);c.lineTo(64,4);c.stroke();
  /* شنطة معلقة في المنتصف */
  c.strokeStyle='#1d4ed8';c.lineWidth=5;
  c.beginPath();c.arc(-16,-34,13,Math.PI,0);c.stroke();
  c.fillStyle='#2563eb';c.strokeStyle='rgba(30,58,138,.9)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(-44,-30,56,58,14);c.fill();c.stroke();
  c.fillStyle='#f59e0b';c.strokeStyle='rgba(146,64,14,.9)';c.lineWidth=2;
  c.beginPath();c.roundRect(-34,-8,36,30,9);c.fill();c.stroke();
  c.strokeStyle='#fde68a';c.lineWidth=3;
  c.beginPath();c.moveTo(-34,4);c.lineTo(2,4);c.stroke();
  /* بطاقة اسم */
  c.fillStyle='#fff7ed';c.strokeStyle='rgba(154,52,18,.9)';c.lineWidth=1.8;
  c.beginPath();c.roundRect(-30,-24,28,13,3);c.fill();c.stroke();
  c.fillStyle='#ea580c';c.beginPath();c.arc(-16,-17.5,3.4,0,7);c.fill();
  /* أرضية الفصل */
  c.fillStyle='#e7e5e4';c.fillRect(-82,34,164,8);
  c.strokeStyle='rgba(120,113,108,.8)';c.lineWidth=2;
  c.beginPath();c.moveTo(-82,34);c.lineTo(82,34);c.stroke();
  /* أصابع تشير للشماعة وإبهام يسند */
  finger(-14,20,-6,6,7.6);finger(-4,24,2,10,7.2);finger(6,26,10,12,7);
  finger(28,28,14,16,8.2); /* إبهام يسند */
 }else if(kind==='sit'){ /* اقعد على الكرسي: كرسي وديسك بكتاب وشنطة على الأرض */
  /* ظهر الكرسي */
  c.fillStyle='#d97706';c.strokeStyle='rgba(146,64,14,.9)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(-58,-66,52,44,9);c.fill();c.stroke();
  c.strokeStyle='rgba(120,53,15,.85)';c.lineWidth=3;
  [-46,-32,-18].forEach(function(x){c.beginPath();c.moveTo(x,-60);c.lineTo(x,-28);c.stroke()});
  /* مقعد الكرسي */
  c.fillStyle='#f59e0b';c.strokeStyle='rgba(146,64,14,.9)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(-62,-18,64,13,6);c.fill();c.stroke();
  /* أرجل الكرسي المعدنية */
  c.strokeStyle='#78716c';c.lineWidth=4;c.lineCap='round';
  c.beginPath();c.moveTo(-54,-5);c.lineTo(-56,36);c.stroke();
  c.beginPath();c.moveTo(-8,-5);c.lineTo(-6,36);c.stroke();
  c.lineWidth=2.6;
  c.beginPath();c.moveTo(-55,20);c.lineTo(-7,20);c.stroke();
  /* الديسك المجاور */
  c.fillStyle='#92400e';c.strokeStyle='rgba(120,53,15,.9)';c.lineWidth=2.2;
  c.beginPath();c.roundRect(14,-34,66,11,5);c.fill();c.stroke();
  c.fillStyle='#b45309';
  c.beginPath();c.roundRect(20,-23,54,26,4);c.fill();c.stroke();
  c.strokeStyle='#78716c';c.lineWidth=4;
  c.beginPath();c.moveTo(26,3);c.lineTo(24,36);c.stroke();
  c.beginPath();c.moveTo(68,3);c.lineTo(70,36);c.stroke();
  /* كتاب مفتوح على الديسك */
  c.fillStyle='#fff7ed';c.strokeStyle='rgba(154,52,18,.9)';c.lineWidth=1.8;
  c.beginPath();c.roundRect(26,-48,42,15,3);c.fill();c.stroke();
  c.strokeStyle='rgba(234,88,12,.8)';c.lineWidth=1.8;
  c.beginPath();c.moveTo(47,-48);c.lineTo(47,-33);c.stroke();
  /* قلم رصاص */
  c.strokeStyle='#eab308';c.lineWidth=4;c.lineCap='round';
  c.beginPath();c.moveTo(58,-52);c.lineTo(74,-40);c.stroke();
  c.fillStyle='#1c1917';c.beginPath();c.arc(75,-39,2.2,0,7);c.fill();
  /* شنطة على الأرض بجانب الكرسي */
  c.fillStyle='#2563eb';c.strokeStyle='rgba(30,58,138,.9)';c.lineWidth=2;
  c.beginPath();c.roundRect(-84,8,30,28,9);c.fill();c.stroke();
  c.fillStyle='#f59e0b';
  c.beginPath();c.roundRect(-78,20,18,12,5);c.fill();
  /* أرضية الفصل */
  c.fillStyle='#e7e5e4';c.fillRect(-86,38,172,7);
  c.strokeStyle='rgba(120,113,108,.8)';c.lineWidth=2;
  c.beginPath();c.moveTo(-86,38);c.lineTo(86,38);c.stroke();
  /* أصابع تشير للمقعد وإبهام يسند */
  finger(-14,26,-10,10,7.6);finger(-4,30,-2,14,7.2);finger(6,32,6,16,7);
  finger(28,32,14,20,8.2); /* إبهام يسند */
 }else if(kind==='notebook'){ /* طلّع كراستك: كراسة مسطرة ومقلمة ومسطرة وممحاة */
  /* سطح الديسك */
  c.fillStyle='#b45309';c.strokeStyle='rgba(120,53,15,.9)';c.lineWidth=2.2;
  c.beginPath();c.roundRect(-86,30,172,14,6);c.fill();c.stroke();
  /* غلاف الكراسة الأحمر تحت الصفحات */
  c.fillStyle='#dc2626';c.strokeStyle='rgba(153,27,27,.9)';c.lineWidth=2.2;
  c.beginPath();c.roundRect(-64,-46,112,80,7);c.fill();c.stroke();
  /* صفحتا الكراسة المفتوحة */
  c.fillStyle='#fffbeb';c.strokeStyle='rgba(217,119,6,.85)';c.lineWidth=1.8;
  c.beginPath();c.roundRect(-58,-40,50,68,4);c.fill();c.stroke();
  c.beginPath();c.roundRect(-6,-40,50,68,4);c.fill();c.stroke();
  /* خط كعب الكراسة الأوسط */
  c.strokeStyle='rgba(180,83,9,.9)';c.lineWidth=2.6;
  c.beginPath();c.moveTo(-8,-40);c.lineTo(-8,28);c.stroke();
  /* سطور مسطرة زرقاء وهوامش حمراء */
  c.strokeStyle='rgba(59,130,246,.75)';c.lineWidth=1.6;
  [-28,-16,-4,8,20].forEach(function(y){
   c.beginPath();c.moveTo(-52,y);c.lineTo(-14,y);c.stroke();
   c.beginPath();c.moveTo(0,y);c.lineTo(38,y);c.stroke()});
  c.strokeStyle='rgba(239,68,68,.8)';c.lineWidth=1.8;
  c.beginPath();c.moveTo(-16,-38);c.lineTo(-16,26);c.stroke();
  c.beginPath();c.moveTo(36,-38);c.lineTo(36,26);c.stroke();
  /* صفحة تُقلب من الركن العلوي */
  c.fillStyle='#fef3c7';c.strokeStyle='rgba(217,119,6,.9)';c.lineWidth=1.8;
  c.beginPath();c.moveTo(44,-40);c.lineTo(24,-40);c.lineTo(44,-18);c.closePath();c.fill();c.stroke();
  /* مقلمة بأقلام ملونة */
  c.fillStyle='#7c3aed';c.strokeStyle='rgba(76,29,149,.9)';c.lineWidth=2;
  c.beginPath();c.roundRect(52,2,34,28,8);c.fill();c.stroke();
  c.strokeStyle='#facc15';c.lineWidth=3.4;c.lineCap='round';
  c.beginPath();c.moveTo(60,2);c.lineTo(56,-16);c.stroke();
  c.strokeStyle='#22c55e';
  c.beginPath();c.moveTo(70,2);c.lineTo(70,-18);c.stroke();
  c.strokeStyle='#ec4899';
  c.beginPath();c.moveTo(80,2);c.lineTo(84,-14);c.stroke();
  /* مسطرة صفراء بعلامات */
  c.fillStyle='#fde047';c.strokeStyle='rgba(161,98,7,.9)';c.lineWidth=1.8;
  c.beginPath();c.roundRect(-80,-6,12,38,3);c.fill();c.stroke();
  c.strokeStyle='rgba(113,63,18,.85)';c.lineWidth=1.6;
  [0,8,16,24].forEach(function(y){c.beginPath();c.moveTo(-80,y);c.lineTo(-74,y);c.stroke()});
  /* ممحاة وردية وزرقاء */
  c.fillStyle='#f9a8d4';c.strokeStyle='rgba(190,24,93,.85)';c.lineWidth=1.8;
  c.beginPath();c.roundRect(50,-34,26,14,4);c.fill();c.stroke();
  c.fillStyle='#60a5fa';
  c.beginPath();c.roundRect(50,-34,11,14,4);c.fill();
  /* أصابع تقلب الصفحة وإبهام يسند */
  finger(-14,26,-10,10,7.6);finger(-4,30,-2,14,7.2);finger(6,32,6,16,7);
  finger(28,32,14,20,8.2); /* إبهام يسند */
 }else if(kind==='lesson'){ /* اكتب الدرس: قلم يكتب سطورًا على كراسة مفتوحة */
  /* سطح الديسك */
  c.fillStyle='#92400e';c.strokeStyle='rgba(120,53,15,.9)';c.lineWidth=2.2;
  c.beginPath();c.roundRect(-88,34,176,13,6);c.fill();c.stroke();
  /* غلاف الكراسة الفيروزي تحت الصفحات */
  c.fillStyle='#0d9488';c.strokeStyle='rgba(19,78,74,.9)';c.lineWidth=2.2;
  c.beginPath();c.roundRect(-66,-50,118,86,7);c.fill();c.stroke();
  /* صفحة الكراسة الكريمية */
  c.fillStyle='#fffbeb';c.strokeStyle='rgba(180,83,9,.8)';c.lineWidth=1.8;
  c.beginPath();c.roundRect(-60,-44,106,74,5);c.fill();c.stroke();
  /* شريط عنوان الدرس */
  c.fillStyle='#f59e0b';c.strokeStyle='rgba(146,64,14,.85)';c.lineWidth=1.8;
  c.beginPath();c.roundRect(-52,-38,62,13,4);c.fill();c.stroke();
  c.strokeStyle='rgba(120,53,15,.9)';c.lineWidth=2.4;c.lineCap='round';
  c.beginPath();c.moveTo(-46,-31.5);c.lineTo(-2,-31.5);c.stroke();
  /* سطور مسطرة زرقاء وهامش أحمر */
  c.strokeStyle='rgba(59,130,246,.7)';c.lineWidth=1.6;
  [-14,-2,10,22].forEach(function(y){
   c.beginPath();c.moveTo(-54,y);c.lineTo(40,y);c.stroke()});
  c.strokeStyle='rgba(239,68,68,.8)';c.lineWidth=1.8;
  c.beginPath();c.moveTo(34,-42);c.lineTo(34,28);c.stroke();
  /* سطور مكتوبة متموجة بقلم داكن */
  c.strokeStyle='#1e3a8a';c.lineWidth=2.6;c.lineCap='round';
  [[-18,26],[-6,18],[6,8]].forEach(function(ln){
   c.beginPath();
   for(var i183=0;i183<=20;i183++){var px183=-50+i183*(ln[1]+50)/20;
    var py183=ln[0]+Math.sin(i183*1.6)*2.6;
    if(i183===0)c.moveTo(px183,py183);else c.lineTo(px183,py183)}
   c.stroke()});
  /* علامة صح خضراء على آخر سطر مكتوب */
  c.strokeStyle='#16a34a';c.lineWidth=3.4;
  c.beginPath();c.moveTo(16,8);c.lineTo(22,15);c.lineTo(33,-2);c.stroke();
  /* قلم رصاص أخضر مائل سنّه على السطر الحالي */
  c.save();c.translate(14,4);c.rotate(.58);
  c.fillStyle='#22c55e';c.strokeStyle='rgba(21,101,52,.95)';c.lineWidth=2.2;
  c.beginPath();c.roundRect(-4.5,-48,9,40,3);c.fill();c.stroke();
  c.fillStyle='#fde68a';c.beginPath();c.moveTo(-4.5,-8);c.lineTo(4.5,-8);c.lineTo(0,3);c.closePath();c.fill();c.stroke();
  c.fillStyle='#111827';c.beginPath();c.moveTo(-1.8,-2.4);c.lineTo(1.8,-2.4);c.lineTo(0,3);c.closePath();c.fill();
  c.fillStyle='#f9a8d4';c.beginPath();c.roundRect(-4.5,-55,9,8,3);c.fill();c.stroke();
  c.restore();
  /* ممحاة ومسطرة على الديسك */
  c.fillStyle='#fda4af';c.strokeStyle='rgba(190,24,93,.85)';c.lineWidth=1.8;
  c.beginPath();c.roundRect(56,14,28,14,4);c.fill();c.stroke();
  c.fillStyle='#fde047';c.strokeStyle='rgba(161,98,7,.9)';
  c.beginPath();c.roundRect(-84,-20,11,52,3);c.fill();c.stroke();
  c.strokeStyle='rgba(113,63,18,.85)';c.lineWidth=1.6;
  [-12,-2,8,18].forEach(function(y){c.beginPath();c.moveTo(-84,y);c.lineTo(-78,y);c.stroke()});
  /* أصابع مقبوضة على القلم وإبهام يسند */
  finger(-2,2,8,-14,8);finger(6,4,16,-10,7.6);finger(14,8,22,-2,7.2);
  finger(-8,10,2,-4,8.4); /* إبهام يسند */
 }else if(kind==='review'){ /* راجع درسك: كتاب مفتوح بخطوط مظللة وقائمة مراجعة */
  /* سطح الديسك */
  c.fillStyle='#92400e';c.strokeStyle='rgba(120,53,15,.9)';c.lineWidth=2.2;
  c.beginPath();c.roundRect(-90,36,180,13,6);c.fill();c.stroke();
  /* غلاف الكتاب البنفسجي تحت الصفحتين */
  c.fillStyle='#7c3aed';c.strokeStyle='rgba(76,29,149,.9)';c.lineWidth=2.2;
  c.beginPath();c.roundRect(-72,-48,144,88,8);c.fill();c.stroke();
  /* صفحتا الكتاب الكريميتان وخط الوسط */
  c.fillStyle='#fffbeb';c.strokeStyle='rgba(180,83,9,.8)';c.lineWidth=1.8;
  c.beginPath();c.roundRect(-66,-42,64,76,5);c.fill();c.stroke();
  c.beginPath();c.roundRect(2,-42,64,76,5);c.fill();c.stroke();
  c.strokeStyle='rgba(146,64,14,.7)';c.lineWidth=2;
  c.beginPath();c.moveTo(0,-42);c.lineTo(0,34);c.stroke();
  /* تظليل أصفر على سطرين مهمين */
  c.fillStyle='rgba(250,204,21,.75)';
  c.beginPath();c.roundRect(-60,-28,52,11,3);c.fill();
  c.beginPath();c.roundRect(8,-6,52,11,3);c.fill();
  /* سطور نص داكنة على الصفحتين */
  c.strokeStyle='rgba(30,41,59,.85)';c.lineWidth=2.6;c.lineCap='round';
  [-22,-10,2,14,26].forEach(function(y){
   c.beginPath();c.moveTo(-60,y);c.lineTo(-10,y);c.stroke();
   c.beginPath();c.moveTo(10,y);c.lineTo(60,y);c.stroke()});
  /* دوائر حمراء حول كلمات مفتاحية */
  c.strokeStyle='#dc2626';c.lineWidth=2.4;
  c.beginPath();c.ellipse(-34,-22,17,7,0,0,Math.PI*2);c.stroke();
  c.beginPath();c.ellipse(34,2,17,7,0,0,Math.PI*2);c.stroke();
  /* شريط علامة أحمر يتدلى من أسفل الكتاب */
  c.fillStyle='#ef4444';c.strokeStyle='rgba(153,27,27,.9)';c.lineWidth=1.8;
  c.beginPath();c.moveTo(48,34);c.lineTo(48,58);c.lineTo(55,50);c.lineTo(62,58);c.lineTo(62,34);c.closePath();c.fill();c.stroke();
  /* قائمة مراجعة صغيرة بعلامات صح على الديسك */
  c.fillStyle='#ffffff';c.strokeStyle='rgba(100,116,139,.9)';c.lineWidth=1.8;
  c.beginPath();c.roundRect(-92,-34,34,52,4);c.fill();c.stroke();
  [-24,-10,4].forEach(function(y){
   c.strokeStyle='rgba(100,116,139,.9)';c.lineWidth=1.6;
   c.beginPath();c.roundRect(-88,y-5,9,9,2);c.stroke();
   c.strokeStyle='#16a34a';c.lineWidth=2.6;
   c.beginPath();c.moveTo(-87,y);c.lineTo(-84.5,y+3);c.lineTo(-79,y-4);c.stroke();
   c.strokeStyle='rgba(71,85,105,.85)';c.lineWidth=2.2;
   c.beginPath();c.moveTo(-75,y);c.lineTo(-62,y);c.stroke()});
  /* نظارة قراءة على الديسك يمينًا */
  c.strokeStyle='#0f766e';c.lineWidth=2.6;
  c.beginPath();c.arc(80,18,10,0,Math.PI*2);c.stroke();
  c.beginPath();c.arc(102,18,10,0,Math.PI*2);c.stroke();
  c.beginPath();c.moveTo(90,16);c.lineTo(92,16);c.stroke();
  /* سبابة تتتبع السطر وباقي الأصابع مطوية */
  finger(-4,-6,-14,-24,8.2);
  [-6,2,10].forEach(function(fx,i){finger(fx,4,fx+(i-1)*1.5,-4,7.4)});
  finger(12,10,3,1,8); /* إبهام يسند */
 }else if(kind==='solve'){ /* حل التمرين: ورقة معادلات وآلة حاسبة ومسطرة مثلث */
  /* سطح الديسك */
  c.fillStyle='#92400e';c.strokeStyle='rgba(120,53,15,.9)';c.lineWidth=2.2;
  c.beginPath();c.roundRect(-90,36,180,13,6);c.fill();c.stroke();
  /* ورقة التمرين البيضاء بإطار أزرق */
  c.fillStyle='#ffffff';c.strokeStyle='rgba(37,99,235,.9)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(-64,-52,128,92,7);c.fill();c.stroke();
  /* شريط عنوان الورقة */
  c.fillStyle='#2563eb';
  c.beginPath();c.roundRect(-64,-52,128,16,7);c.fill();
  c.fillStyle='#ffffff';c.font='bold 11px sans-serif';c.textAlign='center';
  c.fillText('تمرين',0,-40);
  /* معادلات مكتوبة بخط داكن */
  c.fillStyle='#1e293b';c.font='bold 17px sans-serif';
  c.fillText('3 + 5 = 8',-14,-14);
  c.fillText('7 × 2 = 14',-14,10);
  /* سطر المسألة الأخيرة بعلامة استفهام حمراء */
  c.fillText('9 - 4 =',-24,32);
  c.fillStyle='#dc2626';c.font='bold 20px sans-serif';
  c.fillText('؟',26,33);
  /* خطوط مسطرة خفيفة تحت المعادلات */
  c.strokeStyle='rgba(147,197,253,.9)';c.lineWidth=1.6;
  [-6,18].forEach(function(y){
   c.beginPath();c.moveTo(-56,y);c.lineTo(40,y);c.stroke()});
  /* نجمة إنجاز ذهبية أعلى الورقة */
  c.fillStyle='#f59e0b';c.strokeStyle='rgba(146,64,14,.9)';c.lineWidth=1.6;
  c.beginPath();
  for(var si=0;si<10;si++){var sa=-Math.PI/2+si*Math.PI/5,sr=si%2?5:11;
   var sx=48+Math.cos(sa)*sr,sy=-24+Math.sin(sa)*sr;
   if(si===0)c.moveTo(sx,sy);else c.lineTo(sx,sy)}
  c.closePath();c.fill();c.stroke();
  /* آلة حاسبة صغيرة على الديسك يمينًا */
  c.fillStyle='#334155';c.strokeStyle='rgba(15,23,42,.95)';c.lineWidth=2;
  c.beginPath();c.roundRect(70,-30,40,64,6);c.fill();c.stroke();
  c.fillStyle='#a7f3d0';
  c.beginPath();c.roundRect(76,-24,28,13,3);c.fill();
  c.fillStyle='#0f172a';c.font='bold 10px sans-serif';
  c.fillText('14',90,-14);
  ['#f8fafc','#f8fafc','#f8fafc','#fbbf24','#f8fafc','#f8fafc','#f8fafc','#f87171','#f8fafc','#f8fafc','#f8fafc','#34d399'].forEach(function(col,bi){
   c.fillStyle=col;
   c.beginPath();c.roundRect(75+(bi%4)*9,-6+Math.floor(bi/4)*12,7,9,2);c.fill()});
  /* مسطرة مثلث شفافة يسارًا */
  c.fillStyle='rgba(125,211,252,.45)';c.strokeStyle='rgba(2,132,199,.9)';c.lineWidth=2;
  c.beginPath();c.moveTo(-96,34);c.lineTo(-96,-22);c.lineTo(-52,34);c.closePath();c.fill();c.stroke();
  c.beginPath();c.moveTo(-88,26);c.lineTo(-88,-6);c.lineTo(-66,26);c.closePath();c.stroke();
  /* قلم رصاص أصفر بيد الحل */
  c.save();c.translate(30,26);c.rotate(-.7);
  c.fillStyle='#facc15';c.strokeStyle='rgba(133,77,14,.9)';c.lineWidth=1.8;
  c.beginPath();c.roundRect(-4,-34,8,34,2);c.fill();c.stroke();
  c.fillStyle='#fde68a';
  c.beginPath();c.moveTo(-4,0);c.lineTo(4,0);c.lineTo(0,10);c.closePath();c.fill();c.stroke();
  c.fillStyle='#1e293b';
  c.beginPath();c.moveTo(-1.6,6);c.lineTo(1.6,6);c.lineTo(0,10);c.closePath();c.fill();
  c.fillStyle='#f472b6';
  c.beginPath();c.roundRect(-4,-40,8,7,2);c.fill();c.stroke();
  c.restore();
  /* أصابع تمسك القلم وباقيها مطوية */
  finger(-2,-4,-12,-20,8.2);
  [-6,2,10].forEach(function(fx,i){finger(fx,4,fx+(i-1)*1.5,-4,7.4)});
  finger(12,10,3,1,8); /* إبهام يسند */
 }else if(kind==='openbook'){ /* افتح الكتاب: كتاب مفتوح وصفحة تنقلب ومصباح قراءة */
  /* سطح الديسك */
  c.fillStyle='#92400e';c.strokeStyle='rgba(120,53,15,.9)';c.lineWidth=2.2;
  c.beginPath();c.roundRect(-92,40,184,13,6);c.fill();c.stroke();
  /* هالة مصباح القراءة الدافئة */
  var glow186=c.createRadialGradient(0,-8,8,0,-8,96);
  glow186.addColorStop(0,'rgba(253,224,71,.34)');glow186.addColorStop(1,'rgba(253,224,71,0)');
  c.fillStyle=glow186;c.beginPath();c.arc(0,-8,96,0,7);c.fill();
  /* غلاف الكتاب الأخضر تحت الصفحتين */
  c.fillStyle='#047857';c.strokeStyle='rgba(6,78,59,.95)';c.lineWidth=2.4;
  c.beginPath();c.moveTo(-78,-38);c.quadraticCurveTo(-40,-50,0,-40);
  c.quadraticCurveTo(40,-50,78,-38);c.lineTo(78,38);
  c.quadraticCurveTo(40,28,0,38);c.quadraticCurveTo(-40,28,-78,38);
  c.closePath();c.fill();c.stroke();
  /* الصفحة اليسرى */
  c.fillStyle='#fffbeb';c.strokeStyle='rgba(180,83,9,.55)';c.lineWidth=1.8;
  c.beginPath();c.moveTo(-70,-34);c.quadraticCurveTo(-36,-45,-2,-36);
  c.lineTo(-2,32);c.quadraticCurveTo(-36,23,-70,32);c.closePath();c.fill();c.stroke();
  /* الصفحة اليمنى */
  c.beginPath();c.moveTo(70,-34);c.quadraticCurveTo(36,-45,2,-36);
  c.lineTo(2,32);c.quadraticCurveTo(36,23,70,32);c.closePath();c.fill();c.stroke();
  /* كعب الكتاب الأوسط */
  c.strokeStyle='rgba(120,53,15,.8)';c.lineWidth=2.6;
  c.beginPath();c.moveTo(0,-38);c.lineTo(0,34);c.stroke();
  /* سطور قراءة على الصفحتين */
  c.strokeStyle='rgba(71,85,105,.75)';c.lineWidth=2.4;c.lineCap='round';
  [-24,-13,-2,9,20].forEach(function(y,i){
   c.beginPath();c.moveTo(-60,y);c.quadraticCurveTo(-32,y-4,-12,y-1);c.stroke();
   c.beginPath();c.moveTo(12,y-1);c.quadraticCurveTo(32,y-4,i===2?44:60,y);c.stroke()});
  /* سطر مظلل بالأصفر على الصفحة اليمنى */
  c.fillStyle='rgba(250,204,21,.5)';
  c.beginPath();c.roundRect(10,-8,52,9,4);c.fill();
  /* صفحة تنقلب من اليمين بحركة حتمية */
  c.fillStyle='rgba(254,243,199,.92)';c.strokeStyle='rgba(180,83,9,.7)';c.lineWidth=1.8;
  c.beginPath();c.moveTo(2,-36);c.quadraticCurveTo(34,-62,58,-40);
  c.quadraticCurveTo(40,-18,2,30);c.closePath();c.fill();c.stroke();
  /* شريط علامة أحمر يتدلى من الكعب */
  c.fillStyle='#dc2626';c.strokeStyle='rgba(127,29,29,.9)';c.lineWidth=1.6;
  c.beginPath();c.moveTo(-4,30);c.lineTo(4,30);c.lineTo(4,52);c.lineTo(0,46);c.lineTo(-4,52);
  c.closePath();c.fill();c.stroke();
  /* عنوان صغير أعلى الصفحة اليسرى */
  c.fillStyle='#065f46';c.font='bold 12px sans-serif';c.textAlign='center';
  c.fillText('حكاية',-36,-26);
  /* نظارة قراءة على الديسك يسارًا */
  c.strokeStyle='rgba(30,41,59,.95)';c.lineWidth=2.4;
  c.beginPath();c.arc(-84,22,9,0,7);c.stroke();
  c.beginPath();c.arc(-62,22,9,0,7);c.stroke();
  c.beginPath();c.moveTo(-75,22);c.lineTo(-71,22);c.stroke();
  /* مصباح قراءة صغير يمينًا */
  c.fillStyle='#f59e0b';c.strokeStyle='rgba(146,64,14,.9)';c.lineWidth=2;
  c.beginPath();c.moveTo(78,-6);c.lineTo(94,-6);c.lineTo(89,-24);c.lineTo(83,-24);
  c.closePath();c.fill();c.stroke();
  c.strokeStyle='rgba(71,85,105,.95)';c.lineWidth=3;
  c.beginPath();c.moveTo(86,-6);c.lineTo(86,34);c.stroke();
  c.fillStyle='#475569';
  c.beginPath();c.roundRect(76,34,20,6,3);c.fill();
  /* أصابع تقلب الصفحة وباقيها مطوية */
  finger(-2,-4,-14,-18,8.2);
  [-6,2,10].forEach(function(fx,i){finger(fx,4,fx+(i-1)*1.5,-4,7.4)});
  finger(12,10,3,1,8); /* إبهام يسند */
 }else if(kind==='closebook'){ /* اقفل الكتاب: كتاب مغلق ويد تضغط الغلاف */
  /* سطح الديسك */
  c.fillStyle='#92400e';c.strokeStyle='rgba(120,53,15,.9)';c.lineWidth=2.2;
  c.beginPath();c.roundRect(-92,42,184,13,6);c.fill();c.stroke();
  /* ظل الكتاب على الديسك */
  c.fillStyle='rgba(0,0,0,.18)';
  c.beginPath();c.ellipse(4,44,72,9,0,0,7);c.fill();
  /* حافة الصفحات الكريمية أسفل الغلاف */
  c.fillStyle='#fef3c7';c.strokeStyle='rgba(180,83,9,.65)';c.lineWidth=1.8;
  c.beginPath();c.roundRect(-58,-44,124,88,8);c.fill();c.stroke();
  c.strokeStyle='rgba(180,83,9,.4)';c.lineWidth=1.4;
  [30,35,40].forEach(function(y){c.beginPath();c.moveTo(-52,y);c.lineTo(60,y);c.stroke()});
  /* الغلاف الأخضر المغلق */
  c.fillStyle='#047857';c.strokeStyle='rgba(6,78,59,.95)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-66,-52,124,92,9);c.fill();c.stroke();
  /* كعب الكتاب يسارًا */
  c.fillStyle='#065f46';
  c.beginPath();c.roundRect(-66,-52,14,92,7);c.fill();
  c.strokeStyle='rgba(250,204,21,.85)';c.lineWidth=2;
  [-34,-6,22].forEach(function(y){c.beginPath();c.moveTo(-64,y);c.lineTo(-54,y);c.stroke()});
  /* إطار ذهبي على الغلاف */
  c.strokeStyle='rgba(250,204,21,.9)';c.lineWidth=2.2;
  c.beginPath();c.roundRect(-44,-42,92,72,7);c.stroke();
  /* عنوان الكتاب */
  c.fillStyle='#fef9c3';c.font='bold 17px sans-serif';c.textAlign='center';
  c.fillText('حكاية',2,-18);
  c.font='bold 11px sans-serif';c.fillStyle='rgba(254,249,195,.9)';
  c.fillText('من الأرشيف',2,-2);
  /* زخرفة نجمة تحت العنوان */
  c.fillStyle='#facc15';
  c.beginPath();
  for(var i187=0;i187<10;i187++){var a187=-Math.PI/2+i187*Math.PI/5,r187=i187%2?4.5:10;
   var x187=2+Math.cos(a187)*r187,y187=16+Math.sin(a187)*r187;
   if(i187===0)c.moveTo(x187,y187);else c.lineTo(x187,y187)}
  c.closePath();c.fill();
  /* شريط علامة أحمر يخرج من أسفل الكتاب */
  c.fillStyle='#dc2626';c.strokeStyle='rgba(127,29,29,.9)';c.lineWidth=1.6;
  c.beginPath();c.moveTo(30,38);c.lineTo(40,38);c.lineTo(40,58);c.lineTo(35,52);c.lineTo(30,58);
  c.closePath();c.fill();c.stroke();
  /* ختم «تمت» دائري على الغلاف */
  c.strokeStyle='rgba(220,38,38,.9)';c.lineWidth=2.2;
  c.beginPath();c.arc(34,24,15,0,7);c.stroke();
  c.fillStyle='rgba(220,38,38,.95)';c.font='bold 11px sans-serif';
  c.fillText('تمت',34,28);
  /* نظارة قراءة مطوية على الديسك يسارًا */
  c.strokeStyle='rgba(30,41,59,.95)';c.lineWidth=2.4;
  c.beginPath();c.arc(-84,26,9,0,7);c.stroke();
  c.beginPath();c.arc(-62,26,9,0,7);c.stroke();
  c.beginPath();c.moveTo(-75,26);c.lineTo(-71,26);c.stroke();
  /* مصباح مطفأ يمينًا بعد انتهاء القراءة */
  c.fillStyle='#94a3b8';c.strokeStyle='rgba(71,85,105,.9)';c.lineWidth=2;
  c.beginPath();c.moveTo(76,-2);c.lineTo(92,-2);c.lineTo(87,-20);c.lineTo(81,-20);
  c.closePath();c.fill();c.stroke();
  c.strokeStyle='rgba(71,85,105,.95)';c.lineWidth=3;
  c.beginPath();c.moveTo(84,-2);c.lineTo(84,36);c.stroke();
  c.fillStyle='#475569';
  c.beginPath();c.roundRect(74,36,20,6,3);c.fill();
  /* أصابع تضغط الغلاف وباقيها مطوية */
  [-8,0,8].forEach(function(fx,i){finger(fx,2,fx+(i-1)*2,-12,7.8)});
  finger(13,9,4,0,8); /* إبهام يسند */
 }else if(kind==='packbook'){ /* حط الكتاب في الشنطة: شنطة مفتوحة وكتاب ينزلق داخلها */
  /* ظل الشنطة على الأرض */
  c.fillStyle='rgba(0,0,0,.18)';
  c.beginPath();c.ellipse(0,58,78,10,0,0,7);c.fill();
  /* جسم شنطة الظهر */
  c.fillStyle='#2563eb';c.strokeStyle='rgba(30,58,138,.95)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-62,-34,124,90,20);c.fill();c.stroke();
  /* فتحة الشنطة العلوية الداكنة */
  c.fillStyle='#172554';
  c.beginPath();c.ellipse(0,-32,54,13,0,0,7);c.fill();
  /* كتاب أخضر ينزلق مائلًا داخل الفتحة */
  c.save();c.translate(-6,-52);c.rotate(-.16);
  c.fillStyle='#047857';c.strokeStyle='rgba(6,78,59,.95)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(-34,-34,68,58,7);c.fill();c.stroke();
  c.fillStyle='#065f46';
  c.beginPath();c.roundRect(-34,-34,10,58,5);c.fill();
  c.strokeStyle='rgba(250,204,21,.9)';c.lineWidth=2;
  c.beginPath();c.roundRect(-18,-26,44,42,5);c.stroke();
  c.fillStyle='#fef9c3';c.font='bold 13px sans-serif';c.textAlign='center';
  c.fillText('حكاية',4,-6);
  c.font='bold 9px sans-serif';c.fillStyle='rgba(254,249,195,.9)';
  c.fillText('من الأرشيف',4,7);
  c.restore();
  /* شريط سحّاب الفتحة بأسنان */
  c.strokeStyle='rgba(191,219,254,.95)';c.lineWidth=2.2;
  c.beginPath();c.moveTo(-56,-24);c.quadraticCurveTo(0,-12,56,-24);c.stroke();
  c.fillStyle='#facc15';
  for(var i188=0;i188<9;i188++){var x188=-48+i188*12;
   c.beginPath();c.arc(x188,-21+Math.abs(i188-4)*.9,2.2,0,7);c.fill()}
  /* سحّاب منزلق ذهبي */
  c.fillStyle='#f59e0b';c.strokeStyle='rgba(146,64,14,.9)';c.lineWidth=1.6;
  c.beginPath();c.roundRect(44,-28,11,15,4);c.fill();c.stroke();
  /* جيب أمامي بسحّاب */
  c.fillStyle='#1d4ed8';c.strokeStyle='rgba(30,58,138,.9)';c.lineWidth=2.2;
  c.beginPath();c.roundRect(-40,8,80,40,12);c.fill();c.stroke();
  c.strokeStyle='rgba(191,219,254,.9)';c.lineWidth=2;
  c.beginPath();c.moveTo(-34,16);c.lineTo(34,16);c.stroke();
  /* بطاقة اسم على الجيب */
  c.fillStyle='#fef9c3';c.strokeStyle='rgba(180,83,9,.7)';c.lineWidth=1.6;
  c.beginPath();c.roundRect(-22,24,44,16,4);c.fill();c.stroke();
  c.fillStyle='#92400e';c.font='bold 10px sans-serif';c.textAlign='center';
  c.fillText('سليم',0,36);
  /* حزاما كتف جانبيان */
  c.strokeStyle='rgba(30,58,138,.95)';c.lineWidth=7;c.lineCap='round';
  c.beginPath();c.moveTo(-62,-16);c.quadraticCurveTo(-84,10,-66,44);c.stroke();
  c.beginPath();c.moveTo(62,-16);c.quadraticCurveTo(84,10,66,44);c.stroke();
  c.lineCap='butt';
  /* زجاجة مياه في الجيب الجانبي الأيمن */
  c.fillStyle='#38bdf8';c.strokeStyle='rgba(3,105,161,.9)';c.lineWidth=2;
  c.beginPath();c.roundRect(58,2,17,40,7);c.fill();c.stroke();
  c.fillStyle='#0369a1';
  c.beginPath();c.roundRect(62,-8,9,11,3);c.fill();
  c.fillStyle='rgba(255,255,255,.75)';
  c.beginPath();c.roundRect(61,10,4,24,2);c.fill();
  /* مقلمة على الأرض يسارًا */
  c.fillStyle='#db2777';c.strokeStyle='rgba(131,24,67,.9)';c.lineWidth=2;
  c.beginPath();c.roundRect(-96,34,46,17,8);c.fill();c.stroke();
  c.strokeStyle='rgba(252,231,243,.9)';c.lineWidth=2;
  c.beginPath();c.moveTo(-92,42);c.lineTo(-54,42);c.stroke();
  c.fillStyle='#facc15';
  c.beginPath();c.arc(-56,42,3,0,7);c.fill();
  /* أصابع تدفع الكتاب لأسفل وباقيها مطوية */
  [-8,0,8].forEach(function(fx,i){finger(fx,2,fx+(i-1)*2,-12,7.8)});
  finger(13,9,4,0,8); /* إبهام يسند */
 }else if(kind==='wearbag'){ /* البس الشنطة: شنطة مغلقة وحزاما كتف ويد تشد الحزام */
  /* ظل الشنطة على الأرض */
  c.fillStyle='rgba(0,0,0,.18)';
  c.beginPath();c.ellipse(0,62,80,10,0,0,7);c.fill();
  /* قوس حركة اللبس فوق الشنطة */
  c.strokeStyle='rgba(250,204,21,.9)';c.lineWidth=3;c.lineCap='round';
  c.beginPath();c.arc(0,6,92,Math.PI*1.18,Math.PI*1.62);c.stroke();
  c.fillStyle='#facc15';
  c.beginPath();c.moveTo(-88,-34);c.lineTo(-72,-40);c.lineTo(-76,-24);c.closePath();c.fill();
  c.lineCap='butt';
  /* حزاما كتف عريضان خلف الجسم */
  c.strokeStyle='rgba(30,58,138,.95)';c.lineWidth=13;c.lineCap='round';
  c.beginPath();c.moveTo(-34,-52);c.quadraticCurveTo(-72,-18,-58,40);c.stroke();
  c.beginPath();c.moveTo(34,-52);c.quadraticCurveTo(72,-18,58,40);c.stroke();
  c.lineCap='butt';
  /* جسم شنطة الظهر المغلقة */
  c.fillStyle='#2563eb';c.strokeStyle='rgba(30,58,138,.95)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-58,-48,116,102,22);c.fill();c.stroke();
  /* مقبض علوي */
  c.strokeStyle='rgba(30,58,138,.95)';c.lineWidth=6;c.lineCap='round';
  c.beginPath();c.arc(0,-48,17,Math.PI,0);c.stroke();
  c.lineCap='butt';
  /* خط سحّاب علوي مغلق بأسنان ذهبية */
  c.strokeStyle='rgba(191,219,254,.95)';c.lineWidth=2.2;
  c.beginPath();c.moveTo(-50,-34);c.quadraticCurveTo(0,-24,50,-34);c.stroke();
  c.fillStyle='#facc15';
  for(var i189=0;i189<9;i189++){var x189=-44+i189*11;
   c.beginPath();c.arc(x189,-31+Math.abs(i189-4)*.8,2.1,0,7);c.fill()}
  /* سحّاب منزلق ذهبي مغلق يمينًا */
  c.fillStyle='#f59e0b';c.strokeStyle='rgba(146,64,14,.9)';c.lineWidth=1.6;
  c.beginPath();c.roundRect(40,-38,11,15,4);c.fill();c.stroke();
  /* جيب أمامي بسحّاب */
  c.fillStyle='#1d4ed8';c.strokeStyle='rgba(30,58,138,.9)';c.lineWidth=2.2;
  c.beginPath();c.roundRect(-38,-6,76,46,12);c.fill();c.stroke();
  c.strokeStyle='rgba(191,219,254,.9)';c.lineWidth=2;
  c.beginPath();c.moveTo(-32,2);c.lineTo(32,2);c.stroke();
  /* بطاقة اسم على الجيب */
  c.fillStyle='#fef9c3';c.strokeStyle='rgba(180,83,9,.7)';c.lineWidth=1.6;
  c.beginPath();c.roundRect(-22,12,44,16,4);c.fill();c.stroke();
  c.fillStyle='#92400e';c.font='bold 10px sans-serif';c.textAlign='center';
  c.fillText('سليم',0,24);
  /* شريطا شد أماميان ببكلة */
  c.strokeStyle='rgba(30,58,138,.9)';c.lineWidth=7;c.lineCap='round';
  c.beginPath();c.moveTo(-58,44);c.lineTo(-14,44);c.stroke();
  c.beginPath();c.moveTo(58,44);c.lineTo(14,44);c.stroke();
  c.lineCap='butt';
  c.fillStyle='#f59e0b';c.strokeStyle='rgba(146,64,14,.9)';c.lineWidth=1.8;
  c.beginPath();c.roundRect(-13,36,26,16,5);c.fill();c.stroke();
  c.fillStyle='#92400e';
  c.beginPath();c.roundRect(-3,39,6,10,2);c.fill();
  /* زجاجة مياه في الجيب الجانبي الأيمن */
  c.fillStyle='#38bdf8';c.strokeStyle='rgba(3,105,161,.9)';c.lineWidth=2;
  c.beginPath();c.roundRect(54,0,17,42,7);c.fill();c.stroke();
  c.fillStyle='#0369a1';
  c.beginPath();c.roundRect(58,-10,9,11,3);c.fill();
  c.fillStyle='rgba(255,255,255,.75)';
  c.beginPath();c.roundRect(57,8,4,26,2);c.fill();
  /* أصابع تمسك حزام الكتف وتشده */
  [-9,0,9].forEach(function(fx,i){finger(fx,4,fx+(i-1)*3,-10,8)});
  finger(14,10,4,0,8.2); /* إبهام يسند الحزام */
 }else if(kind==='closedoor'){ /* اقفل باب الفصل: باب أخضر ولافتة ومقبض ويد تدفعه */
  /* ظل الباب على الأرض */
  c.fillStyle='rgba(0,0,0,.18)';
  c.beginPath();c.ellipse(0,64,78,10,0,0,7);c.fill();
  /* إطار الباب الخشبي */
  c.fillStyle='#92400e';c.strokeStyle='rgba(69,26,3,.95)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-56,-66,112,128,8);c.fill();c.stroke();
  /* ضلفة الباب الخضراء */
  c.fillStyle='#15803d';c.strokeStyle='rgba(20,83,45,.95)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(-47,-57,94,119,6);c.fill();c.stroke();
  /* شق نور يضيق عند حافة الإغلاق */
  c.fillStyle='rgba(254,240,138,.95)';
  c.beginPath();c.roundRect(43,-54,4,113,2);c.fill();
  /* نافذة زجاجية علوية بإطار */
  c.fillStyle='#bae6fd';c.strokeStyle='rgba(20,83,45,.9)';c.lineWidth=2.2;
  c.beginPath();c.roundRect(-32,-50,64,38,5);c.fill();c.stroke();
  c.strokeStyle='rgba(20,83,45,.75)';c.lineWidth=2;
  c.beginPath();c.moveTo(0,-50);c.lineTo(0,-12);c.stroke();
  c.beginPath();c.moveTo(-32,-31);c.lineTo(32,-31);c.stroke();
  c.fillStyle='rgba(255,255,255,.7)';
  c.beginPath();c.moveTo(-26,-46);c.lineTo(-12,-46);c.lineTo(-22,-16);c.lineTo(-30,-16);c.closePath();c.fill();
  /* لافتة الفصل */
  c.fillStyle='#fef9c3';c.strokeStyle='rgba(180,83,9,.8)';c.lineWidth=1.8;
  c.beginPath();c.roundRect(-27,-6,54,18,4);c.fill();c.stroke();
  c.fillStyle='#92400e';c.font='bold 12px sans-serif';c.textAlign='center';
  c.fillText('الفصل',0,8);
  /* لوح سفلي محفور */
  c.strokeStyle='rgba(20,83,45,.85)';c.lineWidth=2.2;
  c.beginPath();c.roundRect(-34,20,68,34,5);c.stroke();
  /* مفصلات يسارية */
  c.fillStyle='#f59e0b';c.strokeStyle='rgba(146,64,14,.9)';c.lineWidth=1.5;
  [-44,32].forEach(function(hy190){
   c.beginPath();c.roundRect(-52,hy190,12,16,3);c.fill();c.stroke()});
  /* مقبض ذهبي دائري */
  c.fillStyle='#facc15';c.strokeStyle='rgba(146,64,14,.95)';c.lineWidth=2.2;
  c.beginPath();c.arc(34,14,9,0,7);c.fill();c.stroke();
  c.fillStyle='#92400e';
  c.beginPath();c.arc(34,14,3,0,7);c.fill();
  /* ثقب مفتاح تحت المقبض */
  c.fillStyle='#451a03';
  c.beginPath();c.arc(34,30,3.4,0,7);c.fill();
  c.beginPath();c.roundRect(32.6,30,2.8,7,1.4);c.fill();
  /* نجمة طقة الإغلاق عند المقبض */
  c.strokeStyle='rgba(250,204,21,.95)';c.lineWidth=3;c.lineCap='round';
  [[52,-2],[56,14],[52,30]].forEach(function(pt190){
   c.beginPath();c.moveTo(46,14);c.lineTo(pt190[0],pt190[1]);c.stroke()});
  c.lineCap='butt';
  /* أصابع تمسك المقبض وتدفع الباب */
  [-9,0,9].forEach(function(fx,i){finger(fx,4,fx+(i-1)*3,-10,8)});
  finger(14,10,4,0,8.2); /* إبهام يسند المقبض */
 }else if(kind==='closewindow'){ /* اقفل الشباك: إطار وضلفتان تنزلقان وستارة ومزلاج ويد تسحبه */
  /* ظل الشباك على الأرض */
  c.fillStyle='rgba(0,0,0,.18)';
  c.beginPath();c.ellipse(0,62,80,10,0,0,7);c.fill();
  /* إطار خشبي خارجي */
  c.fillStyle='#92400e';c.strokeStyle='rgba(69,26,3,.95)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-60,-62,120,120,8);c.fill();c.stroke();
  /* سماء المساء خلف الزجاج */
  c.fillStyle='#1e3a8a';
  c.beginPath();c.roundRect(-51,-53,102,102,5);c.fill();
  /* قمر ونجوم */
  c.fillStyle='#fef9c3';
  c.beginPath();c.arc(30,-36,9,0,7);c.fill();
  c.fillStyle='#1e3a8a';
  c.beginPath();c.arc(35,-39,8,0,7);c.fill();
  c.fillStyle='rgba(255,255,255,.9)';
  [[-38,-40],[-18,-28],[8,-44],[-30,2],[40,-6]].forEach(function(st191){
   c.beginPath();c.arc(st191[0],st191[1],2,0,7);c.fill()});
  /* ضلفة يسارية منزلقة */
  c.fillStyle='rgba(186,230,253,.35)';c.strokeStyle='rgba(69,26,3,.9)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(-51,-53,50,102,4);c.fill();c.stroke();
  /* ضلفة يمينية منزلقة (تقترب من الإغلاق) */
  c.beginPath();c.roundRect(1,-53,50,102,4);c.fill();c.stroke();
  /* عوارض أفقية */
  c.strokeStyle='rgba(69,26,3,.8)';c.lineWidth=2;
  c.beginPath();c.moveTo(-51,-2);c.lineTo(51,-2);c.stroke();
  /* لمعة زجاج */
  c.fillStyle='rgba(255,255,255,.45)';
  c.beginPath();c.moveTo(-44,-48);c.lineTo(-30,-48);c.lineTo(-40,-8);c.lineTo(-48,-8);c.closePath();c.fill();
  c.beginPath();c.moveTo(14,-48);c.lineTo(26,-48);c.lineTo(16,-8);c.lineTo(8,-8);c.closePath();c.fill();
  /* ستارة جانبية يسارية مربوطة */
  c.fillStyle='#db2777';c.strokeStyle='rgba(131,24,67,.9)';c.lineWidth=2;
  c.beginPath();c.moveTo(-58,-58);c.quadraticCurveTo(-40,-30,-46,0);
  c.quadraticCurveTo(-40,28,-56,54);c.lineTo(-58,54);c.closePath();c.fill();c.stroke();
  c.fillStyle='#facc15';
  c.beginPath();c.roundRect(-52,-4,12,7,3);c.fill();
  /* عتبة سفلية */
  c.fillStyle='#b45309';c.strokeStyle='rgba(69,26,3,.9)';c.lineWidth=2;
  c.beginPath();c.roundRect(-64,52,128,12,4);c.fill();c.stroke();
  /* مزلاج ذهبي في المنتصف */
  c.fillStyle='#facc15';c.strokeStyle='rgba(146,64,14,.95)';c.lineWidth=2.2;
  c.beginPath();c.roundRect(-10,8,20,12,4);c.fill();c.stroke();
  c.fillStyle='#92400e';
  c.beginPath();c.arc(0,14,3.2,0,7);c.fill();
  /* نجمة طقة المزلاج */
  c.strokeStyle='rgba(250,204,21,.95)';c.lineWidth=3;c.lineCap='round';
  [[18,2],[22,14],[18,26]].forEach(function(pt191){
   c.beginPath();c.moveTo(12,14);c.lineTo(pt191[0],pt191[1]);c.stroke()});
  c.lineCap='butt';
  /* أصابع تمسك المزلاج وتسحبه */
  [-9,0,9].forEach(function(fx,i){finger(fx,4,fx+(i-1)*3,-10,8)});
  finger(14,10,4,0,8.2); /* إبهام يسند المزلاج */
 }else if(kind==='eraseboard'){ /* امسح السبورة: سبورة خضراء وكتابة طباشير وممحاة تمسح وغبار */ 
  /* ظل السبورة على الأرض */
  c.fillStyle='rgba(0,0,0,.18)';
  c.beginPath();c.ellipse(0,64,84,10,0,0,7);c.fill();
  /* إطار خشبي */
  c.fillStyle='#92400e';c.strokeStyle='rgba(69,26,3,.95)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-64,-58,128,116,8);c.fill();c.stroke();
  /* سطح السبورة الأخضر */
  c.fillStyle='#14532d';
  c.beginPath();c.roundRect(-55,-49,110,98,5);c.fill();
  /* بقع طباشير باهتة من مسح سابق */
  c.fillStyle='rgba(255,255,255,.10)';
  c.beginPath();c.ellipse(-30,-30,26,10,-.3,0,7);c.fill();
  c.beginPath();c.ellipse(28,26,30,11,.25,0,7);c.fill();
  /* كتابة طباشير: عنوان وسطور وأرقام */
  c.strokeStyle='rgba(255,255,255,.92)';c.lineCap='round';
  c.lineWidth=3.4;
  c.beginPath();c.moveTo(-42,-36);c.lineTo(6,-36);c.stroke();
  c.lineWidth=2.6;
  [[-42,-20,30],[-42,-6,18],[-42,8,34]].forEach(function(ln192){
   c.beginPath();c.moveTo(ln192[0],ln192[1]);c.lineTo(ln192[2],ln192[1]);c.stroke()});
  /* معادلة صغيرة يمينًا */
  c.fillStyle='rgba(255,255,255,.95)';
  c.font='bold 15px sans-serif';c.textAlign='center';
  c.fillText('٢+٣=٥',36,-30);
  c.lineCap='butt';
  /* رف الطباشير السفلي */
  c.fillStyle='#b45309';c.strokeStyle='rgba(69,26,3,.9)';c.lineWidth=2;
  c.beginPath();c.roundRect(-68,52,136,11,4);c.fill();c.stroke();
  /* أصابع طباشير على الرف */
  c.fillStyle='#ffffff';
  c.beginPath();c.roundRect(-46,46,20,6,3);c.fill();
  c.fillStyle='#fbcfe8';
  c.beginPath();c.roundRect(-20,46,16,6,3);c.fill();
  /* ممحاة خشبية بلباد في اليد */
  c.fillStyle='#78350f';c.strokeStyle='rgba(69,26,3,.95)';c.lineWidth=2.2;
  c.beginPath();c.roundRect(-24,-6,48,16,5);c.fill();c.stroke();
  c.fillStyle='#374151';
  c.beginPath();c.roundRect(-24,8,48,9,4);c.fill();
  c.fillStyle='rgba(255,255,255,.35)';
  c.beginPath();c.roundRect(-20,10,40,4,2);c.fill();
  /* غبار طباشير متطاير */
  c.fillStyle='rgba(255,255,255,.85)';
  [[-34,22,2.4],[-14,30,1.8],[8,26,2.2],[28,32,1.6],[-26,38,1.5],[18,42,1.9]].forEach(function(d192){
   c.beginPath();c.arc(d192[0],d192[1],d192[2],0,7);c.fill()});
  /* أصابع تمسك الممحاة من فوق */
  [-14,0,14].forEach(function(fx,i){finger(fx,-4,fx+(i-1)*3,-18,8)});
  finger(22,2,8,-8,8.2); /* إبهام يسند الممحاة */
 }else if(kind==='distribute'){ /* وزّع الكراسات: كومة كراسات ملونة وكراسة تمتد ويد تستلم */
  /* ظل المكتب على الأرض */
  c.fillStyle='rgba(0,0,0,.18)';
  c.beginPath();c.ellipse(0,66,88,10,0,0,7);c.fill();
  /* سطح مكتب المعلم */
  c.fillStyle='#b45309';c.strokeStyle='rgba(69,26,3,.95)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-78,34,156,30,6);c.fill();c.stroke();
  c.fillStyle='rgba(255,255,255,.16)';
  c.beginPath();c.roundRect(-78,34,156,9,5);c.fill();
  /* كومة كراسات ملونة يسارًا */
  [['#dc2626',26],['#f59e0b',16],['#16a34a',6],['#7c3aed',-4]].forEach(function(nb193){
   c.fillStyle=nb193[0];c.strokeStyle='rgba(30,27,75,.9)';c.lineWidth=2;
   c.beginPath();c.roundRect(-72,nb193[1],58,13,3);c.fill();c.stroke();
   c.fillStyle='rgba(255,255,255,.85)';
   c.beginPath();c.roundRect(-66,nb193[1]+4,26,5,2);c.fill()});
  /* كراسة زرقاء تمتد بها اليد نحو الفصل */
  c.save();c.translate(22,-16);c.rotate(-.10);
  c.fillStyle='#2563eb';c.strokeStyle='rgba(23,37,84,.95)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-34,-46,68,92,6);c.fill();c.stroke();
  /* حلقات تجليد جانبية */
  c.strokeStyle='rgba(219,234,254,.95)';c.lineWidth=2.4;
  [-32,-16,0,16,32].forEach(function(ry193){
   c.beginPath();c.arc(-34,ry193,5,0,7);c.stroke()});
  /* بطاقة اسم بيضاء وسطور */
  c.fillStyle='#ffffff';
  c.beginPath();c.roundRect(-16,-34,42,30,4);c.fill();
  c.strokeStyle='rgba(37,99,235,.8)';c.lineWidth=2.2;c.lineCap='round';
  c.beginPath();c.moveTo(-8,-24);c.lineTo(18,-24);c.stroke();
  c.beginPath();c.moveTo(-8,-14);c.lineTo(10,-14);c.stroke();
  c.lineCap='butt';
  /* علامة صح خضراء كبيرة */
  c.strokeStyle='#16a34a';c.lineWidth=6;c.lineCap='round';c.lineJoin='round';
  c.beginPath();c.moveTo(-14,16);c.lineTo(-2,30);c.lineTo(20,2);c.stroke();
  c.lineCap='butt';c.lineJoin='miter';
  c.restore();
  /* يد زميل صغيرة تستلم من أسفل يمينًا */
  c.fillStyle='#fbbf24';c.strokeStyle='rgba(120,53,15,.9)';c.lineWidth=2;
  c.beginPath();c.ellipse(58,30,17,11,-.35,0,7);c.fill();c.stroke();
  [-10,-3,4].forEach(function(fx193){
   c.beginPath();c.ellipse(58+fx193,20,4.5,9,fx193*.03,0,7);c.fill();c.stroke()});
  /* نجوم تسليم متطايرة */
  c.fillStyle='rgba(250,204,21,.95)';
  [[-8,-62,3.2],[38,-58,2.6],[64,-34,2.2],[-46,-30,2.0]].forEach(function(s193){
   c.beginPath();c.arc(s193[0],s193[1],s193[2],0,7);c.fill()});
  /* أصابع تمسك الكراسة من أسفل */
  [-14,0,14].forEach(function(fx,i){finger(fx,34,fx+(i-1)*3,16,8)});
  finger(24,30,8,18,8.2); /* إبهام يسند الكراسة */
 }else if(kind==='collect'){ /* اجمع الكراسات: كومة تكبر وكراسة واردة وقائمة استلام */
  /* ظل المكتب على الأرض */
  c.fillStyle='rgba(0,0,0,.18)';
  c.beginPath();c.ellipse(0,66,88,10,0,0,7);c.fill();
  /* سطح مكتب المعلم */
  c.fillStyle='#92400e';c.strokeStyle='rgba(69,26,3,.95)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-78,34,156,30,6);c.fill();c.stroke();
  c.fillStyle='rgba(255,255,255,.16)';
  c.beginPath();c.roundRect(-78,34,156,9,5);c.fill();
  /* كومة كراسات عالية يسارًا تكبر مع الجمع */
  [['#7c3aed',26],['#16a34a',16],['#f59e0b',6],['#dc2626',-4],['#2563eb',-14]].forEach(function(nb194){
   c.fillStyle=nb194[0];c.strokeStyle='rgba(30,27,75,.9)';c.lineWidth=2;
   c.beginPath();c.roundRect(-74,nb194[1],60,13,3);c.fill();c.stroke();
   c.fillStyle='rgba(255,255,255,.85)';
   c.beginPath();c.roundRect(-68,nb194[1]+4,26,5,2);c.fill()});
  /* شارة عدد فوق الكومة */
  c.fillStyle='#dc2626';c.strokeStyle='#ffffff';c.lineWidth=2.4;
  c.beginPath();c.arc(-16,-22,13,0,7);c.fill();c.stroke();
  c.fillStyle='#ffffff';
  c.beginPath();c.roundRect(-22,-25,12,3.4,1.7);c.fill();
  c.beginPath();c.roundRect(-22,-19,8,3.4,1.7);c.fill();
  /* أسهم حركة من اليمين نحو الكومة */
  c.strokeStyle='rgba(22,163,74,.95)';c.lineWidth=4;c.lineCap='round';c.lineJoin='round';
  [[52,-44],[34,-30]].forEach(function(ar194){
   c.beginPath();c.moveTo(ar194[0],ar194[1]);c.lineTo(ar194[0]-22,ar194[1]+6);c.stroke();
   c.beginPath();c.moveTo(ar194[0]-22,ar194[1]+6);c.lineTo(ar194[0]-12,ar194[1]-2);c.stroke();
   c.beginPath();c.moveTo(ar194[0]-22,ar194[1]+6);c.lineTo(ar194[0]-10,ar194[1]+12);c.stroke()});
  c.lineCap='butt';c.lineJoin='miter';
  /* كراسة برتقالية واردة مائلة من يد زميل */
  c.save();c.translate(30,-8);c.rotate(.14);
  c.fillStyle='#ea580c';c.strokeStyle='rgba(124,45,18,.95)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-30,-42,60,84,6);c.fill();c.stroke();
  c.strokeStyle='rgba(255,237,213,.95)';c.lineWidth=2.4;
  [-28,-14,0,14,28].forEach(function(ry194){
   c.beginPath();c.arc(30,ry194,5,0,7);c.stroke()});
  c.fillStyle='#ffffff';
  c.beginPath();c.roundRect(-20,-30,38,26,4);c.fill();
  c.strokeStyle='rgba(234,88,12,.85)';c.lineWidth=2.2;c.lineCap='round';
  c.beginPath();c.moveTo(-12,-21);c.lineTo(10,-21);c.stroke();
  c.beginPath();c.moveTo(-12,-12);c.lineTo(4,-12);c.stroke();
  c.lineCap='butt';
  /* قائمة استلام بعلامتي صح على الغلاف */
  c.strokeStyle='#16a34a';c.lineWidth=4.6;c.lineCap='round';c.lineJoin='round';
  c.beginPath();c.moveTo(-16,8);c.lineTo(-8,16);c.lineTo(4,-2);c.stroke();
  c.beginPath();c.moveTo(-16,26);c.lineTo(-8,34);c.lineTo(4,16);c.stroke();
  c.lineCap='butt';c.lineJoin='miter';
  c.restore();
  /* يد زميل تسلّم من أسفل يمينًا */
  c.fillStyle='#fbbf24';c.strokeStyle='rgba(120,53,15,.9)';c.lineWidth=2;
  c.beginPath();c.ellipse(64,34,16,10,-.3,0,7);c.fill();c.stroke();
  [-9,-2,5].forEach(function(fx194){
   c.beginPath();c.ellipse(64+fx194,25,4.2,8.4,fx194*.03,0,7);c.fill();c.stroke()});
  /* نجوم إتمام متطايرة */
  c.fillStyle='rgba(250,204,21,.95)';
  [[-40,-52,3.0],[6,-62,2.6],[70,-48,2.2]].forEach(function(s194){
   c.beginPath();c.arc(s194[0],s194[1],s194[2],0,7);c.fill()});
  /* أصابع تستلم الكراسة الواردة من أسفل */
  [-14,0,14].forEach(function(fx,i){finger(fx,34,fx+(i-1)*3,16,8)});
  finger(24,30,8,18,8.2); /* إبهام يسند الكراسة */
 }else if(kind==='openbag'){ /* افتح الشنطة: سحّاب ينفتح وكتاب ومقلمة يطلّان */
  /* ظل الشنطة على الأرض */
  c.fillStyle='rgba(0,0,0,.18)';
  c.beginPath();c.ellipse(0,72,84,10,0,0,7);c.fill();
  /* جسم شنطة الظهر الزرقاء */
  c.fillStyle='#1d4ed8';c.strokeStyle='rgba(23,37,84,.95)';c.lineWidth=2.8;
  c.beginPath();c.roundRect(-64,-52,128,122,26);c.fill();c.stroke();
  c.fillStyle='rgba(255,255,255,.14)';
  c.beginPath();c.roundRect(-64,-52,128,26,20);c.fill();
  /* فتحة علوية داكنة تظهر منها المحتويات */
  c.fillStyle='#172554';
  c.beginPath();c.ellipse(0,-38,52,16,0,0,7);c.fill();
  /* كتاب أخضر يطلّ من الفتحة مائلًا */
  c.save();c.translate(-26,-58);c.rotate(-.16);
  c.fillStyle='#16a34a';c.strokeStyle='rgba(5,46,22,.95)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(-24,-34,48,58,5);c.fill();c.stroke();
  c.fillStyle='#ffffff';
  c.beginPath();c.roundRect(-15,-24,30,20,3);c.fill();
  c.strokeStyle='rgba(22,163,74,.85)';c.lineWidth=2.2;c.lineCap='round';
  c.beginPath();c.moveTo(-8,-17);c.lineTo(8,-17);c.stroke();
  c.beginPath();c.moveTo(-8,-9);c.lineTo(3,-9);c.stroke();
  c.lineCap='butt';c.restore();
  /* مقلمة وردية تطلّ من الجهة الأخرى */
  c.save();c.translate(30,-54);c.rotate(.2);
  c.fillStyle='#ec4899';c.strokeStyle='rgba(80,7,36,.95)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(-13,-30,26,52,9);c.fill();c.stroke();
  c.strokeStyle='#fde68a';c.lineWidth=3;
  c.beginPath();c.moveTo(0,-28);c.lineTo(0,18);c.stroke();
  c.restore();
  /* قوس السحّاب الذهبي المفتوح بأسنان */
  c.strokeStyle='#f59e0b';c.lineWidth=4.6;c.lineCap='round';
  c.beginPath();c.arc(0,-30,58,Math.PI*1.08,Math.PI*1.92);c.stroke();
  c.strokeStyle='rgba(120,53,15,.9)';c.lineWidth=2;
  [-46,-32,-16,0,16,32,46].forEach(function(tx195){
   var ty195=-30-Math.sqrt(Math.max(0,58*58-tx195*tx195));
   c.beginPath();c.moveTo(tx195,ty195-3);c.lineTo(tx195,ty195+4);c.stroke()});
  c.lineCap='butt';
  /* لسان سحّاب ذهبي على اليمين تسحبه اليد */
  c.save();c.translate(60,-52);c.rotate(.5);
  c.fillStyle='#fbbf24';c.strokeStyle='rgba(120,53,15,.95)';c.lineWidth=2.2;
  c.beginPath();c.roundRect(-6,-4,12,26,5);c.fill();c.stroke();
  c.fillStyle='#92400e';
  c.beginPath();c.arc(0,14,3.4,0,7);c.fill();
  c.restore();
  /* جيب أمامي وبطاقة اسم */
  c.fillStyle='#2563eb';c.strokeStyle='rgba(23,37,84,.9)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(-40,6,80,52,14);c.fill();c.stroke();
  c.fillStyle='#ffffff';
  c.beginPath();c.roundRect(-24,20,48,24,4);c.fill();
  c.strokeStyle='rgba(37,99,235,.9)';c.lineWidth=2.4;c.lineCap='round';
  c.beginPath();c.moveTo(-15,29);c.lineTo(15,29);c.stroke();
  c.beginPath();c.moveTo(-15,38);c.lineTo(6,38);c.stroke();
  c.lineCap='butt';
  /* زجاجة مياه في جيب جانبي */
  c.fillStyle='#38bdf8';c.strokeStyle='rgba(8,47,73,.9)';c.lineWidth=2.2;
  c.beginPath();c.roundRect(66,14,20,46,8);c.fill();c.stroke();
  c.fillStyle='#0369a1';
  c.beginPath();c.roundRect(71,4,10,12,3);c.fill();
  /* أسهم فتح خضراء من الفتحة للخارج */
  c.strokeStyle='rgba(22,163,74,.95)';c.lineWidth=4;c.lineCap='round';c.lineJoin='round';
  [[-58,-84,-1],[58,-84,1]].forEach(function(ar195){
   c.beginPath();c.moveTo(ar195[0]-ar195[2]*16,ar195[1]+12);
   c.lineTo(ar195[0],ar195[1]);c.stroke();
   c.beginPath();c.moveTo(ar195[0],ar195[1]);
   c.lineTo(ar195[0]-ar195[2]*13,ar195[1]-1);c.stroke();
   c.beginPath();c.moveTo(ar195[0],ar195[1]);
   c.lineTo(ar195[0]-ar195[2]*3,ar195[1]+12);c.stroke()});
  c.lineCap='butt';c.lineJoin='miter';
  /* نجوم إتمام متطايرة */
  c.fillStyle='rgba(250,204,21,.95)';
  [[-52,-102,3.0],[8,-110,2.6],[66,-96,2.2]].forEach(function(s195){
   c.beginPath();c.arc(s195[0],s195[1],s195[2],0,7);c.fill()});
  /* أصابع تمسك لسان السحّاب من أسفل */
  [-14,0,14].forEach(function(fx,i){finger(fx,34,fx+(i-1)*3,16,8)});
  finger(24,30,8,18,8.2); /* إبهام يسند الشنطة */
 }else if(kind==='closebag'){ /* اقفل الشنطة: سحّاب مستقيم مقفل وقفل وشارة صح */
  /* ظل الشنطة على الأرض */
  c.fillStyle='rgba(0,0,0,.18)';
  c.beginPath();c.ellipse(0,72,84,10,0,0,7);c.fill();
  /* مقبض علوي */
  c.strokeStyle='rgba(23,37,84,.95)';c.lineWidth=7;c.lineCap='round';
  c.beginPath();c.arc(0,-52,24,Math.PI*1.05,Math.PI*1.95);c.stroke();
  c.lineCap='butt';
  /* جسم شنطة الظهر الزرقاء المغلقة */
  c.fillStyle='#1d4ed8';c.strokeStyle='rgba(23,37,84,.95)';c.lineWidth=2.8;
  c.beginPath();c.roundRect(-64,-52,128,122,26);c.fill();c.stroke();
  c.fillStyle='rgba(255,255,255,.14)';
  c.beginPath();c.roundRect(-64,-52,128,26,20);c.fill();
  /* سحّاب ذهبي مستقيم مقفل عبر الأعلى بأسنان متقابلة */
  c.strokeStyle='#f59e0b';c.lineWidth=4.6;c.lineCap='round';
  c.beginPath();c.moveTo(-52,-36);c.lineTo(52,-36);c.stroke();
  c.strokeStyle='rgba(120,53,15,.9)';c.lineWidth=2;
  [-44,-32,-20,-8,4,16,28,40].forEach(function(tx196){
   c.beginPath();c.moveTo(tx196,-41);c.lineTo(tx196,-31);c.stroke()});
  c.lineCap='butt';
  /* منزلق ولسان سحّاب ذهبي عند الطرف الأيمن تسحبه اليد */
  c.fillStyle='#b45309';c.strokeStyle='rgba(120,53,15,.95)';c.lineWidth=2.2;
  c.beginPath();c.roundRect(44,-44,18,16,4);c.fill();c.stroke();
  c.save();c.translate(62,-30);c.rotate(-.4);
  c.fillStyle='#fbbf24';
  c.beginPath();c.roundRect(-6,-4,12,26,5);c.fill();c.stroke();
  c.fillStyle='#92400e';
  c.beginPath();c.arc(0,14,3.4,0,7);c.fill();
  c.restore();
  /* قفل ذهبي في المنتصف */
  c.strokeStyle='#92400e';c.lineWidth=4;
  c.beginPath();c.arc(0,-8,11,Math.PI,0);c.stroke();
  c.fillStyle='#fbbf24';c.strokeStyle='rgba(120,53,15,.95)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(-16,-10,32,28,6);c.fill();c.stroke();
  c.fillStyle='#92400e';
  c.beginPath();c.arc(0,2,4,0,7);c.fill();
  c.beginPath();c.roundRect(-2,2,4,8,2);c.fill();
  /* جيب أمامي وبطاقة اسم */
  c.fillStyle='#2563eb';c.strokeStyle='rgba(23,37,84,.9)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(-40,28,80,34,12);c.fill();c.stroke();
  c.fillStyle='#ffffff';
  c.beginPath();c.roundRect(-24,36,48,18,4);c.fill();
  c.strokeStyle='rgba(37,99,235,.9)';c.lineWidth=2.4;c.lineCap='round';
  c.beginPath();c.moveTo(-15,45);c.lineTo(15,45);c.stroke();
  c.lineCap='butt';
  /* زجاجة مياه في جيب جانبي */
  c.fillStyle='#38bdf8';c.strokeStyle='rgba(8,47,73,.9)';c.lineWidth=2.2;
  c.beginPath();c.roundRect(66,14,20,46,8);c.fill();c.stroke();
  c.fillStyle='#0369a1';
  c.beginPath();c.roundRect(71,4,10,12,3);c.fill();
  /* شارة صح خضراء للإتمام */
  c.fillStyle='#16a34a';c.strokeStyle='#ffffff';c.lineWidth=3;
  c.beginPath();c.arc(-52,-66,15,0,7);c.fill();c.stroke();
  c.strokeStyle='#ffffff';c.lineWidth=4;c.lineCap='round';c.lineJoin='round';
  c.beginPath();c.moveTo(-59,-66);c.lineTo(-54,-60);c.lineTo(-45,-72);c.stroke();
  c.lineCap='butt';c.lineJoin='miter';
  /* أسهم إغلاق خضراء نحو المنتصف */
  c.strokeStyle='rgba(22,163,74,.95)';c.lineWidth=4;c.lineCap='round';c.lineJoin='round';
  [[-70,-84,1],[70,-84,-1]].forEach(function(ar196){
   c.beginPath();c.moveTo(ar196[0],ar196[1]);
   c.lineTo(ar196[0]+ar196[2]*18,ar196[1]+10);c.stroke();
   c.beginPath();c.moveTo(ar196[0]+ar196[2]*18,ar196[1]+10);
   c.lineTo(ar196[0]+ar196[2]*5,ar196[1]+9);c.stroke();
   c.beginPath();c.moveTo(ar196[0]+ar196[2]*18,ar196[1]+10);
   c.lineTo(ar196[0]+ar196[2]*16,ar196[1]-3);c.stroke()});
  c.lineCap='butt';c.lineJoin='miter';
  /* نجوم إتمام */
  c.fillStyle='rgba(250,204,21,.95)';
  [[-24,-102,3.0],[22,-108,2.6],[62,-96,2.2]].forEach(function(s196){
   c.beginPath();c.arc(s196[0],s196[1],s196[2],0,7);c.fill()});
  /* أصابع تمسك لسان السحّاب من أسفل */
  [-14,0,14].forEach(function(fx,i){finger(fx,34,fx+(i-1)*3,16,8)});
  finger(24,30,8,18,8.2); /* إبهام يسند الشنطة */
 }else if(kind==='leaveclass'){ /* يلا نخرج من الفصل: باب مفتوح ولافتة خروج وخطوات */
  /* ظل على الأرض */
  c.fillStyle='rgba(0,0,0,.18)';
  c.beginPath();c.ellipse(0,74,88,10,0,0,7);c.fill();
  /* نور دافئ يتدفق من فتحة الباب */
  var grd197=c.createLinearGradient(0,-70,0,74);
  grd197.addColorStop(0,'rgba(254,240,138,.95)');
  grd197.addColorStop(1,'rgba(251,191,36,.55)');
  c.fillStyle=grd197;
  c.beginPath();c.moveTo(-34,-66);c.lineTo(34,-66);
  c.lineTo(58,74);c.lineTo(-58,74);c.closePath();c.fill();
  /* إطار الباب الخشبي */
  c.strokeStyle='rgba(120,53,15,.95)';c.lineWidth=9;
  c.strokeRect(-40,-72,80,146);
  /* ضلفة الباب الخضراء مفتوحة للخارج بمنظور */
  c.fillStyle='#15803d';c.strokeStyle='rgba(20,83,45,.95)';c.lineWidth=2.8;
  c.beginPath();c.moveTo(40,-72);c.lineTo(84,-52);
  c.lineTo(84,58);c.lineTo(40,74);c.closePath();c.fill();c.stroke();
  c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=2.2;
  c.beginPath();c.moveTo(48,-58);c.lineTo(76,-44);
  c.lineTo(76,-8);c.lineTo(48,-2);c.closePath();c.stroke();
  /* مقبض ذهبي على الضلفة */
  c.fillStyle='#fbbf24';c.strokeStyle='rgba(120,53,15,.95)';c.lineWidth=2;
  c.beginPath();c.arc(52,4,6,0,7);c.fill();c.stroke();
  /* لافتة خروج خضراء بسهم أبيض فوق الباب */
  c.fillStyle='#16a34a';c.strokeStyle='#ffffff';c.lineWidth=3;
  c.beginPath();c.roundRect(-44,-108,88,30,8);c.fill();c.stroke();
  c.fillStyle='#ffffff';
  c.beginPath();c.roundRect(-34,-97,34,8,3);c.fill();
  c.beginPath();c.moveTo(6,-99);c.lineTo(30,-93);c.lineTo(6,-87);
  c.closePath();c.fill();
  /* خطوات أقدام تقود للخارج */
  c.fillStyle='rgba(120,53,15,.75)';
  [[-16,44,.5],[14,58,-.5],[-8,70,.5]].forEach(function(ft197){
   c.save();c.translate(ft197[0],ft197[1]);c.rotate(ft197[2]*.35);
   c.beginPath();c.ellipse(0,0,7,11,0,0,7);c.fill();
   c.beginPath();c.ellipse(0,13,5,4.5,0,0,7);c.fill();
   c.restore()});
  /* أسهم خروج خضراء نحو الباب */
  c.strokeStyle='rgba(22,163,74,.95)';c.lineWidth=4.4;c.lineCap='round';c.lineJoin='round';
  [[-78,-30],[-78,6]].forEach(function(ar197){
   c.beginPath();c.moveTo(ar197[0],ar197[1]);
   c.lineTo(ar197[0]+26,ar197[1]);c.stroke();
   c.beginPath();c.moveTo(ar197[0]+26,ar197[1]);
   c.lineTo(ar197[0]+14,ar197[1]-8);c.stroke();
   c.beginPath();c.moveTo(ar197[0]+26,ar197[1]);
   c.lineTo(ar197[0]+14,ar197[1]+8);c.stroke()});
  c.lineCap='butt';c.lineJoin='miter';
  /* نجوم فرح */
  c.fillStyle='rgba(250,204,21,.95)';
  [[-70,-96,3.0],[66,-92,2.6],[88,-70,2.2]].forEach(function(s197){
   c.beginPath();c.arc(s197[0],s197[1],s197[2],0,7);c.fill()});
  /* أصابع تشير نحو الباب */
  [-14,0,14].forEach(function(fx,i){finger(fx,34,fx+(i-1)*3,16,8)});
  finger(24,30,8,18,8.2); /* إبهام يسند الإشارة */
 }else if(kind==='waitfriend'){ /* استنى صاحبك: صاحب قادم يلوّح وساعة ومسار منقط */
  /* ظل على الأرض */
  c.fillStyle='rgba(0,0,0,.18)';
  c.beginPath();c.ellipse(0,74,90,10,0,0,7);c.fill();
  /* مسار منقط يقود الصاحب إلينا */
  c.fillStyle='rgba(22,163,74,.85)';
  [[-64,66],[-40,60],[-16,64],[8,58],[32,62]].forEach(function(dt198){
   c.beginPath();c.arc(dt198[0],dt198[1],4.4,0,7);c.fill()});
  /* الصاحب القادم: جسم وشنطة ظهر زرقاء */
  c.fillStyle='#2563eb';c.strokeStyle='rgba(30,58,138,.95)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(38,-6,40,52,12);c.fill();c.stroke();
  c.fillStyle='#fbbf24';c.beginPath();c.roundRect(48,8,20,24,6);c.fill();c.stroke();
  /* رأس الصاحب بشعر وابتسامة */
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.4;
  c.beginPath();c.arc(58,-26,20,0,7);c.fill();c.stroke();
  c.fillStyle='#1f2937';
  c.beginPath();c.arc(58,-34,20,Math.PI,0);c.fill();
  c.fillStyle='#111827';
  c.beginPath();c.arc(51,-24,2.4,0,7);c.fill();
  c.beginPath();c.arc(65,-24,2.4,0,7);c.fill();
  c.strokeStyle='#7c2d12';c.lineWidth=2.4;c.lineCap='round';
  c.beginPath();c.arc(58,-18,7,.15*Math.PI,.85*Math.PI);c.stroke();
  c.lineCap='butt';
  /* ذراع الصاحب تلوّح */
  c.strokeStyle='#c68642';c.lineWidth=9;c.lineCap='round';
  c.beginPath();c.moveTo(76,2);c.lineTo(96,-30);c.stroke();
  c.lineCap='butt';
  /* أرجل الصاحب بخطوة قادمة */
  c.strokeStyle='#1e3a8a';c.lineWidth=10;c.lineCap='round';
  c.beginPath();c.moveTo(50,46);c.lineTo(42,68);c.stroke();
  c.beginPath();c.moveTo(66,46);c.lineTo(76,66);c.stroke();
  c.lineCap='butt';
  /* ساعة انتظار فوق المسار */
  c.fillStyle='#ffffff';c.strokeStyle='rgba(120,53,15,.95)';c.lineWidth=3.4;
  c.beginPath();c.arc(-58,-66,24,0,7);c.fill();c.stroke();
  c.strokeStyle='#dc2626';c.lineWidth=3.6;c.lineCap='round';
  c.beginPath();c.moveTo(-58,-66);c.lineTo(-58,-82);c.stroke();
  c.beginPath();c.moveTo(-58,-66);c.lineTo(-46,-58);c.stroke();
  c.lineCap='butt';
  /* قلب صداقة بيننا وبين الصاحب */
  c.fillStyle='rgba(244,114,182,.95)';
  c.beginPath();c.moveTo(0,-52);
  c.bezierCurveTo(-16,-70,-34,-54,-18,-38);
  c.bezierCurveTo(-10,-30,0,-24,0,-20);
  c.bezierCurveTo(0,-24,10,-30,18,-38);
  c.bezierCurveTo(34,-54,16,-70,0,-52);c.fill();
  /* نجوم ترحيب */
  c.fillStyle='rgba(250,204,21,.95)';
  [[-88,-24,3.0],[92,-64,2.6],[-24,-92,2.2]].forEach(function(s198){
   c.beginPath();c.arc(s198[0],s198[1],s198[2],0,7);c.fill()});
  /* كف مرفوعة بمعنى استنى: أصابع ممدودة لأعلى */
  [-15,-5,5,15].forEach(function(fx,i){finger(fx,30,fx+(i-1.5)*2,6,8)});
  finger(24,26,10,14,8.2); /* إبهام يسند الكف */
 }else if(kind==='holdhand'){ /* امسك إيد صاحبك: يدان متشابكتان وقلب صداقة */
  /* ظل على الأرض */
  c.fillStyle='rgba(0,0,0,.18)';
  c.beginPath();c.ellipse(0,74,88,10,0,0,7);c.fill();
  /* ذراع الصاحب بكم أخضر تمتد من اليمين */
  c.strokeStyle='#16a34a';c.lineWidth=17;c.lineCap='round';
  c.beginPath();c.moveTo(104,-34);c.lineTo(52,-2);c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=12;
  c.beginPath();c.moveTo(56,-4);c.lineTo(30,8);c.stroke();
  c.lineCap='butt';
  /* يد الصاحب: كف بلون بشرة أفتح قليلًا وأصابع تلتف حول يدنا */
  c.fillStyle='#e0ac69';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(6,-16,34,30,11);c.fill();c.stroke();
  c.strokeStyle='#e0ac69';c.lineWidth=8;c.lineCap='round';
  [[12,14,8,30],[22,15,20,32],[32,13,32,29]].forEach(function(fg199){
   c.beginPath();c.moveTo(fg199[0],fg199[1]);c.lineTo(fg199[2],fg199[3]);c.stroke()});
  c.lineCap='butt';
  /* خطوط حركة المصافحة */
  c.strokeStyle='rgba(22,163,74,.85)';c.lineWidth=3.4;c.lineCap='round';
  [[-52,-30,-64,-44],[-40,-44,-46,-60],[52,-52,64,-64]].forEach(function(mv199){
   c.beginPath();c.moveTo(mv199[0],mv199[1]);c.lineTo(mv199[2],mv199[3]);c.stroke()});
  c.lineCap='butt';
  /* قلب صداقة فوق اليدين */
  c.fillStyle='rgba(244,114,182,.95)';
  c.beginPath();c.moveTo(-6,-58);
  c.bezierCurveTo(-22,-76,-40,-60,-24,-44);
  c.bezierCurveTo(-16,-36,-6,-30,-6,-26);
  c.bezierCurveTo(-6,-30,4,-36,12,-44);
  c.bezierCurveTo(28,-60,10,-76,-6,-58);c.fill();
  /* نجوم فرح */
  c.fillStyle='rgba(250,204,21,.95)';
  [[-78,-66,3.0],[84,-84,2.6],[-30,-92,2.2],[70,34,2.4]].forEach(function(s199){
   c.beginPath();c.arc(s199[0],s199[1],s199[2],0,7);c.fill()});
  /* أصابعنا تلتف حول يد الصاحب */
  [-14,-4,6].forEach(function(fx,i){finger(fx,32,fx+10,14,8)});
  finger(22,30,8,16,8.2); /* إبهام يضغط بحرارة */
 }else if(kind==='greetfriend'){ /* سلّم على صاحبك: صاحب يلوّح وبالونة أهلًا */
  /* ظل على الأرض */
  c.fillStyle='rgba(0,0,0,.18)';
  c.beginPath();c.ellipse(0,74,88,10,0,0,7);c.fill();
  /* شمس صباح */
  c.fillStyle='rgba(250,204,21,.95)';
  c.beginPath();c.arc(-84,-88,15,0,7);c.fill();
  c.strokeStyle='rgba(245,158,11,.9)';c.lineWidth=3.4;c.lineCap='round';
  [[-84,-112,-84,-120],[-106,-100,-112,-106],[-62,-100,-56,-106],[-108,-88,-116,-88],[-60,-88,-52,-88]].forEach(function(ray200){
   c.beginPath();c.moveTo(ray200[0],ray200[1]);c.lineTo(ray200[2],ray200[3]);c.stroke()});
  c.lineCap='butt';
  /* جسم الصاحب: قميص أخضر على اليمين */
  c.fillStyle='#16a34a';c.strokeStyle='rgba(20,83,45,.9)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(52,-6,52,62,14);c.fill();c.stroke();
  /* ذراع الصاحب الملوّحة لأعلى */
  c.strokeStyle='#16a34a';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(100,4);c.lineTo(122,-34);c.stroke();
  c.strokeStyle='#e0ac69';c.lineWidth=11;
  c.beginPath();c.moveTo(122,-34);c.lineTo(130,-52);c.stroke();
  c.lineCap='butt';
  /* كف الصاحب الملوّحة بأصابع */
  c.strokeStyle='#e0ac69';c.lineWidth=6.4;c.lineCap='round';
  [[124,-56,118,-70],[131,-58,130,-73],[138,-56,142,-69]].forEach(function(fg200){
   c.beginPath();c.moveTo(fg200[0],fg200[1]);c.lineTo(fg200[2],fg200[3]);c.stroke()});
  c.lineCap='butt';
  /* رأس الصاحب: بشرة طبيعية وشعر داكن ووجه مبتسم */
  c.fillStyle='#e0ac69';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.4;
  c.beginPath();c.arc(78,-32,26,0,7);c.fill();c.stroke();
  c.fillStyle='#3b2314';
  c.beginPath();c.arc(78,-40,26,Math.PI*1.02,Math.PI*1.98);c.fill();
  c.fillStyle='#1f2937';
  c.beginPath();c.arc(69,-30,2.8,0,7);c.fill();
  c.beginPath();c.arc(87,-30,2.8,0,7);c.fill();
  c.strokeStyle='#7c2d12';c.lineWidth=2.6;c.lineCap='round';
  c.beginPath();c.arc(78,-22,9,.15*Math.PI,.85*Math.PI);c.stroke();
  c.lineCap='butt';
  /* أقواس حركة التلويح */
  c.strokeStyle='rgba(22,163,74,.85)';c.lineWidth=3.4;c.lineCap='round';
  c.beginPath();c.arc(130,-62,22,-2.4,-1.2);c.stroke();
  c.beginPath();c.arc(130,-62,32,-2.3,-1.3);c.stroke();
  c.lineCap='butt';
  /* بالونة كلام أهلًا */
  c.fillStyle='rgba(255,255,255,.96)';c.strokeStyle='rgba(22,163,74,.9)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-58,-104,86,40,14);c.fill();c.stroke();
  c.beginPath();c.moveTo(6,-64);c.lineTo(20,-48);c.lineTo(24,-64);c.closePath();
  c.fillStyle='rgba(255,255,255,.96)';c.fill();
  c.fillStyle='#14532d';c.font='700 24px sans-serif';
  c.textAlign='center';c.textBaseline='middle';
  c.fillText('أهلًا!',-15,-83);
  /* قلوب صداقة */
  c.fillStyle='rgba(244,114,182,.95)';
  [[-70,-34,1],[36,-84,.8]].forEach(function(h200){
   c.save();c.translate(h200[0],h200[1]);c.scale(h200[2],h200[2]);
   c.beginPath();c.moveTo(0,8);
   c.bezierCurveTo(-14,-6,-4,-18,0,-8);
   c.bezierCurveTo(4,-18,14,-6,0,8);c.fill();c.restore()});
  /* كفنا الملوّحة: أصابع مفتوحة لأعلى */
  [[-15,-24],[-6,-33],[4,-33],[13,-25]].forEach(function(f){finger(f[0]*.62,-6,f[0],f[1],7.8)});
  finger(14,4,24,-6,8); /* إبهام خارجي */
 }else if(kind==='playfriend'){ /* العب مع صاحبك: صاحب يرمي كرة ملونة وكفنا تستعد للالتقاط */
  /* ظل على الأرض */
  c.fillStyle='rgba(0,0,0,.18)';
  c.beginPath();c.ellipse(0,74,88,10,0,0,7);c.fill();
  /* جسم الصاحب: قميص برتقالي على اليمين */
  c.fillStyle='#ea580c';c.strokeStyle='rgba(124,45,18,.9)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(52,-6,52,62,14);c.fill();c.stroke();
  /* ذراع الصاحب الرامية نحو الكرة */
  c.strokeStyle='#ea580c';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(58,4);c.lineTo(40,-30);c.stroke();
  c.strokeStyle='#e0ac69';c.lineWidth=11;
  c.beginPath();c.moveTo(40,-30);c.lineTo(36,-46);c.stroke();
  c.lineCap='butt';
  /* أصابع الصاحب أطلقت الكرة للتو */
  c.strokeStyle='#e0ac69';c.lineWidth=6.2;c.lineCap='round';
  [[33,-48,26,-58],[37,-50,34,-62],[41,-48,42,-60]].forEach(function(fg201){
   c.beginPath();c.moveTo(fg201[0],fg201[1]);c.lineTo(fg201[2],fg201[3]);c.stroke()});
  c.lineCap='butt';
  /* رأس الصاحب: بشرة طبيعية وشعر داكن ووجه مبتسم */
  c.fillStyle='#e0ac69';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.4;
  c.beginPath();c.arc(78,-32,26,0,7);c.fill();c.stroke();
  c.fillStyle='#3b2314';
  c.beginPath();c.arc(78,-40,26,Math.PI*1.02,Math.PI*1.98);c.fill();
  c.fillStyle='#1f2937';
  c.beginPath();c.arc(69,-30,2.8,0,7);c.fill();
  c.beginPath();c.arc(87,-30,2.8,0,7);c.fill();
  c.strokeStyle='#7c2d12';c.lineWidth=2.6;c.lineCap='round';
  c.beginPath();c.arc(78,-22,9,.15*Math.PI,.85*Math.PI);c.stroke();
  c.lineCap='butt';
  /* أقواس حركة الرمي خلف الكرة */
  c.strokeStyle='rgba(234,88,12,.85)';c.lineWidth=3.4;c.lineCap='round';
  c.beginPath();c.arc(16,-62,26,-.9,.7);c.stroke();
  c.beginPath();c.arc(16,-62,36,-.8,.6);c.stroke();
  c.lineCap='butt';
  /* كرة ملونة بخطوط في الهواء بيننا وبين الصاحب */
  c.fillStyle='#f8fafc';c.strokeStyle='rgba(30,41,59,.9)';c.lineWidth=2.4;
  c.beginPath();c.arc(16,-62,17,0,7);c.fill();c.stroke();
  c.save();c.beginPath();c.arc(16,-62,17,0,7);c.clip();
  c.fillStyle='#dc2626';c.beginPath();c.arc(6,-70,9,0,7);c.fill();
  c.fillStyle='#2563eb';c.beginPath();c.arc(26,-54,9,0,7);c.fill();
  c.fillStyle='#facc15';c.beginPath();c.arc(24,-72,7,0,7);c.fill();
  c.strokeStyle='rgba(30,41,59,.85)';c.lineWidth=2;
  c.beginPath();c.arc(16,-62,11,0,7);c.stroke();
  c.beginPath();c.moveTo(-1,-62);c.lineTo(33,-62);c.stroke();
  c.beginPath();c.moveTo(16,-79);c.lineTo(16,-45);c.stroke();
  c.restore();
  /* بالونة كلام يلا نلعب */
  c.fillStyle='rgba(255,255,255,.96)';c.strokeStyle='rgba(234,88,12,.9)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-96,-112,108,40,14);c.fill();c.stroke();
  c.beginPath();c.moveTo(-2,-72);c.lineTo(14,-54);c.lineTo(18,-72);c.closePath();
  c.fillStyle='rgba(255,255,255,.96)';c.fill();
  c.fillStyle='#7c2d12';c.font='700 23px sans-serif';
  c.textAlign='center';c.textBaseline='middle';
  c.fillText('يلا نلعب!',-42,-91);
  /* نجوم وقلوب فرح */
  c.fillStyle='rgba(250,204,21,.95)';
  [[-78,-40],[-58,-58]].forEach(function(s201){
   c.save();c.translate(s201[0],s201[1]);
   c.beginPath();
   for(var i201=0;i201<10;i201++){var a201=-Math.PI/2+i201*Math.PI/5;
    var r201=i201%2?4.4:10;
    if(i201===0)c.moveTo(Math.cos(a201)*r201,Math.sin(a201)*r201);
    else c.lineTo(Math.cos(a201)*r201,Math.sin(a201)*r201)}
   c.closePath();c.fill();c.restore()});
  c.fillStyle='rgba(244,114,182,.95)';
  c.save();c.translate(112,-84);c.scale(.85,.85);
  c.beginPath();c.moveTo(0,8);
  c.bezierCurveTo(-14,-6,-4,-18,0,-8);
  c.bezierCurveTo(4,-18,14,-6,0,8);c.fill();c.restore();
  /* كفنا مفتوحة بأصابع متباعدة تستعد لالتقاط الكرة */
  [[-17,-22],[-7,-32],[4,-33],[14,-24]].forEach(function(f){finger(f[0]*.62,-6,f[0],f[1],7.8)});
  finger(15,4,26,-4,8); /* إبهام خارجي جاهز للإمساك */
 }else if(kind==='laughfriend'){ /* اضحك مع صاحبك: صاحب يضحك بيدين على بطنه وبالونة هههه */
  /* ظل على الأرض */
  c.fillStyle='rgba(0,0,0,.18)';
  c.beginPath();c.ellipse(0,74,88,10,0,0,7);c.fill();
  /* جسم الصاحب: قميص بنفسجي على اليمين */
  c.fillStyle='#7c3aed';c.strokeStyle='rgba(76,29,149,.9)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(52,-6,52,62,14);c.fill();c.stroke();
  /* ذراعا الصاحب تنثنيان ويداه تمسكان بطنه من الضحك */
  c.strokeStyle='#7c3aed';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(56,8);c.lineTo(66,32);c.stroke();
  c.beginPath();c.moveTo(102,8);c.lineTo(94,32);c.stroke();
  c.strokeStyle='#e0ac69';c.lineWidth=11;
  c.beginPath();c.moveTo(66,32);c.lineTo(74,42);c.stroke();
  c.beginPath();c.moveTo(94,32);c.lineTo(88,42);c.stroke();
  c.lineCap='butt';
  c.fillStyle='#e0ac69';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.2;
  c.beginPath();c.ellipse(76,45,11,8,-.4,0,7);c.fill();c.stroke();
  c.beginPath();c.ellipse(88,45,11,8,.4,0,7);c.fill();c.stroke();
  /* رأس الصاحب: بشرة طبيعية وشعر داكن */
  c.fillStyle='#e0ac69';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.4;
  c.beginPath();c.arc(78,-32,26,0,7);c.fill();c.stroke();
  c.fillStyle='#3b2314';
  c.beginPath();c.arc(78,-40,26,Math.PI*1.02,Math.PI*1.98);c.fill();
  /* عينان مغمضتان فرحًا على شكل قوسين وحاجبان مرفوعان */
  c.strokeStyle='#1f2937';c.lineWidth=3;c.lineCap='round';
  c.beginPath();c.arc(68,-30,5,Math.PI*1.08,Math.PI*1.92);c.stroke();
  c.beginPath();c.arc(88,-30,5,Math.PI*1.08,Math.PI*1.92);c.stroke();
  c.lineWidth=2.4;
  c.beginPath();c.arc(68,-38,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.beginPath();c.arc(88,-38,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.lineCap='butt';
  /* خدان ورديان من الضحك */
  c.fillStyle='rgba(244,114,182,.55)';
  c.beginPath();c.ellipse(60,-18,6,4,0,0,7);c.fill();
  c.beginPath();c.ellipse(96,-18,6,4,0,0,7);c.fill();
  /* فم ضاحك مفتوح بأسنان ولسان */
  c.fillStyle='#7f1d1d';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.2;
  c.beginPath();c.arc(78,-20,11,.08*Math.PI,.92*Math.PI);c.closePath();c.fill();c.stroke();
  c.fillStyle='#ffffff';
  c.beginPath();c.roundRect(69,-21,18,5,2);c.fill();
  c.fillStyle='#f472b6';
  c.beginPath();c.ellipse(78,-12,6,3.4,0,0,7);c.fill();
  /* دموع فرح زرقاء تتطاير من عينيه */
  c.fillStyle='rgba(56,189,248,.95)';
  [[46,-36,-.5],[110,-36,.5]].forEach(function(dr202){
   c.save();c.translate(dr202[0],dr202[1]);c.rotate(dr202[2]);
   c.beginPath();c.moveTo(0,-9);
   c.bezierCurveTo(6,-1,7,4,0,8);
   c.bezierCurveTo(-7,4,-6,-1,0,-9);c.fill();c.restore()});
  /* أقواس اهتزاز الكتفين والرأس من الضحك */
  c.strokeStyle='rgba(124,58,237,.85)';c.lineWidth=3.4;c.lineCap='round';
  c.beginPath();c.arc(78,-30,38,-2.75,-2.05);c.stroke();
  c.beginPath();c.arc(78,-30,38,-1.1,-.4);c.stroke();
  c.beginPath();c.arc(78,-30,48,-2.65,-2.15);c.stroke();
  c.beginPath();c.arc(78,-30,48,-1.0,-.5);c.stroke();
  c.lineCap='butt';
  /* بالونة كلام هههه */
  c.fillStyle='rgba(255,255,255,.96)';c.strokeStyle='rgba(124,58,237,.9)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-94,-112,98,40,14);c.fill();c.stroke();
  c.beginPath();c.moveTo(-4,-72);c.lineTo(16,-52);c.lineTo(20,-72);c.closePath();
  c.fillStyle='rgba(255,255,255,.96)';c.fill();
  c.fillStyle='#4c1d95';c.font='700 26px sans-serif';
  c.textAlign='center';c.textBaseline='middle';
  c.fillText('هههه!',-45,-91);
  /* نجوم وقلوب فرح */
  c.fillStyle='rgba(250,204,21,.95)';
  [[-80,-38],[-58,-56]].forEach(function(s202){
   c.save();c.translate(s202[0],s202[1]);
   c.beginPath();
   for(var i202=0;i202<10;i202++){var a202=-Math.PI/2+i202*Math.PI/5;
    var r202=i202%2?4.4:10;
    if(i202===0)c.moveTo(Math.cos(a202)*r202,Math.sin(a202)*r202);
    else c.lineTo(Math.cos(a202)*r202,Math.sin(a202)*r202)}
   c.closePath();c.fill();c.restore()});
  c.fillStyle='rgba(244,114,182,.95)';
  c.save();c.translate(116,-82);c.scale(.85,.85);
  c.beginPath();c.moveTo(0,8);
  c.bezierCurveTo(-14,-6,-4,-18,0,-8);
  c.bezierCurveTo(4,-18,14,-6,0,8);c.fill();c.restore();
  /* كفنا على البطن: أصابع مطوية تضغط من الضحك */
  [[-11,-15],[-4,-19],[3,-19],[10,-15]].forEach(function(f){finger(f[0]*.8,-4,f[0],f[1],8.2)});
  finger(12,6,17,-5,8); /* إبهام ملتصق بجانب البطن */
 }else if(kind==='encouragefriend'){ /* شجّع صاحبك: صاحب بقبضتين وإبهامين مرفوعين وبالونة أنت تقدر */
  /* ظل على الأرض */
  c.fillStyle='rgba(0,0,0,.18)';
  c.beginPath();c.ellipse(0,74,88,10,0,0,7);c.fill();
  /* جسم الصاحب: قميص أحمر على اليمين */
  c.fillStyle='#dc2626';c.strokeStyle='rgba(127,29,29,.9)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(52,-6,52,62,14);c.fill();c.stroke();
  /* ذراعا الصاحب مرفوعتان بقبضتين وإبهامين لأعلى */
  c.strokeStyle='#dc2626';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(56,6);c.lineTo(40,-34);c.stroke();
  c.beginPath();c.moveTo(100,6);c.lineTo(114,-34);c.stroke();
  c.strokeStyle='#e0ac69';c.lineWidth=11;
  c.beginPath();c.moveTo(40,-34);c.lineTo(38,-48);c.stroke();
  c.beginPath();c.moveTo(114,-34);c.lineTo(116,-48);c.stroke();
  c.lineCap='butt';
  /* قبضتا الصاحب المطويتان */
  c.fillStyle='#e0ac69';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.2;
  c.beginPath();c.ellipse(38,-52,10,9,0,0,7);c.fill();c.stroke();
  c.beginPath();c.ellipse(116,-52,10,9,0,0,7);c.fill();c.stroke();
  /* إبهاما الصاحب مرفوعان فوق القبضتين */
  c.strokeStyle='#e0ac69';c.lineWidth=7;c.lineCap='round';
  c.beginPath();c.moveTo(34,-58);c.lineTo(30,-76);c.stroke();
  c.beginPath();c.moveTo(120,-58);c.lineTo(124,-76);c.stroke();
  c.lineCap='butt';
  /* أقواس حركة حول القبضتين المرفوعتين */
  c.strokeStyle='rgba(220,38,38,.85)';c.lineWidth=3.4;c.lineCap='round';
  c.beginPath();c.arc(38,-58,24,-2.6,-1.4);c.stroke();
  c.beginPath();c.arc(116,-58,24,-1.75,-.55);c.stroke();
  c.beginPath();c.arc(38,-58,33,-2.45,-1.55);c.stroke();
  c.beginPath();c.arc(116,-58,33,-1.6,-.7);c.stroke();
  c.lineCap='butt';
  /* رأس الصاحب: بشرة طبيعية وشعر داكن */
  c.fillStyle='#e0ac69';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.4;
  c.beginPath();c.arc(78,-32,26,0,7);c.fill();c.stroke();
  c.fillStyle='#3b2314';
  c.beginPath();c.arc(78,-40,26,Math.PI*1.02,Math.PI*1.98);c.fill();
  /* وجه متحمس: عينان واسعتان وحاجبان مرفوعان */
  c.fillStyle='#ffffff';c.strokeStyle='rgba(90,45,20,.85)';c.lineWidth=2;
  c.beginPath();c.ellipse(68,-30,5.5,7,0,0,7);c.fill();c.stroke();
  c.beginPath();c.ellipse(88,-30,5.5,7,0,0,7);c.fill();c.stroke();
  c.fillStyle='#1f2937';
  c.beginPath();c.arc(68,-29,2.8,0,7);c.fill();
  c.beginPath();c.arc(88,-29,2.8,0,7);c.fill();
  c.strokeStyle='#1f2937';c.lineWidth=2.6;c.lineCap='round';
  c.beginPath();c.arc(68,-40,6,Math.PI*1.12,Math.PI*1.88);c.stroke();
  c.beginPath();c.arc(88,-40,6,Math.PI*1.12,Math.PI*1.88);c.stroke();
  c.lineCap='butt';
  /* خدان ورديان من الحماس */
  c.fillStyle='rgba(244,114,182,.55)';
  c.beginPath();c.ellipse(60,-18,6,4,0,0,7);c.fill();
  c.beginPath();c.ellipse(96,-18,6,4,0,0,7);c.fill();
  /* فم متحمس مفتوح بأسنان */
  c.fillStyle='#7f1d1d';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.2;
  c.beginPath();c.arc(78,-20,10,.08*Math.PI,.92*Math.PI);c.closePath();c.fill();c.stroke();
  c.fillStyle='#ffffff';
  c.beginPath();c.roundRect(70,-21,16,5,2);c.fill();
  /* بالونة كلام أنت تقدر */
  c.fillStyle='rgba(255,255,255,.96)';c.strokeStyle='rgba(220,38,38,.9)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-98,-112,112,40,14);c.fill();c.stroke();
  c.beginPath();c.moveTo(-2,-72);c.lineTo(16,-54);c.lineTo(20,-72);c.closePath();
  c.fillStyle='rgba(255,255,255,.96)';c.fill();
  c.fillStyle='#7f1d1d';c.font='700 23px sans-serif';
  c.textAlign='center';c.textBaseline='middle';
  c.fillText('أنت تقدر!',-42,-91);
  /* نجوم وقلوب تشجيع */
  c.fillStyle='rgba(250,204,21,.95)';
  [[-80,-38],[-58,-56]].forEach(function(s203){
   c.save();c.translate(s203[0],s203[1]);
   c.beginPath();
   for(var i203=0;i203<10;i203++){var a203=-Math.PI/2+i203*Math.PI/5;
    var r203=i203%2?4.4:10;
    if(i203===0)c.moveTo(Math.cos(a203)*r203,Math.sin(a203)*r203);
    else c.lineTo(Math.cos(a203)*r203,Math.sin(a203)*r203)}
   c.closePath();c.fill();c.restore()});
  c.fillStyle='rgba(244,114,182,.95)';
  c.save();c.translate(118,-96);c.scale(.85,.85);
  c.beginPath();c.moveTo(0,8);
  c.bezierCurveTo(-14,-6,-4,-18,0,-8);
  c.bezierCurveTo(4,-18,14,-6,0,8);c.fill();c.restore();
  /* كفنا بإبهام مرفوع للتشجيع وأصابع مطوية */
  finger(-10,2,-15,-30,9.8); /* إبهامنا المرفوع */
  [[-2,-13],[5,-15],[12,-12]].forEach(function(f){finger(f[0]*.8,-4,f[0],f[1],8.2)});
 }else if(kind==='helpfriend'){ /* ساعد صاحبك: صاحب يمد يده ويمسك يد البطل وبالونة أنا جنبك */
  /* ظل على الأرض */
  c.fillStyle='rgba(0,0,0,.18)';
  c.beginPath();c.ellipse(0,74,88,10,0,0,7);c.fill();
  /* جسم الصاحب: قميص فيروزي على اليمين مائل قليلًا نحو البطل */
  c.fillStyle='#0d9488';c.strokeStyle='rgba(19,78,74,.9)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(52,-6,52,62,14);c.fill();c.stroke();
  /* ذراع الصاحب البعيدة مثنية على صدره دعمًا */
  c.strokeStyle='#0d9488';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(100,8);c.lineTo(88,34);c.stroke();
  c.strokeStyle='#e0ac69';c.lineWidth=11;
  c.beginPath();c.moveTo(88,34);c.lineTo(76,26);c.stroke();
  /* ذراع الصاحب الممتدة نحو البطل للمساعدة */
  c.strokeStyle='#0d9488';c.lineWidth=14;
  c.beginPath();c.moveTo(56,10);c.lineTo(26,24);c.stroke();
  c.strokeStyle='#e0ac69';c.lineWidth=11;
  c.beginPath();c.moveTo(26,24);c.lineTo(8,30);c.stroke();
  c.lineCap='butt';
  /* كف الصاحب المفتوحة تمسك يد البطل: راحة وأصابع واضحة */
  c.fillStyle='#e0ac69';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.2;
  c.beginPath();c.ellipse(2,32,13,10,-.35,0,7);c.fill();c.stroke();
  c.strokeStyle='#e0ac69';c.lineWidth=6.4;c.lineCap='round';
  [[-8,24,-16,16],[-4,22,-11,12],[1,21,-5,10],[6,22,2,12]].forEach(function(f204){
   c.beginPath();c.moveTo(f204[0],f204[1]);c.lineTo(f204[2],f204[3]);c.stroke()});
  c.beginPath();c.moveTo(12,38);c.lineTo(18,30);c.stroke(); /* إبهام الصاحب */
  c.lineCap='butt';
  /* أقواس حركة حول اليدين المتقابلتين */
  c.strokeStyle='rgba(13,148,136,.85)';c.lineWidth=3.4;c.lineCap='round';
  c.beginPath();c.arc(0,28,26,-2.5,-1.2);c.stroke();
  c.beginPath();c.arc(0,28,36,-2.35,-1.35);c.stroke();
  c.beginPath();c.arc(0,28,26,.45,1.55);c.stroke();
  c.lineCap='butt';
  /* رأس الصاحب: بشرة طبيعية وشعر داكن */
  c.fillStyle='#e0ac69';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.4;
  c.beginPath();c.arc(78,-32,26,0,7);c.fill();c.stroke();
  c.fillStyle='#3b2314';
  c.beginPath();c.arc(78,-40,26,Math.PI*1.02,Math.PI*1.98);c.fill();
  /* وجه ودود: عينان لطيفتان وحاجبان مرفوعان بلطف */
  c.fillStyle='#ffffff';c.strokeStyle='rgba(90,45,20,.85)';c.lineWidth=2;
  c.beginPath();c.ellipse(68,-30,5.5,6.5,0,0,7);c.fill();c.stroke();
  c.beginPath();c.ellipse(88,-30,5.5,6.5,0,0,7);c.fill();c.stroke();
  c.fillStyle='#1f2937';
  c.beginPath();c.arc(67,-29,2.8,0,7);c.fill();
  c.beginPath();c.arc(87,-29,2.8,0,7);c.fill();
  c.strokeStyle='#1f2937';c.lineWidth=2.6;c.lineCap='round';
  c.beginPath();c.arc(68,-39,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.beginPath();c.arc(88,-39,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.lineCap='butt';
  /* خدان ورديان */
  c.fillStyle='rgba(244,114,182,.5)';
  c.beginPath();c.ellipse(60,-18,6,4,0,0,7);c.fill();
  c.beginPath();c.ellipse(96,-18,6,4,0,0,7);c.fill();
  /* ابتسامة ودودة دافئة */
  c.strokeStyle='#7c2d12';c.lineWidth=3;c.lineCap='round';
  c.beginPath();c.arc(78,-22,9,.15*Math.PI,.85*Math.PI);c.stroke();
  c.lineCap='butt';
  /* بالونة كلام أنا جنبك */
  c.fillStyle='rgba(255,255,255,.96)';c.strokeStyle='rgba(13,148,136,.9)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-102,-112,116,40,14);c.fill();c.stroke();
  c.beginPath();c.moveTo(-2,-72);c.lineTo(16,-54);c.lineTo(20,-72);c.closePath();
  c.fillStyle='rgba(255,255,255,.96)';c.fill();
  c.fillStyle='#134e4a';c.font='700 23px sans-serif';
  c.textAlign='center';c.textBaseline='middle';
  c.fillText('أنا جنبك!',-44,-91);
  /* قلوب ونجوم خفيفة */
  c.fillStyle='rgba(244,114,182,.95)';
  [[-78,-42,.8],[118,-96,.85]].forEach(function(h204){
   c.save();c.translate(h204[0],h204[1]);c.scale(h204[2],h204[2]);
   c.beginPath();c.moveTo(0,8);
   c.bezierCurveTo(-14,-6,-4,-18,0,-8);
   c.bezierCurveTo(4,-18,14,-6,0,8);c.fill();c.restore()});
  c.fillStyle='rgba(250,204,21,.95)';
  c.save();c.translate(-54,-60);
  c.beginPath();
  for(var i204=0;i204<10;i204++){var a204=-Math.PI/2+i204*Math.PI/5;
   var r204=i204%2?4.4:10;
   if(i204===0)c.moveTo(Math.cos(a204)*r204,Math.sin(a204)*r204);
   else c.lineTo(Math.cos(a204)*r204,Math.sin(a204)*r204)}
  c.closePath();c.fill();c.restore();
  /* كفنا المفتوحة تمتد نحو يد الصاحب بأصابع واضحة */
  finger(-12,4,-24,-14,9.4); /* إبهامنا */
  [[-14,-24],[-6,-30],[3,-30],[11,-24]].forEach(function(f){finger(f[0]*.75,-4,f[0],f[1],8.4)});
 }else if(kind==='sharefriend'){ /* شارك صاحبك: صاحب يقدم هدية وبالونة دي ليك */
  /* ظل على الأرض */
  c.fillStyle='rgba(0,0,0,.18)';
  c.beginPath();c.ellipse(0,74,88,10,0,0,7);c.fill();
  /* جسم الصاحب: قميص عنبري على اليمين مائل قليلًا نحو البطل */
  c.fillStyle='#d97706';c.strokeStyle='rgba(120,53,15,.9)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(54,-6,52,62,14);c.fill();c.stroke();
  /* ذراعا الصاحب ممتدتان حاملتين الهدية نحو البطل */
  c.strokeStyle='#d97706';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(58,8);c.lineTo(30,26);c.stroke();
  c.beginPath();c.moveTo(98,10);c.lineTo(44,38);c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=11;
  c.beginPath();c.moveTo(30,26);c.lineTo(16,32);c.stroke();
  c.beginPath();c.moveTo(44,38);c.lineTo(30,42);c.stroke();
  c.lineCap='butt';
  /* صندوق هدية المشاركة بشريط وفيونكة بين اليدين */
  c.fillStyle='#ec4899';c.strokeStyle='rgba(131,24,67,.9)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(-16,6,46,38,5);c.fill();c.stroke();
  c.fillStyle='#f472b6';
  c.beginPath();c.roundRect(-20,-2,54,13,5);c.fill();c.stroke();
  c.fillStyle='#fde68a';
  c.fillRect(3,-2,9,46); /* الشريط العمودي */
  c.strokeStyle='#f59e0b';c.lineWidth=4.6;c.lineCap='round';
  c.beginPath();c.ellipse(-3,-10,10,6,-.5,0,7);c.stroke(); /* فيونكة يسار */
  c.beginPath();c.ellipse(17,-10,10,6,.5,0,7);c.stroke(); /* فيونكة يمين */
  c.lineCap='butt';
  /* كفا الصاحب تحت الصندوق بأصابع واضحة تسندانه */
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.2;
  c.beginPath();c.ellipse(0,47,13,8,-.15,0,7);c.fill();c.stroke();
  c.beginPath();c.ellipse(26,49,12,8,.15,0,7);c.fill();c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=6;c.lineCap='round';
  [[-10,44,-18,38],[-5,50,-13,47],[36,46,43,40],[33,52,40,50]].forEach(function(f205){
   c.beginPath();c.moveTo(f205[0],f205[1]);c.lineTo(f205[2],f205[3]);c.stroke()});
  c.lineCap='butt';
  /* أقواس حركة حول الهدية المقدمة */
  c.strokeStyle='rgba(217,119,6,.85)';c.lineWidth=3.4;c.lineCap='round';
  c.beginPath();c.arc(7,22,42,-2.6,-1.5);c.stroke();
  c.beginPath();c.arc(7,22,52,-2.45,-1.65);c.stroke();
  c.beginPath();c.arc(7,22,42,.55,1.5);c.stroke();
  c.lineCap='butt';
  /* رأس الصاحب: بشرة طبيعية مصرية وشعر داكن */
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.4;
  c.beginPath();c.arc(80,-32,26,0,7);c.fill();c.stroke();
  c.fillStyle='#2b1a0e';
  c.beginPath();c.arc(80,-40,26,Math.PI*1.02,Math.PI*1.98);c.fill();
  /* وجه سعيد ودود: عينان وحاجبان مرفوعان */
  c.fillStyle='#ffffff';c.strokeStyle='rgba(90,45,20,.85)';c.lineWidth=2;
  c.beginPath();c.ellipse(70,-30,5.5,6.5,0,0,7);c.fill();c.stroke();
  c.beginPath();c.ellipse(90,-30,5.5,6.5,0,0,7);c.fill();c.stroke();
  c.fillStyle='#1f2937';
  c.beginPath();c.arc(69,-29,2.8,0,7);c.fill();
  c.beginPath();c.arc(89,-29,2.8,0,7);c.fill();
  c.strokeStyle='#1f2937';c.lineWidth=2.6;c.lineCap='round';
  c.beginPath();c.arc(70,-39,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.beginPath();c.arc(90,-39,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.lineCap='butt';
  /* خدان ورديان */
  c.fillStyle='rgba(244,114,182,.5)';
  c.beginPath();c.ellipse(62,-18,6,4,0,0,7);c.fill();
  c.beginPath();c.ellipse(98,-18,6,4,0,0,7);c.fill();
  /* ابتسامة سعيدة واسعة */
  c.strokeStyle='#7c2d12';c.lineWidth=3;c.lineCap='round';
  c.beginPath();c.arc(80,-23,10,.12*Math.PI,.88*Math.PI);c.stroke();
  c.lineCap='butt';
  /* بالونة كلام دي ليك */
  c.fillStyle='rgba(255,255,255,.96)';c.strokeStyle='rgba(217,119,6,.9)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-104,-112,104,40,14);c.fill();c.stroke();
  c.beginPath();c.moveTo(-6,-72);c.lineTo(14,-54);c.lineTo(18,-72);c.closePath();
  c.fillStyle='rgba(255,255,255,.96)';c.fill();
  c.fillStyle='#92400e';c.font='700 24px sans-serif';
  c.textAlign='center';c.textBaseline='middle';
  c.fillText('دي ليك!',-52,-91);
  /* قلوب ونجوم خفيفة */
  c.fillStyle='rgba(244,114,182,.95)';
  [[-82,-44,.8],[122,-98,.85]].forEach(function(h205){
   c.save();c.translate(h205[0],h205[1]);c.scale(h205[2],h205[2]);
   c.beginPath();c.moveTo(0,8);
   c.bezierCurveTo(-14,-6,-4,-18,0,-8);
   c.bezierCurveTo(4,-18,14,-6,0,8);c.fill();c.restore()});
  c.fillStyle='rgba(250,204,21,.95)';
  c.save();c.translate(-58,-62);
  c.beginPath();
  for(var i205=0;i205<10;i205++){var a205=-Math.PI/2+i205*Math.PI/5;
   var r205=i205%2?4.4:10;
   if(i205===0)c.moveTo(Math.cos(a205)*r205,Math.sin(a205)*r205);
   else c.lineTo(Math.cos(a205)*r205,Math.sin(a205)*r205)}
  c.closePath();c.fill();c.restore();
  /* كفنا المفتوحة تمتد لاستلام الهدية بأصابع واضحة */
  finger(-12,4,-25,-13,9.6); /* إبهامنا */
  [[-15,-25],[-7,-32],[2,-32],[11,-25]].forEach(function(f){finger(f[0]*.75,-4,f[0],f[1],8.6)});
 }else if(kind==='listenfriend'){ /* اسمع صاحبك: صاحب يتكلم وموجات صوت وكف قرب الأذن */
  /* ظل على الأرض */
  c.fillStyle='rgba(0,0,0,.18)';
  c.beginPath();c.ellipse(0,74,88,10,0,0,7);c.fill();
  /* جسم الصاحب: قميص سماوي على اليمين مائل قليلًا نحو البطل */
  c.fillStyle='#0284c7';c.strokeStyle='rgba(12,74,110,.9)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(54,-6,52,62,14);c.fill();c.stroke();
  /* ذراع الصاحب القريبة ترافق الكلام مرفوعة قرب صدره */
  c.strokeStyle='#0284c7';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(58,10);c.lineTo(38,30);c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=11;
  c.beginPath();c.moveTo(38,30);c.lineTo(30,14);c.stroke();
  c.lineCap='butt';
  /* كف الصاحب المفتوحة ترافق كلامه بأصابع واضحة */
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.2;
  c.beginPath();c.ellipse(29,8,10,11,-.2,0,7);c.fill();c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=5.6;c.lineCap='round';
  [[23,-2,18,-12],[29,-3,27,-14],[35,-2,38,-12]].forEach(function(f206){
   c.beginPath();c.moveTo(f206[0],f206[1]);c.lineTo(f206[2],f206[3]);c.stroke()});
  c.lineCap='butt';
  /* ذراع الصاحب البعيدة مسترخية بجانبه */
  c.strokeStyle='#0284c7';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(102,12);c.lineTo(110,40);c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=11;
  c.beginPath();c.moveTo(110,40);c.lineTo(112,54);c.stroke();
  c.lineCap='butt';
  /* رأس الصاحب: بشرة طبيعية مصرية وشعر داكن */
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.4;
  c.beginPath();c.arc(80,-32,26,0,7);c.fill();c.stroke();
  c.fillStyle='#2b1a0e';
  c.beginPath();c.arc(80,-40,26,Math.PI*1.02,Math.PI*1.98);c.fill();
  /* وجه ودود منتبه: عينان تنظران للبطل وحاجبان مرفوعان قليلًا */
  c.fillStyle='#ffffff';c.strokeStyle='rgba(90,45,20,.85)';c.lineWidth=2;
  c.beginPath();c.ellipse(70,-34,5.5,6.5,0,0,7);c.fill();c.stroke();
  c.beginPath();c.ellipse(90,-34,5.5,6.5,0,0,7);c.fill();c.stroke();
  c.fillStyle='#1f2937';
  c.beginPath();c.arc(67,-33,2.8,0,7);c.fill();
  c.beginPath();c.arc(87,-33,2.8,0,7);c.fill();
  c.strokeStyle='#1f2937';c.lineWidth=2.6;c.lineCap='round';
  c.beginPath();c.arc(70,-43,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.beginPath();c.arc(90,-43,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.lineCap='butt';
  /* خدان ورديان خفيفان */
  c.fillStyle='rgba(244,114,182,.45)';
  c.beginPath();c.ellipse(60,-22,6,4,0,0,7);c.fill();
  c.beginPath();c.ellipse(100,-22,6,4,0,0,7);c.fill();
  /* فم مفتوح يتكلم نحو البطل: أسنان علوية ولسان */
  c.fillStyle='#7c2d12';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2;
  c.beginPath();c.ellipse(70,-16,7,9,-.15,0,7);c.fill();c.stroke();
  c.fillStyle='#ffffff';
  c.beginPath();c.ellipse(70,-21,5.4,3,0,0,Math.PI);c.fill();
  c.fillStyle='#f472b6';
  c.beginPath();c.ellipse(70,-10,4.6,3,0,Math.PI,0);c.fill();
  /* موجات صوت من فم الصاحب متجهة للبطل يسارًا */
  c.strokeStyle='rgba(2,132,199,.9)';c.lineWidth=3.6;c.lineCap='round';
  [20,33,46].forEach(function(r206){
   c.beginPath();c.arc(62,-16,r206,Math.PI*.70,Math.PI*1.30);c.stroke()});
  c.lineCap='butt';
  /* بالونة كلام فيها نقاط كلام وموجة صوت صغيرة */
  c.fillStyle='rgba(255,255,255,.96)';c.strokeStyle='rgba(2,132,199,.9)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-112,-114,112,42,14);c.fill();c.stroke();
  c.beginPath();c.moveTo(-8,-72);c.lineTo(16,-52);c.lineTo(20,-72);c.closePath();
  c.fillStyle='rgba(255,255,255,.96)';c.fill();
  c.fillStyle='#0284c7';
  [-84,-56,-28].forEach(function(dx206){
   c.beginPath();c.arc(dx206,-93,7,0,7);c.fill()});
  /* قلوب خفيفة */
  c.fillStyle='rgba(244,114,182,.95)';
  [[-88,-40,.8],[124,-96,.85]].forEach(function(h206){
   c.save();c.translate(h206[0],h206[1]);c.scale(h206[2],h206[2]);
   c.beginPath();c.moveTo(0,8);
   c.bezierCurveTo(-14,-6,-4,-18,0,-8);
   c.bezierCurveTo(4,-18,14,-6,0,8);c.fill();c.restore()});
  /* أذن البطل يسار الكف تلتقط كلام صاحبه */
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.2;
  c.beginPath();c.ellipse(-27,-14,8,12,.15,0,7);c.fill();c.stroke();
  c.strokeStyle='rgba(90,45,20,.7)';c.lineWidth=2;c.lineCap='round';
  c.beginPath();c.arc(-27,-14,4.4,Math.PI*.6,Math.PI*1.7);c.stroke();
  c.lineCap='butt';
  /* كفنا المفتوحة قرب الأذن بإصغاء وأصابع واضحة مقعّرة قليلًا */
  finger(-12,6,-26,-6,9.6); /* إبهامنا */
  [[-16,-24],[-8,-32],[1,-33],[10,-27]].forEach(function(f){finger(f[0]*.75,-4,f[0],f[1],8.6)});
 }else if(kind==='apologizefriend'){ /* اعتذر لصاحبك: صاحب يلين وبالونة أنا آسف وكف على الصدر */
  /* ظل على الأرض */
  c.fillStyle='rgba(0,0,0,.18)';
  c.beginPath();c.ellipse(0,74,88,10,0,0,7);c.fill();
  /* جسم الصاحب: قميص وردي على اليمين مائل قليلًا نحو البطل */
  c.fillStyle='#db2777';c.strokeStyle='rgba(131,24,67,.9)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(54,-6,52,62,14);c.fill();c.stroke();
  /* ذراع الصاحب القريبة يدها على قلبه تقبل الاعتذار */
  c.strokeStyle='#db2777';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(58,10);c.lineTo(66,32);c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=11;
  c.beginPath();c.moveTo(66,32);c.lineTo(76,22);c.stroke();
  c.lineCap='butt';
  /* كف الصاحب على قلبه بأصابع واضحة */
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.2;
  c.beginPath();c.ellipse(79,19,10,11,.3,0,7);c.fill();c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=5.6;c.lineCap='round';
  [[73,10,68,0],[79,9,77,-2],[85,10,88,0]].forEach(function(f207){
   c.beginPath();c.moveTo(f207[0],f207[1]);c.lineTo(f207[2],f207[3]);c.stroke()});
  c.lineCap='butt';
  /* ذراع الصاحب البعيدة مسترخية بجانبه */
  c.strokeStyle='#db2777';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(102,12);c.lineTo(110,40);c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=11;
  c.beginPath();c.moveTo(110,40);c.lineTo(112,54);c.stroke();
  c.lineCap='butt';
  /* رأس الصاحب: بشرة طبيعية مصرية وشعر داكن */
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.4;
  c.beginPath();c.arc(80,-32,26,0,7);c.fill();c.stroke();
  c.fillStyle='#2b1a0e';
  c.beginPath();c.arc(80,-40,26,Math.PI*1.02,Math.PI*1.98);c.fill();
  /* وجه يلين: عينان تنظران للبطل وحاجبان مرتفعان بلطف */
  c.fillStyle='#ffffff';c.strokeStyle='rgba(90,45,20,.85)';c.lineWidth=2;
  c.beginPath();c.ellipse(70,-34,5.5,6.5,0,0,7);c.fill();c.stroke();
  c.beginPath();c.ellipse(90,-34,5.5,6.5,0,0,7);c.fill();c.stroke();
  c.fillStyle='#1f2937';
  c.beginPath();c.arc(67,-33,2.8,0,7);c.fill();
  c.beginPath();c.arc(87,-33,2.8,0,7);c.fill();
  c.strokeStyle='#1f2937';c.lineWidth=2.6;c.lineCap='round';
  c.beginPath();c.arc(70,-44,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.beginPath();c.arc(90,-44,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.lineCap='butt';
  /* خدان ورديان */
  c.fillStyle='rgba(244,114,182,.5)';
  c.beginPath();c.ellipse(60,-22,6,4,0,0,7);c.fill();
  c.beginPath();c.ellipse(100,-22,6,4,0,0,7);c.fill();
  /* ابتسامة صغيرة متسامحة */
  c.strokeStyle='#7c2d12';c.lineWidth=3;c.lineCap='round';
  c.beginPath();c.arc(78,-24,8,.2*Math.PI,.8*Math.PI);c.stroke();
  c.lineCap='butt';
  /* أقواس لطف بين البطل والصاحب */
  c.strokeStyle='rgba(219,39,119,.85)';c.lineWidth=3.4;c.lineCap='round';
  c.beginPath();c.arc(18,-6,30,-2.6,-1.7);c.stroke();
  c.beginPath();c.arc(18,-6,42,-2.5,-1.8);c.stroke();
  c.lineCap='butt';
  /* بالونة كلام أنا آسف من البطل */
  c.fillStyle='rgba(255,255,255,.96)';c.strokeStyle='rgba(219,39,119,.9)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-110,-114,112,42,14);c.fill();c.stroke();
  c.beginPath();c.moveTo(-16,-72);c.lineTo(-30,-50);c.lineTo(-4,-72);c.closePath();
  c.fillStyle='rgba(255,255,255,.96)';c.fill();
  c.fillStyle='#831843';c.font='700 24px sans-serif';
  c.textAlign='center';c.textBaseline='middle';
  c.fillText('أنا آسف',-54,-92);
  /* قلوب صلح ونجوم خفيفة */
  c.fillStyle='rgba(244,114,182,.95)';
  [[-84,-38,.8],[124,-96,.85],[24,-72,.7]].forEach(function(h207){
   c.save();c.translate(h207[0],h207[1]);c.scale(h207[2],h207[2]);
   c.beginPath();c.moveTo(0,8);
   c.bezierCurveTo(-14,-6,-4,-18,0,-8);
   c.bezierCurveTo(4,-18,14,-6,0,8);c.fill();c.restore()});
  c.fillStyle='rgba(250,204,21,.95)';
  c.save();c.translate(-48,-58);
  c.beginPath();
  for(var i207=0;i207<10;i207++){var a207=-Math.PI/2+i207*Math.PI/5;
   var r207=i207%2?4.4:10;
   if(i207===0)c.moveTo(Math.cos(a207)*r207,Math.sin(a207)*r207);
   else c.lineTo(Math.cos(a207)*r207,Math.sin(a207)*r207)}
  c.closePath();c.fill();c.restore();
  /* كفنا المفتوحة على الصدر باعتذار صادق وأصابع واضحة */
  finger(-12,6,-25,-4,9.6); /* إبهامنا */
  [[-15,-22],[-7,-30],[2,-30],[11,-24]].forEach(function(f){finger(f[0]*.75,-4,f[0],f[1],8.6)});
 }else if(kind==='farewellfriend'){ /* ودّع صاحبك: صاحب يلوّح عائدًا وبالونة مع السلامة وكف مرفوعة تلوّح */
  /* ظل على الأرض */
  c.fillStyle='rgba(0,0,0,.18)';
  c.beginPath();c.ellipse(0,74,88,10,0,0,7);c.fill();
  /* جسم الصاحب: قميص أخضر مزرقّ على اليمين */
  c.fillStyle='#0f766e';c.strokeStyle='rgba(19,78,74,.9)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(54,-6,52,62,14);c.fill();c.stroke();
  /* ذراع الصاحب القريبة مرفوعة تلوّح عائدة */
  c.strokeStyle='#0f766e';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(58,10);c.lineTo(48,-16);c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=11;
  c.beginPath();c.moveTo(48,-16);c.lineTo(42,-34);c.stroke();
  c.lineCap='butt';
  /* كف الصاحب المرفوعة الملوّحة بأصابع واضحة */
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.2;
  c.beginPath();c.ellipse(41,-42,10,11,-.2,0,7);c.fill();c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=5.6;c.lineCap='round';
  [[34,-51,29,-62],[41,-53,40,-65],[48,-51,52,-61]].forEach(function(f208){
   c.beginPath();c.moveTo(f208[0],f208[1]);c.lineTo(f208[2],f208[3]);c.stroke()});
  c.lineCap='butt';
  /* ذراع الصاحب البعيدة مسترخية بجانبه */
  c.strokeStyle='#0f766e';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(102,12);c.lineTo(110,40);c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=11;
  c.beginPath();c.moveTo(110,40);c.lineTo(112,54);c.stroke();
  c.lineCap='butt';
  /* رأس الصاحب: بشرة طبيعية مصرية وشعر داكن */
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.4;
  c.beginPath();c.arc(80,-32,26,0,7);c.fill();c.stroke();
  c.fillStyle='#2b1a0e';
  c.beginPath();c.arc(80,-40,26,Math.PI*1.02,Math.PI*1.98);c.fill();
  /* وجه ودود مبتسم: عينان تنظران للبطل */
  c.fillStyle='#ffffff';c.strokeStyle='rgba(90,45,20,.85)';c.lineWidth=2;
  c.beginPath();c.ellipse(70,-34,5.5,6.5,0,0,7);c.fill();c.stroke();
  c.beginPath();c.ellipse(90,-34,5.5,6.5,0,0,7);c.fill();c.stroke();
  c.fillStyle='#1f2937';
  c.beginPath();c.arc(67,-33,2.8,0,7);c.fill();
  c.beginPath();c.arc(87,-33,2.8,0,7);c.fill();
  c.strokeStyle='#1f2937';c.lineWidth=2.6;c.lineCap='round';
  c.beginPath();c.arc(70,-44,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.beginPath();c.arc(90,-44,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.lineCap='butt';
  /* خدان ورديان */
  c.fillStyle='rgba(244,114,182,.5)';
  c.beginPath();c.ellipse(60,-22,6,4,0,0,7);c.fill();
  c.beginPath();c.ellipse(100,-22,6,4,0,0,7);c.fill();
  /* ابتسامة ودودة واسعة */
  c.strokeStyle='#7c2d12';c.lineWidth=3;c.lineCap='round';
  c.beginPath();c.arc(78,-26,10,.15*Math.PI,.85*Math.PI);c.stroke();
  c.lineCap='butt';
  /* أقواس حركة تلويح حول كف الصاحب المرفوعة */
  c.strokeStyle='rgba(15,118,110,.85)';c.lineWidth=3.4;c.lineCap='round';
  c.beginPath();c.arc(41,-44,24,-2.9,-2.1);c.stroke();
  c.beginPath();c.arc(41,-44,34,-2.8,-2.2);c.stroke();
  c.lineCap='butt';
  /* بالونة كلام مع السلامة من البطل */
  c.fillStyle='rgba(255,255,255,.96)';c.strokeStyle='rgba(15,118,110,.9)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-124,-114,128,42,14);c.fill();c.stroke();
  c.beginPath();c.moveTo(-16,-72);c.lineTo(-30,-50);c.lineTo(-4,-72);c.closePath();
  c.fillStyle='rgba(255,255,255,.96)';c.fill();
  c.fillStyle='#134e4a';c.font='700 24px sans-serif';
  c.textAlign='center';c.textBaseline='middle';
  c.fillText('مع السلامة',-60,-92);
  /* قلوب صداقة ونجوم خفيفة */
  c.fillStyle='rgba(244,114,182,.95)';
  [[-84,-38,.8],[124,-96,.85],[24,-72,.7]].forEach(function(h208){
   c.save();c.translate(h208[0],h208[1]);c.scale(h208[2],h208[2]);
   c.beginPath();c.moveTo(0,8);
   c.bezierCurveTo(-14,-6,-4,-18,0,-8);
   c.bezierCurveTo(4,-18,14,-6,0,8);c.fill();c.restore()});
  c.fillStyle='rgba(250,204,21,.95)';
  c.save();c.translate(-48,-58);
  c.beginPath();
  for(var i208=0;i208<10;i208++){var a208=-Math.PI/2+i208*Math.PI/5;
   var r208=i208%2?4.4:10;
   if(i208===0)c.moveTo(Math.cos(a208)*r208,Math.sin(a208)*r208);
   else c.lineTo(Math.cos(a208)*r208,Math.sin(a208)*r208)}
  c.closePath();c.fill();c.restore();
  /* كفنا المفتوحة المرفوعة تلوّح بأصابع واضحة متباعدة */
  finger(-12,6,-26,-6,9.6); /* إبهامنا */
  [[-16,-26],[-8,-34],[1,-35],[10,-29]].forEach(function(f){finger(f[0]*.75,-4,f[0],f[1],8.6)});
 }else if(kind==='reconcilefriend'){ /* صالح صاحبك: صاحب يمد يده للمصافحة وبالونة خلاص صافي يا لبن وكف ممتدة تصافح */
  /* ظل على الأرض */
  c.fillStyle='rgba(0,0,0,.18)';
  c.beginPath();c.ellipse(0,74,88,10,0,0,7);c.fill();
  /* جسم الصاحب: قميص سماوي غامق على اليمين */
  c.fillStyle='#0891b2';c.strokeStyle='rgba(21,94,117,.9)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(54,-6,52,62,14);c.fill();c.stroke();
  /* ذراع الصاحب القريبة ممتدة نحو البطل للمصافحة */
  c.strokeStyle='#0891b2';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(58,10);c.lineTo(42,26);c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=11;
  c.beginPath();c.moveTo(42,26);c.lineTo(26,36);c.stroke();
  c.lineCap='butt';
  /* كف الصاحب الممتدة للمصافحة بأصابع واضحة نحو البطل */
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.2;
  c.beginPath();c.ellipse(20,38,11,10,.3,0,7);c.fill();c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=5.6;c.lineCap='round';
  [[12,32,2,26],[11,39,0,38],[13,46,4,50]].forEach(function(f209){
   c.beginPath();c.moveTo(f209[0],f209[1]);c.lineTo(f209[2],f209[3]);c.stroke()});
  c.lineCap='butt';
  /* ذراع الصاحب البعيدة مسترخية بجانبه */
  c.strokeStyle='#0891b2';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(102,12);c.lineTo(110,40);c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=11;
  c.beginPath();c.moveTo(110,40);c.lineTo(112,54);c.stroke();
  c.lineCap='butt';
  /* رأس الصاحب: بشرة طبيعية مصرية وشعر داكن */
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.4;
  c.beginPath();c.arc(80,-32,26,0,7);c.fill();c.stroke();
  c.fillStyle='#2b1a0e';
  c.beginPath();c.arc(80,-40,26,Math.PI*1.02,Math.PI*1.98);c.fill();
  /* وجه ودود مبتسم: عينان تنظران للبطل */
  c.fillStyle='#ffffff';c.strokeStyle='rgba(90,45,20,.85)';c.lineWidth=2;
  c.beginPath();c.ellipse(70,-34,5.5,6.5,0,0,7);c.fill();c.stroke();
  c.beginPath();c.ellipse(90,-34,5.5,6.5,0,0,7);c.fill();c.stroke();
  c.fillStyle='#1f2937';
  c.beginPath();c.arc(67,-33,2.8,0,7);c.fill();
  c.beginPath();c.arc(87,-33,2.8,0,7);c.fill();
  c.strokeStyle='#1f2937';c.lineWidth=2.6;c.lineCap='round';
  c.beginPath();c.arc(70,-44,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.beginPath();c.arc(90,-44,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.lineCap='butt';
  /* خدان ورديان */
  c.fillStyle='rgba(244,114,182,.5)';
  c.beginPath();c.ellipse(60,-22,6,4,0,0,7);c.fill();
  c.beginPath();c.ellipse(100,-22,6,4,0,0,7);c.fill();
  /* ابتسامة ودودة واسعة */
  c.strokeStyle='#7c2d12';c.lineWidth=3;c.lineCap='round';
  c.beginPath();c.arc(78,-26,10,.15*Math.PI,.85*Math.PI);c.stroke();
  c.lineCap='butt';
  /* أقواس حركة حول المصافحة */
  c.strokeStyle='rgba(8,145,178,.85)';c.lineWidth=3.4;c.lineCap='round';
  c.beginPath();c.arc(14,38,26,-2.6,-1.7);c.stroke();
  c.beginPath();c.arc(14,38,36,-2.5,-1.8);c.stroke();
  c.lineCap='butt';
  /* بالونة كلام خلاص صافي يا لبن من البطل */
  c.fillStyle='rgba(255,255,255,.96)';c.strokeStyle='rgba(8,145,178,.9)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-148,-114,176,42,14);c.fill();c.stroke();
  c.beginPath();c.moveTo(-16,-72);c.lineTo(-30,-50);c.lineTo(-4,-72);c.closePath();
  c.fillStyle='rgba(255,255,255,.96)';c.fill();
  c.fillStyle='#155e75';c.font='700 22px sans-serif';
  c.textAlign='center';c.textBaseline='middle';
  c.fillText('خلاص صافي يا لبن',-60,-92);
  /* قلوب صداقة ونجوم خفيفة */
  c.fillStyle='rgba(244,114,182,.95)';
  [[-84,-38,.8],[124,-96,.85],[24,-72,.7]].forEach(function(h209){
   c.save();c.translate(h209[0],h209[1]);c.scale(h209[2],h209[2]);
   c.beginPath();c.moveTo(0,8);
   c.bezierCurveTo(-14,-6,-4,-18,0,-8);
   c.bezierCurveTo(4,-18,14,-6,0,8);c.fill();c.restore()});
  c.fillStyle='rgba(250,204,21,.95)';
  c.save();c.translate(-48,-58);
  c.beginPath();
  for(var i209=0;i209<10;i209++){var a209=-Math.PI/2+i209*Math.PI/5;
   var r209=i209%2?4.4:10;
   if(i209===0)c.moveTo(Math.cos(a209)*r209,Math.sin(a209)*r209);
   else c.lineTo(Math.cos(a209)*r209,Math.sin(a209)*r209)}
  c.closePath();c.fill();c.restore();
  /* كفنا المفتوحة الممتدة للمصافحة بأصابع واضحة */
  finger(-12,6,-25,-4,9.6); /* إبهامنا */
  [[-15,-22],[-7,-30],[2,-30],[11,-24]].forEach(function(f){finger(f[0]*.75,-4,f[0],f[1],8.6)});
 }else if(kind==='visitfriend'){ /* زار صاحبك: صاحب عند باب بيت مفتوح بنور دافئ يرحب بذراع مفتوحة وبالونة أهلًا وسهلًا وكف مرفوعة للتحية */
  /* ظل على الأرض */
  c.fillStyle='rgba(0,0,0,.18)';
  c.beginPath();c.ellipse(20,74,104,10,0,0,7);c.fill();
  /* باب البيت المفتوح يخرج منه نور دافئ خلف الصاحب */
  c.fillStyle='#fef3c7';c.strokeStyle='rgba(146,64,14,.9)';c.lineWidth=3;
  c.beginPath();c.roundRect(92,-84,66,142,8);c.fill();c.stroke();
  c.fillStyle='rgba(251,191,36,.55)';
  c.beginPath();c.roundRect(98,-78,54,130,6);c.fill();
  /* ضلفة الباب المفتوحة مائلة للخارج بمقبض ذهبي */
  c.fillStyle='#92400e';c.strokeStyle='rgba(69,26,3,.9)';c.lineWidth=2.4;
  c.beginPath();c.moveTo(158,-84);c.lineTo(186,-70);c.lineTo(186,58);c.lineTo(158,58);
  c.closePath();c.fill();c.stroke();
  c.fillStyle='#facc15';
  c.beginPath();c.arc(166,-8,4.4,0,7);c.fill();
  /* عتبة البيت وخطوات ترحيب */
  c.fillStyle='rgba(146,64,14,.75)';
  c.beginPath();c.roundRect(84,56,84,8,4);c.fill();
  /* جسم الصاحب: قميص زيتوني غامق عند الباب */
  c.fillStyle='#3f6212';c.strokeStyle='rgba(54,83,20,.95)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(54,-6,52,62,14);c.fill();c.stroke();
  /* ذراع الصاحب القريبة مفتوحة مرحّبة مرفوعة نحو البطل */
  c.strokeStyle='#3f6212';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(58,8);c.lineTo(32,-14);c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=11;
  c.beginPath();c.moveTo(32,-14);c.lineTo(20,-34);c.stroke();
  c.lineCap='butt';
  /* كف الصاحب المفتوحة للترحيب بأصابع واضحة مرفوعة */
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.2;
  c.beginPath();c.ellipse(16,-42,11,12,-.2,0,7);c.fill();c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=5.4;c.lineCap='round';
  [[8,-50,2,-62],[14,-53,12,-66],[21,-52,24,-64],[27,-47,34,-56]].forEach(function(f210){
   c.beginPath();c.moveTo(f210[0],f210[1]);c.lineTo(f210[2],f210[3]);c.stroke()});
  c.lineCap='butt';
  /* ذراع الصاحب البعيدة ممتدة نحو الباب تدعو للدخول */
  c.strokeStyle='#3f6212';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(102,10);c.lineTo(124,22);c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=11;
  c.beginPath();c.moveTo(124,22);c.lineTo(138,30);c.stroke();
  c.lineCap='butt';
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.2;
  c.beginPath();c.ellipse(142,32,9,8,.4,0,7);c.fill();c.stroke();
  /* رأس الصاحب: بشرة طبيعية مصرية وشعر داكن */
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.4;
  c.beginPath();c.arc(80,-32,26,0,7);c.fill();c.stroke();
  c.fillStyle='#2b1a0e';
  c.beginPath();c.arc(80,-40,26,Math.PI*1.02,Math.PI*1.98);c.fill();
  /* وجه ودود مبتسم: عينان تنظران للبطل */
  c.fillStyle='#ffffff';c.strokeStyle='rgba(90,45,20,.85)';c.lineWidth=2;
  c.beginPath();c.ellipse(70,-34,5.5,6.5,0,0,7);c.fill();c.stroke();
  c.beginPath();c.ellipse(90,-34,5.5,6.5,0,0,7);c.fill();c.stroke();
  c.fillStyle='#1f2937';
  c.beginPath();c.arc(67,-33,2.8,0,7);c.fill();
  c.beginPath();c.arc(87,-33,2.8,0,7);c.fill();
  c.strokeStyle='#1f2937';c.lineWidth=2.6;c.lineCap='round';
  c.beginPath();c.arc(70,-44,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.beginPath();c.arc(90,-44,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.lineCap='butt';
  /* خدان ورديان */
  c.fillStyle='rgba(244,114,182,.5)';
  c.beginPath();c.ellipse(60,-22,6,4,0,0,7);c.fill();
  c.beginPath();c.ellipse(100,-22,6,4,0,0,7);c.fill();
  /* ابتسامة ودودة واسعة */
  c.strokeStyle='#7c2d12';c.lineWidth=3;c.lineCap='round';
  c.beginPath();c.arc(78,-26,10,.15*Math.PI,.85*Math.PI);c.stroke();
  c.lineCap='butt';
  /* أقواس حركة ترحيب حول كف الصاحب المرفوعة */
  c.strokeStyle='rgba(63,98,18,.85)';c.lineWidth=3.4;c.lineCap='round';
  c.beginPath();c.arc(16,-44,30,-2.7,-1.9);c.stroke();
  c.beginPath();c.arc(16,-44,40,-2.6,-2.0);c.stroke();
  c.lineCap='butt';
  /* بالونة كلام أهلًا وسهلًا من الصاحب */
  c.fillStyle='rgba(255,255,255,.96)';c.strokeStyle='rgba(63,98,18,.9)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-124,-142,196,42,14);c.fill();c.stroke();
  c.beginPath();c.moveTo(44,-100);c.lineTo(66,-64);c.lineTo(58,-100);c.closePath();
  c.fillStyle='rgba(255,255,255,.96)';c.fill();
  c.fillStyle='#365314';c.font='700 23px sans-serif';
  c.textAlign='center';c.textBaseline='middle';
  c.fillText('أهلًا وسهلًا!',-26,-120);
  /* قلوب صداقة ونجوم خفيفة */
  c.fillStyle='rgba(244,114,182,.95)';
  [[-84,-38,.8],[-24,-76,.7],[176,-96,.8]].forEach(function(h210){
   c.save();c.translate(h210[0],h210[1]);c.scale(h210[2],h210[2]);
   c.beginPath();c.moveTo(0,8);
   c.bezierCurveTo(-14,-6,-4,-18,0,-8);
   c.bezierCurveTo(4,-18,14,-6,0,8);c.fill();c.restore()});
  c.fillStyle='rgba(250,204,21,.95)';
  c.save();c.translate(-52,-62);
  c.beginPath();
  for(var i210=0;i210<10;i210++){var a210=-Math.PI/2+i210*Math.PI/5;
   var r210=i210%2?4.4:10;
   if(i210===0)c.moveTo(Math.cos(a210)*r210,Math.sin(a210)*r210);
   else c.lineTo(Math.cos(a210)*r210,Math.sin(a210)*r210)}
  c.closePath();c.fill();c.restore();
  /* كفنا المفتوحة المرفوعة للتحية بأصابع واضحة متباعدة */
  finger(-12,6,-26,-6,9.6); /* إبهامنا */
  [[-16,-28],[-8,-36],[1,-37],[10,-31]].forEach(function(f){finger(f[0]*.75,-4,f[0],f[1],8.6)});
 }else if(kind==='thankfriend'){ /* اشكر صاحبك: صاحب بقميص فوشيا غامق يقدّم وردة وبطاقة شكر ويده على قلبه وبالونة شكرًا يا صاحبي وكف على الصدر بامتنان */
  /* ظل على الأرض */
  c.fillStyle='rgba(0,0,0,.18)';
  c.beginPath();c.ellipse(28,74,96,10,0,0,7);c.fill();
  /* جسم الصاحب: قميص فوشيا غامق على اليمين مائل قليلًا نحو البطل */
  c.fillStyle='#a21caf';c.strokeStyle='rgba(112,26,117,.95)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(54,-6,52,62,14);c.fill();c.stroke();
  /* ذراع الصاحب القريبة ممتدة نحو البطل تقدّم الوردة والبطاقة */
  c.strokeStyle='#a21caf';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(58,10);c.lineTo(30,22);c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=11;
  c.beginPath();c.moveTo(30,22);c.lineTo(14,28);c.stroke();
  c.lineCap='butt';
  /* بطاقة شكر بيضاء بحافة فوشيا وقلب صغير في يد الصاحب */
  c.save();c.translate(-16,18);c.rotate(-.18);
  c.fillStyle='rgba(255,255,255,.97)';c.strokeStyle='rgba(162,28,175,.9)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-34,-24,68,48,8);c.fill();c.stroke();
  c.strokeStyle='rgba(162,28,175,.55)';c.lineWidth=2;
  c.beginPath();c.moveTo(-24,-8);c.lineTo(24,-8);c.stroke();
  c.beginPath();c.moveTo(-24,2);c.lineTo(14,2);c.stroke();
  c.fillStyle='rgba(225,29,72,.95)';
  c.beginPath();c.moveTo(0,20);
  c.bezierCurveTo(-12,8,-3,-2,0,7);
  c.bezierCurveTo(3,-2,12,8,0,20);c.fill();
  c.restore();
  /* وردة حمراء بساق خضراء وورقة فوق البطاقة */
  c.strokeStyle='#15803d';c.lineWidth=4.4;c.lineCap='round';
  c.beginPath();c.moveTo(2,30);c.lineTo(-8,-14);c.stroke();
  c.lineCap='butt';
  c.fillStyle='#16a34a';
  c.beginPath();c.ellipse(-14,6,11,5,-.7,0,7);c.fill();
  c.fillStyle='#e11d48';c.strokeStyle='rgba(136,19,55,.9)';c.lineWidth=2.2;
  [[-20,-22,10],[-4,-26,11],[-12,-14,10]].forEach(function(p211){
   c.beginPath();c.arc(p211[0],p211[1],p211[2],0,7);c.fill();c.stroke()});
  c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=2;
  c.beginPath();c.arc(-12,-21,5,.4,4.4);c.stroke();
  /* كف الصاحب الممسكة بالبطاقة والوردة */
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.2;
  c.beginPath();c.ellipse(12,30,10,9,-.3,0,7);c.fill();c.stroke();
  /* ذراع الصاحب البعيدة مثنية ويده على قلبه ممتنًا */
  c.strokeStyle='#a21caf';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(102,10);c.lineTo(96,34);c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=11;
  c.beginPath();c.moveTo(96,34);c.lineTo(82,26);c.stroke();
  c.lineCap='butt';
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.2;
  c.beginPath();c.ellipse(78,24,11,10,-.4,0,7);c.fill();c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=4.6;c.lineCap='round';
  [[70,17,63,9],[76,15,72,6],[83,16,83,6]].forEach(function(f211){
   c.beginPath();c.moveTo(f211[0],f211[1]);c.lineTo(f211[2],f211[3]);c.stroke()});
  c.lineCap='butt';
  /* رأس الصاحب: بشرة طبيعية مصرية وشعر داكن */
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.4;
  c.beginPath();c.arc(80,-32,26,0,7);c.fill();c.stroke();
  c.fillStyle='#2b1a0e';
  c.beginPath();c.arc(80,-40,26,Math.PI*1.02,Math.PI*1.98);c.fill();
  /* وجه ودود ممتن: عينان تنظران للبطل */
  c.fillStyle='#ffffff';c.strokeStyle='rgba(90,45,20,.85)';c.lineWidth=2;
  c.beginPath();c.ellipse(70,-34,5.5,6.5,0,0,7);c.fill();c.stroke();
  c.beginPath();c.ellipse(90,-34,5.5,6.5,0,0,7);c.fill();c.stroke();
  c.fillStyle='#1f2937';
  c.beginPath();c.arc(67,-33,2.8,0,7);c.fill();
  c.beginPath();c.arc(87,-33,2.8,0,7);c.fill();
  c.strokeStyle='#1f2937';c.lineWidth=2.6;c.lineCap='round';
  c.beginPath();c.arc(70,-44,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.beginPath();c.arc(90,-44,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.lineCap='butt';
  /* خدان ورديان */
  c.fillStyle='rgba(244,114,182,.5)';
  c.beginPath();c.ellipse(60,-22,6,4,0,0,7);c.fill();
  c.beginPath();c.ellipse(100,-22,6,4,0,0,7);c.fill();
  /* ابتسامة امتنان ودودة */
  c.strokeStyle='#7c2d12';c.lineWidth=3;c.lineCap='round';
  c.beginPath();c.arc(78,-26,10,.15*Math.PI,.85*Math.PI);c.stroke();
  c.lineCap='butt';
  /* أقواس امتنان حول الوردة والبطاقة */
  c.strokeStyle='rgba(162,28,175,.85)';c.lineWidth=3.4;c.lineCap='round';
  c.beginPath();c.arc(-12,-6,44,-2.9,-2.2);c.stroke();
  c.beginPath();c.arc(-12,-6,56,-2.8,-2.3);c.stroke();
  c.lineCap='butt';
  /* بالونة كلام شكرًا يا صاحبي من الصاحب */
  c.fillStyle='rgba(255,255,255,.96)';c.strokeStyle='rgba(162,28,175,.9)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-138,-142,226,42,14);c.fill();c.stroke();
  c.beginPath();c.moveTo(44,-100);c.lineTo(66,-64);c.lineTo(58,-100);c.closePath();
  c.fillStyle='rgba(255,255,255,.96)';c.fill();
  c.fillStyle='#701a75';c.font='700 23px sans-serif';
  c.textAlign='center';c.textBaseline='middle';
  c.fillText('شكرًا يا صاحبي!',-25,-120);
  /* قلوب صداقة ونجوم خفيفة */
  c.fillStyle='rgba(244,114,182,.95)';
  [[-96,-52,.8],[-36,-80,.7],[148,-88,.8]].forEach(function(h211){
   c.save();c.translate(h211[0],h211[1]);c.scale(h211[2],h211[2]);
   c.beginPath();c.moveTo(0,8);
   c.bezierCurveTo(-14,-6,-4,-18,0,-8);
   c.bezierCurveTo(4,-18,14,-6,0,8);c.fill();c.restore()});
  c.fillStyle='rgba(250,204,21,.95)';
  c.save();c.translate(128,-40);
  c.beginPath();
  for(var i211=0;i211<10;i211++){var a211=-Math.PI/2+i211*Math.PI/5;
   var r211=i211%2?4.4:10;
   if(i211===0)c.moveTo(Math.cos(a211)*r211,Math.sin(a211)*r211);
   else c.lineTo(Math.cos(a211)*r211,Math.sin(a211)*r211)}
  c.closePath();c.fill();c.restore();
  /* كفنا المفتوحة على الصدر بأصابع واضحة مرفوعة بامتنان */
  finger(-12,6,-25,-2,9.6); /* إبهامنا */
  [[-15,-24],[-7,-32],[2,-32],[11,-26]].forEach(function(f){finger(f[0]*.75,-4,f[0],f[1],8.6)});
 }else if(kind==='celebratefriend'){ /* احتفل مع صاحبك: صاحب بقميص سماوي غامق وقبعة حفلة وذراعان مرفوعتان وبالونة وقصاصات وبالونة يلا نحتفل وكف عالية تقفز */
  /* ظل على الأرض */
  c.fillStyle='rgba(0,0,0,.18)';
  c.beginPath();c.ellipse(28,74,96,10,0,0,7);c.fill();
  /* جسم الصاحب: قميص سماوي غامق على اليمين */
  c.fillStyle='#0e7490';c.strokeStyle='rgba(21,94,117,.95)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(54,-6,52,62,14);c.fill();c.stroke();
  /* ذراعا الصاحب مرفوعتان فرحًا */
  c.strokeStyle='#0e7490';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(58,8);c.lineTo(34,-26);c.stroke();
  c.beginPath();c.moveTo(102,8);c.lineTo(128,-28);c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=11;
  c.beginPath();c.moveTo(34,-26);c.lineTo(26,-44);c.stroke();
  c.beginPath();c.moveTo(128,-28);c.lineTo(138,-46);c.stroke();
  c.lineCap='butt';
  /* كفا الصاحب المفتوحتان عاليًا */
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.2;
  c.beginPath();c.ellipse(24,-50,10,11,-.3,0,7);c.fill();c.stroke();
  c.beginPath();c.ellipse(140,-52,10,11,.3,0,7);c.fill();c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=4.6;c.lineCap='round';
  [[17,-58,11,-68],[24,-60,22,-71],[31,-58,36,-68],[133,-60,127,-70],[140,-62,140,-73],[147,-60,153,-70]].forEach(function(f212){
   c.beginPath();c.moveTo(f212[0],f212[1]);c.lineTo(f212[2],f212[3]);c.stroke()});
  c.lineCap='butt';
  /* بالونة حمراء بخيط في يد الصاحب البعيدة */
  c.strokeStyle='rgba(90,45,20,.8)';c.lineWidth=2;
  c.beginPath();c.moveTo(140,-56);c.quadraticCurveTo(158,-84,152,-108);c.stroke();
  c.fillStyle='#e11d48';c.strokeStyle='rgba(136,19,55,.9)';c.lineWidth=2.2;
  c.beginPath();c.ellipse(152,-132,24,29,0,0,7);c.fill();c.stroke();
  c.fillStyle='rgba(255,255,255,.65)';
  c.beginPath();c.ellipse(143,-143,6,10,-.4,0,7);c.fill();
  /* رأس الصاحب: بشرة طبيعية مصرية وشعر داكن */
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.4;
  c.beginPath();c.arc(80,-32,26,0,7);c.fill();c.stroke();
  c.fillStyle='#2b1a0e';
  c.beginPath();c.arc(80,-40,26,Math.PI*1.02,Math.PI*1.98);c.fill();
  /* قبعة حفلة مخططة فوق الرأس */
  c.fillStyle='#f59e0b';c.strokeStyle='rgba(146,64,14,.9)';c.lineWidth=2.2;
  c.beginPath();c.moveTo(62,-52);c.lineTo(80,-92);c.lineTo(98,-52);c.closePath();c.fill();c.stroke();
  c.strokeStyle='rgba(225,29,72,.9)';c.lineWidth=4;
  c.beginPath();c.moveTo(68,-66);c.lineTo(92,-66);c.stroke();
  c.fillStyle='#e11d48';
  c.beginPath();c.arc(80,-94,7,0,7);c.fill();
  /* وجه ضاحك: عينان تنظران للبطل */
  c.fillStyle='#ffffff';c.strokeStyle='rgba(90,45,20,.85)';c.lineWidth=2;
  c.beginPath();c.ellipse(70,-34,5.5,6.5,0,0,7);c.fill();c.stroke();
  c.beginPath();c.ellipse(90,-34,5.5,6.5,0,0,7);c.fill();c.stroke();
  c.fillStyle='#1f2937';
  c.beginPath();c.arc(67,-33,2.8,0,7);c.fill();
  c.beginPath();c.arc(87,-33,2.8,0,7);c.fill();
  c.strokeStyle='#1f2937';c.lineWidth=2.6;c.lineCap='round';
  c.beginPath();c.arc(70,-44,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.beginPath();c.arc(90,-44,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.lineCap='butt';
  /* خدان ورديان */
  c.fillStyle='rgba(244,114,182,.5)';
  c.beginPath();c.ellipse(60,-22,6,4,0,0,7);c.fill();
  c.beginPath();c.ellipse(100,-22,6,4,0,0,7);c.fill();
  /* ضحكة احتفال مفتوحة */
  c.fillStyle='#7c2d12';
  c.beginPath();c.arc(78,-24,9,.1*Math.PI,.9*Math.PI);c.closePath();c.fill();
  c.fillStyle='#ffffff';
  c.beginPath();c.roundRect(71,-24,14,4,2);c.fill();
  /* قصاصات ملونة متطايرة */
  [['#e11d48',-70,-96,.5],['#f59e0b',-34,-118,-.4],['#16a34a',6,-92,.9],['#0e7490',118,-96,-.7],['#a21caf',-96,-58,-.9],['#facc15',44,-128,.3]].forEach(function(p212){
   c.save();c.translate(p212[1],p212[2]);c.rotate(p212[3]);
   c.fillStyle=p212[0];c.fillRect(-7,-3,14,6);c.restore()});
  /* بالونة كلام يلا نحتفل من الصاحب */
  c.fillStyle='rgba(255,255,255,.96)';c.strokeStyle='rgba(14,116,144,.9)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-138,-142,226,42,14);c.fill();c.stroke();
  c.beginPath();c.moveTo(44,-100);c.lineTo(66,-64);c.lineTo(58,-100);c.closePath();
  c.fillStyle='rgba(255,255,255,.96)';c.fill();
  c.fillStyle='#155e75';c.font='700 23px sans-serif';
  c.textAlign='center';c.textBaseline='middle';
  c.fillText('يلا نحتفل!',-25,-120);
  /* نجوم وقلوب خفيفة */
  c.fillStyle='rgba(250,204,21,.95)';
  [[-96,-52],[128,-40]].forEach(function(s212){
   c.save();c.translate(s212[0],s212[1]);
   c.beginPath();
   for(var i212=0;i212<10;i212++){var a212=-Math.PI/2+i212*Math.PI/5;
    var r212=i212%2?4.4:10;
    if(i212===0)c.moveTo(Math.cos(a212)*r212,Math.sin(a212)*r212);
    else c.lineTo(Math.cos(a212)*r212,Math.sin(a212)*r212)}
   c.closePath();c.fill();c.restore()});
  c.fillStyle='rgba(244,114,182,.95)';
  c.save();c.translate(-36,-80);c.scale(.7,.7);
  c.beginPath();c.moveTo(0,8);
  c.bezierCurveTo(-14,-6,-4,-18,0,-8);
  c.bezierCurveTo(4,-18,14,-6,0,8);c.fill();c.restore();
  /* كفنا المفتوحة العالية بأصابع واضحة تقفز فرحًا */
  finger(-12,6,-27,-8,9.6); /* إبهامنا */
  [[-17,-30],[-8,-39],[1,-40],[10,-34]].forEach(function(f){finger(f[0]*.75,-4,f[0],f[1],8.6)});
 }else if(kind==='surprisefriend'){ /* فاجئ صاحبك: صاحب بقميص بنفسجي يحمل علبة هدية فيروزية بشريط وفيونكة ووجه مندهش فرحان وبالونة دي مفاجأة ليك وكف تقدم الهدية */
  /* ظل على الأرض */
  c.fillStyle='rgba(0,0,0,.18)';
  c.beginPath();c.ellipse(28,74,96,10,0,0,7);c.fill();
  /* جسم الصاحب: قميص بنفسجي على اليمين */
  c.fillStyle='#9333ea';c.strokeStyle='rgba(88,28,135,.95)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(54,-6,52,62,14);c.fill();c.stroke();
  /* ذراعا الصاحب ممتدتان حاملتين الهدية نحو البطل */
  c.strokeStyle='#9333ea';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(60,12);c.lineTo(38,26);c.stroke();
  c.beginPath();c.moveTo(100,14);c.lineTo(66,34);c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=11;
  c.beginPath();c.moveTo(38,26);c.lineTo(24,30);c.stroke();
  c.beginPath();c.moveTo(66,34);c.lineTo(54,38);c.stroke();
  c.lineCap='butt';
  /* علبة هدية فيروزية بشريط وفيونكة بين اليدين */
  c.fillStyle='#14b8a6';c.strokeStyle='rgba(19,78,74,.95)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(-2,2,58,48,6);c.fill();c.stroke();
  c.fillStyle='#2dd4bf';
  c.beginPath();c.roundRect(-8,-8,70,16,6);c.fill();c.stroke();
  c.fillStyle='#f43f5e';
  c.fillRect(22,-8,10,58);
  c.fillRect(-8,20,70,9);
  /* فيونكة الشريط فوق الغطاء */
  c.strokeStyle='rgba(159,18,57,.9)';c.lineWidth=2.2;
  c.beginPath();c.ellipse(14,-16,13,8,-.5,0,7);c.fill();c.stroke();
  c.beginPath();c.ellipse(40,-16,13,8,.5,0,7);c.fill();c.stroke();
  c.beginPath();c.arc(27,-13,6,0,7);c.fill();c.stroke();
  /* كفا الصاحب على جانبي الهدية */
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.2;
  c.beginPath();c.ellipse(14,34,10,9,-.3,0,7);c.fill();c.stroke();
  c.beginPath();c.ellipse(50,42,10,9,.3,0,7);c.fill();c.stroke();
  /* رأس الصاحب: بشرة طبيعية مصرية وشعر داكن */
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.4;
  c.beginPath();c.arc(80,-32,26,0,7);c.fill();c.stroke();
  c.fillStyle='#2b1a0e';
  c.beginPath();c.arc(80,-40,26,Math.PI*1.02,Math.PI*1.98);c.fill();
  /* وجه مندهش فرحان: عينان واسعتان تنظران للبطل */
  c.fillStyle='#ffffff';c.strokeStyle='rgba(90,45,20,.85)';c.lineWidth=2;
  c.beginPath();c.ellipse(70,-34,6.5,7.5,0,0,7);c.fill();c.stroke();
  c.beginPath();c.ellipse(90,-34,6.5,7.5,0,0,7);c.fill();c.stroke();
  c.fillStyle='#1f2937';
  c.beginPath();c.arc(67,-33,3,0,7);c.fill();
  c.beginPath();c.arc(87,-33,3,0,7);c.fill();
  c.fillStyle='#ffffff';
  c.beginPath();c.arc(66,-35,1.1,0,7);c.fill();
  c.beginPath();c.arc(86,-35,1.1,0,7);c.fill();
  /* حاجبان مرفوعان دهشة */
  c.strokeStyle='#1f2937';c.lineWidth=2.8;c.lineCap='round';
  c.beginPath();c.arc(70,-46,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.beginPath();c.arc(90,-46,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.lineCap='butt';
  /* خدان ورديان */
  c.fillStyle='rgba(244,114,182,.5)';
  c.beginPath();c.ellipse(60,-22,6,4,0,0,7);c.fill();
  c.beginPath();c.ellipse(100,-22,6,4,0,0,7);c.fill();
  /* فم دهشة فرحان مفتوح */
  c.fillStyle='#7c2d12';
  c.beginPath();c.ellipse(78,-19,6,8,0,0,7);c.fill();
  c.fillStyle='#ffffff';
  c.beginPath();c.roundRect(73,-26,10,4,2);c.fill();
  /* بريق مفاجأة حول الهدية */
  c.strokeStyle='rgba(250,204,21,.95)';c.lineWidth=3.4;c.lineCap='round';
  [[-26,-22,-36,-34],[-18,14,-34,10],[66,-30,76,-42],[70,26,86,22]].forEach(function(f213){
   c.beginPath();c.moveTo(f213[0],f213[1]);c.lineTo(f213[2],f213[3]);c.stroke()});
  c.lineCap='butt';
  /* بالونة كلام دي مفاجأة ليك من الصاحب */
  c.fillStyle='rgba(255,255,255,.96)';c.strokeStyle='rgba(147,51,234,.9)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-138,-142,226,42,14);c.fill();c.stroke();
  c.beginPath();c.moveTo(44,-100);c.lineTo(66,-64);c.lineTo(58,-100);c.closePath();
  c.fillStyle='rgba(255,255,255,.96)';c.fill();
  c.fillStyle='#6b21a8';c.font='700 23px sans-serif';
  c.textAlign='center';c.textBaseline='middle';
  c.fillText('دي مفاجأة ليك!',-25,-120);
  /* نجوم وقلوب خفيفة */
  c.fillStyle='rgba(250,204,21,.95)';
  [[-96,-52],[128,-40]].forEach(function(s213){
   c.save();c.translate(s213[0],s213[1]);
   c.beginPath();
   for(var i213=0;i213<10;i213++){var a213=-Math.PI/2+i213*Math.PI/5;
    var r213=i213%2?4.4:10;
    if(i213===0)c.moveTo(Math.cos(a213)*r213,Math.sin(a213)*r213);
    else c.lineTo(Math.cos(a213)*r213,Math.sin(a213)*r213)}
   c.closePath();c.fill();c.restore()});
  c.fillStyle='rgba(244,114,182,.95)';
  c.save();c.translate(-36,-80);c.scale(.7,.7);
  c.beginPath();c.moveTo(0,8);
  c.bezierCurveTo(-14,-6,-4,-18,0,-8);
  c.bezierCurveTo(4,-18,14,-6,0,8);c.fill();c.restore();
  /* كفنا المفتوحة بأصابع واضحة تقدم الهدية */
  finger(-12,6,-27,-6,9.6); /* إبهامنا */
  [[-17,-28],[-8,-37],[1,-38],[10,-32]].forEach(function(f){finger(f[0]*.75,-4,f[0],f[1],8.6)});
 }else if(kind==='singfriend'){ /* غنّي مع صاحبك: صاحب بقميص زمردي يمسك ميكروفونًا يغني بعينين مغمضتين سعادة ويد مرفوعة تتمايل وبالونة يلا نغنّي سوا ونوتات موسيقية وكف تتمايل كقائد فرقة */
  /* ظل على الأرض */
  c.fillStyle='rgba(0,0,0,.18)';
  c.beginPath();c.ellipse(28,74,96,10,0,0,7);c.fill();
  /* جسم الصاحب: قميص زمردي على اليمين */
  c.fillStyle='#059669';c.strokeStyle='rgba(6,95,70,.95)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(54,-6,52,62,14);c.fill();c.stroke();
  /* ذراع الصاحب المرفوعة تتمايل مع الإيقاع */
  c.strokeStyle='#059669';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(100,8);c.lineTo(120,-22);c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=11;
  c.beginPath();c.moveTo(120,-22);c.lineTo(128,-38);c.stroke();
  c.lineCap='butt';
  /* كف الصاحب المرفوعة بأصابع واضحة */
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.2;
  c.beginPath();c.ellipse(130,-46,10,11,.2,0,7);c.fill();c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=5;c.lineCap='round';
  [[122,-58],[130,-62],[138,-58]].forEach(function(f214){
   c.beginPath();c.moveTo(130,-52);c.lineTo(f214[0],f214[1]);c.stroke()});
  c.lineCap='butt';
  /* ذراع الصاحب الأخرى تمسك الميكروفون قرب فمه */
  c.strokeStyle='#059669';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(60,12);c.lineTo(48,2);c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=11;
  c.beginPath();c.moveTo(48,2);c.lineTo(54,-10);c.stroke();
  c.lineCap='butt';
  /* ميكروفون بمقبض ورأس شبكي */
  c.strokeStyle='#374151';c.lineWidth=8;c.lineCap='round';
  c.beginPath();c.moveTo(50,-2);c.lineTo(60,-18);c.stroke();
  c.lineCap='butt';
  c.fillStyle='#4b5563';c.strokeStyle='rgba(17,24,39,.9)';c.lineWidth=2.4;
  c.beginPath();c.arc(63,-24,12,0,7);c.fill();c.stroke();
  c.strokeStyle='rgba(209,213,219,.85)';c.lineWidth=1.8;
  c.beginPath();c.arc(63,-24,8,Math.PI*.15,Math.PI*.85);c.stroke();
  c.beginPath();c.arc(63,-24,8,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.beginPath();c.moveTo(53,-28);c.lineTo(73,-28);c.stroke();
  c.beginPath();c.moveTo(53,-20);c.lineTo(73,-20);c.stroke();
  /* كف الصاحب قابضة على مقبض الميكروفون */
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.2;
  c.beginPath();c.ellipse(53,-8,9,10,-.4,0,7);c.fill();c.stroke();
  /* رأس الصاحب: بشرة طبيعية مصرية وشعر داكن */
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.4;
  c.beginPath();c.arc(86,-34,26,0,7);c.fill();c.stroke();
  c.fillStyle='#2b1a0e';
  c.beginPath();c.arc(86,-42,26,Math.PI*1.02,Math.PI*1.98);c.fill();
  /* عينان مغمضتان سعادة على شكل قوسين */
  c.strokeStyle='#1f2937';c.lineWidth=3.2;c.lineCap='round';
  c.beginPath();c.arc(76,-36,6,Math.PI*1.1,Math.PI*1.9);c.stroke();
  c.beginPath();c.arc(96,-36,6,Math.PI*1.1,Math.PI*1.9);c.stroke();
  /* حاجبان مرفوعان فرحًا */
  c.lineWidth=2.8;
  c.beginPath();c.arc(76,-47,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.beginPath();c.arc(96,-47,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.lineCap='butt';
  /* خدان ورديان */
  c.fillStyle='rgba(244,114,182,.5)';
  c.beginPath();c.ellipse(66,-24,6,4,0,0,7);c.fill();
  c.beginPath();c.ellipse(106,-24,6,4,0,0,7);c.fill();
  /* فم مفتوح يغني بأسنان ولسان */
  c.fillStyle='#7c2d12';
  c.beginPath();c.ellipse(84,-18,7,9.5,0,0,7);c.fill();
  c.fillStyle='#f472b6';
  c.beginPath();c.ellipse(84,-12.5,4.6,3.4,0,0,7);c.fill();
  c.fillStyle='#ffffff';
  c.beginPath();c.roundRect(78,-27,12,4.4,2);c.fill();
  /* خطا لحن متموجان حول الصاحب */
  c.strokeStyle='rgba(5,150,105,.55)';c.lineWidth=3;c.lineCap='round';
  c.beginPath();c.moveTo(-118,-34);
  c.bezierCurveTo(-78,-52,-38,-16,2,-34);c.stroke();
  c.beginPath();c.moveTo(-118,16);
  c.bezierCurveTo(-78,-2,-38,34,2,16);c.stroke();
  c.lineCap='butt';
  /* نوتات موسيقية ملونة مرسومة */
  [[-96,-66,'#7c3aed',1],[-48,-88,'#db2777',.85],[132,-96,'#d97706',.9],[-18,-58,'#2563eb',.7]].forEach(function(n214){
   c.save();c.translate(n214[0],n214[1]);c.scale(n214[3],n214[3]);
   c.fillStyle=n214[2];c.strokeStyle=n214[2];
   c.beginPath();c.ellipse(0,0,8,6,-.35,0,7);c.fill();
   c.lineWidth=3.4;c.lineCap='round';
   c.beginPath();c.moveTo(7,-2);c.lineTo(7,-30);c.stroke();
   c.lineCap='butt';
   c.beginPath();c.moveTo(7,-30);
   c.bezierCurveTo(18,-26,20,-16,12,-10);
   c.bezierCurveTo(16,-18,12,-22,7,-22);c.closePath();c.fill();
   c.restore()});
  /* بالونة كلام يلا نغنّي سوا من الصاحب */
  c.fillStyle='rgba(255,255,255,.96)';c.strokeStyle='rgba(5,150,105,.9)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-138,-142,226,42,14);c.fill();c.stroke();
  c.beginPath();c.moveTo(50,-100);c.lineTo(72,-66);c.lineTo(64,-100);c.closePath();
  c.fillStyle='rgba(255,255,255,.96)';c.fill();
  c.fillStyle='#065f46';c.font='700 23px sans-serif';
  c.textAlign='center';c.textBaseline='middle';
  c.fillText('يلا نغنّي سوا!',-25,-120);
  /* نجوم وقلوب خفيفة */
  c.fillStyle='rgba(250,204,21,.95)';
  [[-118,-108],[128,-30]].forEach(function(s214){
   c.save();c.translate(s214[0],s214[1]);
   c.beginPath();
   for(var i214=0;i214<10;i214++){var a214=-Math.PI/2+i214*Math.PI/5;
    var r214=i214%2?4.4:10;
    if(i214===0)c.moveTo(Math.cos(a214)*r214,Math.sin(a214)*r214);
    else c.lineTo(Math.cos(a214)*r214,Math.sin(a214)*r214)}
   c.closePath();c.fill();c.restore()});
  c.fillStyle='rgba(244,114,182,.95)';
  c.save();c.translate(24,-84);c.scale(.7,.7);
  c.beginPath();c.moveTo(0,8);
  c.bezierCurveTo(-14,-6,-4,-18,0,-8);
  c.bezierCurveTo(4,-18,14,-6,0,8);c.fill();c.restore();
  /* كفنا المفتوحة بأصابع واضحة تتمايل كقائد فرقة */
  finger(-12,6,-27,-8,9.6); /* إبهامنا */
  [[-17,-31],[-8,-40],[1,-41],[10,-35]].forEach(function(f){finger(f[0]*.75,-4,f[0],f[1],8.6)});
 }else if(kind==='drawfriend'){ /* ارسم مع صاحبك: صاحب بقميص أصفر غامق يرسم بفرشة بيتًا وشمسًا على لوحة على حامل ويمسك باليتة ألوان وبالونة يلا نرسم سوا وبقع ألوان وكف تتمايل كفرشة */
  /* ظل على الأرض */
  c.fillStyle='rgba(0,0,0,.18)';
  c.beginPath();c.ellipse(28,74,96,10,0,0,7);c.fill();
  /* حامل اللوحة الخشبي */
  c.strokeStyle='#92400e';c.lineWidth=7;c.lineCap='round';
  c.beginPath();c.moveTo(-58,-52);c.lineTo(-72,66);c.stroke();
  c.beginPath();c.moveTo(6,-52);c.lineTo(20,66);c.stroke();
  c.beginPath();c.moveTo(-26,-58);c.lineTo(-26,70);c.stroke();
  c.lineCap='butt';
  /* اللوحة البيضاء بإطار */
  c.fillStyle='#fffbeb';c.strokeStyle='#92400e';c.lineWidth=4;
  c.beginPath();c.roundRect(-66,-96,84,72,6);c.fill();c.stroke();
  /* رسمة على اللوحة: شمس وبيت وعشب */
  c.fillStyle='#facc15';c.strokeStyle='#d97706';c.lineWidth=2.2;
  c.beginPath();c.arc(-52,-82,9,0,7);c.fill();c.stroke();
  c.strokeStyle='#d97706';c.lineWidth=2.4;c.lineCap='round';
  [[-52,-96],[-64,-90],[-40,-90]].forEach(function(r215){
   c.beginPath();c.moveTo(-52,-82);c.lineTo(r215[0],r215[1]);c.stroke()});
  c.lineCap='butt';
  c.fillStyle='#fda4af';c.strokeStyle='#be123c';c.lineWidth=2.2;
  c.beginPath();c.roundRect(-40,-58,38,30,3);c.fill();c.stroke();
  c.fillStyle='#dc2626';
  c.beginPath();c.moveTo(-44,-58);c.lineTo(-21,-76);c.lineTo(2,-58);c.closePath();c.fill();
  c.fillStyle='#78350f';
  c.beginPath();c.roundRect(-27,-44,12,16,2);c.fill();
  c.fillStyle='#38bdf8';
  c.beginPath();c.roundRect(-36,-52,9,9,2);c.fill();
  c.strokeStyle='#16a34a';c.lineWidth=3.4;c.lineCap='round';
  c.beginPath();c.moveTo(-62,-30);c.lineTo(12,-30);c.stroke();
  c.lineCap='butt';
  /* جسم الصاحب: قميص أصفر غامق على اليمين */
  c.fillStyle='#a16207';c.strokeStyle='rgba(113,63,18,.95)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(54,-6,52,62,14);c.fill();c.stroke();
  /* ذراع الصاحب الممسكة بالفرشة نحو اللوحة */
  c.strokeStyle='#a16207';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(60,10);c.lineTo(38,-6);c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=11;
  c.beginPath();c.moveTo(38,-6);c.lineTo(24,-16);c.stroke();
  c.lineCap='butt';
  /* فرشة بمقبض وطرف ملون تلمس اللوحة */
  c.strokeStyle='#78350f';c.lineWidth=6;c.lineCap='round';
  c.beginPath();c.moveTo(30,-10);c.lineTo(12,-26);c.stroke();
  c.lineCap='butt';
  c.fillStyle='#2563eb';
  c.beginPath();c.moveTo(12,-26);c.lineTo(4,-36);c.lineTo(16,-34);c.closePath();c.fill();
  /* كف الصاحب قابضة على الفرشة */
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.2;
  c.beginPath();c.ellipse(28,-12,9,10,-.5,0,7);c.fill();c.stroke();
  /* ذراع الصاحب الأخرى تمسك باليتة الألوان */
  c.strokeStyle='#a16207';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(102,12);c.lineTo(116,30);c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=11;
  c.beginPath();c.moveTo(116,30);c.lineTo(122,42);c.stroke();
  c.lineCap='butt';
  /* باليتة ألوان بيضاوية ببقع ملونة */
  c.fillStyle='#d6a35c';c.strokeStyle='rgba(120,72,20,.95)';c.lineWidth=2.4;
  c.beginPath();c.ellipse(124,50,26,17,-.35,0,7);c.fill();c.stroke();
  [['#dc2626',110,42],['#facc15',124,38],['#16a34a',138,44],['#2563eb',116,56],['#9333ea',132,58]].forEach(function(p215){
   c.fillStyle=p215[0];
   c.beginPath();c.arc(p215[1],p215[2],5.4,0,7);c.fill()});
  /* رأس الصاحب: بشرة طبيعية مصرية وشعر داكن */
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.4;
  c.beginPath();c.arc(86,-34,26,0,7);c.fill();c.stroke();
  c.fillStyle='#2b1a0e';
  c.beginPath();c.arc(86,-42,26,Math.PI*1.02,Math.PI*1.98);c.fill();
  /* عينان مفتوحتان مركّزتان على اللوحة */
  c.fillStyle='#ffffff';
  c.beginPath();c.ellipse(76,-36,6,7,0,0,7);c.fill();
  c.beginPath();c.ellipse(96,-36,6,7,0,0,7);c.fill();
  c.fillStyle='#1f2937';
  c.beginPath();c.arc(74,-35,3,0,7);c.fill();
  c.beginPath();c.arc(94,-35,3,0,7);c.fill();
  /* حاجبان مرفوعان تركيزًا وفرحًا */
  c.strokeStyle='#1f2937';c.lineWidth=2.8;c.lineCap='round';
  c.beginPath();c.arc(76,-47,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.beginPath();c.arc(96,-47,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.lineCap='butt';
  /* خدان ورديان */
  c.fillStyle='rgba(244,114,182,.5)';
  c.beginPath();c.ellipse(66,-24,6,4,0,0,7);c.fill();
  c.beginPath();c.ellipse(106,-24,6,4,0,0,7);c.fill();
  /* فم مبتسم راضٍ */
  c.strokeStyle='#7c2d12';c.lineWidth=3;c.lineCap='round';
  c.beginPath();c.arc(86,-24,8,Math.PI*.15,Math.PI*.85);c.stroke();
  c.lineCap='butt';
  /* بقع ألوان متناثرة حول اللوحة */
  [['#dc2626',-92,-70],['#2563eb',-96,-34],['#16a34a',30,-92],['#9333ea',-84,6]].forEach(function(s215){
   c.fillStyle=s215[0];
   c.beginPath();c.arc(s215[1],s215[2],5,0,7);c.fill();
   c.beginPath();c.arc(s215[1]+9,s215[2]+6,3,0,7);c.fill()});
  /* بالونة كلام يلا نرسم سوا من الصاحب */
  c.fillStyle='rgba(255,255,255,.96)';c.strokeStyle='rgba(161,98,7,.9)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-138,-142,226,42,14);c.fill();c.stroke();
  c.beginPath();c.moveTo(50,-100);c.lineTo(72,-66);c.lineTo(64,-100);c.closePath();
  c.fillStyle='rgba(255,255,255,.96)';c.fill();
  c.fillStyle='#713f12';c.font='700 23px sans-serif';
  c.textAlign='center';c.textBaseline='middle';
  c.fillText('يلا نرسم سوا!',-25,-120);
  /* نجوم وقلوب خفيفة */
  c.fillStyle='rgba(250,204,21,.95)';
  [[-118,-108],[128,-30]].forEach(function(s215){
   c.save();c.translate(s215[0],s215[1]);
   c.beginPath();
   for(var i215=0;i215<10;i215++){var a215=-Math.PI/2+i215*Math.PI/5;
    var r215=i215%2?4.4:10;
    if(i215===0)c.moveTo(Math.cos(a215)*r215,Math.sin(a215)*r215);
    else c.lineTo(Math.cos(a215)*r215,Math.sin(a215)*r215)}
   c.closePath();c.fill();c.restore()});
  c.fillStyle='rgba(244,114,182,.95)';
  c.save();c.translate(24,-84);c.scale(.7,.7);
  c.beginPath();c.moveTo(0,8);
  c.bezierCurveTo(-14,-6,-4,-18,0,-8);
  c.bezierCurveTo(4,-18,14,-6,0,8);c.fill();c.restore();
  /* كفنا المفتوحة بأصابع واضحة تتمايل كفرشة */
  finger(-12,6,-27,-9,9.6); /* إبهامنا */
  [[-17,-33],[-8,-42],[1,-43],[10,-37]].forEach(function(f){finger(f[0]*.75,-4,f[0],f[1],8.6)});
 }else if(kind==='readfriend'){ /* اقرأ مع صاحبك: صاحب بقميص فوشيا غامق يمسك مع البطل كتابًا مفتوحًا كبيرًا ويشير لسطر وبالونة يلا نقرا سوا ونجوم معرفة وكف تتمايل بهدوء */
  /* ظل على الأرض */
  c.fillStyle='rgba(0,0,0,.18)';
  c.beginPath();c.ellipse(16,74,98,10,0,0,7);c.fill();
  /* غلاف الكتاب الفوشيا خلف الصفحتين */
  c.fillStyle='#86198f';c.strokeStyle='rgba(74,4,78,.95)';c.lineWidth=3;
  c.beginPath();c.roundRect(-84,-64,124,84,8);c.fill();c.stroke();
  /* صفحتا الكتاب المفتوح */
  c.fillStyle='#fffbeb';c.strokeStyle='rgba(146,64,14,.8)';c.lineWidth=2.2;
  c.beginPath();c.moveTo(-78,-58);c.quadraticCurveTo(-50,-66,-24,-56);
  c.lineTo(-24,12);c.quadraticCurveTo(-50,4,-78,12);c.closePath();c.fill();c.stroke();
  c.beginPath();c.moveTo(32,-58);c.quadraticCurveTo(6,-66,-20,-56);
  c.lineTo(-20,12);c.quadraticCurveTo(6,4,32,12);c.closePath();c.fill();c.stroke();
  /* سطور القراءة على الصفحتين */
  c.strokeStyle='rgba(55,65,81,.75)';c.lineWidth=3.4;c.lineCap='round';
  [-44,-32,-20,-8].forEach(function(y216){
   c.beginPath();c.moveTo(-70,y216);c.lineTo(-34,y216-2);c.stroke();
   c.beginPath();c.moveTo(-12,y216-2);c.lineTo(24,y216);c.stroke()});
  c.lineCap='butt';
  /* رسمة نجمة على الصفحة اليسرى */
  c.fillStyle='rgba(250,204,21,.95)';
  c.save();c.translate(-52,-50);
  c.beginPath();
  for(var i216=0;i216<10;i216++){var a216=-Math.PI/2+i216*Math.PI/5;
   var r216=i216%2?3.6:8.4;
   if(i216===0)c.moveTo(Math.cos(a216)*r216,Math.sin(a216)*r216);
   else c.lineTo(Math.cos(a216)*r216,Math.sin(a216)*r216)}
  c.closePath();c.fill();c.restore();
  /* شريط علامة أحمر يتدلى من الكتاب */
  c.fillStyle='#dc2626';
  c.beginPath();c.moveTo(-26,10);c.lineTo(-18,10);c.lineTo(-18,34);
  c.lineTo(-22,28);c.lineTo(-26,34);c.closePath();c.fill();
  /* جسم الصاحب: قميص فوشيا غامق على اليمين */
  c.fillStyle='#86198f';c.strokeStyle='rgba(74,4,78,.95)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(56,-6,52,62,14);c.fill();c.stroke();
  /* ذراع الصاحب تمسك حافة الكتاب */
  c.strokeStyle='#86198f';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(62,10);c.lineTo(42,2);c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=11;
  c.beginPath();c.moveTo(42,2);c.lineTo(32,-2);c.stroke();
  c.lineCap='butt';
  /* كف الصاحب قابضة على حافة الكتاب */
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.2;
  c.beginPath();c.ellipse(30,-2,9,10,-.4,0,7);c.fill();c.stroke();
  /* ذراع الصاحب الأخرى تشير بإصبعها إلى سطر */
  c.strokeStyle='#86198f';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(104,12);c.lineTo(92,34);c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=11;
  c.beginPath();c.moveTo(92,34);c.lineTo(72,26);c.stroke();
  c.lineCap='butt';
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.2;
  c.beginPath();c.ellipse(70,26,9,9,.3,0,7);c.fill();c.stroke();
  /* رأس الصاحب: بشرة طبيعية مصرية وشعر داكن */
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.4;
  c.beginPath();c.arc(88,-34,26,0,7);c.fill();c.stroke();
  c.fillStyle='#2b1a0e';
  c.beginPath();c.arc(88,-42,26,Math.PI*1.02,Math.PI*1.98);c.fill();
  /* عينان مفتوحتان تنظران للكتاب */
  c.fillStyle='#ffffff';
  c.beginPath();c.ellipse(78,-34,6,7,0,0,7);c.fill();
  c.beginPath();c.ellipse(98,-34,6,7,0,0,7);c.fill();
  c.fillStyle='#1f2937';
  c.beginPath();c.arc(76,-32,3,0,7);c.fill();
  c.beginPath();c.arc(96,-32,3,0,7);c.fill();
  /* حاجبان مرفوعان تركيزًا وفرحًا */
  c.strokeStyle='#1f2937';c.lineWidth=2.8;c.lineCap='round';
  c.beginPath();c.arc(78,-46,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.beginPath();c.arc(98,-46,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.lineCap='butt';
  /* خدان ورديان */
  c.fillStyle='rgba(244,114,182,.5)';
  c.beginPath();c.ellipse(68,-23,6,4,0,0,7);c.fill();
  c.beginPath();c.ellipse(108,-23,6,4,0,0,7);c.fill();
  /* فم مبتسم راضٍ */
  c.strokeStyle='#7c2d12';c.lineWidth=3;c.lineCap='round';
  c.beginPath();c.arc(88,-23,8,Math.PI*.15,Math.PI*.85);c.stroke();
  c.lineCap='butt';
  /* بالونة كلام يلا نقرا سوا من الصاحب */
  c.fillStyle='rgba(255,255,255,.96)';c.strokeStyle='rgba(134,25,143,.9)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-132,-142,220,42,14);c.fill();c.stroke();
  c.beginPath();c.moveTo(48,-100);c.lineTo(72,-66);c.lineTo(62,-100);c.closePath();
  c.fillStyle='rgba(255,255,255,.96)';c.fill();
  c.fillStyle='#4a044e';c.font='700 23px sans-serif';
  c.textAlign='center';c.textBaseline='middle';
  c.fillText('يلا نقرا سوا!',-22,-120);
  /* نجوم معرفة وقلوب خفيفة حول الكتاب */
  c.fillStyle='rgba(250,204,21,.95)';
  [[-104,-84],[36,-88]].forEach(function(s216){
   c.save();c.translate(s216[0],s216[1]);
   c.beginPath();
   for(var j216=0;j216<10;j216++){var b216=-Math.PI/2+j216*Math.PI/5;
    var q216=j216%2?4.4:10;
    if(j216===0)c.moveTo(Math.cos(b216)*q216,Math.sin(b216)*q216);
    else c.lineTo(Math.cos(b216)*q216,Math.sin(b216)*q216)}
   c.closePath();c.fill();c.restore()});
  c.fillStyle='rgba(244,114,182,.95)';
  c.save();c.translate(-96,-30);c.scale(.7,.7);
  c.beginPath();c.moveTo(0,8);
  c.bezierCurveTo(-14,-6,-4,-18,0,-8);
  c.bezierCurveTo(4,-18,14,-6,0,8);c.fill();c.restore();
  /* كفنا المفتوحة بأصابع واضحة تتمايل بهدوء */
  finger(-12,6,-27,-8,9.6); /* إبهامنا */
  [[-17,-32],[-8,-41],[1,-42],[10,-36]].forEach(function(f){finger(f[0]*.75,-4,f[0],f[1],8.6)});
 }else if(kind==='cookfriend'){ /* اطبخ مع صاحبك: صاحب بقميص عنابي غامق يقف بجوار حلة كبيرة على موقد يقلب بملعقة خشبية وبخار يتصاعد وخضار وطماطم وبالونة يلا نطبخ سوا وكف تتمايل بإيقاع تقليب */
  /* ظل على الأرض */
  c.fillStyle='rgba(0,0,0,.18)';
  c.beginPath();c.ellipse(10,76,102,10,0,0,7);c.fill();
  /* بخار يتصاعد من الحلة */
  c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=5;c.lineCap='round';
  [[-58,-46],[-30,-52],[-2,-46]].forEach(function(s217){
   c.beginPath();c.moveTo(s217[0],s217[1]);
   c.bezierCurveTo(s217[0]-8,s217[1]-14,s217[0]+8,s217[1]-24,s217[0],s217[1]-38);
   c.stroke()});
  c.lineCap='butt';
  /* موقد تحت الحلة */
  c.fillStyle='#374151';c.strokeStyle='rgba(17,24,39,.95)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-82,36,104,30,6);c.fill();c.stroke();
  c.fillStyle='#111827';
  c.beginPath();c.ellipse(-30,40,34,7,0,0,7);c.fill();
  /* شعلة الموقد */
  c.fillStyle='rgba(249,115,22,.95)';
  [-52,-30,-8].forEach(function(x217){
   c.beginPath();c.moveTo(x217-9,38);
   c.quadraticCurveTo(x217,16,x217+9,38);
   c.quadraticCurveTo(x217,30,x217-9,38);c.fill()});
  c.fillStyle='rgba(250,204,21,.95)';
  [-52,-30,-8].forEach(function(x217){
   c.beginPath();c.moveTo(x217-4,38);
   c.quadraticCurveTo(x217,26,x217+4,38);
   c.quadraticCurveTo(x217,33,x217-4,38);c.fill()});
  /* جسم الحلة الكبيرة */
  c.fillStyle='#9ca3af';c.strokeStyle='rgba(55,65,81,.95)';c.lineWidth=3;
  c.beginPath();c.roundRect(-86,-22,112,60,12);c.fill();c.stroke();
  /* لمعة على الحلة */
  c.fillStyle='rgba(255,255,255,.35)';
  c.beginPath();c.roundRect(-76,-14,16,42,8);c.fill();
  /* يدتا الحلة */
  c.strokeStyle='#6b7280';c.lineWidth=7;c.lineCap='round';
  c.beginPath();c.arc(-90,4,9,Math.PI*.5,Math.PI*1.5);c.stroke();
  c.beginPath();c.arc(30,4,9,-Math.PI*.5,Math.PI*.5);c.stroke();
  c.lineCap='butt';
  /* شوربة وخضار على سطح الحلة */
  c.fillStyle='#f59e0b';c.strokeStyle='rgba(146,64,14,.85)';c.lineWidth=2.4;
  c.beginPath();c.ellipse(-30,-22,56,13,0,0,7);c.fill();c.stroke();
  c.fillStyle='#dc2626';
  [[-62,-24],[-18,-18],[2,-26]].forEach(function(v217){
   c.beginPath();c.arc(v217[0],v217[1],5,0,7);c.fill()});
  c.fillStyle='#16a34a';
  [[-44,-17],[-30,-27],[12,-19]].forEach(function(v217){
   c.beginPath();c.ellipse(v217[0],v217[1],7,3.4,.5,0,7);c.fill()});
  /* ملعقة خشبية تقلّب في الحلة */
  c.strokeStyle='#b45309';c.lineWidth=9;c.lineCap='round';
  c.beginPath();c.moveTo(56,-40);c.lineTo(-8,-20);c.stroke();
  c.lineCap='butt';
  c.fillStyle='#d97706';c.strokeStyle='rgba(120,53,15,.9)';c.lineWidth=2.2;
  c.beginPath();c.ellipse(-12,-19,13,8,-.5,0,7);c.fill();c.stroke();
  /* جسم الصاحب: قميص عنابي غامق على اليمين */
  c.fillStyle='#500724';c.strokeStyle='rgba(80,7,36,.95)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(56,-6,52,62,14);c.fill();c.stroke();
  /* ذراع الصاحب تمسك الملعقة الخشبية */
  c.strokeStyle='#500724';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(64,8);c.lineTo(58,-26);c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=11;
  c.beginPath();c.moveTo(58,-26);c.lineTo(56,-38);c.stroke();
  c.lineCap='butt';
  /* كف الصاحب قابضة على الملعقة */
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.2;
  c.beginPath();c.ellipse(56,-40,10,10,-.4,0,7);c.fill();c.stroke();
  /* ذراع الصاحب الأخرى على خصره */
  c.strokeStyle='#500724';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(104,12);c.lineTo(96,36);c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=11;
  c.beginPath();c.moveTo(96,36);c.lineTo(84,44);c.stroke();
  c.lineCap='butt';
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.2;
  c.beginPath();c.ellipse(82,45,9,9,.3,0,7);c.fill();c.stroke();
  /* رأس الصاحب: بشرة طبيعية مصرية وشعر داكن */
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.4;
  c.beginPath();c.arc(88,-34,26,0,7);c.fill();c.stroke();
  c.fillStyle='#2b1a0e';
  c.beginPath();c.arc(88,-42,26,Math.PI*1.02,Math.PI*1.98);c.fill();
  /* عينان مفتوحتان فرحانتان */
  c.fillStyle='#ffffff';
  c.beginPath();c.ellipse(78,-34,6,7,0,0,7);c.fill();
  c.beginPath();c.ellipse(98,-34,6,7,0,0,7);c.fill();
  c.fillStyle='#1f2937';
  c.beginPath();c.arc(76,-32,3,0,7);c.fill();
  c.beginPath();c.arc(96,-32,3,0,7);c.fill();
  /* حاجبان مرفوعان فرحًا */
  c.strokeStyle='#1f2937';c.lineWidth=2.8;c.lineCap='round';
  c.beginPath();c.arc(78,-46,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.beginPath();c.arc(98,-46,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.lineCap='butt';
  /* خدان ورديان */
  c.fillStyle='rgba(244,114,182,.5)';
  c.beginPath();c.ellipse(68,-23,6,4,0,0,7);c.fill();
  c.beginPath();c.ellipse(108,-23,6,4,0,0,7);c.fill();
  /* فم مبتسم فرحان */
  c.strokeStyle='#7c2d12';c.lineWidth=3;c.lineCap='round';
  c.beginPath();c.arc(88,-23,8,Math.PI*.15,Math.PI*.85);c.stroke();
  c.lineCap='butt';
  /* طماطم وخضار بجوار الحلة */
  c.fillStyle='#dc2626';c.strokeStyle='rgba(127,29,29,.9)';c.lineWidth=2;
  c.beginPath();c.arc(-104,56,13,0,7);c.fill();c.stroke();
  c.beginPath();c.arc(-80,62,11,0,7);c.fill();c.stroke();
  c.fillStyle='#16a34a';
  c.beginPath();c.ellipse(-104,43,8,4,0,0,7);c.fill();
  c.beginPath();c.ellipse(-80,51,7,3.4,0,0,7);c.fill();
  /* جزرة برتقالية */
  c.fillStyle='#f97316';
  c.beginPath();c.moveTo(-58,50);c.lineTo(-44,50);c.lineTo(-51,72);
  c.closePath();c.fill();
  c.strokeStyle='#16a34a';c.lineWidth=3.4;c.lineCap='round';
  c.beginPath();c.moveTo(-51,50);c.lineTo(-56,40);c.stroke();
  c.beginPath();c.moveTo(-51,50);c.lineTo(-46,40);c.stroke();
  c.lineCap='butt';
  /* بالونة كلام يلا نطبخ سوا من الصاحب */
  c.fillStyle='rgba(255,255,255,.96)';c.strokeStyle='rgba(80,7,36,.9)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-132,-142,220,42,14);c.fill();c.stroke();
  c.beginPath();c.moveTo(48,-100);c.lineTo(72,-66);c.lineTo(62,-100);c.closePath();
  c.fillStyle='rgba(255,255,255,.96)';c.fill();
  c.fillStyle='#500724';c.font='700 23px sans-serif';
  c.textAlign='center';c.textBaseline='middle';
  c.fillText('يلا نطبخ سوا!',-22,-120);
  /* نجوم وقلوب خفيفة حول الحلة */
  c.fillStyle='rgba(250,204,21,.95)';
  [[-112,-84],[36,-92]].forEach(function(s217){
   c.save();c.translate(s217[0],s217[1]);
   c.beginPath();
   for(var j217=0;j217<10;j217++){var b217=-Math.PI/2+j217*Math.PI/5;
    var q217=j217%2?4.4:10;
    if(j217===0)c.moveTo(Math.cos(b217)*q217,Math.sin(b217)*q217);
    else c.lineTo(Math.cos(b217)*q217,Math.sin(b217)*q217)}
   c.closePath();c.fill();c.restore()});
  c.fillStyle='rgba(244,114,182,.95)';
  c.save();c.translate(-104,-34);c.scale(.7,.7);
  c.beginPath();c.moveTo(0,8);
  c.bezierCurveTo(-14,-6,-4,-18,0,-8);
  c.bezierCurveTo(4,-18,14,-6,0,8);c.fill();c.restore();
  /* كفنا المفتوحة بأصابع واضحة تتمايل بإيقاع تقليب */
  finger(-12,6,-27,-9,9.6); /* إبهامنا */
  [[-17,-33],[-8,-42],[1,-43],[10,-37]].forEach(function(f){finger(f[0]*.75,-4,f[0],f[1],8.6)});
 }else if(kind==='plantfriend'){ /* ازرع مع صاحبك: صاحب بقميص زيتوني غامق يقف بجوار أصيص فخاري فيه تربة وشتلة خضراء ووردة ويمسك إبريق سقي يسقيها بقطرات ماء وبذور وأداة حفر وشمس صغيرة وبالونة يلا نزرع سوا وكف تتمايل بإيقاع سقي */
  /* ظل على الأرض */
  c.fillStyle='rgba(0,0,0,.18)';
  c.beginPath();c.ellipse(4,76,104,10,0,0,7);c.fill();
  /* شمس صغيرة بأشعة */
  c.strokeStyle='rgba(245,158,11,.95)';c.lineWidth=4;c.lineCap='round';
  for(var a218=0;a218<8;a218++){var b218=a218*Math.PI/4;
   c.beginPath();c.moveTo(-112+Math.cos(b218)*19,-72+Math.sin(b218)*19);
   c.lineTo(-112+Math.cos(b218)*26,-72+Math.sin(b218)*26);c.stroke()}
  c.lineCap='butt';
  c.fillStyle='#fbbf24';c.strokeStyle='rgba(217,119,6,.95)';c.lineWidth=2.6;
  c.beginPath();c.arc(-112,-72,15,0,7);c.fill();c.stroke();
  c.fillStyle='#92400e';
  c.beginPath();c.arc(-117,-75,2.2,0,7);c.fill();
  c.beginPath();c.arc(-107,-75,2.2,0,7);c.fill();
  c.strokeStyle='#92400e';c.lineWidth=2.2;c.lineCap='round';
  c.beginPath();c.arc(-112,-70,6,Math.PI*.15,Math.PI*.85);c.stroke();
  c.lineCap='butt';
  /* جسم الأصيص الفخاري */
  c.fillStyle='#b45309';c.strokeStyle='rgba(120,53,15,.95)';c.lineWidth=3;
  c.beginPath();c.moveTo(-82,30);c.lineTo(0,30);c.lineTo(-8,68);c.lineTo(-74,68);
  c.closePath();c.fill();c.stroke();
  /* لمعة على الأصيص */
  c.fillStyle='rgba(255,255,255,.28)';
  c.beginPath();c.roundRect(-72,38,13,24,6);c.fill();
  /* حافة الأصيص */
  c.fillStyle='#92400e';c.strokeStyle='rgba(120,53,15,.95)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-90,14,98,18,6);c.fill();c.stroke();
  /* التربة داخل الأصيص */
  c.fillStyle='#451a03';
  c.beginPath();c.ellipse(-41,16,44,8,0,0,7);c.fill();
  c.fillStyle='#78350f';
  [[-70,14],[-52,18],[-30,13],[-14,17]].forEach(function(s218){
   c.beginPath();c.ellipse(s218[0],s218[1],6,2.6,0,0,7);c.fill()});
  /* ساق الشتلة الخضراء */
  c.strokeStyle='#16a34a';c.lineWidth=6;c.lineCap='round';
  c.beginPath();c.moveTo(-41,16);c.quadraticCurveTo(-44,-2,-41,-16);c.stroke();
  c.lineCap='butt';
  /* أوراق الشتلة */
  c.fillStyle='#22c55e';c.strokeStyle='rgba(21,101,52,.9)';c.lineWidth=2;
  c.beginPath();c.ellipse(-58,-4,15,7,-.6,0,7);c.fill();c.stroke();
  c.beginPath();c.ellipse(-24,-9,15,7,.6,0,7);c.fill();c.stroke();
  c.fillStyle='#4ade80';
  c.beginPath();c.ellipse(-54,6,11,5,-.4,0,7);c.fill();
  c.beginPath();c.ellipse(-28,3,11,5,.4,0,7);c.fill();
  /* وردة وردية على قمة الشتلة */
  c.fillStyle='#ec4899';c.strokeStyle='rgba(157,23,77,.9)';c.lineWidth=2;
  for(var p218=0;p218<5;p218++){var q218=-Math.PI/2+p218*2*Math.PI/5;
   c.beginPath();c.arc(-41+Math.cos(q218)*9,-26+Math.sin(q218)*9,7.5,0,7);
   c.fill();c.stroke()}
  c.fillStyle='#facc15';
  c.beginPath();c.arc(-41,-26,6,0,7);c.fill();
  /* برعم صغير ثانٍ في التربة */
  c.strokeStyle='#16a34a';c.lineWidth=4;c.lineCap='round';
  c.beginPath();c.moveTo(-66,15);c.lineTo(-66,4);c.stroke();
  c.lineCap='butt';
  c.fillStyle='#4ade80';
  c.beginPath();c.ellipse(-73,2,8,4,-.6,0,7);c.fill();
  c.beginPath();c.ellipse(-59,2,8,4,.6,0,7);c.fill();
  /* إبريق السقي بيد الصاحب */
  c.fillStyle='#0e7490';c.strokeStyle='rgba(22,78,99,.95)';c.lineWidth=2.8;
  c.beginPath();c.roundRect(2,-14,36,32,7);c.fill();c.stroke();
  c.fillStyle='rgba(255,255,255,.3)';
  c.beginPath();c.roundRect(8,-8,9,20,4);c.fill();
  /* فتحة الإبريق العلوية */
  c.fillStyle='#164e63';
  c.beginPath();c.ellipse(20,-14,13,4.4,0,0,7);c.fill();
  /* يد الإبريق الخلفية */
  c.strokeStyle='#0e7490';c.lineWidth=7;c.lineCap='round';
  c.beginPath();c.arc(40,2,12,-Math.PI*.55,Math.PI*.55);c.stroke();
  c.lineCap='butt';
  /* بوز الإبريق المائل نحو الشتلة */
  c.fillStyle='#0e7490';c.strokeStyle='rgba(22,78,99,.95)';c.lineWidth=2.4;
  c.beginPath();c.moveTo(4,-8);c.lineTo(-30,4);c.lineTo(-24,13);c.lineTo(6,4);
  c.closePath();c.fill();c.stroke();
  /* رأس رشاش الإبريق */
  c.fillStyle='#155e75';
  c.beginPath();c.ellipse(-29,9,7,10,.7,0,7);c.fill();c.stroke();
  /* قطرات ماء زرقاء تسقط على الشتلة والتربة */
  c.fillStyle='rgba(56,189,248,.95)';
  [[-40,22],[-30,28],[-46,34],[-24,38],[-38,44],[-52,26]].forEach(function(d218){
   c.beginPath();c.moveTo(d218[0],d218[1]-6);
   c.quadraticCurveTo(d218[0]+4,d218[1]+2,d218[0],d218[1]+5);
   c.quadraticCurveTo(d218[0]-4,d218[1]+2,d218[0],d218[1]-6);c.fill()});
  /* جسم الصاحب: قميص زيتوني غامق على اليمين */
  c.fillStyle='#556b2f';c.strokeStyle='rgba(85,107,47,.95)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(56,-6,52,62,14);c.fill();c.stroke();
  /* ذراع الصاحب تمسك يد إبريق السقي */
  c.strokeStyle='#556b2f';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(64,8);c.lineTo(48,2);c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=11;
  c.beginPath();c.moveTo(48,2);c.lineTo(42,2);c.stroke();
  c.lineCap='butt';
  /* كف الصاحب قابضة على يد الإبريق */
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.2;
  c.beginPath();c.ellipse(44,2,10,10,-.3,0,7);c.fill();c.stroke();
  /* ذراع الصاحب الأخرى على خصره */
  c.strokeStyle='#556b2f';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(104,12);c.lineTo(96,36);c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=11;
  c.beginPath();c.moveTo(96,36);c.lineTo(84,44);c.stroke();
  c.lineCap='butt';
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.2;
  c.beginPath();c.ellipse(82,45,9,9,.3,0,7);c.fill();c.stroke();
  /* رأس الصاحب: بشرة طبيعية مصرية وشعر داكن */
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.4;
  c.beginPath();c.arc(88,-34,26,0,7);c.fill();c.stroke();
  c.fillStyle='#2b1a0e';
  c.beginPath();c.arc(88,-42,26,Math.PI*1.02,Math.PI*1.98);c.fill();
  /* عينان مفتوحتان فرحانتان */
  c.fillStyle='#ffffff';
  c.beginPath();c.ellipse(78,-34,6,7,0,0,7);c.fill();
  c.beginPath();c.ellipse(98,-34,6,7,0,0,7);c.fill();
  c.fillStyle='#1f2937';
  c.beginPath();c.arc(76,-32,3,0,7);c.fill();
  c.beginPath();c.arc(96,-32,3,0,7);c.fill();
  /* حاجبان مرفوعان فرحًا */
  c.strokeStyle='#1f2937';c.lineWidth=2.8;c.lineCap='round';
  c.beginPath();c.arc(78,-46,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.beginPath();c.arc(98,-46,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.lineCap='butt';
  /* خدان ورديان */
  c.fillStyle='rgba(244,114,182,.5)';
  c.beginPath();c.ellipse(68,-23,6,4,0,0,7);c.fill();
  c.beginPath();c.ellipse(108,-23,6,4,0,0,7);c.fill();
  /* فم مبتسم فرحان */
  c.strokeStyle='#7c2d12';c.lineWidth=3;c.lineCap='round';
  c.beginPath();c.arc(88,-23,8,Math.PI*.15,Math.PI*.85);c.stroke();
  c.lineCap='butt';
  /* أداة حفر صغيرة بجوار الأصيص */
  c.strokeStyle='#b45309';c.lineWidth=8;c.lineCap='round';
  c.beginPath();c.moveTo(-112,44);c.lineTo(-100,56);c.stroke();
  c.lineCap='butt';
  c.fillStyle='#9ca3af';c.strokeStyle='rgba(75,85,99,.95)';c.lineWidth=2.2;
  c.beginPath();c.moveTo(-102,54);c.lineTo(-84,62);c.lineTo(-98,72);
  c.closePath();c.fill();c.stroke();
  /* بذور صغيرة بجوار الأصيص */
  c.fillStyle='#78350f';
  [[-116,66],[-106,72],[-96,66],[-88,74]].forEach(function(s218){
   c.beginPath();c.ellipse(s218[0],s218[1],4.4,3,.6,0,7);c.fill()});
  /* بالونة كلام يلا نزرع سوا من الصاحب */
  c.fillStyle='rgba(255,255,255,.96)';c.strokeStyle='rgba(85,107,47,.9)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-132,-142,220,42,14);c.fill();c.stroke();
  c.beginPath();c.moveTo(48,-100);c.lineTo(72,-66);c.lineTo(62,-100);c.closePath();
  c.fillStyle='rgba(255,255,255,.96)';c.fill();
  c.fillStyle='#556b2f';c.font='700 23px sans-serif';
  c.textAlign='center';c.textBaseline='middle';
  c.fillText('يلا نزرع سوا!',-22,-120);
  /* نجوم وقلوب خفيفة حول الشتلة */
  c.fillStyle='rgba(250,204,21,.95)';
  [[-76,-58],[28,-80]].forEach(function(s218){
   c.save();c.translate(s218[0],s218[1]);
   c.beginPath();
   for(var j218=0;j218<10;j218++){var b218=-Math.PI/2+j218*Math.PI/5;
    var q218=j218%2?4.4:10;
    if(j218===0)c.moveTo(Math.cos(b218)*q218,Math.sin(b218)*q218);
    else c.lineTo(Math.cos(b218)*q218,Math.sin(b218)*q218)}
   c.closePath();c.fill();c.restore()});
  c.fillStyle='rgba(244,114,182,.95)';
  c.save();c.translate(-104,-28);c.scale(.7,.7);
  c.beginPath();c.moveTo(0,8);
  c.bezierCurveTo(-14,-6,-4,-18,0,-8);
  c.bezierCurveTo(4,-18,14,-6,0,8);c.fill();c.restore();
  /* كفنا المفتوحة بأصابع واضحة تتمايل بإيقاع سقي */
  finger(-12,6,-27,-10,9.6); /* إبهامنا */
  [[-17,-34],[-8,-43],[1,-44],[10,-38]].forEach(function(f){finger(f[0]*.75,-4,f[0],f[1],8.6)});
 }else if(kind==='studyfriend'){ /* ذاكر مع صاحبك: صاحب بقميص أخضر مزرق غامق بجوار مكتب عليه كتاب مفتوح وكراسة وقلم ومصباح مكتب مضيء وساعة منبه وبالونة يلا نذاكر سوا وكف تتمايل بإيقاع مذاكرة */
  /* ظل على الأرض */
  c.fillStyle='rgba(0,0,0,.18)';
  c.beginPath();c.ellipse(2,78,108,10,0,0,7);c.fill();
  /* سطح المكتب الخشبي */
  c.fillStyle='#92400e';c.strokeStyle='rgba(69,26,3,.95)';c.lineWidth=3;
  c.beginPath();c.roundRect(-118,34,150,14,5);c.fill();c.stroke();
  c.fillStyle='rgba(255,255,255,.22)';
  c.beginPath();c.roundRect(-112,37,138,4,2);c.fill();
  /* أرجل المكتب */
  c.fillStyle='#78350f';
  c.beginPath();c.roundRect(-110,48,11,28,3);c.fill();
  c.beginPath();c.roundRect(10,48,11,28,3);c.fill();
  /* درج المكتب بمقبض */
  c.fillStyle='#b45309';c.strokeStyle='rgba(69,26,3,.9)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(-104,52,52,20,4);c.fill();c.stroke();
  c.fillStyle='#facc15';
  c.beginPath();c.ellipse(-78,62,8,3.4,0,0,7);c.fill();
  /* الكتاب المفتوح على المكتب بصفحتين */
  c.fillStyle='#1d4ed8';c.strokeStyle='rgba(30,58,138,.95)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-96,6,88,30,5);c.fill();c.stroke();
  c.fillStyle='#fffbeb';
  c.beginPath();c.moveTo(-52,10);c.quadraticCurveTo(-72,4,-92,10);
  c.lineTo(-92,32);c.quadraticCurveTo(-72,26,-52,32);c.closePath();c.fill();
  c.beginPath();c.moveTo(-52,10);c.quadraticCurveTo(-32,4,-12,10);
  c.lineTo(-12,32);c.quadraticCurveTo(-32,26,-52,32);c.closePath();c.fill();
  /* كعب الكتاب الأوسط */
  c.strokeStyle='rgba(120,113,108,.9)';c.lineWidth=2.2;
  c.beginPath();c.moveTo(-52,10);c.lineTo(-52,32);c.stroke();
  /* سطور الكتاب */
  c.strokeStyle='rgba(87,83,78,.85)';c.lineWidth=2;c.lineCap='round';
  [[-86,15,-60,13],[-86,21,-60,19],[-86,27,-66,25],
   [-44,13,-18,15],[-44,19,-18,21],[-38,25,-18,27]].forEach(function(l219){
   c.beginPath();c.moveTo(l219[0],l219[1]);c.lineTo(l219[2],l219[3]);c.stroke()});
  c.lineCap='butt';
  /* نجمة ذهبية على صفحة الكتاب */
  c.fillStyle='rgba(250,204,21,.95)';
  c.save();c.translate(-30,15);c.scale(.55,.55);
  c.beginPath();
  for(var j219=0;j219<10;j219++){var b219=-Math.PI/2+j219*Math.PI/5;
   var q219=j219%2?4.4:10;
   if(j219===0)c.moveTo(Math.cos(b219)*q219,Math.sin(b219)*q219);
   else c.lineTo(Math.cos(b219)*q219,Math.sin(b219)*q219)}
  c.closePath();c.fill();c.restore();
  /* الكراسة المسطرة بجوار الكتاب */
  c.save();c.translate(2,20);c.rotate(.12);
  c.fillStyle='#f0fdf4';c.strokeStyle='rgba(22,101,52,.9)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(-20,-13,40,26,3);c.fill();c.stroke();
  c.strokeStyle='rgba(56,189,248,.8)';c.lineWidth=1.6;
  [-6,0,6].forEach(function(y219){
   c.beginPath();c.moveTo(-15,y219);c.lineTo(15,y219);c.stroke()});
  c.strokeStyle='rgba(244,114,182,.85)';
  c.beginPath();c.moveTo(-11,-11);c.lineTo(-11,11);c.stroke();
  c.restore();
  /* القلم فوق الكراسة */
  c.save();c.translate(14,8);c.rotate(.7);
  c.fillStyle='#dc2626';
  c.beginPath();c.roundRect(-4,-22,8,34,3);c.fill();
  c.fillStyle='#fde68a';
  c.beginPath();c.moveTo(-4,12);c.lineTo(4,12);c.lineTo(0,22);c.closePath();c.fill();
  c.fillStyle='#1f2937';
  c.beginPath();c.moveTo(-1.6,18);c.lineTo(1.6,18);c.lineTo(0,22);c.closePath();c.fill();
  c.fillStyle='#facc15';
  c.beginPath();c.roundRect(-4,-22,8,6,2);c.fill();
  c.restore();
  /* مصباح المكتب المضيء بهالة نور */
  c.fillStyle='rgba(253,224,71,.30)';
  c.beginPath();c.arc(-104,-38,34,0,7);c.fill();
  c.fillStyle='rgba(253,224,71,.45)';
  c.beginPath();c.arc(-104,-38,22,0,7);c.fill();
  /* قاعدة المصباح وذراعه */
  c.fillStyle='#334155';c.strokeStyle='rgba(15,23,42,.95)';c.lineWidth=2.4;
  c.beginPath();c.ellipse(-104,34,17,5,0,0,7);c.fill();c.stroke();
  c.strokeStyle='#334155';c.lineWidth=7;c.lineCap='round';
  c.beginPath();c.moveTo(-104,32);c.quadraticCurveTo(-118,2,-108,-22);c.stroke();
  c.lineCap='butt';
  /* غطاء المصباح المخروطي */
  c.fillStyle='#f59e0b';c.strokeStyle='rgba(146,64,14,.95)';c.lineWidth=2.6;
  c.beginPath();c.moveTo(-124,-24);c.lineTo(-84,-24);c.lineTo(-94,-48);
  c.lineTo(-114,-48);c.closePath();c.fill();c.stroke();
  /* لمبة المصباح المضيئة */
  c.fillStyle='#fef08a';
  c.beginPath();c.arc(-104,-24,8,0,7);c.fill();
  c.fillStyle='#ffffff';
  c.beginPath();c.arc(-107,-27,2.6,0,7);c.fill();
  /* أشعة نور صغيرة من المصباح */
  c.strokeStyle='rgba(245,158,11,.95)';c.lineWidth=3.4;c.lineCap='round';
  [[-132,-44,-140,-52],[-104,-58,-104,-68],[-76,-44,-68,-52]].forEach(function(r219){
   c.beginPath();c.moveTo(r219[0],r219[1]);c.lineTo(r219[2],r219[3]);c.stroke()});
  c.lineCap='butt';
  /* ساعة المنبه على المكتب */
  c.fillStyle='#0ea5e9';c.strokeStyle='rgba(7,89,133,.95)';c.lineWidth=2.6;
  c.beginPath();c.arc(-24,-14,15,0,7);c.fill();c.stroke();
  c.fillStyle='#ffffff';
  c.beginPath();c.arc(-24,-14,11.5,0,7);c.fill();
  /* أجراس المنبه وأرجله */
  c.fillStyle='#facc15';c.strokeStyle='rgba(161,98,7,.9)';c.lineWidth=2;
  c.beginPath();c.ellipse(-36,-27,7,4.6,-.6,0,7);c.fill();c.stroke();
  c.beginPath();c.ellipse(-12,-27,7,4.6,.6,0,7);c.fill();c.stroke();
  c.strokeStyle='#334155';c.lineWidth=3.4;c.lineCap='round';
  c.beginPath();c.moveTo(-33,-2);c.lineTo(-36,4);c.stroke();
  c.beginPath();c.moveTo(-15,-2);c.lineTo(-12,4);c.stroke();
  c.lineCap='butt';
  /* عقارب الساعة */
  c.strokeStyle='#1f2937';c.lineWidth=2.6;c.lineCap='round';
  c.beginPath();c.moveTo(-24,-14);c.lineTo(-24,-22);c.stroke();
  c.beginPath();c.moveTo(-24,-14);c.lineTo(-18,-11);c.stroke();
  c.lineCap='butt';
  c.fillStyle='#dc2626';
  c.beginPath();c.arc(-24,-14,2.2,0,7);c.fill();
  /* جسم الصاحب: قميص أخضر مزرق غامق على اليمين */
  c.fillStyle='#115e59';c.strokeStyle='rgba(17,94,89,.95)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(56,-6,52,62,14);c.fill();c.stroke();
  /* ذراع الصاحب تشير إلى الكتاب المفتوح */
  c.strokeStyle='#115e59';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(64,8);c.lineTo(34,16);c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=11;
  c.beginPath();c.moveTo(34,16);c.lineTo(22,18);c.stroke();
  c.lineCap='butt';
  /* كف الصاحب مفتوحة فوق المكتب */
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.2;
  c.beginPath();c.ellipse(18,19,10,9,-.3,0,7);c.fill();c.stroke();
  /* ذراع الصاحب الأخرى على خصره */
  c.strokeStyle='#115e59';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(104,12);c.lineTo(96,36);c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=11;
  c.beginPath();c.moveTo(96,36);c.lineTo(84,44);c.stroke();
  c.lineCap='butt';
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.2;
  c.beginPath();c.ellipse(82,45,9,9,.3,0,7);c.fill();c.stroke();
  /* رأس الصاحب: بشرة طبيعية مصرية وشعر داكن */
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.4;
  c.beginPath();c.arc(88,-34,26,0,7);c.fill();c.stroke();
  c.fillStyle='#2b1a0e';
  c.beginPath();c.arc(88,-42,26,Math.PI*1.02,Math.PI*1.98);c.fill();
  /* عينان مفتوحتان فرحانتان تنظرن للكتاب */
  c.fillStyle='#ffffff';
  c.beginPath();c.ellipse(78,-34,6,7,0,0,7);c.fill();
  c.beginPath();c.ellipse(98,-34,6,7,0,0,7);c.fill();
  c.fillStyle='#1f2937';
  c.beginPath();c.arc(76,-32,3,0,7);c.fill();
  c.beginPath();c.arc(96,-32,3,0,7);c.fill();
  /* حاجبان مرفوعان فرحًا */
  c.strokeStyle='#1f2937';c.lineWidth=2.8;c.lineCap='round';
  c.beginPath();c.arc(78,-46,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.beginPath();c.arc(98,-46,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.lineCap='butt';
  /* خدان ورديان */
  c.fillStyle='rgba(244,114,182,.5)';
  c.beginPath();c.ellipse(68,-23,6,4,0,0,7);c.fill();
  c.beginPath();c.ellipse(108,-23,6,4,0,0,7);c.fill();
  /* فم مبتسم فرحان */
  c.strokeStyle='#7c2d12';c.lineWidth=3;c.lineCap='round';
  c.beginPath();c.arc(88,-23,8,Math.PI*.15,Math.PI*.85);c.stroke();
  c.lineCap='butt';
  /* بالونة كلام يلا نذاكر سوا من الصاحب */
  c.fillStyle='rgba(255,255,255,.96)';c.strokeStyle='rgba(17,94,89,.9)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-132,-142,220,42,14);c.fill();c.stroke();
  c.beginPath();c.moveTo(48,-100);c.lineTo(72,-66);c.lineTo(62,-100);c.closePath();
  c.fillStyle='rgba(255,255,255,.96)';c.fill();
  c.fillStyle='#115e59';c.font='700 23px sans-serif';
  c.textAlign='center';c.textBaseline='middle';
  c.fillText('يلا نذاكر سوا!',-22,-120);
  /* نجوم وقلوب خفيفة حول المكتب */
  c.fillStyle='rgba(250,204,21,.95)';
  [[-58,-72],[30,-84]].forEach(function(s219){
   c.save();c.translate(s219[0],s219[1]);
   c.beginPath();
   for(var j219=0;j219<10;j219++){var b219=-Math.PI/2+j219*Math.PI/5;
    var q219=j219%2?4.4:10;
    if(j219===0)c.moveTo(Math.cos(b219)*q219,Math.sin(b219)*q219);
    else c.lineTo(Math.cos(b219)*q219,Math.sin(b219)*q219)}
   c.closePath();c.fill();c.restore()});
  c.fillStyle='rgba(244,114,182,.95)';
  c.save();c.translate(-118,-84);c.scale(.7,.7);
  c.beginPath();c.moveTo(0,8);
  c.bezierCurveTo(-14,-6,-4,-18,0,-8);
  c.bezierCurveTo(4,-18,14,-6,0,8);c.fill();c.restore();
  /* كفنا المفتوحة بأصابع واضحة تتمايل بإيقاع مذاكرة */
  finger(-12,6,-27,-11,9.6); /* إبهامنا */
  [[-17,-35],[-8,-44],[1,-45],[10,-39]].forEach(function(f){finger(f[0]*.75,-4,f[0],f[1],8.6)});
 }else if(kind==='bikefriend'){ /* اركب عجلة مع صاحبك: صاحب بقميص وردي غامق وخوذة صفراء بجوار عجلة بسلة ورد وطريق وشمس وبالونة يلا نركب عجلة وكف تتمايل بإيقاع بدال */
  /* ظل على الأرض وطريق بخطوط متقطعة */
  c.fillStyle='rgba(0,0,0,.18)';
  c.beginPath();c.ellipse(-6,82,122,10,0,0,7);c.fill();
  c.fillStyle='rgba(71,85,105,.85)';
  c.beginPath();c.roundRect(-138,70,276,15,7);c.fill();
  c.fillStyle='#fde68a';
  [-118,-78,-38,2,42,82].forEach(function(x220){
   c.beginPath();c.roundRect(x220,76,24,4,2);c.fill()});
  /* شمس صغيرة بوجه فرحان */
  c.fillStyle='rgba(253,224,71,.35)';
  c.beginPath();c.arc(-118,-66,30,0,7);c.fill();
  c.strokeStyle='#f59e0b';c.lineWidth=4;c.lineCap='round';
  [[-118,-104,-118,-96],[-146,-92,-140,-86],[-90,-92,-96,-86],
   [-152,-66,-144,-66],[-84,-66,-92,-66]].forEach(function(r220){
   c.beginPath();c.moveTo(r220[0],r220[1]);c.lineTo(r220[2],r220[3]);c.stroke()});
  c.lineCap='butt';
  c.fillStyle='#facc15';c.strokeStyle='rgba(161,98,7,.9)';c.lineWidth=2.6;
  c.beginPath();c.arc(-118,-66,21,0,7);c.fill();c.stroke();
  c.fillStyle='#1f2937';
  c.beginPath();c.arc(-125,-69,2.6,0,7);c.fill();
  c.beginPath();c.arc(-111,-69,2.6,0,7);c.fill();
  c.strokeStyle='#7c2d12';c.lineWidth=2.6;c.lineCap='round';
  c.beginPath();c.arc(-118,-62,7,Math.PI*.15,Math.PI*.85);c.stroke();
  c.lineCap='butt';
  /* عجلتا العجلة بسلوك */
  [[-86,42],[6,42]].forEach(function(w220){
   c.strokeStyle='#1f2937';c.lineWidth=6;
   c.beginPath();c.arc(w220[0],w220[1],27,0,7);c.stroke();
   c.strokeStyle='rgba(148,163,184,.95)';c.lineWidth=2;
   for(var s220=0;s220<6;s220++){var a220=s220*Math.PI/3;
    c.beginPath();c.moveTo(w220[0],w220[1]);
    c.lineTo(w220[0]+Math.cos(a220)*24,w220[1]+Math.sin(a220)*24);c.stroke()}
   c.fillStyle='#dc2626';
   c.beginPath();c.arc(w220[0],w220[1],5,0,7);c.fill()});
  /* هيكل العجلة الأحمر */
  c.strokeStyle='#dc2626';c.lineWidth=7;c.lineCap='round';
  c.beginPath();c.moveTo(-86,42);c.lineTo(-52,8);c.stroke();
  c.beginPath();c.moveTo(-52,8);c.lineTo(-6,6);c.stroke();
  c.beginPath();c.moveTo(-6,6);c.lineTo(6,42);c.stroke();
  c.beginPath();c.moveTo(-52,8);c.lineTo(-40,42);c.stroke();
  c.beginPath();c.moveTo(-40,42);c.lineTo(-6,6);c.stroke();
  c.lineCap='butt';
  /* بدال وترس */
  c.strokeStyle='#334155';c.lineWidth=3.4;
  c.beginPath();c.arc(-40,42,10,0,7);c.stroke();
  c.lineWidth=4;c.lineCap='round';
  c.beginPath();c.moveTo(-40,42);c.lineTo(-30,52);c.stroke();
  c.beginPath();c.moveTo(-40,42);c.lineTo(-50,32);c.stroke();
  c.lineCap='butt';
  c.fillStyle='#1f2937';
  c.beginPath();c.roundRect(-38,50,16,5,2);c.fill();
  c.beginPath();c.roundRect(-58,27,16,5,2);c.fill();
  /* مقعد العجلة */
  c.strokeStyle='#334155';c.lineWidth=5;c.lineCap='round';
  c.beginPath();c.moveTo(-52,8);c.lineTo(-54,-2);c.stroke();
  c.lineCap='butt';
  c.fillStyle='#78350f';
  c.beginPath();c.ellipse(-55,-5,15,6,-.08,0,7);c.fill();
  /* جيدون العجلة بمقبضين */
  c.strokeStyle='#334155';c.lineWidth=5;c.lineCap='round';
  c.beginPath();c.moveTo(-6,6);c.lineTo(-2,-10);c.stroke();
  c.beginPath();c.moveTo(-14,-13);c.quadraticCurveTo(-2,-19,10,-13);c.stroke();
  c.lineCap='butt';
  c.fillStyle='#1f2937';
  c.beginPath();c.ellipse(-15,-13,6,4,-.4,0,7);c.fill();
  c.beginPath();c.ellipse(11,-13,6,4,.4,0,7);c.fill();
  /* جرس ذهبي على الجيدون */
  c.fillStyle='#facc15';c.strokeStyle='rgba(161,98,7,.9)';c.lineWidth=2;
  c.beginPath();c.arc(-2,-19,6,Math.PI,0);c.fill();c.stroke();
  /* سلة أمامية فيها ورد */
  c.fillStyle='#b45309';c.strokeStyle='rgba(120,53,15,.95)';c.lineWidth=2.6;
  c.beginPath();c.moveTo(16,-8);c.lineTo(52,-8);c.lineTo(46,20);
  c.lineTo(22,20);c.closePath();c.fill();c.stroke();
  c.strokeStyle='rgba(120,53,15,.8)';c.lineWidth=2;
  c.beginPath();c.moveTo(19,2);c.lineTo(49,2);c.stroke();
  c.beginPath();c.moveTo(21,11);c.lineTo(47,11);c.stroke();
  /* ورد في السلة */
  [[24,-14,'#f472b6'],[34,-19,'#ef4444'],[44,-14,'#facc15']].forEach(function(f220){
   c.fillStyle=f220[2];
   for(var p220=0;p220<5;p220++){var q220=p220*Math.PI*2/5;
    c.beginPath();c.arc(f220[0]+Math.cos(q220)*5,f220[1]+Math.sin(q220)*5,4.4,0,7);c.fill()}
   c.fillStyle='#fff7ed';
   c.beginPath();c.arc(f220[0],f220[1],3,0,7);c.fill()});
  c.fillStyle='#16a34a';
  c.beginPath();c.ellipse(29,-9,7,3.4,-.5,0,7);c.fill();
  c.beginPath();c.ellipse(40,-9,7,3.4,.5,0,7);c.fill();
  /* جسم الصاحب: قميص وردي غامق على اليمين */
  c.fillStyle='#9d174d';c.strokeStyle='rgba(157,23,77,.95)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(66,-6,52,62,14);c.fill();c.stroke();
  /* ذراع الصاحب تمسك الجيدون */
  c.strokeStyle='#9d174d';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(74,8);c.lineTo(38,-2);c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=11;
  c.beginPath();c.moveTo(38,-2);c.lineTo(16,-9);c.stroke();
  c.lineCap='butt';
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.2;
  c.beginPath();c.ellipse(13,-10,10,9,-.3,0,7);c.fill();c.stroke();
  /* ذراع الصاحب الأخرى مرفوعة فرحًا */
  c.strokeStyle='#9d174d';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(114,10);c.lineTo(126,-18);c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=11;
  c.beginPath();c.moveTo(126,-18);c.lineTo(130,-34);c.stroke();
  c.lineCap='butt';
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.2;
  c.beginPath();c.ellipse(131,-38,9,10,.2,0,7);c.fill();c.stroke();
  /* رأس الصاحب: بشرة طبيعية مصرية وشعر داكن */
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.4;
  c.beginPath();c.arc(94,-34,26,0,7);c.fill();c.stroke();
  c.fillStyle='#2b1a0e';
  c.beginPath();c.arc(94,-40,26,Math.PI*1.05,Math.PI*1.95);c.fill();
  /* خوذة صفراء فوق الرأس بحزام */
  c.fillStyle='#facc15';c.strokeStyle='rgba(161,98,7,.95)';c.lineWidth=2.6;
  c.beginPath();c.arc(94,-38,28,Math.PI*1.02,Math.PI*1.98);c.closePath();c.fill();c.stroke();
  c.fillStyle='#f59e0b';
  c.beginPath();c.roundRect(66,-41,56,7,3);c.fill();
  c.strokeStyle='#334155';c.lineWidth=3;c.lineCap='round';
  c.beginPath();c.moveTo(74,-34);c.lineTo(86,-14);c.stroke();
  c.lineCap='butt';
  c.fillStyle='#dc2626';
  c.beginPath();c.arc(94,-63,4.4,0,7);c.fill();
  /* عينان مفتوحتان فرحانتان */
  c.fillStyle='#ffffff';
  c.beginPath();c.ellipse(84,-32,6,7,0,0,7);c.fill();
  c.beginPath();c.ellipse(104,-32,6,7,0,0,7);c.fill();
  c.fillStyle='#1f2937';
  c.beginPath();c.arc(82,-30,3,0,7);c.fill();
  c.beginPath();c.arc(102,-30,3,0,7);c.fill();
  /* حاجبان مرفوعان فرحًا */
  c.strokeStyle='#1f2937';c.lineWidth=2.8;c.lineCap='round';
  c.beginPath();c.arc(84,-44,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.beginPath();c.arc(104,-44,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.lineCap='butt';
  /* خدان ورديان */
  c.fillStyle='rgba(244,114,182,.5)';
  c.beginPath();c.ellipse(74,-21,6,4,0,0,7);c.fill();
  c.beginPath();c.ellipse(114,-21,6,4,0,0,7);c.fill();
  /* فم مبتسم فرحان */
  c.strokeStyle='#7c2d12';c.lineWidth=3;c.lineCap='round';
  c.beginPath();c.arc(94,-21,8,Math.PI*.15,Math.PI*.85);c.stroke();
  c.lineCap='butt';
  /* بالونة كلام يلا نركب عجلة من الصاحب */
  c.fillStyle='rgba(255,255,255,.96)';c.strokeStyle='rgba(157,23,77,.9)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-128,-142,228,42,14);c.fill();c.stroke();
  c.beginPath();c.moveTo(52,-100);c.lineTo(78,-68);c.lineTo(66,-100);c.closePath();
  c.fillStyle='rgba(255,255,255,.96)';c.fill();
  c.fillStyle='#9d174d';c.font='700 23px sans-serif';
  c.textAlign='center';c.textBaseline='middle';
  c.fillText('يلا نركب عجلة!',-14,-120);
  /* نجوم وقلوب خفيفة حول العجلة */
  c.fillStyle='rgba(250,204,21,.95)';
  [[-52,-78],[36,-88]].forEach(function(s220){
   c.save();c.translate(s220[0],s220[1]);
   c.beginPath();
   for(var j220=0;j220<10;j220++){var b220=-Math.PI/2+j220*Math.PI/5;
    var q220=j220%2?4.4:10;
    if(j220===0)c.moveTo(Math.cos(b220)*q220,Math.sin(b220)*q220);
    else c.lineTo(Math.cos(b220)*q220,Math.sin(b220)*q220)}
   c.closePath();c.fill();c.restore()});
  c.fillStyle='rgba(244,114,182,.95)';
  c.save();c.translate(-104,-108);c.scale(.7,.7);
  c.beginPath();c.moveTo(0,8);
  c.bezierCurveTo(-14,-6,-4,-18,0,-8);
  c.bezierCurveTo(4,-18,14,-6,0,8);c.fill();c.restore();
  /* كفنا المفتوحة بأصابع واضحة تتمايل بإيقاع بدال */
  finger(-12,6,-27,-12,9.6); /* إبهامنا */
  [[-17,-36],[-8,-45],[1,-46],[10,-40]].forEach(function(f){finger(f[0]*.75,-4,f[0],f[1],8.6)});
 }else if(kind==='swimfriend'){ /* اسبح مع صاحبك: صاحب بقميص سماوي غامق وقبعة سباحة ونظارة على جبهته يعوم بعوامة مخططة في مسبح بموجات وشمس وكرة شاطئ وبالونة يلا نعوم سوا وكف تتمايل بإيقاع سباحة */
  /* ظل على الأرض */
  c.fillStyle='rgba(0,0,0,.18)';
  c.beginPath();c.ellipse(0,86,128,10,0,0,7);c.fill();
  /* شمس صغيرة بوجه فرحان */
  c.fillStyle='rgba(253,224,71,.35)';
  c.beginPath();c.arc(-118,-66,30,0,7);c.fill();
  c.strokeStyle='#f59e0b';c.lineWidth=4;c.lineCap='round';
  [[-118,-104,-118,-96],[-146,-92,-140,-86],[-90,-92,-96,-86],
   [-152,-66,-144,-66],[-84,-66,-92,-66]].forEach(function(r221){
   c.beginPath();c.moveTo(r221[0],r221[1]);c.lineTo(r221[2],r221[3]);c.stroke()});
  c.lineCap='butt';
  c.fillStyle='#facc15';c.strokeStyle='rgba(161,98,7,.9)';c.lineWidth=2.6;
  c.beginPath();c.arc(-118,-66,21,0,7);c.fill();c.stroke();
  c.fillStyle='#1f2937';
  c.beginPath();c.arc(-125,-69,2.6,0,7);c.fill();
  c.beginPath();c.arc(-111,-69,2.6,0,7);c.fill();
  c.strokeStyle='#7c2d12';c.lineWidth=2.6;c.lineCap='round';
  c.beginPath();c.arc(-118,-62,7,Math.PI*.15,Math.PI*.85);c.stroke();
  c.lineCap='butt';
  /* ماء المسبح الأزرق */
  c.fillStyle='rgba(56,189,248,.92)';c.strokeStyle='rgba(3,105,161,.95)';c.lineWidth=3;
  c.beginPath();c.roundRect(-140,34,280,52,16);c.fill();c.stroke();
  /* موجات بيضاء على سطح الماء */
  c.strokeStyle='rgba(255,255,255,.95)';c.lineWidth=3.4;c.lineCap='round';
  [[-126,52],[-84,64],[-30,54],[26,66],[82,54],[112,68]].forEach(function(w221){
   c.beginPath();c.moveTo(w221[0],w221[1]);
   c.quadraticCurveTo(w221[0]+9,w221[1]-7,w221[0]+18,w221[1]);
   c.quadraticCurveTo(w221[0]+27,w221[1]+7,w221[0]+36,w221[1]);c.stroke()});
  c.lineCap='butt';
  /* كرة شاطئ ملونة تطفو على الماء */
  c.save();c.beginPath();c.arc(-96,26,22,0,7);c.clip();
  c.fillStyle='#ffffff';c.fillRect(-120,2,48,48);
  c.fillStyle='#ef4444';
  c.beginPath();c.moveTo(-96,26);c.arc(-96,26,24,-2.4,-1.2);c.closePath();c.fill();
  c.fillStyle='#facc15';
  c.beginPath();c.moveTo(-96,26);c.arc(-96,26,24,-.2,1.0);c.closePath();c.fill();
  c.fillStyle='#38bdf8';
  c.beginPath();c.moveTo(-96,26);c.arc(-96,26,24,1.8,3.0);c.closePath();c.fill();
  c.restore();
  c.strokeStyle='rgba(30,41,59,.85)';c.lineWidth=2.6;
  c.beginPath();c.arc(-96,26,22,0,7);c.stroke();
  c.fillStyle='#ffffff';
  c.beginPath();c.arc(-96,26,4.4,0,7);c.fill();
  /* جسم الصاحب: قميص سماوي غامق يطل من الماء */
  c.fillStyle='#0c4a6e';c.strokeStyle='rgba(12,74,110,.95)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(58,-2,56,48,14);c.fill();c.stroke();
  /* عوامة مخططة حول وسط الصاحب */
  c.fillStyle='#f472b6';c.strokeStyle='rgba(157,23,77,.95)';c.lineWidth=2.8;
  c.beginPath();c.ellipse(86,40,52,17,0,0,7);c.fill();c.stroke();
  c.fillStyle='#ffffff';
  [-38,-14,12,36].forEach(function(x221){
   c.beginPath();c.ellipse(86+x221,40,8,15,0,0,7);c.fill()});
  c.strokeStyle='rgba(157,23,77,.7)';c.lineWidth=2;
  c.beginPath();c.ellipse(86,40,52,17,0,0,7);c.stroke();
  /* ذراع الصاحب تلوّح فرحًا */
  c.strokeStyle='#0c4a6e';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(110,8);c.lineTo(126,-20);c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=11;
  c.beginPath();c.moveTo(126,-20);c.lineTo(130,-36);c.stroke();
  c.lineCap='butt';
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.2;
  c.beginPath();c.ellipse(131,-40,9,10,.2,0,7);c.fill();c.stroke();
  /* ذراع الصاحب الأخرى تطرطش الماء */
  c.strokeStyle='#0c4a6e';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(62,10);c.lineTo(38,24);c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=11;
  c.beginPath();c.moveTo(38,24);c.lineTo(24,36);c.stroke();
  c.lineCap='butt';
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.2;
  c.beginPath();c.ellipse(21,39,10,9,-.3,0,7);c.fill();c.stroke();
  /* قطرات ماء متطايرة من الطرطشة */
  c.fillStyle='rgba(125,211,252,.95)';
  [[8,22,4.4],[18,12,3.6],[30,18,3],[2,34,3.4],[40,30,2.8]].forEach(function(d221){
   c.beginPath();c.moveTo(d221[0],d221[1]-d221[2]*1.8);
   c.quadraticCurveTo(d221[0]+d221[2],d221[1],d221[0],d221[1]+d221[2]);
   c.quadraticCurveTo(d221[0]-d221[2],d221[1],d221[0],d221[1]-d221[2]*1.8);c.fill()});
  /* رأس الصاحب: بشرة طبيعية مصرية وشعر داكن */
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.4;
  c.beginPath();c.arc(86,-30,26,0,7);c.fill();c.stroke();
  c.fillStyle='#2b1a0e';
  c.beginPath();c.arc(86,-36,26,Math.PI*1.05,Math.PI*1.95);c.fill();
  /* قبعة سباحة حمراء فوق الرأس */
  c.fillStyle='#dc2626';c.strokeStyle='rgba(127,29,29,.95)';c.lineWidth=2.6;
  c.beginPath();c.arc(86,-34,28,Math.PI*1.02,Math.PI*1.98);c.closePath();c.fill();c.stroke();
  c.fillStyle='#ffffff';
  c.beginPath();c.roundRect(58,-37,56,6,3);c.fill();
  /* نظارة سباحة على الجبهة */
  c.fillStyle='rgba(125,211,252,.9)';c.strokeStyle='rgba(3,105,161,.95)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(64,-48,20,13,6);c.fill();c.stroke();
  c.beginPath();c.roundRect(88,-48,20,13,6);c.fill();c.stroke();
  c.strokeStyle='#0369a1';c.lineWidth=3.4;
  c.beginPath();c.moveTo(84,-42);c.lineTo(88,-42);c.stroke();
  /* عينان مفتوحتان فرحانتان */
  c.fillStyle='#ffffff';
  c.beginPath();c.ellipse(76,-28,6,7,0,0,7);c.fill();
  c.beginPath();c.ellipse(96,-28,6,7,0,0,7);c.fill();
  c.fillStyle='#1f2937';
  c.beginPath();c.arc(74,-26,3,0,7);c.fill();
  c.beginPath();c.arc(94,-26,3,0,7);c.fill();
  /* حاجبان مرفوعان فرحًا */
  c.strokeStyle='#1f2937';c.lineWidth=2.8;c.lineCap='round';
  c.beginPath();c.arc(76,-40,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.beginPath();c.arc(96,-40,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.lineCap='butt';
  /* خدان ورديان */
  c.fillStyle='rgba(244,114,182,.5)';
  c.beginPath();c.ellipse(66,-17,6,4,0,0,7);c.fill();
  c.beginPath();c.ellipse(106,-17,6,4,0,0,7);c.fill();
  /* فم مبتسم فرحان */
  c.strokeStyle='#7c2d12';c.lineWidth=3;c.lineCap='round';
  c.beginPath();c.arc(86,-17,8,Math.PI*.15,Math.PI*.85);c.stroke();
  c.lineCap='butt';
  /* بالونة كلام يلا نعوم سوا من الصاحب */
  c.fillStyle='rgba(255,255,255,.96)';c.strokeStyle='rgba(12,74,110,.9)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-128,-142,228,42,14);c.fill();c.stroke();
  c.beginPath();c.moveTo(44,-100);c.lineTo(70,-64);c.lineTo(58,-100);c.closePath();
  c.fillStyle='rgba(255,255,255,.96)';c.fill();
  c.fillStyle='#0c4a6e';c.font='700 23px sans-serif';
  c.textAlign='center';c.textBaseline='middle';
  c.fillText('يلا نعوم سوا!',-14,-120);
  /* نجوم وقلوب خفيفة حول المسبح */
  c.fillStyle='rgba(250,204,21,.95)';
  [[-52,-78],[30,-88]].forEach(function(s221){
   c.save();c.translate(s221[0],s221[1]);
   c.beginPath();
   for(var j221=0;j221<10;j221++){var b221=-Math.PI/2+j221*Math.PI/5;
    var q221=j221%2?4.4:10;
    if(j221===0)c.moveTo(Math.cos(b221)*q221,Math.sin(b221)*q221);
    else c.lineTo(Math.cos(b221)*q221,Math.sin(b221)*q221)}
   c.closePath();c.fill();c.restore()});
  c.fillStyle='rgba(244,114,182,.95)';
  c.save();c.translate(-104,-108);c.scale(.7,.7);
  c.beginPath();c.moveTo(0,8);
  c.bezierCurveTo(-14,-6,-4,-18,0,-8);
  c.bezierCurveTo(4,-18,14,-6,0,8);c.fill();c.restore();
  /* كفنا المفتوحة بأصابع واضحة تتمايل بإيقاع سباحة */
  finger(-12,6,-27,-12,9.6); /* إبهامنا */
  [[-17,-36],[-8,-45],[1,-46],[10,-40]].forEach(function(f){finger(f[0]*.75,-4,f[0],f[1],8.6)});
 }else if(kind==='chessfriend'){ /* العب شطرنج مع صاحبك: صاحب بقميص أخضر ليموني غامق بجوار رقعة شطرنج بمربعات وقطع ملك ووزير وحصان يحرّك قطعة وبالونة دورك يا بطل وكف تتمايل بإيقاع تفكير */
  /* ظل على الأرض */
  c.fillStyle='rgba(0,0,0,.18)';
  c.beginPath();c.ellipse(0,94,132,10,0,0,7);c.fill();
  /* جسم الصاحب: قميص أخضر ليموني غامق */
  c.fillStyle='#4d7c0f';c.strokeStyle='rgba(54,83,20,.95)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(58,-2,56,92,14);c.fill();c.stroke();
  /* ياقة القميص */
  c.fillStyle='#ecfccb';
  c.beginPath();c.moveTo(72,-2);c.lineTo(86,14);c.lineTo(100,-2);c.closePath();c.fill();
  /* إطار الرقعة الخشبي */
  c.fillStyle='#92400e';c.strokeStyle='rgba(69,26,3,.95)';c.lineWidth=3;
  c.beginPath();c.roundRect(-144,-2,176,98,10);c.fill();c.stroke();
  /* مربعات الرقعة الفاتحة والغامقة */
  for(var r222=0;r222<8;r222++)for(var q222=0;q222<8;q222++){
   c.fillStyle=(r222+q222)%2?'#b45309':'#fde68a';
   c.fillRect(-136+q222*19.5,6+r222*10.5,19.5,10.5)}
  c.strokeStyle='rgba(69,26,3,.8)';c.lineWidth=2;
  c.strokeRect(-136,6,156,84);
  /* قطع سوداء: ملك ووزير وحصان وبيادق */
  c.textAlign='center';c.textBaseline='middle';
  c.font='700 27px sans-serif';c.fillStyle='#1f2937';
  c.fillText('♚',-116,18);c.fillText('♛',-77,18);c.fillText('♞',-38,18);
  c.font='700 20px sans-serif';
  c.fillText('♟',-97,39);c.fillText('♟',-58,39);c.fillText('♟',-19,39);
  /* قطع بيضاء: ملك ووزير وحصان وبيادق */
  c.font='700 27px sans-serif';c.fillStyle='#ffffff';
  c.strokeStyle='rgba(31,41,55,.9)';c.lineWidth=1.2;
  c.fillText('♔',-116,79);c.strokeText('♔',-116,79);
  c.fillText('♕',-77,79);c.strokeText('♕',-77,79);
  c.font='700 20px sans-serif';
  c.fillText('♙',-97,58);c.strokeText('♙',-97,58);
  c.fillText('♙',-58,58);c.strokeText('♙',-58,58);
  /* ذراع الصاحب تمتد تحرّك قطعة بيضاء على الرقعة */
  c.strokeStyle='#4d7c0f';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(62,22);c.lineTo(34,42);c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=11;
  c.beginPath();c.moveTo(34,42);c.lineTo(16,52);c.stroke();
  c.lineCap='butt';
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.2;
  c.beginPath();c.ellipse(13,54,10,9,-.3,0,7);c.fill();c.stroke();
  /* الحصان الأبيض الذي يحرّكه الصاحب */
  c.font='700 27px sans-serif';c.fillStyle='#ffffff';
  c.strokeStyle='rgba(31,41,55,.9)';c.lineWidth=1.2;
  c.fillText('♘',-2,66);c.strokeText('♘',-2,66);
  /* ذراع الصاحب الأخرى مرفوعة فرحًا */
  c.strokeStyle='#4d7c0f';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(110,10);c.lineTo(126,-18);c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=11;
  c.beginPath();c.moveTo(126,-18);c.lineTo(130,-34);c.stroke();
  c.lineCap='butt';
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.2;
  c.beginPath();c.ellipse(131,-38,9,10,.2,0,7);c.fill();c.stroke();
  /* رأس الصاحب: بشرة طبيعية مصرية وشعر داكن */
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.4;
  c.beginPath();c.arc(86,-30,26,0,7);c.fill();c.stroke();
  c.fillStyle='#2b1a0e';
  c.beginPath();c.arc(86,-36,26,Math.PI*1.05,Math.PI*1.95);c.fill();
  /* عينان مفتوحتان فرحانتان */
  c.fillStyle='#ffffff';
  c.beginPath();c.ellipse(76,-28,6,7,0,0,7);c.fill();
  c.beginPath();c.ellipse(96,-28,6,7,0,0,7);c.fill();
  c.fillStyle='#1f2937';
  c.beginPath();c.arc(74,-26,3,0,7);c.fill();
  c.beginPath();c.arc(94,-26,3,0,7);c.fill();
  /* حاجبان مرفوعان فرحًا */
  c.strokeStyle='#1f2937';c.lineWidth=2.8;c.lineCap='round';
  c.beginPath();c.arc(76,-40,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.beginPath();c.arc(96,-40,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.lineCap='butt';
  /* خدان ورديان */
  c.fillStyle='rgba(244,114,182,.5)';
  c.beginPath();c.ellipse(66,-17,6,4,0,0,7);c.fill();
  c.beginPath();c.ellipse(106,-17,6,4,0,0,7);c.fill();
  /* فم مبتسم فرحان */
  c.strokeStyle='#7c2d12';c.lineWidth=3;c.lineCap='round';
  c.beginPath();c.arc(86,-17,8,Math.PI*.15,Math.PI*.85);c.stroke();
  c.lineCap='butt';
  /* بالونة كلام دورك يا بطل من الصاحب */
  c.fillStyle='rgba(255,255,255,.96)';c.strokeStyle='rgba(77,124,15,.9)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-128,-142,228,42,14);c.fill();c.stroke();
  c.beginPath();c.moveTo(44,-100);c.lineTo(70,-64);c.lineTo(58,-100);c.closePath();
  c.fillStyle='rgba(255,255,255,.96)';c.fill();
  c.fillStyle='#365314';c.font='700 23px sans-serif';
  c.textAlign='center';c.textBaseline='middle';
  c.fillText('دورك يا بطل!',-14,-120);
  /* نجوم وقلوب خفيفة حول الرقعة */
  c.fillStyle='rgba(250,204,21,.95)';
  [[-112,-72],[-24,-84]].forEach(function(s222){
   c.save();c.translate(s222[0],s222[1]);
   c.beginPath();
   for(var j222=0;j222<10;j222++){var b222=-Math.PI/2+j222*Math.PI/5;
    var w222=j222%2?4.4:10;
    if(j222===0)c.moveTo(Math.cos(b222)*w222,Math.sin(b222)*w222);
    else c.lineTo(Math.cos(b222)*w222,Math.sin(b222)*w222)}
   c.closePath();c.fill();c.restore()});
  c.fillStyle='rgba(244,114,182,.95)';
  c.save();c.translate(-66,-104);c.scale(.7,.7);
  c.beginPath();c.moveTo(0,8);
  c.bezierCurveTo(-14,-6,-4,-18,0,-8);
  c.bezierCurveTo(4,-18,14,-6,0,8);c.fill();c.restore();
  /* كفنا المفتوحة بأصابع واضحة تتمايل بإيقاع تفكير */
  finger(-12,6,-27,-12,9.6); /* إبهامنا */
  [[-17,-36],[-8,-45],[1,-46],[10,-40]].forEach(function(f){finger(f[0]*.75,-4,f[0],f[1],8.6)});
 }else if(kind==='dominofriend'){ /* العب دومينو مع صاحبك: صاحب بقميص بني ذهبي غامق بجوار طاولة عليها سلسلة قطع دومينو بيضاء بنقاط يضع قطعة جديدة وبالونة قفلت اللعبة وكف تتمايل بإيقاع وضع */
  /* ظل على الأرض */
  c.fillStyle='rgba(0,0,0,.18)';
  c.beginPath();c.ellipse(0,94,132,10,0,0,7);c.fill();
  /* جسم الصاحب: قميص بني ذهبي غامق */
  c.fillStyle='#854d0e';c.strokeStyle='rgba(66,32,6,.95)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(58,-2,56,92,14);c.fill();c.stroke();
  /* ياقة القميص */
  c.fillStyle='#fef9c3';
  c.beginPath();c.moveTo(72,-2);c.lineTo(86,14);c.lineTo(100,-2);c.closePath();c.fill();
  /* سطح الطاولة الخشبي */
  c.fillStyle='#92400e';c.strokeStyle='rgba(69,26,3,.95)';c.lineWidth=3;
  c.beginPath();c.roundRect(-148,34,184,20,8);c.fill();c.stroke();
  /* أرجل الطاولة */
  c.fillStyle='#78350f';
  c.fillRect(-138,54,14,40);c.fillRect(12,54,14,40);
  /* سلسلة قطع الدومينو على الطاولة */
  function domino223(x,y,rot,a,b){
   c.save();c.translate(x,y);c.rotate(rot);
   c.fillStyle='#ffffff';c.strokeStyle='rgba(31,41,55,.9)';c.lineWidth=2.2;
   c.beginPath();c.roundRect(-26,-14,52,28,6);c.fill();c.stroke();
   c.strokeStyle='rgba(31,41,55,.7)';c.lineWidth=2;
   c.beginPath();c.moveTo(0,-12);c.lineTo(0,12);c.stroke();
   c.fillStyle='#1f2937';
   var dots223={0:[],1:[[0,0]],2:[[-6,-6],[6,6]],3:[[-6,-6],[0,0],[6,6]],
    4:[[-6,-6],[6,-6],[-6,6],[6,6]],5:[[-6,-6],[6,-6],[0,0],[-6,6],[6,6]],
    6:[[-6,-7],[6,-7],[-6,0],[6,0],[-6,7],[6,7]]};
   (dots223[a]||[]).forEach(function(d){c.beginPath();c.arc(-13+d[0],d[1],3.1,0,7);c.fill()});
   (dots223[b]||[]).forEach(function(d){c.beginPath();c.arc(13+d[0],d[1],3.1,0,7);c.fill()});
   c.restore()}
  domino223(-118,20,0,6,5);
  domino223(-64,20,0,5,3);
  domino223(-10,20,0,3,6);
  /* قطعة مزدوجة واقفة عند طرف السلسلة */
  domino223(-140,-6,Math.PI/2,6,6);
  /* ذراع الصاحب تمتد تضع قطعة جديدة في نهاية السلسلة */
  c.strokeStyle='#854d0e';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(62,22);c.lineTo(40,14);c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=11;
  c.beginPath();c.moveTo(40,14);c.lineTo(28,10);c.stroke();
  c.lineCap='butt';
  domino223(8,10,-.18,6,4);
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.2;
  c.beginPath();c.ellipse(27,8,10,9,-.3,0,7);c.fill();c.stroke();
  /* ذراع الصاحب الأخرى مرفوعة فرحًا */
  c.strokeStyle='#854d0e';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(110,10);c.lineTo(126,-18);c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=11;
  c.beginPath();c.moveTo(126,-18);c.lineTo(130,-34);c.stroke();
  c.lineCap='butt';
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.2;
  c.beginPath();c.ellipse(131,-38,9,10,.2,0,7);c.fill();c.stroke();
  /* رأس الصاحب: بشرة طبيعية مصرية وشعر داكن */
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.4;
  c.beginPath();c.arc(86,-30,26,0,7);c.fill();c.stroke();
  c.fillStyle='#2b1a0e';
  c.beginPath();c.arc(86,-36,26,Math.PI*1.05,Math.PI*1.95);c.fill();
  /* عينان مفتوحتان فرحانتان */
  c.fillStyle='#ffffff';
  c.beginPath();c.ellipse(76,-28,6,7,0,0,7);c.fill();
  c.beginPath();c.ellipse(96,-28,6,7,0,0,7);c.fill();
  c.fillStyle='#1f2937';
  c.beginPath();c.arc(74,-26,3,0,7);c.fill();
  c.beginPath();c.arc(94,-26,3,0,7);c.fill();
  /* حاجبان مرفوعان فرحًا */
  c.strokeStyle='#1f2937';c.lineWidth=2.8;c.lineCap='round';
  c.beginPath();c.arc(76,-40,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.beginPath();c.arc(96,-40,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.lineCap='butt';
  /* خدان ورديان */
  c.fillStyle='rgba(244,114,182,.5)';
  c.beginPath();c.ellipse(66,-17,6,4,0,0,7);c.fill();
  c.beginPath();c.ellipse(106,-17,6,4,0,0,7);c.fill();
  /* فم مبتسم فرحان */
  c.strokeStyle='#7c2d12';c.lineWidth=3;c.lineCap='round';
  c.beginPath();c.arc(86,-17,8,Math.PI*.15,Math.PI*.85);c.stroke();
  c.lineCap='butt';
  /* بالونة كلام قفلت اللعبة من الصاحب */
  c.fillStyle='rgba(255,255,255,.96)';c.strokeStyle='rgba(133,77,14,.9)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-128,-142,228,42,14);c.fill();c.stroke();
  c.beginPath();c.moveTo(44,-100);c.lineTo(70,-64);c.lineTo(58,-100);c.closePath();
  c.fillStyle='rgba(255,255,255,.96)';c.fill();
  c.fillStyle='#713f12';c.font='700 23px sans-serif';
  c.textAlign='center';c.textBaseline='middle';
  c.fillText('قفلت اللعبة!',-14,-120);
  /* نجوم وقلوب خفيفة حول الطاولة */
  c.fillStyle='rgba(250,204,21,.95)';
  [[-112,-72],[-24,-84]].forEach(function(s223){
   c.save();c.translate(s223[0],s223[1]);
   c.beginPath();
   for(var j223=0;j223<10;j223++){var b223=-Math.PI/2+j223*Math.PI/5;
    var w223=j223%2?4.4:10;
    if(j223===0)c.moveTo(Math.cos(b223)*w223,Math.sin(b223)*w223);
    else c.lineTo(Math.cos(b223)*w223,Math.sin(b223)*w223)}
   c.closePath();c.fill();c.restore()});
  c.fillStyle='rgba(244,114,182,.95)';
  c.save();c.translate(-66,-104);c.scale(.7,.7);
  c.beginPath();c.moveTo(0,8);
  c.bezierCurveTo(-14,-6,-4,-18,0,-8);
  c.bezierCurveTo(4,-18,14,-6,0,8);c.fill();c.restore();
  /* كفنا المفتوحة بأصابع واضحة تتمايل بإيقاع وضع */
  finger(-12,6,-27,-12,9.6); /* إبهامنا */
  [[-17,-36],[-8,-45],[1,-46],[10,-40]].forEach(function(f){finger(f[0]*.75,-4,f[0],f[1],8.6)});
 }else if(kind==='puzzlefriend'){ /* العب بازل مع صاحبك: صاحب بقميص أخضر مزرق داكن جدا بجوار طاولة عليها لوحة بازل بقطع ملونة يركب القطعة الأخيرة الوردية وبالونة آخر قطعة وكف تتمايل بإيقاع تركيب */
  /* ظل على الأرض */
  c.fillStyle='rgba(0,0,0,.18)';
  c.beginPath();c.ellipse(0,94,132,10,0,0,7);c.fill();
  /* جسم الصاحب: قميص أخضر مزرق داكن جدا */
  c.fillStyle='#042f2e';c.strokeStyle='rgba(2,20,19,.95)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(58,-2,56,92,14);c.fill();c.stroke();
  /* ياقة القميص */
  c.fillStyle='#ccfbf1';
  c.beginPath();c.moveTo(72,-2);c.lineTo(86,14);c.lineTo(100,-2);c.closePath();c.fill();
  /* سطح الطاولة الخشبي */
  c.fillStyle='#92400e';c.strokeStyle='rgba(69,26,3,.95)';c.lineWidth=3;
  c.beginPath();c.roundRect(-148,34,184,20,8);c.fill();c.stroke();
  /* أرجل الطاولة */
  c.fillStyle='#78350f';
  c.fillRect(-138,54,14,40);c.fillRect(12,54,14,40);
  /* لوحة البازل على الطاولة */
  c.fillStyle='#fef3c7';c.strokeStyle='rgba(120,53,15,.95)';c.lineWidth=3;
  c.beginPath();c.roundRect(-140,-34,152,68,8);c.fill();c.stroke();
  /* قطعة بازل ملونة بنتوء علوي وتجويف جانبي */
  function piece224(x,y,col){
   c.save();c.translate(x,y);
   c.fillStyle=col;c.strokeStyle='rgba(31,41,55,.85)';c.lineWidth=2.2;
   c.beginPath();
   c.moveTo(-17,-15);c.lineTo(-6,-15);
   c.arc(0,-15,6.5,Math.PI,0);c.lineTo(17,-15);c.lineTo(17,15);c.lineTo(-17,15);
   c.closePath();c.fill();c.stroke();
   c.restore()}
  piece224(-118,-12,'#38bdf8');piece224(-82,-12,'#facc15');
  piece224(-46,-12,'#4ade80');piece224(-10,-12,'#fb923c');
  piece224(-118,20,'#a78bfa');piece224(-82,20,'#f87171');
  piece224(-46,20,'#34d399');
  /* المكان الفارغ الأخير في اللوحة */
  c.save();c.translate(-10,20);
  c.fillStyle='rgba(120,53,15,.14)';c.strokeStyle='rgba(120,53,15,.75)';
  c.lineWidth=2.2;c.setLineDash([5,4]);
  c.beginPath();c.roundRect(-17,-15,34,30,4);c.fill();c.stroke();
  c.setLineDash([]);c.restore();
  /* قطعة متناثرة على الطاولة بجوار اللوحة */
  piece224(-128,44,'#60a5fa');
  /* ذراع الصاحب تمتد تركب القطعة الأخيرة الوردية */
  c.strokeStyle='#042f2e';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(62,22);c.lineTo(34,8);c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=11;
  c.beginPath();c.moveTo(34,8);c.lineTo(20,2);c.stroke();
  c.lineCap='butt';
  piece224(2,-2,'#f472b6');
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.2;
  c.beginPath();c.ellipse(19,0,10,9,-.3,0,7);c.fill();c.stroke();
  /* ذراع الصاحب الأخرى مرفوعة فرحًا */
  c.strokeStyle='#042f2e';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(110,10);c.lineTo(126,-18);c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=11;
  c.beginPath();c.moveTo(126,-18);c.lineTo(130,-34);c.stroke();
  c.lineCap='butt';
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.2;
  c.beginPath();c.ellipse(131,-38,9,10,.2,0,7);c.fill();c.stroke();
  /* رأس الصاحب: بشرة طبيعية مصرية وشعر داكن */
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.4;
  c.beginPath();c.arc(86,-30,26,0,7);c.fill();c.stroke();
  c.fillStyle='#2b1a0e';
  c.beginPath();c.arc(86,-36,26,Math.PI*1.05,Math.PI*1.95);c.fill();
  /* عينان مفتوحتان فرحانتان */
  c.fillStyle='#ffffff';
  c.beginPath();c.ellipse(76,-28,6,7,0,0,7);c.fill();
  c.beginPath();c.ellipse(96,-28,6,7,0,0,7);c.fill();
  c.fillStyle='#1f2937';
  c.beginPath();c.arc(74,-26,3,0,7);c.fill();
  c.beginPath();c.arc(94,-26,3,0,7);c.fill();
  /* حاجبان مرفوعان فرحًا */
  c.strokeStyle='#1f2937';c.lineWidth=2.8;c.lineCap='round';
  c.beginPath();c.arc(76,-40,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.beginPath();c.arc(96,-40,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.lineCap='butt';
  /* خدان ورديان */
  c.fillStyle='rgba(244,114,182,.5)';
  c.beginPath();c.ellipse(66,-17,6,4,0,0,7);c.fill();
  c.beginPath();c.ellipse(106,-17,6,4,0,0,7);c.fill();
  /* فم مبتسم فرحان */
  c.strokeStyle='#7c2d12';c.lineWidth=3;c.lineCap='round';
  c.beginPath();c.arc(86,-17,8,Math.PI*.15,Math.PI*.85);c.stroke();
  c.lineCap='butt';
  /* بالونة كلام آخر قطعة من الصاحب */
  c.fillStyle='rgba(255,255,255,.96)';c.strokeStyle='rgba(4,47,46,.9)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-128,-142,228,42,14);c.fill();c.stroke();
  c.beginPath();c.moveTo(44,-100);c.lineTo(70,-64);c.lineTo(58,-100);c.closePath();
  c.fillStyle='rgba(255,255,255,.96)';c.fill();
  c.fillStyle='#042f2e';c.font='700 23px sans-serif';
  c.textAlign='center';c.textBaseline='middle';
  c.fillText('آخر قطعة!',-14,-120);
  /* نجوم وقلوب خفيفة حول الطاولة */
  c.fillStyle='rgba(250,204,21,.95)';
  [[-112,-72],[-24,-84]].forEach(function(s224){
   c.save();c.translate(s224[0],s224[1]);
   c.beginPath();
   for(var j224=0;j224<10;j224++){var b224=-Math.PI/2+j224*Math.PI/5;
    var w224=j224%2?4.4:10;
    if(j224===0)c.moveTo(Math.cos(b224)*w224,Math.sin(b224)*w224);
    else c.lineTo(Math.cos(b224)*w224,Math.sin(b224)*w224)}
   c.closePath();c.fill();c.restore()});
  c.fillStyle='rgba(244,114,182,.95)';
  c.save();c.translate(-66,-104);c.scale(.7,.7);
  c.beginPath();c.moveTo(0,8);
  c.bezierCurveTo(-14,-6,-4,-18,0,-8);
  c.bezierCurveTo(4,-18,14,-6,0,8);c.fill();c.restore();
  /* كفنا المفتوحة بأصابع واضحة تتمايل بإيقاع تركيب */
  finger(-12,6,-27,-12,9.6); /* إبهامنا */
  [[-17,-36],[-8,-45],[1,-46],[10,-40]].forEach(function(f){finger(f[0]*.75,-4,f[0],f[1],8.6)});
 }else if(kind==='moviefriend'){ /* اتفرج على فيلم مع صاحبك: صاحب بقميص أحمر داكن جدا بجوار شاشة سينما بمثلث تشغيل يمسك علبة فشار وبالونة الفيلم بدأ وكف تتمايل بإيقاع مشاهدة */
  c.fillStyle='rgba(0,0,0,.18)';
  c.beginPath();c.ellipse(0,94,132,10,0,0,7);c.fill();
  /* جسم الصاحب: قميص أحمر داكن جدا */
  c.fillStyle='#450a0a';c.strokeStyle='rgba(40,4,4,.95)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(58,-2,56,92,14);c.fill();c.stroke();
  c.fillStyle='#fee2e2';
  c.beginPath();c.moveTo(72,-2);c.lineTo(86,14);c.lineTo(100,-2);c.closePath();c.fill();
  /* شاشة السينما الكبيرة */
  c.fillStyle='#111827';c.strokeStyle='rgba(69,10,10,.95)';c.lineWidth=4;
  c.beginPath();c.roundRect(-152,-58,176,104,10);c.fill();c.stroke();
  c.fillStyle='#1e3a8a';
  c.beginPath();c.roundRect(-142,-48,156,84,6);c.fill();
  /* نجوم على الشاشة */
  c.fillStyle='rgba(255,255,255,.9)';
  [[-124,-32],[-96,-14],[-30,-36],[-52,14],[-118,20]].forEach(function(s225){
   c.beginPath();c.arc(s225[0],s225[1],2.6,0,7);c.fill()});
  /* مثلث التشغيل في منتصف الشاشة */
  c.fillStyle='rgba(250,204,21,.96)';c.strokeStyle='rgba(120,53,15,.9)';c.lineWidth=2.4;
  c.beginPath();c.moveTo(-84,-26);c.lineTo(-84,16);c.lineTo(-46,-5);c.closePath();c.fill();c.stroke();
  /* شريط فيلم أسفل الشاشة */
  c.fillStyle='#030712';
  c.fillRect(-152,46,176,16);
  c.fillStyle='#f8fafc';
  for(var i225=0;i225<8;i225++){c.fillRect(-146+i225*22,50,12,8)}
  /* قاعدة الشاشة */
  c.fillStyle='#374151';
  c.fillRect(-72,62,16,26);c.fillRect(-96,86,64,8);
  /* ذراع الصاحب تمسك علبة الفشار */
  c.strokeStyle='#450a0a';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(62,22);c.lineTo(38,34);c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=11;
  c.beginPath();c.moveTo(38,34);c.lineTo(30,42);c.stroke();
  c.lineCap='butt';
  /* علبة فشار حمراء وبيضاء */
  c.fillStyle='#ffffff';c.strokeStyle='rgba(127,29,29,.95)';c.lineWidth=2.4;
  c.beginPath();c.moveTo(8,34);c.lineTo(52,34);c.lineTo(46,76);c.lineTo(14,76);c.closePath();c.fill();c.stroke();
  c.fillStyle='#dc2626';
  c.beginPath();c.moveTo(20,34);c.lineTo(28,34);c.lineTo(26,76);c.lineTo(19,76);c.closePath();c.fill();
  c.beginPath();c.moveTo(38,34);c.lineTo(46,34);c.lineTo(41,76);c.lineTo(34,76);c.closePath();c.fill();
  /* حبات الفشار فوق العلبة */
  c.fillStyle='#fef9c3';c.strokeStyle='rgba(202,138,4,.9)';c.lineWidth=1.8;
  [[14,30],[24,24],[34,28],[44,25],[29,32]].forEach(function(p225){
   c.beginPath();c.arc(p225[0],p225[1],7,0,7);c.fill();c.stroke()});
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.2;
  c.beginPath();c.ellipse(30,44,9,10,-.3,0,7);c.fill();c.stroke();
  /* ذراع الصاحب الأخرى مرفوعة فرحًا */
  c.strokeStyle='#450a0a';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(110,10);c.lineTo(126,-18);c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=11;
  c.beginPath();c.moveTo(126,-18);c.lineTo(130,-34);c.stroke();
  c.lineCap='butt';
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.2;
  c.beginPath();c.ellipse(131,-38,9,10,.2,0,7);c.fill();c.stroke();
  /* رأس الصاحب: بشرة طبيعية مصرية وشعر داكن */
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.4;
  c.beginPath();c.arc(86,-30,26,0,7);c.fill();c.stroke();
  c.fillStyle='#2b1a0e';
  c.beginPath();c.arc(86,-36,26,Math.PI*1.05,Math.PI*1.95);c.fill();
  c.fillStyle='#ffffff';
  c.beginPath();c.ellipse(76,-28,6,7,0,0,7);c.fill();
  c.beginPath();c.ellipse(96,-28,6,7,0,0,7);c.fill();
  c.fillStyle='#1f2937';
  c.beginPath();c.arc(74,-26,3,0,7);c.fill();
  c.beginPath();c.arc(94,-26,3,0,7);c.fill();
  c.strokeStyle='#1f2937';c.lineWidth=2.8;c.lineCap='round';
  c.beginPath();c.arc(76,-40,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.beginPath();c.arc(96,-40,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.lineCap='butt';
  c.fillStyle='rgba(244,114,182,.5)';
  c.beginPath();c.ellipse(66,-17,6,4,0,0,7);c.fill();
  c.beginPath();c.ellipse(106,-17,6,4,0,0,7);c.fill();
  c.strokeStyle='#7c2d12';c.lineWidth=3;c.lineCap='round';
  c.beginPath();c.arc(86,-17,8,Math.PI*.15,Math.PI*.85);c.stroke();
  c.lineCap='butt';
  /* بالونة كلام الفيلم بدأ من الصاحب */
  c.fillStyle='rgba(255,255,255,.96)';c.strokeStyle='rgba(69,10,10,.9)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-128,-142,228,42,14);c.fill();c.stroke();
  c.beginPath();c.moveTo(44,-100);c.lineTo(70,-64);c.lineTo(58,-100);c.closePath();
  c.fillStyle='rgba(255,255,255,.96)';c.fill();
  c.fillStyle='#450a0a';c.font='700 23px sans-serif';
  c.textAlign='center';c.textBaseline='middle';
  c.fillText('الفيلم بدأ!',-14,-120);
  /* نجوم وقلوب خفيفة حول الشاشة */
  c.fillStyle='rgba(250,204,21,.95)';
  [[-112,-72],[-24,-84]].forEach(function(s225){
   c.save();c.translate(s225[0],s225[1]);
   c.beginPath();
   for(var j225=0;j225<10;j225++){var b225=-Math.PI/2+j225*Math.PI/5;
    var w225=j225%2?4.4:10;
    if(j225===0)c.moveTo(Math.cos(b225)*w225,Math.sin(b225)*w225);
    else c.lineTo(Math.cos(b225)*w225,Math.sin(b225)*w225)}
   c.closePath();c.fill();c.restore()});
  c.fillStyle='rgba(244,114,182,.95)';
  c.save();c.translate(-66,-104);c.scale(.7,.7);
  c.beginPath();c.moveTo(0,8);
  c.bezierCurveTo(-14,-6,-4,-18,0,-8);
  c.bezierCurveTo(4,-18,14,-6,0,8);c.fill();c.restore();
  /* كفنا المفتوحة بأصابع واضحة تتمايل بإيقاع مشاهدة */
  finger(-12,6,-27,-12,9.6); /* إبهامنا */
  [[-17,-36],[-8,-45],[1,-46],[10,-40]].forEach(function(f){finger(f[0]*.75,-4,f[0],f[1],8.6)});
 }else if(kind==='fishingfriend'){ /* اصطاد سمك مع صاحبك: صاحب بقميص سماوي داكن جدا على رصيف صيد بجوار ماء يمسك صنارة بخيط وخطاف وسمكة ودلو وبالونة اصطدت سمكة وكف تتمايل بإيقاع صيد */
  c.fillStyle='rgba(0,0,0,.18)';
  c.beginPath();c.ellipse(0,94,132,10,0,0,7);c.fill();
  /* جسم الصاحب: قميص سماوي داكن جدا */
  c.fillStyle='#083344';c.strokeStyle='rgba(4,32,44,.95)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(58,-2,56,92,14);c.fill();c.stroke();
  c.fillStyle='#cffafe';
  c.beginPath();c.moveTo(72,-2);c.lineTo(86,14);c.lineTo(100,-2);c.closePath();c.fill();
  /* الماء الأزرق بجوار الرصيف */
  c.fillStyle='#0284c7';c.strokeStyle='rgba(8,51,68,.95)';c.lineWidth=3;
  c.beginPath();c.roundRect(-158,28,196,62,10);c.fill();c.stroke();
  c.fillStyle='#38bdf8';
  c.beginPath();c.roundRect(-158,28,196,16,8);c.fill();
  /* موجات بيضاء على سطح الماء */
  c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=3;c.lineCap='round';
  [[-140,58],[-96,72],[-52,56],[-118,82],[-24,78]].forEach(function(w226){
   c.beginPath();c.arc(w226[0],w226[1],12,Math.PI*1.08,Math.PI*1.92);c.stroke()});
  c.lineCap='butt';
  /* رصيف الصيد الخشبي */
  c.fillStyle='#92400e';c.strokeStyle='rgba(69,26,3,.95)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(-160,14,214,16,5);c.fill();c.stroke();
  c.strokeStyle='rgba(69,26,3,.75)';c.lineWidth=2;
  for(var i226=0;i226<7;i226++){
   c.beginPath();c.moveTo(-132+i226*30,15);c.lineTo(-132+i226*30,29);c.stroke()}
  c.fillStyle='#78350f';
  c.fillRect(-148,30,12,58);c.fillRect(-8,30,12,58);
  /* ذراع الصاحب تمسك الصنارة */
  c.strokeStyle='#083344';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(62,18);c.lineTo(36,6);c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=11;
  c.beginPath();c.moveTo(36,6);c.lineTo(24,-2);c.stroke();
  c.lineCap='butt';
  /* الصنارة: عصا طويلة مائلة فوق الماء */
  c.strokeStyle='#7c2d12';c.lineWidth=5;c.lineCap='round';
  c.beginPath();c.moveTo(38,14);c.lineTo(-104,-84);c.stroke();
  c.strokeStyle='#a16207';c.lineWidth=3;
  c.beginPath();c.moveTo(38,14);c.lineTo(24,-2);c.stroke();
  c.lineCap='butt';
  /* بكرة الصنارة */
  c.fillStyle='#f59e0b';c.strokeStyle='rgba(120,53,15,.95)';c.lineWidth=2.2;
  c.beginPath();c.arc(30,16,8,0,7);c.fill();c.stroke();
  c.fillStyle='#78350f';
  c.beginPath();c.arc(30,16,3,0,7);c.fill();
  /* خيط الصيد من طرف الصنارة نازلًا إلى الخطاف */
  c.strokeStyle='rgba(241,245,249,.95)';c.lineWidth=2;
  c.beginPath();c.moveTo(-104,-84);c.lineTo(-100,-18);c.stroke();
  /* الخطاف */
  c.strokeStyle='#e5e7eb';c.lineWidth=3;c.lineCap='round';
  c.beginPath();c.arc(-96,-12,6,Math.PI*.9,Math.PI*2.05);c.stroke();
  c.lineCap='butt';
  /* سمكة فضية معلقة في الخطاف فوق الماء */
  c.save();c.translate(-96,8);c.rotate(-.5);
  c.fillStyle='#e2e8f0';c.strokeStyle='rgba(51,65,85,.95)';c.lineWidth=2.4;
  c.beginPath();c.ellipse(0,0,26,12,0,0,7);c.fill();c.stroke();
  c.fillStyle='#94a3b8';
  c.beginPath();c.moveTo(22,0);c.lineTo(38,-13);c.lineTo(38,13);c.closePath();c.fill();c.stroke();
  c.fillStyle='#38bdf8';
  c.beginPath();c.moveTo(-2,-10);c.lineTo(8,-20);c.lineTo(14,-9);c.closePath();c.fill();
  c.strokeStyle='rgba(51,65,85,.8)';c.lineWidth=2;
  c.beginPath();c.arc(-12,0,8,-1.1,1.1);c.stroke();
  c.fillStyle='#0f172a';
  c.beginPath();c.arc(-18,-3,3,0,7);c.fill();
  c.restore();
  /* قطرات ماء تتساقط من السمكة */
  c.fillStyle='rgba(186,230,253,.95)';
  [[-116,26],[-96,34],[-78,24]].forEach(function(d226){
   c.beginPath();c.ellipse(d226[0],d226[1],3.4,5.4,0,0,7);c.fill()});
  /* دلو الصيد بجوار قدمي الصاحب وفيه سمكة */
  c.fillStyle='#0e7490';c.strokeStyle='rgba(8,51,68,.95)';c.lineWidth=2.6;
  c.beginPath();c.moveTo(6,52);c.lineTo(50,52);c.lineTo(44,90);c.lineTo(12,90);c.closePath();c.fill();c.stroke();
  c.strokeStyle='rgba(8,51,68,.9)';c.lineWidth=3;c.lineCap='round';
  c.beginPath();c.arc(28,52,22,Math.PI*1.05,Math.PI*1.95);c.stroke();
  c.lineCap='butt';
  c.fillStyle='#7dd3fc';
  c.beginPath();c.ellipse(28,52,22,5,0,0,7);c.fill();
  c.save();c.translate(28,44);c.rotate(-.9);
  c.fillStyle='#fda4af';c.strokeStyle='rgba(136,19,55,.9)';c.lineWidth=2;
  c.beginPath();c.ellipse(0,0,17,8,0,0,7);c.fill();c.stroke();
  c.fillStyle='#fb7185';
  c.beginPath();c.moveTo(14,0);c.lineTo(26,-9);c.lineTo(26,9);c.closePath();c.fill();c.stroke();
  c.fillStyle='#0f172a';
  c.beginPath();c.arc(-11,-2,2.4,0,7);c.fill();
  c.restore();
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.2;
  c.beginPath();c.ellipse(24,-2,9,10,-.3,0,7);c.fill();c.stroke();
  /* ذراع الصاحب الأخرى مرفوعة فرحًا */
  c.strokeStyle='#083344';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(110,10);c.lineTo(126,-18);c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=11;
  c.beginPath();c.moveTo(126,-18);c.lineTo(130,-34);c.stroke();
  c.lineCap='butt';
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.2;
  c.beginPath();c.ellipse(131,-38,9,10,.2,0,7);c.fill();c.stroke();
  /* رأس الصاحب: بشرة طبيعية مصرية وشعر داكن */
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.4;
  c.beginPath();c.arc(86,-30,26,0,7);c.fill();c.stroke();
  c.fillStyle='#2b1a0e';
  c.beginPath();c.arc(86,-36,26,Math.PI*1.05,Math.PI*1.95);c.fill();
  c.fillStyle='#ffffff';
  c.beginPath();c.ellipse(76,-28,6,7,0,0,7);c.fill();
  c.beginPath();c.ellipse(96,-28,6,7,0,0,7);c.fill();
  c.fillStyle='#1f2937';
  c.beginPath();c.arc(74,-26,3,0,7);c.fill();
  c.beginPath();c.arc(94,-26,3,0,7);c.fill();
  c.strokeStyle='#1f2937';c.lineWidth=2.8;c.lineCap='round';
  c.beginPath();c.arc(76,-40,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.beginPath();c.arc(96,-40,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.lineCap='butt';
  c.fillStyle='rgba(244,114,182,.5)';
  c.beginPath();c.ellipse(66,-17,6,4,0,0,7);c.fill();
  c.beginPath();c.ellipse(106,-17,6,4,0,0,7);c.fill();
  c.strokeStyle='#7c2d12';c.lineWidth=3;c.lineCap='round';
  c.beginPath();c.arc(86,-17,8,Math.PI*.15,Math.PI*.85);c.stroke();
  c.lineCap='butt';
  /* بالونة كلام اصطدت سمكة من الصاحب */
  c.fillStyle='rgba(255,255,255,.96)';c.strokeStyle='rgba(8,51,68,.9)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-128,-142,228,42,14);c.fill();c.stroke();
  c.beginPath();c.moveTo(44,-100);c.lineTo(70,-64);c.lineTo(58,-100);c.closePath();
  c.fillStyle='rgba(255,255,255,.96)';c.fill();
  c.fillStyle='#083344';c.font='700 23px sans-serif';
  c.textAlign='center';c.textBaseline='middle';
  c.fillText('اصطدت سمكة!',-14,-120);
  /* نجوم وقلوب خفيفة حول الصنارة */
  c.fillStyle='rgba(250,204,21,.95)';
  [[-138,-66],[-24,-96]].forEach(function(s226){
   c.save();c.translate(s226[0],s226[1]);
   c.beginPath();
   for(var j226=0;j226<10;j226++){var b226=-Math.PI/2+j226*Math.PI/5;
    var w226=j226%2?4.4:10;
    if(j226===0)c.moveTo(Math.cos(b226)*w226,Math.sin(b226)*w226);
    else c.lineTo(Math.cos(b226)*w226,Math.sin(b226)*w226)}
   c.closePath();c.fill();c.restore()});
  c.fillStyle='rgba(244,114,182,.95)';
  c.save();c.translate(-66,-112);c.scale(.7,.7);
  c.beginPath();c.moveTo(0,8);
  c.bezierCurveTo(-14,-6,-4,-18,0,-8);
  c.bezierCurveTo(4,-18,14,-6,0,8);c.fill();c.restore();
  /* كفنا المفتوحة بأصابع واضحة تتمايل بإيقاع صيد */
  finger(-12,6,-27,-12,9.6); /* إبهامنا */
  [[-17,-36],[-8,-45],[1,-46],[10,-40]].forEach(function(f){finger(f[0]*.75,-4,f[0],f[1],8.6)});
 }else if(kind==='kitefriend'){ /* طير طيارة ورق مع صاحبك: صاحب بقميص بنفسجي داكن جدا على عشب يمسك بكرة خيط تصل لطيارة ورق ملونة بذيل فيونكات وشمس وسحابتين وبالونة طارت عاليا وكف تتمايل بإيقاع طيران */
  c.fillStyle='rgba(0,0,0,.18)';
  c.beginPath();c.ellipse(0,94,132,10,0,0,7);c.fill();
  /* جسم الصاحب: قميص بنفسجي داكن جدا */
  c.fillStyle='#2e1065';c.strokeStyle='rgba(30,10,60,.95)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(58,-2,56,92,14);c.fill();c.stroke();
  c.fillStyle='#ede9fe';
  c.beginPath();c.moveTo(72,-2);c.lineTo(86,14);c.lineTo(100,-2);c.closePath();c.fill();
  /* العشب الأخضر تحت القدمين */
  c.fillStyle='#22c55e';c.strokeStyle='rgba(20,83,45,.95)';c.lineWidth=3;
  c.beginPath();c.roundRect(-160,58,320,34,12);c.fill();c.stroke();
  c.strokeStyle='rgba(20,83,45,.85)';c.lineWidth=2.6;c.lineCap='round';
  [[-140,66],[-96,72],[-40,64],[8,74],[128,68]].forEach(function(g227){
   c.beginPath();c.moveTo(g227[0],g227[1]+12);c.lineTo(g227[0]-4,g227[1]);c.stroke();
   c.beginPath();c.moveTo(g227[0]+7,g227[1]+12);c.lineTo(g227[0]+11,g227[1]+1);c.stroke()});
  c.lineCap='butt';
  /* شمس صغيرة بوجه فرحان */
  c.fillStyle='#facc15';c.strokeStyle='rgba(161,98,7,.9)';c.lineWidth=2.4;
  c.beginPath();c.arc(-138,-118,20,0,7);c.fill();c.stroke();
  c.strokeStyle='#f59e0b';c.lineWidth=3.4;c.lineCap='round';
  for(var i227=0;i227<8;i227++){var a227=i227*Math.PI/4;
   c.beginPath();
   c.moveTo(-138+Math.cos(a227)*25,-118+Math.sin(a227)*25);
   c.lineTo(-138+Math.cos(a227)*33,-118+Math.sin(a227)*33);c.stroke()}
  c.lineCap='butt';
  c.fillStyle='#713f12';
  c.beginPath();c.arc(-145,-121,2.4,0,7);c.fill();
  c.beginPath();c.arc(-131,-121,2.4,0,7);c.fill();
  c.strokeStyle='#713f12';c.lineWidth=2.4;c.lineCap='round';
  c.beginPath();c.arc(-138,-114,6,Math.PI*.15,Math.PI*.85);c.stroke();
  c.lineCap='butt';
  /* سحابتان بيضاوان */
  c.fillStyle='rgba(255,255,255,.95)';
  [[-64,-132],[118,-96]].forEach(function(cl227){
   c.beginPath();
   c.ellipse(cl227[0],cl227[1],30,13,0,0,7);
   c.ellipse(cl227[0]-18,cl227[1]+4,20,10,0,0,7);
   c.ellipse(cl227[0]+20,cl227[1]+4,22,11,0,0,7);c.fill()});
  /* خيط الطيارة من بكرة يد الصاحب إلى الطيارة */
  c.strokeStyle='rgba(248,250,252,.95)';c.lineWidth=2.2;
  c.beginPath();c.moveTo(24,-6);
  c.quadraticCurveTo(-30,-44,-72,-78);c.stroke();
  /* طيارة ورق معينة ملونة بأربعة مثلثات */
  c.save();c.translate(-84,-96);c.rotate(-.18);
  c.strokeStyle='rgba(46,16,101,.95)';c.lineWidth=2.8;
  c.fillStyle='#ef4444';
  c.beginPath();c.moveTo(0,-46);c.lineTo(34,0);c.lineTo(0,0);c.closePath();c.fill();c.stroke();
  c.fillStyle='#f59e0b';
  c.beginPath();c.moveTo(0,-46);c.lineTo(-34,0);c.lineTo(0,0);c.closePath();c.fill();c.stroke();
  c.fillStyle='#06b6d4';
  c.beginPath();c.moveTo(0,58);c.lineTo(34,0);c.lineTo(0,0);c.closePath();c.fill();c.stroke();
  c.fillStyle='#a855f7';
  c.beginPath();c.moveTo(0,58);c.lineTo(-34,0);c.lineTo(0,0);c.closePath();c.fill();c.stroke();
  c.fillStyle='#ffffff';
  c.beginPath();c.arc(0,0,6,0,7);c.fill();c.stroke();
  c.restore();
  /* ذيل الطيارة بخيط متموج وفيونكات ملونة */
  c.strokeStyle='rgba(248,250,252,.9)';c.lineWidth=2;
  c.beginPath();c.moveTo(-74,-40);
  c.quadraticCurveTo(-96,-14,-78,10);
  c.quadraticCurveTo(-64,30,-84,48);c.stroke();
  [['#ef4444',-86,-22],['#f59e0b',-76,2],['#06b6d4',-78,28]].forEach(function(b227){
   c.fillStyle=b227[0];
   c.beginPath();c.moveTo(b227[1],b227[2]);
   c.lineTo(b227[1]-12,b227[2]-7);c.lineTo(b227[1]-12,b227[2]+7);c.closePath();c.fill();
   c.beginPath();c.moveTo(b227[1],b227[2]);
   c.lineTo(b227[1]+12,b227[2]-7);c.lineTo(b227[1]+12,b227[2]+7);c.closePath();c.fill()});
  /* ذراع الصاحب تمسك بكرة الخيط */
  c.strokeStyle='#2e1065';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(62,18);c.lineTo(38,6);c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=11;
  c.beginPath();c.moveTo(38,6);c.lineTo(26,-2);c.stroke();
  c.lineCap='butt';
  /* بكرة الخيط الخشبية */
  c.fillStyle='#b45309';c.strokeStyle='rgba(69,26,3,.95)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(12,-14,26,12,5);c.fill();c.stroke();
  c.fillStyle='#fde68a';
  c.fillRect(18,-14,4,12);c.fillRect(26,-14,4,12);
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.2;
  c.beginPath();c.ellipse(25,-1,9,10,-.3,0,7);c.fill();c.stroke();
  /* ذراع الصاحب الأخرى مرفوعة فرحًا */
  c.strokeStyle='#2e1065';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(110,10);c.lineTo(126,-18);c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=11;
  c.beginPath();c.moveTo(126,-18);c.lineTo(130,-34);c.stroke();
  c.lineCap='butt';
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.2;
  c.beginPath();c.ellipse(131,-38,9,10,.2,0,7);c.fill();c.stroke();
  /* رأس الصاحب: بشرة طبيعية مصرية وشعر داكن */
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.4;
  c.beginPath();c.arc(86,-30,26,0,7);c.fill();c.stroke();
  c.fillStyle='#2b1a0e';
  c.beginPath();c.arc(86,-36,26,Math.PI*1.05,Math.PI*1.95);c.fill();
  c.fillStyle='#ffffff';
  c.beginPath();c.ellipse(76,-28,6,7,0,0,7);c.fill();
  c.beginPath();c.ellipse(96,-28,6,7,0,0,7);c.fill();
  c.fillStyle='#1f2937';
  c.beginPath();c.arc(74,-26,3,0,7);c.fill();
  c.beginPath();c.arc(94,-26,3,0,7);c.fill();
  c.strokeStyle='#1f2937';c.lineWidth=2.8;c.lineCap='round';
  c.beginPath();c.arc(76,-40,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.beginPath();c.arc(96,-40,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.lineCap='butt';
  c.fillStyle='rgba(244,114,182,.5)';
  c.beginPath();c.ellipse(66,-17,6,4,0,0,7);c.fill();
  c.beginPath();c.ellipse(106,-17,6,4,0,0,7);c.fill();
  c.strokeStyle='#7c2d12';c.lineWidth=3;c.lineCap='round';
  c.beginPath();c.arc(86,-17,8,Math.PI*.15,Math.PI*.85);c.stroke();
  c.lineCap='butt';
  /* بالونة كلام طارت عاليا من الصاحب */
  c.fillStyle='rgba(255,255,255,.96)';c.strokeStyle='rgba(46,16,101,.9)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-30,-152,196,42,14);c.fill();c.stroke();
  c.beginPath();c.moveTo(96,-110);c.lineTo(92,-66);c.lineTo(112,-110);c.closePath();
  c.fillStyle='rgba(255,255,255,.96)';c.fill();
  c.fillStyle='#2e1065';c.font='700 23px sans-serif';
  c.textAlign='center';c.textBaseline='middle';
  c.fillText('طارت عاليًا!',68,-130);
  /* نجوم وقلوب خفيفة حول الطيارة */
  c.fillStyle='rgba(250,204,21,.95)';
  [[-132,-44],[6,-92]].forEach(function(s227){
   c.save();c.translate(s227[0],s227[1]);
   c.beginPath();
   for(var j227=0;j227<10;j227++){var b227=-Math.PI/2+j227*Math.PI/5;
    var w227=j227%2?4.4:10;
    if(j227===0)c.moveTo(Math.cos(b227)*w227,Math.sin(b227)*w227);
    else c.lineTo(Math.cos(b227)*w227,Math.sin(b227)*w227)}
   c.closePath();c.fill();c.restore()});
  c.fillStyle='rgba(244,114,182,.95)';
  c.save();c.translate(-24,-52);c.scale(.7,.7);
  c.beginPath();c.moveTo(0,8);
  c.bezierCurveTo(-14,-6,-4,-18,0,-8);
  c.bezierCurveTo(4,-18,14,-6,0,8);c.fill();c.restore();
  /* كفنا المفتوحة بأصابع واضحة تتمايل بإيقاع طيران */
  finger(-12,6,-27,-12,9.6); /* إبهامنا */
  [[-17,-36],[-8,-45],[1,-46],[10,-40]].forEach(function(f){finger(f[0]*.75,-4,f[0],f[1],8.6)});
 }else if(kind==='blocksfriend'){ /* ابن برج مكعبات مع صاحبك: صاحب بقميص كحلي سماوي داكن جدا بجوار برج مكعبات ملونة متراكبة بنجمة وقلب وحروف يضع المكعب الاخير فوقه وبالونة برجنا عالي وكف تتمايل بإيقاع بناء */
  c.fillStyle='rgba(0,0,0,.18)';
  c.beginPath();c.ellipse(0,94,132,10,0,0,7);c.fill();
  /* جسم الصاحب: قميص كحلي سماوي داكن جدا */
  c.fillStyle='#082f49';c.strokeStyle='rgba(4,25,40,.95)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(58,-2,56,92,14);c.fill();c.stroke();
  c.fillStyle='#e0f2fe';
  c.beginPath();c.moveTo(72,-2);c.lineTo(86,14);c.lineTo(100,-2);c.closePath();c.fill();
  /* سجادة لعب ملونة تحت البرج والقدمين */
  c.fillStyle='#f59e0b';c.strokeStyle='rgba(146,64,14,.95)';c.lineWidth=3;
  c.beginPath();c.roundRect(-160,58,320,34,12);c.fill();c.stroke();
  c.fillStyle='#ef4444';
  c.beginPath();c.roundRect(-160,58,64,34,12);c.fill();
  c.fillStyle='#06b6d4';
  c.beginPath();c.roundRect(96,58,64,34,12);c.fill();
  /* برج المكعبات المتراكبة: قاعدة عريضة ثم أضيق */
  var cubes228=[
   ['#ef4444',-118,14,46,'أ'],['#06b6d4',-70,14,46,'ب'],['#22c55e',-22,14,46,'ج'],
   ['#a855f7',-94,-32,46,'★'],['#f59e0b',-46,-32,46,'♥'],
   ['#ec4899',-70,-78,46,'د']];
  cubes228.forEach(function(cb228){
   c.fillStyle=cb228[0];c.strokeStyle='rgba(31,41,55,.9)';c.lineWidth=2.6;
   c.beginPath();c.roundRect(cb228[1],cb228[2],cb228[3],cb228[3],7);c.fill();c.stroke();
   c.fillStyle='rgba(255,255,255,.92)';
   c.beginPath();c.roundRect(cb228[1]+8,cb228[2]+8,cb228[3]-16,cb228[3]-16,5);c.fill();
   c.fillStyle=cb228[0];c.font='700 22px sans-serif';
   c.textAlign='center';c.textBaseline='middle';
   c.fillText(cb228[4],cb228[1]+cb228[3]/2,cb228[2]+cb228[3]/2+1)});
  /* مكعبات متناثرة بجوار البرج */
  [['#3b82f6',-148,26],['#eab308',22,30]].forEach(function(sb228){
   c.fillStyle=sb228[0];c.strokeStyle='rgba(31,41,55,.9)';c.lineWidth=2.4;
   c.beginPath();c.roundRect(sb228[1],sb228[2],30,30,6);c.fill();c.stroke();
   c.fillStyle='rgba(255,255,255,.92)';
   c.beginPath();c.arc(sb228[1]+15,sb228[2]+15,6,0,7);c.fill()});
  /* ذراع الصاحب تمتد تضع المكعب الأخير فوق البرج */
  c.strokeStyle='#082f49';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(62,16);c.lineTo(24,-34);c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=11;
  c.beginPath();c.moveTo(24,-34);c.lineTo(-2,-62);c.stroke();
  c.lineCap='butt';
  /* المكعب الأخير في يده فوق قمة البرج */
  c.fillStyle='#14b8a6';c.strokeStyle='rgba(19,78,74,.95)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-30,-124,42,42,7);c.fill();c.stroke();
  c.fillStyle='rgba(255,255,255,.92)';
  c.beginPath();c.roundRect(-22,-116,26,26,5);c.fill();
  c.fillStyle='#0f766e';c.font='700 20px sans-serif';
  c.textAlign='center';c.textBaseline='middle';
  c.fillText('هـ',-9,-102);
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.2;
  c.beginPath();c.ellipse(8,-76,10,11,-.4,0,7);c.fill();c.stroke();
  /* ذراع الصاحب الأخرى مرفوعة فرحًا */
  c.strokeStyle='#082f49';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(110,10);c.lineTo(126,-18);c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=11;
  c.beginPath();c.moveTo(126,-18);c.lineTo(130,-34);c.stroke();
  c.lineCap='butt';
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.2;
  c.beginPath();c.ellipse(131,-38,9,10,.2,0,7);c.fill();c.stroke();
  /* رأس الصاحب: بشرة طبيعية مصرية وشعر داكن */
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.4;
  c.beginPath();c.arc(86,-30,26,0,7);c.fill();c.stroke();
  c.fillStyle='#2b1a0e';
  c.beginPath();c.arc(86,-36,26,Math.PI*1.05,Math.PI*1.95);c.fill();
  c.fillStyle='#ffffff';
  c.beginPath();c.ellipse(76,-28,6,7,0,0,7);c.fill();
  c.beginPath();c.ellipse(96,-28,6,7,0,0,7);c.fill();
  c.fillStyle='#1f2937';
  c.beginPath();c.arc(74,-26,3,0,7);c.fill();
  c.beginPath();c.arc(94,-26,3,0,7);c.fill();
  c.strokeStyle='#1f2937';c.lineWidth=2.8;c.lineCap='round';
  c.beginPath();c.arc(76,-40,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.beginPath();c.arc(96,-40,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.lineCap='butt';
  c.fillStyle='rgba(244,114,182,.5)';
  c.beginPath();c.ellipse(66,-17,6,4,0,0,7);c.fill();
  c.beginPath();c.ellipse(106,-17,6,4,0,0,7);c.fill();
  c.strokeStyle='#7c2d12';c.lineWidth=3;c.lineCap='round';
  c.beginPath();c.arc(86,-17,8,Math.PI*.15,Math.PI*.85);c.stroke();
  c.lineCap='butt';
  /* بالونة كلام برجنا عالي من الصاحب */
  c.fillStyle='rgba(255,255,255,.96)';c.strokeStyle='rgba(8,47,73,.9)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-30,-152,196,42,14);c.fill();c.stroke();
  c.beginPath();c.moveTo(96,-110);c.lineTo(92,-66);c.lineTo(112,-110);c.closePath();
  c.fillStyle='rgba(255,255,255,.96)';c.fill();
  c.fillStyle='#082f49';c.font='700 23px sans-serif';
  c.textAlign='center';c.textBaseline='middle';
  c.fillText('برجنا عالي!',68,-130);
  /* نجوم وقلوب خفيفة حول البرج */
  c.fillStyle='rgba(250,204,21,.95)';
  [[-140,-96],[28,-108]].forEach(function(s228){
   c.save();c.translate(s228[0],s228[1]);
   c.beginPath();
   for(var j228=0;j228<10;j228++){var b228=-Math.PI/2+j228*Math.PI/5;
    var w228=j228%2?4.4:10;
    if(j228===0)c.moveTo(Math.cos(b228)*w228,Math.sin(b228)*w228);
    else c.lineTo(Math.cos(b228)*w228,Math.sin(b228)*w228)}
   c.closePath();c.fill();c.restore()});
  c.fillStyle='rgba(244,114,182,.95)';
  c.save();c.translate(-128,-52);c.scale(.7,.7);
  c.beginPath();c.moveTo(0,8);
  c.bezierCurveTo(-14,-6,-4,-18,0,-8);
  c.bezierCurveTo(4,-18,14,-6,0,8);c.fill();c.restore();
  /* كفنا المفتوحة بأصابع واضحة تتمايل بإيقاع بناء */
  finger(-12,6,-27,-12,9.6); /* إبهامنا */
  [[-17,-36],[-8,-45],[1,-46],[10,-40]].forEach(function(f){finger(f[0]*.75,-4,f[0],f[1],8.6)});
 }else if(kind==='sandfriend'){ /* اعمل بيت رمل مع صاحبك: صاحب بقميص اخضر داكن بجوار بيت رمل بأبراج وعلم صغير وجاروف ودلو يربت على البرج وبالونة بيتنا الرملي وكف تتمايل بايقاع بناء رمل */
  c.fillStyle='rgba(0,0,0,.18)';
  c.beginPath();c.ellipse(0,94,132,10,0,0,7);c.fill();
  /* جسم الصاحب: قميص أخضر داكن */
  c.fillStyle='#0f5132';c.strokeStyle='rgba(6,40,24,.95)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(58,-2,56,92,14);c.fill();c.stroke();
  c.fillStyle='#fef3c7';
  c.beginPath();c.moveTo(72,-2);c.lineTo(86,14);c.lineTo(100,-2);c.closePath();c.fill();
  /* رمل الشاطئ تحت البيت والقدمين */
  c.fillStyle='#fde68a';c.strokeStyle='rgba(146,64,14,.95)';c.lineWidth=3;
  c.beginPath();c.roundRect(-160,58,320,34,12);c.fill();c.stroke();
  c.fillStyle='rgba(217,119,6,.55)';
  [[-140,74],[-96,82],[-40,72],[18,82],[70,74],[128,80]].forEach(function(d229){
   c.beginPath();c.arc(d229[0],d229[1],3,0,7);c.fill()});
  /* بيت/قلعة الرمل: جدار وبابان وبرجان جانبيان وبرج وسط */
  c.fillStyle='#fbbf24';c.strokeStyle='rgba(146,64,14,.95)';c.lineWidth=2.8;
  c.beginPath();c.roundRect(-128,6,104,54,8);c.fill();c.stroke();
  c.beginPath();c.roundRect(-146,-38,40,98,8);c.fill();c.stroke();
  c.beginPath();c.roundRect(-34,-38,40,98,8);c.fill();c.stroke();
  c.beginPath();c.roundRect(-92,-66,44,74,8);c.fill();c.stroke();
  /* شرفات الأبراج */
  c.fillStyle='#f59e0b';
  [[-146,-48],[-34,-48],[-92,-76]].forEach(function(tw229){
   for(var q229=0;q229<3;q229++){c.beginPath();
    c.roundRect(tw229[0]+2+q229*14,tw229[1],10,12,3);c.fill();c.stroke()}});
  /* باب مقوس ونافذتان */
  c.fillStyle='#92400e';
  c.beginPath();c.moveTo(-88,60);c.lineTo(-88,34);
  c.arc(-70,34,18,Math.PI,0);c.lineTo(-52,60);c.closePath();c.fill();
  c.fillStyle='#78350f';
  c.beginPath();c.arc(-126,-14,8,0,7);c.fill();
  c.beginPath();c.arc(-14,-14,8,0,7);c.fill();
  c.beginPath();c.arc(-70,-40,8,0,7);c.fill();
  /* علم صغير على قمة البرج الوسط */
  c.strokeStyle='#78350f';c.lineWidth=3.4;c.lineCap='round';
  c.beginPath();c.moveTo(-70,-76);c.lineTo(-70,-112);c.stroke();
  c.lineCap='butt';
  c.fillStyle='#ef4444';c.strokeStyle='rgba(127,29,29,.95)';c.lineWidth=2.2;
  c.beginPath();c.moveTo(-70,-112);c.lineTo(-38,-103);c.lineTo(-70,-94);
  c.closePath();c.fill();c.stroke();
  /* دلو رمل أحمر بجوار البيت */
  c.fillStyle='#dc2626';c.strokeStyle='rgba(127,29,29,.95)';c.lineWidth=2.6;
  c.beginPath();c.moveTo(14,28);c.lineTo(52,28);c.lineTo(47,60);c.lineTo(19,60);
  c.closePath();c.fill();c.stroke();
  c.fillStyle='#fde68a';
  c.beginPath();c.ellipse(33,28,19,6,0,0,7);c.fill();c.stroke();
  c.strokeStyle='#7f1d1d';c.lineWidth=3;c.lineCap='round';
  c.beginPath();c.arc(33,26,17,Math.PI*1.08,Math.PI*1.92);c.stroke();
  c.lineCap='butt';
  /* جاروف أزرق مغروس في الرمل */
  c.strokeStyle='#92400e';c.lineWidth=6;c.lineCap='round';
  c.beginPath();c.moveTo(-152,44);c.lineTo(-138,14);c.stroke();
  c.lineCap='butt';
  c.fillStyle='#2563eb';c.strokeStyle='rgba(30,58,138,.95)';c.lineWidth=2.4;
  c.beginPath();c.moveTo(-146,12);c.lineTo(-126,4);c.lineTo(-122,24);
  c.lineTo(-142,32);c.closePath();c.fill();c.stroke();
  /* ذراع الصاحب تمتد تربّت على برج الرمل */
  c.strokeStyle='#0f5132';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(62,16);c.lineTo(28,-16);c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=11;
  c.beginPath();c.moveTo(28,-16);c.lineTo(6,-34);c.stroke();
  c.lineCap='butt';
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.2;
  c.beginPath();c.ellipse(2,-38,10,11,-.4,0,7);c.fill();c.stroke();
  /* ذراع الصاحب الأخرى مرفوعة فرحًا */
  c.strokeStyle='#0f5132';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(110,10);c.lineTo(126,-18);c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=11;
  c.beginPath();c.moveTo(126,-18);c.lineTo(130,-34);c.stroke();
  c.lineCap='butt';
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.2;
  c.beginPath();c.ellipse(131,-38,9,10,.2,0,7);c.fill();c.stroke();
  /* رأس الصاحب: بشرة طبيعية مصرية وشعر داكن */
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.4;
  c.beginPath();c.arc(86,-30,26,0,7);c.fill();c.stroke();
  c.fillStyle='#2b1a0e';
  c.beginPath();c.arc(86,-36,26,Math.PI*1.05,Math.PI*1.95);c.fill();
  c.fillStyle='#ffffff';
  c.beginPath();c.ellipse(76,-28,6,7,0,0,7);c.fill();
  c.beginPath();c.ellipse(96,-28,6,7,0,0,7);c.fill();
  c.fillStyle='#1f2937';
  c.beginPath();c.arc(74,-26,3,0,7);c.fill();
  c.beginPath();c.arc(94,-26,3,0,7);c.fill();
  c.strokeStyle='#1f2937';c.lineWidth=2.8;c.lineCap='round';
  c.beginPath();c.arc(76,-40,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.beginPath();c.arc(96,-40,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.lineCap='butt';
  c.fillStyle='rgba(244,114,182,.5)';
  c.beginPath();c.ellipse(66,-17,6,4,0,0,7);c.fill();
  c.beginPath();c.ellipse(106,-17,6,4,0,0,7);c.fill();
  c.strokeStyle='#7c2d12';c.lineWidth=3;c.lineCap='round';
  c.beginPath();c.arc(86,-17,8,Math.PI*.15,Math.PI*.85);c.stroke();
  c.lineCap='butt';
  /* بالونة كلام بيتنا الرملي من الصاحب */
  c.fillStyle='rgba(255,255,255,.96)';c.strokeStyle='rgba(15,81,50,.9)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-30,-152,196,42,14);c.fill();c.stroke();
  c.beginPath();c.moveTo(96,-110);c.lineTo(92,-66);c.lineTo(112,-110);c.closePath();
  c.fillStyle='rgba(255,255,255,.96)';c.fill();
  c.fillStyle='#0f5132';c.font='700 23px sans-serif';
  c.textAlign='center';c.textBaseline='middle';
  c.fillText('بيتنا الرملي!',68,-130);
  /* نجوم وقلوب خفيفة حول بيت الرمل */
  c.fillStyle='rgba(250,204,21,.95)';
  [[-150,-96],[28,-108]].forEach(function(s229){
   c.save();c.translate(s229[0],s229[1]);
   c.beginPath();
   for(var j229=0;j229<10;j229++){var b229=-Math.PI/2+j229*Math.PI/5;
    var w229=j229%2?4.4:10;
    if(j229===0)c.moveTo(Math.cos(b229)*w229,Math.sin(b229)*w229);
    else c.lineTo(Math.cos(b229)*w229,Math.sin(b229)*w229)}
   c.closePath();c.fill();c.restore()});
  c.fillStyle='rgba(244,114,182,.95)';
  c.save();c.translate(-140,-64);c.scale(.7,.7);
  c.beginPath();c.moveTo(0,8);
  c.bezierCurveTo(-14,-6,-4,-18,0,-8);
  c.bezierCurveTo(4,-18,14,-6,0,8);c.fill();c.restore();
  /* كفنا المفتوحة بأصابع واضحة تتمايل بإيقاع بناء رمل */
  finger(-12,6,-27,-12,9.6); /* إبهامنا */
  [[-17,-36],[-8,-45],[1,-46],[10,-40]].forEach(function(f){finger(f[0]*.75,-4,f[0],f[1],8.6)});
 }else if(kind==='hidefriend'){ /* العب استغماية مع صاحبك: صاحب بقميص بنفسجي داكن يطل من وراء شجرة كبيرة وشجيرة واثار اقدام وشمس يلوح فرحا وبالونة لقيتك وكف تتمايل بايقاع بحث */
  c.fillStyle='rgba(0,0,0,.18)';
  c.beginPath();c.ellipse(0,94,132,10,0,0,7);c.fill();
  /* عشب الحديقة */
  c.fillStyle='#86efac';c.strokeStyle='rgba(22,101,52,.95)';c.lineWidth=3;
  c.beginPath();c.roundRect(-165,52,330,40,14);c.fill();c.stroke();
  c.strokeStyle='#16a34a';c.lineWidth=2.6;c.lineCap='round';
  [[-150,66],[-108,74],[-58,64],[6,72],[58,64],[116,72],[150,64]].forEach(function(g230){
   c.beginPath();c.moveTo(g230[0],g230[1]+10);c.lineTo(g230[0]-4,g230[1]-4);
   c.moveTo(g230[0]+6,g230[1]+10);c.lineTo(g230[0]+10,g230[1]-5);c.stroke()});
  c.lineCap='butt';
  /* آثار أقدام منقطة تقود إلى الشجرة */
  c.fillStyle='rgba(146,64,14,.75)';
  [[-148,84],[-118,76],[-88,84],[-58,76],[-28,84]].forEach(function(f230){
   c.beginPath();c.ellipse(f230[0],f230[1],8,4.5,-.4,0,7);c.fill()});
  /* جسم الصاحب يطل من يمين الجذع: قميص بنفسجي داكن */
  c.fillStyle='#5b2a86';c.strokeStyle='rgba(46,16,101,.95)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(34,-2,56,92,14);c.fill();c.stroke();
  c.fillStyle='#fef3c7';
  c.beginPath();c.moveTo(48,-2);c.lineTo(62,14);c.lineTo(76,-2);c.closePath();c.fill();
  /* جذع الشجرة الكبيرة أمام نصف الصاحب */
  c.fillStyle='#92400e';c.strokeStyle='rgba(69,26,3,.95)';c.lineWidth=3;
  c.beginPath();c.moveTo(-58,92);c.lineTo(-44,-64);c.lineTo(-6,-64);c.lineTo(8,92);
  c.closePath();c.fill();c.stroke();
  c.strokeStyle='rgba(69,26,3,.65)';c.lineWidth=3;c.lineCap='round';
  c.beginPath();c.moveTo(-38,70);c.quadraticCurveTo(-30,10,-34,-44);c.stroke();
  c.beginPath();c.moveTo(-16,78);c.quadraticCurveTo(-20,20,-14,-36);c.stroke();
  c.lineCap='butt';
  /* أغصان وأوراق الشجرة */
  c.strokeStyle='#78350f';c.lineWidth=9;c.lineCap='round';
  c.beginPath();c.moveTo(-26,-58);c.lineTo(-84,-96);c.stroke();
  c.beginPath();c.moveTo(-24,-60);c.lineTo(28,-100);c.stroke();
  c.lineCap='butt';
  c.fillStyle='#22c55e';c.strokeStyle='rgba(21,128,61,.95)';c.lineWidth=2.6;
  [[-96,-104,42],[-40,-128,50],[22,-112,44],[-72,-76,36],[8,-78,34]].forEach(function(l230){
   c.beginPath();c.arc(l230[0],l230[1],l230[2],0,7);c.fill();c.stroke()});
  c.fillStyle='#4ade80';
  [[-104,-116,16],[-48,-140,18],[16,-124,15]].forEach(function(l230){
   c.beginPath();c.arc(l230[0],l230[1],l230[2],0,7);c.fill()});
  /* تفاحات حمراء صغيرة في الأوراق */
  c.fillStyle='#ef4444';
  [[-88,-92],[-30,-108],[26,-96]].forEach(function(a230){
   c.beginPath();c.arc(a230[0],a230[1],6,0,7);c.fill()});
  /* شجيرة يسار الجذع يختبئ خلفها جزء من المشهد */
  c.fillStyle='#16a34a';c.strokeStyle='rgba(20,83,45,.95)';c.lineWidth=2.4;
  [[-128,58,30],[-96,48,34],[-66,58,28]].forEach(function(b230){
   c.beginPath();c.arc(b230[0],b230[1],b230[2],0,7);c.fill();c.stroke()});
  c.fillStyle='#f472b6';
  [[-130,46],[-98,36],[-70,50]].forEach(function(fl230){
   c.beginPath();c.arc(fl230[0],fl230[1],5,0,7);c.fill()});
  /* شمس صغيرة بوجه فرحان */
  c.fillStyle='#fde047';c.strokeStyle='rgba(161,98,7,.95)';c.lineWidth=2.4;
  c.beginPath();c.arc(142,-118,24,0,7);c.fill();c.stroke();
  c.strokeStyle='#f59e0b';c.lineWidth=3.4;c.lineCap='round';
  for(var r230=0;r230<8;r230++){var an230=r230*Math.PI/4;
   c.beginPath();c.moveTo(142+Math.cos(an230)*29,-118+Math.sin(an230)*29);
   c.lineTo(142+Math.cos(an230)*38,-118+Math.sin(an230)*38);c.stroke()}
  c.lineCap='butt';
  c.fillStyle='#1f2937';
  c.beginPath();c.arc(134,-122,2.6,0,7);c.fill();
  c.beginPath();c.arc(150,-122,2.6,0,7);c.fill();
  c.strokeStyle='#92400e';c.lineWidth=2.6;c.lineCap='round';
  c.beginPath();c.arc(142,-114,7,Math.PI*.15,Math.PI*.85);c.stroke();
  c.lineCap='butt';
  /* ذراع الصاحب تلوّح فرحًا بعدما وُجد */
  c.strokeStyle='#5b2a86';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(86,10);c.lineTo(112,-20);c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=11;
  c.beginPath();c.moveTo(112,-20);c.lineTo(118,-38);c.stroke();
  c.lineCap='butt';
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.2;
  c.beginPath();c.ellipse(119,-43,9,11,.25,0,7);c.fill();c.stroke();
  /* ذراعه الأخرى تمسك الجذع */
  c.strokeStyle='#5b2a86';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(38,16);c.lineTo(12,-6);c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=11;
  c.beginPath();c.moveTo(12,-6);c.lineTo(2,-16);c.stroke();
  c.lineCap='butt';
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.2;
  c.beginPath();c.ellipse(-1,-19,9,10,-.3,0,7);c.fill();c.stroke();
  /* رأس الصاحب: بشرة طبيعية مصرية وشعر داكن */
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.4;
  c.beginPath();c.arc(62,-30,26,0,7);c.fill();c.stroke();
  c.fillStyle='#2b1a0e';
  c.beginPath();c.arc(62,-36,26,Math.PI*1.05,Math.PI*1.95);c.fill();
  c.fillStyle='#ffffff';
  c.beginPath();c.ellipse(52,-28,6,7,0,0,7);c.fill();
  c.beginPath();c.ellipse(72,-28,6,7,0,0,7);c.fill();
  c.fillStyle='#1f2937';
  c.beginPath();c.arc(50,-26,3,0,7);c.fill();
  c.beginPath();c.arc(70,-26,3,0,7);c.fill();
  c.strokeStyle='#1f2937';c.lineWidth=2.8;c.lineCap='round';
  c.beginPath();c.arc(52,-40,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.beginPath();c.arc(72,-40,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.lineCap='butt';
  c.fillStyle='rgba(244,114,182,.5)';
  c.beginPath();c.ellipse(42,-17,6,4,0,0,7);c.fill();
  c.beginPath();c.ellipse(82,-17,6,4,0,0,7);c.fill();
  c.strokeStyle='#7c2d12';c.lineWidth=3;c.lineCap='round';
  c.beginPath();c.arc(62,-17,8,Math.PI*.15,Math.PI*.85);c.stroke();
  c.lineCap='butt';
  /* بالونة كلام لقيتك من الصاحب */
  c.fillStyle='rgba(255,255,255,.96)';c.strokeStyle='rgba(91,42,134,.9)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(6,-152,150,42,14);c.fill();c.stroke();
  c.beginPath();c.moveTo(70,-110);c.lineTo(64,-66);c.lineTo(88,-110);c.closePath();
  c.fillStyle='rgba(255,255,255,.96)';c.fill();
  c.fillStyle='#5b2a86';c.font='700 24px sans-serif';
  c.textAlign='center';c.textBaseline='middle';
  c.fillText('لقيتك!',81,-130);
  /* نجوم وقلوب خفيفة حول الشجرة */
  c.fillStyle='rgba(250,204,21,.95)';
  [[-152,-96],[116,-66]].forEach(function(s230){
   c.save();c.translate(s230[0],s230[1]);
   c.beginPath();
   for(var j230=0;j230<10;j230++){var b230=-Math.PI/2+j230*Math.PI/5;
    var w230=j230%2?4.4:10;
    if(j230===0)c.moveTo(Math.cos(b230)*w230,Math.sin(b230)*w230);
    else c.lineTo(Math.cos(b230)*w230,Math.sin(b230)*w230)}
   c.closePath();c.fill();c.restore()});
  c.fillStyle='rgba(244,114,182,.95)';
  c.save();c.translate(-146,-58);c.scale(.7,.7);
  c.beginPath();c.moveTo(0,8);
  c.bezierCurveTo(-14,-6,-4,-18,0,-8);
  c.bezierCurveTo(4,-18,14,-6,0,8);c.fill();c.restore();
  /* كفنا المفتوحة بأصابع واضحة تتمايل بإيقاع بحث */
  finger(-12,6,-27,-12,9.6); /* إبهامنا */
  [[-17,-36],[-8,-45],[1,-46],[10,-40]].forEach(function(f){finger(f[0]*.75,-4,f[0],f[1],8.6)});

 }else if(kind==='ropefriend'){ /* العب نط الحبل مع صاحبك: صاحب بقميص عنابي وردي داكن ينط فوق حبل قفز دوار بمقبضين على عشب وشمس وبالونة نط معايا وكف تتمايل بايقاع نط */
  c.fillStyle='rgba(0,0,0,.18)';
  c.beginPath();c.ellipse(0,94,132,10,0,0,7);c.fill();
  /* عشب الحديقة */
  c.fillStyle='#86efac';c.strokeStyle='rgba(22,101,52,.95)';c.lineWidth=3;
  c.beginPath();c.roundRect(-165,52,330,40,14);c.fill();c.stroke();
  c.strokeStyle='#16a34a';c.lineWidth=2.6;c.lineCap='round';
  [[-150,66],[-108,74],[-58,64],[6,72],[58,64],[116,72],[150,64]].forEach(function(g231){
   c.beginPath();c.moveTo(g231[0],g231[1]+10);c.lineTo(g231[0]-4,g231[1]-4);
   c.moveTo(g231[0]+6,g231[1]+10);c.lineTo(g231[0]+10,g231[1]-5);c.stroke()});
  c.lineCap='butt';
  /* ورد صغير على العشب */
  c.fillStyle='#f472b6';
  [[-140,80],[-84,86],[96,84],[146,78]].forEach(function(fl231){
   c.beginPath();c.arc(fl231[0],fl231[1],4.6,0,7);c.fill()});
  c.fillStyle='#fde047';
  [[-140,80],[-84,86],[96,84],[146,78]].forEach(function(fl231){
   c.beginPath();c.arc(fl231[0],fl231[1],1.8,0,7);c.fill()});
  /* ظل الصاحب على الأرض وهو في الهواء */
  c.fillStyle='rgba(20,83,45,.35)';
  c.beginPath();c.ellipse(56,88,44,7,0,0,7);c.fill();
  /* أقواس حركة دوران الحبل */
  c.strokeStyle='rgba(236,72,153,.45)';c.lineWidth=3.4;c.lineCap='round';
  c.beginPath();c.ellipse(56,-6,112,128,-.06,Math.PI*1.08,Math.PI*1.42);c.stroke();
  c.beginPath();c.ellipse(56,-6,112,128,-.06,Math.PI*.08,Math.PI*.42);c.stroke();
  c.lineCap='butt';
  /* حبل القفز الدوّار حول الصاحب */
  c.strokeStyle='#db2777';c.lineWidth=5.4;c.lineCap='round';
  c.beginPath();c.ellipse(56,-6,98,116,-.06,0,7);c.stroke();
  c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=1.8;
  c.setLineDash([7,9]);
  c.beginPath();c.ellipse(56,-6,98,116,-.06,0,7);c.stroke();
  c.setLineDash([]);
  c.lineCap='butt';
  /* ساقا الصاحب مثنيتان في النطة: بنطلون قصير وحذاء رياضي */
  c.strokeStyle='#c68642';c.lineWidth=12;c.lineCap='round';
  c.beginPath();c.moveTo(44,38);c.lineTo(30,58);c.lineTo(38,74);c.stroke();
  c.beginPath();c.moveTo(70,38);c.lineTo(86,56);c.lineTo(80,74);c.stroke();
  c.lineCap='butt';
  c.fillStyle='#1d4ed8';c.strokeStyle='rgba(30,58,138,.95)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(28,24,58,26,9);c.fill();c.stroke();
  c.fillStyle='#ffffff';c.strokeStyle='rgba(100,116,139,.95)';c.lineWidth=2.2;
  c.beginPath();c.roundRect(24,70,30,13,6);c.fill();c.stroke();
  c.beginPath();c.roundRect(66,70,30,13,6);c.fill();c.stroke();
  c.fillStyle='#ef4444';
  c.beginPath();c.roundRect(24,78,30,5,2);c.fill();
  c.beginPath();c.roundRect(66,78,30,5,2);c.fill();
  /* جسم الصاحب: قميص عنابي وردي داكن */
  c.fillStyle='#7c1d3f';c.strokeStyle='rgba(80,7,36,.95)';c.lineWidth=2.4;
  c.beginPath();c.roundRect(28,-26,58,56,14);c.fill();c.stroke();
  c.fillStyle='#fef3c7';
  c.beginPath();c.moveTo(43,-26);c.lineTo(57,-10);c.lineTo(71,-26);c.closePath();c.fill();
  c.fillStyle='rgba(255,255,255,.9)';
  c.beginPath();c.arc(57,8,7,0,7);c.fill();
  c.fillStyle='#7c1d3f';c.font='700 11px sans-serif';
  c.textAlign='center';c.textBaseline='middle';
  c.fillText('نط',57,8);
  /* ذراعا الصاحب ممدودتان للمقبضين */
  c.strokeStyle='#7c1d3f';c.lineWidth=14;c.lineCap='round';
  c.beginPath();c.moveTo(32,-12);c.lineTo(-16,2);c.stroke();
  c.beginPath();c.moveTo(82,-12);c.lineTo(128,2);c.stroke();
  c.strokeStyle='#c68642';c.lineWidth=11;
  c.beginPath();c.moveTo(-16,2);c.lineTo(-34,6);c.stroke();
  c.beginPath();c.moveTo(128,2);c.lineTo(146,6);c.stroke();
  c.lineCap='butt';
  /* مقبضا الحبل الخشبيان في يديه */
  c.fillStyle='#b45309';c.strokeStyle='rgba(120,53,15,.95)';c.lineWidth=2.2;
  c.save();c.translate(-40,4);c.rotate(.5);
  c.beginPath();c.roundRect(-6,-20,12,40,6);c.fill();c.stroke();c.restore();
  c.save();c.translate(152,4);c.rotate(-.5);
  c.beginPath();c.roundRect(-6,-20,12,40,6);c.fill();c.stroke();c.restore();
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.2;
  c.beginPath();c.ellipse(-38,6,9,11,.4,0,7);c.fill();c.stroke();
  c.beginPath();c.ellipse(150,6,9,11,-.4,0,7);c.fill();c.stroke();
  /* رأس الصاحب: بشرة طبيعية مصرية وشعر داكن */
  c.fillStyle='#c68642';c.strokeStyle='rgba(90,45,20,.9)';c.lineWidth=2.4;
  c.beginPath();c.arc(57,-52,26,0,7);c.fill();c.stroke();
  c.fillStyle='#2b1a0e';
  c.beginPath();c.arc(57,-58,26,Math.PI*1.05,Math.PI*1.95);c.fill();
  c.beginPath();c.arc(44,-76,7,0,7);c.fill();
  c.beginPath();c.arc(58,-80,8,0,7);c.fill();
  c.beginPath();c.arc(71,-75,7,0,7);c.fill();
  c.fillStyle='#ffffff';
  c.beginPath();c.ellipse(47,-50,6,7,0,0,7);c.fill();
  c.beginPath();c.ellipse(67,-50,6,7,0,0,7);c.fill();
  c.fillStyle='#1f2937';
  c.beginPath();c.arc(45,-48,3,0,7);c.fill();
  c.beginPath();c.arc(65,-48,3,0,7);c.fill();
  c.strokeStyle='#1f2937';c.lineWidth=2.8;c.lineCap='round';
  c.beginPath();c.arc(47,-62,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.beginPath();c.arc(67,-62,6,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.lineCap='butt';
  c.fillStyle='rgba(244,114,182,.5)';
  c.beginPath();c.ellipse(37,-39,6,4,0,0,7);c.fill();
  c.beginPath();c.ellipse(77,-39,6,4,0,0,7);c.fill();
  c.strokeStyle='#7c2d12';c.lineWidth=3;c.lineCap='round';
  c.beginPath();c.arc(57,-39,8,Math.PI*.15,Math.PI*.85);c.stroke();
  c.lineCap='butt';
  /* شمس صغيرة بوجه فرحان */
  c.fillStyle='#fde047';c.strokeStyle='rgba(161,98,7,.95)';c.lineWidth=2.4;
  c.beginPath();c.arc(142,-118,24,0,7);c.fill();c.stroke();
  c.strokeStyle='#f59e0b';c.lineWidth=3.4;c.lineCap='round';
  for(var r231=0;r231<8;r231++){var an231=r231*Math.PI/4;
   c.beginPath();c.moveTo(142+Math.cos(an231)*29,-118+Math.sin(an231)*29);
   c.lineTo(142+Math.cos(an231)*38,-118+Math.sin(an231)*38);c.stroke()}
  c.lineCap='butt';
  c.fillStyle='#1f2937';
  c.beginPath();c.arc(134,-122,2.6,0,7);c.fill();
  c.beginPath();c.arc(150,-122,2.6,0,7);c.fill();
  c.strokeStyle='#92400e';c.lineWidth=2.6;c.lineCap='round';
  c.beginPath();c.arc(142,-114,7,Math.PI*.15,Math.PI*.85);c.stroke();
  c.lineCap='butt';
  /* بالونة كلام نط معايا من الصاحب */
  c.fillStyle='rgba(255,255,255,.96)';c.strokeStyle='rgba(124,29,63,.9)';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-162,-152,146,42,14);c.fill();c.stroke();
  c.beginPath();c.moveTo(-30,-110);c.lineTo(28,-66);c.lineTo(-6,-110);c.closePath();
  c.fillStyle='rgba(255,255,255,.96)';c.fill();
  c.fillStyle='#7c1d3f';c.font='700 24px sans-serif';
  c.textAlign='center';c.textBaseline='middle';
  c.fillText('نط معايا!',-89,-130);
  /* نجوم وقلوب خفيفة حول الحبل */
  c.fillStyle='rgba(250,204,21,.95)';
  [[-152,-96],[116,-66]].forEach(function(s231){
   c.save();c.translate(s231[0],s231[1]);
   c.beginPath();
   for(var j231=0;j231<10;j231++){var b231=-Math.PI/2+j231*Math.PI/5;
    var w231=j231%2?4.4:10;
    if(j231===0)c.moveTo(Math.cos(b231)*w231,Math.sin(b231)*w231);
    else c.lineTo(Math.cos(b231)*w231,Math.sin(b231)*w231)}
   c.closePath();c.fill();c.restore()});
  c.fillStyle='rgba(244,114,182,.95)';
  c.save();c.translate(-146,-58);c.scale(.7,.7);
  c.beginPath();c.moveTo(0,8);
  c.bezierCurveTo(-14,-6,-4,-18,0,-8);
  c.bezierCurveTo(4,-18,14,-6,0,8);c.fill();c.restore();
  /* كفنا المفتوحة بأصابع واضحة تتمايل بإيقاع نط */
  finger(-12,6,-27,-12,9.6); /* إبهامنا */
  [[-17,-36],[-8,-45],[1,-46],[10,-40]].forEach(function(f){finger(f[0]*.75,-4,f[0],f[1],8.6)});
 }else{ /* wave: كف مفتوح بأصابع متباعدة */
  [[-13,-24],[-5,-31],[4,-30],[12,-22]].forEach(function(f){finger(f[0]*.66,-6,f[0],f[1],7.6)});
  finger(11,4,21,-6,8); /* إبهام جانبي */
 }
 /* الكف فوق قواعد الأصابع */
 c.fillStyle=skin;c.strokeStyle=edge;c.lineWidth=2.2;
 c.beginPath();c.roundRect(-14,-9,28,29,10);c.fill();c.stroke();
 c.strokeStyle='rgba(90,45,20,.35)';c.lineWidth=1.6;
 c.beginPath();c.arc(0,7,7,Math.PI*.15,Math.PI*.8);c.stroke();
 c.restore()}
/* جولة 45: ذراع مفصلية متصلة — الكتف يُشتق من مرساة فم البطل
   في وضعه الحالي (جانب الجسم أسفل الرقبة)، والكوع يُحسب بحلّ
   عكسي حتمي: منتصف الكتف-الرسغ مزاح عموديًا للخارج والأسفل
   بمقدار محدود متصل، فتنثني الذراع طبيعيًا في كل إيماءة
   (تصفيق: كوعان للخارج، تلويح: ذراع مرفوعة) ولا تنفصل اليد
   عن الجسم أبدًا. عضد وساعد بلون بشرة البطل ومفصل كوع وكتف. */
function armAt45(sx,sy,wx,wy,ch,side){
 var mx=(sx+wx)/2,my=(sy+wy)/2,dx=wx-sx,dy=wy-sy;
 var dist=Math.max(1,Math.hypot(dx,dy));
 var bend=Math.max(ch*.045,Math.min(ch*.13,dist*.38));
 /* الكوع دائمًا للخارج والأسفل في فضاء الشاشة (اتجاه ثابت لكل
    جانب) فلا يقفز عند تغير اتجاه الذراع ولا يدخل الجسم في التصفيق */
 return{shoulder:[sx,sy],elbow:[mx+side*bend*.78,my+bend*.66],wrist:[wx,wy],bend:bend,dist:dist}}
/* جولة 46: كمّ بلون ملابس البطل الحقيقي — اللون الغالب في جذع
   صورة البطل (شريط 40–60% ارتفاعًا) يُعيَّن مرة واحدة لكل بطل/وضع
   ويُخزَّن، فيغطي العضد وغطاء الكتف بكمّ مطابق (أخضر الولد، أبيض
   الطبيب، بنفسجي الجدة) بدل ذراع عارية لا تطابق الملابس، مع ظل
   ناعم أسفل الذراع وتناقص سمك نحو الرسغ وحافة كمّ أغمق. */
function dominantColor46(data,w,h){
 var buckets={},best=null,bestN=0;
 for(var y=Math.floor(h*.40);y<h*.60;y+=2)for(var x=Math.floor(w*.32);x<w*.68;x+=2){
  var i=(y*w+x)*4;if(data[i+3]<200)continue;
  var k=(data[i]>>5)+','+(data[i+1]>>5)+','+(data[i+2]>>5);
  var b=buckets[k]||(buckets[k]={n:0,r:0,g:0,b:0});
  b.n++;b.r+=data[i];b.g+=data[i+1];b.b+=data[i+2];
  if(b.n>bestN){bestN=b.n;best=b}}
 if(!best||bestN<12)return null;
 return 'rgb('+Math.round(best.r/best.n)+','+Math.round(best.g/best.n)+','+Math.round(best.b/best.n)+')'}
function shade46(col,f){
 var m=/(\d+),(\d+),(\d+)/.exec(col||'');if(!m)return col;
 return 'rgb('+Math.min(255,Math.round(m[1]*f))+','+Math.min(255,Math.round(m[2]*f))+','+Math.min(255,Math.round(m[3]*f))+')'}
var _sleeveCache46={};
function sleeveColor46(heroId,pose,img){
 var key=(heroId||'kid')+'|'+(pose||'stand');
 if(_sleeveCache46[key])return _sleeveCache46[key];
 if(!img||!img.complete||!img.naturalWidth)return null;
 try{
  var cv=document.createElement('canvas');cv.height=120;
  cv.width=Math.max(24,Math.round(120*img.naturalWidth/img.naturalHeight));
  var cx2=cv.getContext('2d');cx2.drawImage(img,0,0,cv.width,cv.height);
  var col=dominantColor46(cx2.getImageData(0,0,cv.width,cv.height).data,cv.width,cv.height);
  if(col)_sleeveCache46[key]=col;
  return col;
 }catch(e){return null}}
function drawArm45(c,arm,ch,skin,sleeve){
 var sh=arm.shoulder,el=arm.elbow,wr=arm.wrist;
 sleeve=sleeve||skin;
 c.save();c.lineCap='round';c.lineJoin='round';
 function seg(a,b,w,col){c.strokeStyle='rgba(90,45,20,.55)';c.lineWidth=w+3;
  c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke();
  c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(a[0],a[1]);c.lineTo(b[0],b[1]);c.stroke()}
 function lerp(a,b,k){return[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k]}
 /* ظل ناعم أسفل الذراع يفصلها عن الخلفية */
 c.strokeStyle='rgba(20,10,40,.28)';c.lineWidth=ch*.06;
 c.beginPath();c.moveTo(sh[0],sh[1]+ch*.016);c.lineTo(el[0],el[1]+ch*.016);c.lineTo(wr[0],wr[1]+ch*.016);c.stroke();
 /* عضد: كمّ بلون الملابس أول 62% بسمك متناقص، ثم بشرة حتى الكوع */
 seg(sh,lerp(sh,el,.34),ch*.062,sleeve);
 seg(lerp(sh,el,.30),lerp(sh,el,.62),ch*.056,sleeve);
 seg(lerp(sh,el,.58),el,ch*.048,skin);
 /* حافة كمّ أغمق عند نهاية الكمّ */
 var cuff=lerp(sh,el,.62);
 c.strokeStyle=shade46(sleeve,.72);c.lineWidth=ch*.014;
 c.beginPath();c.arc(cuff[0],cuff[1],ch*.027,0,7);c.stroke();
 /* ساعد بلون البشرة متناقص نحو الرسغ */
 seg(el,lerp(el,wr,.55),ch*.044,skin);
 seg(lerp(el,wr,.50),wr,ch*.037,skin);
 /* غطاء كتف بلون الكمّ يخفي مفصل الذراع الأصلية */
 c.fillStyle=sleeve;c.strokeStyle='rgba(90,45,20,.55)';c.lineWidth=2;
 c.beginPath();c.ellipse(sh[0],sh[1],ch*.046,ch*.040,0,0,7);c.fill();c.stroke();
 c.fillStyle=skin;c.beginPath();c.arc(el[0],el[1],ch*.024,0,7);c.fill();c.stroke(); /* كوع */
 c.restore();return arm}
/* جولة 51: إخفاء ذراع البطل الأصلية في جهة الإيماءة — قبلها كانت
   ذراع الحركة تُرسم فوق الصورة الثابتة فتظهر ذراع ثالثة بجانبها.
   التحليل من ألفا الصورة نفسها: في كل صف بين 42% و78% ارتفاعًا،
   الجزء الجانبي المنفصل عن الجذع بفجوة شفافة والمحصور خارج 79%
   (يمين) أو داخل 21% (يسار) هو ذراع أصلية فيُمسح من نسخة مخزنة؛
   ما التصق بالجذع (عباءة/فستان/شعر) لا يُمس أبدًا، وجذع الكتف
   المتبقي يغطيه كمّ ذراع الحركة. الجهة بلا إيماءة تبقى كما هي. */
var _armHideCache51={};
function armSides51(sc,idx,p,total,level){
 var g=gestureAt44(gestureFor44(sc,idx,p,total,level),0,level,p);
 var sides=[];g.hands.forEach(function(h){var s=h.dx<0?-1:1;if(sides.indexOf(s)<0)sides.push(s)});
 return sides}
function heroNoArm51(img,sides){
 if(!img||!img.complete||!img.naturalWidth||!sides||!sides.length)return img;
 var key=(img.currentSrc||img.src||'')+'|'+sides.slice().sort().join(',');
 if(_armHideCache51[key])return _armHideCache51[key];
 try{
  var H=300,W=Math.max(24,Math.round(H*img.naturalWidth/img.naturalHeight));
  var cv=document.createElement('canvas');cv.width=W;cv.height=H;
  var cx2=cv.getContext('2d');cx2.drawImage(img,0,0,W,H);
  var data=cx2.getImageData(0,0,W,H).data;
  cx2.globalCompositeOperation='destination-out';cx2.fillStyle='#000';
  var erased=0;
  for(var y=Math.floor(H*.42);y<H*.78;y+=2){
   var runs=[],s=-1;
   for(var x=0;x<W;x++){
    var op=data[(y*W+x)*4+3]>128;
    if(op&&s<0)s=x;
    if(!op&&s>=0){runs.push([s,x-1]);s=-1}}
   if(s>=0)runs.push([s,W-1]);
   if(runs.length<2)continue;
   sides.forEach(function(side){
    var r=side>0?runs[runs.length-1]:runs[0];
    var inner=side>0?r[0]/W:r[1]/W,outer=side>0?r[1]/W:r[0]/W;
    var gap=side>0?(r[0]-runs[runs.length-2][1])/W:(runs[1][0]-r[1])/W;
    if(gap<.015||(r[1]-r[0])/W>.25)return;
    if(side>0&&inner<.79)return;
    if(side<0&&inner>.21)return;
    cx2.fillRect(r[0]-1,y-1,(r[1]-r[0])+3,4);erased++})}
  cv._erased51=erased;
  _armHideCache51[key]=cv;return cv;
 }catch(e){return img}}
function drawGesture44(c,cx,top,cw,ch,sc,idx,p,total,t,level,hero,u,pose,heroId,heroImg){
 var kind=gestureFor44(sc,idx,p,total,level);
 var g=gestureAt44(kind,t,level,p,Math.max(farewellAt98(sc,p),greetAt99(sc,p),celebrateAt100(sc,idx,p,total),surpriseAt101(sc,p),sadAt102(sc,p),thinkAt103(sc,p),angryAt104(sc,p),fearAt106(sc,p),loveAt107(sc,p),laughAt108(sc,p),yawnAt109(sc,p),cryAt110(sc,p),winAt111(sc,p),shrugAt112(sc,p),duaAt113(sc,p),salamAt115(sc,p),stopAt116(sc,p),beckonAt117(sc,p),selfAt118(sc,p),listenAt119(sc,p),okAt120(sc,p),letsgoAt121(sc,p),nonoAt122(sc,p),ideaAt123(sc,p),hugAt125(sc,p),sorryAt126(sc,p),pleaseAt127(sc,p),bravoAt128(sc,p),calmAt129(sc,p),whisperAt130(sc,p),warnAt131(sc,p),waitAt132(sc,p),countAt133(sc,p),focusAt135(sc,p),sleepAt136(sc,p),strongAt137(sc,p),coldAt138(sc,p),thirstyAt139(sc,p),hungryAt140(sc,p),sickAt141(sc,p),tiredAt142(sc,p),hotAt143(sc,p),sleepyAt144(sc,p),makeupAt146(sc,p),danceAt147(sc,p),readAt148(sc,p),ballAt149(sc,p),paintAt153(sc,p),washAt154(sc,p),eatAt155(sc,p),wakeAt156(sc,p),brushAt157(sc,p),dressAt158(sc,p),bagAt159(sc,p),busAt160(sc,p),schoolAt161(sc,p),raiseAt162(sc,p),writeAt164(sc,p),recessAt165(sc,p),homeAt166(sc,p),dinnerAt167(sc,p),storyAt168(sc,p),pajamaAt169(sc,p),lightsAt170(sc,p),eyesAt171(sc,p),openeyesAt172(sc,p),facewashAt173(sc,p),hairAt174(sc,p),shoesAt175(sc,p),doorAt176(sc,p),walkAt177(sc,p),crossAt178(sc,p),queueAt179(sc,p),hangbagAt180(sc,p),sitAt181(sc,p),notebookAt182(sc,p),lessonAt183(sc,p),reviewAt184(sc,p),solveAt185(sc,p),openbookAt186(sc,p),closebookAt187(sc,p),packbookAt188(sc,p),wearbagAt189(sc,p),closedoorAt190(sc,p),closewindowAt191(sc,p),eraseboardAt192(sc,p),distributeAt193(sc,p),collectAt194(sc,p),openbagAt195(sc,p),closebagAt196(sc,p),leaveclassAt197(sc,p),waitfriendAt198(sc,p),holdhandAt199(sc,p),greetfriendAt200(sc,p),playfriendAt201(sc,p),laughfriendAt202(sc,p),encouragefriendAt203(sc,p),helpfriendAt204(sc,p),sharefriendAt205(sc,p),listenfriendAt206(sc,p),apologizefriendAt207(sc,p),farewellfriendAt208(sc,p),reconcilefriendAt209(sc,p),visitfriendAt210(sc,p),thankfriendAt211(sc,p),celebratefriendAt212(sc,p),surprisefriendAt213(sc,p),singfriendAt214(sc,p),drawfriendAt215(sc,p),readfriendAt216(sc,p),cookfriendAt217(sc,p),plantfriendAt218(sc,p),studyfriendAt219(sc,p),bikefriendAt220(sc,p),swimfriendAt221(sc,p),chessfriendAt222(sc,p),dominofriendAt223(sc,p),puzzlefriendAt224(sc,p),moviefriendAt225(sc,p),fishingfriendAt226(sc,p),kitefriendAt227(sc,p),blocksfriendAt228(sc,p),sandfriendAt229(sc,p),hidefriendAt230(sc,p),ropefriendAt231(sc,p)));
 if(!g.hands.length)return kind;
 var skin=(hero&&hero.skin)||'#e8a06a';
 var anch=heroAnchor(hero||HEROES.kid,pose||'stand');
 var mouthY=top+anch.mouth[1]*ch;
 g.hands.forEach(function(h){
  var side=h.dx<0?-1:1;
  var sx=cx+side*cw*.34,sy=Math.min(top+ch*.44,mouthY+ch*.15);
  var wx=cx+h.dx*cw,wy=top+h.dy*ch;
  drawArm45(c,armAt45(sx,sy,wx,wy,ch,side),ch,skin,sleeveColor46(heroId,pose,heroImg));
  drawHand44(c,wx,wy,ch*.0039*h.scale,h.rot,h.flip,kind,skin)});
 return kind}
/* ===== جولة 92: كاميرا بتسارع وتباطؤ ناعمين (Ken Burns حقيقي) =====
   كانت حركة الكاميرا خطية السرعة: تبدأ فجأة بسرعتها الكاملة وتقف
   فجأة عند القطع، و«الثابتة» ميتة تمامًا. الآن تقدّم الحركة مزيج
   خطي + smoothstep: بداية ونهاية هادئتان (~ثلث السرعة المتوسطة)
   ووسط أسرع قليلًا، بنفس تأطير البداية والنهاية حرفيًا فلا تتغير
   تركيبة أي مشهد. «الثابتة» تتنفس بخفة (زوم ±0.5% وانحراف بضعة
   بكسلات) وترجع لنقطتها عند الطرفين. حتمية في p فالمعاينة
   والتصدير متطابقان، والبان مقفول داخل حدود الخلفية دائمًا. */
/* جولة 93: حقل الجسيمات الجوّية — دالة نقية حتمية في (النوع، زمن
   القصة، الأبعاد): كل جسيم له عمق d∈[0,1) من بذرة ثابتة، فالقريب
   أكبر وأسرع وأوضح والبعيد عكسه، فيُقرأ العمق من الحركة نفسها.
   المطر خطوط مائلة بريح تتأرجح ببطء، الثلج يتمايل، النجوم تلمع
   بنبض مختلف الطور (وبعضها ببريق صليبي)، اليراعات تهيم بمسارات
   ليساجو وتتوهج وتخبو، الفقاعات تصعد متموجة بلمعة، والجمر يصعد
   ويصغر ويخبو كلما ارتفع. الإحداثيات ملفوفة فلا فراغ عند الحواف. */
function ambHash93(i,k){var h=((i+1)*2654435761+(k||0)*40503)>>>0;
 return ((h>>>8)%10000)/10000}
var AMB_COUNT93={rain:72,snow:56,stars:64,fireflies:26,bubbles:36,embers:42};
function ambAt93(kind,t,W,H,u){
 if(reduceMotion||!AMB_COUNT93[kind])return[];
 u=u||W/540;var n=AMB_COUNT93[kind],out=[];
 var wind=Math.sin(t*.35)*.16; /* ريح المطر/الثلج تتأرجح ببطء */
 for(var i=0;i<n;i++){
  var d=ambHash93(i,1),hx=ambHash93(i,2),hy=ambHash93(i,3),hp=ambHash93(i,4);
  var sp=.45+d*1.05,x,y,r,a,extra=0;
  if(kind==='rain'){
   var fall=((hy+t*.62*sp)%1.12)-.06;
   y=fall*H;x=((hx+wind*fall*sp)%1.08)*W-.04*W;
   r=(1.1+d*1.7)*u;a=.16+d*.5;extra=(16+d*30)*u; /* طول الخط */
  }else if(kind==='snow'){
   var fall2=((hy+t*.085*sp)%1.1)-.05;
   y=fall2*H;
   x=(hx+Math.sin(t*(.7+hp)+hp*6.28)*.022+wind*fall2*.5)*W;
   r=(1.6+d*3.4)*u;a=.35+d*.6;
  }else if(kind==='stars'){
   x=hx*W;y=Math.pow(hy,1.35)*H*.72; /* أكثف في السماء العليا */
   var tw=.5+.5*Math.sin(t*(1.2+hp*2.6)+hp*6.28);
   r=(.9+d*2.1)*u*(0.75+tw*.45);a=.18+tw*(.35+d*.5);extra=tw;
  }else if(kind==='fireflies'){
   x=(.5+(hx-.5)*.92+Math.sin(t*(.32+hp*.3)+hp*6.28)*.075)*W;
   y=(.30+hy*.52+Math.sin(t*(.45+hp*.35)+hx*6.28)*.055)*H;
   var glow=Math.pow(.5+.5*Math.sin(t*(.9+hp*1.4)+hp*6.28),2);
   r=(1.8+d*2.6)*u;a=.12+glow*.8;extra=glow;
  }else if(kind==='bubbles'){
   var rise=1-(((hy+t*.07*sp)%1.12)-.06);
   y=rise*H;
   x=(hx+Math.sin(t*(1.1+hp)+hp*6.28)*.014)*W;
   r=(2.5+d*7.5)*u;a=.20+d*.45;
  }else{ /* embers */
   var up=((hy+t*.13*sp)%1.1)-.05; /* 0 أسفل .. 1 أعلى */
   y=(1-up)*H;
   x=(hx+Math.sin(t*(1.4+hp*1.6)+hp*6.28)*.02*(0.4+up))*W;
   var flick=.65+.35*Math.sin(t*(6+hp*7)+hp*6.28);
   r=Math.max(.6,(3.2+d*3.6)*u*(1-up*.72));a=(.25+d*.65)*(1-up*.8)*flick;extra=flick;
  }
  out.push({x:x,y:y,r:r,alpha:Math.max(0,Math.min(.95,a)),depth:d,extra:extra});
 }
 return out}
function drawAmbient93(c,kind,t,W,H,u,fade){
 var ps=ambAt93(kind,t,W,H,u);if(!ps.length)return 0;
 fade=fade==null?1:Math.max(0,Math.min(1,fade));
 if(fade<=0)return 0;
 c.save();c.lineCap='round';
 var wind=Math.sin(t*.35)*.16;
 ps.forEach(function(p){
  var a=p.alpha*fade;if(a<.01)return;
  if(kind==='rain'){
   c.strokeStyle='rgba(191,219,254,'+a.toFixed(3)+')';
   c.lineWidth=Math.max(1,p.r);
   c.beginPath();c.moveTo(p.x,p.y);
   c.lineTo(p.x-wind*p.extra*2.2,p.y+p.extra);c.stroke();
  }else if(kind==='snow'){
   c.fillStyle='rgba(255,255,255,'+a.toFixed(3)+')';
   c.beginPath();c.arc(p.x,p.y,p.r,0,7);c.fill();
  }else if(kind==='stars'){
   c.fillStyle='rgba(254,249,195,'+a.toFixed(3)+')';
   c.beginPath();c.arc(p.x,p.y,p.r,0,7);c.fill();
   if(p.depth>.72&&p.extra>.55){ /* بريق صليبي لألمع النجوم */
    c.strokeStyle='rgba(254,249,195,'+(a*.7).toFixed(3)+')';
    c.lineWidth=Math.max(1,p.r*.45);
    var L=p.r*(3.2+p.extra*2.4);
    c.beginPath();c.moveTo(p.x-L,p.y);c.lineTo(p.x+L,p.y);
    c.moveTo(p.x,p.y-L);c.lineTo(p.x,p.y+L);c.stroke()}
  }else if(kind==='fireflies'){
   var g=c.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*4.2);
   g.addColorStop(0,'rgba(253,224,71,'+a.toFixed(3)+')');
   g.addColorStop(1,'rgba(253,224,71,0)');
   c.fillStyle=g;c.beginPath();c.arc(p.x,p.y,p.r*4.2,0,7);c.fill();
   c.fillStyle='rgba(255,251,200,'+Math.min(.95,a+.25).toFixed(3)+')';
   c.beginPath();c.arc(p.x,p.y,p.r*.55,0,7);c.fill();
  }else if(kind==='bubbles'){
   c.strokeStyle='rgba(224,242,254,'+a.toFixed(3)+')';
   c.lineWidth=Math.max(1,p.r*.16);
   c.beginPath();c.arc(p.x,p.y,p.r,0,7);c.stroke();
   c.fillStyle='rgba(255,255,255,'+(a*.85).toFixed(3)+')';
   c.beginPath();c.arc(p.x-p.r*.36,p.y-p.r*.4,p.r*.2,0,7);c.fill();
  }else{ /* embers */
   c.fillStyle=(p.depth>.5?'rgba(253,186,116,':'rgba(249,115,22,')+a.toFixed(3)+')';
   c.beginPath();c.arc(p.x,p.y,p.r,0,7);c.fill();
  }});
 c.restore();return ps.length}
/* جولة 94: محرك الإضاءة — مواصفة نقية لكل درجة (مزج + لون +
   ألفا + توهج علوي + فينييت) ورسم حتمي لا يعتمد على الزمن
   إلا في تلاشي طرفي المشهد، فالمعاينة والتصدير متطابقان. */
var GRADE_SPEC94={
 golden:{mode:'overlay',rgb:[255,150,40],alpha:.30,glow:[255,190,90],glowA:.34,vig:.30},
 cool:{mode:'overlay',rgb:[70,150,255],alpha:.26,glow:[150,200,255],glowA:.20,vig:.26},
 night:{mode:'multiply',rgb:[86,104,178],alpha:.62,glow:[120,150,255],glowA:.12,vig:.46},
 vivid:{mode:'saturation',rgb:[255,0,80],alpha:.38,glow:null,glowA:0,vig:.18},
 mono:{mode:'color',rgb:[128,128,128],alpha:.92,glow:null,glowA:0,vig:.38}};
function gradeAt94(kind){var s=GRADE_SPEC94[kind];if(!s)return null;
 return{mode:s.mode,rgb:s.rgb.slice(),alpha:s.alpha,
  glow:s.glow?s.glow.slice():null,glowA:s.glowA,vig:s.vig}}
function drawGrade94(c,kind,W,H,fade){
 var s=GRADE_SPEC94[kind];if(!s)return 0;
 fade=fade==null?1:Math.max(0,Math.min(1,fade));if(fade<=0)return 0;
 c.save();
 c.globalCompositeOperation=s.mode;c.globalAlpha=s.alpha*fade;
 c.fillStyle='rgb('+s.rgb[0]+','+s.rgb[1]+','+s.rgb[2]+')';
 c.fillRect(0,0,W,H);
 if(s.glow&&s.glowA>0){ /* توهج مصدر الضوء من أعلى الإطار */
  c.globalCompositeOperation='screen';c.globalAlpha=1;
  var g=c.createLinearGradient(0,0,0,H*.62);
  g.addColorStop(0,'rgba('+s.glow[0]+','+s.glow[1]+','+s.glow[2]+','+(s.glowA*fade).toFixed(3)+')');
  g.addColorStop(1,'rgba('+s.glow[0]+','+s.glow[1]+','+s.glow[2]+',0)');
  c.fillStyle=g;c.fillRect(0,0,W,H*.62)}
 if(s.vig>0){ /* فينييت: حواف أغمق توجّه العين للبطل */
  c.globalCompositeOperation='source-over';c.globalAlpha=1;
  var cx=W/2,cy=H*.46,r0=Math.min(W,H)*.42,r1=Math.hypot(W,H)*.62;
  var v=c.createRadialGradient(cx,cy,r0,cx,cy,r1);
  v.addColorStop(0,'rgba(0,0,0,0)');
  v.addColorStop(1,'rgba(0,0,0,'+(s.vig*fade).toFixed(3)+')');
  c.fillStyle=v;c.fillRect(0,0,W,H)}
 c.restore();return 1}
function camEase92(p){p=Math.max(0,Math.min(1,p||0));
 return .35*p+.65*(p*p*(3-2*p))}
function camAt92(cam,p,idx,u){
 var q=camEase92(p),zoom,pan=0,panY=0;
 if(cam==='zoom-in')zoom=1.02+q*.14;
 else if(cam==='zoom-out')zoom=1.16-q*.14;
 else if(cam==='pan-r'){zoom=1.12;pan=(q-.5)*70*u}
 else if(cam==='pan-l'){zoom=1.12;pan=(.5-q)*70*u}
 else if(cam==='static'){
  var pc=Math.max(0,Math.min(1,p||0)),w=Math.sin(pc*Math.PI*2);
  zoom=1.04+.005*w;pan=4*u*w;
  panY=3*u*(Math.sin(pc*Math.PI*2+1.3)-Math.sin(1.3));}
 else{zoom=idx%2?1.12-q*.1:1.02+q*.1;pan=idx%2?(q-.5)*40*u:0}
 return{zoom:zoom,pan:pan,panY:panY}}
/* جولة 95: مواصفة التأطير النقية — مركز البطل وأرضيته وارتفاعه
   كنسب من الإطار، حتمية فتتطابق المعاينة والتصدير. «متوسطة»
   وأي قيمة فاسدة ترجع الأرقام التاريخية نفسها (42%/73.5%/34%)
   فلا يتحرك مشهد قديم بكسلًا واحدًا. القريبة ترفع الأرضية
   قليلًا فلا يبتلع الكابشن السفلي ذقن البطل، والواسعة تُصغّر
   البطل وتُنزله فتظهر الخلفية، ويسار/يمين داخل منطقة الأمان
   (يمين 60% لا 78% فلا يدخل شريط تفاعل المنصة). */
var FRAME_SPEC95={
 wide:{cx:.42,ground:.745,h:.235},
 close:{cx:.44,ground:.79,h:.47},
 left:{cx:.25,ground:.735,h:.34},
 right:{cx:.60,ground:.735,h:.34}};
function frameAt95(kind,W,H){var s=FRAME_SPEC95[kind]||
 {cx:.42,ground:.735,h:.34};
 return{cx:s.cx*W,ground:s.ground*H,heroH:s.h*H,
  cxF:s.cx,groundF:s.ground,hF:s.h}}
/* جولة 96: تحويل دخول البطل من زمن المشهد المحلي — عند 0.65ث
   فأكثر هوية كاملة (alpha=1, dx=dy=0, scale=1) فلا يتحرك باقي
   المشهد، وأي قيمة فاسدة أو تقليل حركة = هوية من أول إطار. */
function enterAt96(kind,local,W,H){
 var id={alpha:1,dx:0,dy:0,scale:1};
 if(reduceMotion||local>=.65)return id;
 var k=Math.max(0,Math.min(1,(+local||0)/.65)),e=1-Math.pow(1-k,3);
 if(kind==='pop')return{alpha:Math.min(1,e*1.6),dx:0,dy:0,
  scale:.55+.45*e+Math.sin(k*Math.PI)*.07*(1-k)};
 if(kind==='slide')return{alpha:Math.min(1,e*1.4),
  dx:(1-e)*W*.52,dy:0,scale:1};
 if(kind==='drop'){var b=k<.72?1-Math.pow(1-k/.72,2):
   1-Math.sin((k-.72)/.28*Math.PI)*.045;
  return{alpha:Math.min(1,e*2),dx:0,dy:-(1-b)*H*.34,scale:1}}
 if(kind==='fade')return{alpha:e,dx:0,dy:H*.012*(1-e),scale:1};
 return id}
/* جولة 97: تحويل خروج البطل من الزمن المحلي ومدة المشهد — قبل
   آخر 0.65ث هوية كاملة فلا يتحرك جسم المشهد، وأي قيمة فاسدة
   أو مدة صفر أو تقليل حركة = هوية حتى آخر إطار. */
function exitAt97(kind,local,dur,W,H){
 var id={alpha:1,dx:0,dy:0,scale:1};
 var rem=(+dur||0)-(+local||0);
 if(reduceMotion||!(+dur>0)||rem>=.65)return id;
 var k=Math.max(0,Math.min(1,1-rem/.65)),e=k*k*(3-2*k);
 if(kind==='pop')return{alpha:k>=1?0:Math.max(0,1-Math.max(0,k-.55)/.45),
  dx:0,dy:0,scale:1-.45*e-Math.sin(k*Math.PI)*.05*(1-k)};
 if(kind==='slide')return{alpha:Math.max(0,1-Math.max(0,k-.7)/.3),
  dx:-e*W*.52,dy:0,scale:1};
 if(kind==='rise')return{alpha:Math.max(0,1-Math.max(0,k-.6)/.4),
  dx:0,dy:-e*H*.34,scale:1};
 if(kind==='fade')return{alpha:1-e,dx:0,dy:H*.012*e,scale:1};
 return id}
function drawSceneFrame(c,W,H,scenes,idx,local,t){
 var sc=scenes[idx],p=sc.dur?local/sc.dur:0,u=W/540; /* وحدة قياس: المعاينة 540 والتصدير 720 */
 var img=vImgs[sc.bg||VBG[idx%VBG.length]];ensureBg(sc.bg||VBG[idx%VBG.length]);
 if(img&&img.complete&&img.naturalWidth){
  var cam92=camAt92(sc.cam||'auto',p,idx,u);
  var scale=Math.max(W/img.naturalWidth,H/img.naturalHeight)*cam92.zoom;
  var dw=img.naturalWidth*scale,dh=img.naturalHeight*scale;
  var panX=Math.max(-(dw-W)/2,Math.min((dw-W)/2,cam92.pan));
  var panY=Math.max(-(dh-H)/2,Math.min((dh-H)/2,cam92.panY));
  c.drawImage(img,(W-dw)/2+panX,(H-dh)/2+panY,dw,dh);
 }else{var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#312e81');g.addColorStop(1,'#db2777');c.fillStyle=g;c.fillRect(0,0,W,H)}
 var vg=c.createLinearGradient(0,H*.55,0,H);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.55)');
 c.fillStyle=vg;c.fillRect(0,0,W,H);
 /* hook title inside top safe zone (below 8.5%) */
 c.textAlign='center';c.direction='rtl';
 c.font='900 '+Math.round(34*u)+'px Kufi110,sans-serif';
 var hook=idx===0?'🎬 حكاية عمودية':'مشهد '+(idx+1)+' من '+scenes.length;
 c.fillStyle='rgba(10,8,30,.72)';var hw=c.measureText(hook).width+44*u;
 c.beginPath();c.roundRect((W-hw)/2,H*.095,hw,58*u,29*u);c.fill();
 c.fillStyle='#fff';c.fillText(hook,W/2,H*.095+40*u);
 /* talking character, clear of right action rail */
 var poseName=(sc.pose&&sc.pose!=='auto')?sc.pose:vertPoseFor(idx,p,scenes.length);
 var bob=(poseName==='walk'?Math.abs(Math.sin(t*9))*12:poseName==='jump'?Math.abs(Math.sin(p*Math.PI))*46:Math.abs(Math.sin(t*5))*7)*u;
 var beat34=beatAt(t); /* جولة 34: قفزة نبض صغيرة على الإيقاع (أخف في القفز نفسه) */
 bob+=beat34.pulse*(poseName==='jump'?2.5:poseName==='walk'?4:6.5)*u;
 var drift=poseName==='walk'?Math.sin(p*Math.PI*2)*26*u:0;
 var squash=squashAt(poseName,p,t);
 var heroId=(sc.hero&&sc.hero!=='auto'&&HEROES[sc.hero])?sc.hero:vertHero;
 var cimg=vImgs['assets/art/char-'+heroId+'-'+poseName+'.webp'];
 if(!cimg)loadHeroPoses(heroId);
 var fr95=frameAt95(sc.frame,W,H),hx95=fr95.cx+drift,gy95=fr95.ground,hh95=fr95.heroH;
 var en96=enterAt96(sc.enter,local,W,H),ex97=exitAt97(sc.exit,local,sc.dur,W,H);
 c.save();c.globalAlpha*=en96.alpha*ex97.alpha;
 c.translate(hx95+en96.dx+ex97.dx,gy95+en96.dy+ex97.dy);
 c.scale(en96.scale*ex97.scale,en96.scale*ex97.scale);
 c.translate(-hx95,-gy95);
 drawContactShadow(c,hx95,gy95,W,u,poseName,p,t,bob/u);
 drawBeatRing(c,hx95,gy95,u,t);
 drawDust(c,hx95,gy95,u,poseName,p,t);
 var lean30=leanAt(poseName,p,t);
 c.save();c.translate(hx95,gy95);c.rotate(lean30);c.translate(-hx95,-gy95);
 if(cimg&&cimg.complete&&cimg.naturalWidth){
  var ch2=hh95*squash,cw2=hh95*cimg.naturalWidth/cimg.naturalHeight/Math.sqrt(squash);
  var lvl24=voiceLevelAt(t);
  /* جولة 51: امسح الذراع الأصلية في جهة الإيماءة قبل رسم البطل */
  var cimg51=heroNoArm51(cimg,armSides51(sc,idx,p,scenes.length,lvl24));
  var ang24=drawHeroAlive(c,cimg51,hx95,gy95-ch2-bob,cw2,ch2,HEROES[heroId],t,poseName,lvl24);
  /* الفم يتبع دوران الرأس حول الرقبة فلا ينفصل عن الوجه */
  var neck24=Math.min(.42,heroAnchor(HEROES[heroId],poseName).mouth[1]+.095);
  var mdx24=-(heroAnchor(HEROES[heroId],poseName).mouth[1]-neck24)*ch2*Math.sin(ang24.head);
  drawGaze(c,hx95,gy95-ch2-bob,cw2,ch2,poseName,t,ang24.head,heroId,lvl24);
  drawBlink(c,hx95,gy95-ch2-bob,cw2,ch2,poseName,t,ang24.head,heroId);
  drawSmile(c,hx95,gy95-ch2-bob,cw2,ch2,poseName,t,ang24.head,heroId,lvl24);
  drawTalkMouth(c,hx95+mdx24,gy95-ch2-bob,cw2,ch2,poseName,lvl24,u,voiceShapeAt(t,sc.textEff||sc.text,p),heroId);
  drawEmotion(c,hx95,gy95-ch2-bob,cw2,ch2,poseName,t,lvl24,p,u);
  drawGesture44(c,hx95,gy95-ch2-bob,cw2,ch2,sc,idx,p,scenes.length,t,lvl24,HEROES[heroId],u,poseName,heroId,cimg);
 }else{drawChar(c,hx95,gy95-H*.015-bob,2.5*u*(hh95/(H*.34)),CHARS[0],0,poseName==='walk'?t*9:0,
  poseName==='wave'?POSES['تلويح']:poseName==='jump'?POSES['تشجيع']:null,'happy',5);
  drawEmotion(c,hx95,gy95-hh95-bob,W*.30*(hh95/(H*.34)),hh95,poseName,t,voiceLevelAt(t),p,u);
  drawGesture44(c,hx95,gy95-hh95-bob,W*.30*(hh95/(H*.34)),hh95,sc,idx,p,scenes.length,t,voiceLevelAt(t),HEROES[heroId],u,poseName,heroId,null)}
 c.restore();c.restore(); /* إغلاق تحويل دخول البطل جولة 96 */
 /* جولة 93: طبقة الجو فوق البطل وتحت الكابشن، تتلاشى عند طرفي
    المشهد فلا تقفز الجسيمات عند القطع بلا انتقال */
 if(sc.amb&&sc.amb!=='none'){
  var ambFade93=Math.min(1,p/.08,(1-p)/.08);
  drawAmbient93(c,sc.amb,t,W,H,u,ambFade93)}
 /* جولة 94: إضاءة المشهد فوق البطل والجو وتحت الكابشن،
    تتلاشى عند الطرفين فلا تقفز الدرجة عند القطع */
 if(sc.grade&&sc.grade!=='none')
  drawGrade94(c,sc.grade,W,H,Math.min(1,p/.08,(1-p)/.08));
 /* كابشن مخرج جولة 12: نمط وحجم ومكان وتتبع كلمة، داخل مناطق الأمان
    (تحت فوق 14.5%، وفوق أسفل الهوك، والوسط باختيار المستخدم) */
 var cap=vertCaption,ccfg=captionCfg(cap.style);
 var sizeF=(CAPTION_SIZES.filter(function(x){return x[0]===cap.size})[0]||CAPTION_SIZES[1])[2];
 c.font='800 '+Math.round(31*u*sizeF)+'px Kufi110,sans-serif';
 var lines=wrapText(c,sc.capEff||sc.textEff||sc.text,W*.72),lh=44*u*sizeF,boxH=lines.length*lh+30*u;
 var boxY=cap.pos==='top'?H*.175:cap.pos==='mid'?Math.max(H*.20,H*.56-boxH/2):H*.855-boxH;
 if(ccfg.box!=='none'){c.fillStyle=ccfg.box;c.beginPath();c.roundRect(W*.06,boxY,W*.76,boxH,20*u);c.fill()}
 var rate89=(+sc.capRate>0)?Math.max(0.8,Math.min(1.25,+sc.capRate)):1;
 var capStart89=((t-local)+(+sc.capOff||0))*rate89;
 var pCap88=Math.max(0,Math.min(1,(t-capStart89)/Math.max(0.1,(sc.dur||1)*rate89)));
 var curWord=cap.karaoke?captionWordAt(sc.capEff||sc.textEff||sc.text,pCap88):-1,seen=0;
 lines.forEach(function(l,i){var ws=l.split(/\s+/).filter(Boolean);
  var widths=ws.map(function(w){return c.measureText(w).width});
  var gap=c.measureText(' ').width;
  var totalW=widths.reduce(function(a,x){return a+x},0)+gap*Math.max(0,ws.length-1);
  var x=W*.44+totalW/2,y=boxY+16*u+30*u*sizeF+i*lh; /* RTL: أول كلمة يمين */
  ws.forEach(function(w,j){var cx=x-widths[j]/2;
   if(seen+j===curWord){c.fillStyle=ccfg.hi;
    c.beginPath();c.roundRect(cx-widths[j]/2-7*u,y-34*u*sizeF,widths[j]+14*u,42*u*sizeF,12*u);c.fill();
    c.fillStyle=ccfg.hiText}else c.fillStyle=ccfg.text;
   if(ccfg.stroke&&seen+j!==curWord){c.strokeStyle=ccfg.stroke;c.lineWidth=6*u*sizeF;
    c.lineJoin='round';c.strokeText(w,cx,y)}
   c.fillText(w,cx,y);x-=widths[j]+gap});
  seen+=ws.length});
 return idx;
}
/* جولة 22: انتقالات حقيقية بين المشاهد — المشهد السابق نفسه يُرسم
   على لوحتين خارجيتين مُعاد استخدامهما ويُمزج (تلاشي/انزلاق/زوم)
   بدل طبقة لونية رمزية. زمن الانتقال 0.45ث من بداية المشهد. */
var _trA=null,_trB=null;
function trCanvas(which,W,H){var cv=which?_trB:_trA;
 if(!cv){cv=document.createElement('canvas');if(which)_trB=cv;else _trA=cv}
 if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}return cv}
function drawVert(c,W,H,scenes,t){
 var acc=0,idx=0,local=0;
 for(var i=0;i<scenes.length;i++){if(t<acc+scenes[i].dur||i===scenes.length-1){idx=i;local=Math.min(scenes[i].dur,t-acc);break}acc+=scenes[i].dur}
 var sc=scenes[idx],u=W/540,tr=sc.trans||'fade',TD=.45;
 if(idx>0&&local<TD&&tr!=='none'&&!reduceMotion){
  var k=local/TD,e=k*k*(3-2*k); /* smoothstep */
  var prev=scenes[idx-1],prevT=acc-prev.dur+Math.min(prev.dur,prev.dur-.01);
  var cvA=trCanvas(0,W,H),cvB=trCanvas(1,W,H);
  drawSceneFrame(cvA.getContext('2d'),W,H,scenes,idx-1,prev.dur-.01,prevT+prev.dur-.01);
  drawSceneFrame(cvB.getContext('2d'),W,H,scenes,idx,local,t);
  c.save();c.globalAlpha=1;c.drawImage(cvA,0,0);
  if(tr==='fade'){c.globalAlpha=e;c.drawImage(cvB,0,0)}
  else if(tr==='slide'){var dx=(1-e)*W;c.drawImage(cvB,dx,0);
   c.fillStyle='rgba(219,39,119,.85)';c.fillRect(dx-5*u,0,5*u,H)}
  else if(tr==='zoom'){var s=.82+.18*e;c.globalAlpha=Math.min(1,e*1.4);
   c.translate(W/2,H/2);c.scale(s,s);c.translate(-W/2,-H/2);c.drawImage(cvB,0,0)}
  c.restore();
 }else drawSceneFrame(c,W,H,scenes,idx,local,t);
 var total=scenes.reduce(function(a,x){return a+x.dur},0);
 c.fillStyle='rgba(255,255,255,.35)';c.fillRect(0,H-8*u,W,8*u);
 c.fillStyle='#f472b6';c.fillRect(0,H-8*u,W*Math.min(1,t/total),8*u);
 return idx;
}
function vertScenes(){if(!lastScenes.length)$('mgScenes').click();return lastScenes}
/* ===== جولة 11: مخرج موسيقى القصة العمودية (أسلوب + مستوى + معاينة) ===== */
var MUSIC_STYLES=[
 ['shaabi','🥁 شعبي مصري',{notes:[220,261.6,329.6,392,329.6,261.6,293.7,220],step:.42,wave:'triangle',gain:.14,bassEvery:2,bass:110}],
 ['calm','🌙 هادئ',{notes:[261.6,329.6,392,523.3,392,329.6,293.7,261.6],step:.8,wave:'sine',gain:.11,bassEvery:4,bass:130.8}],
 ['epic','⚔️ ملحمي',{notes:[110,110,130.8,164.8,196,164.8,146.8,110],step:.5,wave:'sawtooth',gain:.055,bassEvery:1,bass:55}],
 ['kids','🧒 أطفال مرح',{notes:[523.3,587.3,659.3,784,659.3,587.3,523.3,587.3],step:.3,wave:'square',gain:.045,bassEvery:4,bass:261.6}],
 ['mystery','🕵️ غموض',{notes:[220,233.1,220,174.6,164.8,174.6,196,220],step:.7,wave:'sine',gain:.12,bassEvery:4,bass:73.4}],
 ['none','🔇 بدون موسيقى',null]];
function sanitizeMusic(m){var o={style:'shaabi',vol:70};
 if(m&&typeof m==='object'){
  if(MUSIC_STYLES.some(function(x){return x[0]===m.style}))o.style=m.style;
  var v=+m.vol;if(isFinite(v))o.vol=Math.max(0,Math.min(100,Math.round(v/5)*5));}
 return o}
var vertMusic=sanitizeMusic(null);
try{vertMusic=sanitizeMusic(JSON.parse(localStorage.getItem('animstudio_vert_music_v1')||'null'))}catch(e){}
function musicLabel(){var f=MUSIC_STYLES.filter(function(x){return x[0]===vertMusic.style})[0];
 return f?f[1].replace(/^\S+\s/,''):vertMusic.style}
function setMusic(patch){var cur={style:vertMusic.style,vol:vertMusic.vol};
 Object.keys(patch||{}).forEach(function(k){cur[k]=patch[k]});
 vertMusic=sanitizeMusic(cur);
 try{localStorage.setItem('animstudio_vert_music_v1',JSON.stringify(vertMusic))}catch(e){}
 renderMusic();
 voiceOut('موسيقى القصة: «'+musicLabel()+'» بمستوى '+vertMusic.vol+'٪ ✅ هتظهر في المعاينة والتصدير'+(vertMusic.style==='none'||!vertMusic.vol?' (صامتة)':'')+'، واتحفظت على جهازك.')}
/* ===== جولة 91: خفض الموسيقى يتبع مغلف صوتك (sidechain) =====
   كان الخفض ثابتًا 0.32 طوال القصة: الموسيقى مكتومة حتى في وقفات
   التعليق وبعد انتهائه، فتضيع لحظات الصمت الدرامية. الآن عامل كل
   نغمة يتبع مغلف الصوت (إطارات 50ms): هجوم سريع عند بدء الكلام
   حتى 0.32، وتحرير ناعم (~0.4ث) يرجع بالموسيقى لكامل مستواها في
   الوقفات الطويلة وبعد آخر كلمة. مفتاح محفوظ؛ إيقافه يرجع للثابت. */
var vertDuck91=true;
try{var _dk91=localStorage.getItem('animstudio_duck91_v1');if(_dk91!==null)vertDuck91=_dk91==='1'}catch(e){}
function setDuck91(on){vertDuck91=!!on;
 try{localStorage.setItem('animstudio_duck91_v1',vertDuck91?'1':'0')}catch(e){}
 renderMusic();
 voiceOut('خفض الموسيقى تحت صوتك '+(vertDuck91?'شغال: توطى أثناء كلامك وترجع في الوقفات 🎚️':'مقفول: خفض ثابت طوال القصة')+' — يسري على المعاينة والتصدير واتحفظ على جهازك.')}
function duckCurve91(env,seconds){
 var step=0.1,n=Math.max(1,Math.ceil((seconds||0)/step)),out=new Float32Array(n),p=0;
 for(var i=0;i<n;i++){
  var t=i*step,lvl=0;
  if(env&&env.length&&t<env.length*0.05){
   var j=Math.min(env.length-1,Math.floor(t/0.05));
   lvl=Math.max(env[j],env[Math.min(env.length-1,j+1)]||0);}
  var target=Math.max(0,Math.min(1,(lvl-0.08)/0.25));
  if(target>p)p=target; /* هجوم فوري */
  else p=target+(p-target)*Math.exp(-step/0.4); /* تحرير ناعم */
  out[i]=1-0.68*p;}
 return out}
function duckFactorAt91(curve,t){
 if(!curve||!curve.length)return 1;
 var i=Math.floor(Math.max(0,t)/0.1);
 return curve[Math.min(curve.length-1,i)];}
function playMusic(ctx,dest,seconds,duck,style,delay,nodesOut,storyOff){
 var st=MUSIC_STYLES.filter(function(x){return x[0]===(style||vertMusic.style)})[0];
 if(!st||!st[2]||!vertMusic.vol||seconds<=0)return 0;
 var curve91=(duck==='env91'&&vertDuck91&&voiceEnv&&voiceEnv.length)?duckCurve91(voiceEnv,(storyOff||0)+seconds):null;
 var cfg=st[2],vol=(vertMusic.vol/100)*(duck==null?1:duck==='env91'?(curve91?1:0.32):duck),t0=ctx.currentTime+.05+(delay||0),n=0;
 for(var t=0,i=0;t<seconds;t+=cfg.step,i++){
  var fade=Math.min(1,t/.3+ .2)*Math.min(1,Math.max(0,(seconds-t)/.8))*(curve91?duckFactorAt91(curve91,(storyOff||0)+t):1);
  if(fade<=0)continue;
  var o=ctx.createOscillator(),g=ctx.createGain();
  o.type=cfg.wave;o.frequency.value=cfg.notes[i%cfg.notes.length];
  g.gain.setValueAtTime(.0001,t0+t);
  g.gain.exponentialRampToValueAtTime(Math.max(.0002,cfg.gain*vol*fade),t0+t+.04);
  g.gain.exponentialRampToValueAtTime(.0001,t0+t+cfg.step*.95);
  o.connect(g);g.connect(dest);if(dest!==ctx.destination)g.connect(ctx.destination);
  o.start(t0+t);o.stop(t0+t+cfg.step);n++;if(nodesOut)nodesOut.push({o:o,at:(delay||0)+t});
  if(i%cfg.bassEvery===0){var b=ctx.createOscillator(),bg=ctx.createGain();
   b.type='sine';b.frequency.setValueAtTime(cfg.bass,t0+t);
   b.frequency.exponentialRampToValueAtTime(cfg.bass/2,t0+t+.16);
   bg.gain.setValueAtTime(Math.max(.0002,.16*vol*fade),t0+t);
   bg.gain.exponentialRampToValueAtTime(.0001,t0+t+.2);
   b.connect(bg);bg.connect(dest);if(dest!==ctx.destination)bg.connect(ctx.destination);
   b.start(t0+t);b.stop(t0+t+.22);n++;if(nodesOut)nodesOut.push({o:b,at:(delay||0)+t})}}
 return n}
function shaabi(ctx,dest,seconds,vol){return playMusic(ctx,dest,seconds,vol)}
/* جولة 38: موسيقى القصة مقاطع حسب أسلوب كل مشهد الفعلي (بديل الفرع
   يغيّر الأسلوب في مقطعه فقط)؛ fromT لإعادة الجدولة بعد اختيار الفرع */
function playStoryMusic(ctx,dest,scenes,duck,fromT){
 fromT=fromT||0;var nodes=[],notes=0,acc=0,i=0;
 while(i<scenes.length){
  var style=scenes[i].musicEff||vertMusic.style,start=acc,dur=0;
  while(i<scenes.length&&(scenes[i].musicEff||vertMusic.style)===style){dur+=scenes[i].dur;i++}
  var segEnd=start+dur;
  if(segEnd>fromT){
   var skip=Math.max(0,fromT-start);
   notes+=playMusic(ctx,dest,dur-skip,duck,style,Math.max(0,start-fromT),nodes,start+skip)}
  acc=segEnd}
 return{nodes:nodes,notes:notes}}
/* جولة 22: مؤثرات مشاهد مولّدة (هفيف انتقال + رنين ختام) بمفتاح محفوظ */
var vertSfx=true;
try{var _sx=localStorage.getItem('animstudio_vert_sfx_v1');if(_sx!==null)vertSfx=_sx==='1'}catch(e){}
function setSfx(on){vertSfx=!!on;
 try{localStorage.setItem('animstudio_vert_sfx_v1',vertSfx?'1':'0')}catch(e){}
 renderMusic();
 voiceOut('مؤثرات المشاهد '+(vertSfx?'شغالة: هفيف عند كل انتقال ورنين في الختام ✅':'مقفولة')+' — هتظهر في المعاينة والتصدير واتحفظت على جهازك.')}
function playSfx(ctx,dest,scenes){
 if(!vertSfx||!scenes||scenes.length<1)return 0;
 var t0=ctx.currentTime+.05,acc=0,n=0;
 function whoosh(at,up){try{
  var len=Math.floor(ctx.sampleRate*.32),buf=ctx.createBuffer(1,len,ctx.sampleRate),d=buf.getChannelData(0);
  for(var i=0;i<len;i++)d[i]=(Math.random()*2-1)*(1-i/len)*(i/len*4>1?1:i/len*4);
  var src=ctx.createBufferSource();src.buffer=buf;
  var f=ctx.createBiquadFilter();f.type='bandpass';f.Q.value=1.1;
  f.frequency.setValueAtTime(up?420:1500,t0+at);
  f.frequency.exponentialRampToValueAtTime(up?1500:420,t0+at+.3);
  var g=ctx.createGain();g.gain.setValueAtTime(.0001,t0+at);
  g.gain.exponentialRampToValueAtTime(.11,t0+at+.09);
  g.gain.exponentialRampToValueAtTime(.0001,t0+at+.32);
  src.connect(f);f.connect(g);g.connect(dest);
  if(dest!==ctx.destination)g.connect(ctx.destination);
  src.start(t0+at);n++}catch(e){}}
 scenes.forEach(function(sc,i){if(i>0&&(sc.trans||'fade')!=='none')whoosh(acc,sc.trans==='zoom');acc+=sc.dur});
 [880,1174.7,1568].forEach(function(fr,i){try{
  var o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.value=fr;
  var at=Math.max(0,acc-.35)+i*.13;
  g.gain.setValueAtTime(.0001,t0+at);
  g.gain.exponentialRampToValueAtTime(.09,t0+at+.03);
  g.gain.exponentialRampToValueAtTime(.0001,t0+at+.5);
  o.connect(g);g.connect(dest);if(dest!==ctx.destination)g.connect(ctx.destination);
  o.start(t0+at);o.stop(t0+at+.55);n++}catch(e){}});
 return n}
/* واجهة الموسيقى تحت مخرج المشاهد */
var musBox=el('div');musBox.id='mgMusic';
musBox.setAttribute('aria-label','موسيقى القصة العمودية');
musBox.appendChild(el('h3',null,'🎵 موسيقى القصة — أسلوب ومستوى'));
var musRow=el('div','mergeRow');musRow.id='mgMusicStyles';
musRow.setAttribute('role','group');musRow.setAttribute('aria-label','أسلوب الموسيقى');
MUSIC_STYLES.forEach(function(st){var b=el('button','mergeBtn2',st[1]);b.dataset.val=st[0];
 b.onclick=function(){setMusic({style:st[0]})};musRow.appendChild(b)});
var musVolRow=el('div','mergeRow');
var musVol=el('input');musVol.type='range';musVol.id='mgMusicVol';
musVol.min='0';musVol.max='100';musVol.step='5';
musVol.setAttribute('aria-label','مستوى الموسيقى');
musVol.style.cssText='flex:1;min-height:48px;accent-color:#db2777';
var musVolLbl=el('span',null,'');musVolLbl.id='mgMusicVolLbl';
musVolLbl.style.cssText='align-self:center;font-weight:800;min-width:120px;text-align:center';
musVol.oninput=function(){setMusic({vol:+musVol.value})};
var musPrev=el('button','mergeBtn2','▶️ اسمع ٣ ثوانٍ');musPrev.id='mgMusicPreview';
musPrev.onclick=function(){
 if(vertMusic.style==='none'||!vertMusic.vol){voiceOut('الموسيقى صامتة حاليًا — اختر أسلوبًا وارفع المستوى عشان تسمعها.');return}
 try{var ctx=new (window.AudioContext||window.webkitAudioContext)();
  playMusic(ctx,ctx.destination,3,1);
  voiceOut('بتسمع «'+musicLabel()+'» بمستوى '+vertMusic.vol+'٪…');
  setTimeout(function(){ctx.close().catch(function(){})},3600)}catch(e){voiceOut('تعذر تشغيل المعاينة الصوتية في هذا المتصفح.')}};
musVolRow.appendChild(musVol);musVolRow.appendChild(musVolLbl);musVolRow.appendChild(musPrev);
var sfxBtn=el('button','mergeBtn2','');sfxBtn.id='mgSfxToggle';
sfxBtn.onclick=function(){setSfx(!vertSfx)};
var sfxRow=el('div','mergeRow');sfxRow.appendChild(sfxBtn);musBox.appendChild(sfxRow);
var beatBtn=el('button','mergeBtn2','');beatBtn.id='mgBeatSyncToggle';
beatBtn.onclick=function(){setBeatSync(!vertBeatSync)};
sfxRow.appendChild(beatBtn);
var duckBtn91=el('button','mergeBtn2','');duckBtn91.id='mgDuck91Toggle';
duckBtn91.setAttribute('aria-label','خفض الموسيقى تلقائيا أثناء الكلام ورجوعها في الوقفات');
duckBtn91.onclick=function(){setDuck91(!vertDuck91)};
sfxRow.appendChild(duckBtn91);
musBox.appendChild(musRow);musBox.appendChild(musVolRow);
if(dirBox.parentNode)dirBox.parentNode.insertBefore(musBox,dirBox.nextSibling);
function renderMusic(){
 [].forEach.call(musRow.children,function(b){b.classList.toggle('on',b.dataset.val===vertMusic.style)});
 if(document.activeElement!==musVol)musVol.value=vertMusic.vol;
 musVolLbl.textContent='المستوى: '+vertMusic.vol+'٪';
 sfxBtn.textContent='🎧 مؤثرات المشاهد: '+(vertSfx?'شغالة':'مقفولة');
 sfxBtn.classList.toggle('on',vertSfx);
 sfxBtn.setAttribute('aria-pressed',vertSfx?'true':'false');
 beatBtn.textContent='🥁 نبض الموسيقى: '+(vertBeatSync?'شغال':'مقفول');
 beatBtn.classList.toggle('on',vertBeatSync);
 beatBtn.setAttribute('aria-pressed',vertBeatSync?'true':'false');
 duckBtn91.textContent='🎚️ خفض تحت صوتك: '+(vertDuck91?'شغال':'مقفول');
 duckBtn91.classList.toggle('on',vertDuck91);
 duckBtn91.setAttribute('aria-pressed',vertDuck91?'true':'false')}

/* واجهة مخرج الكابشن تحت مخرج الموسيقى */
function setCaption(patch){var cur={style:vertCaption.style,size:vertCaption.size,
  pos:vertCaption.pos,karaoke:vertCaption.karaoke};
 Object.keys(patch||{}).forEach(function(k){cur[k]=patch[k]});
 vertCaption=sanitizeCaption(cur);
 try{localStorage.setItem('animstudio_vert_caption_v1',JSON.stringify(vertCaption))}catch(e){}
 renderCaption();
 if(lastScenes.length)drawVert($('mgVert').getContext('2d'),540,960,lastScenes,vertPreviewT());
 voiceOut('كابشن القصة: «'+captionLabel()+'» ✅ هيظهر في المعاينة والتصدير، واتحفظ على جهازك.')}
var capBox=el('div');capBox.id='mgCaption';
capBox.setAttribute('aria-label','كابشن القصة العمودية');
capBox.appendChild(el('h3',null,'💬 كابشن القصة — نمط وحجم ومكان'));
function capRow(id,label,opts,key){var row=el('div','mergeRow');row.id=id;
 row.setAttribute('role','group');row.setAttribute('aria-label',label);
 opts.forEach(function(o){var b=el('button','mergeBtn2',o[1]);b.dataset.val=o[0];
  b.onclick=function(){var p={};p[key]=o[0];setCaption(p)};row.appendChild(b)});
 capBox.appendChild(row);return row}
var capStyleRow=capRow('mgCaptionStyles','نمط الكابشن',CAPTION_STYLES,'style');
var capSizeRow=capRow('mgCaptionSizes','حجم الكابشن',CAPTION_SIZES,'size');
var capPosRow=capRow('mgCaptionPos','مكان الكابشن',CAPTION_POS,'pos');
var capKaraoke=el('button','mergeBtn2','');capKaraoke.id='mgCaptionKaraoke';
capKaraoke.onclick=function(){setCaption({karaoke:!vertCaption.karaoke})};
capPosRow.appendChild(capKaraoke);
if(musBox.parentNode)musBox.parentNode.insertBefore(capBox,musBox.nextSibling);
function renderCaption(){
 [[capStyleRow,vertCaption.style],[capSizeRow,vertCaption.size],[capPosRow,vertCaption.pos]]
 .forEach(function(pair){[].forEach.call(pair[0].children,function(b){
   if(b.dataset&&b.dataset.val)b.classList.toggle('on',b.dataset.val===pair[1])})});
 capKaraoke.textContent='🎤 تتبع الكلمة: '+(vertCaption.karaoke?'شغال':'مقفول');
 capKaraoke.classList.toggle('on',vertCaption.karaoke);
 capKaraoke.setAttribute('aria-pressed',vertCaption.karaoke?'true':'false')}

/* ===== جولة 7: تعليق صوتي للقصة العمودية (تسجيل/رفع/حفظ/مزج في التصدير) ===== */
var voiceBlob=null,voiceName='',voiceDur=0,voiceRec=null,voiceChunks=[];
/* جولة 59: الصوت المسجل يدخل النسخة الاحتياطية للمكتبة — قبلها كان
   ملف المكتبة يحمل القصص فقط، فاستعادته على جهاز آخر ترجع بلا صوت.
   يُشفَّر الصوت base64 عند حفظه (لا عند التنزيل) فيبقى التنزيل فوريًا
   متزامنًا، بسقف ~1.2MB صوتًا حتى لا يتضخم الملف؛ الأكبر يُستبعد
   بتحذير صريح لا بصمت. ووقت حفظ الصوت يدخل مؤشر النسخة (58):
   صوت تغيّر بعد آخر نسخة = النسخة قديمة. */
var VOICE_BAK_MAX59=1200000,voiceData59=null,voiceTooBig59=false,voiceSavedAt59=0;
function encodeVoice59(blob){
 /* جولة 74: ترجع وعدًا ولا تلمس الحالة العامة إلا عند المسح —
    التشفير يمشي بالتوازي مع فك الصوت ويُعتمد مع التبديل الذرّي،
    فحفظ القصة فورًا بعد الضغط/الموازنة لا يضيّع لقطة الصوت،
    وملف مرفوض لا يخلط بياناته بصوتك القديم في النسخة الاحتياطية. */
 if(!blob){voiceData59=null;voiceTooBig59=false;
  return Promise.resolve({data:null,tooBig:false})}
 if(blob.size>VOICE_BAK_MAX59)return Promise.resolve({data:null,tooBig:true});
 return new Promise(function(res){
  try{var fr=new FileReader();
   fr.onload=function(){var d=String(fr.result||'');var i=d.indexOf(',');
    res({data:i>=0?d.slice(i+1):null,tooBig:false})};
   fr.onerror=function(){res({data:null,tooBig:false})};
   fr.readAsDataURL(blob)}catch(e){res({data:null,tooBig:false})}})}
function voiceBackup59(){
 if(!voiceBlob||!voiceData59)return null;
 return {name:voiceName||'تعليق صوتي',type:voiceBlob.type||'audio/webm',
  dur:Math.round(voiceDur*10)/10,data:voiceData59}}
function restoreVoice59(v){
 if(!v||typeof v!=='object'||Array.isArray(v))return false;
 if(typeof v.type!=='string'||!/^audio\//.test(v.type))return false;
 if(typeof v.data!=='string'||!v.data||v.data.length>1700000)return false;
 if(!/^[A-Za-z0-9+/=\s]+$/.test(v.data))return false;
 try{var bin=atob(v.data.replace(/\s/g,'')),bytes=new Uint8Array(bin.length);
  for(var i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
  setVoice(new Blob([bytes],{type:v.type}),
   cleanChoiceText(typeof v.name==='string'?v.name:'',60)||'تعليق صوتي مستعاد',true);
  return true}catch(e){return false}}
function computeVoiceEnv(buf){try{var sr=buf.sampleRate,win=Math.max(1,Math.floor(sr*.05)),n=Math.ceil(buf.length/win),env=new Float32Array(n),chs=[];
 for(var k=0;k<buf.numberOfChannels;k++)chs.push(buf.getChannelData(k));
 var peak=0;for(var i=0;i<n;i++){var sum=0,cnt=0;for(var j=i*win;j<Math.min(buf.length,(i+1)*win);j+=8){var v=0;for(var k2=0;k2<chs.length;k2++)v+=chs[k2][j];v/=chs.length;sum+=v*v;cnt++}
  env[i]=Math.sqrt(sum/Math.max(1,cnt));if(env[i]>peak)peak=env[i]}
 if(peak>0)for(var i2=0;i2<n;i2++)env[i2]=Math.min(1,Math.pow(env[i2]/peak,.7)*1.15);
 return env}catch(e){return null}}
function voiceOut(m){var o=$('mgVertOut');if(o)o.textContent=m}
function voiceIdb(mode,val){return new Promise(function(res){try{
 var r=indexedDB.open('animstudio_voice',1);
 r.onupgradeneeded=function(){r.result.createObjectStore('v')};
 r.onerror=function(){res(null)};
 r.onsuccess=function(){var db=r.result;try{
  var tx=db.transaction('v',mode==='get'?'readonly':'readwrite'),st=tx.objectStore('v');
  var q=mode==='get'?st.get('vert'):mode==='put'?st.put(val,'vert'):st.delete('vert');
  q.onsuccess=function(){db.close();res(q.result||null)};
  q.onerror=function(){db.close();res(null)};
 }catch(e){res(null)}};
}catch(e){res(null)}})}
/* جولة 73: التعليق كان يُفكّ عند التصدير/المعاينة بعد ما الموسيقى
   والمؤثرات اتجدولت والفيديو بدأ، فيبدأ صوتك متأخرًا عن الشفاه
   بمقدار زمن الفك (على موبايل بطيء مئات المللي ثانية). دلوقتي
   البفر المفكوك من setVoice بيتحفظ ويبدأ متزامنًا مع الموسيقى
   عند +50ms بالضبط، ولو لسه ما اتفكش التصدير يستنى الفك الأول. */
var voiceBuf73=null,voiceBufBlob73=null,lastVoiceStart73={mode:'none',offsetMs:null};
function decodeVoice73(){return (async function(){
 if(!voiceBlob)return null;
 if(voiceBuf73&&voiceBufBlob73===voiceBlob)return voiceBuf73;
 var blob=voiceBlob,ab=await blob.arrayBuffer();
 var AC=window.AudioContext||window.webkitAudioContext,ctx=new AC();
 try{var buf=await ctx.decodeAudioData(ab.slice(0));
  if(voiceBlob===blob){voiceBuf73=buf;voiceBufBlob73=blob}
  return buf}finally{ctx.close().catch(function(){})}})()}
/* جولة 74: استبدال التعليق ذرّي — كان voiceBlob يتبدّل قبل فك
   التشفير، فملف تالف أو ضخم يمسح تعليقك الجيد (وغلاف الشفاه
   وطيفه وبفره) ويتركك بلا صوت، وفك بطيء ممكن يرجّع صوتًا مسحته
   أو يدهس اختيارًا أحدث. دلوقتي: نفك ونتحقق الأول (سقف حجم/مدة
   يحمي ذاكرة الموبايل من ملف يعلّق التبويب)، ولا نبدّل إلا عند
   النجاح؛ الفشل يبقي القديم كما هو ويعلن ذلك، ورقم تسلسل يلغي
   أي فك تجاوزه اختيار أحدث أو مسح. */
var VOICE_MAX74=25*1024*1024,VOICE_DUR_MAX74=1200;
var voiceSeq74=0,voicePending74=null;
function setVoice(blob,name,save){
 var seq=++voiceSeq74;
 if(!blob){voicePending74=null;
  voiceBlob=null;voiceName='';voiceDur=0;voiceEnv=null;voiceSpec=null;
  voiceBuf73=null;voiceBufBlob73=null;encodeVoice59(null);
  voiceSavedAt59=Date.now();try{renderBackup58()}catch(e){}
  voiceOut('اتمسح التعليق الصوتي. سجّل أو ارفع تعليقًا جديدًا أو صدّر بالموسيقى والكابشن فقط.');return Promise.resolve(null)}
 var keep74=voiceBlob?(' تعليقك الحالي «'+voiceName+'» لسه موجود وما اتمسش ✅'):'';
 if(blob.size>VOICE_MAX74){
  voiceOut('الملف ده كبير أوي ('+Math.round(blob.size/1048576)+' ميجا، والحد ٢٥ ميجا عشان الموبايل ما يعلّقش) — قصّه أو حوّله MP3 وارفعه تاني.'+keep74);
  return Promise.resolve(null)}
 voiceOut('بيجهّز التعليق الصوتي الجديد…');
 var enc74=encodeVoice59(blob);
 var p=blob.arrayBuffer().then(function(ab){
  var AC=window.AudioContext||window.webkitAudioContext;var ctx=new AC();
  return ctx.decodeAudioData(ab.slice(0)).then(function(buf){
   ctx.close().catch(function(){});
   if(seq!==voiceSeq74)return null; /* اختيار أحدث أو مسح تجاوزنا */
   if(!(buf.duration>0)||buf.duration>VOICE_DUR_MAX74){
    voiceOut('مدة التعليق ده غير معقولة ('+Math.round(buf.duration/60)+' دقيقة، والحد ٢٠ دقيقة) — قصّه على قد قصتك وارفعه تاني.'+keep74);
    return null}
   var env=computeVoiceEnv(buf),spec=computeVoiceSpec(buf,env);
   return enc74.then(function(enc){
   if(seq!==voiceSeq74)return null;
   voiceBlob=blob;voiceName=name||'تعليق صوتي';voiceDur=buf.duration;
   voiceEnv=env;voiceSpec=spec;voiceBuf73=buf;voiceBufBlob73=blob;
   voiceData59=enc.data;voiceTooBig59=enc.tooBig;
   voiceOut('التعليق الصوتي جاهز: '+voiceName+' ('+voiceDur.toFixed(1)+' ثانية) ✅ هيتمزج داخل الفيديو المصدَّر، وفم البطل هيتحرك مع صوتك، والموسيقى هتوطى تحته، واتحفظ على جهازك.');
   if(save!==false){voiceSavedAt59=Date.now();
    voiceIdb('put',{blob:blob,name:voiceName,at:voiceSavedAt59});
    try{renderBackup58()}catch(e){}}
   return voiceDur})});
 }).catch(function(){
  if(seq!==voiceSeq74)return null;
  voiceOut('تعذر قراءة ملف الصوت ده — جرّب MP3 أو WAV أو M4A.'+keep74);return null});
 voicePending74=p;
 p.then(function(){if(voicePending74===p)voicePending74=null});
 return p;
}
voiceIdb('get').then(function(v){if(v&&v.blob){voiceSavedAt59=+v.at||0;setVoice(v.blob,v.name,false)}});
$('mgVoiceUp').onclick=function(){$('mgVoiceFile').click()};
$('mgVoiceFile').onchange=function(e){var f=e.target.files&&e.target.files[0];if(f)setVoice(f,f.name);e.target.value=''};
$('mgVoiceClear').onclick=function(){voiceSeq74++;voicePending74=null;voiceBlob=null;voiceName='';voiceDur=0;voiceEnv=null;voiceSpec=null;voiceBuf73=null;voiceBufBlob73=null;encodeVoice59(null);voiceSavedAt59=Date.now();voiceIdb('del');try{renderBackup58()}catch(e){}trimUndo77=null;trimPaint77();speedUndo78=null;speedPaint78();pitchUndo79=null;pitchPaint79();cleanUndo80=null;cleanPaint80();echoUndo81=null;echoPaint81();fxUndo82=null;fxPaint82();fadeUndo83=null;fadePaint83();pauseUndo84=null;pausePaint84();voiceOut('اتمسح التعليق الصوتي من الجهاز.')};
/* جولة 72: تسجيل أنضف من المصدر — إلغاء صدى وكتم ضوضاء وضبط
   كسب تلقائي صراحةً (كان {audio:true} ويعتمد على افتراضي المتصفح
   اللي بيختلف من جهاز لجهاز)، ولو الجهاز رفض القيود نرجع
   للتسجيل العادي بدل ما يفشل التسجيل كله. */
var MIC72={audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true,channelCount:1}};
function micStream72(){
 return navigator.mediaDevices.getUserMedia(MIC72).catch(function(e){
  if(e&&(e.name==='OverconstrainedError'||e.name==='NotSupportedError'))
   return navigator.mediaDevices.getUserMedia({audio:true});
  throw e})}
/* جولة 75: جلسة تسجيل مايك محروسة — قبلها: لا مؤقّت ولا حد أقصى
   (تسجيل أطول من ٢٠ دقيقة كان يترفض كله بعد ما تقرأه)، ولا مقياس
   مستوى (مايك صامت تكتشفه بعد ما تخلص)، وضغطة مزدوجة أثناء فتح
   المايك تفتح بثين وتسيب واحد يتيم شغال، وانقطاع المايك/خطأ
   المسجل يقتل التسجيل بصمت، ووقف فوري يبعت ملفًا فارغًا، ومسح/
   رفع/تصدير أثناء التسجيل يسبقوه. دلوقتي: آلة حالة واحدة
   (فتح قابل للإلغاء/تسجيل/حفظ)، مؤقّت ومقياس مستوى حي في الزر،
   تحذير صمت لو مش سامعك، وقف تلقائي حافظ عند حد المدة/الحجم،
   انقطاع المايك يحفظ اللي اتسجل، وقصير أوي ما يمسش تعليقك. */
var rec75={phase:'idle',startedAt:0,elapsed:0,bytes:0,level:0,peak:0,
 reason:'',cancel:false,warnedSilent:false,heard:false,timer:null,
 analyser:null,srcNode:null,wake:null,stream:null,
 paused:false,pausedAt:0,pausedTotal:0,pauseCount:0};
var recLim75={maxSec:VOICE_DUR_MAX74,maxBytes:24*1024*1024,silentWarnSec:6,
 maxPauseSec:300};
function fmtRec75(s){s=Math.max(0,Math.floor(s));
 return (s<600?'0':'')+Math.floor(s/60)+':'+('0'+(s%60)).slice(-2)}
function recBtn75(){var b=$('mgVoiceRec');if(!b)return;
 if(rec75.phase==='opening')b.textContent='⏳ بيفتح المايك… دوس للإلغاء';
 else if(rec75.phase==='recording'){
  var bars='▁▂▃▅▇',n=Math.min(5,Math.max(1,Math.round(rec75.level*14))),bar='';
  for(var i=0;i<n;i++)bar+=bars[i];
  b.textContent=(rec75.paused?'⏹️ وقّف واحفظ ':'⏹️ وقّف التسجيل ')+
   fmtRec75(rec75.elapsed)+' / '+fmtRec75(recLim75.maxSec)+
   (rec75.paused?' ⏸️':(' '+bar))}
 else if(rec75.phase==='stopping')b.textContent='⏳ بيحفظ التسجيل…';
 else b.textContent='🎙️ سجّل تعليقك بصوتك';
 var pb=$('mgVoicePause');if(pb){
  pb.disabled=rec75.phase!=='recording';
  pb.textContent=rec75.paused?'▶️ استأنف التسجيل':'⏸️ إيقاف مؤقت'}}
function recLock75(on){['mgVoiceUp','mgVoiceClear'].forEach(function(id){
 var e=$(id);if(e)e.disabled=!!on})}
function recWake75(on){try{
 if(on&&navigator.wakeLock&&navigator.wakeLock.request)
  navigator.wakeLock.request('screen').then(function(w){rec75.wake=w}).catch(function(){});
 else if(!on&&rec75.wake){rec75.wake.release().catch(function(){});rec75.wake=null}
}catch(e){}}
function recStop75(reason){if(rec75.phase!=='recording')return;
 rec75.reason=reason||'user';rec75.phase='stopping';recBtn75();
 try{if(voiceRec&&voiceRec.state!=='inactive')voiceRec.stop();
  else recFinish75()}catch(e){recFinish75()}}
function recFinish75(){var btn=$('mgVoiceRec');
 if(rec75.timer){clearInterval(rec75.timer);rec75.timer=null}
 recWake75(false);
 if(rec75.srcNode){try{rec75.srcNode.disconnect()}catch(e){}rec75.srcNode=null}
 rec75.analyser=null;
 if(rec75.stream){rec75.stream.getTracks().forEach(function(t){try{t.stop()}catch(e){}});
  rec75.stream=null}
 var elapsed=rec75.elapsed,reason=rec75.reason,blob=null;
 if(voiceChunks.length)blob=new Blob(voiceChunks,
  {type:(voiceRec&&voiceRec.mimeType)||'audio/webm'});
 voiceRec=null;rec75.phase='idle';rec75.level=0;rec75.paused=false;
 recBtn75();recLock75(false);
 var keep=voiceBlob?(' تعليقك الحالي «'+voiceName+'» لسه موجود وما اتمسش ✅'):'';
 if(!blob||elapsed<0.4||blob.size<400){
  voiceOut('التسجيل ده قصير أوي ('+elapsed.toFixed(1)+' ثانية) فما اتحفظش — دوس «سجّل تعليقك» واقرأ السكربت على مهلك.'+keep);return}
 var note=reason==='max'?'⏱️ وقّفنا التسجيل عند حد '+fmtRec75(recLim75.maxSec)+' وحفظنا اللي اتسجل كله. ':
  reason==='size'?'⏱️ وقّفنا التسجيل قبل ما يكبر عن حد الموبايل وحفظنا اللي اتسجل كله. ':
  reason==='ended'?'🎙️ المايك اتقطع فجأة، فحفظنا اللي اتسجل لحد لحظة القطع. ':
  reason==='error'?'⚠️ المسجل وقف بخطأ، فحفظنا اللي اتسجل لحد لحظتها. ':
  reason==='pauseTimeout'?'⏸️ فضل التسجيل موقوف مؤقتًا مدة طويلة، فحفظنا اللي اتسجل بدل ما يضيع. ':'';
 setVoice(blob,'تعليقي المسجل').then(function(dur){
  if(dur&&note)voiceOut(note+'التعليق المسجل جاهز ('+dur.toFixed(1)+' ثانية) ✅ هيتمزج في التصدير وفم البطل هيتحرك مع صوتك واتحفظ على جهازك.')})}
function recElapsed76(){var now=Date.now();
 var pausedMs=rec75.pausedTotal+(rec75.paused?now-rec75.pausedAt:0);
 return Math.max(0,(now-rec75.startedAt-pausedMs)/1000)}
function recPause76(){if(rec75.phase!=='recording')return false;
 if(rec75.paused){ /* resume */
  try{if(voiceRec&&voiceRec.state==='paused')voiceRec.resume()}catch(e){}
  if(rec75.stream)rec75.stream.getTracks().forEach(function(t){t.enabled=true});
  rec75.pausedTotal+=Date.now()-rec75.pausedAt;rec75.paused=false;
  recWake75(true);recBtn75();
  voiceOut('▶️ رجعنا نسجل من '+fmtRec75(rec75.elapsed)+' — كمّل قراءة السكربت.');
  return true}
 if(!voiceRec||typeof voiceRec.pause!=='function'||voiceRec.state!=='recording'){
  voiceOut('الإيقاف المؤقت مش مدعوم في المتصفح ده — التسجيل لسه شغال، ووقّفه لما تخلص عشان يتحفظ.');return false}
 try{voiceRec.pause()}catch(e){
  voiceOut('الإيقاف المؤقت ما اشتغلش على الجهاز ده — التسجيل لسه شغال وما ضاعش حاجة.');return false}
 rec75.paused=true;rec75.pausedAt=Date.now();rec75.pauseCount++;
 rec75.level=0;
 if(rec75.stream)rec75.stream.getTracks().forEach(function(t){t.enabled=false});
 recWake75(false);recBtn75();
 voiceOut('⏸️ التسجيل موقوف مؤقتًا عند '+fmtRec75(rec75.elapsed)+' والمايك مقفول فعلًا — دوس «استأنف التسجيل» لما ترجع، أو «وقّف واحفظ».');
 return true}
function recTick75(){if(rec75.phase!=='recording')return;
 rec75.elapsed=recElapsed76();
 if(rec75.paused){recBtn75();
  if((Date.now()-rec75.pausedAt)/1000>=recLim75.maxPauseSec)recStop75('pauseTimeout');
  return}
 if(rec75.analyser){try{var d=new Float32Array(rec75.analyser.fftSize);
  rec75.analyser.getFloatTimeDomainData(d);var sum=0;
  for(var i=0;i<d.length;i+=4)sum+=d[i]*d[i];
  rec75.level=Math.sqrt(sum/Math.max(1,d.length/4));
  if(rec75.level>rec75.peak)rec75.peak=rec75.level}catch(e){}}
 if(!rec75.heard&&rec75.peak>0.015){rec75.heard=true;
  if(rec75.warnedSilent)voiceOut('✅ تمام، سامعك دلوقتي — كمّل قراءة السكربت واضغط «وقّف التسجيل» لما تخلص.')}
 if(!rec75.heard&&!rec75.warnedSilent&&rec75.elapsed>=recLim75.silentWarnSec){
  rec75.warnedSilent=true;
  voiceOut('🔇 مش سامع صوتك من المايك لحد دلوقتي — اتأكد إنه مش صامت وإنك قريب منه، والتسجيل لسه شغال ومش هيضيع.')}
 recBtn75();
 if(rec75.elapsed>=recLim75.maxSec)recStop75('max');
 else if(rec75.bytes>=recLim75.maxBytes)recStop75('size')}
$('mgVoiceRec').onclick=function(){
 if(rec75.phase==='recording'){recStop75('user');return}
 if(rec75.phase==='opening'){rec75.cancel=true;
  voiceOut('اتلغى فتح المايك — ما اتسجلش حاجة وتعليقك زي ما هو.');return}
 if(rec75.phase==='stopping')return;
 if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||!window.MediaRecorder){
  voiceOut('التسجيل من المايك غير مدعوم في هذا المتصفح؛ ارفع ملف تعليق بدلًا منه.');return}
 rec75.phase='opening';rec75.cancel=false;rec75.reason='';
 recBtn75();recLock75(true);
 micStream72().then(function(stream){
  if(rec75.cancel||rec75.phase!=='opening'){
   stream.getTracks().forEach(function(t){try{t.stop()}catch(e){}});
   rec75.phase='idle';recBtn75();recLock75(false);return}
  rec75.stream=stream;voiceChunks=[];rec75.bytes=0;rec75.elapsed=0;
  rec75.level=0;rec75.peak=0;rec75.heard=false;rec75.warnedSilent=false;
  rec75.paused=false;rec75.pausedAt=0;rec75.pausedTotal=0;rec75.pauseCount=0;
  try{voiceRec=new MediaRecorder(stream)}catch(e){
   rec75.phase='idle';recBtn75();recLock75(false);
   stream.getTracks().forEach(function(t){try{t.stop()}catch(e2){}});
   rec75.stream=null;
   voiceOut('المسجل مش قادر يبدأ على الجهاز ده — ارفع ملف تعليق بدلًا منه.');return}
  voiceRec.ondataavailable=function(e){if(e.data.size){
   voiceChunks.push(e.data);rec75.bytes+=e.data.size}};
  voiceRec.onstop=function(){recFinish75()};
  voiceRec.onerror=function(){recStop75('error')};
  stream.getTracks().forEach(function(t){
   t.onended=function(){recStop75('ended')}});
  try{var actx=vertAudio74();
   rec75.srcNode=actx.createMediaStreamSource(stream);
   rec75.analyser=actx.createAnalyser();rec75.analyser.fftSize=1024;
   rec75.srcNode.connect(rec75.analyser)}catch(e){rec75.analyser=null}
  rec75.phase='recording';rec75.startedAt=Date.now();
  try{voiceRec.start(1000)}catch(e){voiceRec.start()}
  recWake75(true);recBtn75();
  rec75.timer=setInterval(recTick75,200);
  voiceOut('🔴 بيسجل تعليقك… اقرأ السكربت بصوتك، والمؤقّت ومقياس الصوت في الزر، واضغط «وقّف التسجيل» لما تخلص (الحد '+fmtRec75(recLim75.maxSec)+')، و«إيقاف مؤقت» لو حد قاطعك.');
 }).catch(function(){
  var wasCancel=rec75.cancel;rec75.phase='idle';recBtn75();recLock75(false);
  if(!wasCancel)voiceOut('المايك اترفض أو غير متاح — اسمح للمتصفح بالمايك أو ارفع ملف تعليق.')});
};
var _pb76=$('mgVoicePause');if(_pb76)_pb76.onclick=function(){recPause76()};

/* ===== جولة 77: قصّ يدوي لبداية ونهاية التعليق =====
   غلطة في أول التسجيل أو آخره (كحة، «استنى»، حد نادى) كانت
   تجبرك تعيد التسجيل كله؛ الضغط (62) يقص السكوت بس مش الكلام.
   دلوقتي تقص ثواني محددة من الأول والآخر، بحواف ناعمة ٥ms ضد
   الطقطقة، وإعادة ترميز Opus/μ-law/WAV بتحقق فكّ، وتراجع
   مستوى واحد مربوط بهوية الملف المقصوص نفسه. */
var trimUndo77=null;
function trimPaint77(){var b=$('mgVoiceTrimUndo77');if(b)
 b.disabled=!(trimUndo77&&voiceBlob===trimUndo77.trimmedBlob)}
function encodeMono77(mono,sr){return (async function(){
 var blob=null,codec=null;
 try{var mono24=await resampleMono71(mono,sr,24000);
  var ob=await encodeOpus71(mono24,24000);
  if(ob){var AC0=window.AudioContext||window.webkitAudioContext;
   var ctx0=new AC0();var ab0=await ob.arrayBuffer();
   var chk0=await ctx0.decodeAudioData(ab0.slice(0));
   ctx0.close().catch(function(){});
   if(chk0&&Math.abs(chk0.duration-mono.length/sr)<0.2){blob=ob;codec='opus'}}
 }catch(e){blob=null}
 if(!blob){var out=await resampleMono71(mono,sr,16000);
  blob=encodeMulaw62(out,16000);codec='mulaw';
  try{var AC=window.AudioContext||window.webkitAudioContext;
   var ctx=new AC();var ab=await blob.arrayBuffer();
   var chk=await ctx.decodeAudioData(ab.slice(0));
   ctx.close().catch(function(){});
   if(!chk||chk.duration<0.05)throw new Error('short');
  }catch(e){blob=encodeMonoWav62(out,16000);codec='pcm16'}}
 return {blob:blob,codec:codec}})()}
function trimVoice77(startSec,endSec){return (async function(){
 if(rec75.phase==='recording'||voicePending74)
  return {ok:false,msg:'استنى لما التسجيل/التجهيز يخلص الأول، وبعدين قصّ.'};
 if(!voiceBlob)return {ok:false,msg:'مفيش تعليق صوتي لسه — سجّل أو ارفع ملف الأول.'};
 var a=+startSec,b=+endSec;
 if(!isFinite(a)||!isFinite(b)||a<0||b<0)
  return {ok:false,msg:'اكتب ثواني قص صحيحة (صفر أو أكتر) من الأول والآخر.'};
 if(a+b<0.05)return {ok:false,msg:'حدد ثواني تقصها من الأول أو الآخر الأول (مثلًا ١٫٥ من الأول).'};
 var srcBlob=voiceBlob,srcName=voiceName;
 var buf=await decodeVoice73();
 if(!buf||voiceBlob!==srcBlob)return {ok:false,msg:'تعذر قراءة التعليق — الأصلي زي ما هو.'};
 var remain=buf.duration-a-b;
 if(remain<0.5)return {ok:false,msg:'القص ده يسيب '+remain.toFixed(1)+' ثانية بس من تعليق مدته '+buf.duration.toFixed(1)+' ثانية — لازم يفضل نص ثانية على الأقل. ما اتقصش حاجة.'};
 var sr=buf.sampleRate,ch=buf.numberOfChannels;
 var from=Math.round(a*sr),to=buf.length-Math.round(b*sr);
 var mono=new Float32Array(to-from);
 for(var c=0;c<ch;c++){var d=buf.getChannelData(c);
  for(var i=0;i<mono.length;i++)mono[i]+=d[from+i]/ch}
 var fade=Math.min(Math.round(sr*0.005),Math.floor(mono.length/2));
 for(var f=0;f<fade;f++){var g=f/fade;mono[f]*=g;mono[mono.length-1-f]*=g}
 var enc=await encodeMono77(mono,sr);
 if(voiceBlob!==srcBlob)return {ok:false,msg:'التعليق اتغيّر أثناء القص — ما لمسناش الجديد.'};
 var nm=(srcName||'تعليقي').replace(/\s*\(مقصوص\)$/,'')+' (مقصوص)';
 var dur=await setVoice(enc.blob,nm);
 if(dur==null)return {ok:false,msg:'تعذر اعتماد المقصوص — تعليقك الأصلي لسه موجود.'};
 trimUndo77={blob:srcBlob,name:srcName,trimmedBlob:enc.blob};
 trimPaint77();
 var msg='اتقص تعليقك ✂️ من '+buf.duration.toFixed(1)+' لـ '+voiceDur.toFixed(1)+' ثانية (شيلنا '+a.toFixed(1)+' من الأول و'+b.toFixed(1)+' من الآخر) — و«رجّع قبل القص» يرجّع الأصلي لو غلطت.';
 voiceOut(msg);
 return {ok:true,before:+buf.duration.toFixed(2),after:+voiceDur.toFixed(2),
  start:a,end:b,codec:enc.codec,msg:msg}})()}
function trimUndoDo77(){return (async function(){
 if(!trimUndo77||voiceBlob!==trimUndo77.trimmedBlob)
  return {ok:false,msg:'مفيش قص يتراجع عنه — التراجع شغال بعد قصّ مباشرة بس.'};
 var u=trimUndo77;trimUndo77=null;
 var dur=await setVoice(u.blob,u.name);
 trimPaint77();
 if(dur==null)return {ok:false,msg:'تعذر استرجاع الأصلي.'};
 var msg='رجع تعليقك زي ما كان قبل القص ↩️ ('+voiceDur.toFixed(1)+' ثانية).';
 voiceOut(msg);return {ok:true,dur:+voiceDur.toFixed(2),msg:msg}})()}
(function wireTrim77(){var b=$('mgVoiceTrim77'),u=$('mgVoiceTrimUndo77');
 if(b)b.onclick=function(){var s=$('mgTrimStart77'),e=$('mgTrimEnd77');
  voiceOut('بنقصّ…');
  trimVoice77(s?s.value:0,e?e.value:0).then(function(r){voiceOut(r.msg)})
   .catch(function(){voiceOut('تعذر قص التعليق في المتصفح ده — الأصلي زي ما هو.')})};
 if(u)u.onclick=function(){trimUndoDo77().then(function(r){voiceOut(r.msg)})
  .catch(function(){voiceOut('تعذر التراجع عن القص.')})};
 trimPaint77()})();


/* ===== جولة 78: سرعة التعليق بدون تغيير النبرة (WSOLA) =====
   التعليق أبطأ أو أسرع من القصة كان يعني إعادة تسجيل أو مطّ
   مدد المشاهد؛ وتسريع العيّنات مباشرة يرفع النبرة (صوت سنجاب).
   WSOLA: إطارات ٤٠ms متداخلة ببحث تشابه على منطقة التداخل
   قبل الجمع، فتتغيّر المدة والنبرة ثابتة. تراجع مستوى واحد
   مربوط بهوية الملف الجديد، وحرّاس كاملة، والأصلي لا يُلمس
   إلا باعتماد ذرّي عبر setVoice. */
var speedUndo78=null;
function speedPaint78(){var b=$('mgVoiceSpeedUndo78');if(b)
 b.disabled=!(speedUndo78&&voiceBlob===speedUndo78.newBlob)}
function wsola78(mono,sr,rate){return (async function(){
 var N=mono.length,outLen=Math.max(1,Math.round(N/rate));
 var W=Math.round(sr*0.04);if(W%2)W++;
 var Hs=Math.round(sr*0.01),Ha=Hs*rate,tol=Math.round(sr*0.01);
 var win=new Float32Array(W);
 for(var i=0;i<W;i++)win[i]=0.5-0.5*Math.cos(2*Math.PI*i/(W-1));
 var out=new Float32Array(outLen),norm=new Float32Array(outLen);
 function addFrame(inPos,synPos){
  for(var j=0;j<W;j++){var o=synPos+j;if(o>=outLen)break;
   var s=inPos+j;var v=(s>=0&&s<N)?mono[s]:0;
   out[o]+=v*win[j];norm[o]+=win[j]}}
 addFrame(0,0);
 var overlap=W-Hs,synPos=Hs,inPos=Ha,frames=0;
 while(synPos+W<=outLen){
  var nominal=Math.round(inPos),best=nominal,bestScore=-Infinity;
  var lo=Math.max(0,nominal-tol),hi=Math.min(N-W,nominal+tol);
  if(hi<lo){best=Math.max(0,Math.min(N-W,nominal))}
  else{
   /* بحث تشابه: مرشّح التداخل ضد ما اتركّب فعلًا في الذيل */
   for(var cand=lo;cand<=hi;cand+=2){
    var dot=0,ea=0,eb=0;
    for(var k=0;k<overlap;k+=2){
     var a=mono[cand+k],nrm=norm[synPos+k];
     var b=nrm>0.15?out[synPos+k]/nrm:0;
     dot+=a*b;ea+=a*a;eb+=b*b}
    var score=(ea>1e-9&&eb>1e-9)?dot/Math.sqrt(ea*eb):0;
    if(score>bestScore){bestScore=score;best=cand}}}
  addFrame(best,synPos);
  synPos+=Hs;inPos+=Ha;
  if(++frames%120===0)await new Promise(function(r){setTimeout(r,0)});
 }
 if(outLen>W&&synPos<outLen)addFrame(Math.max(0,N-W),outLen-W);
 var peak=0;
 for(var m=0;m<outLen;m++){
  if(norm[m]>0.15)out[m]/=norm[m];
  var av=Math.abs(out[m]);if(av>peak)peak=av}
 if(peak>0.99){var g=0.99/peak;
  for(var q=0;q<outLen;q++)out[q]*=g}
 return out})()}
function speedVoice78(rate){return (async function(){
 if(rec75.phase==='recording'||voicePending74)
  return {ok:false,msg:'استنى لما التسجيل/التجهيز يخلص الأول، وبعدين غيّر السرعة.'};
 if(!voiceBlob)return {ok:false,msg:'مفيش تعليق صوتي لسه — سجّل أو ارفع ملف الأول.'};
 var r=+rate;
 if(!isFinite(r)||r<0.75||r>1.5)
  return {ok:false,msg:'السرعة لازم تكون بين ×0.75 و×1.5 عشان صوتك يفضل طبيعي.'};
 if(Math.abs(r-1)<0.01)
  return {ok:false,msg:'دي نفس السرعة الحالية ×1 — اختر سرعة مختلفة الأول.'};
 var srcBlob=voiceBlob,srcName=voiceName;
 var buf=await decodeVoice73();
 if(!buf||voiceBlob!==srcBlob)return {ok:false,msg:'تعذر قراءة التعليق — الأصلي زي ما هو.'};
 var target=buf.duration/r;
 if(target<0.5)return {ok:false,msg:'السرعة دي تسيب التعليق أقل من نص ثانية — ما اتغيّرش حاجة.'};
 if(target>VOICE_DUR_MAX74)return {ok:false,msg:'الإبطاء ده يعدّي حد العشرين دقيقة — ما اتغيّرش حاجة.'};
 var sr=buf.sampleRate,ch=buf.numberOfChannels;
 var mono=new Float32Array(buf.length);
 for(var c=0;c<ch;c++){var d=buf.getChannelData(c);
  for(var i=0;i<mono.length;i++)mono[i]+=d[i]/ch}
 var stretched=await wsola78(mono,sr,r);
 if(voiceBlob!==srcBlob)return {ok:false,msg:'التعليق اتغيّر أثناء تغيير السرعة — ما لمسناش الجديد.'};
 var enc=await encodeMono77(stretched,sr);
 if(voiceBlob!==srcBlob)return {ok:false,msg:'التعليق اتغيّر أثناء تغيير السرعة — ما لمسناش الجديد.'};
 var nm=(srcName||'تعليقي').replace(/\s*\(سرعة ×[\d.]+\)$/,'')+' (سرعة ×'+r+')';
 var dur=await setVoice(enc.blob,nm);
 if(dur==null)return {ok:false,msg:'تعذر اعتماد السرعة الجديدة — تعليقك الأصلي لسه موجود.'};
 speedUndo78={blob:srcBlob,name:srcName,newBlob:enc.blob};
 speedPaint78();
 var msg='سرعة تعليقك بقت ×'+r+' ⏩ من '+buf.duration.toFixed(1)+' لـ '+voiceDur.toFixed(1)+' ثانية، والنبرة ثابتة زي صوتك — و«رجّع قبل السرعة» يرجّع الأصلي لو ما عجبتكش.';
 voiceOut(msg);
 return {ok:true,before:+buf.duration.toFixed(2),after:+voiceDur.toFixed(2),
  rate:r,codec:enc.codec,msg:msg}})()}
function speedUndoDo78(){return (async function(){
 if(!speedUndo78||voiceBlob!==speedUndo78.newBlob)
  return {ok:false,msg:'مفيش تغيير سرعة يتراجع عنه — التراجع شغال بعد التطبيق مباشرة بس.'};
 var u=speedUndo78;speedUndo78=null;
 var dur=await setVoice(u.blob,u.name);
 speedPaint78();
 if(dur==null)return {ok:false,msg:'تعذر استرجاع الأصلي.'};
 var msg='رجع تعليقك بسرعته الأصلية ↩️ ('+voiceDur.toFixed(1)+' ثانية).';
 voiceOut(msg);return {ok:true,dur:+voiceDur.toFixed(2),msg:msg}})()}
(function wireSpeed78(){var b=$('mgVoiceSpeedApply78'),u=$('mgVoiceSpeedUndo78');
 if(b)b.onclick=function(){var s=$('mgVoiceSpeed78');
  voiceOut('بنغيّر السرعة من غير ما نغيّر نبرتك…');
  speedVoice78(s?s.value:1.15).then(function(r){voiceOut(r.msg)})
   .catch(function(){voiceOut('تعذر تغيير سرعة التعليق في المتصفح ده — الأصلي زي ما هو.')})};
 if(u)u.onclick=function(){speedUndoDo78().then(function(r){voiceOut(r.msg)})
  .catch(function(){voiceOut('تعذر التراجع عن السرعة.')})};
 speedPaint78()})();

/* ===== جولة 79: طبقة صوت التعليق — أصوات شخصيات =====
   صوت واحد لكل الشخصيات كان يفضح إن الراوي هو البطل هو
   الشرير. تغيير الطبقة بأنصاف نغمات (−٦ إلى +٦) مع ثبات
   المدة تمامًا فلا تنكسر مزامنة المشاهد: مطّ WSOLA بمعامل
   الطبقة أولًا ثم إعادة عيّنة للطول الأصلي، فتتحرك النبرة
   والتوقيت ثابت. تراجع مستوى واحد مربوط بهوية الملف،
   وحرّاس كاملة، والأصلي لا يُلمس إلا باعتماد ذرّي. */
var pitchUndo79=null;
function pitchPaint79(){var b=$('mgVoicePitchUndo79');if(b)
 b.disabled=!(pitchUndo79&&voiceBlob===pitchUndo79.newBlob)}
function pitchShift79(mono,sr,semi){return (async function(){
 var factor=Math.pow(2,semi/12);
 var stretched=await wsola78(mono,sr,1/factor);
 var N=mono.length,out=new Float32Array(N);
 var smooth=factor>1.2;
 for(var i=0;i<N;i++){
  var pos=i*factor,lo=Math.floor(pos),frac=pos-lo;
  var a=lo<stretched.length?stretched[lo]:0;
  var b=lo+1<stretched.length?stretched[lo+1]:a;
  var v=a+(b-a)*frac;
  if(smooth){var c=lo-1>=0?stretched[lo-1]:a;
   var d=lo+2<stretched.length?stretched[lo+2]:b;
   v=(c+2*v+d)/4}
  out[i]=v}
 var peak=0;
 for(var m=0;m<N;m++){var av=Math.abs(out[m]);if(av>peak)peak=av}
 if(peak>0.99){var g=0.99/peak;
  for(var q=0;q<N;q++)out[q]*=g}
 return out})()}
function pitchVoice79(semi){return (async function(){
 if(rec75.phase==='recording'||voicePending74)
  return {ok:false,msg:'استنى لما التسجيل/التجهيز يخلص الأول، وبعدين غيّر الطبقة.'};
 if(!voiceBlob)return {ok:false,msg:'مفيش تعليق صوتي لسه — سجّل أو ارفع ملف الأول.'};
 var s=+semi;
 if(!isFinite(s)||s<-6||s>6)
  return {ok:false,msg:'الطبقة لازم تكون بين −6 و+6 أنصاف نغمات عشان الصوت يفضل مفهوم.'};
 if(Math.abs(s)<0.5)
  return {ok:false,msg:'دي نفس طبقة صوتك الحالية — اختر طبقة مختلفة الأول.'};
 var srcBlob=voiceBlob,srcName=voiceName;
 var buf=await decodeVoice73();
 if(!buf||voiceBlob!==srcBlob)return {ok:false,msg:'تعذر قراءة التعليق — الأصلي زي ما هو.'};
 if(buf.duration<0.5)return {ok:false,msg:'التعليق أقصر من نص ثانية — ما اتغيّرش حاجة.'};
 var sr=buf.sampleRate,ch=buf.numberOfChannels;
 var mono=new Float32Array(buf.length);
 for(var c=0;c<ch;c++){var d=buf.getChannelData(c);
  for(var i=0;i<mono.length;i++)mono[i]+=d[i]/ch}
 var shifted=await pitchShift79(mono,sr,s);
 if(voiceBlob!==srcBlob)return {ok:false,msg:'التعليق اتغيّر أثناء تغيير الطبقة — ما لمسناش الجديد.'};
 var enc=await encodeMono77(shifted,sr);
 if(voiceBlob!==srcBlob)return {ok:false,msg:'التعليق اتغيّر أثناء تغيير الطبقة — ما لمسناش الجديد.'};
 var tag=(s>0?'+':'')+s;
 var nm=(srcName||'تعليقي').replace(/\s*\(طبقة [+-]?[\d.]+\)$/,'')+' (طبقة '+tag+')';
 var dur=await setVoice(enc.blob,nm);
 if(dur==null)return {ok:false,msg:'تعذر اعتماد الطبقة الجديدة — تعليقك الأصلي لسه موجود.'};
 pitchUndo79={blob:srcBlob,name:srcName,newBlob:enc.blob};
 pitchPaint79();
 var msg='طبقة صوتك بقت '+tag+' 🎭 والمدة ثابتة '+voiceDur.toFixed(1)+' ثانية زي ما هي فالمزامنة ما اتكسرتش — و«رجّع صوتي الأصلي» يرجّع صوتك لو ما عجبتكش.';
 voiceOut(msg);
 return {ok:true,semi:s,dur:+voiceDur.toFixed(2),
  factor:+Math.pow(2,s/12).toFixed(3),codec:enc.codec,msg:msg}})()}
function pitchUndoDo79(){return (async function(){
 if(!pitchUndo79||voiceBlob!==pitchUndo79.newBlob)
  return {ok:false,msg:'مفيش تغيير طبقة يتراجع عنه — التراجع شغال بعد التطبيق مباشرة بس.'};
 var u=pitchUndo79;pitchUndo79=null;
 var dur=await setVoice(u.blob,u.name);
 pitchPaint79();
 if(dur==null)return {ok:false,msg:'تعذر استرجاع صوتك الأصلي.'};
 var msg='رجع صوتك الأصلي ↩️ ('+voiceDur.toFixed(1)+' ثانية).';
 voiceOut(msg);return {ok:true,dur:+voiceDur.toFixed(2),msg:msg}})()}
(function wirePitch79(){var b=$('mgVoicePitchApply79'),u=$('mgVoicePitchUndo79');
 if(b)b.onclick=function(){var s=$('mgVoicePitch79');
  voiceOut('بنغيّر طبقة الصوت من غير ما نغيّر المدة…');
  pitchVoice79(s?s.value:4).then(function(r){voiceOut(r.msg)})
   .catch(function(){voiceOut('تعذر تغيير طبقة التعليق في المتصفح ده — الأصلي زي ما هو.')})};
 if(u)u.onclick=function(){pitchUndoDo79().then(function(r){voiceOut(r.msg)})
  .catch(function(){voiceOut('تعذر التراجع عن الطبقة.')})};
 pitchPaint79()})();

/* ===== جولة 80: تنضيف صوت التعليق بضغطة واحدة =====
   تسجيل الموبايل بيطلع واطي وفيه وشّ أوضة وهمهمة. التنضيف:
   مرشح عالي ٨٠هرتز ضد الهمهمة، بوابة ضوضاء ناعمة (فتح سريع
   وقفل بطيء فلا تأكل بداية الكلام ولا تنبض)، ثم توحيد مستوى
   الكلام لهدف ثابت بسقف ذروة. الصوت النضيف أصلًا يُترك كما
   هو بلا إعادة ترميز، وتراجع مستوى واحد مربوط بهوية الملف. */
var cleanUndo80=null;
function cleanPaint80(){var b=$('mgVoiceCleanUndo80');if(b)
 b.disabled=!(cleanUndo80&&voiceBlob===cleanUndo80.newBlob)}
function analyzeClean80(mono,sr){
 var frame=Math.max(1,Math.round(sr*0.02)),nf=Math.floor(mono.length/frame);
 if(nf<5)return null;
 var rms=[],sum=0,peak=0;
 for(var f=0;f<nf;f++){var s=0;
  for(var i=f*frame;i<(f+1)*frame;i++){var v=mono[i];s+=v*v;
   var av=Math.abs(v);if(av>peak)peak=av}
  var r=Math.sqrt(s/frame);rms.push(r);sum+=r*r}
 var sorted=rms.slice().sort(function(a,b){return a-b});
 var floor=sorted[Math.floor(nf*0.1)]||0;
 /* مستوى الكلام من أعلى ٤٠٪ إطارات: ثابت حتى لو وشّ الخلفية عالٍ */
 var top=sorted.slice(Math.floor(nf*0.6));
 var actRms=top.length?Math.sqrt(top.reduce(function(a,r){return a+r*r},0)/top.length):0;
 return {floor:floor,actRms:actRms,peak:peak,
  floorDb:floor>0?20*Math.log10(floor):-120,
  actDb:actRms>0?20*Math.log10(actRms):-120}}
function cleanProcess80(mono,sr){
 var N=mono.length,out=new Float32Array(N);
 /* high-pass one-pole ~80Hz: kills hum/rumble/DC, speech intact */
 var rc=1/(2*Math.PI*80),dt=1/sr,alpha=rc/(rc+dt);
 var prevIn=0,prevOut=0;
 for(var i=0;i<N;i++){var x=mono[i];
  var y=alpha*(prevOut+x-prevIn);prevIn=x;prevOut=y;out[i]=y}
 var an=analyzeClean80(out,sr);
 if(!an)return {data:out,before:an,gain:1};
 var thr=Math.max(an.floor*2.5,0.004);
 if(an.actRms>0)thr=Math.min(thr,an.actRms*0.35);
 var frame=Math.max(1,Math.round(sr*0.01));
 var nf=Math.ceil(N/frame),target=new Float32Array(nf);
 for(var f=0;f<nf;f++){var s=0,cnt=0;
  for(var j=f*frame;j<Math.min(N,(f+1)*frame);j++){s+=out[j]*out[j];cnt++}
  var r=cnt?Math.sqrt(s/cnt):0;
  /* soft knee: full above 1.6x thr, floor gain 0.12 below thr */
  target[f]=r>=thr*1.6?1:(r<=thr?0.12:0.12+0.88*(r-thr)/(thr*0.6))}
 /* lookahead open: speech onset frame lifts the 2 frames before it */
 for(var f2=nf-3;f2>=0;f2--)if(target[f2+2]>target[f2])
  target[f2]=Math.max(target[f2],target[f2+2]*0.85);
 var g=target[0],atk=1-Math.exp(-frame/(sr*0.005)),
     rel=1-Math.exp(-frame/(sr*0.15));
 for(var f3=0;f3<nf;f3++){
  var t=target[f3];g+=(t-g)*(t>g?atk:rel);
  var gNext=f3+1<nf?g+(target[f3+1]-g)*(target[f3+1]>g?atk:rel):g;
  for(var k=f3*frame;k<Math.min(N,(f3+1)*frame);k++)
   out[k]*=g+(gNext-g)*((k-f3*frame)/frame)}
 var an2=analyzeClean80(out,sr);
 var gain=1;
 if(an2&&an2.actRms>0.001){
  gain=Math.min(4,Math.max(0.25,0.16/an2.actRms));
  for(var m=0;m<N;m++)out[m]*=gain}
 var peak=0;
 for(var p=0;p<N;p++){var av=Math.abs(out[p]);if(av>peak)peak=av}
 if(peak>0.95){var lg=0.95/peak;
  for(var q=0;q<N;q++)out[q]*=lg;gain*=lg}
 return {data:out,before:an,after:analyzeClean80(out,sr),gain:gain}}
function cleanVoice80(){return (async function(){
 if(rec75.phase==='recording'||voicePending74)
  return {ok:false,msg:'استنى لما التسجيل/التجهيز يخلص الأول، وبعدين نضّف.'};
 if(!voiceBlob)return {ok:false,msg:'مفيش تعليق صوتي لسه — سجّل أو ارفع ملف الأول.'};
 var srcBlob=voiceBlob,srcName=voiceName;
 var buf=await decodeVoice73();
 if(!buf||voiceBlob!==srcBlob)return {ok:false,msg:'تعذر قراءة التعليق — الأصلي زي ما هو.'};
 if(buf.duration<0.5)return {ok:false,msg:'التعليق أقصر من نص ثانية — ما اتنضّفش حاجة.'};
 var sr=buf.sampleRate,ch=buf.numberOfChannels;
 var mono=new Float32Array(buf.length);
 for(var c=0;c<ch;c++){var d=buf.getChannelData(c);
  for(var i=0;i<mono.length;i++)mono[i]+=d[i]/ch}
 var an=analyzeClean80(mono,sr);
 if(an&&an.floorDb<-55&&Math.abs(an.actDb+15.9)<1.5)
  return {ok:false,clean:true,msg:'صوتك نضيف أصلًا ✨ وشّ الخلفية شبه معدوم ومستواه مظبوط — سبناه زي ما هو من غير إعادة ترميز.'};
 var res=cleanProcess80(mono,sr);
 if(voiceBlob!==srcBlob)return {ok:false,msg:'التعليق اتغيّر أثناء التنضيف — ما لمسناش الجديد.'};
 var enc=await encodeMono77(res.data,sr);
 if(voiceBlob!==srcBlob)return {ok:false,msg:'التعليق اتغيّر أثناء التنضيف — ما لمسناش الجديد.'};
 var nm=(srcName||'تعليقي').replace(/\s*\(منضّف\)$/,'')+' (منضّف)';
 var dur=await setVoice(enc.blob,nm);
 if(dur==null)return {ok:false,msg:'تعذر اعتماد الصوت المنضّف — تعليقك الأصلي لسه موجود.'};
 cleanUndo80={blob:srcBlob,name:srcName,newBlob:enc.blob};
 cleanPaint80();
 var fb=res.before?Math.round(res.before.floorDb):0,
     fa=res.after?Math.round(res.after.floorDb):0;
 var msg='اتنضّف صوتك ✨ وشّ الخلفية نزل من '+fb+' لـ '+fa+' ديسيبل ومستوى كلامك بقى واضح وثابت، والمدة زي ما هي — و«رجّع قبل التنضيف» يرجّع الأصلي لو ما عجبكش.';
 voiceOut(msg);
 return {ok:true,gain:+res.gain.toFixed(2),floorBeforeDb:fb,
  floorAfterDb:fa,actDb:res.after?+res.after.actDb.toFixed(1):null,
  codec:enc.codec,msg:msg}})()}
function cleanUndoDo80(){return (async function(){
 if(!cleanUndo80||voiceBlob!==cleanUndo80.newBlob)
  return {ok:false,msg:'مفيش تنضيف يتراجع عنه — التراجع شغال بعد التنضيف مباشرة بس.'};
 var u=cleanUndo80;cleanUndo80=null;
 var dur=await setVoice(u.blob,u.name);
 cleanPaint80();
 if(dur==null)return {ok:false,msg:'تعذر استرجاع صوتك قبل التنضيف.'};
 var msg='رجع صوتك قبل التنضيف ↩️ ('+voiceDur.toFixed(1)+' ثانية).';
 voiceOut(msg);return {ok:true,dur:+voiceDur.toFixed(2),msg:msg}})()}
(function wireClean80(){var b=$('mgVoiceClean80'),u=$('mgVoiceCleanUndo80');
 if(b)b.onclick=function(){
  voiceOut('بننضّف صوتك من وشّ الخلفية وبنظبط مستواه…');
  cleanVoice80().then(function(r){voiceOut(r.msg)})
   .catch(function(){voiceOut('تعذر تنضيف التعليق في المتصفح ده — الأصلي زي ما هو.')})};
 if(u)u.onclick=function(){cleanUndoDo80().then(function(r){voiceOut(r.msg)})
  .catch(function(){voiceOut('تعذر التراجع عن التنضيف.')})};
 cleanPaint80()})();

/* ===== جولة 81: صدى مكان للتعليق (غرفة/قاعة/كهف) =====
   المشهد في كهف أو قصر وصوتك جاي من أوضة نوم بيكسر الإحساس.
   تردد شرويدر: ٤ مرشحات مشط متوازية + ٢ تمرير شامل، الصوت
   الجاف يفضل في المقدمة عشان الكلام يفضل مفهوم، والمدة ثابتة
   فمزامنة المشاهد ما تتكسرش. تراجع مستوى واحد مربوط بالملف. */
var ECHO81={
 room:{label:'غرفة صغيرة',wet:0.24,fb:0.48,scale:0.7,damp:0.3},
 hall:{label:'قاعة كبيرة',wet:0.32,fb:0.64,scale:1.15,damp:0.22},
 cave:{label:'كهف',wet:0.44,fb:0.74,scale:1.9,damp:0.18}};
var echoUndo81=null;
function echoPaint81(){var b=$('mgVoiceEchoUndo81');if(b)
 b.disabled=!(echoUndo81&&voiceBlob===echoUndo81.newBlob)}
function echoProcess81(mono,sr,preset){
 var cfg=ECHO81[preset]||ECHO81.hall,N=mono.length;
 var base=[29.7,31.1,34.9,37.7],combs=[];
 for(var c=0;c<4;c++){
  var len=Math.max(1,Math.round(sr*base[c]/1000*cfg.scale));
  combs.push({buf:new Float32Array(len),idx:0,lp:0})}
 var aps=[5.0,1.7].map(function(ms){
  var len=Math.max(1,Math.round(sr*ms/1000*cfg.scale));
  return {buf:new Float32Array(len),idx:0}});
 var out=new Float32Array(N),peak=0;
 for(var i=0;i<N;i++){
  var x=mono[i],wetSum=0;
  for(var k=0;k<4;k++){var cb=combs[k];
   var y=cb.buf[cb.idx];
   /* one-pole lowpass in the feedback loop: tail darkens like a
      real room instead of ringing metallic */
   cb.lp=y*(1-cfg.damp)+cb.lp*cfg.damp;
   cb.buf[cb.idx]=x+cb.lp*cfg.fb;
   cb.idx=(cb.idx+1)%cb.buf.length;
   wetSum+=y}
  var wet=wetSum*0.25;
  for(var a=0;a<2;a++){var ap=aps[a];
   var bufOut=ap.buf[ap.idx];
   var apOut=bufOut-wet*0.5;
   ap.buf[ap.idx]=wet+bufOut*0.5;
   ap.idx=(ap.idx+1)%ap.buf.length;
   wet=apOut}
  var v=x*(1-cfg.wet*0.55)+wet*cfg.wet*1.6;
  out[i]=v;var av=Math.abs(v);if(av>peak)peak=av}
 if(peak>0.95){var g=0.95/peak;
  for(var j=0;j<N;j++)out[j]*=g}
 return out}
function echoVoice81(preset){return (async function(){
 if(rec75.phase==='recording'||voicePending74)
  return {ok:false,msg:'استنى لما التسجيل/التجهيز يخلص الأول، وبعدين طبّق الصدى.'};
 if(!voiceBlob)return {ok:false,msg:'مفيش تعليق صوتي لسه — سجّل أو ارفع ملف الأول.'};
 var key=ECHO81[preset]?preset:'hall';
 var srcBlob=voiceBlob,srcName=voiceName;
 var buf=await decodeVoice73();
 if(!buf||voiceBlob!==srcBlob)return {ok:false,msg:'تعذر قراءة التعليق — الأصلي زي ما هو.'};
 if(buf.duration<0.5)return {ok:false,msg:'التعليق أقصر من نص ثانية — ما اتطبّقش صدى.'};
 var sr=buf.sampleRate,ch=buf.numberOfChannels;
 var mono=new Float32Array(buf.length);
 for(var c=0;c<ch;c++){var d=buf.getChannelData(c);
  for(var i=0;i<mono.length;i++)mono[i]+=d[i]/ch}
 var data=echoProcess81(mono,sr,key);
 if(voiceBlob!==srcBlob)return {ok:false,msg:'التعليق اتغيّر أثناء الصدى — ما لمسناش الجديد.'};
 var enc=await encodeMono77(data,sr);
 if(voiceBlob!==srcBlob)return {ok:false,msg:'التعليق اتغيّر أثناء الصدى — ما لمسناش الجديد.'};
 var nm=(srcName||'تعليقي').replace(/\s*\((?:صدى [^)]+)\)$/,'')+' (صدى '+ECHO81[key].label+')';
 var dur=await setVoice(enc.blob,nm);
 if(dur==null)return {ok:false,msg:'تعذر اعتماد صوت الصدى — تعليقك الأصلي لسه موجود.'};
 echoUndo81={blob:srcBlob,name:srcName,newBlob:enc.blob};
 echoPaint81();
 var msg='بقى صوتك في '+ECHO81[key].label+' 🏛️ الصدى ورا صوتك والكلام لسه واضح والمدة زي ما هي — و«رجّع قبل الصدى» يرجّع الأصلي لو ما عجبكش.';
 voiceOut(msg);
 return {ok:true,preset:key,codec:enc.codec,msg:msg}})()}
function echoUndoDo81(){return (async function(){
 if(!echoUndo81||voiceBlob!==echoUndo81.newBlob)
  return {ok:false,msg:'مفيش صدى يتراجع عنه — التراجع شغال بعد الصدى مباشرة بس.'};
 var u=echoUndo81;echoUndo81=null;
 var dur=await setVoice(u.blob,u.name);
 echoPaint81();
 if(dur==null)return {ok:false,msg:'تعذر استرجاع صوتك قبل الصدى.'};
 var msg='رجع صوتك قبل الصدى ↩️ ('+voiceDur.toFixed(1)+' ثانية).';
 voiceOut(msg);return {ok:true,dur:+voiceDur.toFixed(2),msg:msg}})()}
(function wireEcho81(){var b=$('mgVoiceEchoApply81'),u=$('mgVoiceEchoUndo81');
 if(b)b.onclick=function(){var s=$('mgVoiceEcho81');
  voiceOut('بنحط صوتك في المكان…');
  echoVoice81(s?s.value:'hall').then(function(r){voiceOut(r.msg)})
   .catch(function(){voiceOut('تعذر تطبيق الصدى في المتصفح ده — الأصلي زي ما هو.')})};
 if(u)u.onclick=function(){echoUndoDo81().then(function(r){voiceOut(r.msg)})
  .catch(function(){voiceOut('تعذر التراجع عن الصدى.')})};
 echoPaint81()})();

/* ===== جولة 82: صوت شخصية للتعليق (هاتف/راديو/روبوت) =====
   مشهد مكالمة بصوت نقي أو روبوت بصوت بشري بيكسر الإحساس.
   هاتف: نطاق ٣٠٠–٣٤٠٠هرتز + تشبع خفيف. راديو: نطاق أضيق +
   تشبع أقوى ووشّ خفيف. روبوت: تعديل حلقي ٤٢هرتز. المدة
   ثابتة فمزامنة المشاهد ما تتكسرش، وتراجع مستوى واحد. */
var FX82={
 phone:{label:'هاتف',hp:300,lp:3400,drive:1.4,hiss:0},
 radio:{label:'راديو قديم',hp:500,lp:2500,drive:2.2,hiss:0.012},
 robot:{label:'روبوت',hp:120,lp:4200,drive:1.1,hiss:0}};
var fxUndo82=null;
function fxPaint82(){var b=$('mgVoiceFxUndo82');if(b)
 b.disabled=!(fxUndo82&&voiceBlob===fxUndo82.newBlob)}
function biquad82(type,freq,sr,q){
 var w=2*Math.PI*freq/sr,alpha=Math.sin(w)/(2*q),cs=Math.cos(w);
 var b0,b1,b2,a0=1+alpha,a1=-2*cs,a2=1-alpha;
 if(type==='hp'){b0=(1+cs)/2;b1=-(1+cs);b2=(1+cs)/2}
 else{b0=(1-cs)/2;b1=1-cs;b2=(1-cs)/2}
 return {b0:b0/a0,b1:b1/a0,b2:b2/a0,a1:a1/a0,a2:a2/a0,
  x1:0,x2:0,y1:0,y2:0}}
function biquadRun82(f,x){
 var y=f.b0*x+f.b1*f.x1+f.b2*f.x2-f.a1*f.y1-f.a2*f.y2;
 f.x2=f.x1;f.x1=x;f.y2=f.y1;f.y1=y;return y}
function fxProcess82(mono,sr,preset){
 var cfg=FX82[preset]||FX82.phone,N=mono.length;
 /* two cascaded sections each side: a phone really kills the
    lows/highs, one gentle biquad still sounds like a normal mic */
 var hp1=biquad82('hp',cfg.hp,sr,0.707),hp2=biquad82('hp',cfg.hp,sr,0.707);
 var lp1=biquad82('lp',cfg.lp,sr,0.707),lp2=biquad82('lp',cfg.lp,sr,0.707);
 var out=new Float32Array(N),peak=0,seed=22222;
 for(var i=0;i<N;i++){
  var x=mono[i];
  if(preset==='robot'){
   /* ring modulation: carrier 42Hz splits voice into sidebands;
      a little dry keeps words intelligible */
   var ring=x*Math.cos(2*Math.PI*42*i/sr);
   x=ring*1.5+x*0.22}
  x=biquadRun82(hp1,x);x=biquadRun82(hp2,x);
  x=biquadRun82(lp1,x);x=biquadRun82(lp2,x);
  x=Math.tanh(x*cfg.drive)/Math.tanh(cfg.drive*0.7);
  if(cfg.hiss){
   seed=(seed*1103515245+12345)&0x7fffffff;
   x+=(seed/0x7fffffff-0.5)*2*cfg.hiss}
  out[i]=x;var av=Math.abs(x);if(av>peak)peak=av}
 if(peak>0.95){var g=0.95/peak;
  for(var j=0;j<N;j++)out[j]*=g}
 return out}
function fxVoice82(preset){return (async function(){
 if(rec75.phase==='recording'||voicePending74)
  return {ok:false,msg:'استنى لما التسجيل/التجهيز يخلص الأول، وبعدين طبّق التأثير.'};
 if(!voiceBlob)return {ok:false,msg:'مفيش تعليق صوتي لسه — سجّل أو ارفع ملف الأول.'};
 var key=FX82[preset]?preset:'phone';
 var srcBlob=voiceBlob,srcName=voiceName;
 var buf=await decodeVoice73();
 if(!buf||voiceBlob!==srcBlob)return {ok:false,msg:'تعذر قراءة التعليق — الأصلي زي ما هو.'};
 if(buf.duration<0.5)return {ok:false,msg:'التعليق أقصر من نص ثانية — ما اتطبّقش تأثير.'};
 var sr=buf.sampleRate,ch=buf.numberOfChannels;
 var mono=new Float32Array(buf.length);
 for(var c=0;c<ch;c++){var d=buf.getChannelData(c);
  for(var i=0;i<mono.length;i++)mono[i]+=d[i]/ch}
 var data=fxProcess82(mono,sr,key);
 if(voiceBlob!==srcBlob)return {ok:false,msg:'التعليق اتغيّر أثناء التأثير — ما لمسناش الجديد.'};
 var enc=await encodeMono77(data,sr);
 if(voiceBlob!==srcBlob)return {ok:false,msg:'التعليق اتغيّر أثناء التأثير — ما لمسناش الجديد.'};
 var nm=(srcName||'تعليقي').replace(/\s*\((?:هاتف|راديو قديم|روبوت)\)$/,'')+' ('+FX82[key].label+')';
 var dur=await setVoice(enc.blob,nm);
 if(dur==null)return {ok:false,msg:'تعذر اعتماد صوت التأثير — تعليقك الأصلي لسه موجود.'};
 fxUndo82={blob:srcBlob,name:srcName,newBlob:enc.blob};
 fxPaint82();
 var msg='بقى صوتك '+FX82[key].label+' 📞 والمدة زي ما هي — و«رجّع قبل التأثير» يرجّع الأصلي لو ما عجبكش.';
 voiceOut(msg);
 return {ok:true,preset:key,codec:enc.codec,msg:msg}})()}
function fxUndoDo82(){return (async function(){
 if(!fxUndo82||voiceBlob!==fxUndo82.newBlob)
  return {ok:false,msg:'مفيش تأثير يتراجع عنه — التراجع شغال بعد التأثير مباشرة بس.'};
 var u=fxUndo82;fxUndo82=null;
 var dur=await setVoice(u.blob,u.name);
 fxPaint82();
 if(dur==null)return {ok:false,msg:'تعذر استرجاع صوتك قبل التأثير.'};
 var msg='رجع صوتك قبل التأثير ↩️ ('+voiceDur.toFixed(1)+' ثانية).';
 voiceOut(msg);return {ok:true,dur:+voiceDur.toFixed(2),msg:msg}})()}
(function wireFx82(){var b=$('mgVoiceFxApply82'),u=$('mgVoiceFxUndo82');
 if(b)b.onclick=function(){var s=$('mgVoiceFx82');
  voiceOut('بنحوّل صوتك…');
  fxVoice82(s?s.value:'phone').then(function(r){voiceOut(r.msg)})
   .catch(function(){voiceOut('تعذر تطبيق التأثير في المتصفح ده — الأصلي زي ما هو.')})};
 if(u)u.onclick=function(){fxUndoDo82().then(function(r){voiceOut(r.msg)})
  .catch(function(){voiceOut('تعذر التراجع عن التأثير.')})};
 fxPaint82()})();

/* ===== جولة 83: تلاشي بداية ونهاية التعليق =====
   التسجيل بيبدأ ويخلص فجأة: طقطقة في أول الفيديو وقطع
   مفاجئ في آخره. تلاشي جيب-تمام (raised cosine) دخول
   وخروج، والوسط زي ما هو، والمدة ثابتة، وتراجع واحد. */
var FADE83={
 soft:{label:'ناعم',inS:0.3,outS:0.5},
 long:{label:'سينمائي',inS:0.8,outS:1.2},
 out:{label:'خروج بس',inS:0,outS:0.6}};
var fadeUndo83=null;
function fadePaint83(){var b=$('mgVoiceFadeUndo83');if(b)
 b.disabled=!(fadeUndo83&&voiceBlob===fadeUndo83.newBlob)}
function fadeProcess83(mono,sr,preset){
 var cfg=FADE83[preset]||FADE83.soft,N=mono.length;
 /* never let the two fades swallow the whole take */
 var maxFade=Math.floor(N*0.45);
 var inN=Math.min(Math.round(cfg.inS*sr),maxFade);
 var outN=Math.min(Math.round(cfg.outS*sr),maxFade);
 var out=new Float32Array(N);
 for(var i=0;i<N;i++){
  var g=1;
  if(inN>0&&i<inN)g*=0.5-0.5*Math.cos(Math.PI*i/inN);
  if(outN>0&&i>=N-outN)g*=0.5+0.5*Math.cos(Math.PI*(i-(N-outN))/outN);
  out[i]=mono[i]*g}
 return out}
function fadeVoice83(preset){return (async function(){
 if(rec75.phase==='recording'||voicePending74)
  return {ok:false,msg:'استنى لما التسجيل/التجهيز يخلص الأول، وبعدين طبّق التلاشي.'};
 if(!voiceBlob)return {ok:false,msg:'مفيش تعليق صوتي لسه — سجّل أو ارفع ملف الأول.'};
 var key=FADE83[preset]?preset:'soft';
 var srcBlob=voiceBlob,srcName=voiceName;
 var buf=await decodeVoice73();
 if(!buf||voiceBlob!==srcBlob)return {ok:false,msg:'تعذر قراءة التعليق — الأصلي زي ما هو.'};
 if(buf.duration<0.5)return {ok:false,msg:'التعليق أقصر من نص ثانية — ما اتطبّقش تلاشي.'};
 var sr=buf.sampleRate,ch=buf.numberOfChannels;
 var mono=new Float32Array(buf.length);
 for(var c=0;c<ch;c++){var d=buf.getChannelData(c);
  for(var i=0;i<mono.length;i++)mono[i]+=d[i]/ch}
 var data=fadeProcess83(mono,sr,key);
 if(voiceBlob!==srcBlob)return {ok:false,msg:'التعليق اتغيّر أثناء التلاشي — ما لمسناش الجديد.'};
 var enc=await encodeMono77(data,sr);
 if(voiceBlob!==srcBlob)return {ok:false,msg:'التعليق اتغيّر أثناء التلاشي — ما لمسناش الجديد.'};
 var nm=(srcName||'تعليقي').replace(/\s*\(تلاشي (?:ناعم|سينمائي|خروج بس)\)$/,'')+' (تلاشي '+FADE83[key].label+')';
 var dur=await setVoice(enc.blob,nm);
 if(dur==null)return {ok:false,msg:'تعذر اعتماد صوت التلاشي — تعليقك الأصلي لسه موجود.'};
 fadeUndo83={blob:srcBlob,name:srcName,newBlob:enc.blob};
 fadePaint83();
 var msg='اتطبّق تلاشي '+FADE83[key].label+' 🌅 بداية ونهاية ناعمة والمدة زي ما هي — و«رجّع قبل التلاشي» يرجّع الأصلي.';
 voiceOut(msg);
 return {ok:true,preset:key,codec:enc.codec,msg:msg}})()}
function fadeUndoDo83(){return (async function(){
 if(!fadeUndo83||voiceBlob!==fadeUndo83.newBlob)
  return {ok:false,msg:'مفيش تلاشي يتراجع عنه — التراجع شغال بعد التلاشي مباشرة بس.'};
 var u=fadeUndo83;fadeUndo83=null;
 var dur=await setVoice(u.blob,u.name);
 fadePaint83();
 if(dur==null)return {ok:false,msg:'تعذر استرجاع صوتك قبل التلاشي.'};
 var msg='رجع صوتك قبل التلاشي ↩️ ('+voiceDur.toFixed(1)+' ثانية).';
 voiceOut(msg);return {ok:true,dur:+voiceDur.toFixed(2),msg:msg}})()}
(function wireFade83(){var b=$('mgVoiceFadeApply83'),u=$('mgVoiceFadeUndo83');
 if(b)b.onclick=function(){var s=$('mgVoiceFade83');
  voiceOut('بنلطّف بداية ونهاية صوتك…');
  fadeVoice83(s?s.value:'soft').then(function(r){voiceOut(r.msg)})
   .catch(function(){voiceOut('تعذر تطبيق التلاشي في المتصفح ده — الأصلي زي ما هو.')})};
 if(u)u.onclick=function(){fadeUndoDo83().then(function(r){voiceOut(r.msg)})
  .catch(function(){voiceOut('تعذر التراجع عن التلاشي.')})};
 fadePaint83()})();

/* ===== جولة 84: تقصير الوقفات الطويلة داخل التعليق =====
   سكوت ثانيتين بين جملتين بيطوّل الفيديو ويملّ المشاهد،
   وقصّ البداية/النهاية (77) ما بيوصلهوش. كشف صمت بإطارات
   10ms وعتبة نسبية لذروة الكلام، والوقفة الداخلية الأطول
   من الحد تُقصّ من وسطها ويتبقى منها حدّ طبيعي، والكلام
   نفسه لا يُلمس. تراجع مستوى واحد. */
var PAUSE84={
 natural:{label:'طبيعي',maxPause:0.9,keep:0.45},
 tight:{label:'مشدود',maxPause:0.55,keep:0.3},
 snappy:{label:'سريع',maxPause:0.35,keep:0.18}};
var pauseUndo84=null;
function pausePaint84(){var b=$('mgVoicePauseUndo84');if(b)
 b.disabled=!(pauseUndo84&&voiceBlob===pauseUndo84.newBlob)}
function pauseProcess84(mono,sr,preset){
 var cfg=PAUSE84[preset]||PAUSE84.natural,N=mono.length;
 var frame=Math.max(1,Math.round(sr*0.01)),nf=Math.ceil(N/frame);
 var rms=new Float32Array(nf),peak=0;
 for(var f=0;f<nf;f++){var s=0,c=0;
  for(var i=f*frame;i<Math.min(N,(f+1)*frame);i++){s+=mono[i]*mono[i];c++}
  rms[f]=Math.sqrt(s/Math.max(1,c));if(rms[f]>peak)peak=rms[f]}
 var thr=Math.max(0.006,peak*0.12);
 var cuts=[],f2=0;
 while(f2<nf){
  if(rms[f2]>=thr){f2++;continue}
  var a=f2;while(f2<nf&&rms[f2]<thr)f2++;
  var b=f2; /* silent frames [a,b) */
  var dur=(b-a)*frame/sr;
  /* internal pauses only: lead/tail silence is trim77's job */
  if(a>0&&b<nf&&dur>cfg.maxPause){
   var keepF=Math.round(cfg.keep*sr/frame);
   var cutF=(b-a)-keepF;
   var fromF=a+Math.floor(keepF/2);
   cuts.push({from:fromF*frame,to:(fromF+cutF)*frame})}}
 if(!cuts.length)return {data:mono,cuts:0,saved:0};
 var removed=0;cuts.forEach(function(c){removed+=c.to-c.from});
 var out=new Float32Array(N-removed),pos=0,prev=0;
 cuts.forEach(function(c){
  out.set(mono.subarray(prev,c.from),pos);pos+=c.from-prev;prev=c.to});
 out.set(mono.subarray(prev,N),pos);
 /* 5ms smoothing at each join so kept silence never clicks */
 var fade=Math.min(Math.round(sr*0.005),64),acc=0;
 cuts.forEach(function(c){acc+=c.from-(cuts[cuts.indexOf(c)-1]?cuts[cuts.indexOf(c)-1].to:0);
  for(var k=0;k<fade;k++){
   if(acc-fade+k>=0)out[acc-fade+k]*=(fade-k)/fade;
   if(acc+k<out.length)out[acc+k]*=k/fade}});
 return {data:out,cuts:cuts.length,saved:removed/sr}}
function pauseVoice84(preset){return (async function(){
 if(rec75.phase==='recording'||voicePending74)
  return {ok:false,msg:'استنى لما التسجيل/التجهيز يخلص الأول، وبعدين قصّر الوقفات.'};
 if(!voiceBlob)return {ok:false,msg:'مفيش تعليق صوتي لسه — سجّل أو ارفع ملف الأول.'};
 var key=PAUSE84[preset]?preset:'natural';
 var srcBlob=voiceBlob,srcName=voiceName;
 var buf=await decodeVoice73();
 if(!buf||voiceBlob!==srcBlob)return {ok:false,msg:'تعذر قراءة التعليق — الأصلي زي ما هو.'};
 if(buf.duration<1)return {ok:false,msg:'التعليق أقصر من ثانية — مفيش وقفات تتقصّر.'};
 var sr=buf.sampleRate,ch=buf.numberOfChannels;
 var mono=new Float32Array(buf.length);
 for(var c=0;c<ch;c++){var d=buf.getChannelData(c);
  for(var i=0;i<mono.length;i++)mono[i]+=d[i]/ch}
 var res=pauseProcess84(mono,sr,key);
 if(!res.cuts)return {ok:false,msg:'مفيش وقفات طويلة في تعليقك أصلًا 👌 إيقاعه مظبوط على وضع «'+PAUSE84[key].label+'».'};
 if(voiceBlob!==srcBlob)return {ok:false,msg:'التعليق اتغيّر أثناء التقصير — ما لمسناش الجديد.'};
 var enc=await encodeMono77(res.data,sr);
 if(voiceBlob!==srcBlob)return {ok:false,msg:'التعليق اتغيّر أثناء التقصير — ما لمسناش الجديد.'};
 var nm=(srcName||'تعليقي').replace(/\s*\(وقفات أقصر\)$/,'')+' (وقفات أقصر)';
 var dur=await setVoice(enc.blob,nm);
 if(dur==null)return {ok:false,msg:'تعذر اعتماد الصوت بعد تقصير الوقفات — تعليقك الأصلي لسه موجود.'};
 pauseUndo84={blob:srcBlob,name:srcName,newBlob:enc.blob};
 pausePaint84();
 var msg='قصّرنا '+res.cuts+' وقفة طويلة ⏩ وفّرنا '+res.saved.toFixed(1)+' ثانية (من '+buf.duration.toFixed(1)+' لـ '+voiceDur.toFixed(1)+') — لو مزامنة المشاهد مربوطة بصوتك راجعها، و«رجّع قبل التقصير» يرجّع الأصلي.';
 voiceOut(msg);
 return {ok:true,preset:key,cuts:res.cuts,saved:+res.saved.toFixed(2),
  before:+buf.duration.toFixed(2),after:+voiceDur.toFixed(2),
  codec:enc.codec,msg:msg}})()}
function pauseUndoDo84(){return (async function(){
 if(!pauseUndo84||voiceBlob!==pauseUndo84.newBlob)
  return {ok:false,msg:'مفيش تقصير وقفات يتراجع عنه — التراجع شغال بعد التقصير مباشرة بس.'};
 var u=pauseUndo84;pauseUndo84=null;
 var dur=await setVoice(u.blob,u.name);
 pausePaint84();
 if(dur==null)return {ok:false,msg:'تعذر استرجاع صوتك قبل تقصير الوقفات.'};
 var msg='رجع صوتك قبل تقصير الوقفات ↩️ ('+voiceDur.toFixed(1)+' ثانية).';
 voiceOut(msg);return {ok:true,dur:+voiceDur.toFixed(2),msg:msg}})()}
(function wirePause84(){var b=$('mgVoicePauseApply84'),u=$('mgVoicePauseUndo84');
 if(b)b.onclick=function(){var s=$('mgVoicePause84');
  voiceOut('بندوّر على الوقفات الطويلة في صوتك…');
  pauseVoice84(s?s.value:'natural').then(function(r){voiceOut(r.msg)})
   .catch(function(){voiceOut('تعذر تقصير الوقفات في المتصفح ده — الأصلي زي ما هو.')})};
 if(u)u.onclick=function(){pauseUndoDo84().then(function(r){voiceOut(r.msg)})
  .catch(function(){voiceOut('تعذر التراجع عن تقصير الوقفات.')})};
 pausePaint84()})();

function speakScenes(scenes){
 try{speechSynthesis.cancel()}catch(e){return}
 var acc=0;
 scenes.forEach(function(sc){
  var at=acc*1000;acc+=sc.dur;
  setTimeout(function(){if(!vPlaying)return;
   try{var u=new SpeechSynthesisUtterance(sc.textEff||sc.text);u.lang='ar-EG';u.rate=Math.max(.7,Math.min(1.25,((sc.textEff||sc.text).split(/\s+/).length/2.4)/sc.dur));
    var vs=speechSynthesis.getVoices().filter(function(v){return /^ar/.test(v.lang)});
    if(vs.length)u.voice=vs[0];
    speechSynthesis.speak(u)}catch(e){}
  },at);
 });
}
/* جولة 48: جودة تصدير الفيديو العمودي قابلة للاختيار ومحفوظة —
   سريع 540×960 بحجم صغير لرفع سريع، قياسي 720×1280 (الافتراضي كما
   قبل)، عالٍ 1080×1920. معدل البتات يتناسب مع الجودة، وقيمة غير
   معروفة ترجع للقياسي فلا ينكسر تصدير قديم. */
var EXPORT_Q48=[
 {id:'fast',w:540,h:960,bps:2500000,label:'⚡ سريع 540×960 — حجم صغير'},
 {id:'std',w:720,h:1280,bps:6000000,label:'📱 قياسي 720×1280'},
 {id:'high',w:1080,h:1920,bps:12000000,label:'🎬 عالٍ 1080×1920'}];
function sanitizeExportQ48(v){return EXPORT_Q48.some(function(q){return q.id===v})?v:'std'}
var vertExportQ='std';
try{vertExportQ=sanitizeExportQ48(localStorage.getItem('animstudio_vert_export_q_v1'))}catch(e){}
function exportSize48(){return EXPORT_Q48.filter(function(q){return q.id===vertExportQ})[0]||EXPORT_Q48[1]}
function setExportQ48(id){vertExportQ=sanitizeExportQ48(id);
 try{localStorage.setItem('animstudio_vert_export_q_v1',vertExportQ)}catch(e){}
 var sel=$('mgExportQ');if(sel&&sel.value!==vertExportQ)sel.value=vertExportQ;
 var q=exportSize48();
 return{id:q.id,w:q.w,h:q.h,bps:q.bps}}
var lastVertExport=null;

function playVoiceInto(ctx,dest){
 if(!voiceBlob)return;
 var t0=ctx.currentTime;
 function start73(buf,mode){
  var src=ctx.createBufferSource();src.buffer=buf;
  var g=ctx.createGain();g.gain.value=1;src.connect(g);g.connect(dest);
  if(dest!==ctx.destination)g.connect(ctx.destination);
  var at=mode==='sync'?t0+.05:ctx.currentTime+.05;
  src.start(at);
  lastVoiceStart73={mode:mode,offsetMs:Math.round((at-t0)*1000)}}
 if(voiceBuf73&&voiceBufBlob73===voiceBlob){start73(voiceBuf73,'sync');return}
 decodeVoice73().then(function(buf){if(buf)start73(buf,'async')}).catch(function(){});
}
/* جولة 33: بطاقة اختيار الفرع أثناء المعاينة — توقف الساعة والصوت
   حتى يختار المشاهد، والاختيار يُحفظ فيُستخدم في التصدير. */
var choiceOverlay=null,choicePickCount=0;
function showChoice(sc,onPick){
 if(!choiceOverlay){choiceOverlay=el('div');choiceOverlay.id='mgChoiceOverlay';
  choiceOverlay.setAttribute('role','dialog');
  choiceOverlay.setAttribute('aria-label','اختيار فرع القصة');
  choiceOverlay.style.cssText='position:fixed;inset:0;z-index:600;display:none;align-items:center;justify-content:center;background:rgba(6,2,20,.78);padding:18px';
  var card=el('div');card.style.cssText='background:#1d0f3d;border:2px solid #db2777;border-radius:20px;padding:20px;max-width:480px;width:100%;text-align:center;box-shadow:0 18px 60px rgba(0,0,0,.6)';
  var q=el('h3',null,'');q.id='mgChoiceQ';q.style.cssText='margin:0 0 14px;font-size:21px;color:#fff';
  card.appendChild(q);
  ['a','b'].forEach(function(k){var b=el('button','mergeBtn2','');b.id='mgChoiceBtn_'+k;
   b.style.cssText='display:block;width:100%;min-height:56px;margin:8px 0;font-size:17px;font-weight:900';
   b.onclick=function(){choiceOverlay.style.display='none';onPick(k)};
   card.appendChild(b)});
  choiceOverlay.appendChild(card);document.body.appendChild(choiceOverlay)}
 document.getElementById('mgChoiceQ').textContent='🔀 '+sc.choice.q;
 document.getElementById('mgChoiceBtn_a').textContent=sc.choice.a;
 document.getElementById('mgChoiceBtn_b').textContent=sc.choice.b;
 choiceOverlay.style.display='flex';
 var first=document.getElementById('mgChoiceBtn_a');if(first)first.focus()}
/* جولة 49: تقدم % وإيقاف للمعاينة/التصدير العمودي — قبلها كان
   المستخدم محبوسًا طول المدة بلا مؤشر ولا إلغاء، والأزرار حية
   أثناء التشغيل. الإيقاف يلغي بلا تنزيل ويحرر الواجهة فورًا. */
var vertRun49={active:false,exporting:false,pct:0,cancelled:false,stop:null};
function progressPct49(t,total){if(!(total>0))return 0;var p=Math.round(t/total*100);return p<0?0:p>100?100:p}
function vertUi49(running){
 ['mgVertPlay','mgVertNarrate','mgVertExport'].forEach(function(id){var b=$(id);if(b)b.disabled=!!running});
 var st=$('mgVertStop');if(st)st.classList.toggle('hidden',!running)}
function stopVert49(){if(vertRun49.active&&vertRun49.stop)vertRun49.stop();return vertRun49.cancelled}
var vertPreparing73=false;
/* جولة 74: سياق صوت واحد دائم يُستأنف قبل بدء الساعة والمسجل —
   كان سياقًا جديدًا كل تشغيلة بلا resume، فبعد بوابة فك التعليق
   (غير متزامنة) تنتهي إيماءة المستخدم ويبدأ السياق معلّقًا:
   الفيديو يمشي والتصدير صامت. دلوقتي ننتظر الاستئناف أولًا،
   وأي لمسة حقيقية على الشاشة تفتحه/تستأنفه (pointerdown) فلا
   يبدأ معلّقًا أصلًا، وحالة الصوت تُسجل في بيانات التصدير. لو ما
   استأنفش (إيماءة منتهية) نوقف برسالة «دوس تاني» بدل تصدير صامت. */
var vertActx74=null,lastAudioState74='none';
function vertAudio74(){
 if(!vertActx74||vertActx74.state==='closed'){
  var AC=window.AudioContext||window.webkitAudioContext;vertActx74=new AC()}
 if(vertActx74.state==='suspended')vertActx74.resume().catch(function(){});
 lastAudioState74=vertActx74.state;return vertActx74}
try{document.addEventListener('pointerdown',function(){
 try{vertAudio74()}catch(e){}},{passive:true})}catch(e){}
function runVert(exporting,narrate,audioWaited74){
 if(vPlaying||vertPreparing73)return;
 if(rec75.phase==='recording'||rec75.phase==='opening'||rec75.phase==='stopping'){
  voiceOut('🎙️ أنت لسه بتسجل تعليقك — وقّف التسجيل الأول عشان صوتك يدخل المعاينة والتصدير، وبعدين شغّل.');return}
 if(voicePending74||(voiceBlob&&!(voiceBuf73&&voiceBufBlob73===voiceBlob))){
  vertPreparing73=true;vertUi49(true);
  $('mgVertOut').textContent='🎙️ بيجهّز تعليقك الصوتي عشان يبدأ مع الشفاه بالضبط…';
  Promise.resolve(voicePending74).catch(function(){return null})
   .then(function(){return decodeVoice73().catch(function(){return null})})
   .then(function(){
    vertPreparing73=false;vertUi49(false);runVert(exporting,narrate)});
  return}
 var actxGate74=null;
 try{actxGate74=vertAudio74()}catch(e){}
 if(actxGate74&&actxGate74.state!=='running'&&!audioWaited74){
  vertPreparing73=true;vertUi49(true);
  $('mgVertOut').textContent='🔊 بيجهّز الصوت عشان يبدأ مع الفيديو بالضبط…';
  Promise.race([actxGate74.resume().catch(function(){}),
    new Promise(function(r){setTimeout(r,2000)})]).then(function(){
   vertPreparing73=false;vertUi49(false);
   if(actxGate74.state==='running'){runVert(exporting,narrate,true);return}
   $('mgVertOut').textContent='🔇 الصوت ما بدأش لسه — دوس '+(exporting?'«تصدير»':'«تشغيل»')+' تاني عشان يبدأ مع الفيديو، وما صدّرناش فيديو صامت.'});
  return}
 var scenes=vertScenes(),total=scenes.reduce(function(a,x){return a+x.dur},0);
 var cv=$('mgVert'),c=cv.getContext('2d'),out=$('mgVertOut');
 var rec=null,chunks=[],actx=null,musicSched=null;
 /* التصدير من لوحة خارجية بجودة مختارة (جولة 48)، والمعاينة مرآة لها */
 var expQ=exportSize48();
 var ecv=exporting?document.createElement('canvas'):cv;
 if(exporting){ecv.width=expQ.w;ecv.height=expQ.h}
 var ec=ecv.getContext('2d');
 if(exporting){
  if(!ecv.captureStream||!window.MediaRecorder){out.textContent='تصدير الفيديو غير مدعوم في هذا المتصفح؛ جرّب كروم حديث.';return}
  var mime=['video/mp4','video/webm;codecs=vp9','video/webm'].filter(function(m){try{return MediaRecorder.isTypeSupported(m)}catch(e){return false}})[0];
  drawVert(ec,ecv.width,ecv.height,scenes,0.01);
  var stream=ecv.captureStream(30);
  try{actx=vertAudio74();
   var dest=actx.createMediaStreamDestination();musicSched=playStoryMusic(actx,dest,scenes,voiceBlob?'env91':1,0);playSfx(actx,dest,scenes);
   if(voiceBlob)playVoiceInto(actx,dest);
   dest.stream.getAudioTracks().forEach(function(tr){stream.addTrack(tr)});}catch(e){}
  rec=new MediaRecorder(stream,mime?{mimeType:mime,videoBitsPerSecond:expQ.bps,audioBitsPerSecond:192000}:undefined);
  rec.ondataavailable=function(e){if(e.data.size)chunks.push(e.data)};
  rec.onstop=function(){vertUi49(false);
   if(vertRun49.cancelled){chunks=[];out.textContent='⏹️ اتلغى التصدير — ما نزلش أي ملف. عدّل أو صدّر تاني وقت ما تحب.';return}
   var ext=(rec.mimeType||'').indexOf('mp4')>=0?'mp4':'webm';
   var blob=new Blob(chunks,{type:rec.mimeType});
   lastVertExport={size:blob.size,type:rec.mimeType,width:expQ.w,height:expQ.h,quality:expQ.id,bitrate:expQ.bps,audioBitrate:192000,voiceStart:lastVoiceStart73,audioState:lastAudioState74,seconds:total,scenes:scenes.length,voice:!!voiceBlob,voiceSeconds:voiceDur,lipSync:!!(voiceBlob&&voiceEnv),hero:vertHero,viseme:voiceSpec?'audio-spectral':'caption-text',heroAlive:!reduceMotion,heroBlink:!reduceMotion,heroGaze:!reduceMotion,heroSmile:!reduceMotion,heroSquash:!reduceMotion,heroContactShadow:true,heroDust:!reduceMotion,heroLean:!reduceMotion,heroFollowThrough:!reduceMotion,heroSecondary:!reduceMotion,heroEmotion:!reduceMotion,heroGesture:!reduceMotion,heroArm:!reduceMotion,heroSleeve:!reduceMotion,heroArmHide:!reduceMotion,heroPoseAnchors:true,music:{style:vertMusic.style,vol:vertMusic.vol,beatSync:vertBeatSync,bpm:beatAt(0).bpm},caption:{style:vertCaption.style,size:vertCaption.size,pos:vertCaption.pos,karaoke:vertCaption.karaoke},director:scenes.map(function(x){return{bg:x.bg,cam:x.cam,trans:x.trans,pose:x.pose,hero:x.hero||'auto',dur:x.dur,choice:x.choiceOn?{q:x.choice.q,pick:x.choice.pick,alt2:!!x.choice.alt2,alt3:!!x.choice.alt3,altBg:x.choice.altBg||'',altHero:x.choice.altHero||'',alt2Bg:x.choice.alt2Bg||'',alt2Hero:x.choice.alt2Hero||'',alt3Bg:x.choice.alt3Bg||'',alt3Hero:x.choice.alt3Hero||'',altCam:x.choice.altCam||'',altTrans:x.choice.altTrans||'',altPose:x.choice.altPose||'',alt2Cam:x.choice.alt2Cam||'',alt2Trans:x.choice.alt2Trans||'',alt2Pose:x.choice.alt2Pose||'',alt3Cam:x.choice.alt3Cam||'',alt3Trans:x.choice.alt3Trans||'',alt3Pose:x.choice.alt3Pose||'',altDur:x.choice.altDur||0,altMusic:x.choice.altMusic||'',alt2Dur:x.choice.alt2Dur||0,alt2Music:x.choice.alt2Music||'',alt3Dur:x.choice.alt3Dur||0,alt3Music:x.choice.alt3Music||'',altCap:x.choice.altCap||'',alt2Cap:x.choice.alt2Cap||'',alt3Cap:x.choice.alt3Cap||'',altGesture:x.choice.altGesture||'',alt2Gesture:x.choice.alt2Gesture||'',alt3Gesture:x.choice.alt3Gesture||''}:null,branchAlt:!!x.branchAlt,branchDepth:x.branchDepth||0,bgEff:x.bg||'',heroEff:x.hero||'auto',camEff:x.cam||'auto',transEff:x.trans||'fade',poseEff:x.pose||'auto',gesture:x.gesture||'auto',gestureEff:x.gesture||'auto',durEff:x.dur,musicEff:x.musicEff||'',textEff:x.textEff||x.text,capEff:x.capEff||x.textEff||x.text,cap:x.cap||''}})};
   dl(blob,'vertical-story-9x16.'+ext);
   out.textContent='اتصدّر فيديو عمودي 9:16 بجودة '+expQ.w+'×'+expQ.h+' ('+total.toFixed(1)+' ثانية، '+scenes.length+' مشهد'+(voiceBlob?'، بتعليقك الصوتي مدمجًا وفم البطل متزامن معه':'، بموسيقى وكابشن — سجّل تعليقًا لو عايز صوتك فيه')+') بصيغة '+ext.toUpperCase()+' ونزّل جاهزًا للنشر.';
   toast2('اتصدّر الفيديو العمودي 📱')};
  rec.start(1000);
 }else{
  try{actx=vertAudio74();musicSched=playStoryMusic(actx,actx.destination,scenes,voiceBlob?'env91':1,0);playSfx(actx,actx.destination,scenes);
   if(voiceBlob)playVoiceInto(actx,actx.destination)}catch(e){}
  if(narrate&&!voiceBlob){ttsTalking=true;speakScenes(scenes)}
 }
 vPlaying=true;var start=performance.now();
 var askedChoice={},pausedAt=0,lastPct49=-1;
 vertRun49={active:true,exporting:!!exporting,pct:0,cancelled:false,stop:null};
 vertUi49(true);
 vertRun49.stop=function(){if(!vertRun49.active)return;vertRun49.cancelled=true;vertRun49.active=false;
  vPlaying=false;ttsTalking=false;try{speechSynthesis.cancel()}catch(e){}
  if(musicSched&&musicSched.nodes)musicSched.nodes.forEach(function(nd){try{nd.o.stop()}catch(e){}});
  if(rec&&rec.state!=='inactive'){try{rec.stop()}catch(e){vertUi49(false)}}
  else{vertUi49(false);out.textContent='⏹️ اتوقفت المعاينة العمودية. شغّلها أو صدّرها وقت ما تحب.'}
  /* r74: السياق يفضل مفتوحًا مستأنفًا للتشغيلة الجاية */};
 out.textContent=(exporting?'بيصدّر':'بيشغّل')+' قصة عمودية: '+scenes.length+' مشهد، '+total.toFixed(1)+' ثانية…';
 (function tick(now){if(vertRun49.cancelled)return;var t=(now-start)/1000;
  var pct49=progressPct49(t,total);
  if(pct49!==lastPct49&&t<total){lastPct49=pct49;vertRun49.pct=pct49;
   out.textContent=(exporting?'📤 بيصدّر':'▶️ بيشغّل')+' قصة عمودية… '+pct49+'٪ ('+Math.min(t,total).toFixed(1)+' من '+total.toFixed(1)+' ثانية) — دوس ⏹️ إيقاف للإلغاء.'}
  if(!exporting&&!narrate&&t<total){
   var accC=0,due=-1;
   for(var ci=0;ci<scenes.length-1;ci++){accC+=scenes[ci].dur;
    if(scenes[ci].choiceOn&&!askedChoice[ci]&&t>=accC){due=ci;break}}
   if(due>=0&&!$('mergeRoot').classList.contains('open'))askedChoice[due]=true;
   else if(due>=0){askedChoice[due]=true;pausedAt=now;
    var dueScene=scenes[due];
    if(actx&&actx.suspend)actx.suspend().catch(function(){});
    out.textContent='🔀 اختر عشان القصة تكمل…';
    showChoice(dueScene,function(pick){
     choicePickCount++;
     var cur=sanitizeDir(dirStore[dirKey(dueScene)])||{};
     if(cur.choice){cur.choice.pick=pick;dirStore[dirKey(dueScene)]=sanitizeDir(cur);
      saveDirector()}
     applyDirector(scenes);renderDirector();
     total=scenes.reduce(function(a,x){return a+x.dur},0);
     /* جولة 38: المدة/الموسيقى البديلة تغيّران ما بعد الاختيار —
        أوقف النغمات المستقبلية وأعد جدولة الباقي من لحظة الاختيار */
     if(actx&&musicSched){var elapsed=(pausedAt-start)/1000;
      musicSched.nodes.forEach(function(nd){if(nd.at>elapsed){try{nd.o.stop()}catch(e){}}});
      musicSched=playStoryMusic(actx,actx.destination,scenes,voiceBlob?'env91':1,elapsed)}
     start+=performance.now()-pausedAt;
     if(actx&&actx.resume)actx.resume().catch(function(){});
     out.textContent='اخترت «'+(pick==='b'?dueScene.choice.b:dueScene.choice.a)+'» — القصة مكملة ✅';
     requestAnimationFrame(tick)});
    return}}
  if(t>=total){drawVert(ec,ecv.width,ecv.height,scenes,total-.01);
   if(exporting)c.drawImage(ecv,0,0,cv.width,cv.height);
   vPlaying=false;ttsTalking=false;try{speechSynthesis.cancel()}catch(e){}
   vertRun49.active=false;vertRun49.pct=100;
   if(rec&&rec.state!=='inactive'){setTimeout(function(){rec.stop()},250);
    setTimeout(function(){vertUi49(false)},4000)}
   else{vertUi49(false);out.textContent='خلصت المعاينة العمودية ✅ صدّرها فيديو أو عدّل السكربت.'}
   /* r74: السياق يفضل مفتوحًا مستأنفًا للتشغيلة الجاية */
   return}
  drawVert(ec,ecv.width,ecv.height,scenes,t);
  if(exporting)c.drawImage(ecv,0,0,cv.width,cv.height);
  requestAnimationFrame(tick)})(start);
}
$('mgVertPlay').onclick=function(){runVert(false)};
$('mgVertNarrate').onclick=function(){if(voiceBlob){runVert(false)}else{voiceOut('معاينة بتعليق منطوق من الجهاز… لو عايز صوتك داخل الفيديو المصدَّر سجّله أو ارفعه الأول.');runVert(false,true)}};
$('mgVertExport').onclick=function(){runVert(true)};
(function(){var st=$('mgVertStop');if(st)st.onclick=function(){stopVert49()}})();
(function(){var sel=$('mgExportQ');if(!sel)return;
 sel.innerHTML='';EXPORT_Q48.forEach(function(q){var o=el('option',null,q.label);o.value=q.id;sel.appendChild(o)});
 sel.value=vertExportQ;
 sel.onchange=function(){var q=setExportQ48(sel.value);
  $('mgVertOut').textContent='جودة التصدير: '+q.w+'×'+q.h+' — اتحفظت، وهتُستخدم في التصدير الجاي.'}})();
/* ===== جولة 53: مكتبة قصص عمودية محفوظة بالاسم =====
   قبلها كان للاستوديو قصة عمودية واحدة حية: السكربت محفوظ تلقائيًا
   وإعدادات المخرج مربوطة بنص المشاهد، فبدء قصة ثانية يضيّع الأولى
   كحزمة كاملة (سكربت + مخرج + بطل + موسيقى + كابشن + جودة تصدير).
   الآن مكتبة حتى 12 قصة بالاسم: حفظ/تحميل/حذف، نفس الاسم يحدّث
   قصته بدل تكرارها، والبيانات التالفة تُطهَّر عند القراءة بنفس
   معقّمات المخرج/الموسيقى/الكابشن، والمكتبة تدخل النسخة الاحتياطية
   تلقائيًا لأن مفتاحها يبدأ بـ animstudio. حفظ حرّك لا يُمس. */
var PROJECTS_KEY53='animstudio_vert_projects_v1',PROJECTS_MAX53=12;
/* جولة 60: الصوت صار لكل قصة لا عامًا واحدًا يتلخبط بين القصص:
   حفظ القصة يلتقط لقطة من التعليق الحالي داخلها (بسقف ~450KB
   صوتًا حتى لا تنفجر حصة localStorage مع 12 قصة)، وفتحها يعيد
   صوتها هي، وملف القصة الواحدة يحمله معها. قصة قديمة بلا علامة
   voiceKnown60 لا تمس الصوت الحالي عند فتحها. صوت أكبر من السقف
   يُحفظ بدونه مع تحذير صريح، وامتلاء التخزين يعيد الحفظ بلا صوت
   بدل ضياع القصة كلها. */
var STORY_VOICE_MAX60=450000;
function sanitizeVoice60(v){
 if(!v||typeof v!=='object'||Array.isArray(v))return null;
 if(typeof v.type!=='string'||!/^audio\//.test(v.type))return null;
 if(typeof v.data!=='string'||!v.data||v.data.length>650000)return null;
 if(!/^[A-Za-z0-9+/=\s]+$/.test(v.data))return null;
 return {name:cleanChoiceText(typeof v.name==='string'?v.name:'',60)||'تعليق صوتي',
  type:v.type.slice(0,60),dur:isFinite(+v.dur)?Math.max(0,Math.min(3600,+v.dur)):0,
  data:v.data.replace(/\s/g,'')}}
function storyVoice60(){
 if(!voiceBlob||!voiceData59||voiceBlob.size>STORY_VOICE_MAX60)return null;
 return sanitizeVoice60(voiceBackup59())}
function sanitizeProject53(p){
 if(!p||typeof p!=='object'||Array.isArray(p))return null;
 var script=sanitizeScript50(p.script);
 if(!script.trim())return null;
 var dir={},src=(p.dir&&typeof p.dir==='object'&&!Array.isArray(p.dir))?p.dir:{};
 Object.keys(src).slice(0,200).forEach(function(k){
  if(typeof k!=='string'||k.length>80)return;
  var d=sanitizeDir(src[k]);if(d)dir[k]=d});
 var name=cleanChoiceText(typeof p.name==='string'?p.name:'',60)||'قصة بلا اسم';
 return {id:typeof p.id==='string'&&p.id?p.id.slice(0,40):('p'+Math.random().toString(36).slice(2,10)),
  name:name,updated:isFinite(+p.updated)?+p.updated:0,script:script,dir:dir,
  hero:HEROES[p.hero]?p.hero:'kid',music:sanitizeMusic(p.music),
  caption:sanitizeCaption(p.caption),beatSync:p.beatSync!==false,
  sfx:p.sfx!==false,exportQ:sanitizeExportQ48(p.exportQ),
  pinned:p.pinned===true,voice:sanitizeVoice60(p.voice),
  voiceKnown60:p.voiceKnown60===true||!!sanitizeVoice60(p.voice),
  scenes:Math.max(0,Math.min(500,parseInt(p.scenes,10)||0))}}
function loadProjects53(){
 try{var raw=JSON.parse(localStorage.getItem(PROJECTS_KEY53)||'[]');
  if(!Array.isArray(raw))return [];
  var seen={},out=[],idFixed56=false;
  raw.forEach(function(p){var s=sanitizeProject53(p);if(!s)return;
   var key=s.name.toLowerCase();if(seen[key])return;seen[key]=1;out.push(s);
   /* جولة 56: قصة بلا id محفوظ كانت تأخذ id عشوائيًا كل تحميل
      فتنكسر أزرارها — ثبّت الـid المولّد في التخزين مرة واحدة. */
   if(!p||typeof p.id!=='string'||!p.id)idFixed56=true});
  out=out.slice(0,PROJECTS_MAX53);
  if(idFixed56){try{localStorage.setItem(PROJECTS_KEY53,JSON.stringify(out))}catch(e){}}
  return out}catch(e){return []}}
function storeProjects53(list){
 try{localStorage.setItem(PROJECTS_KEY53,JSON.stringify(list.slice(0,PROJECTS_MAX53)));return true}
 catch(e){return false}}
var projBox53=el('div');projBox53.id='mgVertProjects53';
projBox53.setAttribute('aria-label','مكتبة القصص العمودية المحفوظة بالاسم');
projBox53.appendChild(el('h3',null,'🗂️ مكتبة قصصي العمودية — احفظ كل قصة باسمها وارجع لها'));
var projName53=el('input');projName53.type='text';projName53.id='mgProjectName53';
projName53.maxLength=60;
projName53.placeholder='اسم القصة (مثال: باب الحكايات) — فاضي = اسم من أول مشهد';
projName53.setAttribute('aria-label','اسم القصة العمودية المراد حفظها');
projName53.style.cssText='width:100%;min-height:48px;background:#0b0f24;color:#fff;border:1px solid #333c73;border-radius:12px;padding:10px;font-size:15px;margin:6px 0';
var projSave53=el('button','mergeBtn2','💾 احفظ القصة الحالية في المكتبة');
projSave53.id='mgProjectSave53';
var projOut53=el('div','mergeOut','');projOut53.id='mgProjectOut53';
projOut53.setAttribute('role','status');
var projList53=el('div');projList53.id='mgProjectList53';
projBox53.appendChild(projName53);projBox53.appendChild(projSave53);
/* جولة 54: استيراد قصة من ملف — المكتبة محلية، فالملف هو النسخة
   الاحتياطية الحقيقية ضد مسح بيانات المتصفح أو تغيير الجهاز،
   وطريق مشاركة قصة كاملة (سكربت ومخرج وإعدادات) مع غيرك. */
var projImportBtn54=el('button','mergeBtn2','📥 استورد قصة أو مكتبة من ملف (.json)');
projImportBtn54.id='mgProjectImport54';
projImportBtn54.setAttribute('aria-label','استيراد قصة عمودية من ملف جيسون');
var projFile54=el('input');projFile54.type='file';projFile54.id='mgProjectFile54';
projFile54.accept='.json,application/json';projFile54.style.display='none';
projFile54.setAttribute('aria-label','اختيار ملف قصة عمودية للاستيراد');
projBox53.appendChild(projImportBtn54);projBox53.appendChild(projFile54);
/* جولة 55: المكتبة كلها ملف واحد + بحث بالاسم — النسخ الاحتياطي
   قصةً قصة مرهق عند 12 قصة، والبحث يختصر التمرير للوصول لقصة. */
var projExportAll55=el('button','mergeBtn2','📦 نزّل المكتبة كلها ملفًا واحدًا');
projExportAll55.id='mgProjectExportAll55';
projExportAll55.setAttribute('aria-label','تنزيل كل قصص المكتبة العمودية في ملف واحد');
projBox53.appendChild(projExportAll55);
var projSearch55=el('input');projSearch55.type='search';projSearch55.id='mgProjectSearch55';
projSearch55.placeholder='🔎 دوّر في مكتبتك باسم القصة…';
projSearch55.setAttribute('aria-label','البحث في مكتبة القصص العمودية بالاسم');
projSearch55.style.cssText='width:100%;min-height:48px;background:#0b0f24;color:#fff;border:1px solid #333c73;border-radius:12px;padding:10px;font-size:15px;margin:6px 0';
projBox53.appendChild(projSearch55);
/* جولة 56: تثبيت وفرز المكتبة — قصة مهمة تُدفن تحت 11 غيرها،
   فالتثبيت يرفعها دائمًا والفرز (أحدث/أبجدي/أكثر مشاهد) محفوظ. */
var SORT_KEY56='animstudio_vert_sort56';
function loadSort56(){try{var v=localStorage.getItem(SORT_KEY56);
 return (v==='name'||v==='scenes')?v:'recent'}catch(e){return 'recent'}}
var projSort56=el('select');projSort56.id='mgProjectSort56';
projSort56.setAttribute('aria-label','فرز مكتبة القصص العمودية');
projSort56.style.cssText='width:100%;min-height:48px;background:#0b0f24;color:#fff;border:1px solid #333c73;border-radius:12px;padding:10px;font-size:15px;margin:6px 0';
[['recent','↕️ الفرز: الأحدث أولًا (المثبّتة فوق دائمًا)'],
 ['name','🔤 الفرز: أبجدي بالاسم (المثبّتة فوق دائمًا)'],
 ['scenes','🎞️ الفرز: الأكثر مشاهد أولًا (المثبّتة فوق دائمًا)']
].forEach(function(o){var op=el('option',null,o[1]);op.value=o[0];projSort56.appendChild(op)});
projSort56.value=loadSort56();
projSort56.onchange=function(){try{localStorage.setItem(SORT_KEY56,projSort56.value)}catch(e){}
 renderProjects53()};
projBox53.appendChild(projSort56);
function sortProjects56(list){
 var mode=projSort56.value;
 return list.slice().sort(function(a,b){
  if(!!a.pinned!==!!b.pinned)return a.pinned?-1:1;
  if(mode==='name')return normSearch55(a.name).localeCompare(normSearch55(b.name),'ar');
  if(mode==='scenes'&&(b.scenes-a.scenes))return b.scenes-a.scenes;
  return (b.updated||0)-(a.updated||0)})}
function togglePin56(id){
 var list=loadProjects53();
 var p=list.filter(function(x){return x.id===id})[0];
 if(!p){renderProjects53();projOut53.textContent='⚠️ القصة دي مش موجودة في المكتبة — يمكن اتحذفت.';return null}
 p.pinned=!p.pinned;
 if(!storeProjects53(list)){projOut53.textContent='⚠️ التخزين مليان — مقدرتش أحفظ التثبيت.';return null}
 renderProjects53();
 projOut53.textContent=p.pinned
  ?'📌 اتثبّتت «'+p.name+'» فوق المكتبة دائمًا مهما كان الفرز.'
  :'📍 اتفك تثبيت «'+p.name+'» ورجعت لترتيب الفرز العادي.';
 return p}
/* جولة 57: إعادة تسمية قصة المكتبة — الاسم التلقائي من أول مشهد
   كان لا يُصلَح إلا بحفظ نسخة مكررة تضيّع التثبيت والهوية. التسمية
   تحفظ id والتثبيت وترتيب الأحدث، وترفض اسم قصة أخرى صراحةً لأن
   القراءة تُسقط المكرر بالاسم فكان التصادم سيبتلع قصة بصمت. */
var renamingId57=null;
function renameProject57(id,newName){
 var list=loadProjects53();
 var p=list.filter(function(x){return x.id===id})[0];
 if(!p){renamingId57=null;renderProjects53();projOut53.textContent='⚠️ القصة دي مش موجودة في المكتبة — يمكن اتحذفت.';return null}
 var name=cleanChoiceText(typeof newName==='string'?newName:'',60);
 if(!name){projOut53.textContent='⚠️ الاسم فاضي — اكتب اسمًا للقصة أو دوس «إلغاء».';return null}
 if(name.toLowerCase()===p.name.toLowerCase()){
  renamingId57=null;renderProjects53();
  projOut53.textContent='الاسم زي ما هو «'+p.name+'» — مفيش تغيير.';return p}
 var clash=list.filter(function(x){return x.id!==id&&x.name.toLowerCase()===name.toLowerCase()})[0];
 if(clash){projOut53.textContent='⚠️ في قصة تانية اسمها «'+clash.name+'» — اختر اسمًا مختلفًا عشان القصتين ما يندمجوش.';return null}
 var old=p.name;p.name=name;
 if(!storeProjects53(list)){p.name=old;projOut53.textContent='⚠️ التخزين مليان — مقدرتش أحفظ الاسم الجديد.';return null}
 renamingId57=null;
 if(projName53.value.trim().toLowerCase()===old.toLowerCase())projName53.value=name;
 renderProjects53();
 projOut53.textContent='✏️ اتسمّت «'+old+'» بقت «'+name+'» — نفس القصة بتثبيتها ومشاهدها، والحفظ الجاي بنفس الاسم الجديد يحدّثها.';
 return p}
function normSearch55(t){return String(t||'').toLowerCase().replace(/[\u064B-\u0652\u0640]/g,'').replace(/[إأآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').trim()}
projSearch55.oninput=function(){renderProjects53()};
projBox53.appendChild(projOut53);projBox53.appendChild(projList53);
/* جولة 58: مؤشر النسخة الاحتياطية — المكتبة محلية، وزر التنزيل وحده
   لا يقول هل النسخة حديثة. نسجل وقت آخر تنزيل للمكتبة كلها وعددها،
   وننبّه صراحةً إن تغيّرت قصص بعده أو لم تُنزَّل نسخة أصلًا. */
var BACKUP_KEY58='animstudio_vert_backup58';
var projBackup58=el('div','mergeOut','');projBackup58.id='mgProjectBackup58';
projBackup58.setAttribute('role','status');
projBox53.insertBefore(projBackup58,projList53);
function loadBackup58(){try{var v=JSON.parse(localStorage.getItem(BACKUP_KEY58)||'null');
 return (v&&typeof v.at==='number'&&v.at>0)?{at:v.at,count:v.count|0}:null}catch(e){return null}}
function backupStatus58(list){
 list=list||loadProjects53();
 if(!list.length)return {state:'empty',at:0,count:0,changed:0};
 var b=loadBackup58();
 if(!b)return {state:'none',at:0,count:0,changed:list.length};
 var changed=list.filter(function(p){return (p.updated||0)>b.at}).length;
 var voiceChanged59=voiceSavedAt59>b.at;
 if(changed||list.length!==b.count||voiceChanged59)
  return {state:'stale',at:b.at,count:b.count,changed:changed,voiceChanged:voiceChanged59};
 return {state:'fresh',at:b.at,count:b.count,changed:0,voiceChanged:false}}
function renderBackup58(list){
 var st=backupStatus58(list);
 if(st.state==='empty'){projBackup58.textContent='';projBackup58.style.display='none';return st}
 projBackup58.style.display='';projBackup58.innerHTML='';
 var when=st.at?new Date(st.at).toLocaleDateString('ar-EG'):'';
 var msg=st.state==='none'
  ?'⚠️ لسه ما نزّلتش نسخة احتياطية من مكتبتك — القصص على جهازك بس، ومسح بيانات المتصفح يضيّعها.'
  :st.state==='stale'
   ?(st.voiceChanged&&!st.changed
     ?'⚠️ صوتك المسجل اتغيّر بعد آخر نسخة احتياطية ('+when+'، '+st.count+' قصة) — نزّل نسخة جديدة عشان صوتك الجديد يبقى جواها.'
     :'⚠️ مكتبتك اتغيّرت بعد آخر نسخة احتياطية ('+when+'، '+st.count+' قصة) — نزّل نسخة جديدة عشان التعديلات ما تضيعش.')
   :'✅ آخر نسخة احتياطية: '+when+' ('+st.count+' قصة) — والمكتبة زي ما هي من وقتها.';
 projBackup58.appendChild(el('span',null,msg));
 if(st.state!=='fresh'){
  var btn=el('button','mergeBtn2','📦 نزّل نسخة احتياطية دلوقتي');
  btn.id='mgProjectBackupBtn58';btn.style.minHeight='48px';
  btn.setAttribute('aria-label','تنزيل نسخة احتياطية من كل قصص المكتبة الآن');
  btn.onclick=function(){downloadLibrary55()};
  projBackup58.appendChild(btn)}
 return st}

function renderProjects53(){
 var list=loadProjects53();
 projList53.innerHTML='';
 if(!list.length){renderBackup58(list);projOut53.textContent='المكتبة فاضية — جهّز قصة عمودية ودوس «احفظ القصة الحالية» وهتفضل محفوظة باسمها حتى لو بدأت قصة تانية.';return list}
 renderBackup58(list);projOut53.textContent='في المكتبة '+list.length+' من '+PROJECTS_MAX53+' قصة محفوظة على جهازك (سكربت ومخرج وبطل وموسيقى وكابشن).';
 var q55=normSearch55(projSearch55.value);
 var shown55=sortProjects56(q55?list.filter(function(p){return normSearch55(p.name).indexOf(q55)>=0}):list);
 if(q55)projOut53.textContent+=' البحث «'+projSearch55.value.trim()+'» لقّى '+shown55.length+' قصة.';
 if(q55&&!shown55.length)projList53.appendChild(el('div','mergeOut','لا قصة بالاسم ده في مكتبتك — جرّب كلمة أقصر أو امسح البحث.'));
 shown55.forEach(function(p){
  var row=el('div','mergeRow');
  var when=p.updated?new Date(p.updated).toLocaleDateString('ar-EG'):'';
  var lbl=el('span',null,(p.pinned?'📌 ':'🎬 ')+p.name+' — '+p.scenes+' مشهد'+(p.voice?' · 🎙️ بصوتها':'')+(when?' · '+when:''));
  lbl.style.cssText='align-self:center;font-weight:800;flex:1;min-width:140px';
  var load=el('button','mergeBtn2','📂 افتح');load.dataset.projLoad53=p.id;
  load.setAttribute('aria-label','فتح القصة المحفوظة: '+p.name);
  load.onclick=function(){loadProject53(p.id)};
  var dup=el('button','mergeBtn2','⧉ انسخ');dup.dataset.projDup54=p.id;
  dup.setAttribute('aria-label','نسخ القصة المحفوظة: '+p.name);
  dup.onclick=function(){duplicateProject54(p.id)};
  var exp=el('button','mergeBtn2','📤 ملف');exp.dataset.projExp54=p.id;
  exp.setAttribute('aria-label','تنزيل القصة المحفوظة ملفًا: '+p.name);
  exp.onclick=function(){downloadProject54(p.id)};
  var pin=el('button','mergeBtn2',p.pinned?'📍 فك التثبيت':'📌 ثبّت');pin.dataset.projPin56=p.id;
  pin.setAttribute('aria-label',(p.pinned?'فك تثبيت القصة المحفوظة: ':'تثبيت القصة المحفوظة فوق المكتبة: ')+p.name);
  pin.setAttribute('aria-pressed',p.pinned?'true':'false');
  pin.onclick=function(){togglePin56(p.id)};
  var ren=el('button','mergeBtn2','✏️ سمّي');ren.dataset.projRen57=p.id;
  ren.setAttribute('aria-label','إعادة تسمية القصة المحفوظة: '+p.name);
  ren.setAttribute('aria-expanded',renamingId57===p.id?'true':'false');
  ren.onclick=function(){renamingId57=(renamingId57===p.id)?null:p.id;renderProjects53();
   var inp=projList53.querySelector('[data-proj-ren-input57="'+p.id+'"]');
   if(inp){inp.focus();inp.select()}};
  var del=el('button','mergeBtn2','🗑️ احذف');del.dataset.projDel53=p.id;
  del.setAttribute('aria-label','حذف القصة المحفوظة: '+p.name);
  del.onclick=function(){deleteProject53(p.id)};
  row.appendChild(lbl);row.appendChild(load);row.appendChild(pin);row.appendChild(ren);row.appendChild(dup);
  row.appendChild(exp);row.appendChild(del);
  projList53.appendChild(row);
  if(renamingId57===p.id){
   var erow=el('div','mergeRow');
   var rin=el('input');rin.type='text';rin.maxLength=60;rin.value=p.name;
   rin.dataset.projRenInput57=p.id;
   rin.setAttribute('aria-label','الاسم الجديد للقصة: '+p.name);
   rin.style.cssText='flex:1;min-width:160px;min-height:48px;background:#0b0f24;color:#fff;border:1px solid #333c73;border-radius:12px;padding:10px;font-size:15px';
   var ok=el('button','mergeBtn2','✅ ثبّت الاسم');ok.dataset.projRenOk57=p.id;
   ok.setAttribute('aria-label','تثبيت الاسم الجديد للقصة: '+p.name);
   ok.onclick=function(){renameProject57(p.id,rin.value)};
   var cancel=el('button','mergeBtn2','↩️ إلغاء');cancel.dataset.projRenCancel57=p.id;
   cancel.setAttribute('aria-label','إلغاء إعادة تسمية القصة: '+p.name);
   cancel.onclick=function(){renamingId57=null;renderProjects53()};
   rin.onkeydown=function(e){if(e.key==='Enter'){e.preventDefault();renameProject57(p.id,rin.value)}
    else if(e.key==='Escape'){renamingId57=null;renderProjects53()}};
   erow.appendChild(rin);erow.appendChild(ok);erow.appendChild(cancel);
   projList53.appendChild(erow)}});
 return list}
function saveProject53(nameArg){
 $('mgScenes').click();
 if(!lastScenes.length){
  projOut53.textContent='⚠️ لا قصة لحفظها — اكتب سكربتًا الأول أو اختر قالبًا عموديًا.';
  return null}
 var name=cleanChoiceText(typeof nameArg==='string'?nameArg:projName53.value,60);
 if(!name)name=cleanChoiceText(stripTags41(lastScenes[0].capEff||lastScenes[0].text),40)||'قصة بلا اسم';
 var list=loadProjects53();
 var idx=-1;
 list.forEach(function(p,i){if(p.name.toLowerCase()===name.toLowerCase())idx=i});
 if(idx<0&&list.length>=PROJECTS_MAX53){
  projOut53.textContent='⚠️ المكتبة مليانة ('+PROJECTS_MAX53+' قصة) — احذف قصة قديمة الأول، أو احفظ بنفس اسم قصة موجودة لتحديثها.';
  return null}
 var dir={};
 lastScenes.forEach(function(sc){var d=sanitizeDir(dirStore[dirKey(sc)]);if(d)dir[dirKey(sc)]=d});
 var snap60=storyVoice60();
 var voiceWarn60=voiceBlob&&!snap60
  ?' ⚠️ بس تعليقك الصوتي أكبر من سقف صوت القصة (~٤٥٠KB) فما دخلش جواها — نزّل نسخة المكتبة الاحتياطية عشان يفضل محفوظًا.':'';
 var proj=sanitizeProject53({pinned:idx>=0?list[idx].pinned===true:false,id:idx>=0?list[idx].id:('p'+Date.now().toString(36)+Math.random().toString(36).slice(2,7)),
  name:name,updated:Date.now(),script:$('mgScript').value,dir:dir,hero:vertHero,
  music:{style:vertMusic.style,vol:vertMusic.vol},
  caption:{style:vertCaption.style,size:vertCaption.size,pos:vertCaption.pos,karaoke:vertCaption.karaoke},
  beatSync:vertBeatSync,sfx:vertSfx,exportQ:vertExportQ,scenes:lastScenes.length,
  voice:snap60,voiceKnown60:true});
 if(idx>=0)list.splice(idx,1);
 list.unshift(proj);
 if(!storeProjects53(list)){
  /* امتلاء الحصة لا يضيّع القصة: أعد الحفظ بلا لقطة الصوت */
  if(proj.voice){proj.voice=null;
   voiceWarn60=' ⚠️ بس التخزين مليان فاتحفظت القصة من غير صوتها — احذف قصة قديمة وجرّب تاني.'}
  if(!storeProjects53(list)){
   projOut53.textContent='⚠️ التخزين مليان — احذف قصة قديمة من المكتبة وجرّب تاني.';
   return null}}
 projName53.value=proj.name;
 renderProjects53();
 projOut53.textContent='✅ اتحفظت «'+proj.name+'» في المكتبة ('+proj.scenes+' مشهد، بطل وموسيقى وكابشن وجودة تصدير'+(proj.voice?' وصوتها جواها 🎙️':'')+') — افتحها أي وقت من هنا حتى بعد ما تبدأ قصة تانية.'+voiceWarn60;
 voiceOut('اتحفظت القصة «'+proj.name+'» في مكتبة قصصك 🗂️');
 return proj}
function loadProject53(id){
 var list=loadProjects53();
 var p=list.filter(function(x){return x.id===id})[0];
 if(!p){renderProjects53();projOut53.textContent='⚠️ القصة دي مش موجودة في المكتبة — يمكن اتحذفت.';return null}
 $('mgScript').value=p.script;saveScript50();
 Object.keys(p.dir).forEach(function(k){dirStore[k]=p.dir[k]});
 saveDirector();
 setVertHero(p.hero);setMusic(p.music);setCaption(p.caption);
 setBeatSync(p.beatSync);setSfx(p.sfx);setExportQ48(p.exportQ);
 lastScenes=applyDirector(scriptScenes(p.script));dirScene=0;renderDirector();
 var total=lastScenes.reduce(function(a,s){return a+s.dur},0);
 $('mgScenesOut').textContent=lastScenes.map(function(s){return 'مشهد '+s.i+' · '+fmtT(s.start)+' · '+s.dur+'ث — '+s.text}).join('\n')+'\nالإجمالي: '+total.toFixed(1)+' ثانية في '+lastScenes.length+' مشهد.';
 drawVert($('mgVert').getContext('2d'),540,960,lastScenes,0.1);
 projName53.value=p.name;
 var voiceNote60='';
 if(p.voiceKnown60){
  if(p.voice&&restoreVoice59(p.voice))voiceNote60=' وصوتها رجع معها 🎙️';
  else if(voiceBlob){voiceSeq74++;voicePending74=null;voiceBlob=null;voiceName='';voiceDur=0;voiceEnv=null;voiceSpec=null;voiceBuf73=null;voiceBufBlob73=null;
   encodeVoice59(null);voiceSavedAt59=Date.now();voiceIdb('del');
   try{renderBackup58()}catch(e){}
   voiceNote60=' — واتشال التعليق الصوتي الحالي لأن القصة دي اتحفظت من غير صوت، سجّل لها صوتها لو حبيت.'}}
 renderProjects53();
 projOut53.textContent='📂 اتفتحت «'+p.name+'» من المكتبة بسكربتها ومخرجها وبطلها وموسيقاها وكابشنها'+voiceNote60+' — عاين وصدّر أو عدّل واحفظ بنفس الاسم للتحديث.';
 voiceOut('اتفتحت القصة «'+p.name+'» من مكتبتك 🗂️');
 return p}
function deleteProject53(id){
 var list=loadProjects53();
 var p=list.filter(function(x){return x.id===id})[0];
 if(!p)return false;
 storeProjects53(list.filter(function(x){return x.id!==id}));
 renderProjects53();
 projOut53.textContent='🗑️ اتحذفت «'+p.name+'» من المكتبة. القصة الحالية على الشاشة ما اتمسحتش.';
 return true}
function uniqueProjectName54(base,list){
 var taken={};list.forEach(function(p){taken[p.name.toLowerCase()]=1});
 if(!taken[base.toLowerCase()])return base;
 for(var i=2;i<100;i++){
  var suf=' ('+i+')';
  var cand=base.slice(0,60-suf.length)+suf;
  if(!taken[cand.toLowerCase()])return cand}
 return base.slice(0,50)+' ('+Date.now().toString(36)+')'}
function duplicateProject54(id){
 var list=loadProjects53();
 var p=list.filter(function(x){return x.id===id})[0];
 if(!p){renderProjects53();projOut53.textContent='⚠️ القصة دي مش موجودة في المكتبة — يمكن اتحذفت.';return null}
 if(list.length>=PROJECTS_MAX53){
  projOut53.textContent='⚠️ المكتبة مليانة ('+PROJECTS_MAX53+' قصة) — احذف قصة قديمة قبل النسخ، أو نزّلها ملفًا الأول.';
  return null}
 var copy=sanitizeProject53(JSON.parse(JSON.stringify(p)));
 copy.id='p'+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
 copy.name=uniqueProjectName54((p.name+' — نسخة').slice(0,60),list);
 copy.updated=Date.now();copy.pinned=false;
 list.unshift(copy);
 if(!storeProjects53(list)){
  projOut53.textContent='⚠️ التخزين مليان — احذف قصة قديمة من المكتبة وجرّب تاني.';return null}
 renderProjects53();
 projOut53.textContent='⧉ اتنسخت «'+p.name+'» باسم «'+copy.name+'» — عدّل النسخة براحتك والأصل زي ما هو.';
 return copy}
function exportProjectText54(id){
 var p=loadProjects53().filter(function(x){return x.id===id})[0];
 if(!p)return null;
 return JSON.stringify({kind:'animstudio-vert-story',version:2,
  exportedAt:new Date().toISOString(),project:p},null,1)}
function downloadProject54(id){
 var text=exportProjectText54(id);
 if(!text){renderProjects53();projOut53.textContent='⚠️ القصة دي مش موجودة في المكتبة — يمكن اتحذفت.';return false}
 var p=loadProjects53().filter(function(x){return x.id===id})[0];
 var a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob([text],{type:'application/json'}));
 a.download=(p.name.replace(/[\\/:*?"<>|]/g,'-')||'قصة-عمودية')+'.animstory.json';
 document.body.appendChild(a);a.click();
 setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},800);
 projOut53.textContent='📤 نزل ملف «'+p.name+'»'+(p.voice?' وصوتها جواه 🎙️':'')+' — احفظه بره المتصفح أو ابعته، واستورده هنا أي وقت حتى على جهاز تاني.';
 return true}
function importProjectText54(text){
 if(typeof text!=='string'||!text.trim())
  return {ok:false,error:'الملف فاضي — اختر ملف قصة نزّلته من هنا قبل كده.'};
 if(text.length>8000000)
  return {ok:false,error:'الملف كبير قوي (أكتر من ٨ ميجا) — ده مش ملف قصة من الاستوديو.'};
 var data;
 try{data=JSON.parse(text)}catch(e){
  return {ok:false,error:'الملف مش JSON سليم — يمكن اتعدّل أو اتقطع في النقل.'}}
 var rawList=[];
 if(Array.isArray(data))rawList=data;
 else if(data&&data.kind==='animstudio-vert-library'&&Array.isArray(data.projects))rawList=data.projects;
 else if(data&&data.kind==='animstudio-vert-story'&&data.project)rawList=[data.project];
 else if(data&&typeof data==='object'&&data.script)rawList=[data];
 else return {ok:false,error:'الملف ده مش قصة عمودية من الاستوديو — مفيهوش سكربت قصة.'};
 var list=loadProjects53(),imported=[],skipped=Math.max(0,rawList.length-PROJECTS_MAX53);
 rawList.slice(0,PROJECTS_MAX53).forEach(function(raw){
  var proj=sanitizeProject53(raw);
  if(!proj){skipped++;return}
  if(list.length>=PROJECTS_MAX53){skipped++;return}
  /* الاستيراد لا يدهس قصة موجودة أبدًا: نفس الاسم ياخد رقمًا جديدًا */
  proj.id='p'+Date.now().toString(36)+Math.random().toString(36).slice(2,7)+imported.length;
  proj.name=uniqueProjectName54(proj.name,list);
  proj.updated=Date.now();
  list.unshift(proj);imported.push(proj)});
 if(!imported.length)
  return {ok:false,error:list.length>=PROJECTS_MAX53
   ?'المكتبة مليانة ('+PROJECTS_MAX53+' قصة) — احذف قصة قديمة الأول وبعدين استورد.'
   :'مفيش قصة سليمة في الملف — السكربت فاضي أو البيانات تالفة.'};
 var stripped60=false;
 if(!storeProjects53(list)){
  imported.forEach(function(p){if(p.voice){p.voice=null;stripped60=true}});
  if(!storeProjects53(list))
   return {ok:false,error:'التخزين مليان — احذف قصة قديمة من المكتبة وجرّب تاني.'}}
 var voiceIn59=restoreVoice59(data&&data.voice);
 renderProjects53();
 projOut53.textContent='📥 اتستوردت '+imported.length+' قصة للمكتبة: '+
  imported.map(function(p){return '«'+p.name+'»'}).join('، ')+
  (skipped?' — واتخطى '+skipped+' (تالفة أو المكتبة مليانة).':'.')+
  (voiceIn59?' 🎙️ وصوتك المسجل رجع من الملف وبقى التعليق الحالي.':'')+
  (stripped60?' ⚠️ بس التخزين مليان فأصوات القصص المستوردة ما اتحفظتش جواها.':'')+
  ' دوس «افتح» جنبها لتشغيلها.';
 voiceOut('اتستوردت القصة لمكتبتك 📥');
 return {ok:true,imported:imported,skipped:skipped,voice:voiceIn59}}
function exportLibraryText55(){
 var list=loadProjects53();
 if(!list.length)return null;
 var out={kind:'animstudio-vert-library',version:2,
  exportedAt:new Date().toISOString(),count:list.length,projects:list};
 var vb59=voiceBackup59();if(vb59)out.voice=vb59;
 return JSON.stringify(out,null,1)}
function downloadLibrary55(){
 var text=exportLibraryText55();
 if(!text){projOut53.textContent='⚠️ المكتبة فاضية — احفظ قصة الأول وبعدين نزّل المكتبة كلها.';return false}
 var n=loadProjects53().length;
 var a=document.createElement('a');
 a.href=URL.createObjectURL(new Blob([text],{type:'application/json'}));
 a.download='مكتبة-قصصي-العمودية.animlibrary.json';
 document.body.appendChild(a);a.click();
 setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},800);
 try{localStorage.setItem(BACKUP_KEY58,JSON.stringify({at:Date.now(),count:n}))}catch(e){}
 renderBackup58();
 projOut53.textContent='📦 نزل ملف مكتبتك كلها ('+n+' قصة'
  +(voiceBackup59()?' + صوتك المسجل جواه 🎙️':voiceTooBig59?' — بس صوتك المسجل أكبر من حد النسخة فما دخلش الملف ⚠️':'')
  +') — احفظه بره المتصفح، واستورده هنا على أي جهاز فيرجع الكل دون دهس الموجود.';
 return true}
projExportAll55.onclick=function(){downloadLibrary55()};
projImportBtn54.onclick=function(){projFile54.click()};
projFile54.onchange=function(){
 var f=projFile54.files&&projFile54.files[0];
 projFile54.value='';
 if(!f)return;
 if(f.size>8000000){projOut53.textContent='⚠️ الملف كبير قوي (أكتر من ٨ ميجا) — ده مش ملف قصة من الاستوديو.';return}
 f.text().then(function(t){
  var r=importProjectText54(t);
  if(!r.ok)projOut53.textContent='⚠️ '+r.error;
 }).catch(function(){projOut53.textContent='⚠️ مقدرتش أقرا الملف — جرّب تاني.'})};
projSave53.onclick=function(){saveProject53()};
if(capBox.parentNode)capBox.parentNode.insertBefore(projBox53,capBox.nextSibling);
renderProjects53();

applyDirector(vertScenes());renderDirector();renderMusic();renderCaption();
drawVert($('mgVert').getContext('2d'),540,960,lastScenes,0.1);

/* إعادة تسمية الهوية الموحدة */
document.title='استوديو الأنيميشن الموحد — حرّك × استوديو الرسوم';
var h1=document.querySelector('#projects h1');if(h1)h1.textContent='🎬 استوديو الأنيميشن الموحد';

/* ===== جولة 61: مكتبة الصور والتخزين تحت تحكم المستخدم + موازنة صوت
   التعليق + ضبط مدد المشاهد على صوتك + مولّد هوكات أول ٣ ثوانٍ =====
   كل المحتوى أصلي مولّد برمجيًا. لا مساس بمشاريع المستخدم أو حفظه:
   مسح الكاش يمس صور assets/art فقط، والتفضيل مفتاح جديد معقّم. */
var ART_PREF61='animstudio_art_pref_v1';
function sanitizeArtPref61(v){return {auto:!(v&&typeof v==='object'&&v.auto===false)}}
function artPref61(){try{return sanitizeArtPref61(JSON.parse(localStorage.getItem(ART_PREF61)||'null'))}catch(e){return {auto:true}}}
function setArtPref61(auto){var p=sanitizeArtPref61({auto:!!auto});
 try{localStorage.setItem(ART_PREF61,JSON.stringify(p))}catch(e){} return p}
function fmtMB61(b){return b>=1048576?(b/1048576).toFixed(1)+' ميجا':Math.max(0,Math.round(b/1024))+' كيلو'}
function cacheInventory61(){return (async function(){
 var out={caches:[],totalBytes:0,artCount:0,artBytes:0,estimate:null};
 if(!('caches' in window))return out;
 var names=await caches.keys();
 for(var n=0;n<names.length;n++){var c=await caches.open(names[n]);var reqs=await c.keys();
  var ent={name:names[n],count:reqs.length,bytes:0,artCount:0,artBytes:0};
  for(var i=0;i<reqs.length;i++){var isArt=/\/assets\/art\//.test(new URL(reqs[i].url).pathname);
   var bytes=0;try{var res=await c.match(reqs[i]);
    var cl=res&&res.headers.get('content-length');
    if(cl&&+cl>0)bytes=+cl;else if(res)bytes=(await res.clone().blob()).size;}catch(e){}
   ent.bytes+=bytes;if(isArt){ent.artCount++;ent.artBytes+=bytes}}
  out.caches.push(ent);out.totalBytes+=ent.bytes;out.artCount+=ent.artCount;out.artBytes+=ent.artBytes;}
 try{if(navigator.storage&&navigator.storage.estimate){var es=await navigator.storage.estimate();
  out.estimate={usage:es.usage||0,quota:es.quota||0}}}catch(e){}
 return out})()}
function clearArtCache61(){return (async function(){
 var removed=0;if(!('caches' in window))return removed;
 var names=await caches.keys();
 for(var n=0;n<names.length;n++){var c=await caches.open(names[n]);var reqs=await c.keys();
  for(var i=0;i<reqs.length;i++){if(/\/assets\/art\//.test(new URL(reqs[i].url).pathname)){
   if(await c.delete(reqs[i]))removed++}}}
 return removed})()}
function encodeWav61(buf){var ch=Math.min(2,buf.numberOfChannels),sr=buf.sampleRate,len=buf.length;
 var bytes=44+len*ch*2,ab=new ArrayBuffer(bytes),v=new DataView(ab);
 function wstr(o,s){for(var i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i))}
 wstr(0,'RIFF');v.setUint32(4,bytes-8,true);wstr(8,'WAVE');wstr(12,'fmt ');
 v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,ch,true);
 v.setUint32(24,sr,true);v.setUint32(28,sr*ch*2,true);v.setUint16(32,ch*2,true);v.setUint16(34,16,true);
 wstr(36,'data');v.setUint32(40,len*ch*2,true);
 var chans=[];for(var c=0;c<ch;c++)chans.push(buf.getChannelData(c));
 var o=44;for(var i=0;i<len;i++)for(var c2=0;c2<ch;c2++){
  var x=Math.max(-1,Math.min(1,chans[c2][i]));v.setInt16(o,x<0?x*32768:x*32767,true);o+=2}
 return new Blob([ab],{type:'audio/wav'})}
/* جولة 70: تطبيع الصوت على ذروة كلامك لا على أعلى خبطة.
   قبلها كان الرفع = 0.89/أعلى عيّنة في التسجيل كله: خبطة واحدة
   بقمة 0.98 مع كلام هادئ 0.15 تعني رفعًا ×0.9 — الكلام يفضل
   هادئًا في التصدير رغم زر «وازن». الآن المرجع = أعلى قمة
   نافذة 40ms بعد قصّ أعلى 2٪ من النوافذ (نفس فكرة r69 لكن
   بقمم العيّنات لا RMS)، والخبطة نفسها تمرّ على محدّد ناعم
   (tanh فوق 0.80 بسقف 0.98) فلا تُقصّ قصًّا حادًا مشوّهًا
   ولا تمنع رفع كلامك. */
function robustSamplePeak70(buf){
 var sr=buf.sampleRate,ch=buf.numberOfChannels,len=buf.length;
 var win=Math.max(1,Math.round(sr*0.04)),nw=Math.floor(len/win);
 if(nw<10)return 0;
 var wp=new Float32Array(nw);
 for(var w=0;w<nw;w++){var pk=0;
  for(var c=0;c<ch;c++){var d=buf.getChannelData(c);
   for(var i=w*win;i<(w+1)*win;i++){var a=Math.abs(d[i]);if(a>pk)pk=a}}
  wp[w]=pk}
 return robustPeak69(wp)}
function softLimit70(buf){
 var limited=0;
 for(var c=0;c<buf.numberOfChannels;c++){var d=buf.getChannelData(c);
  for(var i=0;i<d.length;i++){var x=d[i],ax=Math.abs(x);
   if(ax>0.80){limited++;
    d[i]=(x<0?-1:1)*(0.80+0.18*Math.tanh((ax-0.80)/0.18))}}}
 return limited}
/* جولة 72: رنين منخفض وانحراف DC من تسجيل الموبايل (مروحة/تكييف/
   اهتزاز إيد) كان بياكل مساحة الصوت ويدخل التصدير كما هو —
   الموازنة ما كانتش بتشيله. بنقيسه بمرشح تمرير منخفض أحادي
   القطب ~60Hz: نسبة طاقته من طاقة التسجيل كلها. فوق 12٪ يعني
   رنين حقيقي يستاهل يتشال ويتقال للمستخدم. */
function rumbleRatio72(buf){
 var sr=buf.sampleRate,a=1-Math.exp(-2*Math.PI*60/sr),loE=0,totE=0,mean=0,cnt=0;
 for(var c=0;c<buf.numberOfChannels;c++){var d=buf.getChannelData(c),y=0;
  for(var i=0;i<d.length;i++){y+=a*(d[i]-y);loE+=y*y;totE+=d[i]*d[i];mean+=d[i];cnt++}}
 if(!cnt||totE<=0)return {ratio:0,dc:0};
 return {ratio:Math.sqrt(loE/totE),dc:mean/cnt}}
function normalizeVoice61(){return (async function(){
 if(!voiceBlob)return {ok:false,msg:'مفيش تعليق صوتي لسه — سجّل أو ارفع ملف الأول.'};
 var AC=window.AudioContext||window.webkitAudioContext;
 var ctx=new AC();var ab=await voiceBlob.arrayBuffer();
 var buf=await ctx.decodeAudioData(ab.slice(0));ctx.close().catch(function(){});
 var peak=0,sum=0,cnt=0;
 for(var c=0;c<buf.numberOfChannels;c++){var d=buf.getChannelData(c);
  for(var i=0;i<d.length;i+=4){var a=Math.abs(d[i]);if(a>peak)peak=a;sum+=d[i]*d[i];cnt++}}
 var rms=cnt?Math.sqrt(sum/cnt):0;
 if(peak<0.001)return {ok:false,msg:'التعليق ساكت تقريبًا — سجّل من جديد بصوت أوضح.'};
 /* هدف: قمة كلام -1dB ورفع الهادي حتى ×4 كحد أقصى حتى لا يعلو
    الضجيج — والمرجع ذروة كلامك المقاومة للخبطات (r70) */
 var peakRef=robustSamplePeak70(buf);
 if(peakRef<0.001)peakRef=peak;
 var gain=Math.min(0.89/peakRef,4);
 if(gain>0.95&&gain<1.05&&peak<=0.98)return {ok:true,already:true,peak:peak,peakRef:peakRef,rms:rms,gain:1,
  msg:'صوتك متوازن أصلًا (قمة كلامك '+Math.round(peakRef*100)+'٪) — ما غيّرناش حاجة ✅'};
 var rumble72=rumbleRatio72(buf);
 var OC=window.OfflineAudioContext||window.webkitOfflineAudioContext;
 var off=new OC(Math.min(2,buf.numberOfChannels),buf.length,buf.sampleRate);
 var src=off.createBufferSource();src.buffer=buf;
 /* جولة 72: مرشحا تمرير عالٍ 70Hz متتاليان (رتبة رابعة) قبل الرفع — واحد لم يكفِ في المحاكاة — يشيل الرنين وDC
    من غير ما يلمس صوت الكلام (أساس الصوت البشري فوق 85Hz) */
 var hp72=off.createBiquadFilter();hp72.type='highpass';
 hp72.frequency.value=70;hp72.Q.value=0.707;
 var hp72b=off.createBiquadFilter();hp72b.type='highpass';
 hp72b.frequency.value=70;hp72b.Q.value=0.707;
 var g=off.createGain();g.gain.value=gain;
 var comp=off.createDynamicsCompressor();
 comp.threshold.value=-12;comp.knee.value=18;comp.ratio.value=4;
 comp.attack.value=0.004;comp.release.value=0.18;
 src.connect(hp72);hp72.connect(hp72b);hp72b.connect(g);g.connect(comp);comp.connect(off.destination);src.start();
 var rendered=await off.startRendering();
 var limited70=softLimit70(rendered);
 var peak2=0;for(var c3=0;c3<rendered.numberOfChannels;c3++){var d3=rendered.getChannelData(c3);
  for(var j=0;j<d3.length;j+=4){var a3=Math.abs(d3[j]);if(a3>peak2)peak2=a3}}
 /* مرحلة ثانية: لو الضاغط أكل الرفع ولسه الصوت هادي، ارفع الناتج نفسه
    حتى قمة -1dB بسقف إضافي ×3 حتى لا يعلو ضجيج التسجيلات الضعيفة جدًا */
 var ref2=robustSamplePeak70(rendered);
 if(ref2>0.01&&ref2<0.85){var scale61=Math.min(0.89/ref2,3);
  if(scale61>1.05){for(var c4=0;c4<rendered.numberOfChannels;c4++){var d4=rendered.getChannelData(c4);
   for(var k=0;k<d4.length;k++)d4[k]*=scale61}
   limited70+=softLimit70(rendered);
   gain=gain*scale61;peak2=0;
   for(var c5=0;c5<rendered.numberOfChannels;c5++){var d5=rendered.getChannelData(c5);
    for(var m=0;m<d5.length;m+=4){var a5=Math.abs(d5[m]);if(a5>peak2)peak2=a5}}}}
 var comp62=await compactBuffer62(rendered);
 var wav=comp62?comp62.blob:encodeWav61(rendered);
 var nm=(voiceName||'تعليقي').replace(/\s*\(موازن\)$/,'')+' (موازن)';
 await setVoice(wav,nm);
 return {ok:true,peak:peak,peakRef:peakRef,after:peak2,rms:rms,gain:gain,limited:limited70,
  rumble:rumble72.ratio,dc:rumble72.dc,
  msg:'اتوزّن صوتك 🎚️ قمة كلامك كانت '+Math.round(peakRef*100)+'٪ والقمة العامة بقت '+Math.round(peak2*100)+'٪'+
   (gain>1?' (اترفع ×'+gain.toFixed(1)+')':' (اتوطّى عشان ما يخبطش)')+
   (peak>=peakRef*2?' وفي صوت أعلى بكتير من كلامك (خبطة غالبًا) — روّضناه بمحدّد ناعم من غير ما يمنع رفع صوتك.':'')+
   (rumble72.ratio>0.35?' وشيلنا رنينًا منخفضًا (مروحة/اهتزاز) كان مالي التسجيل من غير ما نلمس صوتك.':'')+
   ' واتحفظ مضغوطًا ('+fmtMB61(wav.size)+') مكان التعليق على جهازك عشان يدخل قصته، والموسيقى هتوطى تحته في التصدير.'}})()}
function fitDurations61(){var scenes=vertScenes();
 if(!voiceDur||voiceDur<1)return {ok:false,msg:'مفيش تعليق صوتي بمدة معروفة — سجّل أو ارفع تعليقك الأول وبعدين اضبط المدد عليه.'};
 if(!scenes.length)return {ok:false,msg:'حوّل السكربت لمشاهد الأول.'};
 var weights=scenes.map(function(s){return Math.max(1,(s.text||'').split(/\s+/).filter(Boolean).length)});
 var wsum=weights.reduce(function(a,b){return a+b},0);
 var durs=weights.map(function(w){return voiceDur*w/wsum});
 for(var pass=0;pass<4;pass++){var tot=0;
  durs=durs.map(function(d){d=Math.max(1.2,Math.min(15,d));tot+=d;return d});
  var diff=voiceDur-tot;if(Math.abs(diff)<0.05)break;
  var room=durs.map(function(d){return diff>0?15-d:d-1.2});
  var rsum=room.reduce(function(a,b){return a+Math.max(0,b)},0);if(rsum<=0)break;
  durs=durs.map(function(d,i){return d+diff*Math.max(0,room[i])/rsum});}
 var t=0;scenes.forEach(function(s,i){s.dur=Math.round(durs[i]*10)/10;s.start=Math.round(t*10)/10;t+=s.dur;
  var _cur=sanitizeDir(dirStore[dirKey(s)])||{};_cur.dur=s.dur;delete dirStore[dirKey(s)];dirStore[dirKey(s)]=sanitizeDir(_cur)});
 saveDirector(); /* r63: المدد المضبوطة على الصوت تتحفظ */
 var total=Math.round(t*10)/10;
 try{renderDirector()}catch(e){}
 $('mgScenesOut').textContent=scenes.map(function(s){return 'مشهد '+s.i+' · '+fmtT(s.start)+' · '+s.dur+'ث — '+s.text}).join('\n')+
  '\nالإجمالي: '+total.toFixed(1)+' ثانية في '+scenes.length+' مشهد — مضبوط على تعليقك ('+voiceDur.toFixed(1)+'ث) ⏱️';
 return {ok:true,total:total,voice:voiceDur,scenes:scenes.length,
  msg:'اتضبطت مدد '+scenes.length+' مشهد على تعليقك: الإجمالي '+total.toFixed(1)+'ث بدل ما يخلص الكابشن قبل صوتك أو بعده ⏱️'}}
function hooks61(){var scenes=vertScenes();if(!scenes.length)return [];
 function clean(s){return String(s||'').replace(/<script[\s\S]*?<\/script>/gi,'').replace(/<style[\s\S]*?<\/style>/gi,'').replace(/<[^>]*>/g,'').replace(/\s+/g,' ').trim().slice(0,90)}
 var first=clean(scenes[0].text).replace(/[.!؟?]+$/,'');
 var last=clean(scenes[scenes.length-1].text).replace(/[.!؟?]+$/,'');
 var total=scenes.reduce(function(a,s){return a+s.dur},0);
 var out=[];
 out.push('❓ '+first+'… بس اللي حصل بعد كده محدش كان متوقعه!');
 out.push('⏱️ في '+Math.round(total)+' ثانية بس: '+first);
 if(last&&last!==first)out.push('🔥 النهاية هتقلب كل حاجة: «'+last+'» — شوف بدأت إزاي');
 out.push('👀 محدش بيحكي الحكاية دي كده: '+first);
 return out.slice(0,4)}
/* ===== جولة 62: تعليق مضغوط يدخل القصة فعلًا =====
   عيب اكتُشف في 61: الموازنة كانت تنتج WAV ستيريو 48kHz
   (~192KB/ثانية) فيتجاوز سقف صوت القصة (450KB) بعد ~2.3 ثانية
   وسقف النسخة الاحتياطية بعد ~6 ثوانٍ — أي تعليق حقيقي موازن
   لا يدخل قصته. الآن: صوت أحادي 16kHz بصيغة μ-law داخل WAV
   (~16KB/ثانية، جودة مكالمة واضحة للكلام) مع قص سكوت الأول
   والآخر، فيدخل ~28 ثانية في القصة و~75 ثانية في النسخة.
   بعد التشفير نتحقق بفكّه في نفس المتصفح؛ لو فشل (متصفح لا
   يعرف μ-law) نرجع WAV أحادي 16-bit 16kHz (~32KB/ثانية). */
function encodeMulaw62(mono,sr){
 var n=mono.length,ab=new ArrayBuffer(44+n),v=new DataView(ab);
 function wstr(o,t){for(var i=0;i<t.length;i++)v.setUint8(o+i,t.charCodeAt(i))}
 wstr(0,'RIFF');v.setUint32(4,36+n,true);wstr(8,'WAVE');wstr(12,'fmt ');
 v.setUint32(16,16,true);v.setUint16(20,7,true);v.setUint16(22,1,true);
 v.setUint32(24,sr,true);v.setUint32(28,sr,true);v.setUint16(32,1,true);
 v.setUint16(34,8,true);wstr(36,'data');v.setUint32(40,n,true);
 for(var i=0;i<n;i++){
  var x=Math.max(-1,Math.min(1,mono[i]));
  var sign=x<0?0x80:0,mag=Math.abs(x)*32767;
  mag=Math.min(32635,mag)+132;
  /* جولة 70: حدود مقاطع G.711 الصحيحة 0xFF<<e — كانت <<(e+3)
     فكل عيّنة تُشفَّر في مقطع أصغر بثلاث درجات ويخرج الصوت
     الموازن بعد فك التشفير أهدى ~8 مرات مما وُعد به المستخدم */
  var exp=7;for(var e=0;e<8;e++){if(mag<=(0xFF<<e)){exp=e;break}}
  var mant=(mag>>(exp+3))&0x0F;
  v.setUint8(44+i,~(sign|(exp<<4)|mant)&0xFF)}
 return new Blob([ab],{type:'audio/wav'})}
function encodeMonoWav62(mono,sr){
 var n=mono.length,ab=new ArrayBuffer(44+n*2),v=new DataView(ab);
 function wstr(o,t){for(var i=0;i<t.length;i++)v.setUint8(o+i,t.charCodeAt(i))}
 wstr(0,'RIFF');v.setUint32(4,36+n*2,true);wstr(8,'WAVE');wstr(12,'fmt ');
 v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);
 v.setUint32(24,sr,true);v.setUint32(28,sr*2,true);v.setUint16(32,2,true);
 v.setUint16(34,16,true);wstr(36,'data');v.setUint32(40,n*2,true);
 for(var i=0;i<n;i++){var x=Math.max(-1,Math.min(1,mono[i]));
  v.setInt16(44+i*2,x<0?x*32768:x*32767,true)}
 return new Blob([ab],{type:'audio/wav'})}

/* ===== جولة 71: صوت محفوظ Opus بدل μ-law =====
   μ-law ‏16kHz جودة مكالمة و16KB/ثانية: سقف صوت القصة (450KB)
   يمسك ~28 ثانية بس. الآن Opus ‏24kHz/32kbps داخل Ogg عبر
   WebCodecs (~4KB/ثانية، جودة كلام أعلى بكتير): نفس السقف يمسك
   ~110 ثوانٍ. الحزم تُجمَّع في صفحات Ogg بعناوين OpusHead/Tags
   وgranule على مقياس 48kHz مع pre-skip من وصف المشفّر نفسه.
   بعد التشفير نفكّه في نفس المتصفح ونتحقق من المدة والمستوى؛
   أي فشل (متصفح بلا AudioEncoder أو فكّ لا يعرف Ogg) يرجع
   لمسار μ-law القديم كما هو — لا صوت يضيع. */
var _oggCrc71=null;
function oggCrc71(bytes){
 if(!_oggCrc71){_oggCrc71=new Uint32Array(256);
  for(var i=0;i<256;i++){var r=i<<24;
   for(var j=0;j<8;j++)r=(r&0x80000000)?((r<<1)^0x04c11db7):(r<<1);
   _oggCrc71[i]=r>>>0}}
 var crc=0;
 for(var k=0;k<bytes.length;k++)
  crc=((crc<<8)^_oggCrc71[((crc>>>24)^bytes[k])&0xFF])>>>0;
 return crc}
function oggPage71(packets,granule,serial,seq,flags){
 var segs=[],bodyLen=0;
 packets.forEach(function(p){var n=p.length;
  while(n>=255){segs.push(255);n-=255}segs.push(n);bodyLen+=p.length});
 var page=new Uint8Array(27+segs.length+bodyLen);
 var v=new DataView(page.buffer);
 page.set([0x4F,0x67,0x67,0x53],0); /* OggS */
 page[4]=0;page[5]=flags;
 v.setUint32(6,granule>>>0,true);
 v.setUint32(10,Math.floor(granule/4294967296)>>>0,true);
 v.setUint32(14,serial,true);v.setUint32(18,seq,true);
 page[26]=segs.length;page.set(segs,27);
 var off=27+segs.length;
 packets.forEach(function(p){page.set(p,off);off+=p.length});
 v.setUint32(22,oggCrc71(page),true);
 return page}
function encodeOpus71(mono,sr){return (async function(){
 if(typeof AudioEncoder==='undefined'||typeof AudioData==='undefined')return null;
 var cfg={codec:'opus',sampleRate:sr,numberOfChannels:1,bitrate:32000};
 try{var sup=await AudioEncoder.isConfigSupported(cfg);
  if(!sup||!sup.supported)return null}catch(e){return null}
 var packets=[],head=null,err=null;
 var enc=new AudioEncoder({
  output:function(c,meta){
   var u=new Uint8Array(c.byteLength);c.copyTo(u);
   packets.push({data:u,durUs:c.duration||20000});
   if(meta&&meta.decoderConfig&&meta.decoderConfig.description&&!head){
    var d=meta.decoderConfig.description;
    head=new Uint8Array(d instanceof ArrayBuffer?d:d.buffer,d.byteOffset||0,d.byteLength)}},
  error:function(e){err=e}});
 enc.configure(cfg);
 var CH=sr; /* ثانية في كل دفعة */
 for(var off=0;off<mono.length;off+=CH){
  var slice=mono.subarray(off,Math.min(mono.length,off+CH));
  var ad=new AudioData({format:'f32-planar',sampleRate:sr,
   numberOfFrames:slice.length,numberOfChannels:1,
   timestamp:Math.round(off*1000000/sr),data:slice});
  enc.encode(ad);ad.close()}
 await enc.flush();enc.close();
 if(err||!packets.length)return null;
 if(!head||head.length<19||String.fromCharCode.apply(null,head.subarray(0,8))!=='OpusHead'){
  head=new Uint8Array(19);head.set([0x4F,0x70,0x75,0x73,0x48,0x65,0x61,0x64],0);
  head[8]=1;head[9]=1;var hv=new DataView(head.buffer);
  hv.setUint16(10,312,true);hv.setUint32(12,sr,true);hv.setInt16(16,0,true);head[18]=0}
 var preSkip=new DataView(head.buffer,head.byteOffset,head.byteLength).getUint16(10,true);
 var tags=new Uint8Array(8+4+11+4);
 tags.set([0x4F,0x70,0x75,0x73,0x54,0x61,0x67,0x73],0);
 var tv=new DataView(tags.buffer);tv.setUint32(8,11,true);
 var vend='anim-studio';for(var i=0;i<vend.length;i++)tags[12+i]=vend.charCodeAt(i);
 tv.setUint32(23,0,true);
 var serial=0x71A0B1C2,seq=0,pages=[];
 pages.push(oggPage71([head],0,serial,seq++,0x02));
 pages.push(oggPage71([tags],0,serial,seq++,0));
 var total48=Math.round(mono.length*48000/sr);
 var cum48=0,group=[],groupDur=0;
 function flushGroup(last){
  if(!group.length)return;
  var granule=last?(preSkip+total48):(preSkip+cum48);
  pages.push(oggPage71(group,granule,serial,seq++,last?0x04:0));
  group=[];groupDur=0}
 packets.forEach(function(p,idx){
  group.push(p.data);groupDur+=p.durUs;
  cum48+=Math.round(p.durUs*48/1000);
  if(groupDur>=1000000||group.length>=50)flushGroup(idx===packets.length-1)});
 flushGroup(true);
 var size=pages.reduce(function(a,p){return a+p.length},0);
 var all=new Uint8Array(size),pos=0;
 pages.forEach(function(p){all.set(p,pos);pos+=p.length});
 return new Blob([all],{type:'audio/ogg; codecs=opus'})})()}
function resampleMono71(mono,sr,target){return (async function(){
 if(sr===target)return mono;
 var OC=window.OfflineAudioContext||window.webkitOfflineAudioContext;
 var tmp=new OC(1,mono.length,sr);
 var tb=tmp.createBuffer(1,mono.length,sr);
 tb.getChannelData(0).set(mono);
 var off=new OC(1,Math.max(1,Math.round(mono.length*target/sr)),target);
 var src=off.createBufferSource();src.buffer=tb;
 src.connect(off.destination);src.start();
 var rendered=await off.startRendering();
 return rendered.getChannelData(0)})()}

function compactBuffer62(buf){return (async function(){
 var sr=buf.sampleRate,ch=buf.numberOfChannels,len=buf.length;
 var mono=new Float32Array(len),peak=0;
 for(var c=0;c<ch;c++){var d=buf.getChannelData(c);
  for(var i=0;i<len;i++)mono[i]+=d[i]/ch}
 for(var j=0;j<len;j++){var a=Math.abs(mono[j]);if(a>peak)peak=a}
 if(peak<0.001)return null;
 /* قص السكوت: أول/آخر عينة فوق عتبة نسبية، مع هامش 0.15ث */
 var th=Math.max(0.015,peak*0.05),first=0,last=len-1;
 while(first<len&&Math.abs(mono[first])<th)first++;
 while(last>first&&Math.abs(mono[last])<th)last--;
 var pad=Math.round(sr*0.15);
 first=Math.max(0,first-pad);last=Math.min(len-1,last+pad);
 var trimmed=mono.subarray(first,last+1);
 var trimmedSec=(len-trimmed.length)/sr;
 /* جولة 71: Opus أولًا (24kHz) مع تحقق فكّ ومستوى، وμ-law احتياطي */
 var blob=null,codec=null,out=null,outSr=sr;
 try{
  var mono24=await resampleMono71(trimmed,sr,24000);
  var ob=await encodeOpus71(mono24,24000);
  if(ob){
   var AC0=window.AudioContext||window.webkitAudioContext;
   var ctx0=new AC0();var ab0=await ob.arrayBuffer();
   var chk0=await ctx0.decodeAudioData(ab0.slice(0));ctx0.close().catch(function(){});
   var expect=trimmed.length/sr,d0=chk0?chk0.getChannelData(0):null;
   var rms0=0;if(d0){for(var q=0;q<d0.length;q+=4)rms0+=d0[q]*d0[q];
    rms0=Math.sqrt(rms0/Math.max(1,Math.floor(d0.length/4)))}
   var rmsT=0;for(var q2=0;q2<trimmed.length;q2+=4)rmsT+=trimmed[q2]*trimmed[q2];
   rmsT=Math.sqrt(rmsT/Math.max(1,Math.floor(trimmed.length/4)));
   if(chk0&&Math.abs(chk0.duration-expect)<0.2&&rms0>rmsT*0.4){
    blob=ob;codec='opus';out=mono24;outSr=24000}}
 }catch(e){blob=null;codec=null}
 if(!blob){
  out=await resampleMono71(trimmed,sr,16000);outSr=16000;
  blob=encodeMulaw62(out,outSr);codec='mulaw';
  /* تحقق بفك التشفير في نفس المتصفح قبل اعتماد الصيغة */
  try{var AC=window.AudioContext||window.webkitAudioContext;
   var ctx=new AC();var ab=await blob.arrayBuffer();
   var chk=await ctx.decodeAudioData(ab.slice(0));ctx.close().catch(function(){});
   if(!chk||chk.duration<0.05)throw new Error('short');
  }catch(e){blob=encodeMonoWav62(out,outSr);codec='pcm16'}}
 return {blob:blob,codec:codec,trimmedSec:Math.round(trimmedSec*10)/10,
  dur:Math.round(out.length/outSr*10)/10}})()}
function compactVoice62(){return (async function(){
 if(!voiceBlob)return {ok:false,msg:'مفيش تعليق صوتي لسه — سجّل أو ارفع ملف الأول.'};
 var before=voiceBlob.size;
 var AC=window.AudioContext||window.webkitAudioContext;
 var ctx=new AC();var ab=await voiceBlob.arrayBuffer();
 var buf=await ctx.decodeAudioData(ab.slice(0));ctx.close().catch(function(){});
 var r=await compactBuffer62(buf);
 if(!r)return {ok:false,msg:'التعليق ساكت تقريبًا — سجّل من جديد بصوت أوضح.'};
 if(r.blob.size>=before&&r.trimmedSec<0.2)
  return {ok:true,already:true,before:before,after:before,trimmedSec:0,dur:r.dur,
   fitsStory:before<=STORY_VOICE_MAX60,
   msg:'تعليقك مضغوط أصلًا ('+fmtMB61(before)+') — ما غيّرناش حاجة ✅'};
 var nm=(voiceName||'تعليقي').replace(/\s*\(مضغوط\)$/,'')+' (مضغوط)';
 await setVoice(r.blob,nm);
 var fits=r.blob.size<=STORY_VOICE_MAX60;
 return {ok:true,before:before,after:r.blob.size,codec:r.codec,
  trimmedSec:r.trimmedSec,dur:r.dur,fitsStory:fits,
  msg:'اتضغط تعليقك 🗜️'+(r.codec==='opus'?' بجودة Opus عالية':'')+' من '+fmtMB61(before)+' لـ '+fmtMB61(r.blob.size)+
   (r.trimmedSec>=0.2?' واتقص '+r.trimmedSec+' ثانية سكوت من الأول والآخر':'')+
   ' ومدته '+r.dur+' ثانية — '+(fits
    ?'دلوقتي يدخل جوّه قصته في المكتبة وملفها ✅'
    :'لسه أكبر من سقف صوت القصة، بس يدخل نسخة المكتبة الاحتياطية.')}})()}
(function buildR61(){try{
 var card=document.querySelector('.mergeCard');if(!card)return;
 function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;
  if(txt!=null)e.textContent=txt;return e}
 var h=el('h3',null,'٦) مكتبة الصور والتخزين — تحت تحكمك');card.appendChild(h);
 card.appendChild(el('p',null,'مكتبة الصور والخلفيات بتتخزن على جهازك عشان الأوفلاين. هنا تشوف حجمها بالظبط، وتمسح صورها بس لو عايز تفضي مساحة (مشاريعك وحفظك ما يتمسوش)، وتوقف تنزيلها التلقائي لو باقتك محدودة — الصور هتنزل عند الحاجة بس.'));
 var row=el('div','mergeRow');
 var bScan=el('button','mergeBtn2','📦 افحص حجم المكتبة والتخزين');bScan.id='mgStoreScan61';
 var bClear=el('button','mergeBtn2','🧹 امسح صور المكتبة بس');bClear.id='mgArtClear61';
 var bAuto=el('button','mergeBtn2');bAuto.id='mgArtAuto61';
 row.appendChild(bScan);row.appendChild(bClear);row.appendChild(bAuto);card.appendChild(row);
 var out=el('div','mergeOut','دوس «افحص» وهتعرف المكتبة واخدة قد إيه من جهازك.');out.id='mgStoreOut61';
 card.appendChild(out);
 function paintAuto(){var p=artPref61();
  bAuto.textContent=p.auto?'📥 التنزيل التلقائي للمكتبة: شغال':'🚫 التنزيل التلقائي للمكتبة: واقف';
  bAuto.setAttribute('aria-pressed',p.auto?'true':'false');
  bAuto.classList.toggle('on',p.auto)}
 paintAuto();
 bAuto.onclick=function(){var p=setArtPref61(!artPref61().auto);paintAuto();
  out.textContent=p.auto?'التنزيل التلقائي اشتغل: المكتبة هتكمل تنزيلها في الخلفية على الواي فاي بعد الفتح بشوية.':
   'وقفنا التنزيل التلقائي 🚫 الصور هتنزل بس لما تستخدمها، وباقتك في أمان.'};
 bScan.onclick=function(){out.textContent='بنفحص…';
  cacheInventory61().then(function(inv){
   var lines=inv.caches.map(function(c){return '• '+c.name+': '+c.count+' ملف · '+fmtMB61(c.bytes)+
    (c.artCount?' (منها '+c.artCount+' صورة مكتبة · '+fmtMB61(c.artBytes)+')':'')});
   if(inv.estimate&&inv.estimate.quota)lines.push('مساحة المتصفح للتطبيق: مستخدم '+fmtMB61(inv.estimate.usage)+' من '+fmtMB61(inv.estimate.quota)+'.');
   lines.push('إجمالي الكاش: '+fmtMB61(inv.totalBytes)+' — صور المكتبة '+inv.artCount+' صورة ('+fmtMB61(inv.artBytes)+'). مشاريعك محفوظة لوحدها ومش ضمن المسح.');
   out.textContent=lines.join('\n')}).catch(function(){out.textContent='تعذر فحص التخزين في المتصفح ده.'})};
 bClear.onclick=function(){out.textContent='بنمسح صور المكتبة…';
  clearArtCache61().then(function(n){
   out.textContent=n?'اتمسحت '+n+' صورة من كاش المكتبة 🧹 مشاريعك وحفظك زي ما هما، والصور هتنزل تاني عند الحاجة'+(artPref61().auto?' أو تلقائيًا على الواي فاي.':'.'):
    'مفيش صور مكتبة متخزنة أصلًا — مفيش حاجة تتمسح.'}).catch(function(){out.textContent='تعذر المسح — جرّب تاني.'})};
 var h2=el('h3',null,'٧) صوت القصة العمودية: موازنة ومدد وهوك');card.appendChild(h2);
 card.appendChild(el('p',null,'بعد ما تسجّل تعليقك: وزّن صوته عشان ما يبقاش واطي ولا يخبط، واضبط مدد المشاهد على مدة صوتك بالظبط فالكابشن يمشي معاك، وخد هوك أول ٣ ثوانٍ جاهز للنسخ.'));
 var row2=el('div','mergeRow');
 var bNorm=el('button','mergeBtn2','🎚️ وزّن صوت تعليقي');bNorm.id='mgVoiceNorm61';
 var bFit=el('button','mergeBtn2','⏱️ اضبط مدد المشاهد على صوتي');bFit.id='mgFitDur61';
 var bHook=el('button','mergeBtn2','🪝 هوكات أول ٣ ثوانٍ');bHook.id='mgHook61';
 row2.appendChild(bNorm);row2.appendChild(bFit);row2.appendChild(bHook);card.appendChild(row2);
 var out2=el('div','mergeOut','سجّل تعليقك فوق الأول، وبعدين وزّنه واضبط المدد عليه.');out2.id='mgVoiceOut61';
 card.appendChild(out2);
 bNorm.onclick=function(){out2.textContent='بنوزّن…';
  normalizeVoice61().then(function(r){out2.textContent=r.msg;voiceOut(r.msg)})
   .catch(function(){out2.textContent='تعذر موازنة الصوت في المتصفح ده — تعليقك الأصلي زي ما هو.'})};
 bFit.onclick=function(){var r=fitDurations61();out2.textContent=r.msg;if(r.ok)voiceOut(r.msg)};
 bHook.onclick=function(){var hs=hooks61();
  if(!hs.length){out2.textContent='حوّل السكربت لمشاهد الأول وبعدين خد الهوكات.';return}
  out2.textContent='';
  hs.forEach(function(t){var d=el('div',null);d.style.cssText='display:flex;gap:8px;align-items:center;margin:6px 0';
   var sp=el('span',null,t);sp.style.flex='1';d.appendChild(sp);
   var cp=el('button','mergeBtn2','📋 انسخ');cp.style.minHeight='44px';
   cp.onclick=function(){var done=function(){cp.textContent='✅ اتنسخ'};
    if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(done).catch(done);
    else{var ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);
     ta.select();try{document.execCommand('copy')}catch(e){}ta.remove();done()}};
   d.appendChild(cp);out2.appendChild(d)})};
}catch(e){}})();
(function buildR62(){try{
 var fit=document.querySelector('#mgFitDur61');if(!fit)return;
 var row=fit.parentElement,out=document.querySelector('#mgVoiceOut61');
 var b=document.createElement('button');b.className='mergeBtn2';
 b.id='mgVoiceCompact62';b.textContent='🗜️ اضغط تعليقي واقص السكوت';
 b.onclick=function(){out.textContent='بنضغط…';
  compactVoice62().then(function(r){out.textContent=r.msg;voiceOut(r.msg)})
   .catch(function(){out.textContent='تعذر ضغط الصوت في المتصفح ده — تعليقك الأصلي زي ما هو.'})};
 row.appendChild(b);
}catch(e){}})();

/* ===== جولة 63: المشهد يقطع عند وقفة صوتك، لا وسط كلامك =====
   ضبط المدد بالكلمات (61) يوزّع الوقت حسابيًا، فحد المشهد قد يقع
   وسط جملة منطوقة لو إيقاعك مختلف عن عدد الكلمات. الآن نسمع
   التعليق نفسه: نكتشف الوقفات الحقيقية (سكوت ≥0.35ث بين الكلام)
   ونرسّي حد كل مشهد على أقرب وقفة لموضعه المتوقع بالكلمات،
   والحدود بلا وقفة قريبة تُستكمل بتناسب الكلمات بين المرسّاة.
   المدد تُحفظ في dirStore فتبقى بعد إعادة توليد المشاهد والفتح.
   بلا وقفات واضحة: رجوع صريح لضبط الكلمات، لا ادعاء مزامنة. */
/* جولة 66: عتبة كلام متكيفة مع ضوضاء الخلفية.
   قبلها: th=max(0.015, 10% من الذروة) — مروحة/شارع بـRMS ‏0.04
   فوق العتبة فتختفي الوقفات ويبان المشهد الصامت كلامًا.
   الآن: أرضية الضوضاء = المئوي 10 لنوافذ RMS ‏40ms، والعتبة
   فوقها بمعامل 2.2 بسقف 45% من الذروة حتى لا تبتلع كلامًا هادئًا. */
function vad66(rms,peak){
 if(!rms.length||peak<0.01)return {noise:0,th:Math.max(0.015,peak*0.10),snrDb:0,noisy:false};
 var sorted=Array.prototype.slice.call(rms).sort(function(a,b){return a-b});
 var noise=sorted[Math.min(sorted.length-1,Math.floor(sorted.length*0.10))];
 var th=Math.min(peak*0.45,Math.max(0.015,peak*0.10,noise*2.2));
 return {noise:Math.round(noise*1000)/1000,th:th,
  snrDb:noise>0.001?Math.round(20*Math.log10(peak/noise)*10)/10:99,
  noisy:noise>=0.02}}
/* جولة 67: الأصوات المفاجئة القصيرة ليست كلامًا.
   خبط باب/كلاكس/خبط ميكروفون: دفقة عالية ≤160ms محاطة بسكوت.
   قبلها كانت تكسر الوقفة لنصفين قصيرين فتختفي، وتُحسب كلامًا
   في مشهد صامت فتخفي صمته. الآن قناع كلام واحد مشترك: أي
   تشغيل نشط ≤4 نوافذ (160ms) حوله سكوت ≥120ms يُحذف ويُعدّ
   صوتًا مفاجئًا مُتجاهلًا. الكلمة الحقيقية أطول أو ملاصقة
   لكلام حولها فلا تُمس. */
function speechMask67(rms,th){
 var n=rms.length,mask=new Uint8Array(n),transients=[];
 for(var i=0;i<n;i++)mask[i]=rms[i]>=th?1:0;
 var k=0;
 while(k<n){
  if(!mask[k]){k++;continue}
  var st=k;while(k<n&&mask[k])k++;
  var en=k,len=en-st;
  if(len<=4){
   var qb=0;for(var a=st-1;a>=0&&!mask[a]&&qb<3;a--)qb++;
   var qa=0;for(var b=en;b<n&&!mask[b]&&qa<3;b++)qa++;
   var edgeOk=(st===0&&qa>=3)||(en===n&&qb>=3);
   if(edgeOk||(qb>=3&&qa>=3)){
    for(var x=st;x<en;x++)mask[x]=0;
    transients.push({at:Math.round(st*0.04*100)/100,
     dur:Math.round(len*0.04*100)/100})}}}
 return {mask:mask,transients:transients}}
/* جولة 69: ذروة مرجعية مقاومة للخبطات.
   عتبة r66 كانت نسبة من أعلى نافذة RMS في التسجيل كله: خبطة
   واحدة عالية مع كلام هادئ ترفع العتبة فوق الكلام نفسه فيختفي
   كله (مشاهد صامتة ووقفات وهمية). الآن المرجع = النافذة بعد
   قصّ أعلى 2٪ من النوافذ (حتى ~240ms خبط في 12ث)، فالعتبة
   تُقاس على كلامك الحقيقي لا على أعلى خبطة. الذروة الخام
   تُبلَّغ كما هي، والفرق الكبير بينهما يُعلن في التقرير. */
function robustPeak69(rms){
 var n=rms.length;if(!n)return 0;
 var sorted=Array.prototype.slice.call(rms).sort(function(a,b){return b-a});
 var trim=Math.min(n-1,Math.floor(n*0.02));
 return sorted[trim]}
function detectPauses63(buf){
 var sr=buf.sampleRate,ch=buf.numberOfChannels,len=buf.length;
 var win=Math.max(1,Math.round(sr*0.04)),nw=Math.floor(len/win);
 if(nw<10)return {pauses:[],peak:0,total:buf.duration};
 var rms=new Float32Array(nw),peak=0;
 for(var w=0;w<nw;w++){var sum=0,cnt=0;
  for(var c=0;c<ch;c++){var d=buf.getChannelData(c);
   for(var i=w*win;i<(w+1)*win;i+=2){sum+=d[i]*d[i];cnt++}}
  rms[w]=Math.sqrt(sum/Math.max(1,cnt));if(rms[w]>peak)peak=rms[w]}
 if(peak<0.01)return {pauses:[],peak:peak,total:buf.duration,silent:true};
 var peakRef=robustPeak69(rms);
 var vad=vad66(rms,peakRef),th=vad.th,pauses=[],run=-1;
 var sm67=speechMask67(rms,th);
 for(var k=0;k<=nw;k++){
  var quiet=k<nw&&!sm67.mask[k];
  if(quiet&&run<0)run=k;
  if(!quiet&&run>=0){
   var st=run*0.04,en=k*0.04;
   if(en-st>=0.28&&st>=0.3&&en<=buf.duration-0.3)
    pauses.push({start:Math.round(st*100)/100,end:Math.round(en*100)/100,
     mid:Math.round((st+en)/2*100)/100});
   run=-1}}
 return {pauses:pauses,peak:peak,peakRef:Math.round(peakRef*1000)/1000,total:buf.duration,noise:vad.noise,th:Math.round(th*1000)/1000,snrDb:vad.snrDb,noisy:vad.noisy,transients:sm67.transients}}
function syncPauses63(){return (async function(){
 if(!voiceBlob)return {ok:false,msg:'مفيش تعليق صوتي لسه — سجّل أو ارفع ملف الأول.'};
 var scenes=vertScenes();
 if(scenes.length<2)return {ok:false,msg:'محتاجين مشهدين على الأقل — حوّل السكربت لمشاهد الأول.'};
 var AC=window.AudioContext||window.webkitAudioContext;
 var ctx=new AC();var ab=await voiceBlob.arrayBuffer();
 var buf=await ctx.decodeAudioData(ab.slice(0));ctx.close().catch(function(){});
 var det=detectPauses63(buf);
 if(det.silent)return {ok:false,msg:'التعليق ساكت تقريبًا — سجّل من جديد بصوت أوضح، والمدد زي ما هي.'};
 var total=buf.duration;
 if(!det.pauses.length){
  var fb=fitDurations61();
  return {ok:fb.ok,pauses:0,anchored:0,fallback:true,total:Math.round(total*10)/10,
   durs:scenes.map(function(x){return x.dur}),
   msg:'ما لقيناش وقفات واضحة في تعليقك (كلام متواصل)، فضبطنا المدد بعدد الكلمات بدلها: '+fb.msg}}
 var weights=scenes.map(function(x){return Math.max(1,(x.text||'').split(/\s+/).filter(Boolean).length)});
 var wsum=weights.reduce(function(a,b){return a+b},0);
 var ideal=[],acc=0;
 for(var i=0;i<scenes.length-1;i++){acc+=weights[i];ideal.push(total*acc/wsum)}
 var tol=Math.max(1.8,0.55*(total/scenes.length));
 var used={},bounds=new Array(scenes.length-1).fill(null),anchored=0,prev=0;
 for(var b=0;b<bounds.length;b++){
  var best=-1,bestDiff=1e9;
  det.pauses.forEach(function(pz,pi){
   if(used[pi])return;
   if(pz.mid<prev+1.2||pz.mid>total-1.2*(scenes.length-1-b))return;
   if(pz.mid-prev>15)return;
   var diff=Math.abs(pz.mid-ideal[b]);
   if(diff<=tol&&diff<bestDiff){best=pi;bestDiff=diff}});
  if(best>=0){used[best]=1;bounds[b]=det.pauses[best].mid;anchored++;prev=bounds[b]}
  else prev=ideal[b]}
 /* الحدود غير المرسّاة: تناسب كلمات بين أقرب مرساة قبلها وبعدها */
 var anchors=[{at:-1,t:0,w:0}];
 bounds.forEach(function(v,i){if(v!=null){
  var wa=0;for(var j=0;j<=i;j++)wa+=weights[j];
  anchors.push({at:i,t:v,w:wa})}});
 anchors.push({at:scenes.length-1,t:total,w:wsum});
 for(var a=0;a<anchors.length-1;a++){
  var A=anchors[a],B=anchors[a+1];
  for(var m=A.at+1;m<B.at;m++){
   var wm=0;for(var q=0;q<=m;q++)wm+=weights[q];
   bounds[m]=A.t+(B.t-A.t)*((wm-A.w)/Math.max(1,B.w-A.w))}}
 /* جولة 66: حدّ مستنتج بالتناسب قد يقع وسط كلام شغال (كشفها
    محاكاة الصوت المشوّش) — أسنده لأقرب حافة وقفة حقيقية إن
    كانت قريبة وتحفظ حدّ 1.2ث للمشهدين حوله. */
 for(var sb=0;sb<bounds.length;sb++){
  var bt=bounds[sb];if(bt==null)continue;
  var inPause=det.pauses.some(function(pz){return bt>=pz.start&&bt<=pz.end});
  if(inPause)continue;
  var lo=(sb>0?bounds[sb-1]:0)+1.2,
      hi=(sb<bounds.length-1?bounds[sb+1]:total)-1.2;
  var edge=null,ed=1e9;
  det.pauses.forEach(function(pz){[pz.start,pz.end].forEach(function(e){
   if(e>=lo&&e<=hi&&Math.abs(e-bt)<ed){ed=Math.abs(e-bt);edge=e}})});
  if(edge!=null&&ed<=1.2)bounds[sb]=edge}
 var pts=[0].concat(bounds,[total]),durs=[];
 for(var d2=0;d2<scenes.length;d2++)durs.push(pts[d2+1]-pts[d2]);
 /* حدود أمان: مشهد 1.2-15ث مع إعادة توزيع الفرق، كما في 61 */
 for(var pass=0;pass<4;pass++){var tot=0;
  durs=durs.map(function(x){x=Math.max(1.2,Math.min(15,x));tot+=x;return x});
  var diff2=total-tot;if(Math.abs(diff2)<0.05)break;
  var room=durs.map(function(x){return diff2>0?15-x:x-1.2});
  var rsum=room.reduce(function(x,y){return x+Math.max(0,y)},0);if(rsum<=0)break;
  durs=durs.map(function(x,ix){return x+diff2*Math.max(0,room[ix])/rsum})}
 var t=0;
 scenes.forEach(function(sc,ix){
  sc.dur=Math.round(durs[ix]*10)/10;sc.start=Math.round(t*10)/10;t+=sc.dur;
  var cur=sanitizeDir(dirStore[dirKey(sc)])||{};cur.dur=sc.dur;
  delete dirStore[dirKey(sc)];dirStore[dirKey(sc)]=sanitizeDir(cur)});
 var saved63=saveDirector();
 try{renderDirector()}catch(e){}
 var outBounds=[],runT=0;
 scenes.forEach(function(sc,ix){runT+=sc.dur;
  if(ix<scenes.length-1)outBounds.push(Math.round(runT*10)/10)});
 $('mgScenesOut').textContent=scenes.map(function(sc,ix){
   return 'مشهد '+sc.i+' · '+fmtT(sc.start)+' · '+sc.dur+'ث'+
    (ix<scenes.length-1&&bounds[ix]!=null&&Math.abs(outBounds[ix]-bounds[ix])<0.35?' 🎙️ يقطع عند وقفتك':'')+
    ' — '+sc.text}).join('\n')+
  '\nالإجمالي: '+(Math.round(t*10)/10).toFixed(1)+' ثانية — '+anchored+' من '+
  (scenes.length-1)+' حدود مشاهد على وقفات صوتك الحقيقية 🎙️';
 return {ok:true,pauses:det.pauses.length,anchored:anchored,fallback:false,
  boundaries:outBounds,pauseMids:det.pauses.map(function(pz){return pz.mid}),
  durs:scenes.map(function(x){return x.dur}),total:Math.round(t*10)/10,saved:saved63,
  msg:'اتزامنت المشاهد مع وقفات صوتك 🎙️ '+anchored+' من '+(scenes.length-1)+
   ' حدود على سكوتك الحقيقي بين الجمل، والباقي بتناسب الكلمات — '+(saved63
    ?'والمدد اتحفظت فهتفضل بعد ما تقفل وتفتح.'
    :'بس تخزين الجهاز مليان فالحفظ المحلي اترفض ⚠️ احفظ القصة في المكتبة عشان المدد تفضل جواها.')}})()}
(function buildR63(){try{
 var fit=document.querySelector('#mgFitDur61');if(!fit)return;
 var row=fit.parentElement,out=document.querySelector('#mgVoiceOut61');
 var b=document.createElement('button');b.className='mergeBtn2';
 b.id='mgVoicePause63';b.textContent='🎙️ زامن المشاهد مع وقفات صوتي';
 b.onclick=function(){out.textContent='بنسمّع وقفاتك…';
  syncPauses63().then(function(r){out.textContent=r.msg;if(r.ok)voiceOut(r.msg)})
   .catch(function(){out.textContent='تعذر سماع الوقفات في المتصفح ده — المدد زي ما هي.'})};
 row.appendChild(b);
}catch(e){}})();

/* ===== جولة 65: مزامنة الصوت لكل مشهد =====
   فحص r64 طابق إجمالي الصوت مع إجمالي المشاهد فقط، فحدّ مشهد
   قد يقطع وسط جملة والمجموع سليم. الآن نسمع التعليق نفسه
   (نوافذ RMS ‏40ms ككشف وقفات r63): لكل حدّ مشهد أقرب وقفة
   حقيقية وبُعدها عنه وهل الكلام شغال على جانبيه (قطع وسط
   الكلام)، ولكل مشهد نسبة الكلام فيه وأطول سكوت داخلي —
   فيظهر المشهد الصامت والسكوت الميت داخل المشهد. الإصلاح
   بضغطة يرسّي الحدود على الوقفات (آلية r63) ويعرض قبل/بعد
   بالأرقام، بلا ادعاء إن لم توجد وقفات. حفظ حرّك لا يُمس. */
var BOUND_TOL65=0.6;
function analyzeVoice65(buf,scenesIn){
 var scenes=scenesIn||lastScenes||[];
 var sr=buf.sampleRate,ch=buf.numberOfChannels,len=buf.length;
 var win=Math.max(1,Math.round(sr*0.04)),nw=Math.floor(len/win);
 var rms=new Float32Array(Math.max(0,nw)),peak=0;
 for(var w=0;w<nw;w++){var sum=0,cnt=0;
  for(var c=0;c<ch;c++){var d=buf.getChannelData(c);
   for(var i=w*win;i<(w+1)*win;i+=2){sum+=d[i]*d[i];cnt++}}
  rms[w]=Math.sqrt(sum/Math.max(1,cnt));if(rms[w]>peak)peak=rms[w]}
 var det=detectPauses63(buf);
 var peakRef=robustPeak69(rms);
 var vad=vad66(rms,peakRef),th=vad.th;
 var sm67=speechMask67(rms,th);
 function activeAt(t){var k=Math.floor(t/0.04);
  return k>=0&&k<nw&&!!sm67.mask[k]}
 function speechNear(t,span){for(var x=t-span;x<=t+span;x+=0.04)
  if(activeAt(x))return true;return false}
 var bounds=[],acc=0;
 scenes.forEach(function(sc,idx){acc+=+sc.dur||0;
  if(idx<scenes.length-1)bounds.push(Math.round(acc*100)/100)});
 var boundInfo=bounds.map(function(bt,idx){
  var best=null,bd=1e9;
  det.pauses.forEach(function(pz){var dd=Math.abs(pz.mid-bt);
   if(dd<bd){bd=dd;best=pz}});
  var aligned=!!best&&bd<=BOUND_TOL65;
  var cuts=!aligned&&speechNear(bt-0.2,0.16)&&speechNear(bt+0.2,0.16);
  return {afterScene:idx+1,at:bt,pauseMid:best?best.mid:null,
   offset:best?Math.round((best.mid-bt)*100)/100:null,
   aligned:aligned,cutsSpeech:cuts}});
 var start=0;
 var sceneInfo=scenes.map(function(sc,idx){
  var dur=+sc.dur||0,en=start+dur;
  var k0=Math.max(0,Math.floor(start/0.04)),
      k1=Math.min(nw,Math.ceil(en/0.04)),act=0,tot=0;
  var run=0,longest=0;
  for(var k=k0;k<k1;k++){tot++;
   if(sm67.mask[k]){act++;run=0}else{run++;if(run>longest)longest=run}}
  var ratio=tot?act/tot:0;
  var info={scene:idx+1,start:Math.round(start*100)/100,
   end:Math.round(en*100)/100,dur:Math.round(dur*10)/10,
   speechRatio:Math.round(ratio*100)/100,
   longestSilence:Math.round(longest*0.04*100)/100,
   silent:ratio<0.08&&dur>=1.2,
   deadAir:longest*0.04>=1.6&&ratio>=0.08};
  start=en;return info});
 var issues=[];
 boundInfo.forEach(function(b){if(b.cutsSpeech)
  issues.push('حدّ بعد مشهد '+b.afterScene+' يقطع وسط الكلام')});
 sceneInfo.forEach(function(s){
  if(s.silent)issues.push('مشهد '+s.scene+' صامت في تعليقك');
  else if(s.deadAir)issues.push('سكوت طويل داخل مشهد '+s.scene)});
 return {ok:true,silent:peak<0.01,peak:Math.round(peak*1000)/1000,
  peakRef:Math.round(peakRef*1000)/1000,
  noise:vad.noise,th:Math.round(th*1000)/1000,snrDb:vad.snrDb,noisy:vad.noisy,
  transients:sm67.transients,
  voiceDur:Math.round(buf.duration*100)/100,
  total:Math.round(acc*10)/10,pauses:det.pauses,
  boundaries:boundInfo,scenes:sceneInfo,issues:issues,
  aligned:boundInfo.filter(function(b){return b.aligned}).length}}
function voiceSyncMsg65(a){
 var lines=['🎧 مزامنة الصوت لكل مشهد — تعليقك '+a.voiceDur+'ث والمشاهد '+
  a.total+'ث، وقفات مكتشفة: '+a.pauses.length+'.'];
 if(a.transients&&a.transients.length)lines.push('💥 تجاهلنا '+
  a.transients.length+' صوت مفاجئ قصير في التسجيل (عند '+
  a.transients.map(function(t){return t.at+'ث'}).join('، ')+
  ') — خبط أو كلاكس أو خبط ميكروفون، ما اتحسبش كلامًا ولا كسر الوقفات، '+
  'بس هو مسموع في التصدير فالأفضل تعيد التسجيل لو تقدر.');
 if(a.peakRef>0.01&&a.peak>=a.peakRef*2.5)lines.push('🔊 في صوت أعلى بكتير من مستوى كلامك في التسجيل (قمته '+
  Math.round(a.peak*100)+'٪ وكلامك حوالين '+Math.round(a.peakRef*100)+
  '٪) — خبطة أو صرخة قصيرة غالبًا. حسبنا عتبة الكلام على مستوى صوتك إنت مش على الخبطة، فالمزامنة سليمة، بس الصوت ده مسموع في التصدير.');
 if(a.noisy)lines.push('🔊 في ضوضاء خلفية في التسجيل (أرضيتها '+
  Math.round(a.noise*100)+'٪ من الصوت الكامل، وضوح الكلام فوقها ~'+a.snrDb+
  ' ديسيبل) — رفعنا عتبة كشف الكلام فوقها فالوقفات والمشاهد الصامتة اتحسبت صح، '+
  'بس تسجيل أهدى هيبقى أنضف في التصدير.');
 a.scenes.forEach(function(s){
  lines.push((s.silent?'⚠️ ':s.deadAir?'⚠️ ':'✅ ')+'مشهد '+s.scene+
   ' ('+s.start+'–'+s.end+'ث): كلام '+Math.round(s.speechRatio*100)+
   '٪ من مدته، أطول سكوت داخلي '+s.longestSilence+'ث'+
   (s.silent?' — المشهد ده صامت في تعليقك: إما قصّر مدته أو أعد التسجيل.'
    :s.deadAir?' — سكوت ميت طويل جوه المشهد هيطفّش المشاهد.'
    :'.'))});
 a.boundaries.forEach(function(b){
  lines.push(b.aligned?'✅ حدّ بعد مشهد '+b.afterScene+' عند '+b.at+
    'ث يقطع عند وقفتك ('+b.pauseMid+'ث).'
   :b.cutsSpeech?'⚠️ حدّ بعد مشهد '+b.afterScene+' عند '+b.at+
    'ث يقطع وسط كلامك'+(b.pauseMid!=null?' — أقرب وقفة عند '+
     b.pauseMid+'ث (فرق '+Math.abs(b.offset)+'ث)':' ولا وقفة قريبة')+
    '. دوس «🎯 صلّح حدود المشاهد على وقفاتي».'
   :'ℹ️ حدّ بعد مشهد '+b.afterScene+' عند '+b.at+
    'ث لا يقطع كلامًا شغالًا، لكنه ليس على وقفة مكتشفة'+
    (b.pauseMid!=null?' (أقرب وقفة '+b.pauseMid+'ث)':'')+'.')});
 lines.push(a.issues.length?'⛔ '+a.issues.length+' مشكلة مزامنة: '+
   a.issues.join('؛ ')+'.'
  :'✅ كل حدود المشاهد لا تقطع كلامًا، ولا مشهد صامتًا أو سكوتًا ميتًا طويلًا.');
 return lines.join('\n')}
function decodeVoice65(){return (async function(){
 var AC=window.AudioContext||window.webkitAudioContext;
 var ctx=new AC();var ab=await voiceBlob.arrayBuffer();
 var buf=await ctx.decodeAudioData(ab.slice(0));
 ctx.close().catch(function(){});return buf})()}
function voiceSyncReport65(){return (async function(){
 if(!voiceBlob)return {ok:false,msg:'مفيش تعليق صوتي لسه — سجّل أو ارفع تعليقك الأول وبعدين افحص مزامنة كل مشهد.'};
 if(!lastScenes.length)return {ok:false,msg:'لا مشاهد بعد — جهّز القصة الأول وبعدين افحص مزامنة الصوت.'};
 var buf=await decodeVoice65(),a=analyzeVoice65(buf);
 if(a.silent)return {ok:false,analysis:a,
  msg:'التعليق ساكت تقريبًا — سجّل من جديد بصوت أوضح، وبعدين افحص المزامنة.'};
 a.msg=voiceSyncMsg65(a);return a})()}
function fixVoiceSync65(){return (async function(){
 var before=await voiceSyncReport65();
 if(!before.ok)return before;
 var r=await syncPauses63();
 var after=await voiceSyncReport65();
 var lines=['🎯 إصلاح حدود المشاهد على وقفاتك:',
  'قبل: '+before.issues.length+' مشكلة مزامنة، '+
   before.aligned+' من '+before.boundaries.length+' حدود على وقفاتك.',
  r.msg];
 if(after.ok)lines.push('بعد: '+after.issues.length+' مشكلة مزامنة، '+
  after.aligned+' من '+after.boundaries.length+' حدود على وقفاتك.'+
  (after.issues.length?' اللي باقي: '+after.issues.join('؛ ')+
   ' — ده محتاج يدك (قصّر مدة أو أعد تسجيل جزء).'
   :' الحدود دلوقتي نضيفة 🎧'));
 return {ok:!!r.ok,before:before,after:after,sync:r,
  msg:lines.join('\n')}})()}
syncBtn65.onclick=function(){packOut.textContent='بنسمّع تعليقك مشهدًا مشهدًا…';
 voiceSyncReport65().then(function(r){packOut.textContent=r.msg})
  .catch(function(){packOut.textContent='تعذر سماع التعليق في المتصفح ده — جرّب ترفع الملف من جديد.'})};
fixSyncBtn65.onclick=function(){packOut.textContent='بنصلّح الحدود على وقفاتك…';
 fixVoiceSync65().then(function(r){packOut.textContent=r.msg})
  .catch(function(){packOut.textContent='تعذر إصلاح الحدود في المتصفح ده — المدد زي ما هي.'})};

/* ===== جولة 68: تنقّل أقسام لاصق + بوابة جاهزية واحدة =====
   مركز الدمج صار ٨ أقسام طويلة والتمرير وحده متعب على الموبايل:
   شريط شرائح لاصق أعلى البطاقة يقفز لكل قسم (أهداف ≥44).
   وبوابة جاهزية تجمع في حكم واحد ما كان متفرقًا: فحص ما قبل
   التصدير r64 + فحص الاحتفاظ r41 + وجود التعليق ومطابقته +
   مساحة التخزين، بدرجة من ١٠٠ وخطوة تالية واحدة واضحة وزر
   يقفز لمكان إصلاحها. كل النصوص textContent (تعقيم كامل). */
function readiness68(){return (async function(){
 var sc=lastScenes||[];
 if(!sc.length)return {ok:false,score:0,ready:false,
  msg:'⚠️ لا مشاهد بعد — حوّل السكربت لمشاهد أو اختر قالبًا عموديًا الأول، وبعدين دوس بوابة الجاهزية.'};
 var pre=preflight64(),aud=vertAudit41();
 var inv=null;try{inv=await cacheInventory61()}catch(e){}
 var parts=[],score=0;
 var prePts=pre.ready?40:Math.max(0,40-15*(pre.issues||0));
 score+=prePts;parts.push((pre.ready?'✅':'⛔')+' فحص التصدير (سطوع/قراءة/صوت): '+prePts+'/40'+
  (pre.ready?'':' — '+pre.issueList.join('؛ ')));
 var audPts=Math.round(aud.score*0.4);score+=audPts;
 var weak=aud.checks.filter(function(c){return !c.ok});
 parts.push((weak.length?'⚠️':'✅')+' احتفاظ القصة: '+audPts+'/40 (فحص '+aud.score+'/100)'+
  (weak.length?' — أضعفها: '+weak[0].label+'. الإصلاح: '+weak[0].fix:''));
 var voice=(typeof voiceDur==='number'&&voiceDur>0)?voiceDur:0;
 var total=sc.reduce(function(a,s){return a+(+s.dur||0)},0);
 var vPts=!voice?10:(Math.abs(voice-total)<=1?20:5);score+=vPts;
 parts.push((!voice?'ℹ️':vPts===20?'✅':'⚠️')+' التعليق الصوتي: '+vPts+'/20 — '+
  (!voice?'بلا تعليق (موسيقى وكابشن بس).':
   'صوتك '+voice.toFixed(1)+'ث والمشاهد '+total.toFixed(1)+'ث.'));
 if(inv&&inv.estimate&&inv.estimate.quota){
  var free=inv.estimate.quota-inv.estimate.usage;
  parts.push('💾 التخزين: متاح '+fmtMB61(free)+' — '+
   (free<50*1024*1024?'ضيّق، امسح صور المكتبة من قسم ٦ قبل تصدير كبير ⚠️':'مريح للتصدير ✅'));}
 var ready=pre.ready&&score>=85;
 var next=ready?'جاهز للنشر 🎬 صدّر من قسم ٢ب وبعدين حزمة النشر.':
  (!pre.ready?'الخطوة التالية: صلّح مشاكل فحص التصدير فوق ثم أعد البوابة.':
   weak.length?'الخطوة التالية: '+weak[0].fix:'الخطوة التالية: راجع التعليق الصوتي في قسم ٧.');
 return {ok:true,score:score,ready:ready,preflight:pre,audit:aud.score,
  msg:'🚦 بوابة الجاهزية: '+score+'/100 — '+(ready?'جاهز ✅':'لسه مش جاهز')+'\n'+
   parts.join('\n')+'\n'+next}})()}
(function buildR68(){try{
 var card=document.querySelector('.mergeCard');if(!card)return;
 function el68(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;
  if(txt!=null)e.textContent=txt;return e}
 var h=el68('h3',null,'٨) بوابة الجاهزية — حكم واحد قبل النشر');card.appendChild(h);
 card.appendChild(el68('p',null,'بدل ما تلف على الفحوص: دوس واحد يجمع فحص التصدير واحتفاظ القصة والتعليق والتخزين في درجة من ١٠٠ وخطوة تالية واحدة.'));
 var row=el68('div','mergeRow');
 var b=el68('button','mergeBtn2','🚦 افحص جاهزية النشر');b.id='mgReady68';
 row.appendChild(b);card.appendChild(row);
 var out=el68('div','mergeOut','جهّز مشاهدك ودوس «افحص جاهزية النشر».');out.id='mgReadyOut68';
 out.setAttribute('role','status');card.appendChild(out);
 b.onclick=function(){out.textContent='بنفحص كل حاجة…';
  readiness68().then(function(r){out.textContent=r.msg})
   .catch(function(){out.textContent='تعذر الفحص في المتصفح ده — جرّب فحص ما قبل التصدير في حزمة النشر.'})};
 /* شريط تنقّل لاصق: شرائح لكل عنوان قسم */
 var heads=[].slice.call(card.querySelectorAll('h3'));
 if(heads.length>2&&!document.getElementById('mgNav68')){
  var nav=el68('nav',null);nav.id='mgNav68';
  nav.setAttribute('aria-label','أقسام مركز الدمج');
  nav.style.cssText='position:sticky;top:0;z-index:5;display:flex;gap:6px;overflow-x:auto;'+
   'padding:8px 2px;background:#12162ef2;border-bottom:1px solid #2b3263;scrollbar-width:none';
  heads.forEach(function(hd,i){
   if(!hd.id)hd.id='mgSec68_'+i;
   var chip=el68('button','mergeBtn2',hd.textContent.replace(/^[٠-٩0-9]+[ب)]?\s*\)?\s*/,'').slice(0,26));
   chip.style.cssText='flex:none;min-height:44px;white-space:nowrap';
   chip.setAttribute('aria-label','اذهب لقسم: '+hd.textContent);
   chip.onclick=function(){hd.scrollIntoView({behavior:'smooth',block:'start'})};
   nav.appendChild(chip)});
  var h2=card.querySelector('h2');
  if(h2&&h2.nextSibling)card.insertBefore(nav,h2.nextSibling);
  else card.insertBefore(nav,card.firstChild);
 }
}catch(e){}})();


window.__mergeUnified={version:'2.0',bgLib:BG_LIB,setSceneDir:setSceneDir,applyDirector:applyDirector,sanitizeDir:sanitizeDir,sanitizeChoice:sanitizeChoice,choiceComplete:choiceComplete,branchPath:branchPath,branchTree:branchTree52,branchTreeText:branchTreeText52,renderBranchTree:renderBranchTree52,vertProjects:loadProjects53,saveVertProject:saveProject53,loadVertProject:loadProject53,deleteVertProject:deleteProject53,sanitizeVertProject:sanitizeProject53,duplicateVertProject:duplicateProject54,exportVertProjectText:exportProjectText54,downloadVertProject:downloadProject54,importVertProjectText:importProjectText54,exportVertLibraryText:exportLibraryText55,downloadVertLibrary:downloadLibrary55,toggleVertPin:togglePin56,renameVertProject:renameProject57,backupStatus58:backupStatus58,getBackup58:loadBackup58,getVoiceBackup59:function(){return{has:!!voiceBlob,encoded:!!voiceData59,tooBig:voiceTooBig59,savedAt:voiceSavedAt59,bytes:voiceBlob?voiceBlob.size:0}},restoreVoice59:restoreVoice59,sanitizeVoice60:sanitizeVoice60,storyVoice60:storyVoice60,getStoryVoice60:function(id){var p=loadProjects53().filter(function(x){return x.id===id})[0];return p?{known:!!p.voiceKnown60,has:!!p.voice,name:p.voice?p.voice.name:'',type:p.voice?p.voice.type:'',chars:p.voice?p.voice.data.length:0}:null},sortVertProjects:function(){return sortProjects56(loadProjects53()).map(function(p){return p.name})},getVertSort:function(){return projSort56.value},setVertSort:function(v){projSort56.value=(v==='name'||v==='scenes')?v:'recent';projSort56.onchange();return projSort56.value},searchVertProjects:function(q){var n=normSearch55(q);return loadProjects53().filter(function(p){return !n||normSearch55(p.name).indexOf(n)>=0}).map(function(p){return p.name})},uniqueProjectName:uniqueProjectName54,projectsKey53:PROJECTS_KEY53,getChoicePickCount:function(){return choicePickCount},getDirScene:function(){return dirScene},setDirScene:function(i){dirScene=Math.max(0,Math.min(lastScenes.length-1,i|0));renderDirector()},getScenes:function(){return lastScenes},vertTemplates:V_TEMPLATES.map(function(t){return t[0]}),vertAudit:vertAudit41,vertPackText:vertPackText41,suggestHook:suggestHook41,autoFixRetention:autoFixRetention43,undoRetentionFix:undoRetentionFix43,shortCaption:shortCaption43,vertPoseFor:vertPoseFor,playPoseAB:playPoseAB,getJoint:function(){return joint},
 getPoseAB:function(){return{poseA:poseA,poseB:poseB,jointChar:jointChar,expr:expr}},
 captionWordAt:captionWordAt,vertExportSize:function(){var q=exportSize48();return[q.w,q.h]},exportQualities:EXPORT_Q48.map(function(q){return q.id}),getExportQ:function(){var q=exportSize48();return{id:q.id,w:q.w,h:q.h,bps:q.bps}},setExportQ:setExportQ48,sanitizeExportQ:sanitizeExportQ48,
 getLastVertExport:function(){return lastVertExport},getVertRun:function(){return{active:vertRun49.active,exporting:vertRun49.exporting,pct:vertRun49.pct,cancelled:vertRun49.cancelled}},stopVert:stopVert49,progressPct:progressPct49,saveScript:saveScript50,restoreScript:restoreScript50,sanitizeScript:sanitizeScript50,scriptKey:SCRIPT_KEY50,setVoice:setVoice,getVoice:function(){return{name:voiceName,dur:voiceDur,has:!!voiceBlob,env:voiceEnv?voiceEnv.length:0,spec:voiceSpec?voiceSpec.length:0}},voiceLevelAt:voiceLevelAt,voiceShapeAt:voiceShapeAt,computeVoiceSpec:computeVoiceSpec,drawTalkMouth:drawTalkMouth,mouthShapeAt:mouthShapeAt,setVertHero:setVertHero,getVertHero:function(){return vertHero},heroIds:Object.keys(HEROES),speakScenes:speakScenes,
 drawVert:drawVert,drawSceneFrame:drawSceneFrame,heroAliveAngles:heroAliveAngles,drawHeroAlive:drawHeroAlive,blinkPhase:blinkPhase,drawBlink:drawBlink,gazeAt:gazeAt,drawGaze:drawGaze,smileAt:smileAt,drawSmile:drawSmile,squashAt:squashAt,contactShadowAt:contactShadowAt,drawContactShadow:drawContactShadow,dustAt:dustAt,drawDust:drawDust,leanAt:leanAt,secondaryAt:secondaryAt,emotionAt:emotionAt,drawEmotion:drawEmotion,gestures:GESTURES.map(function(x){return x[0]}),gestureFor:gestureFor44,gestureAt:gestureAt44,drawGesture:drawGesture44,drawHand:drawHand44,armAt:armAt45,drawArm:drawArm45,sleeveColor:sleeveColor46,armSides:armSides51,heroNoArm:heroNoArm51,loadArt:loadArt47,artState:function(f){var im=vImgs[f];return im?{complete:!!im.complete,w:im.naturalWidth||0}:{absent:true,retries:_artRetry47[f]||0}},dominantColor:dominantColor46,shade:shade46,beatAt:beatAt,drawBeatRing:drawBeatRing,getBeatSync:function(){return vertBeatSync},setBeatSync:setBeatSync,heroAnchors:function(){var o={};Object.keys(HEROES).forEach(function(k){o[k]={mouth:HEROES[k].mouth,eyes:HEROES[k].eyes,poses:HEROES[k].poses}});return o},heroAnchor:heroAnchor,heroPoseAnchor:function(id,pose){return heroAnchor(HEROES[id],pose)},runVert:runVert,getSfx:function(){return vertSfx},setSfx:setSfx,playSfx:playSfx,musicStyles:MUSIC_STYLES.map(function(x){return x[0]}),getMusic:function(){return{style:vertMusic.style,vol:vertMusic.vol}},setMusic:setMusic,sanitizeMusic:sanitizeMusic,playMusic:playMusic,playStoryMusic:playStoryMusic,musicOv:MUSIC_OV.map(function(x){return x[0]}),cleanAltDur:cleanAltDur,captionStyles:CAPTION_STYLES.map(function(x){return x[0]}),getCaption:function(){return{style:vertCaption.style,size:vertCaption.size,pos:vertCaption.pos,karaoke:vertCaption.karaoke}},setCaption:setCaption,sanitizeCaption:sanitizeCaption,scriptScenes:scriptScenes,harrekKeys:harrekKeys,drawSprite:drawSprite,drawJoint:drawJoint,drawFx:drawFx,r61:{artPref:artPref61,setArtPref:setArtPref61,sanitizeArtPref:sanitizeArtPref61,cacheInventory:cacheInventory61,clearArtCache:clearArtCache61,normalizeVoice:normalizeVoice61,fitDurations:fitDurations61,hooks:hooks61,fmtMB:fmtMB61},r62:{compactVoice:compactVoice62,compactBuffer:compactBuffer62,encodeMulaw:encodeMulaw62,storyVoiceMax:STORY_VOICE_MAX60},r63:{syncPauses:syncPauses63,detectPauses:detectPauses63},r64:{preflight:preflight64,fixReadingSpeed:fixReadingSpeed64,firstFrameLuminance:firstFrameLuminance64,readCps:READ_CPS64,lumMin:LUM_MIN64},r65:{analyze:analyzeVoice65,report:voiceSyncReport65,fix:fixVoiceSync65,boundTol:BOUND_TOL65},r66:{vad:vad66,detect:detectPauses63},r67:{mask:speechMask67},r70:{robustSamplePeak:robustSamplePeak70,softLimit:softLimit70},r71:{encodeOpus:encodeOpus71,oggCrc:oggCrc71},r72:{rumbleRatio:rumbleRatio72,micConstraints:function(){return JSON.parse(JSON.stringify(MIC72))},micStream:micStream72,voiceBlob:function(){return voiceBlob}},r73:{decodeVoice:decodeVoice73,voiceCached:function(){return !!(voiceBuf73&&voiceBufBlob73===voiceBlob)},lastVoiceStart:function(){return lastVoiceStart73},playVoiceInto:playVoiceInto,audioBitrate:192000},r74:{voiceMax:VOICE_MAX74,voiceDurMax:VOICE_DUR_MAX74,voicePending:function(){return !!voicePending74},audioState:function(){return vertActx74?vertActx74.state:lastAudioState74},audioCtx:function(){return vertActx74},ensureAudio:vertAudio74},r75:{state:function(){return{phase:rec75.phase,elapsed:+rec75.elapsed.toFixed(2),bytes:rec75.bytes,level:+rec75.level.toFixed(4),peak:+rec75.peak.toFixed(4),heard:rec75.heard,warnedSilent:rec75.warnedSilent,reason:rec75.reason,paused:rec75.paused,pauseCount:rec75.pauseCount,pausedTotal:+(rec75.pausedTotal/1000).toFixed(2)}},limits:function(){return{maxSec:recLim75.maxSec,maxBytes:recLim75.maxBytes,silentWarnSec:recLim75.silentWarnSec}},setLimits:function(o){if(o&&o.maxSec>0)recLim75.maxSec=o.maxSec;if(o&&o.maxBytes>0)recLim75.maxBytes=o.maxBytes;if(o&&o.silentWarnSec>0)recLim75.silentWarnSec=o.silentWarnSec;if(o&&o.maxPauseSec>0)recLim75.maxPauseSec=o.maxPauseSec;return recLim75},fmt:fmtRec75},r76:{toggle:recPause76,paused:function(){return rec75.paused},elapsed:recElapsed76},r77:{trim:trimVoice77,undo:trimUndoDo77,canUndo:function(){return !!(trimUndo77&&voiceBlob===trimUndo77.trimmedBlob)}},r78:{speed:speedVoice78,undo:speedUndoDo78,canUndo:function(){return !!(speedUndo78&&voiceBlob===speedUndo78.newBlob)},wsola:wsola78},r79:{pitch:pitchVoice79,undo:pitchUndoDo79,canUndo:function(){return !!(pitchUndo79&&voiceBlob===pitchUndo79.newBlob)},shift:pitchShift79},r80:{clean:cleanVoice80,undo:cleanUndoDo80,canUndo:function(){return !!(cleanUndo80&&voiceBlob===cleanUndo80.newBlob)},analyze:analyzeClean80},r81:{echo:echoVoice81,undo:echoUndoDo81,canUndo:function(){return !!(echoUndo81&&voiceBlob===echoUndo81.newBlob)},process:echoProcess81,presets:Object.keys(ECHO81)},r82:{fx:fxVoice82,undo:fxUndoDo82,canUndo:function(){return !!(fxUndo82&&voiceBlob===fxUndo82.newBlob)},process:fxProcess82,presets:Object.keys(FX82)},r83:{fade:fadeVoice83,undo:fadeUndoDo83,canUndo:function(){return !!(fadeUndo83&&voiceBlob===fadeUndo83.newBlob)},process:fadeProcess83,presets:Object.keys(FADE83)},r85:{cues:captionCues85,srt:buildSrt85,vtt:buildVtt85,chunks:cueChunks85,wrap:cueWrap85,limits:CUE85},r86:{ass:buildAss86,karaoke:assKaraoke86,time:assTime86,esc:assEsc86},r87:{parse:parseCaptions87,apply:applyCaptions87,undo:capImportUndoDo87,canUndo:function(){return !!capImportUndo87},time:capTime87,text:capText87},r88:{shift:shiftCaptions88,undo:capShiftUndoDo88,canUndo:function(){return !!capShiftUndo88}},r89:{scale:scaleCaptions89,set:setCapRate89,fit:fitCapRate89,undo:capRateUndoDo89,canUndo:function(){return !!capRateUndo89}},r90:{audit:captionAudit90,check:auditCaptions90,fix:fixCaptionReading90,undo:capReadUndoDo90,canUndo:function(){return !!capReadUndo90},limit:CAP_CPS90,minDur:CAP_MIN90},r91:{curve:duckCurve91,factorAt:duckFactorAt91,set:setDuck91,get:function(){return vertDuck91}},r92:{ease:camEase92,at:camAt92},r93:{list:AMBIENT93.map(function(x){return x[0]}),at:ambAt93,draw:drawAmbient93,counts:AMB_COUNT93},r94:{list:GRADES94.map(function(x){return x[0]}),at:gradeAt94,draw:drawGrade94},r95:{list:FRAMES95.map(function(x){return x[0]}),at:frameAt95},r96:{list:ENTER96.map(function(x){return x[0]}),at:enterAt96},r97:{list:EXIT97.map(function(x){return x[0]}),at:exitAt97},r98:{farewell:farewellAt98},r99:{greet:greetAt99},r100:{celebrate:celebrateAt100},r101:{surprise:surpriseAt101},r102:{sad:sadAt102},r103:{think:thinkAt103},r104:{angry:angryAt104},r106:{fear:fearAt106},r107:{love:loveAt107},r108:{laugh:laughAt108},r109:{yawn:yawnAt109},r110:{cry:cryAt110},r111:{win:winAt111},r112:{shrug:shrugAt112},r113:{dua:duaAt113},r115:{salam:salamAt115},r116:{stop:stopAt116},r117:{beckon:beckonAt117},r118:{self:selfAt118},r119:{listen:listenAt119},r120:{ok:okAt120},r121:{letsgo:letsgoAt121},r122:{nono:nonoAt122},r123:{idea:ideaAt123},r125:{hug:hugAt125},r126:{sorry:sorryAt126},r127:{please:pleaseAt127},r128:{bravo:bravoAt128},r129:{calm:calmAt129},r130:{whisper:whisperAt130},r131:{warn:warnAt131},r132:{wait:waitAt132},r133:{count:countAt133},r135:{focus:focusAt135},r136:{sleep:sleepAt136},r137:{strong:strongAt137},r138:{cold:coldAt138},r139:{thirsty:thirstyAt139},r140:{hungry:hungryAt140},r141:{sick:sickAt141},r142:{tired:tiredAt142},r143:{hot:hotAt143},r144:{sleepy:sleepyAt144},r146:{makeup:makeupAt146},r147:{dance:danceAt147},r148:{read:readAt148},r149:{ball:ballAt149},r153:{paint:paintAt153},r154:{wash:washAt154},r155:{eat:eatAt155},r156:{wake:wakeAt156},r157:{brush:brushAt157},r158:{dress:dressAt158},r159:{bag:bagAt159},r160:{bus:busAt160},r161:{school:schoolAt161},r162:{raise:raiseAt162},r164:{write:writeAt164},r165:{recess:recessAt165},r166:{home:homeAt166},r167:{dinner:dinnerAt167},r168:{story:storyAt168},r169:{pajama:pajamaAt169},r170:{lights:lightsAt170},r171:{eyes:eyesAt171},r172:{openeyes:openeyesAt172},r173:{facewash:facewashAt173},r174:{hair:hairAt174},r175:{shoes:shoesAt175},r176:{door:doorAt176},r177:{walk:walkAt177},r178:{cross:crossAt178},r179:{queue:queueAt179},r180:{hangbag:hangbagAt180},r181:{sit:sitAt181},r182:{notebook:notebookAt182},r183:{lesson:lessonAt183},r184:{review:reviewAt184},r185:{solve:solveAt185},r186:{openbook:openbookAt186},r187:{closebook:closebookAt187},r188:{packbook:packbookAt188},r189:{wearbag:wearbagAt189},r190:{closedoor:closedoorAt190},r191:{closewindow:closewindowAt191},r192:{eraseboard:eraseboardAt192},r193:{distribute:distributeAt193},r194:{collect:collectAt194},r195:{openbag:openbagAt195},r196:{closebag:closebagAt196},r197:{leaveclass:leaveclassAt197},r198:{waitfriend:waitfriendAt198},r199:{holdhand:holdhandAt199},r200:{greetfriend:greetfriendAt200},r201:{playfriend:playfriendAt201},r202:{laughfriend:laughfriendAt202},r203:{encouragefriend:encouragefriendAt203},r204:{helpfriend:helpfriendAt204},r205:{sharefriend:sharefriendAt205},r206:{listenfriend:listenfriendAt206},r207:{apologizefriend:apologizefriendAt207},r208:{farewellfriend:farewellfriendAt208},r209:{reconcilefriend:reconcilefriendAt209},r210:{visitfriend:visitfriendAt210},r211:{thankfriend:thankfriendAt211},r212:{celebratefriend:celebratefriendAt212},r213:{surprisefriend:surprisefriendAt213},r214:{singfriend:singfriendAt214},r215:{drawfriend:drawfriendAt215},r216:{readfriend:readfriendAt216},r217:{cookfriend:cookfriendAt217},r218:{plantfriend:plantfriendAt218},r219:{studyfriend:studyfriendAt219},r220:{bikefriend:bikefriendAt220},r221:{swimfriend:swimfriendAt221},r222:{chessfriend:chessfriendAt222},r223:{dominofriend:dominofriendAt223},r224:{puzzlefriend:puzzlefriendAt224},r225:{moviefriend:moviefriendAt225},r226:{fishingfriend:fishingfriendAt226},r227:{kitefriend:kitefriendAt227},r228:{blocksfriend:blocksfriendAt228},r229:{sandfriend:sandfriendAt229},r230:{hidefriend:hidefriendAt230},r231:{ropefriend:ropefriendAt231},r84:{tighten:pauseVoice84,undo:pauseUndoDo84,canUndo:function(){return !!(pauseUndo84&&voiceBlob===pauseUndo84.newBlob)},process:pauseProcess84,presets:Object.keys(PAUSE84)},r69:{robustPeak:robustPeak69},r68:{readiness:readiness68,navChips:function(){var n=document.getElementById('mgNav68');return n?n.querySelectorAll('button').length:0}}};

/* ===== جولة 105: لوحة مشاهد القصة العمودية (ستوري بورد) =====
   قبل تصدير فيديو كامل، المخرج يحتاج يرى كل مشهد في صورة واحدة:
   إطار منتصف كل مشهد بنفس رسم التصدير (drawSceneFrame) مع رقم
   المشهد ومدته وبداية كابشنه وتحذير إن كان الإطار غامقًا، في شبكة
   تُنزَّل PNG أو تُعرض داخل المركز. كل الرسم أصلي من محرك القصة
   نفسه، والنصوص تُرسم على كانفس لا innerHTML. */
function sceneLum105(cv){
 try{var c=cv.getContext('2d'),w=cv.width,h=cv.height;
  var d=c.getImageData(0,0,w,h).data,sum=0,n=0;
  for(var i=0;i<d.length;i+=16){sum+=0.2126*d[i]+0.7152*d[i+1]+0.0722*d[i+2];n++}
  return n?sum/n:0}catch(e){return -1}}
function storyboard105(scenes){
 scenes=(scenes&&scenes.length)?scenes:(lastScenes||[]);
 if(!scenes.length)return null;
 var cols=scenes.length<=2?scenes.length:(scenes.length<=6?3:4);
 var rows=Math.ceil(scenes.length/cols);
 var tw=270,th=480,pad=14,labelH=64,headH=76;
 var W=cols*tw+(cols+1)*pad,H=headH+rows*(th+labelH)+(rows+1)*pad;
 var cv=document.createElement('canvas');cv.width=W;cv.height=H;
 var c=cv.getContext('2d');
 var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1f0d38');g.addColorStop(1,'#0b0f24');
 c.fillStyle=g;c.fillRect(0,0,W,H);
 c.direction='rtl';c.textAlign='center';
 c.fillStyle='#fff';
 var total=scenes.reduce(function(a,s){return a+(+s.dur||0)},0);
 var title105='🎬 لوحة مشاهد القصة العمودية — '+scenes.length+' مشهد · '+total.toFixed(1)+' ثانية';
 var tfs=34;c.font='900 '+tfs+'px Kufi110,sans-serif';
 while(c.measureText(title105).width>W-36&&tfs>17){tfs-=2;c.font='900 '+tfs+'px Kufi110,sans-serif'}
 c.fillText(title105,W/2,48);
 var frame=document.createElement('canvas');frame.width=540;frame.height=960;
 var fc=frame.getContext('2d'),report=[];
 scenes.forEach(function(sc,i){
  var acc=0;for(var k=0;k<i;k++)acc+=(+scenes[k].dur||0);
  var local=Math.max(0.05,Math.min((+sc.dur||1)-0.05,(+sc.dur||1)/2));
  fc.clearRect(0,0,540,960);
  drawSceneFrame(fc,540,960,scenes,i,local,acc+local);
  var lum=sceneLum105(frame);
  var col=i%cols,row=Math.floor(i/cols);
  /* RTL: أول مشهد أقصى اليمين */
  var x=pad+(cols-1-col)*(tw+pad),y=headH+pad+row*(th+labelH+pad);
  c.save();
  c.beginPath();c.roundRect(x,y,tw,th,18);c.clip();
  c.drawImage(frame,x,y,tw,th);c.restore();
  c.strokeStyle=lum>=0&&lum<55?'#f87171':'#7c3aed';c.lineWidth=4;
  c.beginPath();c.roundRect(x,y,tw,th,18);c.stroke();
  c.fillStyle='#fff';c.font='800 25px Kufi110,sans-serif';c.textAlign='center';
  var cap=String(sc.capEff||sc.textEff||sc.text||'').replace(/\s+/g,' ').trim();
  c.font='600 21px Kufi110,sans-serif';
  while(cap.length>4&&c.measureText(cap+'…').width>tw-12)cap=cap.slice(0,-1);
  if(cap!==String(sc.capEff||sc.textEff||sc.text||'').replace(/\s+/g,' ').trim())cap=cap.trim()+'…';
  c.fillText('مشهد '+(i+1)+' · '+(+sc.dur||0).toFixed(1)+'ث'+(lum>=0&&lum<55?' · ⚠️ غامق':''),x+tw/2,y+th+32);
  c.fillStyle='#c4b5e8';
  c.fillText(cap||'—',x+tw/2,y+th+58);
  report.push({i:i+1,dur:+sc.dur||0,lum:Math.round(lum),dark:lum>=0&&lum<55});
 });
 return {canvas:cv,report:report,cols:cols,rows:rows,total:total};
}
(function buildR105(){try{
 var card=document.querySelector('.mergeCard');if(!card)return;
 function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;
  if(txt!=null)e.textContent=txt;return e}
 var h=el('h3',null,'٩) لوحة المشاهد — شوف القصة كلها قبل التصدير');card.appendChild(h);
 card.appendChild(el('p',null,'صورة واحدة فيها إطار منتصف كل مشهد برقمه ومدته وكابشنه، والإطار الغامق يتعلم بحد أحمر — راجع الإيقاع والهوك بصريًا قبل ما تصدّر الفيديو كله.'));
 var row=el('div','mergeRow');
 var bShow=el('button','mergeBtn2','🖼️ اعرض لوحة المشاهد');bShow.id='mgBoard105';
 var bDl=el('button','mergeBtn2','⬇️ نزّل اللوحة PNG');bDl.id='mgBoardDl105';
 row.appendChild(bShow);row.appendChild(bDl);card.appendChild(row);
 var out=el('div','mergeOut','حوّل سكربتك لمشاهد الأول، وبعدين دوس «اعرض لوحة المشاهد».');
 out.id='mgBoardOut105';out.setAttribute('role','status');card.appendChild(out);
 var holder=el('div',null);holder.id='mgBoardHolder105';card.appendChild(holder);
 function render(download){
  var r=storyboard105();
  if(!r){out.textContent='⚠️ لا مشاهد بعد — حوّل السكربت لمشاهد أو اختر قالبًا عموديًا الأول.';return null}
  holder.textContent='';
  r.canvas.style.cssText='width:100%;max-width:880px;height:auto;border-radius:16px;border:1px solid #2b3263';
  r.canvas.setAttribute('role','img');
  r.canvas.setAttribute('aria-label','لوحة مشاهد القصة العمودية: '+r.report.length+' مشهد');
  holder.appendChild(r.canvas);
  var dark=r.report.filter(function(x){return x.dark});
  out.textContent='🖼️ لوحة '+r.report.length+' مشهد ('+r.cols+'×'+r.rows+') · الإجمالي '+r.total.toFixed(1)+' ثانية.'+
   (dark.length?'\n⚠️ إطارات غامقة (سطوع أقل من ٥٥): مشهد '+dark.map(function(x){return x.i}).join('، ')+' — غيّر خلفيتها أو إضاءتها قبل التصدير.'
               :'\n✅ كل الإطارات ساطعة بما يكفي للهوك والكابشن.');
  if(download&&r.canvas.toBlob)r.canvas.toBlob(function(blob){
   if(blob)dl(blob,'anim-storyboard-9x16.png')},'image/png');
  return r;
 }
 bShow.onclick=function(){render(false)};
 bDl.onclick=function(){render(true)};
 if(window.__mergeUnified)window.__mergeUnified.r105={
  storyboard:storyboard105,render:render,sceneLum:sceneLum105};
}catch(e){}})();


/* ===== جولة 114: غلاف القصة العمودية + نص النشر =====
   آخر خطوة قبل النشر كانت ناقصة: الفيديو جاهز بلا غلاف يجذب
   العين في الشبكة وبلا نص نشر. الغلاف 1080×1920 من إطار مشهد
   يختاره المخرج بنفس رسم التصدير (drawSceneFrame) مع عنوان
   وهوك في مناطق أمان، ونص نشر (هوك + سؤال + وسوم) يُنسخ أو
   يُنزَّل. كل النصوص تُطهَّر (تحكم/اتجاه/HTML) وتُقصّ، والرسم
   على كانفس لا innerHTML. لا مفاتيح حفظ جديدة. */
function clean114(v,max){
 var s=String(v==null?'':v)
  .replace(/<[^>]*>/g,' ')
  .replace(/\bon\w+\s*=\s*\S+/gi,' ')
  .replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e\u2066-\u2069<>]/g,' ')
  .replace(/\s+/g,' ').trim();
 return s.slice(0,max||90).trim()}
function wrap114(c,text,maxW,maxLines){
 var words=clean114(text,220).split(' ').filter(Boolean),lines=[],cur='';
 words.forEach(function(w){
  var t=cur?cur+' '+w:w;
  if(c.measureText(t).width<=maxW||!cur)cur=t;
  else{lines.push(cur);cur=w}});
 if(cur)lines.push(cur);
 if(lines.length>maxLines){lines=lines.slice(0,maxLines);
  lines[maxLines-1]=lines[maxLines-1].replace(/\s*\S*$/,'')+'…'}
 return lines}
function cover114(scenes,idx,title,hook){
 scenes=(scenes&&scenes.length)?scenes:(lastScenes||[]);
 if(!scenes.length)return null;
 idx=Math.max(0,Math.min(scenes.length-1,idx|0));
 var sc=scenes[idx],W=1080,H=1920;
 var cv=document.createElement('canvas');cv.width=W;cv.height=H;
 var c=cv.getContext('2d');
 var acc=0;for(var k=0;k<idx;k++)acc+=(+scenes[k].dur||0);
 var local=Math.max(0.05,Math.min((+sc.dur||1)-0.05,(+sc.dur||1)/2));
 drawSceneFrame(c,W,H,scenes,idx,local,acc+local);
 /* لوحة عنوان علوية صلبة محسوبة الارتفاع — لا تتداخل مع حبة
    هوك المشهد ولا تغطي وجه البطل في المنتصف */
 c.direction='rtl';c.textAlign='center';
 var ttl=clean114(title,90)||'حكاية عمودية جديدة';
 var fs=92;c.font='900 '+fs+'px Kufi110,sans-serif';
 var lines=wrap114(c,ttl,W-180,2);
 while(lines.some(function(l){return c.measureText(l).width>W-180})&&fs>44){
  fs-=6;c.font='900 '+fs+'px Kufi110,sans-serif';lines=wrap114(c,ttl,W-180,2)}
 var hk=clean114(hook,110)||clean114(sc.capEff||sc.textEff||sc.text,110);
 c.font='800 46px Kufi110,sans-serif';
 var hl=hk?wrap114(c,hk,W-260,2):[];
 var panelH=64+lines.length*(fs+20)+(hl.length?hl.length*62+66:24);
 c.fillStyle='rgba(21,8,38,.93)';
 c.beginPath();c.roundRect(36,36,W-72,panelH,40);c.fill();
 c.strokeStyle='rgba(244,114,182,.65)';c.lineWidth=4;c.stroke();
 c.font='900 '+fs+'px Kufi110,sans-serif';
 c.fillStyle='#fff';c.shadowColor='rgba(0,0,0,.55)';c.shadowBlur=18;
 lines.forEach(function(l,i){c.fillText(l,W/2,36+58+fs*.82+i*(fs+20))});
 c.shadowBlur=0;
 if(hk){
  c.font='800 46px Kufi110,sans-serif';
  var hy=36+64+lines.length*(fs+20)+58;
  var bw=Math.max.apply(null,hl.map(function(l){return c.measureText(l).width}))+84;
  c.fillStyle='rgba(194,24,122,.92)';
  c.beginPath();c.roundRect((W-bw)/2,hy-58,bw,hl.length*62+34,34);c.fill();
  c.fillStyle='#fff';
  hl.forEach(function(l,i){c.fillText(l,W/2,hy+i*62)})}
 /* شريط سفلي: مدة وعدد مشاهد، فوق حافة الأمان */
 var total=scenes.reduce(function(a,s){return a+(+s.dur||0)},0);
 c.fillStyle='rgba(21,8,38,.88)';c.fillRect(0,H-118,W,118);
 c.fillStyle='#f9a8d4';c.font='800 44px Kufi110,sans-serif';
 c.fillText('🎬 '+scenes.length+' مشهد · '+total.toFixed(0)+' ثانية · شاهد للآخر 👀',W/2,H-46);
 return {canvas:cv,idx:idx,title:ttl,hook:hk,total:total,scenes:scenes.length}}
function captionText114(scenes,title){
 scenes=(scenes&&scenes.length)?scenes:(lastScenes||[]);
 if(!scenes.length)return '';
 var ttl=clean114(title,90)||'حكاية عمودية جديدة';
 var first=clean114(scenes[0].capEff||scenes[0].textEff||scenes[0].text,140);
 var tags=['#أنيميشن_عربي','#قصة_عمودية','#استوديو_الأنيميشن'];
 clean114(ttl,60).split(' ').filter(function(w){return w.length>2}).slice(0,3)
  .forEach(function(w){var t='#'+w.replace(/[^\p{L}\p{N}_]/gu,'');
   if(t.length>2&&tags.indexOf(t)<0)tags.push(t)});
 return '🎬 '+ttl+'\n'+(first?first+'\n':'')+
  'تتوقع إيه يحصل في الآخر؟ اكتب توقعك في التعليقات 👇\n'+tags.join(' ')}
(function buildR114(){try{
 var card=document.querySelector('.mergeCard');if(!card)return;
 function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;
  if(txt!=null)e.textContent=txt;return e}
 card.appendChild(el('h3',null,'١٠) غلاف القصة ونص النشر — آخر خطوة قبل ما تنشر'));
 card.appendChild(el('p',null,'غلاف عمودي 1080×1920 من مشهد تختاره بعنوان قصتك، ونص نشر جاهز بالهوك وسؤال للتعليقات والوسوم — انسخه أو نزّله مع الغلاف.'));
 var tIn=el('input');tIn.id='mgCoverTitle114';tIn.type='text';tIn.maxLength=90;
 tIn.placeholder='عنوان القصة على الغلاف…';tIn.setAttribute('aria-label','عنوان القصة على الغلاف');
 tIn.style.cssText='width:100%;min-height:48px;border-radius:12px;padding:10px 12px;font-size:16px';
 card.appendChild(tIn);
 var sel=el('select');sel.id='mgCoverScene114';
 sel.setAttribute('aria-label','مشهد الغلاف');
 sel.style.cssText='width:100%;min-height:48px;border-radius:12px;padding:10px 12px;font-size:16px;margin-top:8px';
 card.appendChild(sel);
 function fillSel(){
  var n=(lastScenes||[]).length,cur=sel.value;
  sel.textContent='';
  for(var i=0;i<Math.max(1,n);i++){
   var o=el('option',null,n?('مشهد '+(i+1)+' من '+n):'حوّل السكربت لمشاهد الأول');
   o.value=String(i);sel.appendChild(o)}
  if(cur&&+cur<n)sel.value=cur}
 fillSel();sel.addEventListener('focus',fillSel);
 var row=el('div','mergeRow');
 var bShow=el('button','mergeBtn2','🖼️ اعرض الغلاف');bShow.id='mgCover114';
 var bDl=el('button','mergeBtn2','⬇️ نزّل الغلاف PNG');bDl.id='mgCoverDl114';
 var bCap=el('button','mergeBtn2','📝 جهّز نص النشر');bCap.id='mgCaption114';
 [bShow,bDl,bCap].forEach(function(b){b.style.minHeight='48px';row.appendChild(b)});
 card.appendChild(row);
 var out=el('div','mergeOut','حوّل سكربتك لمشاهد الأول، وبعدين اعرض الغلاف وجهّز نص النشر.');
 out.id='mgCoverOut114';out.setAttribute('role','status');out.setAttribute('aria-live','polite');
 card.appendChild(out);
 var holder=el('div',null);holder.id='mgCoverHolder114';card.appendChild(holder);
 var capBox=el('textarea');capBox.id='mgCaptionText114';capBox.readOnly=true;capBox.rows=4;
 capBox.setAttribute('aria-label','نص النشر الجاهز للنسخ');
 capBox.style.cssText='width:100%;border-radius:12px;padding:10px 12px;font-size:15px;margin-top:8px;display:none';
 card.appendChild(capBox);
 var row2=el('div','mergeRow');
 var bCopy=el('button','mergeBtn2','📋 انسخ نص النشر');bCopy.id='mgCaptionCopy114';
 var bTxt=el('button','mergeBtn2','⬇️ نزّل النص .txt');bTxt.id='mgCaptionDl114';
 [bCopy,bTxt].forEach(function(b){b.style.minHeight='48px';row2.appendChild(b)});
 card.appendChild(row2);
 function titleNow(){
  var v=clean114(tIn.value,90);
  if(v)return v;
  var pn=document.getElementById('mgProjectName53');
  if(pn&&clean114(pn.value,90))return clean114(pn.value,90);
  var s=(lastScenes||[])[0];
  return s?clean114(s.capEff||s.textEff||s.text,60):''}
 function render(download){
  fillSel();
  var r=cover114(null,+sel.value||0,titleNow(),'');
  if(!r){out.textContent='⚠️ لا مشاهد بعد — حوّل السكربت لمشاهد أو اختر قالبًا عموديًا الأول.';return null}
  holder.textContent='';
  r.canvas.style.cssText='width:min(100%,360px);height:auto;border-radius:16px;border:1px solid #2b3263;display:block;margin:8px auto';
  r.canvas.setAttribute('role','img');
  r.canvas.setAttribute('aria-label','غلاف القصة العمودية: '+r.title);
  holder.appendChild(r.canvas);
  out.textContent='🖼️ غلاف «'+r.title+'» من مشهد '+(r.idx+1)+' ('+r.scenes+' مشهد · '+r.total.toFixed(1)+' ثانية) بمقاس 1080×1920.';
  if(download&&r.canvas.toBlob)r.canvas.toBlob(function(blob){
   if(blob)dl(blob,'anim-cover-9x16.png')},'image/png');
  return r}
 function caption(){
  var txt=captionText114(null,titleNow());
  if(!txt){out.textContent='⚠️ لا مشاهد بعد — حوّل السكربت لمشاهد الأول عشان يتجهز نص النشر.';return ''}
  capBox.value=txt;capBox.style.display='block';
  out.textContent='📝 نص النشر جاهز تحت — انسخه أو نزّله .txt مع الغلاف.';
  return txt}
 bShow.onclick=function(){render(false)};
 bDl.onclick=function(){render(true)};
 bCap.onclick=function(){caption()};
 bCopy.onclick=function(){
  var txt=capBox.value||caption();if(!txt)return;
  function done(){out.textContent='📋 اتنسخ نص النشر — الصقه مع الفيديو والغلاف.'}
  if(navigator.clipboard&&navigator.clipboard.writeText)
   navigator.clipboard.writeText(txt).then(done,function(){
    capBox.focus();capBox.select();
    out.textContent='📝 النص متعلم عليه تحت — انسخه يدويًا.'});
  else{capBox.focus();capBox.select();
   out.textContent='📝 النص متعلم عليه تحت — انسخه يدويًا.'}};
 bTxt.onclick=function(){
  var txt=capBox.value||caption();if(!txt)return;
  dl(new Blob([txt],{type:'text/plain;charset=utf-8'}),'anim-caption.txt');
  out.textContent='⬇️ نزل نص النشر .txt — ارفعه مع الفيديو والغلاف.'};
 if(window.__mergeUnified)window.__mergeUnified.r114={
  cover:cover114,captionText:captionText114,clean:clean114,render:render,caption:caption};
}catch(e){}})();


/* ===== جولة 124: حزمة النشر الكاملة ZIP + تركيز الحوار =====
   النشر كان خمسة تنزيلات متفرقة (غلاف/نص/كابشن×٣/لوحة) تضيع بين
   الملفات. الحزمة تجمعها في ZIP واحد بلا مكتبة خارجية (تخزين
   store + CRC32) مع لوحة مشاهد وREADME بقائمة نشر، بنفس رسم
   التصدير والغلاف والكابشن القائمة. لا مفاتيح حفظ جديدة، وكل
   النصوص مطهّرة بـclean114، وأسماء الملفات ASCII آمنة. */
var CRC124=null;
function crc32_124(bytes){
 if(!CRC124){CRC124=[];for(var n=0;n<256;n++){var c=n;
  for(var k=0;k<8;k++)c=(c&1)?(0xEDB88320^(c>>>1)):(c>>>1);CRC124[n]=c>>>0}}
 var crc=0xFFFFFFFF;
 for(var i=0;i<bytes.length;i++)crc=CRC124[(crc^bytes[i])&255]^(crc>>>8);
 return (crc^0xFFFFFFFF)>>>0}
function zipStore124(files){
 /* files: [{name, data:Uint8Array}] -> Blob ZIP (store, UTF-8) */
 var enc=new TextEncoder(),chunks=[],central=[],offset=0;
 var now=new Date();
 var dosTime=((now.getHours()&31)<<11)|((now.getMinutes()&63)<<5)|((now.getSeconds()>>1)&31);
 var dosDate=(((now.getFullYear()-1980)&127)<<9)|(((now.getMonth()+1)&15)<<5)|(now.getDate()&31);
 files.forEach(function(f){
  var name=enc.encode(f.name),crc=crc32_124(f.data),size=f.data.length;
  var lh=new DataView(new ArrayBuffer(30));
  lh.setUint32(0,0x04034b50,true);lh.setUint16(4,20,true);
  lh.setUint16(6,0x0800,true);lh.setUint16(8,0,true);
  lh.setUint16(10,dosTime,true);lh.setUint16(12,dosDate,true);
  lh.setUint32(14,crc,true);lh.setUint32(18,size,true);lh.setUint32(22,size,true);
  lh.setUint16(26,name.length,true);lh.setUint16(28,0,true);
  chunks.push(new Uint8Array(lh.buffer),name,f.data);
  var ch=new DataView(new ArrayBuffer(46));
  ch.setUint32(0,0x02014b50,true);ch.setUint16(4,20,true);ch.setUint16(6,20,true);
  ch.setUint16(8,0x0800,true);ch.setUint16(10,0,true);
  ch.setUint16(12,dosTime,true);ch.setUint16(14,dosDate,true);
  ch.setUint32(16,crc,true);ch.setUint32(20,size,true);ch.setUint32(24,size,true);
  ch.setUint16(28,name.length,true);ch.setUint32(42,offset,true);
  central.push(new Uint8Array(ch.buffer),name);
  offset+=30+name.length+size});
 var cdSize=central.reduce(function(a,c){return a+c.length},0);
 var eo=new DataView(new ArrayBuffer(22));
 eo.setUint32(0,0x06054b50,true);
 eo.setUint16(8,files.length,true);eo.setUint16(10,files.length,true);
 eo.setUint32(12,cdSize,true);eo.setUint32(16,offset,true);
 return new Blob(chunks.concat(central,[new Uint8Array(eo.buffer)]),
  {type:'application/zip'})}
function sheet124(scenes){
 /* لوحة مشاهد: شبكة إطارات 9:16 مرسومة بنفس drawSceneFrame */
 scenes=(scenes&&scenes.length)?scenes:(lastScenes||[]);
 if(!scenes.length)return null;
 var shown=scenes.slice(0,24),cols=shown.length<=4?2:3;
 var tw=360,th=640,gap=16,labelH=64;
 var rows=Math.ceil(shown.length/cols);
 var W=cols*tw+(cols+1)*gap,H=rows*(th+labelH)+(rows+1)*gap+92;
 var cv=document.createElement('canvas');cv.width=W;cv.height=H;
 var c=cv.getContext('2d');
 c.fillStyle='#150826';c.fillRect(0,0,W,H);
 c.direction='rtl';c.textAlign='center';
 c.fillStyle='#fff';c.font='900 44px Kufi110,sans-serif';
 var total=scenes.reduce(function(a,s){return a+(+s.dur||0)},0);
 c.fillText('🎞️ لوحة المشاهد — '+scenes.length+' مشهد · '+total.toFixed(1)+' ثانية',W/2,60);
 var acc=0,starts=scenes.map(function(s){var v=acc;acc+=(+s.dur||0);return v});
 shown.forEach(function(sc,i){
  var col=i%cols,row=(i/cols)|0;
  var x=gap+col*(tw+gap),y=92+gap+row*(th+labelH+gap);
  var off=document.createElement('canvas');off.width=tw;off.height=th;
  var local=Math.max(0.05,Math.min((+sc.dur||1)-0.05,(+sc.dur||1)/2));
  drawSceneFrame(off.getContext('2d'),tw,th,scenes,i,local,starts[i]+local);
  c.drawImage(off,x,y);
  c.strokeStyle='rgba(244,114,182,.7)';c.lineWidth=3;c.strokeRect(x,y,tw,th);
  c.fillStyle='#fff';c.font='800 30px Kufi110,sans-serif';
  var words=clean114(sc.capEff||sc.textEff||sc.text,42);
  c.fillText('مشهد '+(i+1)+' · '+(+sc.dur||0).toFixed(1)+'ث',x+tw/2,y+th+34);
  c.fillStyle='#f9a8d4';c.font='700 24px Kufi110,sans-serif';
  c.fillText(words.length>34?words.slice(0,34)+'…':words,x+tw/2,y+th+labelH-4)});
 return {canvas:cv,shown:shown.length,total:total,scenes:scenes.length}}
function canvasBytes124(cv,type,q){
 return new Promise(function(res){
  if(cv.toBlob)cv.toBlob(function(b){
   if(!b)return res(new Uint8Array(0));
   b.arrayBuffer().then(function(ab){res(new Uint8Array(ab))},
    function(){res(new Uint8Array(0))})},type||'image/png',q);
  else res(new Uint8Array(0))})}
function buildPack124(title,sceneIdx){
 var scenes=lastScenes||[];
 if(!scenes.length)return Promise.resolve(null);
 var ttl=clean114(title,90)||'حكاية عمودية جديدة';
 var cover=cover114(scenes,sceneIdx|0,ttl,'');
 var sheet=sheet124(scenes);
 var enc=new TextEncoder();
 var readme='🎬 حزمة نشر «'+ttl+'»\n'+
  scenes.length+' مشهد · '+sheet.total.toFixed(1)+' ثانية · عمودي 9:16\n\n'+
  'الملفات:\n'+
  '• cover-1080x1920.png — غلاف القصة (مشهد '+(cover.idx+1)+')\n'+
  '• caption.txt — نص النشر الجاهز بالهوك والوسوم\n'+
  '• captions.srt / captions.vtt / captions-karaoke.ass — كابشن بثلاث صيغ\n'+
  '• storyboard.jpg — لوحة المشاهد كلها في صورة واحدة\n\n'+
  'قائمة النشر:\n'+
  '١) صدّر الفيديو العمودي من الاستوديو وارفعه.\n'+
  '٢) اختر الغلاف صورةً مصغّرة إن سمحت المنصة.\n'+
  '٣) الصق نص النشر من caption.txt.\n'+
  '٤) ارفع ملف الكابشن المناسب لمنصتك إن قبلت كابشن خارجيًا.\n'+
  '٥) رد على أول تعليقات بسرعة — سؤال النص يفتح النقاش.\n';
 return Promise.all([canvasBytes124(cover.canvas),canvasBytes124(sheet.canvas,'image/jpeg',0.88)])
  .then(function(imgs){
   var files=[
    {name:'cover-1080x1920.png',data:imgs[0]},
    {name:'storyboard.jpg',data:imgs[1]},
    {name:'caption.txt',data:enc.encode(captionText114(scenes,ttl))},
    {name:'captions.srt',data:enc.encode(buildSrt85(scenes))},
    {name:'captions.vtt',data:enc.encode(buildVtt85(scenes))},
    {name:'captions-karaoke.ass',data:enc.encode('﻿'+buildAss86(scenes))},
    {name:'README.txt',data:enc.encode(readme)}]
    .filter(function(f){return f.data.length>0});
   var blob=zipStore124(files);
   return {blob:blob,files:files.map(function(f){
     return {name:f.name,size:f.data.length}}),
    title:ttl,scenes:scenes.length,total:sheet.total,
    coverIdx:cover.idx,sheet:sheet.canvas}})}
(function buildR124(){try{
 var card=document.querySelector('.mergeCard');if(!card)return;
 function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;
  if(txt!=null)e.textContent=txt;return e}
 card.appendChild(el('h3',null,'١١) حزمة النشر الكاملة — كل ملفات النشر في ZIP واحد'));
 card.appendChild(el('p',null,'بدل خمسة تنزيلات متفرقة تضيع بين الملفات: غلاف 1080×1920 ولوحة مشاهد ونص نشر وكابشن SRT/VTT/ASS وقائمة نشر — في ملف ZIP واحد جاهز للرفع والمشاركة.'));
 var row=el('div','mergeRow');
 var bPack=el('button','mergeBtn2','📦 نزّل حزمة النشر ZIP');bPack.id='mgPack124';
 bPack.style.minHeight='48px';bPack.setAttribute('aria-label',
  'تنزيل حزمة النشر الكاملة: غلاف ولوحة مشاهد ونص نشر وكابشن في ملف مضغوط واحد');
 row.appendChild(bPack);card.appendChild(row);
 var out=el('div','mergeOut','حوّل سكربتك لمشاهد الأول، وبعدين نزّل الحزمة كلها مرة واحدة.');
 out.id='mgPackOut124';out.setAttribute('role','status');
 out.setAttribute('aria-live','polite');card.appendChild(out);
 var holder=el('div',null);holder.id='mgPackHolder124';card.appendChild(holder);
 bPack.onclick=function(){
  var tIn=document.getElementById('mgCoverTitle114');
  var sel=document.getElementById('mgCoverScene114');
  out.textContent='📦 بنجهّز الحزمة…';
  buildPack124(tIn?tIn.value:'',sel?+sel.value||0:0).then(function(p){
   if(!p){out.textContent='⚠️ لا مشاهد بعد — حوّل السكربت لمشاهد أو اختر قالبًا عموديًا الأول.';return}
   holder.textContent='';
   p.sheet.style.cssText='width:min(100%,420px);height:auto;border-radius:16px;border:1px solid #2b3263;display:block;margin:8px auto';
   p.sheet.setAttribute('role','img');
   p.sheet.setAttribute('aria-label','لوحة مشاهد قصة '+p.title);
   holder.appendChild(p.sheet);
   dl(p.blob,'anim-publish-pack.zip');
   out.textContent='📦 نزلت حزمة «'+p.title+'»: '+p.files.length+' ملفات ('+
    p.files.map(function(f){return f.name}).join('، ')+') · '+
    Math.round(p.blob.size/1024)+'KB · '+p.scenes+' مشهد.'});
  };
 /* تركيز الحوار: فتح المركز ينقل التركيز داخله، وTab يدور فيه،
    والإغلاق يعيد التركيز لزر الفتح — لقارئ الشاشة ولوحة المفاتيح. */
 var root=document.getElementById('mergeRoot'),lastFocus124=null;
 if(root){root.setAttribute('aria-modal','true');
  new MutationObserver(function(){
   if(root.classList.contains('open')){
    if(!root.contains(document.activeElement)){
     lastFocus124=document.activeElement;
     var c=document.getElementById('mergeClose');if(c)c.focus()}}
   else if(lastFocus124&&lastFocus124.focus){
    try{lastFocus124.focus()}catch(e){}lastFocus124=null}
  }).observe(root,{attributes:true,attributeFilter:['class']});
  root.addEventListener('keydown',function(e){
   if(e.key!=='Tab'||!root.classList.contains('open'))return;
   var f=[].slice.call(root.querySelectorAll(
    'button:not([disabled]),input,select,textarea,a[href],[tabindex]:not([tabindex="-1"])'))
    .filter(function(x){return x.offsetParent!==null||x===document.activeElement});
   if(!f.length)return;
   var first=f[0],last=f[f.length-1];
   if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}
   else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}
  })}
 if(window.__mergeUnified)window.__mergeUnified.r124={
  crc32:crc32_124,zipStore:zipStore124,buildPack:buildPack124,sheet:sheet124};
}catch(e){}})();

})();

/* boot banner cleanup (round2) */
try{var __b=document.getElementById('bootR2');if(__b)__b.remove();window.__bootDone=true;}catch(e){}

/* ===== جولة 134: معاينة المناطق الآمنة للمنصات العمودية =====
   الفيديو العمودي يُنشر على منصات تضع واجهتها فوقه: شريط علوي
   وأزرار جانبية ووصف سفلي قد تحجب وجه البطل أو الكابشن أو الهوك.
   هذا القسم يرسم إطار المشهد بنفس رسم التصدير (drawSceneFrame)
   ويعلّم مناطق واجهة كل منصة (تقديرات أصلية تقريبية) والمستطيل
   الآمن المشترك، ويحسب نسبة الحجب فعليًا بشبكة عيّنات، فيراجع
   المخرج التكوين قبل التصدير لا بعده. النصوص مطهّرة بـclean114
   والرسم على كانفس لا innerHTML، ولا مفاتيح حفظ جديدة. */
(function(){try{
 var U=window.__mergeUnified;if(!U||!U.drawSceneFrame)return;
 var card=document.querySelector('.mergeCard');if(!card)return;
 function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;
  if(txt!=null)e.textContent=txt;return e}
 /* مناطق واجهة تقريبية ككسور من الإطار [x,y,w,h] لكل منصة */
 var ZONES134={
  tiktok:{name:'تيك توك',zones:[[0,0,1,0.09,'شريط علوي'],[0.84,0.42,0.16,0.40,'أزرار جانبية'],[0,0.80,1,0.20,'وصف وكابشن المنصة']]},
  reels:{name:'ريلز إنستجرام',zones:[[0,0,1,0.08,'شريط علوي'],[0.85,0.45,0.15,0.40,'أزرار جانبية'],[0,0.78,1,0.22,'وصف وكابشن المنصة']]},
  shorts:{name:'يوتيوب شورتس',zones:[[0,0,1,0.07,'شريط علوي'],[0.85,0.48,0.15,0.38,'أزرار جانبية'],[0,0.82,1,0.18,'عنوان ووصف']]}
 };
 var SAFE134=[0.04,0.10,0.78,0.66]; /* مستطيل آمن مشترك تقريبي */
 function coverage134(key){
  var zs=ZONES134[key].zones,hit=0,tot=0;
  for(var gy=0;gy<96;gy++)for(var gx=0;gx<54;gx++){
   var x=(gx+0.5)/54,y=(gy+0.5)/96;tot++;
   for(var i=0;i<zs.length;i++){var z=zs[i];
    if(x>=z[0]&&x<z[0]+z[2]&&y>=z[1]&&y<z[1]+z[3]){hit++;break}}}
  return Math.round(hit/tot*1000)/10}
 function clean134(v,max){
  return (U.r114&&U.r114.clean)?U.r114.clean(v,max):
   String(v==null?'':v).replace(/<[^>]*>/g,' ').slice(0,max||90)}
 var h=el('h3',null,'١٢) المناطق الآمنة — شوف واجهة المنصة هتحجب إيه قبل التصدير');
 card.appendChild(h);
 card.appendChild(el('p',null,'كل منصة عمودية بتحط شريطًا علويًا وأزرارًا جانبية ووصفًا سفليًا فوق الفيديو. اختر المنصة والمشهد وشوف المناطق المحجوبة بالأحمر والمستطيل الآمن بالأخضر، عشان وجه البطل والكابشن والهوك يفضلوا باينين بعد النشر. المناطق تقديرية وتختلف قليلًا بين إصدارات التطبيقات.'));
 var row=el('div','mergeRow');
 var selP=el('select','mergeBtn2');selP.id='mgSafePlat134';
 selP.setAttribute('aria-label','المنصة');
 Object.keys(ZONES134).forEach(function(k){
  var o=el('option',null,ZONES134[k].name);o.value=k;selP.appendChild(o)});
 var selS=el('select','mergeBtn2');selS.id='mgSafeScene134';
 selS.setAttribute('aria-label','المشهد');
 var bShow=el('button','mergeBtn2','🛡️ اعرض المناطق الآمنة');bShow.id='mgSafe134';
 var bDl=el('button','mergeBtn2','⬇️ نزّل الدليل PNG');bDl.id='mgSafeDl134';
 [selP,selS,bShow,bDl].forEach(function(b){
  b.style.minHeight='48px';row.appendChild(b)});
 card.appendChild(row);
 var out=el('div','mergeOut','حوّل سكربتك لمشاهد الأول، وبعدين دوس «اعرض المناطق الآمنة».');
 out.id='mgSafeOut134';out.setAttribute('role','status');
 out.setAttribute('aria-live','polite');card.appendChild(out);
 var holder=el('div',null);holder.id='mgSafeHolder134';card.appendChild(holder);
 var lastCv=null;
 function fillScenes(){
  var scenes=U.getScenes()||[],cur=selS.value;
  selS.textContent='';
  scenes.forEach(function(sc,i){
   var o=el('option',null,'مشهد '+(i+1));o.value=String(i);selS.appendChild(o)});
  if(cur&&+cur<scenes.length)selS.value=cur;
  return scenes}
 function render134(download){
  var scenes=fillScenes();
  if(!scenes.length){out.textContent='⚠️ لا مشاهد بعد — حوّل السكربت لمشاهد أو اختر قالبًا عموديًا الأول.';return null}
  var idx=Math.max(0,Math.min(scenes.length-1,+selS.value||0));
  var key=ZONES134[selP.value]?selP.value:'tiktok';
  var W=540,H=960,cv=document.createElement('canvas');cv.width=W;cv.height=H;
  var c=cv.getContext('2d');
  var acc=0;for(var k=0;k<idx;k++)acc+=(+scenes[k].dur||0);
  var local=Math.max(0.05,Math.min((+scenes[idx].dur||1)-0.05,(+scenes[idx].dur||1)/2));
  U.drawSceneFrame(c,W,H,scenes,idx,local,acc+local);
  var lum=(U.r105&&U.r105.sceneLum)?Math.round(U.r105.sceneLum(cv)):-1;
  /* مناطق الحجب */
  c.direction='rtl';c.textAlign='center';
  ZONES134[key].zones.forEach(function(z){
   c.fillStyle='rgba(220,38,38,0.42)';
   c.fillRect(z[0]*W,z[1]*H,z[2]*W,z[3]*H);
   c.strokeStyle='#f87171';c.lineWidth=3;
   c.strokeRect(z[0]*W+2,z[1]*H+2,z[2]*W-4,z[3]*H-4);
   c.fillStyle='#fff';var zfs=21;c.font='800 '+zfs+'px Kufi110,sans-serif';
   while(c.measureText(z[4]).width>z[2]*W-10&&zfs>11){zfs-=2;
    c.font='800 '+zfs+'px Kufi110,sans-serif'}
   c.fillText(z[4],(z[0]+z[2]/2)*W,(z[1]+z[3]/2)*H+7)});
  /* المستطيل الآمن */
  c.strokeStyle='#22c55e';c.lineWidth=5;c.setLineDash([16,10]);
  c.strokeRect(SAFE134[0]*W,SAFE134[1]*H,SAFE134[2]*W,SAFE134[3]*H);
  c.setLineDash([]);
  c.fillStyle='rgba(34,197,94,0.92)';
  var lbl='منطقة آمنة — البطل والكابشن هنا';
  c.font='800 22px Kufi110,sans-serif';
  var lw=c.measureText(lbl).width+28;
  c.beginPath();c.roundRect(W/2-lw/2,SAFE134[1]*H+10,lw,40,20);c.fill();
  c.fillStyle='#052e16';c.fillText(lbl,W/2,SAFE134[1]*H+38);
  lastCv=cv;
  holder.textContent='';
  cv.style.cssText='width:min(100%,360px);height:auto;border-radius:16px;border:1px solid #2b3263;display:block;margin:8px auto';
  cv.setAttribute('role','img');
  var tIn=document.getElementById('mgCoverTitle114');
  var ttl=clean134(tIn?tIn.value:'',60);
  cv.setAttribute('aria-label','مناطق آمنة '+ZONES134[key].name+' مشهد '+(idx+1)+(ttl?' — '+ttl:''));
  holder.appendChild(cv);
  var cov=coverage134(key);
  var capPos='';try{capPos=clean134((U.getCaption()||{}).pos,30)}catch(e){}
  out.textContent='🛡️ '+ZONES134[key].name+' · مشهد '+(idx+1)+' من '+scenes.length+
   ' · واجهة المنصة تحجب نحو '+cov+'٪ من الإطار'+
   (lum>=0?' · سطوع الإطار '+lum+(lum<55?' ⚠️ غامق — الهوك هيضعف':' ✅'):'')+
   '\nالمستطيل الأخضر هو مكان البطل والكابشن الآمن؛ الأحمر مناطق واجهة المنصة.'+
   (capPos?'\nموضع الكابشن الحالي: '+capPos+' — لو الكابشن تحت خالص هيتغطى بوصف المنصة، ارفعه داخل المستطيل الأخضر.':'');
  if(download&&cv.toBlob)cv.toBlob(function(blob){
   if(!blob)return;var a=document.createElement('a');
   a.href=URL.createObjectURL(blob);a.download='anim-safe-zones-'+key+'.png';
   document.body.appendChild(a);a.click();
   setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},800)},'image/png');
  return {canvas:cv,coverage:cov,platform:key,scene:idx,lum:lum}}
 bShow.onclick=function(){render134(false)};
 bDl.onclick=function(){render134(true)};
 selP.onchange=function(){if(lastCv)render134(false)};
 selS.onfocus=fillScenes;
 U.r134={zones:ZONES134,safe:SAFE134,coverage:coverage134,render:render134};
}catch(e){}})();

/* ===== جولة 145: منحنى الاحتفاظ المتوقع + إصلاح الإيقاع =====
   بوابة الجاهزية تقول «جاهز/مش جاهز»، لكن المخرج لا يرى أين سيفقد
   المشاهد بالضبط. هذا القسم يبني منحنى احتفاظ متوقعًا لكل نصف ثانية
   من عوامل قابلة للقياس في مشاهدك نفسها: قوة هوك أول مشهد، طول كل
   مشهد، سرعة قراءة الكابشن (حرف/ثانية)، تكرار الخلفية، الكاميرا
   الثابتة في مشهد طويل، والفراغ (نص قليل في مشهد طويل) — ويحدد
   أضعف مشهد وأكبر هبوط، ويرسم المنحنى بحدود المشاهد، وزر «صلّح
   الإيقاع» يقصّر المشاهد الطويلة لحد قراءة مريح ويمدّ المزدحمة
   بالكابشن عبر مخرج المشاهد نفسه (setSceneDir) مع تراجع كامل.
   نموذج تقديري معلن لا قياس جمهور حقيقي، ولا مفاتيح حفظ جديدة:
   المدد تُحفظ في مخزن المخرج القائم نفسه. */
(function(){try{
 var U=window.__mergeUnified;if(!U||!U.getScenes)return;
 var card=document.querySelector('.mergeCard');if(!card)return;
 function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;
  if(txt!=null)e.textContent=txt;return e}
 function clean145(v,max){
  return (U.r114&&U.r114.clean)?U.r114.clean(v,max):
   String(v==null?'':v).replace(/<[^>]*>/g,' ').slice(0,max||90)}
 function capOf145(sc){return clean145(sc.capEff||sc.textEff||sc.text||'',220)}
 function analyze145(scenes){
  scenes=(scenes&&scenes.length)?scenes:(U.getScenes()||[]);
  if(!scenes.length)return null;
  var first=capOf145(scenes[0]);
  var hookStrong=/[؟?!]/.test(first)||first.length<=45;
  var r=hookStrong?100:94;
  if((+scenes[0].dur||0)>5)r-=4;
  var points=[{t:0,r:r,scene:0}],t=0,area=0,issues=[],perScene=[];
  scenes.forEach(function(sc,i){
   var dur=Math.max(0.5,Math.min(30,+sc.dur||4));
   var cap=capOf145(sc),cps=cap.length/dur;
   var sameBg=i>0&&sc.bg&&scenes[i-1].bg===sc.bg;
   var statik=sc.cam==='static';
   if(i>0)r=Math.min(100,r+1.2); /* تجديد بصري عند قطع المشهد */
   var rStart=r,rate=0.012;
   if(dur>5)rate+=(dur-5)*0.004;
   if(statik&&dur>4)rate+=0.006;
   if(sameBg)rate+=0.008;
   if(cps>17)rate+=0.010;
   if(cps<4&&dur>4)rate+=0.008;
   var steps=Math.max(1,Math.round(dur*2));
   for(var s=0;s<steps;s++){
    var rr=rate;
    if(i===0&&!hookStrong&&t<3)rr+=0.010;
    r=Math.max(2,r*(1-rr*0.5));
    t+=dur/steps;area+=r*(dur/steps);
    points.push({t:Math.round(t*10)/10,r:Math.round(r*10)/10,scene:i})}
   perScene.push({i:i,dur:dur,cps:Math.round(cps*10)/10,
    drop:Math.round((rStart-r)*10)/10,start:Math.round((t-dur)*10)/10});
   if(i===0&&!hookStrong)issues.push('الهوك: أول كابشن طويل بلا سؤال أو تعجب — أول ٣ ثوانٍ هي الأضعف');
   if(dur>6.5)issues.push('مشهد '+(i+1)+' طويل ('+dur.toFixed(1)+'ث) — المشاهد بيملّ قبل القطع');
   if(cps>17)issues.push('مشهد '+(i+1)+' كابشنه مزدحم ('+Math.round(cps)+' حرف/ث) — أسرع من القراءة');
   if(cps<4&&dur>4)issues.push('مشهد '+(i+1)+' فراغ: نص قليل في '+dur.toFixed(1)+'ث');
   if(sameBg)issues.push('مشهد '+(i+1)+' نفس خلفية اللي قبله — مفيش تجديد بصري');
   if(statik&&dur>4)issues.push('مشهد '+(i+1)+' كاميرا ثابتة في مشهد طويل');
  });
  var total=Math.round(t*10)/10;
  if(total>90)issues.push('المدة الكلية '+total+'ث — أطول من المعتاد لقصة عمودية');
  var weak=perScene.slice().sort(function(a,b){return b.drop-a.drop})[0];
  return {points:points,total:total,avg:Math.round(area/Math.max(t,0.1)*10)/10,
   end:Math.round(r*10)/10,hookStrong:hookStrong,issues:issues,
   perScene:perScene,weakest:weak,scenes:scenes.length}}
 var last145=null,undo145=null,lastCv145=null;
 var h=el('h3',null,'١٣) منحنى الاحتفاظ — شوف المشاهد هيسيبك إمتى وصلّح الإيقاع');
 card.appendChild(h);
 card.appendChild(el('p',null,'بنحسب منحنى احتفاظ متوقعًا لكل نصف ثانية من هوك أول مشهد وطول المشاهد وسرعة قراءة الكابشن وتكرار الخلفيات والفراغ، ونعلّم أضعف مشهد. «صلّح الإيقاع» يقصّر الطويل لحد قراءة مريح ويمدّ المزدحم، وتقدر تتراجع. النموذج تقديري من مشاهدك، مش قياس جمهور حقيقي.'));
 var row=el('div','mergeRow');
 var bShow=el('button','mergeBtn2','📉 ارسم منحنى الاحتفاظ');bShow.id='mgRet145';
 var bFix=el('button','mergeBtn2','⏱️ صلّح الإيقاع');bFix.id='mgRetFix145';
 var bUndo=el('button','mergeBtn2','↩️ تراجع عن الإصلاح');bUndo.id='mgRetUndo145';
 bUndo.disabled=true;
 var bDl=el('button','mergeBtn2','⬇️ نزّل المنحنى PNG');bDl.id='mgRetDl145';
 [bShow,bFix,bUndo,bDl].forEach(function(b){
  b.type='button';b.style.minHeight='48px';row.appendChild(b)});
 card.appendChild(row);
 var out=el('div','mergeOut','حوّل سكربتك لمشاهد الأول، وبعدين دوس «ارسم منحنى الاحتفاظ».');
 out.id='mgRetOut145';out.setAttribute('aria-live','polite');
 card.appendChild(out);
 var holder=el('div');holder.id='mgRetHolder145';card.appendChild(holder);
 function draw145(a){
  var W=720,H=440,cv=document.createElement('canvas');cv.width=W;cv.height=H;
  var c=cv.getContext('2d');
  c.fillStyle='#fff7e6';c.fillRect(0,0,W,H);
  var L=64,R=24,T=56,B=52,pw=W-L-R,ph=H-T-B;
  c.direction='rtl';c.textAlign='center';
  c.fillStyle='#3b2a12';c.font='800 26px Kufi110,sans-serif';
  c.fillText('منحنى الاحتفاظ المتوقع — متوسط '+a.avg+'٪',W/2,36);
  c.strokeStyle='#e5d5b8';c.lineWidth=1;c.fillStyle='#8a6d3b';
  c.font='700 17px Kufi110,sans-serif';
  [0,25,50,75,100].forEach(function(v){
   var y=T+ph-(v/100)*ph;
   c.beginPath();c.moveTo(L,y);c.lineTo(L+pw,y);c.stroke();
   c.fillText(v+'٪',L-30,y+6)});
  /* حدود المشاهد */
  var acc=0;
  a.perScene.forEach(function(p,i){
   var x=L+(acc/Math.max(a.total,0.1))*pw;
   c.strokeStyle=i===a.weakest.i?'#dc2626':'#d8c49a';
   c.lineWidth=i===a.weakest.i?3:1;
   c.beginPath();c.moveTo(x,T);c.lineTo(x,T+ph);c.stroke();
   c.fillStyle=i===a.weakest.i?'#dc2626':'#8a6d3b';
   c.fillText(String(i+1),x+(p.dur/Math.max(a.total,0.1))*pw/2,H-26);
   acc+=p.dur});
  c.fillStyle='#8a6d3b';
  c.fillText('رقم المشهد تحت كل جزء · المدة '+a.total+'ث',W/2,H-4);
  /* المنحنى */
  c.strokeStyle='#0f766e';c.lineWidth=5;c.lineJoin='round';
  c.beginPath();
  a.points.forEach(function(p,i){
   var x=L+(p.t/Math.max(a.total,0.1))*pw,y=T+ph-(p.r/100)*ph;
   if(i===0)c.moveTo(x,y);else c.lineTo(x,y)});
  c.stroke();
  c.lineTo(L+pw,T+ph);c.lineTo(L,T+ph);c.closePath();
  c.fillStyle='rgba(15,118,110,0.14)';c.fill();
  /* علامة أضعف مشهد */
  var wp=a.points.filter(function(p){return p.scene===a.weakest.i});
  if(wp.length){
   var last=wp[wp.length-1];
   var wx=L+(last.t/Math.max(a.total,0.1))*pw,wy=T+ph-(last.r/100)*ph;
   c.fillStyle='#dc2626';c.beginPath();c.arc(wx,wy,10,0,7);c.fill();
   c.font='800 19px Kufi110,sans-serif';
   c.fillText('أضعف مشهد '+(a.weakest.i+1)+' (−'+a.weakest.drop+'٪)',
    Math.max(120,Math.min(W-120,wx)),Math.max(T+18,wy-20))}
  cv.style.cssText='width:min(100%,560px);height:auto;border-radius:16px;border:1px solid #2b3263;display:block;margin:8px auto;background:#fff7e6';
  cv.setAttribute('role','img');
  cv.setAttribute('aria-label','منحنى احتفاظ متوقع متوسطه '+a.avg+' بالمئة وأضعف مشهد '+(a.weakest.i+1));
  holder.textContent='';holder.appendChild(cv);
  lastCv145=cv;return cv}
 function render145(){
  var a=analyze145();
  if(!a){out.textContent='⚠️ لا مشاهد بعد — حوّل السكربت لمشاهد أو اختر قالبًا عموديًا الأول.';return null}
  last145=a;draw145(a);
  out.textContent='📉 متوسط الاحتفاظ المتوقع '+a.avg+'٪ · نهاية المنحنى '+a.end+
   '٪ · المدة '+a.total+'ث · أضعف مشهد '+(a.weakest.i+1)+
   ' (هبوط '+a.weakest.drop+'٪ في '+a.weakest.dur.toFixed(1)+'ث)'+
   (a.hookStrong?' · الهوك قوي ✅':' · الهوك ضعيف ⚠️')+
   (a.issues.length?'\n'+a.issues.map(function(s){return '• '+s}).join('\n'):
    '\n✅ الإيقاع متوازن: لا مشهد طويل ولا كابشن مزدحم ولا فراغ.');
  return a}
 function fix145(){
  var scenes=U.getScenes()||[];
  if(!scenes.length){out.textContent='⚠️ لا مشاهد بعد — حوّل السكربت لمشاهد الأول.';return null}
  var before=analyze145(scenes),changes=[];
  var keepDir=(U.getDirScene?U.getDirScene():0);
  scenes.forEach(function(sc,i){
   var dur=+sc.dur||4,chars=capOf145(sc).length,target=null;
   if(dur>6.5)target=Math.max(3.5,Math.min(6.5,Math.ceil(chars/13*10)/10));
   else if(dur<1.8&&chars/dur>17)target=Math.min(6.5,Math.ceil(chars/14*10)/10);
   if(target&&Math.abs(target-dur)>=0.3){
    changes.push({i:i,prev:Math.round(dur*10)/10,next:target})}});
  if(!changes.length){
   out.textContent='✅ مفيش مشهد محتاج إصلاح إيقاع: لا طويل فوق ٦٫٥ث ولا مزدحم بالكابشن.';
   return {changed:0,before:before,after:before}}
  undo145=changes;
  changes.forEach(function(ch){
   U.setDirScene(ch.i);U.setSceneDir({dur:ch.next})});
  U.setDirScene(keepDir);
  bUndo.disabled=false;
  var after=render145();
  out.textContent='⏱️ اتصلح إيقاع '+changes.length+' مشهد ('+
   changes.map(function(ch){return 'مشهد '+(ch.i+1)+': '+ch.prev+'ث ← '+ch.next+'ث'}).join(' · ')+
   ')\nالمدة '+before.total+'ث ← '+after.total+'ث · متوسط الاحتفاظ المتوقع '+
   before.avg+'٪ ← '+after.avg+'٪\n'+out.textContent;
  return {changed:changes.length,before:before,after:after}}
 function undoFix145(){
  if(!undo145||!undo145.length)return {restored:0};
  var keepDir=(U.getDirScene?U.getDirScene():0),n=undo145.length;
  undo145.forEach(function(ch){U.setDirScene(ch.i);U.setSceneDir({dur:ch.prev})});
  U.setDirScene(keepDir);undo145=null;bUndo.disabled=true;
  var a=render145();
  out.textContent='↩️ رجعنا مدد '+n+' مشهد زي ما كانت.\n'+out.textContent;
  return {restored:n,after:a}}
 bShow.onclick=function(){render145()};
 bFix.onclick=function(){fix145()};
 bUndo.onclick=function(){undoFix145()};
 bDl.onclick=function(){
  if(!lastCv145)render145();
  if(!lastCv145||!lastCv145.toBlob)return;
  lastCv145.toBlob(function(blob){
   if(!blob)return;var a=document.createElement('a');
   a.href=URL.createObjectURL(blob);a.download='anim-retention-curve.png';
   document.body.appendChild(a);a.click();
   setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},800)},'image/png')};
 U.r145={analyze:analyze145,render:render145,fix:fix145,undo:undoFix145,
  last:function(){return last145},canUndo:function(){return !!undo145}};
}catch(e){}})();



/* ===== جولة 151: مقياس الفتح والمكتبة الحقيقي =====
   أولوية المالك بطء الفتح وحجم المكتبة كانت تُقاس بالمحاكاة فقط.
   هذا القسم يقيس على جهاز المستخدم نفسه: توقيت التنقل، وكل مورد
   نزل فعلًا (حجم النقل والحجم بعد فك الضغط والمدة) مجمّعًا
   (التطبيق/الدمج/المحرر/مكتبة الصور/الخط/أخرى)، وأبطأ الموارد،
   ومخزون كاش الأوفلاين وحجم التخزين التقديري — بحكم صريح
   وتقرير PNG. قياس حقيقي من Performance API لا نموذج تقديري،
   وبلا مفاتيح حفظ جديدة وبلا أي إرسال خارجي. */
(function(){try{
 var U=window.__mergeUnified;if(!U)return;
 var card=document.querySelector('.mergeCard');if(!card)return;
 function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;
  if(txt!=null)e.textContent=txt;return e}
 function clean151(v,max){
  return (U.r114&&U.r114.clean)?U.r114.clean(v,max):
   String(v==null?'':v).replace(/<[^>]*>/g,' ').slice(0,max||90)}
 function kb151(n){n=+n||0;return n>=1048576?(n/1048576).toFixed(2)+'MB':Math.round(n/1024)+'KB'}
 function grp151(name){
  if(/app\.js/.test(name))return 'التطبيق app.js';
  if(/merge\.js/.test(name))return 'مركز الدمج merge.js';
  if(/editor\.js/.test(name))return 'محرر المسارات editor.js';
  if(/assets\/art\//.test(name))return 'مكتبة الصور';
  if(/kufi\.woff2/.test(name))return 'خط كوفي';
  if(/three\.min\.js|anim-depth3d/.test(name))return 'محرك 3D';
  if(/icon|manifest/.test(name))return 'أيقونات وبيانات';
  return 'أخرى'}
 function measure151(){
  var nav=(performance.getEntriesByType&&performance.getEntriesByType('navigation')[0])||null;
  var res=(performance.getEntriesByType?performance.getEntriesByType('resource'):[])||[];
  var groups={},totalT=0,totalD=0,items=[];
  res.forEach(function(r){
   var name=clean151(String(r.name||'').split('?')[0].split('/').slice(-2).join('/'),80);
   var g=grp151(String(r.name||''));
   var t=+r.transferSize||0,d=+r.decodedBodySize||0,dur=Math.round(+r.duration||0);
   if(!groups[g])groups[g]={n:0,transfer:0,decoded:0,ms:0};
   groups[g].n++;groups[g].transfer+=t;groups[g].decoded+=d;groups[g].ms+=dur;
   totalT+=t;totalD+=d;
   items.push({name:name,group:g,transfer:t,decoded:d,ms:dur,
    cached:t===0&&d>0})});
  items.sort(function(a,b){return b.ms-a.ms});
  var dcl=nav?Math.round(nav.domContentLoadedEventEnd):null;
  var load=nav?Math.round(nav.loadEventEnd):null;
  var ttfb=nav?Math.round(nav.responseStart):null;
  var score=100;
  if(dcl!=null){if(dcl>4000)score-=35;else if(dcl>2500)score-=22;else if(dcl>1500)score-=12;else if(dcl>800)score-=5}
  if(totalT>3000000)score-=25;else if(totalT>1500000)score-=15;else if(totalT>700000)score-=7;
  var art=groups['مكتبة الصور'];
  if(art&&art.transfer>2000000)score-=10;
  score=Math.max(5,Math.min(100,score));
  return {dcl:dcl,load:load,ttfb:ttfb,resources:res.length,
   totalTransfer:totalT,totalDecoded:totalD,groups:groups,
   slowest:items.slice(0,5),score:score,
   verdict:score>=85?'فتح خفيف ✅':score>=65?'فتح مقبول — فيه مجال أخف':'فتح تقيل ⚠️ — شوف أبطأ الموارد تحت'}}
 var last151=null,lastCv151=null;
 var h=el('h3',null,'١٤) مقياس الفتح والمكتبة — أرقام حقيقية من جهازك');
 card.appendChild(h);
 card.appendChild(el('p',null,'بيقيس فعليًا على جهازك: وقت أول تفاعل واكتمال التحميل، وحجم كل جزء نزل (التطبيق والدمج والمحرر ومكتبة الصور والخط) من الشبكة أو الكاش، وأبطأ الموارد، وحجم كاش الأوفلاين. مفيش أي بيانات بتتبعت بره جهازك.'));
 var row=el('div','mergeRow');
 var bShow=el('button','mergeBtn2','⚡ قِس سرعة الفتح والحجم');bShow.id='mgPerf151';
 var bDl=el('button','mergeBtn2','⬇️ نزّل التقرير PNG');bDl.id='mgPerfDl151';
 [bShow,bDl].forEach(function(b){b.type='button';b.style.minHeight='48px';row.appendChild(b)});
 card.appendChild(row);
 var out=el('div','mergeOut','دوس «قِس سرعة الفتح والحجم» عشان تشوف أرقام جهازك الحقيقية.');
 out.id='mgPerfOut151';out.setAttribute('aria-live','polite');
 card.appendChild(out);
 var holder=el('div');holder.id='mgPerfHolder151';card.appendChild(holder);
 function draw151(a){
  var W=720,H=460,cv=document.createElement('canvas');cv.width=W;cv.height=H;
  var c=cv.getContext('2d');
  c.fillStyle='#fff7e6';c.fillRect(0,0,W,H);
  c.direction='rtl';c.textAlign='center';
  c.fillStyle='#3b2a12';c.font='800 27px Kufi110,sans-serif';
  c.fillText('مقياس الفتح والمكتبة — '+a.score+'/100',W/2,40);
  c.font='700 19px Kufi110,sans-serif';c.fillStyle='#8a6d3b';
  c.fillText('أول تفاعل '+(a.dcl==null?'؟':a.dcl+'ms')+' · تحميل كامل '+(a.load==null?'؟':a.load+'ms')+
   ' · نزل من الشبكة '+kb151(a.totalTransfer),W/2,72);
  var names=Object.keys(a.groups).sort(function(x,y){
   return a.groups[y].decoded-a.groups[x].decoded}).slice(0,6);
  var maxD=Math.max.apply(null,names.map(function(n){return a.groups[n].decoded}).concat([1]));
  names.forEach(function(n,i){
   var g=a.groups[n],y=104+i*54;
   c.textAlign='right';c.fillStyle='#3b2a12';c.font='800 19px Kufi110,sans-serif';
   c.fillText(n,W-24,y+22);
   var bw=Math.max(8,(g.decoded/maxD)*380);
   c.fillStyle=i===0?'#dc2626':'#0f766e';
   c.fillRect(W-24-250-bw,y,bw,26);
   c.textAlign='left';c.fillStyle='#8a6d3b';c.font='700 17px Kufi110,sans-serif';
   c.fillText(kb151(g.decoded)+(g.transfer===0&&g.decoded>0?' (كاش)':''),16,y+22)});
  c.textAlign='center';c.fillStyle='#8a6d3b';c.font='700 17px Kufi110,sans-serif';
  c.fillText(a.verdict+' · '+a.resources+' مورد',W/2,H-18);
  cv.style.cssText='width:min(100%,560px);height:auto;border-radius:16px;border:1px solid #2b3263;display:block;margin:8px auto;background:#fff7e6';
  cv.setAttribute('role','img');
  cv.setAttribute('aria-label','تقرير سرعة فتح الاستوديو وحجم أجزائه، الدرجة '+a.score+' من 100');
  holder.textContent='';holder.appendChild(cv);
  lastCv151=cv;return cv}
 function render151(){
  var a=measure151();last151=a;draw151(a);
  var lines=['⚡ درجة الفتح: '+a.score+'/100 — '+a.verdict,
   'أول تفاعل (DCL): '+(a.dcl==null?'غير متاح':a.dcl+'ms')+
   ' · تحميل كامل: '+(a.load==null?'غير متاح':a.load+'ms')+
   ' · أول بايت: '+(a.ttfb==null?'غير متاح':a.ttfb+'ms'),
   'الموارد: '+a.resources+' · نزل من الشبكة '+kb151(a.totalTransfer)+
   ' · الحجم الكلي بعد الفك '+kb151(a.totalDecoded),'— الأجزاء:'];
  Object.keys(a.groups).sort(function(x,y){return a.groups[y].decoded-a.groups[x].decoded})
   .forEach(function(n){var g=a.groups[n];
    lines.push('• '+n+': '+g.n+' ملف · '+kb151(g.decoded)+
     (g.transfer===0&&g.decoded>0?' (من الكاش، صفر شبكة)':' · شبكة '+kb151(g.transfer))+
     ' · '+g.ms+'ms')});
  if(a.slowest.length){lines.push('— أبطأ الموارد:');
   a.slowest.forEach(function(it){
    lines.push('• '+it.name+' — '+it.ms+'ms · '+kb151(it.decoded)+(it.cached?' (كاش)':''))})}
  if(!a.groups['مكتبة الصور'])
   lines.push('✅ مكتبة الصور ما نزلتش مع الفتح — بتتحمل كسولًا عند الحاجة بس.');
  if(!a.groups['محرر المسارات editor.js'])
   lines.push('✅ محرر المسارات ما نزلش مع الفتح — كسول عند أول ضغطة.');
  out.textContent=lines.join('\n');
  /* كاش الأوفلاين والتخزين: قياس غير متزامن يُلحق بالنتيجة */
  var extra=[];
  var jobs=[];
  if(window.caches&&caches.keys)jobs.push(caches.keys().then(function(keys){
   return Promise.all(keys.map(function(k){
    return caches.open(k).then(function(cache){return cache.keys()})
     .then(function(reqs){extra.push('كاش «'+clean151(k,60)+'»: '+reqs.length+' ملف')})
     .catch(function(){})}))}).catch(function(){}));
  if(navigator.storage&&navigator.storage.estimate)
   jobs.push(navigator.storage.estimate().then(function(e){
    if(e)extra.push('تخزين الموقع على جهازك: '+kb151(e.usage||0)+
     (e.quota?' من '+kb151(e.quota)+' متاحة':'')+
     ' (مشاريعك وكاش الأوفلاين معًا)')}).catch(function(){}));
  Promise.all(jobs).then(function(){
   if(extra.length&&last151===a)
    out.textContent+='\n— التخزين والأوفلاين:\n'+extra.map(function(s){return '• '+s}).join('\n');
   a.storageLines=extra});
  return a}
 bShow.onclick=function(){render151()};
 bDl.onclick=function(){
  if(!lastCv151)render151();
  if(!lastCv151||!lastCv151.toBlob)return;
  lastCv151.toBlob(function(blob){
   if(!blob)return;var a=document.createElement('a');
   a.href=URL.createObjectURL(blob);a.download='anim-open-speed.png';
   document.body.appendChild(a);a.click();
   setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},800)},'image/png')};
 U.r151={measure:measure151,render:render151,last:function(){return last151}};
}catch(e){}})();


/* ===== جولة 163: مصمم المؤثرات الصوتية الإجرائي =====
   الصوت كان أضعف جانب (9.2) ومؤثرات المشاهد هفيف ورنين فقط.
   هذا القسم يولّد 12 مؤثرًا أصليًا برمجيًا بالكامل (WebAudio،
   بلا أي ملف صوتي خارجي وبلا ترخيص وبلا مفاتيح حفظ جديدة):
   معاينة فورية، تحكم في الحدة والسرعة ومستوى الصوت، رسم موجة
   الصوت، قياس الذروة والمدة، وتنزيل WAV جاهز للتركيب في أي
   محرر أو قصة عمودية. التوليد OfflineAudioContext فيخرج نفس
   الصوت في المعاينة والملف المنزّل. */
(function(){try{
 var U=window.__mergeUnified;if(!U)return;
 var card=document.querySelector('.mergeCard');if(!card)return;
 function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;
  if(txt!=null)e.textContent=txt;return e}
 function clamp162(v,a,b){v=+v;if(!(v>=a))return a;return v>b?b:v}
 /* --- لبنات التوليد --- */
 function noiseBuf162(ctx,sec){
  var n=Math.max(1,Math.round(ctx.sampleRate*sec));
  var b=ctx.createBuffer(1,n,ctx.sampleRate),d=b.getChannelData(0),last=0;
  for(var i=0;i<n;i++){var w=Math.random()*2-1;last=(last+0.02*w)/1.02;d[i]=w*0.55+last*2.2}
  return b}
 function tone162(ctx,dest,type,f0,f1,t0,dur,vol){
  var o=ctx.createOscillator(),g=ctx.createGain();
  o.type=type;o.frequency.setValueAtTime(Math.max(20,f0),t0);
  o.frequency.exponentialRampToValueAtTime(Math.max(20,f1),t0+dur);
  g.gain.setValueAtTime(0.0001,t0);
  g.gain.exponentialRampToValueAtTime(Math.max(0.0002,vol),t0+Math.min(0.03,dur*0.25));
  g.gain.exponentialRampToValueAtTime(0.0001,t0+dur);
  o.connect(g);g.connect(dest);o.start(t0);o.stop(t0+dur+0.05)}
 function noise162(ctx,dest,t0,dur,vol,fType,f0,f1,q,hold){
  var s=ctx.createBufferSource();s.buffer=noiseBuf162(ctx,dur+0.1);
  var f=ctx.createBiquadFilter();f.type=fType;f.Q.value=q||0.8;
  f.frequency.setValueAtTime(Math.max(30,f0),t0);
  f.frequency.exponentialRampToValueAtTime(Math.max(30,f1),t0+dur);
  var g=ctx.createGain();
  g.gain.setValueAtTime(0.0001,t0);
  g.gain.exponentialRampToValueAtTime(Math.max(0.0002,vol),t0+Math.min(0.05,dur*0.3));
  if(hold)g.gain.setValueAtTime(Math.max(0.0002,vol),t0+dur*0.72);
  g.gain.exponentialRampToValueAtTime(0.0001,t0+dur);
  s.connect(f);f.connect(g);g.connect(dest);s.start(t0);s.stop(t0+dur+0.05)}
 /* كل مؤثر: مدة أساسية ودالة ترسمه على سياق بمعامل حدة p وسرعة r */
 var FX162=[
  {id:'steps',name:'👣 خطوات',dur:1.6,fn:function(c,d,p,r){
    for(var i=0;i<4;i++){var t=i*0.38/r;
     noise162(c,d,t,0.11/r,0.5,'lowpass',420*p,140*p,0.7);
     tone162(c,d,'sine',95*p,55*p,t,0.12/r,0.35)}}},
  {id:'knock',name:'🚪 طرق باب',dur:1.1,fn:function(c,d,p,r){
    [0,0.32,0.64].forEach(function(t){t=t/r;
     tone162(c,d,'sine',190*p,120*p,t,0.16/r,0.8);
     noise162(c,d,t,0.05/r,0.35,'bandpass',900*p,700*p,2)})}},
  {id:'bell',name:'🔔 جرس مدرسة',dur:1.8,fn:function(c,d,p,r){
    [1568,2093,2637].forEach(function(f,i){
     tone162(c,d,'sine',f*p,f*p*0.999,0,1.6/r,0.32/(i+1))});
    tone162(c,d,'sine',1568*p,1560*p,0.55/r,1.1/r,0.22)}},
  {id:'rain',name:'🌧️ مطر',dur:2.4,fn:function(c,d,p,r){
    noise162(c,d,0,2.3/r,0.34,'lowpass',2600*p,1800*p,0.4,true);
    noise162(c,d,0,2.3/r,0.16,'highpass',3200*p,3200*p,0.4,true)}},
  {id:'thunder',name:'⛈️ رعد',dur:2.6,fn:function(c,d,p,r){
    noise162(c,d,0,0.25/r,0.7,'lowpass',900*p,200*p,0.6);
    noise162(c,d,0.08/r,2.4/r,0.55,'lowpass',240*p,60*p,0.5);
    tone162(c,d,'sine',62*p,34*p,0.05/r,2.2/r,0.5)}},
  {id:'wind',name:'🌬️ رياح',dur:2.4,fn:function(c,d,p,r){
    noise162(c,d,0,2.3/r,0.4,'bandpass',420*p,980*p,1.4,true);
    noise162(c,d,0.7/r,1.6/r,0.3,'bandpass',900*p,380*p,1.4)}},
  {id:'jump',name:'🐸 قفزة كرتونية',dur:0.55,fn:function(c,d,p,r){
    tone162(c,d,'sine',320*p,980*p,0,0.42/r,0.55);
    tone162(c,d,'triangle',640*p,1500*p,0.03/r,0.36/r,0.2)}},
  {id:'success',name:'🏆 نجاح',dur:1.2,fn:function(c,d,p,r){
    [523,659,784,1047].forEach(function(f,i){
     tone162(c,d,'triangle',f*p,f*p,i*0.14/r,0.55/r,0.4)})}},
  {id:'error',name:'❌ خطأ',dur:0.7,fn:function(c,d,p,r){
    tone162(c,d,'square',220*p,196*p,0,0.28/r,0.22);
    tone162(c,d,'square',185*p,165*p,0.3/r,0.34/r,0.22)}},
  {id:'whistle',name:'🎵 صفارة',dur:1.0,fn:function(c,d,p,r){
    var o=c.createOscillator(),g=c.createGain(),lfo=c.createOscillator(),lg=c.createGain();
    o.type='sine';o.frequency.value=2100*p;
    lfo.frequency.value=28*r;lg.gain.value=140*p;
    lfo.connect(lg);lg.connect(o.frequency);
    g.gain.setValueAtTime(0.0001,0);
    g.gain.exponentialRampToValueAtTime(0.32,0.06/r);
    g.gain.exponentialRampToValueAtTime(0.0001,0.9/r);
    o.connect(g);g.connect(d);o.start(0);lfo.start(0);
    o.stop(0.95/r);lfo.stop(0.95/r)}},
  {id:'page',name:'📄 قلب صفحة',dur:0.6,fn:function(c,d,p,r){
    noise162(c,d,0,0.5/r,0.42,'bandpass',1400*p,3400*p,1.1);
    noise162(c,d,0.18/r,0.34/r,0.3,'highpass',2600*p,2600*p,0.5)}},
  {id:'heart',name:'💓 نبض قلب',dur:1.7,fn:function(c,d,p,r){
    [0,0.24,0.85,1.09].forEach(function(t,i){t=t/r;
     tone162(c,d,'sine',68*p,44*p,t,0.2/r,i%2?0.5:0.85)})}}
 ];
 var cur162=FX162[0],lastBuf162=null,lastMeta162=null,actx162=null;
 function params162(){
  return {pitch:clamp162(pitchIn.value,0.5,2),
   rate:clamp162(rateIn.value,0.5,2),
   vol:clamp162(volIn.value,0.1,1)}}
 function renderFx162(fx,pr){
  var dur=fx.dur/pr.rate+0.15,sr=44100;
  var oc=new OfflineAudioContext(1,Math.ceil(sr*dur),sr);
  var master=oc.createGain();master.gain.value=pr.vol*0.9;
  var comp=oc.createDynamicsCompressor();
  master.connect(comp);comp.connect(oc.destination);
  fx.fn(oc,master,pr.pitch,pr.rate);
  return oc.startRendering().then(function(buf){
   var d=buf.getChannelData(0),peak=0,sum=0;
   for(var i=0;i<d.length;i++){var a=Math.abs(d[i]);
    if(a>peak)peak=a;sum+=d[i]*d[i]}
   return {buf:buf,peak:peak,rms:Math.sqrt(sum/Math.max(1,d.length)),
    dur:buf.duration}})}
 function wavBlob162(buf){
  var d=buf.getChannelData(0),sr=buf.sampleRate,n=d.length;
  var ab=new ArrayBuffer(44+n*2),v=new DataView(ab);
  function ws(off,s){for(var i=0;i<s.length;i++)v.setUint8(off+i,s.charCodeAt(i))}
  ws(0,'RIFF');v.setUint32(4,36+n*2,true);ws(8,'WAVEfmt ');
  v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);
  v.setUint32(24,sr,true);v.setUint32(28,sr*2,true);
  v.setUint16(32,2,true);v.setUint16(34,16,true);
  ws(36,'data');v.setUint32(40,n*2,true);
  for(var i=0;i<n;i++){var s=Math.max(-1,Math.min(1,d[i]));
   v.setInt16(44+i*2,s<0?s*32768:s*32767,true)}
  return new Blob([ab],{type:'audio/wav'})}
 function drawWave162(res){
  var W=720,H=300,cv=document.createElement('canvas');
  cv.width=W;cv.height=H;var c=cv.getContext('2d');
  c.fillStyle='#fff7e6';c.fillRect(0,0,W,H);
  c.direction='rtl';c.textAlign='center';
  c.fillStyle='#3b2a12';c.font='800 30px Kufi110,sans-serif';
  c.fillText('مؤثر: '+cur162.name.replace(/^\S+\s/,''),W/2,44);
  c.font='700 20px Kufi110,sans-serif';c.fillStyle='#8a6d3b';
  c.fillText('المدة '+res.dur.toFixed(2)+' ثانية · الذروة '+
   Math.round(res.peak*100)+'% · متوسط القوة '+
   Math.round(res.rms*100)+'%'+(res.peak>0.98?' · ⚠️ قريب من التشويش':''),
   W/2,78);
  var d=res.buf.getChannelData(0),mid=190,amp=78,cols=160;
  c.strokeStyle='#0f766e';c.lineWidth=3;c.beginPath();
  for(var x=0;x<cols;x++){
   var s0=Math.floor(x*d.length/cols),s1=Math.floor((x+1)*d.length/cols);
   var mx=0;for(var i=s0;i<s1;i+=Math.max(1,Math.floor((s1-s0)/24)))
    mx=Math.max(mx,Math.abs(d[i]));
   var px=40+x*(W-80)/cols;
   c.moveTo(px,mid-mx*amp);c.lineTo(px,mid+mx*amp)}
  c.stroke();
  c.strokeStyle='#dc2626';c.lineWidth=1.5;
  c.beginPath();c.moveTo(40,mid-amp);c.lineTo(W-40,mid-amp);
  c.moveTo(40,mid+amp);c.lineTo(W-40,mid+amp);c.stroke();
  cv.style.cssText='width:min(100%,560px);height:auto;border-radius:16px;border:1px solid #2b3263;display:block;margin:8px auto;background:#fff7e6';
  cv.setAttribute('role','img');
  cv.setAttribute('aria-label','موجة صوت مؤثر '+cur162.name+
   ' مدته '+res.dur.toFixed(2)+' ثانية وذروته '+Math.round(res.peak*100)+'%');
  holder162.textContent='';holder162.appendChild(cv);return cv}
 function preview162(play){
  var pr=params162();
  return renderFx162(cur162,pr).then(function(res){
   lastBuf162=res.buf;lastMeta162={id:cur162.id,peak:res.peak,
    rms:res.rms,dur:res.dur,pitch:pr.pitch,rate:pr.rate,vol:pr.vol};
   drawWave162(res);
   out162.textContent='🎧 '+cur162.name+' — مدة '+res.dur.toFixed(2)+
    ' ثانية، ذروة '+Math.round(res.peak*100)+'%، حدة ×'+pr.pitch.toFixed(2)+
    '، سرعة ×'+pr.rate.toFixed(2)+'، مستوى '+Math.round(pr.vol*100)+
    '%. '+(res.peak>0.98?'⚠️ الذروة قريبة من التشويش — قلّل المستوى.':
    'جاهز للتنزيل WAV أو التركيب في قصتك.');
   if(play){
    if(!actx162)actx162=new (window.AudioContext||window.webkitAudioContext)();
    if(actx162.state==='suspended')actx162.resume();
    var src=actx162.createBufferSource();src.buffer=res.buf;
    src.connect(actx162.destination);src.start()}
   return res}).catch(function(e){
    out162.textContent='⚠️ تعذر توليد المؤثر على هذا الجهاز: '+
     String(e&&e.message||e).slice(0,80);return null})}
 /* --- الواجهة --- */
 card.appendChild(el('h3',null,'١٥) مصمم المؤثرات الصوتية — ١٢ مؤثرًا مولّدًا على جهازك'));
 card.appendChild(el('p',null,'مؤثرات أصلية تُولّد برمجيًا لحظيًا (خطوات، مطر، رعد، جرس، نبض…) بلا ملفات خارجية وبلا حقوق. اختر مؤثرًا، عدّل الحدة والسرعة والمستوى، اسمعه، ونزّله WAV تركّبه في قصتك العمودية أو أي محرر.'));
 var grid162=el('div','mergeRow');grid162.id='mgSfxGrid162';
 FX162.forEach(function(fx){
  var b=el('button','mergeBtn2',fx.name);b.type='button';
  b.id='mgSfx162-'+fx.id;b.style.minHeight='48px';
  b.setAttribute('aria-label','اختيار ومعاينة مؤثر '+fx.name);
  b.onclick=function(){cur162=fx;preview162(true)};
  grid162.appendChild(b)});
 card.appendChild(grid162);
 function slider162(id,label,min,max,step,val){
  var row=el('div','mergeRow');
  var lab=el('label',null,label);lab.setAttribute('for',id);
  lab.style.cssText='font-weight:700;min-height:48px;display:flex;align-items:center';
  var inp=document.createElement('input');
  inp.type='range';inp.id=id;inp.min=min;inp.max=max;inp.step=step;inp.value=val;
  inp.style.cssText='flex:1;min-height:48px';
  inp.setAttribute('aria-label',label);
  var val162=el('span',null,'×'+(+val).toFixed(2));
  val162.style.cssText='font-weight:800;min-width:52px;text-align:center';
  inp.oninput=function(){val162.textContent=
   (id==='mgSfxVol162'?Math.round(inp.value*100)+'%':'×'+(+inp.value).toFixed(2))};
  inp.onchange=function(){preview162(false)};
  row.appendChild(lab);row.appendChild(inp);row.appendChild(val162);
  card.appendChild(row);return inp}
 var pitchIn=slider162('mgSfxPitch162','الحدة',0.5,2,0.05,1);
 var rateIn=slider162('mgSfxRate162','السرعة',0.5,2,0.05,1);
 var volIn=slider162('mgSfxVol162','المستوى',0.1,1,0.05,0.85);
 document.getElementById('mgSfxVol162').nextSibling.textContent='85%';
 var row162=el('div','mergeRow');
 var bPlay=el('button','mergeBtn2','▶️ اسمع المؤثر');bPlay.id='mgSfxPlay162';
 var bDl=el('button','mergeBtn2','⬇️ نزّل WAV');bDl.id='mgSfxDl162';
 [bPlay,bDl].forEach(function(b){b.type='button';b.style.minHeight='48px';
  row162.appendChild(b)});
 card.appendChild(row162);
 var out162=el('div','mergeOut','دوس أي مؤثر فوق عشان تسمعه وتشوف موجته وذروته.');
 out162.id='mgSfxOut162';out162.setAttribute('aria-live','polite');
 card.appendChild(out162);
 var holder162=el('div');holder162.id='mgSfxHolder162';
 card.appendChild(holder162);
 bPlay.onclick=function(){preview162(true)};
 bDl.onclick=function(){
  preview162(false).then(function(res){
   if(!res)return;
   var blob=wavBlob162(res.buf),a=document.createElement('a');
   a.href=URL.createObjectURL(blob);
   a.download='sfx-'+cur162.id+'.wav';
   document.body.appendChild(a);a.click();
   setTimeout(function(){URL.revokeObjectURL(a.href);a.remove()},800);
   out162.textContent+=' ⬇️ نزل sfx-'+cur162.id+'.wav ('+
    Math.round(blob.size/1024)+'KB).'})};
 U.r163={list:FX162.map(function(f){return f.id}),
  render:function(id){var fx=FX162.filter(function(f){return f.id===id})[0];
   if(fx)cur162=fx;return preview162(false)},
  last:function(){return lastMeta162},
  wavSize:function(){return lastBuf162?wavBlob162(lastBuf162).size:0}};
}catch(e){}})();

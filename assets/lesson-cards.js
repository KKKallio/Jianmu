/* Shared one-question-at-a-time exercise template for every lesson section. */
(function(){
function init(){
 const normalize=v=>String(v??'').normalize('NFKC').toLocaleLowerCase('nl-NL').trim().replace(/[.!?]+$/,'').trim().replace(/\s+/g,' ');
 const lessonId=location.pathname.includes('day-020')?'day-020':location.pathname.includes('day-019')?'day-019':location.pathname.includes('day-018')?'day-018':location.pathname.includes('day-017')?'day-017':location.pathname.includes('day-016')?'day-016':location.pathname.includes('day-015')?'day-015':location.pathname.includes('day-014')?'day-014':location.pathname.includes('day-013')?'day-013':location.pathname.includes('day-012')?'day-012':location.pathname.includes('day-011')?'day-011':location.pathname.includes('day-010')?'day-010':location.pathname.includes('day-009')?'day-009':location.pathname.includes('day-008')?'day-008':location.pathname.includes('day-007')?'day-007':location.pathname.includes('day-003')?'day-003':location.pathname.includes('day-002')?'day-002':'day-001';
 const explanations={"day-001":{"grammar":["情态动词 kan 与 ik 搭配；后面的 drinken 用原形。 · With ik, use kan; the main verb stays in the infinitive.","时间状语 Vandaag 放在句首时，限定动词 werk 必须紧跟其后。 · After fronted Vandaag, the finite verb werk comes next.","afspreken 是可分动词：we spreken ... af。 · The separable verb afspreken splits in a main clause.","wil 后接动词原形 afspreken。 · After wil, use the infinitive afspreken."],"listening":["对话明确提到 Amsterdam。 · The dialogue explicitly mentions Amsterdam.","half tien 是九点半（09:30），不是十点半。 · Half tien means 09:30.","Lisa 说她已经有预约：ik heb een afspraak。 · Lisa already has an appointment.","他们约在车站旁的咖啡馆。 · They agree to meet at the café beside the station."],"reading":["邮件邀请的日期是 donderdag（星期四）。 · The invitation specifies Thursday.","half tien 表示 09:30。 · Half tien is 09:30.","邮件要求 Emma 回复能否赴约。 · Emma is asked to confirm whether she can attend."],"knm":["不能赴约时应尽早通知家庭医生诊所，以便取消或改期。 · Contact the GP practice promptly to cancel or reschedule."],"review":["woon 是 ik 的现在时形式；国家名称为 Nederland。 · Use ik woon and the country name Nederland.","spreekt 与 zij/ze 搭配；语言名称是 Nederlands。 · Use zij/ze spreekt Nederlands.","情态动词 kan 放在第二位置，werken 留在句末。 · Put kan in second position and werken at the end.","gaan 的完成时使用 zijn：ik ben gegaan。 · The perfect tense of gaan takes zijn."]},"day-002":{"grammar":["geen 否定不定名词 melk；niet 通常否定形容词等。 · Use geen to negate an indefinite noun.","ei 的复数是 eieren，冠词变为 de。 · The plural of ei is eieren.","goedkoop 是形容词，因此用 niet 否定。 · Negate the adjective goedkoop with niet.","banaan 的复数是 bananen。 · The plural of banaan is bananen."],"listening":["对话说牛奶在奶酪旁边：naast de kaas。 · The milk is next to the cheese.","牛奶价格是 €1,50。 · The dialogue gives the price as €1.50.","Emma 买两盒牛奶：twee pakken。 · Emma buys two cartons."],"reading":["购物清单提到缺少 melk en brood。 · The shopping message says milk and bread are needed.","Lisa 说的时间是 17:30。 · Lisa gives 17:30 as the time."],"knm":["带有 statiegeld 标志的容器应送到回收点退押金。 · Return eligible containers to a collection point for the deposit."],"review":["ik 搭配情态动词 kan，不是 kun。 · The correct first-person form is kan.","gaan 的完成时助动词是 zijn：ben gegaan。 · Gaan takes zijn in the perfect tense.","drinken 的完成时通常用 hebben：heb gedronken。 · Drinken normally takes hebben.","荷兰语 half tien 是九点半。 · Dutch half tien means 09:30.","ik 后面用 kan。 · Use kan after ik."]}};
 explanations['day-003']={grammar:['moet 是 ik 的现在时形式；另一个动词用原形放在句末。 · Use moet with ik and place the main infinitive at the end.','uitstappen 是可分动词，主句中前缀 uit 放句末。 · The separable prefix uit goes to the end.','地点状语前置时，限定动词 neem 仍在第二位置。 · With a fronted place phrase, neem remains second.','moeten 后接动词原形 lopen。 · The modal moeten takes the infinitive lopen.'],listening:['对话从 Amsterdam Centraal 开始。 · The dialogue begins at Amsterdam Centraal.','对方建议乘坐 tram 2。 · The traveler recommends tram 2.','对方明确说 Nee, dat hoeft niet。 · The traveler says no transfer is needed.','应在 Museumplein 下车。 · Get off at Museumplein.','左转之后博物馆位于右侧。 · After turning left, the museum is on the right.'],reading:['Lisa 说火车晚点：vertraging。 · Lisa says her train is delayed.','twintig minuten later 是晚二十分钟。 · Twintig means twenty.','她要求在 hoofdingang（正门）等候。 · She asks Emma to wait at the main entrance.','她提议先去咖啡馆喝咖啡。 · They plan to have coffee.'],knm:['使用 OVpay 乘车需要进站／上车刷卡及出站／下车刷卡。 · OVpay requires checking in and out.','出发前应查看时刻表及晚点情况。 · Check the timetable and delays.','进出站应使用同一张卡或同一部手机。 · Use the same card or phone to check out.'],review:['ik 搭配 kan。 · The modal form with ik is kan.','geen 否定不定名词 melk。 · Use geen with an indefinite noun.','ei 的复数是 eieren，复数冠词为 de。 · The plural is de eieren.','gaan 的完成时使用 ben。 · Gaan takes zijn in the perfect tense.','half tien 表示九点半。 · Half tien is 09:30.','ik moet 后接完整动词原形 uitstappen。 · Use moet with ik and the infinitive uitstappen.']};
 explanations['day-007']={"grammar":["可分动词 aanvragen 的目的结构为 aan te vragen。 · Put te between the separable prefix and the verb.","om ... te bewijzen 表示目的。 · Use te before bewijzen to express purpose.","inschrijven 在目的结构中变为 in te schrijven。 · Use in te schrijven.","不必等待用 hoeft niet te wachten。 · Use hoeft niet te for no obligation.","ik moet 表示我必须。 · Ik moet means I must.","Dat hoeft niet 表示那不是必须的。 · Dat hoeft niet means it is unnecessary."],"listening":["Emma 来市政府办理登记。 · Emma comes to register.","Emma 出示护照。 · She shows her passport.","工作人员要求填写地址与出生日期。 · The form asks for address and date of birth.","ongeveer tien minuten 是大约十分钟。 · Approximately ten minutes."],"reading":["邮件明确说明登记搬家。 · The confirmation is for reporting a move.","要求携带有效身份证件。 · Bring a valid identity document.","预约为周四十点半。 · The appointment is Thursday at 10:30.","U hoeft ... niet 表示不必在家填表。 · The form need not be completed at home."],"knm":["应核对市政府官网与预约确认。 · Check the official municipality website and confirmation.","无法赴约时应及时取消或改期。 · Cancel or reschedule promptly.","不同业务和市政府的预约要求不同。 · Requirements depend on the service and municipality."],"review":["句首 Daarna 后变位动词 ga 仍居第二位。 · Ga remains in second position.","belt 后需要宾语代词 me。 · Use object pronoun me.","geen 否定不定名词 warm water。 · Use geen with an indefinite noun.","gaan 的完成时用 ben。 · Gaan takes zijn.","ik ziek ben 是 omdat 从句的正确语序。 · The verb goes last in the omdat clause.","ik 搭配 kan。 · Use kan with ik."]};
 explanations['day-008']={"grammar":["als 从句中 ik 搭配 ben，动词放在从句末尾。 · Use ben with ik at the end of the als clause.","前置条件从句后主句倒装为 kom ik。 · After a fronted condition, use the inversion kom ik.","ik 搭配 kan，动词组 kan werken 位于从句末尾。 · Use kan with ik; kan werken closes the subordinate clause.","de vergadering 是单数，因此用 begint。 · The singular subject de vergadering takes begint.","ik 的 zijn 形式是 ben。 · The form of zijn with ik is ben.","dat 从句中情态动词与原形为 kan werken。 · The final verb cluster is kan werken."],"listening":["Emma 明确说 Ik bel om me ziek te melden。 · Emma calls to report sick.","Emma 今天不能工作。 · Emma cannot work today.","如果明天好转，Emma 会通知主管。 · Emma will update her supervisor if she feels better tomorrow.","她预计周五返岗，但尚未确定。 · She expects to return Friday but is not certain."],"reading":["邮件开头明确表示 ziekmelden。 · The message is a sick-leave notice.","Emma 说 vandaag niet werken。 · Emma cannot work today.","预计返岗日为 vrijdag。 · The expected return day is Friday.","Ik houd je op de hoogte 表示保持信息更新。 · She promises to keep Mark informed."],"knm":["生病应按雇主的病假报告流程通知。 · Follow your employer's sickness-reporting procedure.","职业健康医生负责工作能力相关的医疗评估。 · The occupational physician handles medical fitness-for-work questions.","主管通常无权要求员工提供具体诊断。 · A supervisor generally cannot require a diagnosis."],"review":["可分动词 inschrijven 在目的结构中为 in te schrijven。 · Use in te schrijven after om.","不必用 hoeft niet te 表示。 · Use hoeft niet te for no obligation.","Daarna 位于句首，主句倒装为 ga ik。 · Fronted Daarna gives ga ik.","omdat 从句的动词 ben 放句末。 · Put ben at the end of the omdat clause.","gaan 的完成时使用 ben。 · The perfect tense of gaan takes ben.","否定不定名词 warm water 用 geen。 · Use geen with an indefinite noun."]};
 explanations['day-012']={"grammar":["laten 的 ik 形式是 laat。 · The ik form of laten is laat.","在 kunnen 后用不定式 laten。 · Use the infinitive laten after kunnen.","zodat 从句的情态动词是 kan。 · The modal in the zodat clause is kan.","从句的变位动词 is 位于末尾。 · Is comes last in this subordinate clause.","als 表示条件。 · Als introduces a condition."],"listening":["客户要开立支付账户。 · The customer wants a current account.","工作人员要求身份证明。 · The employee asks for ID.","银行应用可设置付款限额。 · The app can set a payment limit.","遗失银行卡应立即冻结。 · Block a lost card promptly."],"reading":["银行先核实身份。 · The bank first verifies identity.","信息在安全银行环境内提供。 · Information is provided in the secure banking environment.","PIN 不能透露给别人。 · Never share your PIN.","使用官方渠道联系银行。 · Use official bank channels."],"knm":["PIN 应保密。 · Keep your PIN private.","异常扣款应通过官方渠道联系银行。 · Contact the bank through official channels about an unfamiliar debit.","不同银行条件不同。 · Bank requirements vary."],"review":["als 从句使用 is。 · Use is in the als clause.","复数 slaapkamers 搭配 zijn。 · Plural slaapkamers takes zijn.","zou 后接 kunnen。 · Use kunnen after zou.","liever 表示更愿意。 · Liever expresses preference.","句首 voordat 从句后主句倒装。 · Invert after a fronted voordat clause.","geen 否定不定名词。 · Geen negates an indefinite noun."]};
 explanations['day-018']={"grammar": ["从句用 ik mis。 · Use ik mis in the subordinate clause.", "前置从句后主句倒装。 · Invert the main clause after a fronted subordinate clause.", "ook als 表示即使。 · Ook als means even if.", "te 后用原形。 · Use the infinitive after te.", "te 放在 over 和 stappen 之间。 · Place te between over and stappen.", "介词短语可直接接名词。 · The phrase can take a noun directly."], "listening": ["广播说明道岔故障。 · The announcement mentions a points failure.", "广播预计多花约 45 分钟。 · The announcement estimates about 45 extra minutes.", "广播说 voorzijde。 · The announcement says at the front.", "工作人员提到经 Schiphol 绕行。 · The employee suggests travelling via Schiphol.", "Emma 提到重要会议。 · Emma mentions an important meeting.", "工作人员建议保留行程资料。 · The employee advises keeping the travel details."], "reading": ["通知比较计划与实际抵达时间。 · The notice compares scheduled and actual arrival.", "45 分钟在 30 至 59 分钟区间。 · 45 minutes falls in the 30–59 range.", "通知写明三个月内。 · The notice gives a three-month deadline.", "通知列出起终点、日期和时间。 · The notice lists both stations, the date and arrival time.", "通知写明电子邮件。 · The notice says by email.", "自订出租车费用不自动赔偿。 · Self-arranged taxi costs are not automatically reimbursed."], "knm": ["9292 是公共交通路线规划工具。 · 9292 is a public transport journey planner.", "赔偿需核对承运方规则。 · Check the operator’s compensation rules.", "18.40 的一半是 9.20。 · Half of 18.40 is 9.20.", "车票和行程是申请依据。 · Ticket and journey details support a claim."], "review": ["让步从句前置，主句倒装。 · Invert the main clause after although.", "间接是非问句用 of。 · Use of for an indirect yes/no question.", "第二个 er 指代数量。 · The second er stands for the counted noun.", "现在时被动用 wordt 加过去分词。 · Use wordt plus a past participle.", "从句中可分动词合写。 · Join the separable verb in the subordinate clause.", "替代动作使用 te 加不定式。 · Use a te-infinitive for the alternative action."]};
 explanations['day-020']={"grammar": ["uiterlijk 标明最晚时间。 · Uiterlijk marks the latest time.", "tot en met 表示包含周五。 · Tot en met includes Friday.", "周一晚于所需的周六，所以用 pas。 · Monday comes later than the Saturday deadline, so use pas.", "周四比原定的周五早，al 表示已经可以取。 · Thursday is earlier than expected, so use al."], "listening": ["西区分馆本周关闭。 · The West branch is closed this week.", "北区到周一才可取，Noor 周六需要书。 · The book would only be ready in North on Monday, but Noor needs it on Saturday.", "Noor 说她预计六点半到。 · Noor says she expects to arrive at half past six.", "工作人员请她最迟周四告知，以便查看能否延长保留时间。 · The employee asks her to get in touch by Thursday so they can look into extending the hold."], "reading": ["东区分馆周二 17:00 关门。 · The East branch closes at 17:00 on Tuesday.", "需在周一正午前联系，总馆周三下午起可取。 · She should contact the library by midday on Monday to collect it from the main library from Wednesday afternoon.", "若未收到消息，图书会转到北区，周五才可取。 · Without a message, the book goes to the North branch and is ready Friday.", "通知说书已可在选定地点领取。 · The notice means the book is ready at the chosen location."], "knm": ["先询问当地馆是否有语言活动。 · Ask your local library whether it offers language activities.", "先核对预约的实际取书点和时间。 · Check the actual pickup location and time for your reservation first."], "review": ["als 从句在前，主句动词 loop 放在主语 ik 前。 · After the opening als clause, put loop before ik.", "omdat 表示原因，从句的动词 begrijp 在末尾。 · Omdat gives a reason and sends begrijp to the end of the clause.", "间接问句中主语 het filiaal 在变位动词 sluit 前。 · In the indirect question, het filiaal comes before sluit.", "用 geen 否定这里的不定名词 pas。 · Use geen to negate the indefinite noun pas here."]};
 explanations['day-019']={"grammar": ["maandag 是起点。 · Monday is a starting point.", "三个星期是持续时长。 · Three weeks is a duration.", "geleden 位于时段之后。 · Geleden follows the length of time.", "sinds 引导从句，动词放后面。 · Sinds introduces a subordinate clause with the verb late.", "第二个 hoe 后用比较级。 · Use a comparative after the second hoe.", "这个结构用成对的 hoe。 · This structure uses a pair of hoe phrases."], "listening": ["Emma 说头痛减轻了。 · Emma says her headaches have eased.", "她说已约三周。 · She says about three weeks.", "她提到恶心。 · She mentions nausea.", "她说大多在清晨。 · She says mainly in the morning.", "医生先等血检结果。 · The doctor waits for the blood test result.", "医生预计两个工作日。 · The doctor expects two working days."], "reading": ["通知将其用于非紧急问题。 · The notice reserves it for non-urgent questions.", "通知要求说明目前使用的药物。 · The notice asks what you currently take.", "请说明症状何时出现。 · Give the time the symptom began.", "模拟通知写两个工作日内。 · The simulated notice says within two working days.", "文章请读者打电话。 · The notice directs the reader to call.", "最后一段说可申请续方。 · The last paragraph mentions repeat prescriptions."], "knm": ["共同决策可以先比较选项。 · Shared decisions can start by comparing options.", "该服务由诊所安排。 · The practice can explain its services.", "医疗保密属于职业保密义务。 · Medical confidentiality is part of professional secrecy.", "先说出对自己重要的因素。 · Explain what matters to you."], "review": ["间接是非疑问句使用 of。 · Use of in indirect yes/no questions.", "主句倒装为 ben ik。 · Invert to ben ik.", "现在时被动用 wordt。 · Use wordt for the present passive.", "er 指代已知名词。 · Er substitutes for the known noun.", "多久以前用时段加 geleden。 · Put geleden after the duration.", "两个 hoe 各配比较级。 · Each hoe introduces a comparative."]};
 explanations['day-017']={"grammar": ["间接问句用从句语序。 · Use subordinate word order.", "间接是非问句用 of。 · Use of in indirect yes/no questions.", "主语在动词组之前。 · Put the subject before the verb cluster.", "已知陈述用 dat。 · Use dat to introduce a statement.", "te 表示程度过高。 · Te marks excess.", "程度限制中使用 om … te。 · Use om … te to express the resulting limit.", "te 后接原形。 · Use the infinitive after te.", "咨询是打电话的目的。 · Seeking advice is the purpose of the call."], "listening": ["她想知道拒绝是否涉及歧视。 · She wants to know whether discrimination played a role.", "afkomst 表示出身或来源。 · Afkomst means origin.", "她保存了拒绝邮件。 · She kept the rejection email.", "另一名员工在场。 · Another employee was present.", "顾问建议书面询问并保留文件。 · The adviser suggests asking in writing and keeping records.", "顾问说还需要了解事实。 · The adviser says the facts still need reviewing."], "reading": ["文章介绍疑似歧视时的步骤。 · The passage describes steps after possible discrimination.", "第二段列出这三项。 · The second paragraph lists all three.", "第三段要求把事实与判断分开。 · The third paragraph separates facts from opinions.", "第四段直接说明沟通有时足够。 · The fourth paragraph says a conversation can suffice.", "文章还提到反歧视服务。 · The passage also mentions anti-discrimination services.", "原文区分判断和裁定赔偿。 · The text distinguishes an assessment from a damages award."], "knm": ["grondrechten 是宪法保障的基本权利。 · Constitutional rights are set out in the Constitution.", "该机构提供法律指导。 · It provides legal guidance.", "反歧视服务可提供支持。 · An anti-discrimination service can provide support.", "人权委员会可受理其权限内的请求。 · The Institute can consider cases within its remit.", "国家申诉专员处理符合条件的政府投诉。 · The Ombudsman handles qualifying complaints about public authorities.", "原始文件能记录实际内容。 · Original documents record what was said."], "review": ["首个 er 表存在，第二个表示数量指代。 · The first er introduces existence and the second marks quantity.", "从句前置后主句倒装。 · Invert after the fronted subordinate clause.", "现在时单数被动用 wordt。 · Present singular passive uses wordt.", "document 是 het 类名词。 · Document is a het-word.", "u 与 hoeft 搭配。 · Use hoeft with u.", "zodat 引出目的。 · Zodat introduces a purpose.", "电话在先，邮件在后。 · The call happened before the email.", "te 放在可分前缀后。 · Te follows the separable prefix.", "which 对应 welke，间接问句用 ik heb。 · Use welke and subordinate order.", "是非问句用 of。 · Use of for an indirect yes/no question.", "程度限制用 te … om … te。 · Use te … om … te for degree and limitation.", "hoewel 从句后用 wil ik。 · Invert to wil ik after the hoewel clause.", "hoe 引导间接问句。 · Hoe introduces the indirect question.", "zodat 引出保留邮件的目的。 · Zodat gives the purpose of keeping the email."]};
 explanations['day-016']={"grammar": ["er 指代垃圾桶。 · Er refers to the containers.", "er 放在助动词后。 · Er comes after the auxiliary.", "geen 表示数量为零。 · Geen indicates zero.", "从句动词放最后。 · The subordinate clause ends with heb.", "hoewel 引出让步。 · Hoewel introduces a concession.", "前置从句后主句倒装。 · Invert after the fronted clause.", "maar 后为主句语序。 · Maar retains main-clause order."], "listening": ["果核属于有机垃圾。 · An apple core is organic waste.", "电器可以送到回收站。 · Electrical devices can go to the recycling centre.", "分类有利于回收。 · Sorting supports recycling.", "居民说 sinds maandag。 · The resident says since Monday.", "两个用于纸和玻璃，总数三个。 · Two are for paper and glass, out of three.", "桶满后有人把袋子放在街上。 · Some leave bags in the street.", "naar verwachting morgen 表示预计明天。 · Naar verwachting morgen means expected tomorrow.", "居民希望增加容量。 · The resident proposes more capacity.", "工作人员只承诺转达。 · The employee only agrees to pass it on."], "reading": ["第一段说明目的。 · The first paragraph states the aim.", "通知写 iedere donderdag。 · The notice says every Thursday.", "废纸沿用原安排。 · The paper schedule stays the same.", "须预约，并同时遵守日期和时间。 · An appointment and the stated time are both required.", "电池应单独交到合适回收点。 · Batteries go to a suitable collection point.", "通知要求地点和问题描述。 · The notice requests the location and a description.", "会议用于帮助居民理解新规定。 · The meeting helps residents understand the changes."], "knm": ["市镇负责收集。 · Municipalities collect household waste.", "清运安排由当地市镇制定。 · Collection schedules are local.", "nascheiding 是收运后再分离。 · It means separation after collection.", "玻璃罐是包装玻璃。 · A jam jar is packaging glass.", "带押金标识的容器可退还。 · Return the deposit-marked container.", "大件垃圾按本地规则处理。 · Bulky waste procedures vary locally."], "review": ["container 是 de 类词。 · Container is a de-word.", "formulier 是 het 类词。 · Formulier is a het-word.", "te 放在可分前缀之后。 · Te follows the separable prefix.", "前置从句后主句倒装。 · Invert after the fronted clause.", "niet hoeven te 表示不必。 · Niet hoeven te indicates lack of obligation.", "单数现在时被动用 wordt。 · Singular present passive takes wordt.", "ik 搭配 laat。 · Use laat with ik.", "zodat 引出目的。 · Zodat introduces the purpose.", "填完再寄。 · Filling comes before sending.", "er 保留数量 drie。 · Er stands in for the noun.", "er geen 表示一个也没有。 · Er geen indicates none.", "助动词后用 er。 · Er follows the auxiliary.", "前置从句后用 loop ik。 · Use loop ik after the fronted clause.", "从句以 heb 结尾。 · The subordinate clause ends in heb.", "proberen 接 te 加不定式。 · Proberen takes a te-infinitive."]};
 explanations['day-015']={"grammar": ["school 是 de 类单数。 · School is a singular de-word.", "formulier 是 het 类单数。 · Formulier is a singular het-word.", "所有复数先行词都用 die。 · Plural antecedents take die.", "een 不改变 het boek 的类别。 · Een does not change the gender of boek.", "proberen 后用 te 加不定式。 · Proberen takes a te-infinitive.", "te 放在 aan 与 melden 之间。 · Place te between aan and melden.", "om … te 指出打电话的目的。 · Om … te gives the purpose of calling."], "listening": ["报名和实际入学年龄不同。 · Registration opens at three.", "孩子可从四岁开始上学。 · Children may attend from four.", "vrijwillig 表示可以自行选择。 · Vrijwillig means voluntary.", "家长说 over vijf maanden。 · The parent says in five months.", "家中主要说母语，因此重视语言支持。 · The family mainly speaks its mother tongue.", "孩子满四岁前可以先来熟悉环境。 · Children may visit before turning four.", "校长邀请家长下周二参观。 · The head invites parents next Tuesday.", "家长在对话末尾说明填表计划。 · The parent plans to fill in the form this week."], "reading": ["称呼和报名信息指向潜在新生家长。 · The greeting and enrolment details address prospective parents.", "通知分别给出日期和开始时间。 · The letter gives both date and start time.", "duurt ongeveer een uur 指大约一小时。 · Ongeveer means approximately.", "指前一句参加额外语言活动的孩子。 · The reference points to the children in the previous sentence.", "vóór 表示截止日期之前。 · Vóór means before the date.", "有些班有候补名单。 · Some groups have a waiting list."], "knm": ["四岁可以开始小学教育。 · Children may start primary school at four.", "从生日次月第一天开始。 · Attendance becomes compulsory on the first of the next month.", "自愿捐款不能作为参加活动的条件。 · Participation cannot depend on the voluntary fee.", "三岁起可以为小学报名。 · Primary school registration opens at three.", "mbo 是中等职业教育。 · Mbo denotes secondary vocational education.", "通常仍须继续学习以取得基础学历资格。 · Most must continue studying towards a basic qualification."], "review": ["从句主语 ik 用 bekijk。 · Ik takes bekijk in the subordinate clause.", "hoeft niet te 表示不必。 · Hoeft niet te expresses lack of obligation.", "单数主语的现在时被动用 wordt。 · Singular present passive takes wordt.", "后半句说明目的。 · Zodat introduces the intended result.", "ik 搭配 laat，后接不定式。 · Use laat with ik and an infinitive.", "先付款再保存凭证。 · Payment precedes saving the receipt.", "关系词回指 de school。 · Die refers back to school.", "可分前缀 aan 在 te 前。 · The separable prefix precedes te.", "vergeten 接 te 加不定式。 · Vergeten takes a te-infinitive.", "een rondleiding krijgen 表示接受导览。 · The collocation means to have a guided tour.", "wennen 和介词 aan 搭配。 · Wennen takes aan."]};
 explanations['day-014']={"grammar":["hoeft niet te 表示不必上班。 · Hoeft niet te means not required to work.","mag niet 表示不允许。 · Mag niet expresses prohibition.","terwijl 从句的变位动词位于句末。 · The finite verb goes last in a terwijl clause.","om ... te 后用动词原形 lezen。 · Om ... te takes the infinitive lezen.","句首 terwijl 从句后主句倒装：helpt mijn collega。 · Invert the main clause after a fronted terwijl clause."],"listening":["Emma 通常九点开始上班。 · Emma normally starts at nine.","排班表在工作应用中。 · The roster is in the work app.","午休为半小时。 · Lunch break is half an hour.","调班前必须先与主管商量。 · Discuss a shift swap with the supervisor first.","第一步是接受安全培训。 · Safety instruction comes first."],"reading":["安全规定在工作应用中。 · Safety rules are in the work app.","不理解操作说明时应提问。 · Ask if an instruction is unclear.","调班必须先取得批准。 · Shift changes require advance permission.","星期五下午有入职反馈谈话。 · An onboarding discussion takes place Friday afternoon."],"knm":["不清楚安全规则时应询问。 · Ask for clarification about safety rules.","生病时按规定联系主管。 · Follow the employer's sickness reporting procedure.","具体工作条件取决于法律和协议。 · Work arrangements depend on law and agreements."],"review":["omdat 从句使用句末动词 is。 · Omdat puts the finite verb last.","单数被动语态用 wordt。 · Singular present passive uses wordt.","zodat 引导目的从句。 · Zodat introduces purpose.","ik laat 是 laten 的第一人称形式。 · Ik laat is the first-person form.","als 从句使用 is。 · Use is in the als clause.","zou 后使用 kunnen。 · Zou is followed by kunnen."]};
 explanations['day-013']={"grammar":["omdat 从句动词 is 放句末。 · Is comes last in an omdat clause.","want 后保持主句语序。 · Want preserves main-clause word order.","句首 als 从句后倒装：bel ik。 · Invert the main clause: bel ik.","单数 bestelling 的被动语态用 wordt。 · Singular bestelling takes wordt.","间接是否问句使用 of。 · Use of in an indirect yes/no question."],"listening":["客户收到可疑短信。 · The customer received a suspicious SMS.","短信要求支付两欧元。 · The SMS asks for two euros.","客户没有点击链接。 · The customer did not click.","建议通过官方网站核实。 · Check via the official website."],"reading":["邮件提醒防范可疑短信。 · The message warns about suspicious SMS.","网店明确否认发送这些短信。 · The webshop denies sending the messages.","订单应在官方账户核实。 · Check the order in the official account.","泄露资料后应联系银行。 · Contact the bank after sharing sensitive data."],"knm":["通过官方应用或网站核实。 · Verify through official apps or websites.","不要分享验证码。 · Never share verification codes.","泄露银行资料应立即联系银行。 · Contact the bank promptly after exposing credentials."],"review":["zodat 引导目的从句。 · Zodat introduces a purpose clause.","ik laat 是正确变位。 · Ik laat is the correct conjugation.","als 引导条件从句。 · Als introduces a conditional clause.","gegevens 是资料的复数形式。 · Gegevens is the plural noun for data.","liever 表示更愿意。 · Liever expresses preference.","复数 slaapkamers 使用 zijn。 · Plural slaapkamers takes zijn."]};
 explanations['day-011']={"grammar":["als 从句的变位动词位于句末：is。 · The finite verb goes last in the als clause.","句首条件从句后主句倒装：controleer ik。 · Invert the main clause after a fronted conditional clause.","hoeveel 用于询问金额。 · Hoeveel asks how much.","welke 用于询问哪种费用。 · Welke asks which costs.","两个卧室是复数，因此使用 er zijn。 · Use er zijn with plural bedrooms.","一间储藏室是单数，因此使用 er is。 · Use er is with singular berging."],"listening":["基本租金为 950 欧元。 · Base rent is €950.","服务费为 45 欧元。 · Service charges are €45.","能源费用需另付。 · Utilities are paid separately.","看房时间为星期六十一点。 · The viewing is Saturday at 11."],"reading":["面积约为 65 平方米。 · The floor area is approximately 65 m².","950 加 45 等于 995 欧元。 · €950 plus €45 equals €995.","12 月 1 日起可入住。 · Available from 1 December.","广告要求提供姓名和电话。 · The listing asks for name and phone number."],"knm":["签约前核对价格、押金和条件。 · Check rent, deposit and terms before signing.","BRP 登记问题可询问市政府。 · Ask the municipality about BRP registration.","租赁纠纷可寻求适当法律或租赁援助。 · Seek appropriate rental or legal assistance."],"review":["zou 后可使用 kunnen 表达礼貌请求。 · Zou can be followed by kunnen.","liever 表示更愿意。 · Liever expresses preference.","句首 voordat 从句后主句倒装。 · Invert the main clause after a fronted voordat clause.","句首 nadat 从句后主句倒装。 · Invert after a fronted nadat clause.","geen 否定不定名词短语。 · Geen negates an indefinite noun phrase.","gaan 的完成时使用 zijn：ben gegaan。 · Gaan uses zijn in the perfect."]};
 explanations['day-010']={"grammar":["礼貌请求使用 zou + kunnen + 原形。 · A polite request uses zou + kunnen + infinitive.","对 u 的礼貌请求可用 Zou u ... kunnen ...? · Use Zou u ... kunnen ...? for a polite request.","liever 表示更愿意。 · Liever expresses a preference.","het liefst 表示最希望。 · Het liefst expresses the strongest preference.","daarom 放句首后要接变位动词 wil。 · After fronted daarom, the finite verb wil follows.","询问能否换时间时，用 Kunnen we ...? · Ask about a new time with Kunnen we ...?"],"listening":["原预约是星期四十点半。 · The original appointment is Thursday at 10:30.","Sara 临时需要上班。 · Sara unexpectedly has to work.","她九点需要送孩子上学。 · She takes her child to school at nine.","最终确认星期五下午两点十五分。 · The confirmed time is Friday at 14:15."],"reading":["原预约已取消。 · The original appointment has been cancelled.","新预约是 14:15。 · The new appointment is at 14:15.","要求提前十分钟到前台。 · Arrive at reception ten minutes early.","若仍无法赴约，应尽快联系诊所。 · Contact the practice promptly if you still cannot attend."],"knm":["无法赴约时应尽早联系。 · Contact the provider early if you cannot attend.","取消条款因机构而异。 · Cancellation terms vary by provider.","确认新的日期与确认信息。 · Verify the new date and confirmation."],"review":["句首 voordat 从句后主句动词先行。 · After a fronted voordat clause, the main verb comes first.","句首 nadat 从句后主句动词先行。 · After a fronted nadat clause, the main verb comes first.","om ... in te schrijven 表示目的。 · Om ... in te schrijven expresses purpose.","句首 als 从句后主句使用倒装。 · After a fronted als clause, the main clause uses inversion.","geen 否定不定名词短语。 · Geen negates an indefinite noun phrase.","gaan 的完成时使用 zijn：ben gegaan。 · Gaan takes zijn in the perfect: ben gegaan."]};
 explanations['day-009']={"grammar":["voordat 表示在付款之前。 · Voordat means before paying.","句首时间从句之后主句倒装：controleer ik。 · A fronted time clause is followed by controleer ik.","ik 的现在时为 betaal。 · The present-tense form with ik is betaal.","nadat 表示在完成付款之后。 · Nadat means after the payment is completed.","从句位于句首，主句倒装为 stuur ik。 · The main clause uses stuur ik after the opening subordinate clause.","完成时使用 heb overgemaakt。 · The perfect tense is heb overgemaakt."],"listening":["Emma 不完全理解付款提醒。 · Emma does not fully understand the payment reminder.","金额为 €68,50。 · The amount is €68.50.","付款期限为 25 november。 · The due date is 25 November.","无法按时付款时可协商付款安排。 · She can discuss a payment plan."],"reading":["账单金额为 €68,50。 · The invoice is €68.50.","最迟付款日期为 25 november。 · The deadline is 25 November.","转账备注要填写发票号码。 · Include the invoice number in the transfer reference.","不能按时付款时应联系对方。 · Contact the creditor if you cannot pay on time."],"knm":["先核实账单与发件人。 · Verify the invoice and sender first.","可以主动协商延期或分期。 · Ask about an extension or instalments.","核对收款人与账号，防止错误或诈骗。 · Check the recipient and account number."],"review":["句首 voordat 从句后使用 controleer ik。 · Use controleer ik after the opening voordat clause.","句首 nadat 从句后使用 stuur ik。 · Use stuur ik after the opening nadat clause.","als 从句在前时主句使用 blijf ik。 · Use blijf ik after the als clause.","目的结构为 in te schrijven。 · The purpose construction is in te schrijven.","否定不定名词用 geen。 · Use geen for an indefinite noun.","gaan 的完成时助动词是 ben。 · Gaan takes ben in the perfect tense."]};
 const original=typeof window.grade==='function'?window.grade:(typeof window.check==='function'?window.check:null);
 const action=typeof window.grade==='function'?'grade':'check';
 if(original&&typeof quizzes!=='undefined'){
  window[action]=function(section){
   const questions=quizzes[section]||[];
   const allAnswered=questions.every((q,index)=>{const input=q[1].length?document.querySelector('input[name="'+section+index+'"]:checked'):document.querySelector('input[name="'+section+index+'"]');return !!input&&String(input.value).trim()!==''});
   if(!allAnswered){
    const firstMissing=questions.findIndex((q,index)=>{const input=q[1].length?document.querySelector('input[name="'+section+index+'"]:checked'):document.querySelector('input[name="'+section+index+'"]');return !input||!String(input.value).trim()});
    const area=document.getElementById(section);
    let warning=area.parentElement.querySelector('.quiz-incomplete');
    if(!warning){warning=document.createElement('p');warning.className='quiz-incomplete';warning.setAttribute('role','alert');area.after(warning)}
    warning.textContent='请先完成全部 '+questions.length+' 道题，再提交检查。 · Answer all '+questions.length+' questions before checking.';
    area.dispatchEvent(new CustomEvent('quiz-jump',{detail:{index:firstMissing}}));
    return;
   }
   const warning=document.getElementById(section)?.parentElement.querySelector('.quiz-incomplete');if(warning)warning.remove();
   original(section);
   // A section is completed only after every question has an answer.
   if(!allAnswered&&typeof state!=='undefined'&&state.done){state.done[section]=false;if(typeof progress==='function')progress()}
   let correctCount=0;
   const area=document.getElementById(section);
   if(!area)return;
   questions.forEach((q,index)=>{
    const cell=area.children[index];if(!cell)return;
    let feedback=cell.querySelector('.answer-feedback');
    if(!feedback){feedback=document.createElement('div');feedback.className='answer-feedback';feedback.setAttribute('role','status');cell.append(feedback)}
    const options=q[1]||[];
    const input=options.length?cell.querySelector('input[type="radio"]:checked'):cell.querySelector('input.fill-answer');
    const raw=input?input.value:'';
    const expected=options.length?options[q[2]]:(Array.isArray(q[2])?q[2][0]:'');
    const correct=options.length?!!input&&Number(raw)===q[2]:!!normalize(raw)&&q[2].some(v=>normalize(v)===normalize(raw));
    if(correct)correctCount++;
    cell.dataset.answerStatus=!normalize(raw)?'unanswered':correct?'correct':'incorrect';
    feedback.classList.toggle('correct',correct);
    feedback.classList.toggle('incorrect',!correct);
    feedback.textContent=(correct?'✓ 正确\nCorrect':'✗ 错误\nIncorrect\n正确答案\nCorrect answer: '+expected+'。\n'+((typeof lessonFeedback==='undefined'?undefined:lessonFeedback[section]?.[index])||explanations[lessonId]?.[section]?.[index]||'请对照课文或语法说明。 · Review the lesson explanation.')).replace(/ · /g,'\n');feedback.style.whiteSpace='pre-line';
   });
   const summary=document.getElementById(section+'Result');
   if(summary){summary.hidden=false;summary.removeAttribute('aria-hidden');summary.classList.add('quiz-score-summary');summary.textContent='✓ 正确 · Correct: '+correctCount+' / '+questions.length+'   ·   ✗ 错误 · Incorrect: '+(questions.length-correctCount-questions.filter((q,i)=>area.children[i]?.dataset.answerStatus==='unanswered').length)+(allAnswered?'':'   ·   请完成所有题目 · Answer every question')}
   area.dispatchEvent(new CustomEvent('quiz-graded'));

  };
 }

 for(const id of ['grammar','listening','reading','knm','review']){
  const area=document.getElementById(id);if(!area)continue;
  const items=Array.from(area.children).filter(el=>el.querySelector('input[type="radio"],input[type="text"]'));
  if(!items.length)continue;
  let current=0;
  const controls=document.createElement('div');controls.className='quiz-controls';
  const back=document.createElement('button');back.type='button';back.textContent='←';back.setAttribute('aria-label','上一题 · Previous question');
  const counter=document.createElement('span');counter.className='quiz-counter';counter.setAttribute('aria-live','polite');
  const next=document.createElement('button');next.type='button';next.textContent='→';next.setAttribute('aria-label','下一题 · Next question');
  controls.append(back,counter,next);area.after(controls);
  const numberNav=document.createElement('nav');numberNav.className='quiz-number-nav';numberNav.setAttribute('aria-label','题目导航 · Question navigation');
  const numberButtons=items.map((item,i)=>{const button=document.createElement('button');button.type='button';button.textContent=String(i+1);button.setAttribute('aria-label','第 '+(i+1)+' 题 · Question '+(i+1));button.addEventListener('click',()=>show(i));numberNav.append(button);return button});
  area.after(numberNav);
  function show(n){current=Math.max(0,Math.min(items.length-1,n));items.forEach((el,i)=>{el.hidden=i!==current;el.classList.add('quiz-card')});counter.textContent=(current+1)+'/'+items.length;counter.className='quiz-counter'+(items[current].dataset.answerStatus?' quiz-counter-'+items[current].dataset.answerStatus:'');back.disabled=current===0;next.disabled=current===items.length-1;numberButtons.forEach((button,i)=>{button.className='quiz-number'+(items[i].dataset.answerStatus?' quiz-number-'+items[i].dataset.answerStatus:'')+(i===current?' quiz-number-active':'');button.setAttribute('aria-current',i===current?'step':'false')})}
  area.addEventListener('quiz-graded',()=>show(current));
  area.addEventListener('quiz-jump',e=>show(e.detail.index));
  back.addEventListener('click',()=>show(current-1));next.addEventListener('click',()=>show(current+1));
  area.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('input.fill-answer')){e.preventDefault();if(current<items.length-1)show(current+1)}});
  show(0);
 }
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
/* Dutch audio with visible status and an explicit fallback on mobile browsers. */
let dutchAudio=null,dutchSpeechQueue=[],dutchSpeechSession=0,dutchAudioTimer=null;
function dutchAudioStatus(message,type){
 let status=document.getElementById('dutch-audio-status');
 if(!status){
  status=document.createElement('div');
  status.id='dutch-audio-status';
  status.setAttribute('role','status');
  status.setAttribute('aria-live','polite');
  document.body.append(status);
 }
 status.hidden=false;
 status.textContent=message;
 const error=type==='error',playing=type==='playing';
 status.style.cssText='display:block;position:fixed;bottom:calc(12px + env(safe-area-inset-bottom, 0px));left:12px;right:12px;z-index:9999;margin:auto;max-width:520px;padding:12px 15px;border-radius:12px;border:2px solid '+(error?'#c56f72':playing?'#6c9d7e':'#b6cabb')+';box-shadow:0 4px 20px #0002;font:14px/1.5 system-ui;background:'+(error?'#fff0f0':playing?'#effaf2':'#f5fff6')+';color:'+(error?'#873b43':'#1d4930')+';';
}

function stopDutchSpeech(){
 dutchSpeechSession++;
 dutchDialogueActive=false;
 if(dutchAudioTimer){clearTimeout(dutchAudioTimer);dutchAudioTimer=null}
 if(dutchAudio){dutchAudio.pause();dutchAudio.removeAttribute('src');dutchAudio=null}
 dutchSpeechQueue=[];
 if('speechSynthesis' in window)window.speechSynthesis.cancel();
}
function dutchSpeechFallback(lines,session,options,reason){
 if(session!==dutchSpeechSession)return;
 if(!('speechSynthesis' in window)||typeof SpeechSynthesisUtterance==='undefined'){
  dutchAudioStatus('无法播放荷兰语音频 · Dutch audio failed ('+reason+'). Check your connection and try again.','error');return;
 }
 const synth=window.speechSynthesis;
 const voices=synth.getVoices();
 const voice=voices.find(v=>v.lang.toLowerCase()==='nl-nl')||voices.find(v=>v.lang.toLowerCase().startsWith('nl'));
 if(!voice){
  dutchAudioStatus('荷兰语音频无法播放 · Dutch audio failed ('+reason+'). No Dutch system voice found. Check internet access or install Dutch (Netherlands) under iPhone Accessibility → Read & Speak → Voices.','error');return;
 }
 dutchAudioStatus('正在尝试设备荷兰语语音 · Trying the Dutch device voice…','loading');
 let index=0;
 function next(){
  if(session!==dutchSpeechSession||index>=lines.length)return;
  const utterance=new SpeechSynthesisUtterance(lines[index]);
  utterance.lang='nl-NL';utterance.voice=voice;utterance.rate=options.rate||0.85;
  utterance.pitch=options.alternatePitch?(index%2?0.9:1.12):1;
  dutchSpeechQueue.push(utterance);
  utterance.onstart=()=>dutchAudioStatus('正在播放荷兰语 · Playing Dutch pronunciation','playing');
  utterance.onend=()=>{index++;if(index===lines.length)dutchAudioStatus('播放完成 · Playback finished','done');else next()};
  utterance.onerror=e=>dutchAudioStatus('设备语音播放失败 · Device voice failed: '+(e.error||'unknown'),'error');
  synth.speak(utterance);if(synth.paused)synth.resume();
 }
 next();
}
function speakDutchText(text,options={}){
 const lines=(Array.isArray(text)?text:[text]).map(s=>String(s||'').trim()).filter(Boolean);
 if(!lines.length)return;
 stopDutchSpeech();
 const session=dutchSpeechSession;
 let index=0,failed=false;
 dutchAudioStatus('正在加载荷兰语音频 · Loading Dutch audio…','loading');
 const audio=new Audio();dutchAudio=audio;audio.preload='auto';
 function fail(reason){
  if(session!==dutchSpeechSession||failed)return;
  failed=true;if(dutchAudioTimer){clearTimeout(dutchAudioTimer);dutchAudioTimer=null}
  audio.pause();dutchSpeechFallback(lines.slice(index),session,options,reason);
 }
 function playNext(){
  if(session!==dutchSpeechSession||index>=lines.length||failed)return;
  const sentence=lines[index];
  audio.src='https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=nl&q='+encodeURIComponent(sentence);
  dutchAudioTimer=setTimeout(()=>fail('timeout'),12000);
  try{
   const playback=audio.play();
   if(playback&&typeof playback.catch==='function')playback.catch(e=>fail(e.name||'play rejected'));
  }catch(e){fail(e.name||'play error')}
 }
 audio.addEventListener('playing',()=>{if(dutchAudioTimer){clearTimeout(dutchAudioTimer);dutchAudioTimer=null}dutchAudioStatus('正在播放荷兰语 · Playing Dutch pronunciation','playing')});
 audio.addEventListener('ended',()=>{if(session!==dutchSpeechSession)return;index++;if(index===lines.length)dutchAudioStatus('播放完成 · Playback finished','done');else{dutchAudioStatus('正在加载下一句 · Loading next sentence…','loading');playNext()}});
 audio.addEventListener('error',()=>fail('audio request error'));
 playNext();
}
/* Character-aware Dutch dialogue: one utterance per turn, one pass per tap. */
let dutchDialogueActive=false;
function speakDutchDialogue(turns,options={}){
 if(dutchDialogueActive)return; // Ignore repeated taps while the dialogue is playing.
 const rows=turns.map((turn,i)=>typeof turn==='string'?{speaker:i%2?'Man':'Emma',text:turn}:turn).filter(t=>t&&t.text&&String(t.text).trim());
 if(!rows.length)return;
 stopDutchSpeech();
 const session=dutchSpeechSession;
 if(!('speechSynthesis' in window)||typeof SpeechSynthesisUtterance==='undefined'){
  dutchAudioStatus('浏览器不支持荷兰语对话朗读 · Dialogue speech is unavailable.','error');return;
 }
 const synth=window.speechSynthesis;
 const voices=synth.getVoices().filter(v=>v.lang.toLowerCase().startsWith('nl'));
 if(!voices.length){
  dutchAudioStatus('没有可用的荷兰语语音 · No Dutch voice installed on this device.','error');return;
 }
 const femaleHints=/female|vrouw|fem|claire|ellen|lena|lotte|fleur/i;
 const maleHints=/male|man|masc|ruben|maarten|david|thomas|jeroen|frank/i;
 const femaleVoices=voices.filter(v=>femaleHints.test(v.name)&&!maleHints.test(v.name));
 const maleVoices=voices.filter(v=>maleHints.test(v.name)&&!femaleHints.test(v.name));
 const primaryFemale=femaleVoices[0]||voices[0];
 const secondaryFemale=femaleVoices.find(v=>v!==primaryFemale)||voices.find(v=>v!==primaryFemale&&!maleVoices.includes(v))||primaryFemale;
 const primaryMale=maleVoices[0]||voices.find(v=>v!==primaryFemale)||primaryFemale;
 const speakerNames=[...new Set(rows.map(r=>String(r.speaker)))];
 const femaleNames=new Set(['Emma','Lisa','Vrouw']);
 const voiceFor=(name)=>{
  if(name==='Emma'||name==='Vrouw')return primaryFemale;
  if(name==='Lisa')return secondaryFemale;
  return primaryMale;
 };
 dutchDialogueActive=true;
 let index=0;
 function finish(message,type){
  if(session!==dutchSpeechSession)return;
  dutchDialogueActive=false;
  dutchSpeechQueue=[];
  dutchAudioStatus(message,type);
 }
 function next(){
  if(session!==dutchSpeechSession)return;
  if(index>=rows.length){finish('对话播放完成 · Dialogue finished (once)','done');return}
  const row=rows[index],name=String(row.speaker),utterance=new SpeechSynthesisUtterance(String(row.text).trim());
  const voice=voiceFor(name);
  utterance.lang='nl-NL';utterance.voice=voice;utterance.rate=options.rate||0.88;
  const isFemale=femaleNames.has(name);
  utterance.pitch=voice===primaryFemale&&name==='Lisa'?1.13:voice===primaryFemale&&!isFemale?0.8:1;
  dutchSpeechQueue.push(utterance);
  utterance.onstart=()=>{if(session===dutchSpeechSession)dutchAudioStatus(name+' · '+(index+1)+' / '+rows.length,'playing')};
  utterance.onend=()=>{if(session!==dutchSpeechSession)return;index++;next()};
  utterance.onerror=e=>finish('对话播放失败 · Dialogue playback error: '+(e.error||'unknown'),'error');
  synth.speak(utterance);
  if(synth.paused)synth.resume();
 }
 next();
}
function pronounceDutchCard(entry){speakDutchText(String(entry||'').split(';')[0],{rate:0.85})}




// BASE DE DATOS COMPLETA IELTS MASTER ACADEMY (A1 -> C1)
const COURSE_DB = [
  {l:"A1", c:"verb", p:"to be", f:"be · was/were · been", m:"ser / estar", e:"I am a student and my sister is a nurse."},
  {l:"A1", c:"verb", p:"to have", f:"have · had · had", m:"tener / haber", e:"We have two English classes every week."},
  {l:"A1", c:"verb", p:"to go", f:"go · went · gone", m:"ir", e:"She went to the library yesterday afternoon."},
  {l:"A1", c:"verb", p:"to do", f:"do · did · done", m:"hacer (tareas/actividades)", e:"I always do my homework after dinner."},
  {l:"A1", c:"verb", p:"to make", f:"make · made · made", m:"hacer / preparar / fabricar", e:"He makes coffee every morning before work."},
  {l:"A1", c:"verb", p:"to take", f:"take · took · taken", m:"tomar / llevar", e:"I take the bus to the city center."},
  {l:"A1", c:"verb", p:"to get", f:"get · got · gotten/got", m:"obtener / conseguir / llegar", e:"What time do you usually get home?"},
  {l:"A1", c:"verb", p:"to see", f:"see · saw · seen", m:"ver", e:"We saw an interesting documentary last night."},
  {l:"A1", c:"phrasal", p:"wake up", f:"wake up · woke up · woken up", m:"despertarse", e:"I usually wake up at 7:00 AM on weekdays."},
  {l:"A1", c:"phrasal", p:"get up", f:"get up · got up · gotten up", m:"levantarse de la cama", e:"He gets up early to go jogging."},
  {l:"A1", c:"phrasal", p:"turn on", f:"turn on · turned on · turned on", m:"encender", e:"Please turn on the light; it is dark in here."},
  {l:"A1", c:"phrasal", p:"turn off", f:"turn off · turned off · turned off", m:"apagar", e:"Don't forget to turn off your phone during the exam."},
  {l:"A1", c:"phrasal", p:"look for", f:"look for · looked for · looked for", m:"buscar", e:"I am looking for my keys; have you seen them?"},
  {l:"A1", c:"phrasal", p:"sit down", f:"sit down · sat down · sat down", m:"sentarse", e:"The examiner asked me to sit down and relax."},
  {l:"A1", c:"vocab", p:"because", m:"porque (dar razón)", e:"I am learning English because I want to study abroad."},
  {l:"A1", c:"vocab", p:"but", m:"pero (contraste básico)", e:"The city is expensive, but public transport is very good."},
  {l:"A1", c:"vocab", p:"usually", m:"usualmente / normalmente", e:"On weekends, I usually visit my family."},
  {l:"A1", c:"vocab", p:"important", m:"importante", e:"Daily practice is very important for learning a language."},

  {l:"A2", c:"verb", p:"to buy", f:"buy · bought · bought", m:"comprar", e:"They bought a new apartment near the park."},
  {l:"A2", c:"verb", p:"to write", f:"write · wrote · written", m:"escribir", e:"She wrote a short email to her teacher."},
  {l:"A2", c:"verb", p:"to speak", f:"speak · spoke · spoken", m:"hablar (idiomas / en público)", e:"He speaks three languages fluently."},
  {l:"A2", c:"verb", p:"to think", f:"think · thought · thought", m:"pensar / creer", e:"I think living in a small town is peaceful."},
  {l:"A2", c:"verb", p:"to find", f:"find · found · found", m:"encontrar", e:"I found a great website to practice listening."},
  {l:"A2", c:"verb", p:"to give", f:"give · gave · given", m:"dar", e:"My parents gave me good advice about my career."},
  {l:"A2", c:"verb", p:"to spend", f:"spend · spent · spent", m:"gastar (dinero) / pasar (tiempo)", e:"Many young people spend too much time online."},
  {l:"A2", c:"verb", p:"to learn", f:"learn · learned/learnt · learned/learnt", m:"aprender", e:"We learned many new words in today's lesson."},
  {l:"A2", c:"phrasal", p:"give up", f:"give up · gave up · given up", m:"rendirse / dejar un hábito", e:"Learning English takes time, so never give up."},
  {l:"A2", c:"phrasal", p:"find out", f:"find out · found out · found out", m:"averiguar / descubrir", e:"I need to find out when the next IELTS test is."},
  {l:"A2", c:"phrasal", p:"pick up", f:"pick up · picked up · picked up", m:"recoger / aprender de oído", e:"She picked up a lot of vocabulary while traveling."},
  {l:"A2", c:"phrasal", p:"look after", f:"look after · looked after · looked after", m:"cuidar de", e:"Parents have to look after their children's health."},
  {l:"A2", c:"phrasal", p:"run out of", f:"run out of · ran out of · run out of", m:"quedarse sin algo", e:"Make sure you don't run out of time in the reading test."},
  {l:"A2", c:"phrasal", p:"grow up", f:"grow up · grew up · grown up", m:"crecer / criarse", e:"I grew up in a quiet coastal town."},
  {l:"A2", c:"vocab", p:"however", m:"sin embargo (contraste formal)", e:"Public buses are cheap. However, they are often crowded."},
  {l:"A2", c:"vocab", p:"therefore", m:"por lo tanto (consecuencia)", e:"He studied hard; therefore, he passed the exam."},
  {l:"A2", c:"vocab", p:"for example", m:"por ejemplo", e:"Outdoor sports, for example cycling, improve fitness."},
  {l:"A2", c:"vocab", p:"environment", m:"medio ambiente / entorno", e:"Cars cause serious damage to the local environment."},

  {l:"B1", c:"verb", p:"to improve", f:"improve · improved · improved", m:"mejorar", e:"Reading every day will improve your writing skills."},
  {l:"B1", c:"verb", p:"to increase", f:"increase · increased · increased", m:"aumentar / incrementar", e:"The number of tourists increased by 15% last year."},
  {l:"B1", c:"verb", p:"to reduce", f:"reduce · reduced · reduced", m:"reducir", e:"Recycling helps reduce household waste."},
  {l:"B1", c:"verb", p:"to choose", f:"choose · chose · chosen", m:"elegir / escoger", e:"Many students choose to study engineering."},
  {l:"B1", c:"verb", p:"to build", f:"build · built · built", m:"construir", e:"The government built a new hospital in the suburbs."},
  {l:"B1", c:"verb", p:"to achieve", f:"achieve · achieved · achieved", m:"lograr / alcanzar", e:"With discipline, you can achieve a band score of 6.5."},
  {l:"B1", c:"verb", p:"to allow", f:"allow · allowed · allowed", m:"permitir", e:"Technology allows employees to work from home."},
  {l:"B1", c:"verb", p:"to avoid", f:"avoid · avoided · avoided", m:"evitar", e:"You should avoid repeating the same words in your essay."},
  {l:"B1", c:"phrasal", p:"set up", f:"set up · set up · set up", m:"establecer / crear / montar", e:"She plans to set up her own business after graduation."},
  {l:"B1", c:"phrasal", p:"deal with", f:"deal with · dealt with · dealt with", m:"tratar con / abordar un problema", e:"Local authorities must deal with traffic congestion."},
  {l:"B1", c:"phrasal", p:"carry on", f:"carry on · carried on · carried on", m:"continuar / seguir adelante", e:"Despite the difficulties, they carried on with the project."},
  {l:"B1", c:"phrasal", p:"figure out", f:"figure out · figured out · figured out", m:"resolver / entender / descifrar", e:"We need to figure out why sales dropped in winter."},
  {l:"B1", c:"phrasal", p:"point out", f:"point out · pointed out · pointed out", m:"señalar / hacer notar", e:"The teacher pointed out a common grammar mistake."},
  {l:"B1", c:"phrasal", p:"cut down on", f:"cut down on · cut down on · cut down on", m:"reducir el consumo de", e:"People should cut down on fast food and sugary drinks."},
  {l:"B1", c:"vocab", p:"although / even though", m:"aunque (concesión)", e:"Although online courses are flexible, they require self-discipline."},
  {l:"B1", c:"vocab", p:"in addition", m:"además", e:"In addition to academic subjects, schools should teach life skills."},
  {l:"B1", c:"vocab", p:"advantage / drawback", m:"ventaja / desventaja", e:"One major drawback of big cities is air pollution."},
  {l:"B1", c:"vocab", p:"abroad", m:"en el extranjero", e:"Studying abroad provides valuable cultural experience."},

  {l:"B2", c:"verb", p:"to assess", f:"assess · assessed · assessed", m:"evaluar / valorar", e:"Exams are used to assess students' academic progress."},
  {l:"B2", c:"verb", p:"to establish", f:"establish · established · established", m:"establecer / fundar", e:"The university established a new research center."},
  {l:"B2", c:"verb", p:"to maintain", f:"maintain · maintained · maintained", m:"mantener / sostener", e:"It is difficult to maintain a healthy work-life balance."},
  {l:"B2", c:"verb", p:"to decline", f:"decline · declined · declined", m:"disminuir / rechazar", e:"Newspaper sales declined steadily between 2010 and 2020."},
  {l:"B2", c:"verb", p:"to implement", f:"implement · implemented · implemented", m:"implementar / aplicar", e:"The council implemented stricter recycling regulations."},
  {l:"B2", c:"verb", p:"to tackle", f:"tackle · tackled · tackled", m:"abordar / enfrentar (un problema)", e:"Governments must cooperate to tackle climate change."},
  {l:"B2", c:"phrasal", p:"carry out", f:"carry out · carried out · carried out", m:"llevar a cabo / realizar (estudio)", e:"Researchers carried out a survey of 1,000 households."},
  {l:"B2", c:"phrasal", p:"account for", f:"account for · accounted for · accounted for", m:"representar / explicar (%)", e:"Renewable energy accounts for 30% of national electricity."},
  {l:"B2", c:"phrasal", p:"bring about", f:"bring about · brought about · brought about", m:"provocar / generar cambios", e:"The internet has brought about huge changes in communication."},
  {l:"B2", c:"phrasal", p:"rule out", f:"rule out · ruled out · ruled out", m:"descartar (posibilidad)", e:"Experts cannot rule out further economic fluctuations."},
  {l:"B2", c:"phrasal", p:"come up with", f:"come up with · came up with · come up with", m:"idear / proponer", e:"Scientists came up with a sustainable packaging material."},
  {l:"B2", c:"phrasal", p:"take into account", f:"take into account · took · taken", m:"tener en cuenta / considerar", e:"Planners must take into account future population growth."},
  {l:"B2", c:"vocab", p:"furthermore / moreover", m:"además (argumento formal)", e:"Furthermore, public transport reduces urban traffic congestion."},
  {l:"B2", c:"vocab", p:"on the other hand", m:"por otro lado (contraste)", e:"On the other hand, remote work can lead to social isolation."},
  {l:"B2", c:"vocab", p:"substantial", m:"considerable / sustancial", e:"There was a substantial rise in university tuition fees."},
  {l:"B2", c:"vocab", p:"detrimental", m:"perjudicial / dañino", e:"Lack of sleep is detrimental to cognitive performance."},

  {l:"C1", c:"verb", p:"to mitigate", f:"mitigate · mitigated · mitigated", m:"mitigar / atenuar", e:"Urban green spaces help mitigate the heat island effect."},
  {l:"C1", c:"verb", p:"to exacerbate", f:"exacerbate · exacerbated · exacerbated", m:"exacerbar / agravar un problema", e:"Unplanned tourism can exacerbate local housing shortages."},
  {l:"C1", c:"verb", p:"to foster", f:"foster · fostered · fostered", m:"fomentar / promover", e:"Collaborative projects foster critical thinking among students."},
  {l:"C1", c:"verb", p:"to curb", f:"curb · curbed · curbed", m:"frenar / restringir", e:"Taxes on sugary beverages aim to curb childhood obesity."},
  {l:"C1", c:"verb", p:"to allocate", f:"allocate · allocated · allocated", m:"asignar / destinar recursos", e:"Governments should allocate more funding to preventive healthcare."},
  {l:"C1", c:"verb", p:"to deteriorate", f:"deteriorate · deteriorated · deteriorated", m:"deteriorarse / empeorar", e:"Infrastructure tends to deteriorate without regular maintenance."},
  {l:"C1", c:"phrasal", p:"stem from", f:"stem from · stemmed from · stemmed from", m:"originarse en / derivarse de", e:"Many juvenile offenses stem from a lack of educational opportunities."},
  {l:"C1", c:"phrasal", p:"phase out", f:"phase out · phased out · phased out", m:"eliminar gradualmente", e:"Several countries intend to phase out fossil-fuel vehicles by 2035."},
  {l:"C1", c:"phrasal", p:"give rise to", f:"give rise to · gave rise to · given rise to", m:"dar origen a / provocar", e:"Rapid automation has given rise to concerns about job displacement."},
  {l:"C1", c:"phrasal", p:"put forward", f:"put forward · put forward · put forward", m:"plantear / proponer (tesis/plan)", e:"Economists have put forward several theories to explain inflation."},
  {l:"C1", c:"phrasal", p:"weigh up", f:"weigh up · weighed up · weighed up", m:"sopesar / evaluar pros y contras", e:"Policymakers must weigh up short-term costs against long-term gains."},
  {l:"C1", c:"phrasal", p:"back up", f:"back up · backed up · backed up", m:"respaldar con evidencia", e:"Candidates must back up their claims with coherent examples."},
  {l:"C1", c:"vocab", p:"nevertheless / nonetheless", m:"sin embargo / no obstante", e:"The policy is costly; nevertheless, its long-term benefits are undeniable."},
  {l:"C1", c:"vocab", p:"ubiquitous", m:"omnipresente / generalizado", e:"Digital devices have become ubiquitous in contemporary workplaces."},
  {l:"C1", c:"vocab", p:"disparity", m:"disparidad / desigualdad marcada", e:"There is a widening disparity in wealth between urban and rural areas."},
  {l:"C1", c:"vocab", p:"feasible", m:"factible / viable", e:"Transitioning to renewable energy is now economically feasible."}
];

const QUIZ_DB = [
  {l:"A1", q:"Yesterday, I ______ to the supermarket with my mother.", opts:["go","went","gone","going"], ans:1, exp:"'Went' es el pasado simple irregular de 'to go'."},
  {l:"A1", q:"Every morning, I ______ at 6:30 AM to prepare breakfast.", opts:["wake up","turn off","sit down","look for"], ans:0, exp:"'Wake up' significa despertarse."},
  {l:"A1", q:"She ______ two brothers and one sister.", opts:["have","has","having","had to"], ans:1, exp:"Con 'she/he/it' en presente simple se usa 'has'."},
  {l:"A1", q:"Please ______ the television before going to bed.", opts:["turn off","get up","wake up","look for"], ans:0, exp:"'Turn off' significa apagar un aparato eléctrico."},
  {l:"A2", q:"I am ______ my keys; I cannot find them anywhere.", opts:["looking for","giving up","growing up","running out"], ans:0, exp:"'Look for' significa buscar algo."},
  {l:"A2", q:"Last year, they ______ a new house near the beach.", opts:["buy","bought","buying","buys"], ans:1, exp:"'Bought' es el pasado simple de 'to buy'."},
  {l:"A2", q:"We must hurry or we will ______ time before finishing the exam.", opts:["run out of","look after","pick up","find out"], ans:0, exp:"'Run out of' significa quedarse sin algo."},
  {l:"A2", q:"Learning a language is difficult; ______, it is very rewarding.", opts:["because","however","so","for example"], ans:1, exp:"'However' introduce un contraste entre dos ideas."},
  {l:"B1", q:"The government is trying to ______ the problem of air pollution.", opts:["deal with","carry on","grow up","turn on"], ans:0, exp:"'Deal with' significa abordar o tratar un problema."},
  {l:"B1", q:"Doctors recommend that people ______ sugar to stay healthy.", opts:["cut down on","set up","point out","find out"], ans:0, exp:"'Cut down on' significa reducir el consumo de algo."},
  {l:"B1", q:"She decided to ______ her own online company after university.", opts:["set up","give up","run out of","look after"], ans:0, exp:"'Set up' significa crear o establecer un negocio."},
  {l:"B1", q:"______ online learning is convenient, some students prefer face-to-face classes.", opts:["Therefore","Although","In addition","Because of"], ans:1, exp:"'Although' conecta dos cláusulas con ideas opuestas."},
  {l:"B2", q:"Scientists ______ a detailed investigation into water quality.", opts:["carried out","ruled out","accounted for","came up"], ans:0, exp:"'Carry out' significa realizar una investigación."},
  {l:"B2", q:"Solar and wind power ______ 40% of the region's energy supply.", opts:["account for","bring about","point out","deal with"], ans:0, exp:"'Account for' se usa en IELTS Task 1 para porcentajes."},
  {l:"B2", q:"We cannot ______ the possibility that costs will rise next year.", opts:["rule out","carry out","set up","cut down"], ans:0, exp:"'Rule out' significa descartar una posibilidad."},
  {l:"B2", q:"Excessive social media use can be ______ to teenagers' mental health.", opts:["detrimental","substantial","feasible","ubiquitous"], ans:0, exp:"'Detrimental' significa perjudicial o dañino."},
  {l:"C1", q:"Many urban social issues ______ a lack of affordable housing.", opts:["stem from","phase out","back up","weigh up"], ans:0, exp:"'Stem from' significa originarse en o derivarse de."},
  {l:"C1", q:"Several nations plan to ______ coal-fired power stations by 2030.", opts:["phase out","give rise to","put forward","stem from"], ans:0, exp:"'Phase out' significa eliminar gradualmente."},
  {l:"C1", q:"Urban forests help ______ the effects of extreme summer temperatures.", opts:["mitigate","exacerbate","deteriorate","fluctuate"], ans:0, exp:"'Mitigate' significa atenuar o reducir la gravedad."},
  {l:"C1", q:"Rapid technological change has ______ new forms of remote employment.", opts:["given rise to","cut down on","ruled out","looked after"], ans:0, exp:"'Give rise to' significa provocar o dar origen."}
];

const LISTENING_DB = [
  {l:"A1", audio:"Good morning. The library opens at nine o'clock on Mondays and closes at six in the evening.", q:"What time does the library open on Mondays?", opts:["At 8:00 AM","At 9:00 AM","At 6:00 PM"], ans:1},
  {l:"A1", audio:"My name is Sarah Miller. That is spelled M-I-L-L-E-R, and my phone number is 0412 589 330.", q:"How is Sarah's surname spelled?", opts:["M-I-L-E-R","M-I-L-L-E-R","M-E-L-L-E-R"], ans:1},
  {l:"A2", audio:"The train to Perth Central leaves from platform four in fifteen minutes. Please buy your ticket before boarding.", q:"Where should passengers go to catch the train?", opts:["Platform 15","Platform 4","The ticket office only"], ans:1},
  {l:"A2", audio:"We decided to cancel the outdoor picnic because the weather forecast predicted heavy rain all afternoon.", q:"Why was the picnic canceled?", opts:["Because it was too hot","Because of predicted heavy rain","Because people were busy"], ans:1},
  {l:"B1", audio:"Students who wish to enroll in the academic writing workshop must register online before Friday at noon.", q:"What is required to join the workshop?", opts:["Paying a fee at the door","Registering online before Friday noon","Bringing a printed essay"], ans:1},
  {l:"B1", audio:"Although cycling to work saves money and improves fitness, many commuters still drive due to a lack of safe bike lanes.", q:"What stops many commuters from cycling?", opts:["The cost of bicycles","Lack of safe bike lanes","Long distances"], ans:1},
  {l:"B2", audio:"According to the latest energy report, wind farms now account for thirty-two percent of the state's electricity, while coal has declined to eighteen percent.", q:"What percentage of electricity comes from wind farms?", opts:["18%","32%","50%"], ans:1},
  {l:"B2", audio:"Researchers carried out a five-year study and concluded that regular physical exercise significantly reduces workplace stress.", q:"What did the five-year study show?", opts:["Exercise increases work hours","Exercise lowers workplace stress","Stress prevents exercise"], ans:1},
  {l:"C1", audio:"To mitigate urban congestion without exacerbating air pollution, city planners have put forward a proposal to subsidize electric public transit.", q:"What solution did city planners propose?", opts:["Building wider highways","Subsidizing electric public transit","Banning all private cars immediately"], ans:1},
  {l:"C1", audio:"While automation has fostered unprecedented productivity gains, economists warn that it may widen income disparity unless governments allocate funds for worker retraining.", q:"What is needed to prevent wider income disparity?", opts:["Stopping automation","Allocating funds for worker retraining","Reducing productivity"], ans:1}
];

const READING_DB = [
  {l:"A1", title:"Community Library Rules", text:"Welcome to the Subiaco Community Library. Visitors can borrow up to five books for two weeks. Please keep your mobile phone on silent mode inside the reading room. Food and drinks are not allowed near the computers.", q:"Visitors can bring coffee into the computer area. (True / False / Not Given)", opts:["TRUE","FALSE","NOT GIVEN"], ans:1, exp:"FALSE: El texto indica claramente que comida y bebida no están permitidas cerca de las computadoras."},
  {l:"A2", title:"Urban Cycling Initiative", text:"Last year, the city council built 25 kilometers of new bicycle paths. As a result, the number of people cycling to work increased by 20 percent. However, helmet use is still mandatory for all riders.", q:"More people started cycling to work after the new paths were built.", opts:["TRUE","FALSE","NOT GIVEN"], ans:0, exp:"TRUE: El número de ciclistas aumentó un 20 % tras construirse los carriles."},
  {l:"B1", title:"Remote Work Trends", text:"Many technology companies now allow employees to work from home three days a week. Studies show that workers save an average of five hours per week on commuting. Nevertheless, some managers believe face-to-face meetings are still essential for team creativity.", q:"All managers prefer employees to work from home every day.", opts:["TRUE","FALSE","NOT GIVEN"], ans:1, exp:"FALSE: Algunos gerentes creen que las reuniones presenciales siguen siendo esenciales."},
  {l:"B2", title:"Solar Desalination Plants", text:"In arid coastal regions, freshwater scarcity poses a serious challenge. Engineers have recently developed solar-powered desalination plants that convert seawater into drinking water without relying on fossil fuels. Although initial construction costs remain substantial, operational expenses are significantly lower than traditional plants.", q:"Solar desalination plants are cheaper to build than traditional plants.", opts:["TRUE","FALSE","NOT GIVEN"], ans:1, exp:"FALSE: El texto señala que los costos iniciales de construcción son sustanciales (más altos), aunque los gastos operativos sean menores."},
  {l:"C1", title:"Cognitive Effects of Bilingualism", text:"Neuroscientific research indicates that regularly switching between two languages strengthens executive control networks in the brain. Bilingual individuals often demonstrate superior task-switching abilities and may experience a delayed onset of age-related cognitive decline. However, researchers have not yet established whether learning a second language in adulthood yields identical structural brain changes as childhood bilingualism.", q:"Learning a second language as an adult produces the exact same brain changes as learning it in childhood.", opts:["TRUE","FALSE","NOT GIVEN"], ans:2, exp:"NOT GIVEN: Los investigadores aún no han establecido si produce los mismos cambios estructurales."}
];

const SENT_DB = {
  A1: ["I wake up at seven o'clock every morning.","I am learning English because I want to travel.","She went to the library yesterday afternoon.","Please turn off your mobile phone during the test."],
  A2: ["I grew up in a small town near the mountains.","Public transport is cheap; however, it can be crowded.","You should never give up when learning a new skill.","Many young people spend too much time on their phones."],
  B1: ["Governments must deal with traffic congestion in big cities.","People should cut down on processed food to improve their health.","Although studying abroad is expensive, it offers great opportunities.","She plans to set up her own business after finishing university."],
  B2: ["Researchers carried out a comprehensive survey on urban health.","Renewable energy accounts for thirty percent of total electricity.","Furthermore, investing in public transport reduces carbon emissions.","We cannot rule out the possibility that housing prices will rise."],
  C1: ["Urban green spaces help mitigate the effects of extreme heatwaves.","Many juvenile offenses stem from a lack of educational opportunities.","Several countries intend to phase out petrol vehicles over the next decade.","Policymakers must weigh up short-term costs against long-term benefits."]
};

const PART1 = [
  {q:"Do you work or are you a student?", tip:"Responde directo y añade 2 detalles: 'I currently work as a... My main responsibilities involve...'"},
  {q:"What do you enjoy most about your hometown?", tip:"Usa vocabulario descriptivo: 'What I appreciate most is its vibrant atmosphere and accessible public transport.'"},
  {q:"How do you usually spend your weekends?", tip:"Usa frecuencia y contraste: 'On weekdays I have a hectic schedule, so on weekends I tend to unwind by...'"},
  {q:"Do you think it is important to learn foreign languages?", tip:"Justifica con claridad: 'Undoubtedly, speaking another language opens up career prospects and fosters cultural awareness.'"},
  {q:"How has your daily routine changed over the past few years?", tip:"Usa presente perfecto: 'It has changed substantially since I started preparing for my academic goals.'"}
];

const CUE_CARDS = [
  {topic:"Describe a skill you learned that took a lot of effort.", points:["What the skill is","When and how you learned it","Why it required so much effort","And explain how you feel about having this skill now."]},
  {topic:"Describe a place in your city where you like to go to relax.", points:["Where it is located","What it looks like","What you usually do there","And explain why you find it relaxing."]},
  {topic:"Describe an important decision you made recently.", points:["What the decision was","What options you considered","Who helped you make it","And explain why it was important to you."]},
  {topic:"Describe an environmental problem in your country or city.", points:["What the problem is","What causes it","How it affects people's lives","And explain what measures could mitigate it."]}
];

const PART3 = [
  {q:"How has technology changed the way people work in your country?", tip:"Idea general + causa + efecto: 'Automation and remote tools have transformed workplaces; consequently, flexibility has surged.'"},
  {q:"Should governments invest more in public transport than in building new roads?", tip:"Postura clara + argumento: 'To a large extent, yes. Expanding rail networks alleviates congestion and curbs emissions far better.'"},
  {q:"Why do some adults find it harder to learn new skills compared to children?", tip:"Usa 'stem from': 'This often stems from a lack of free time and fear of making mistakes, rather than cognitive decline.'"},
  {q:"Should individuals or governments take primary responsibility for protecting the environment?", tip:"Equilibrio Band 7: 'While individuals can cut down on waste, only governments can enforce strict industrial regulations.'"}
];

const WRITING_DB = {
  A1: [{p:"Escribe 60 palabras sobre tu rutina diaria usando: wake up, go, work/study, usually, because."},{p:"Describe tu barrio en 60 palabras usando: there is/are, but, important, live."}],
  A2: [{p:"Escribe 60–80 palabras sobre las ventajas de aprender inglés. Usa: however, therefore, for example, find out."},{p:"Cuenta un viaje pasado (60–80 palabras) usando verbos en pasado (went, saw, bought, spent)."}],
  B1: [{p:"Escribe 120 palabras: ¿Es mejor vivir en una ciudad grande o en un pueblo pequeño? Usa: although, in addition, deal with, advantage."},{p:"Escribe 120 palabras sobre cómo mejorar la salud hoy en día. Usa: cut down on, improve, avoid, therefore."}],
  B2: [{p:"IELTS Task 2 (250 palabras): Some people believe governments should invest more money in public transportation rather than building new roads. To what extent do you agree or disagree?"},{p:"IELTS Task 2 (250 palabras): Nowadays, many people work from home using modern technology. Do the advantages of remote work outweigh the disadvantages?"}],
  C1: [{p:"IELTS Task 2 (250 palabras): In many countries, the disparity between the rich and the poor is widening. What problems does this exacerbate, and what feasible measures can governments implement to mitigate this issue?"},{p:"IELTS Task 2 (250 palabras): Some argue that artificial intelligence will foster economic growth, while others fear it will give rise to mass unemployment. Discuss both views and give your own opinion."}]
};

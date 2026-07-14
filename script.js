const TEST_SECONDS = 60 * 60;
const STORAGE_KEY = "vstep-reading-practice-test-4-v1-global-timer";

const passages = [
  {
    "id": 1,
    "title": "Passage 1: Boost Your Brainpower",
    "paragraphs": [
      "Many different factors affect how well we learn. While we can’t control all of these factors, there are many that we can. For example, fuel for our brain comes from calories in the food we eat. In fact, 20% of the calories we eat are used by our brain. Although not all calories help the brain, research suggests that some foods, such as egg yolk, whole grains, nuts, fish, dark leafy green vegetables, beans, strawberries and blueberries might be especially good for concentration and memory.",
      "Drinking enough water is also important. The brain is more than 70% water. If we don’t drink enough water, it affects our concentration. We need around six to eight glasses of non-sugary, non-alcoholic fluid each day. Moreover, studies suggest that the brain does not do well with sudden rushes of sugar, so sweet, fizzy drinks do not help the brain either.",
      "Remember also the importance of oxygen, which is carried to the brain by your blood. When you move your body, your blood flow increases and your brain gets more oxygen. Going for a walk, running, or riding a bike really help get oxygen to the brain, as do stretching and breathing deeply.",
      "Besides exercise, rest is important. Getting enough rest boosts our mood and helps us concentrate. What’s more, when we are asleep, the brain practices what we did during the day. We actually learn in our sleep. If you have a hard time falling asleep, try listening to gentle music, thinking positive thoughts, or reading something funny to relax. Avoid video games and exciting TV shows in the hour before bedtime.",
      "Stress can also stop the brain from working at its best. Some people fight stress by imagining a beautiful box. When it’s time to concentrate on something, they imagine filling that box with all the things that give them stress. Then they imagine putting that box away until they have time to deal with whatever is inside.",
      "Don’t forget that your brain gets information from your senses. Therefore, your brain will have an easier time focusing and remembering when vision, hearing, smell, touch and taste are involved. Use your vision to help you learn by imagining what you read – like a movie in your mind. This is called visualizing. Underline or highlight important information in a text with a yellow marker and use different colors when you take notes. Make charts, mind maps, flashcards, diagrams, or draw pictures. Use your hearing to help you learn by reading out loud or explaining the new information to someone else. Use your sense of taste by chewing gum while you learn.",
      "Yet another way to boost your brainpower is to create an environment where you work well. Many people, for instance, work better in light from a window. Temperature can also make a difference. A room that is too warm might make you feel sleepy. Lots of people find it easier to concentrate in rooms that are tidy. Some people find it helpful to listen to music when they study while others prefer silence. Get rid of any distractions, whatever they may be. For example, turn off your cell phone and let people in your home know that you need to be left alone."
    ],
    "questions": [
      {
        "n": 1,
        "text": "What is the author's purpose in this passage?",
        "options": {
          "A": "Give learning tips",
          "B": "Explain sleep problems",
          "C": "Promote exercise",
          "D": "Discuss diet only"
        },
        "answer": "A",
        "evidence": "Bài đọc đưa ra nhiều cách giúp tăng khả năng tập trung và ghi nhớ."
      },
      {
        "n": 2,
        "text": "What does the author suggest if you can't fall asleep?",
        "options": {
          "A": "Watch TV",
          "B": "Eat nuts, fish or beans",
          "C": "Think positive thoughts",
          "D": "Read news"
        },
        "answer": "C",
        "evidence": "Tác giả khuyên suy nghĩ tích cực để dễ đi vào giấc ngủ."
      },
      {
        "n": 3,
        "text": "Which of the following is an example of a sweet fizzy drink which does not help our brains?",
        "options": {
          "A": "coffee with cream",
          "B": "detox drink",
          "C": "pure apple juice",
          "D": "orange pop"
        },
        "answer": "D",
        "evidence": "Orange pop là đồ uống có ga chứa nhiều đường."
      },
      {
        "n": 4,
        "text": "Some people fight stress by imagining a beautiful box and filling it with things that stress them. What do they do to that box?",
        "options": {
          "A": "They put it aside and take care of the problems inside later.",
          "B": "They lock the box and imagine throwing away the key.",
          "C": "They put the box away forever.",
          "D": "They put stress in the box and solve it later."
        },
        "answer": "A",
        "evidence": "Người học tưởng tượng cất chiếc hộp chứa căng thẳng sang một bên."
      },
      {
        "n": 5,
        "text": "According to the passage, what does stress do to people who have it?",
        "options": {
          "A": "makes you feel excited",
          "B": "stops the brain from working at its best",
          "C": "boosts our mood and helps us to concentrate",
          "D": "creates inside imagination."
        },
        "answer": "B",
        "evidence": "Căng thẳng làm não không hoạt động hiệu quả nhất."
      },
      {
        "n": 6,
        "text": "Which could be an example of environment effects on the brain?",
        "options": {
          "A": "taking a very hot shower before going to bed",
          "B": "feeling sleepy because the room temperature is high.",
          "C": "feeling tired after taking a very long walk",
          "D": "talk to other people on the phone."
        },
        "answer": "B",
        "evidence": "Nhiệt độ phòng quá cao có thể khiến con người buồn ngủ."
      },
      {
        "n": 7,
        "text": "According to the passage, how much of the calories we eat are used by the brain?",
        "options": {
          "A": "10%",
          "B": "20%",
          "C": "50%",
          "D": "70%"
        },
        "answer": "B",
        "evidence": "Khoảng 20% lượng calo được não bộ sử dụng."
      },
      {
        "n": 8,
        "text": "The word “boost” in the title is closest in meaning to …",
        "options": {
          "A": "improve",
          "B": "reduce",
          "C": "test",
          "D": "protect"
        },
        "answer": "A",
        "evidence": "Boost nghĩa là tăng cường hoặc cải thiện."
      },
      {
        "n": 9,
        "text": "The word “they” in the sentence “whatever they may be” (final paragraph) refers to",
        "options": {
          "A": "distractions",
          "B": "people",
          "C": "rooms",
          "D": "senses"
        },
        "answer": "A",
        "evidence": "“They” chỉ các yếu tố gây xao nhãng."
      },
      {
        "n": 10,
        "text": "What should NOT people do if they have problem concentrating?",
        "options": {
          "A": "eat strawberries or blueberries",
          "B": "take a rest",
          "C": "drink six to eight glasses of a fizzy drink",
          "D": "take sugar-based drinks"
        },
        "answer": "C",
        "evidence": "Đồ uống có ga nhiều đường không giúp cải thiện sự tập trung."
      }
    ]
  },
  {
    "id": 2,
    "title": "Passage 2: Food for a Community",
    "paragraphs": [
      "Every year for many years the people of Milpa Alta, Mexico, have prepared a feast in the week before Christmas. Sixty thousand tamales and 15,000 liters of hot chocolate are made in less than a week, not too much and not too little for the thousands of people who show up for the feast. The feast is called La Rejunta and is made for pilgrims preparing for the long walk to the holy cave of El Señor de Chalma on January 3rd. The people responsible for organizing La Rejunta are called the majordomos. It’s an honor to be chosen and so many people want to do it that the waiting list is full until 2046.",
      "The stages in the organization of La Rejunta are the same every year. Tradition is important to the Milpa Alta people. Corn has been grown here for hundreds of years and the name of the region means ‘high cornfield’. Local farmers grow most of the corn, meat, and vegetables needed as ingredients for the meal. And a year before the event, the men go to the forest and collect wood that they pile up high near the home of the majordomo so that it will be properly dried before it’s used for open-air cooking. This year’s majordomos are Virginia Meza Torres and her husband Fermín Lara Jiménez. ‘There is an infinity of things to do,’ Virginia Meza Torres says firmly, as if to indicate there is no time to talk. Virginia is heading to the local offices to get the necessary permits and Fermín sets off into the countryside in search of more ingredients. They leave their daughter Montserrat Lara Meza in charge. She is a 24-year-old graduate student who’s come home to help her parents for the week. Volunteers are starting to arrive and Montserrat wanders down the hill to a shed to see how the toasting of the corn is going. Everything is made from the basics – no instant mixes or other culinary shortcuts are allowed.",
      "Such traditional approaches are part of everyday life here. Eating together is perhaps the most important example. ‘In my experience, there is a glue, a bonding, that comes from the time together at the table,’ says Josefina García Jiménez. She often cooks for her nieces and nephews and says, ‘It feels like I am passing down a tradition, and when it comes to their turn to be adults, they will remember what I have done. Here we have time to cook, time to think just what ingredients are needed, time to show our kids through cooking that we love them.’",
      "When the day of La Rejunta arrives, the volunteers have been up all night, though no one admits to feeling tired. Fermin has made sure there are enough tamales for everyone, and the head cook has been stirring the atole (chocolate drink) all night. After a 14-year wait, and a full year of preparation, it’s almost time for Fermin and Virginia to hand over responsibility to the next majordomos. But first, there are thousands of cups of atole to serve."
    ],
    "questions": [
      {
        "n": 11,
        "text": "What does the article mainly talk about?",
        "options": {
          "A": "day-to-day life of farmers in Mexico.",
          "B": "key features of a Mexican community.",
          "C": "what Mexican people eat at Christmas.",
          "D": "the organization of La Rejunta"
        },
        "answer": "B",
        "evidence": "Bài đọc mô tả một truyền thống cộng đồng ở Mexico."
      },
      {
        "n": 12,
        "text": "La Rejunta is ...",
        "options": {
          "A": "a meal where all the guests bring some dishes.",
          "B": "just one example of Milpa Alta traditions.",
          "C": "started as a way of using up extra corn in Milpa Alta.",
          "D": "The feast for responsible people"
        },
        "answer": "B",
        "evidence": "La Rejunta là một ví dụ tiêu biểu của truyền thống địa phương."
      },
      {
        "n": 13,
        "text": "La Rejunta feast ...",
        "options": {
          "A": "is held once a week.",
          "B": "lasts a week.",
          "C": "takes a week to get ready.",
          "D": "Will take place on January 3rd 2046"
        },
        "answer": "C",
        "evidence": "Việc chuẩn bị cho lễ hội kéo dài gần một tuần."
      },
      {
        "n": 14,
        "text": "Pilgrims to the holy cave ...",
        "options": {
          "A": "take Rejunta food to eat on their journey.",
          "B": "make their trip after Christmas.",
          "C": "are called majordomos.",
          "D": "are responsible people in organizing the feast"
        },
        "answer": "A",
        "evidence": "Người hành hương được phục vụ thức ăn cho hành trình."
      },
      {
        "n": 15,
        "text": "The word “pilgrims” in paragraph 1 is closest in meaning to",
        "options": {
          "A": "travelers",
          "B": "farmers",
          "C": "cooks",
          "D": "volunteers"
        },
        "answer": "A",
        "evidence": "Pilgrims nghĩa là người hành hương."
      },
      {
        "n": 16,
        "text": "Which statement is true?",
        "options": {
          "A": "It’s hard to find people who want to organize the feast.",
          "B": "It’s difficult to get selected to organize the feast.",
          "C": "The next feast is in about thirty years’ time.",
          "D": "Selected people will wait for the 2046 feast"
        },
        "answer": "B",
        "evidence": "Rất nhiều người muốn tổ chức nên khó được chọn."
      },
      {
        "n": 17,
        "text": "What do the majordomos do?",
        "options": {
          "A": "prepare food for La Rejunta",
          "B": "cook the food for La Rejunta",
          "C": "grow food for La Rejunta",
          "D": "organize La Rejunta"
        },
        "answer": "D",
        "evidence": "Majordomos là những người tổ chức lễ hội."
      },
      {
        "n": 18,
        "text": "According to the reading, who helps Virginia and Fermín prepare for La Rejunta?",
        "options": {
          "A": "Tourists",
          "B": "Volunteers",
          "C": "Pilgrims",
          "D": "Farmers"
        },
        "answer": "B",
        "evidence": "Các tình nguyện viên hỗ trợ chuẩn bị lễ hội."
      },
      {
        "n": 19,
        "text": "According to the passage, what do the men collect from the forest a year before the event?",
        "options": {
          "A": "Corn",
          "B": "Wood",
          "C": "Water",
          "D": "Fruit"
        },
        "answer": "B",
        "evidence": "Đàn ông vào rừng lấy củi từ một năm trước."
      },
      {
        "n": 20,
        "text": "What is the author's purpose in this reading passage?",
        "options": {
          "A": "Describe a tradition",
          "B": "Promote tourism",
          "C": "Sell local food",
          "D": "Explain farming"
        },
        "answer": "A",
        "evidence": "Tác giả muốn mô tả một truyền thống văn hóa."
      }
    ]
  },
  {
    "id": 3,
    "title": "Passage 3: Detroit Now and Then",
    "paragraphs": [
      "The city of Detroit, in the USA, was once compared to Paris. It had a broad river, grand boulevards and historically significant architecture. Then, in the 20th century, it became ‘Motor City’. For a time, most of the world’s cars were made here. There was steady work and a well-paid salary in the motor industry. An autoworker could own a home, plus a boat, maybe even a holiday cottage. Some say America’s middle class was born in Detroit – new highways certainly made it easy for workers to move from the city center to the suburbs in the 1950s. But in the early years of the 21st century, Detroit became America’s poorest big city.",
      "In less than five decades, the once vibrant Motor City lost more than half its population. It gained a reputation as a failed city, full of abandoned buildings, widespread poverty and crime. Newspapers and magazines told stories of derelict homes and deserted streets. Photographers even went especially to Detroit to record the strange beauty of buildings and city blocks where nature was taking over again. What went wrong in Detroit?",
      "The city is now 69th in population density (people per square mile) among US cities. Detroit’s population fell for several reasons. Partly it was because people moved to the suburbs in the 1950s. Then there were devastating race riots in 1967, which scared even more people away from the city. Then there was the dramatic decline in car manufacture as companies like General Motors and Chrysler struggled to survive. And finally, in 2008, came the global financial crisis. The problem of Detroit was basic but hard to solve. Many of Detroit’s people are poor: half of the city’s households live on less than 25,000 dollars a year. They are spread across different neighborhoods of this huge city (it’s big enough to fit in Manhattan, Boston and San Francisco).",
      "In 2013, the city did something unusual: it declared itself bankrupt. It was the largest city bankruptcy in US history, estimated at 18-20 billion dollars. Now that the city is free of debt, it has money to do some of what needs to be done. It has replaced about 40,000 streetlights so that places feel safer. Police response time has shrunk from almost an hour to less than 20 minutes. And roughly a hundred empty houses are demolished each week to make space for new buildings. With the nation’s biggest urban bankruptcy behind it, Detroit is also attracting investors, innovators and young adventurers. New businesses have been encouraged with the New Economy Initiative. This gave grants of 10,000 dollars to each of 30 winners with ideas for small businesses. It seems that every week a new business opens in Detroit – grocery stores, juice bars, coffee shops, even bicycle makers. Finally, the city is working again."
    ],
    "questions": [
      {
        "n": 21,
        "text": "What is the main topic of the passage?",
        "options": {
          "A": "Detroit's rise and recovery",
          "B": "Detroit's crime and poverty",
          "C": "Detroit's roads and suburbs",
          "D": "Detroit's industry and jobs"
        },
        "answer": "A",
        "evidence": "Bài đọc trình bày sự suy thoái và phục hồi của Detroit."
      },
      {
        "n": 22,
        "text": "Why was Detroit known as 'Motor City'?",
        "options": {
          "A": "because many people here buy cars",
          "B": "because of all the roads that were built",
          "C": "because of its connections to Paris",
          "D": "because of the type of industry there"
        },
        "answer": "D",
        "evidence": "Detroit nổi tiếng với ngành công nghiệp ô tô."
      },
      {
        "n": 23,
        "text": "What is the prediction for Detroit?",
        "options": {
          "A": "It is not able to recover from its past problems.",
          "B": "It will face the poverty",
          "C": "It is richer now than it has ever been.",
          "D": "It seems to have a better future ahead."
        },
        "answer": "D",
        "evidence": "Các dấu hiệu cho thấy thành phố có tương lai tích cực hơn."
      },
      {
        "n": 24,
        "text": "The word “vibrant” in paragraph 2 is closest in meaning to",
        "options": {
          "A": "lively",
          "B": "poor",
          "C": "crowded",
          "D": "modern"
        },
        "answer": "A",
        "evidence": "Vibrant nghĩa là sôi động, phát triển."
      },
      {
        "n": 25,
        "text": "According to the reading, what happened to Detroit's population over five decades?",
        "options": {
          "A": "It doubled",
          "B": "It stayed stable",
          "C": "It fell by half",
          "D": "It grew slowly"
        },
        "answer": "C",
        "evidence": "Dân số Detroit giảm hơn một nửa trong vài thập kỷ."
      },
      {
        "n": 26,
        "text": "Which statement is TRUE, according to the second paragraph?",
        "options": {
          "A": "The change in Detroit happened relatively quickly.",
          "B": "The environment was important for Detroit’s population.",
          "C": "The media showed a false picture of Detroit and its people.",
          "D": "It is still a vibrant Motor City."
        },
        "answer": "A",
        "evidence": "Sự suy giảm của Detroit diễn ra khá nhanh."
      },
      {
        "n": 27,
        "text": "By what reason did people leave Detroit?",
        "options": {
          "A": "Because too many people lived in the suburbs.",
          "B": "The motor industry moved to a new area.",
          "C": "There was a combination of causes.",
          "D": "Because of its high population density"
        },
        "answer": "C",
        "evidence": "Nhiều nguyên nhân kết hợp khiến người dân rời đi."
      },
      {
        "n": 28,
        "text": "What problem could be referred from a decline in car manufacture?",
        "options": {
          "A": "Financial problem",
          "B": "Environmental problem",
          "C": "Social problem",
          "D": "Industrial problem"
        },
        "answer": "A",
        "evidence": "Suy giảm sản xuất ô tô gây ra các vấn đề tài chính."
      },
      {
        "n": 29,
        "text": "How bad did bankruptcy affect the city?",
        "options": {
          "A": "It allowed it to make a new start.",
          "B": "It gave it an important place in history.",
          "C": "It meant Detroit could spend billions of dollars.",
          "D": "It attracted young adventures."
        },
        "answer": "B",
        "evidence": "Vụ phá sản trở thành dấu mốc lịch sử của thành phố."
      },
      {
        "n": 30,
        "text": "What can be inferred from this reading passage?",
        "options": {
          "A": "Detroit is gradually recovering.",
          "B": "Detroit will lose more people.",
          "C": "New businesses are failing.",
          "D": "Bankruptcy solved all problems."
        },
        "answer": "A",
        "evidence": "Detroit đang dần hồi phục với nhiều dự án mới."
      }
    ]
  },
  {
    "id": 4,
    "title": "Passage 4: Water, Air and Soil Contamination",
    "paragraphs": [
      "Pollution is an environmental concern for people throughout the world. One university study suggests that pollutants in the water, air, and soil cause up to 40% of the premature deaths in the world’s population. The majority of these deaths occur in developing countries.",
      "Water in many developing countries is contaminated with toxic chemicals, also known as toxins. The World Health Organization (WHO) estimates that 1.1 billion people have little or no access to clean water. In many of these regions the water that is used for drinking, cooking, and washing is the same water that is used for dumping sewage and hazardous waste. Most developing countries cannot afford water treatment facilities. Approximately 80% of infectious diseases in the world are caused by contaminated water.",
      "Air pollution is a growing problem throughout the world. Indoor air pollution is one of the leading causes of lung cancer. Families in developing countries use open stoves for cooking and heating their homes. These homes do not have proper ventilation. The smoke, which is full of chemicals and carcinogens, gets trapped inside where families eat and sleep. Outdoor pollution also causes disease and illness, especially in industrial cities such as Beijing, China, where cancer is the leading cause of death. China relies heavily on coal, which is considered the dirtiest source of energy. According to the European Union, only 1% of urban dwellers in China breathe clean air on an average day. Neighboring countries including Japan and Korea receive much of China’s pollution in the form of acid rain. This pollution results mainly from the coal powered factories, which produce inexpensive goods for North American and European consumers. Outdoor air pollution is also a concern in many wealthy countries. Those who live and work in urban centers such as Los Angeles or Toronto experience many warm days beneath a layer of smog.",
      "Soil pollution is also a major concern, both in industrial and developing countries. Pollutants such as metals and pesticides seep into the earth’s soil and contaminate the food supply. Soil pollution causes major health risks to entire ecosystems. This type of pollution reduces the amount of land suitable for agricultural production and contributes to global food shortages. Dumping of industrial and domestic waste products produces much of the world’s soil pollution, though natural disasters can also add to the problem. In wealthy countries such as the US, protection agencies monitor the food supply. The public is generally warned before major disease outbreaks occur. Developing countries do not have this luxury. Farmers in poor nations grow food in contaminated soil both to earn a living and to avoid starvation.",
      "As more people move to urban centers, premature deaths caused by pollution are expected to increase worldwide. Today, the developed nations who achieved their wealth at the expense of the environment will be held accountable for protecting the earth’s resources for future generations."
    ],
    "questions": [
      {
        "n": 31,
        "text": "What is the main topic of this passage?",
        "options": {
          "A": "Pollution",
          "B": "Clean water",
          "C": "Urban growth",
          "D": "Food supply"
        },
        "answer": "A",
        "evidence": "Bài đọc nói về ô nhiễm nước, không khí và đất."
      },
      {
        "n": 32,
        "text": "By what factor are premature deaths caused according to a university study?",
        "options": {
          "A": "environmental concern",
          "B": "developing countries",
          "C": "disease outbreaks",
          "D": "pollutants"
        },
        "answer": "D",
        "evidence": "Các chất ô nhiễm là nguyên nhân của nhiều ca tử vong sớm."
      },
      {
        "n": 33,
        "text": "What do people in many developing countries use which is contaminated by hazardous waste and sewage?",
        "options": {
          "A": "water",
          "B": "soil",
          "C": "air",
          "D": "facilities"
        },
        "answer": "A",
        "evidence": "Nguồn nước bị nhiễm chất thải và hóa chất độc hại."
      },
      {
        "n": 34,
        "text": "In what condition is the level of pollution likely to rise?",
        "options": {
          "A": "People move to developed nations",
          "B": "People migrate to urban areas",
          "C": "People live in country towns",
          "D": "People move to developing countries"
        },
        "answer": "B",
        "evidence": "Ô nhiễm có xu hướng tăng khi dân cư tập trung vào đô thị."
      },
      {
        "n": 35,
        "text": "According to the reading, what percentage of infectious diseases worldwide are caused by contaminated water?",
        "options": {
          "A": "40%",
          "B": "60%",
          "C": "80%",
          "D": "100%"
        },
        "answer": "C",
        "evidence": "Khoảng 80% bệnh truyền nhiễm liên quan đến nước ô nhiễm."
      },
      {
        "n": 36,
        "text": "According to the passage, what source of energy does China rely heavily on?",
        "options": {
          "A": "Oil",
          "B": "Gas",
          "C": "Coal",
          "D": "Solar"
        },
        "answer": "C",
        "evidence": "Trung Quốc phụ thuộc nhiều vào than đá."
      },
      {
        "n": 37,
        "text": "The word “This” in the sentence “This pollution results mainly from the coal-powered factories” (paragraph 3) refers to …",
        "options": {
          "A": "acid rain",
          "B": "clean air",
          "C": "coal",
          "D": "cancer"
        },
        "answer": "A",
        "evidence": "“This pollution” chỉ hiện tượng mưa axit được đề cập trước đó."
      },
      {
        "n": 38,
        "text": "Which of the following is NOT described as a source of soil pollution according to the passage?",
        "options": {
          "A": "metals",
          "B": "hazardous wastes",
          "C": "use of pesticides",
          "D": "smoke from factories"
        },
        "answer": "D",
        "evidence": "Khói nhà máy được nhắc đến là nguồn ô nhiễm không khí, không phải đất."
      },
      {
        "n": 39,
        "text": "Where would the following sentence best fit in the passage? “As a result, many people are exposed to serious health risks every day.”",
        "options": {
          "A": "After paragraph 1",
          "B": "After paragraph 2",
          "C": "After paragraph 3",
          "D": "After paragraph 4"
        },
        "answer": "B",
        "evidence": "Câu này phù hợp sau đoạn nói về nước ô nhiễm và rủi ro sức khỏe."
      },
      {
        "n": 40,
        "text": "Which of the following best summarizes this reading passage?",
        "options": {
          "A": "Pollution harms resources and threatens human health worldwide.",
          "B": "Pollution affects nations and creates environmental challenges globally.",
          "C": "Pollution contaminates ecosystems and increases premature deaths globally.",
          "D": "Pollution damages air, water, and soil across continents."
        },
        "answer": "C",
        "evidence": "Bài đọc nhấn mạnh ô nhiễm làm tăng tử vong sớm trên toàn cầu."
      }
    ]
  }
];

const defaultState = () => ({
  activeIndex: 0,
  running: false,
  fontSize: 1.04,
  timeRemaining: TEST_SECONDS,
  answers: {},
  checked: {},
  showKey: {},
  highlights: {}
});

let state = loadState();
let tick = null;
let highlightMode = false;

const tabsEl = document.getElementById("passageTabs");
const passageTitleEl = document.getElementById("passageTitle");
const passageTextEl = document.getElementById("passageText");
const questionFormEl = document.getElementById("questionForm");
const timerDisplayEl = document.getElementById("timerDisplay");
const startPauseBtn = document.getElementById("startPauseBtn");
const resetTimerBtn = document.getElementById("resetTimerBtn");
const answeredCountEl = document.getElementById("answeredCount");
const scoreTextEl = document.getElementById("scoreText");
const resultBoxEl = document.getElementById("resultBox");
const highlightToggle = document.getElementById("highlightToggle");
const clearHighlightsBtn = document.getElementById("clearHighlightsBtn");
const submitBtn = document.getElementById("submitBtn");
const showKeyBtn = document.getElementById("showKeyBtn");
const prevPassageBtn = document.getElementById("prevPassageBtn");
const nextPassageBtn = document.getElementById("nextPassageBtn");
const resetAllBtn = document.getElementById("resetAllBtn");
const teacherBtn = document.getElementById("teacherBtn");
const teacherDialog = document.getElementById("teacherDialog");
const closeTeacherBtn = document.getElementById("closeTeacherBtn");
const fontMinusBtn = document.getElementById("fontMinusBtn");
const fontPlusBtn = document.getElementById("fontPlusBtn");

init();

function init() {
  document.documentElement.style.setProperty("--font-size-reading", `${state.fontSize}rem`);
  renderTabs();
  renderActivePassage();
  attachEvents();
  updateTimerDisplay();
  updateStartPauseLabel();
  if (state.running) startTicker();
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    const parsed = { ...defaultState(), ...JSON.parse(raw) };
    if (typeof parsed.timeRemaining !== "number") parsed.timeRemaining = TEST_SECONDS;
    parsed.timeRemaining = Math.min(TEST_SECONDS, Math.max(0, Math.floor(parsed.timeRemaining)));
    return parsed;
  } catch (error) {
    return defaultState();
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function activePassage() {
  return passages[state.activeIndex];
}

function activePassageKey() {
  return `p${activePassage().id}`;
}

function renderTabs() {
  tabsEl.innerHTML = passages.map((p, index) => {
    const score = getScoreForPassage(p);
    const scoreBadge = state.checked[`p${p.id}`] ? ` • ${score}/10` : "";
    return `<button class="tab-btn ${index === state.activeIndex ? "active" : ""}" data-index="${index}">Passage ${p.id}${scoreBadge}</button>`;
  }).join("");
}

function renderActivePassage() {
  const p = activePassage();
  const key = activePassageKey();
  passageTitleEl.textContent = p.title;
  passageTextEl.classList.toggle("highlight-mode", highlightMode);
  passageTextEl.innerHTML = `<h3>${escapeHtml(p.title)}</h3>` + p.paragraphs.map((para, paraIndex) => {
    const sentenceHtml = splitSentences(para).map((sentence, sentIndex) => {
      const id = `${paraIndex}-${sentIndex}`;
      const marked = state.highlights[key]?.includes(id) ? " marked" : "";
      return `<span class="sentence${marked}" data-sentence-id="${id}">${escapeHtml(sentence)}</span> `;
    }).join("");
    const paragraphClass = /^(April|October|June)\s+\d{4}$/.test(para) ? "passage-subheading" : "";
    return `<p class="${paragraphClass}">${sentenceHtml}</p>`;
  }).join("");
  renderQuestions();
  updateTimerDisplay();
  updateProgress();
  renderResultBox();
  renderTabs();
  updateNavButtons();
}

function splitSentences(text) {
  const parts = text.match(/[^.!?]+[.!?]+(?:\s|$)|[^.!?]+$/g) || [text];
  return parts.map(part => part.trim()).filter(Boolean);
}

function renderQuestions() {
  const p = activePassage();
  const key = activePassageKey();
  const answers = state.answers[key] || {};
  const isChecked = Boolean(state.checked[key]);
  const shouldShowKey = Boolean(state.showKey[key]);

  questionFormEl.innerHTML = p.questions.map((q) => {
    const chosen = answers[q.n] || "";
    const cardClass = isChecked ? (chosen === q.answer ? " correct" : " wrong") : "";
    const optionRows = Object.entries(q.options).map(([letter, optionText]) => {
      const checked = chosen === letter ? "checked" : "";
      const correctClass = shouldShowKey && letter === q.answer ? " correct-key" : "";
      const wrongClass = isChecked && chosen === letter && chosen !== q.answer ? " user-wrong" : "";
      return `
        <label class="option-row${correctClass}${wrongClass}">
          <input type="radio" name="q${q.n}" value="${letter}" ${checked} />
          <span><strong>${letter}.</strong> ${escapeHtml(optionText)}</span>
        </label>
      `;
    }).join("");

    const feedbackBlock = (isChecked || shouldShowKey) ? `
      <div class="answer-feedback">
        <div><span class="feedback-label">Đáp án đúng:</span> <strong>${q.answer}</strong>${chosen ? ` <span class="your-answer">Bạn chọn: ${chosen}</span>` : ` <span class="your-answer unanswered">Bạn chưa chọn đáp án</span>`}</div>
        <blockquote><span class="feedback-label">Giải thích:</span> ${escapeHtml(q.evidence || "Giải thích đang được cập nhật.")}</blockquote>
      </div>
    ` : "";

    return `
      <section class="question-card${cardClass}" id="question-${q.n}">
        <div class="question-number">Question ${q.n}</div>
        <div class="question-text">${escapeHtml(q.text)}</div>
        <div class="options">${optionRows}</div>
        ${feedbackBlock}
      </section>
    `;
  }).join("");
}

function attachEvents() {
  tabsEl.addEventListener("click", (event) => {
    const btn = event.target.closest("button[data-index]");
    if (!btn) return;
    state.activeIndex = Number(btn.dataset.index);
    saveState();
    renderActivePassage();
  });

  questionFormEl.addEventListener("change", (event) => {
    const input = event.target;
    if (input.type !== "radio") return;
    const key = activePassageKey();
    const qNumber = input.name.replace("q", "");
    state.answers[key] = state.answers[key] || {};
    state.answers[key][qNumber] = input.value;
    state.checked[key] = false;
    saveState();
    updateProgress();
    renderTabs();
    renderResultBox();
  });

  startPauseBtn.addEventListener("click", () => {
    state.running = !state.running;
    if (state.running) startTicker(); else stopTicker();
    saveState();
    updateStartPauseLabel();
  });

  resetTimerBtn.addEventListener("click", () => {
    state.timeRemaining = TEST_SECONDS;
    state.running = false;
    stopTicker();
    saveState();
    updateTimerDisplay();
    updateStartPauseLabel();
  });

  highlightToggle.addEventListener("click", () => {
    highlightMode = !highlightMode;
    highlightToggle.textContent = `Highlight: ${highlightMode ? "On" : "Off"}`;
    highlightToggle.classList.toggle("active", highlightMode);
    passageTextEl.classList.toggle("highlight-mode", highlightMode);
  });

  passageTextEl.addEventListener("click", (event) => {
    if (!highlightMode) return;
    const sentence = event.target.closest(".sentence");
    if (!sentence) return;
    const key = activePassageKey();
    const id = sentence.dataset.sentenceId;
    state.highlights[key] = state.highlights[key] || [];
    if (state.highlights[key].includes(id)) {
      state.highlights[key] = state.highlights[key].filter(item => item !== id);
      sentence.classList.remove("marked");
    } else {
      state.highlights[key].push(id);
      sentence.classList.add("marked");
    }
    saveState();
  });

  clearHighlightsBtn.addEventListener("click", () => {
    const key = activePassageKey();
    state.highlights[key] = [];
    saveState();
    renderActivePassage();
  });

  submitBtn.addEventListener("click", () => {
    const key = activePassageKey();
    state.checked[key] = true;
    state.showKey[key] = true;
    saveState();
    renderQuestions();
    updateProgress();
    renderTabs();
    renderResultBox();
  });

  showKeyBtn.addEventListener("click", () => {
    const key = activePassageKey();
    state.showKey[key] = !state.showKey[key];
    saveState();
    renderQuestions();
    renderResultBox();
  });

  prevPassageBtn.addEventListener("click", () => changePassage(-1));
  nextPassageBtn.addEventListener("click", () => changePassage(1));

  resetAllBtn.addEventListener("click", () => {
    const ok = confirm("Bạn có chắc muốn xóa toàn bộ đáp án, highlight và bộ đếm giờ không?");
    if (!ok) return;
    state = defaultState();
    stopTicker();
    saveState();
    renderActivePassage();
    updateStartPauseLabel();
  });

  teacherBtn.addEventListener("click", () => teacherDialog.showModal());
  closeTeacherBtn.addEventListener("click", () => teacherDialog.close());

  fontMinusBtn.addEventListener("click", () => changeFontSize(-0.06));
  fontPlusBtn.addEventListener("click", () => changeFontSize(0.06));
}

function changePassage(delta) {
  const next = state.activeIndex + delta;
  if (next < 0 || next >= passages.length) return;
  state.activeIndex = next;
  saveState();
  renderActivePassage();
}

function updateNavButtons() {
  prevPassageBtn.disabled = state.activeIndex === 0;
  nextPassageBtn.disabled = state.activeIndex === passages.length - 1;
}

function changeFontSize(delta) {
  state.fontSize = Math.min(1.34, Math.max(0.88, Number((state.fontSize + delta).toFixed(2))));
  document.documentElement.style.setProperty("--font-size-reading", `${state.fontSize}rem`);
  saveState();
}

function startTicker() {
  stopTicker();
  tick = setInterval(() => {
    if (state.timeRemaining <= 0) {
      state.running = false;
      stopTicker();
      updateStartPauseLabel();
      alert("Time is up for the reading test!");
      saveState();
      return;
    }
    state.timeRemaining -= 1;
    updateTimerDisplay();
    saveState();
  }, 1000);
}

function stopTicker() {
  if (tick) clearInterval(tick);
  tick = null;
}

function updateStartPauseLabel() {
  startPauseBtn.textContent = state.running ? "Pause" : "Start";
}

function updateTimerDisplay() {
  const seconds = state.timeRemaining ?? TEST_SECONDS;
  const mins = Math.floor(seconds / 60).toString().padStart(2, "0");
  const secs = (seconds % 60).toString().padStart(2, "0");
  timerDisplayEl.textContent = `${mins}:${secs}`;
  const card = document.querySelector(".exam-card");
  if (!card) return;
  card.classList.toggle("timer-warning", seconds <= 300 && seconds > 60);
  card.classList.toggle("timer-danger", seconds <= 60);
}

function updateProgress() {
  const p = activePassage();
  const key = activePassageKey();
  const answers = state.answers[key] || {};
  const answered = p.questions.filter(q => answers[q.n]).length;
  answeredCountEl.textContent = `${answered}/10 answered`;
  scoreTextEl.textContent = state.checked[key] ? `Score: ${getScoreForPassage(p)}/10` : "Score: --";
}

function getScoreForPassage(p) {
  const key = `p${p.id}`;
  const answers = state.answers[key] || {};
  return p.questions.reduce((sum, q) => sum + (answers[q.n] === q.answer ? 1 : 0), 0);
}

function renderResultBox() {
  const p = activePassage();
  const key = activePassageKey();
  const isChecked = Boolean(state.checked[key]);
  const shouldShowKey = Boolean(state.showKey[key]);
  resultBoxEl.hidden = !isChecked && !shouldShowKey;
  if (resultBoxEl.hidden) return;

  const score = getScoreForPassage(p);
  const keyText = p.questions.map(q => `${q.n}. ${q.answer}`).join("  |  ");
  const totalChecked = passages.filter(item => state.checked[`p${item.id}`]).length;
  const totalScore = passages.reduce((sum, item) => sum + getScoreForPassage(item), 0);
  resultBoxEl.innerHTML = `
    <strong>Passage ${p.id} result:</strong> ${isChecked ? `${score}/10` : "Not checked yet"}<br />
    <strong>Answer key:</strong> ${shouldShowKey ? keyText : "Hidden"}<br />
    <strong>Total checked:</strong> ${totalChecked}/4 passages • <strong>Total score:</strong> ${totalScore}/40
  `;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

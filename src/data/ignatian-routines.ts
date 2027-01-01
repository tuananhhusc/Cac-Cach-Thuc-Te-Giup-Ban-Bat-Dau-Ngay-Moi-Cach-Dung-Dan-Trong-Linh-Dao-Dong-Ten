export type PracticeGroup = "instant" | "daily" | "exercises";

export interface SpectrumPractice {
  id: string;
  name: string;
  subtitle: string;
  group: PracticeGroup;
  minMinutes: number;
  maxMinutes: number;
  durationLabel: string;
  summary: string;
  sourceLabel: string;
  sourceRefId: number;
}

export interface RoutineStep {
  order: string;
  stage: string;
  title: string;
  duration: string;
  description: string;
  referenceNote?: string;
}

export interface MorningRoutine {
  id: "10m" | "30m" | "60m";
  label: string;
  shortLabel: string;
  subtitle: string;
  spiritualBasis: string;
  steps: RoutineStep[];
}

export interface NightToMorningStep {
  number: string;
  phase: string;
  title: string;
  sourceTag: string;
  shortSummary: string;
  ignatianOriginal: string;
  modernPractice: string;
  durationCue: string;
}

export const PRACTICE_GROUPS: Record<
  PracticeGroup,
  {
    label: string;
    dotColorVar: string;
  }
> = {
  instant: {
    label: "Khởi đầu tức thì",
    dotColorVar: "var(--accent-secondary)",
  },
  daily: {
    label: "Thực hành hằng ngày",
    dotColorVar: "var(--accent-primary)",
  },
  exercises: {
    label: "Linh Thao & Suy niệm",
    dotColorVar: "var(--accent-monastic)",
  },
};

export const SPECTRUM_PRACTICES: SpectrumPractice[] = [
  {
    id: "morning-offering",
    name: "Kinh Dâng Ngày",
    subtitle: "Tông Đồ Cầu Nguyện",
    group: "instant",
    minMinutes: 0.33,
    maxMinutes: 0.33,
    durationLabel: "~20 giây",
    summary:
      "Đọc ngay trước khi rời khỏi giường để dâng lên Chúa toàn bộ lời cầu nguyện, công việc, niềm vui và cả những đau khổ của ngày mới.",
    sourceLabel: "Mạng Lưới Cầu Nguyện Toàn Cầu",
    sourceRefId: 9,
  },
  {
    id: "short-examen",
    name: "Phút Hồi Tâm bản ngắn",
    subtitle: "Pray As You Go",
    group: "instant",
    minMinutes: 2.67,
    maxMinutes: 2.67,
    durationLabel: "2 phút 40 giây",
    summary:
      "Phiên bản rút gọn trong thư viện Pray As You Go, phù hợp cho những buổi sáng đặc biệt bận rộn nhưng vẫn muốn định hướng tâm trí.",
    sourceLabel: "Pray As You Go",
    sourceRefId: 10,
  },
  {
    id: "starter-commitment",
    name: "Mức cam kết khởi đầu",
    subtitle: "dongten.net",
    group: "daily",
    minMinutes: 10,
    maxMinutes: 10,
    durationLabel: "10 phút",
    summary:
      "Mức thời lượng khả thi và đều đặn mỗi sáng; giữ vững 10 phút cố định có giá trị hơn nhiều so với kế hoạch lý tưởng nhưng dễ bỏ cuộc.",
    sourceLabel: "Dòng Tên Việt Nam (dongten.net)",
    sourceRefId: 4,
  },
  {
    id: "pray-as-you-go",
    name: "Cầu nguyện âm thanh",
    subtitle: "Pray As You Go",
    group: "daily",
    minMinutes: 10,
    maxMinutes: 13,
    durationLabel: "10 đến 13 phút",
    summary:
      "Mở đầu bằng tiếng chuông và âm nhạc, đọc chậm Lời Chúa hai lần xen kẽ khoảng lặng và các câu hỏi gợi ý suy niệm theo phương pháp Inhaxiô.",
    sourceLabel: "Dòng Tên Anh Quốc · Pray As You Go",
    sourceRefId: 10,
  },
  {
    id: "daily-examen",
    name: "Phút Hồi Tâm đầy đủ",
    subtitle: "5 bước mỗi sáng",
    group: "daily",
    minMinutes: 10,
    maxMinutes: 15,
    durationLabel: "10 đến 15 phút",
    summary:
      "Năm bước xét ý thức buổi sáng: cầu xin ánh sáng, tạ ơn, nhận diện cảm xúc, cầu nguyện từ một cảm xúc nổi bật và hướng tới lịch ngày trước mắt.",
    sourceLabel: "Phút Hồi Tâm buổi sáng",
    sourceRefId: 6,
  },
  {
    id: "ignatian-prayer-adventure",
    name: "Cầu nguyện theo tuần",
    subtitle: "Hành trình cầu nguyện Inhaxiô",
    group: "daily",
    minMinutes: 10,
    maxMinutes: 30,
    durationLabel: "10 đến 30 phút",
    summary:
      "Nuôi dưỡng buổi sáng bằng một đoạn Tin Mừng ngắn theo phương pháp chiêm niệm Inhaxiô: dựng khung cảnh, vận dụng năm giác quan và lời tâm sự với Chúa.",
    sourceLabel: "Hành trình cầu nguyện theo tuần",
    sourceRefId: 40,
  },
  {
    id: "annotation-18",
    name: "Giờ sáng quân bình",
    subtitle: "Linh Thao, Chú giải 18",
    group: "exercises",
    minMinutes: 30,
    maxMinutes: 30,
    durationLabel: "30 phút",
    summary:
      "Thánh Inhaxiô thích nghi nửa giờ buổi sáng cho những ai cần cách thức giản dị, quân bình với tuổi tác, khả năng và trách nhiệm công việc.",
    sourceLabel: "Sách Linh Thao · Chú giải 18",
    sourceRefId: 3,
  },
  {
    id: "annotation-19",
    name: "Suy niệm chuyên sâu",
    subtitle: "Chú giải 19 và mức trần",
    group: "exercises",
    minMinutes: 60,
    maxMinutes: 60,
    durationLabel: "60 phút",
    summary:
      "Một giờ suy niệm buổi sáng (trong tổng một giờ rưỡi mỗi ngày) cho người bận rộn công vụ nhưng có điều kiện đào sâu; khuyến cáo không kéo dài quá 1 giờ nếu không có cha linh hướng.",
    sourceLabel: "Sách Linh Thao · Chú giải 19",
    sourceRefId: 3,
  },
];

export const MORNING_ROUTINES: MorningRoutine[] = [
  {
    id: "10m",
    label: "Lộ trình 10 phút",
    shortLabel: "10 phút",
    subtitle:
      "Ngưỡng khởi đầu khả thi cho lịch trình bận rộn, ưu tiên sự đều đặn mỗi sáng thay vì chờ đợi một giờ trống hoàn hảo.",
    spiritualBasis: "Mức cam kết khởi đầu (dongten.net) và Phụ chú 1 đến 3",
    steps: [
      {
        order: "01",
        stage: "Đêm hôm trước",
        title: "Kỷ luật giờ ngủ và định tâm trước khi ngủ",
        duration: "1 Kinh Kính Mừng",
        description:
          "Đi ngủ đủ sớm, đặt báo thức cố định và dành khoảng một Kinh Kính Mừng nhớ đến giờ thức dậy cùng điều sẽ cầu nguyện sáng hôm sau.",
        referenceNote: "Linh Thao [73]",
      },
      {
        order: "02",
        stage: "Ngay khi mở mắt",
        title: "Đọc Kinh Dâng Ngày",
        duration: "~20 giây",
        description:
          "Ngay trước khi ra khỏi giường, chưa vội chạm điện thoại, dâng lên Chúa toàn bộ lời cầu nguyện, công việc, niềm vui và cả những đau khổ của ngày mới.",
        referenceNote: "Phụ chú 2 · Linh Thao [74]",
      },
      {
        order: "03",
        stage: "Trước giờ nguyện",
        title: "Dừng lại ý thức Chúa đang nhìn mình",
        duration: "1 Kinh Lạy Cha",
        description:
          "Đứng yên một hai bước trước chỗ cầu nguyện (Phụ chú 3), nâng tâm trí lên và làm một cử chỉ tôn kính, khiêm nhường.",
        referenceNote: "Linh Thao [75]",
      },
      {
        order: "04",
        stage: "Giờ cầu nguyện chính",
        title: "Cầu nguyện âm thanh hoặc Phút Hồi Tâm",
        duration: "10 phút",
        description:
          "Nghe một bài Pray As You Go (âm nhạc, Lời Chúa, câu hỏi gợi ý) hoặc thực hành 5 bước Phút Hồi Tâm với thái độ tạ ơn và xin ánh sáng.",
        referenceNote: "Pray As You Go hoặc Phút Hồi Tâm",
      },
      {
        order: "05",
        stage: "Bước vào ngày",
        title: "Quyết tâm Xét Mình Riêng buổi sáng",
        duration: "~1 phút",
        description:
          "Đặt một quyết tâm cụ thể để cẩn trọng tránh một khuyết điểm hay rèn luyện một nhân đức muốn sửa đổi trong ngày.",
        referenceNote: "Linh Thao [24 và 25]",
      },
    ],
  },
  {
    id: "30m",
    label: "Lộ trình 30 phút",
    shortLabel: "30 phút",
    subtitle:
      "Nhịp cầu nguyện quân bình theo Chú giải 18 của sách Linh Thao, kết hợp Phút Hồi Tâm định hướng ngày mới và chiêm niệm ngắn với Tin Mừng.",
    spiritualBasis: "Chú giải 18 · Phụ chú 1 đến 4 · Chiêm niệm Tin Mừng",
    steps: [
      {
        order: "01",
        stage: "Đêm hôm trước",
        title: "Chuẩn bị đoạn Tin Mừng và giữ kỷ luật giấc ngủ",
        duration: "1 Kinh Kính Mừng",
        description:
          "Gác điện thoại trước giờ ngủ để giữ sức cho buổi sáng; nhẩm nhanh trong khoảng một Kinh Kính Mừng về giờ dậy và đoạn Tin Mừng sẽ suy niệm.",
        referenceNote: "Linh Thao [73]",
      },
      {
        order: "02",
        stage: "Ngay khi mở mắt",
        title: "Kinh Dâng Ngày và Kinh Dâng Hiến Suscipe",
        duration: "~1 phút",
        description:
          "Bảo vệ khoảnh khắc đầu ngày khỏi tin tức và lo toan; làm Dấu Thánh Giá, đọc Kinh Dâng Ngày và ký thác tự do qua Kinh Suscipe để tập sự bình tâm.",
        referenceNote: "Linh Thao [74], [234]",
      },
      {
        order: "03",
        stage: "Trước giờ nguyện",
        title: "Khoảng lặng tôn kính và thưa lên ước muốn sâu thẳm",
        duration: "1 Kinh Lạy Cha",
        description:
          "Đứng lặng một hai bước trước chỗ cầu nguyện (Phụ chú 3), cúi đầu khiêm nhường, chọn tư thế tỉnh táo và thành thật xin ơn sâu thẳm mình ước muốn.",
        referenceNote: "Linh Thao [75 và 76]",
      },
      {
        order: "04",
        stage: "Giờ cầu nguyện chính",
        title: "Phút Hồi Tâm buổi sáng và Chiêm niệm Tin Mừng",
        duration: "25 đến 28 phút",
        description:
          "Dành khoảng 10 phút rà soát lòng biết ơn, cảm xúc và lịch làm việc trong ngày, sau đó dành 15 đến 18 phút dựng khung cảnh Tin Mừng bằng năm giác quan và dừng lại nơi tìm thấy bình an.",
        referenceNote: "Chú giải 18 · Phụ chú 4",
      },
      {
        order: "05",
        stage: "Bước vào ngày",
        title: "Lời tâm sự và Xét Mình Riêng lần thứ nhất",
        duration: "~2 phút",
        description:
          "Trò chuyện thân mật với Chúa Giêsu như người bạn về ngày sắp tới, khép lại bằng một Kinh Lạy Cha và mang theo một quyết tâm Xét Mình Riêng rõ ràng.",
        referenceNote: "Linh Thao [24 đến 30]",
      },
    ],
  },
  {
    id: "60m",
    label: "Lộ trình 60 phút",
    shortLabel: "60 phút",
    subtitle:
      "Mức suy niệm chuyên sâu theo Chú giải 19 (mức trần khuyến nghị nếu không có hướng dẫn riêng của cha linh hướng) để đào sâu tương quan mật thiết với Chúa.",
    spiritualBasis: "Chú giải 19 · Mức trần 1 giờ · Chiêm niệm trọn vẹn",
    steps: [
      {
        order: "01",
        stage: "Đêm hôm trước",
        title: "Giấc ngủ quân bình và định vị đề tài chiêm niệm",
        duration: "2 đến 3 phút",
        description:
          "Đi ngủ đủ sớm (không cắt giảm giấc ngủ gây hại sức khỏe theo Phụ chú 10); đọc qua bản văn Lời Chúa và tóm tắt ý hướng trong khoảng một Kinh Kính Mừng trước khi thiếp đi.",
        referenceNote: "Linh Thao [73], Phụ chú 10",
      },
      {
        order: "02",
        stage: "Ngay khi mở mắt",
        title: "Giữ tâm trí nguyên vẹn và dâng trọn ngày sống",
        duration: "~2 phút",
        description:
          "Không để tư tưởng khác chen vào khi vừa thức giấc; đọc Kinh Dâng Ngày, Kinh Suscipe và nuôi giữ một câu Lời Chúa xuyên suốt lúc vệ sinh cá nhân, thay đồ.",
        referenceNote: "Linh Thao [74], [234]",
      },
      {
        order: "03",
        stage: "Trước giờ nguyện",
        title: "Cử chỉ tôn kính, chọn tư thế và xin ơn đặc biệt",
        duration: "2 đến 3 phút",
        description:
          "Đứng yên một Kinh Lạy Cha ý thức ánh nhìn yêu thương của Chúa, cúi đầu tôn kính, ổn định tư thế thân xác phù hợp và thành thật thưa điều mình ước muốn.",
        referenceNote: "Linh Thao [75 và 76]",
      },
      {
        order: "04",
        stage: "Giờ cầu nguyện chính",
        title: "Chiêm niệm Tin Mừng trọn vẹn và an trú trong ơn xin",
        duration: "50 đến 55 phút",
        description:
          "Bước vào khung cảnh Tin Mừng bằng cả năm giác quan để nhận biết, yêu mến và theo Chúa sát hơn; tuân theo Phụ chú 4: hễ gặp ánh sáng hay bình an ở điểm nào thì nán lại thưởng nếm.",
        referenceNote: "Chú giải 19 · Linh Thao [76]",
      },
      {
        order: "05",
        stage: "Bước vào ngày",
        title: "Lời tâm sự, Kinh Suscipe và Xét Mình Riêng",
        duration: "~5 phút",
        description:
          "Khép lại bằng lời tâm sự tự phát với Chúa Giêsu, đọc lại Kinh Dâng Hiến Suscipe và xác định một mục tiêu Xét Mình Riêng cụ thể cho cả buổi sáng, trưa và tối.",
        referenceNote: "Linh Thao [24 đến 30], [234]",
      },
    ],
  },
];

export const SPECTRUM_SOURCES: Array<{ label: string; refId: number }> = [
  { label: "Dòng Tên Việt Nam (dongten.net)", refId: 4 },
  { label: "Sách Linh Thao", refId: 3 },
  { label: "Các Phụ Chú", refId: 7 },
  { label: "Kinh Dâng Ngày", refId: 9 },
  { label: "Pray As You Go", refId: 10 },
  { label: "Phút Hồi Tâm buổi sáng", refId: 6 },
  { label: "Hành trình cầu nguyện theo tuần", refId: 40 },
];

export const NIGHT_TO_MORNING_STEPS: NightToMorningStep[] = [
  {
    number: "01",
    phase: "Đêm trước",
    title: "Đêm trước khi ngủ",
    sourceTag: "Phụ chú 1 · Linh Thao [73]",
    shortSummary:
      "Đi ngủ đúng giờ; nghĩ 1 Kinh Kính Mừng về giờ dậy và ý hướng sáng mai.",
    ignatianOriginal:
      "Sau khi lên giường, ngay trước lúc thiếp đi, nghĩ trong khoảng một Kinh Kính Mừng về giờ mình sẽ thức dậy, dậy để làm gì, và tóm tắt bài cầu nguyện sắp làm.",
    modernPractice:
      "Gác điện thoại sang một bên trước khi tắt đèn; nhẩm nhanh: “Sáng mai mình dậy lúc mấy giờ để gặp Chúa, và sẽ cầu nguyện với đoạn Tin Mừng hay ý hướng nào?”",
    durationCue: "1 Kinh Kính Mừng",
  },
  {
    number: "02",
    phase: "Vừa thức giấc",
    title: "Mở mắt dâng ngày",
    sourceTag: "Phụ chú 2 · Linh Thao [74] và Kinh Dâng Ngày",
    shortSummary:
      "Trước khi chạm điện thoại, hướng lòng ngay về Chúa và dâng trọn ngày mới.",
    ignatianOriginal:
      "Khi vừa thức dậy, không để tư tưởng nào khác chen vào, hướng ngay tâm trí vào đề tài sắp chiêm niệm và giữ tâm tình đó ngay trong lúc mặc quần áo.",
    modernPractice:
      "Chưa vội đọc tin tức hay lo chuyện trong ngày. Làm Dấu Thánh Giá, đọc Kinh Dâng Ngày (~20 giây) và giữ một câu Lời Chúa hoặc tâm tình tạ ơn khi vệ sinh cá nhân.",
    durationCue: "~20 giây",
  },
  {
    number: "03",
    phase: "Vào góc nguyện",
    title: "Khoảng lặng tôn kính",
    sourceTag: "Phụ chú 3 · Linh Thao [75]",
    shortSummary:
      "Đứng lặng 1 Kinh Lạy Cha trước chỗ nguyện, ý thức Thiên Chúa đang nhìn mình.",
    ignatianOriginal:
      "Cách nơi cầu nguyện một hai bước, đứng lại trong khoảng một Kinh Lạy Cha, nâng trí lên cao, ý thức Thiên Chúa đang nhìn mình và làm một cử chỉ tôn kính hay khiêm nhường.",
    modernPractice:
      "Không lao vội vào việc đọc kinh như bấm nút khởi động máy. Dừng lại hít thở nhẹ, nhận biết ánh nhìn yêu thương của Chúa đang hướng về bạn, cúi đầu rồi mới ngồi xuống.",
    durationCue: "1 Kinh Lạy Cha",
  },
  {
    number: "04",
    phase: "Trong giờ nguyện",
    title: "An trú trong ơn xin",
    sourceTag: "Phụ chú 4 · Linh Thao [76]",
    shortSummary:
      "Chọn tư thế phù hợp; hễ chạm được bình an hay ánh sáng thì dừng lại thưởng nếm.",
    ignatianOriginal:
      "Chọn tư thế thân xác phù hợp (quỳ, đứng, ngồi...) để tìm điều mình ước muốn; hễ tìm thấy ơn xin ở tư thế hay điểm suy niệm nào, hãy dừng lại ở đó mà không vội đi tiếp.",
    modernPractice:
      "Chọn tư thế giúp bạn tỉnh táo và tự nhiên nhất. Nếu chỉ mới đọc một câu Kinh Thánh mà lòng đã nhận ra ánh sáng hay sự bình an, hãy nán lại thay vì vội đọc cho hết bài.",
    durationCue: "Tùy quỹ thời gian",
  },
  {
    number: "05",
    phase: "Vào nhịp sống",
    title: "Quyết tâm bước vào ngày",
    sourceTag: "Xét Mình Riêng [24 đến 30] và Suscipe [234]",
    shortSummary:
      "Đặt một quyết tâm cụ thể, dâng hiến tự do theo Suscipe và tìm thấy Chúa trong mọi sự.",
    ignatianOriginal:
      "Lần thứ nhất của Xét Mình Riêng ngay buổi sáng đưa ra một quyết tâm rõ ràng trước một khuyết điểm hay nhân đức duy nhất, kết hợp tâm thế phó thác của Kinh Suscipe.",
    modernPractice:
      "Mang theo đúng một điểm cần tập luyện hôm nay, ký thác thành bại vui buồn vào tay Chúa và giữ nhịp làm mới hướng đi giữa ngày để sống chiêm niệm ngay giữa hoạt động.",
    durationCue: "Xuyên suốt ngày sống",
  },
];

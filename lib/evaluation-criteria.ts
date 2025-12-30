// Student Evaluation Criteria (50% weight) - 34 questions from the official form
export const studentEvaluationCriteria = {
  weight: 50,
  questions: [
    {
      id: "s1",
      text: "ግልጽ የሆነ ኮርስ አውት ላይን በወቅቱ አዘጋጅቶ ሰጥቷል፡፡",
      textEn: "Clear course outline provided on time",
      maxScore: 5,
    },
    {
      id: "s2",
      text: "ባዘጋጀው ኮርስ አውት ላይን ዝርዝር /በእቅዱ/ መሠረት የትምህርቱን ይዘት አስተምሯል፡፡",
      textEn: "Taught content according to course outline",
      maxScore: 5,
    },
    {
      id: "s3",
      text: "በማስተማር ወቅት ኮርሱን እንዳስፈላጊነቱ ከተጨባጭ እውነታዎች እና ምሳሌዎች ጋር በማዛመድ ለማቅረብ ጥረት አድርጓል፡፡",
      textEn: "Related course to practical examples",
      maxScore: 5,
    },
    {
      id: "s4",
      text: "በክፍል ውስጥ የተማሪዎችን ጥያቄና አስተያየት በቀናነት ተቀብሎ አስተናግዷል::",
      textEn: "Received and addressed student questions properly",
      maxScore: 5,
    },
    {
      id: "s5",
      text: "ተማሪዎች ለሠሩት ሥራ አስፈላጊውን ግብረ መልስ (feedback) እና አስተያየት በመስጠት እንዲማሩ አድርጓል፡፡",
      textEn: "Provided helpful feedback to students",
      maxScore: 5,
    },
    {
      id: "s6",
      text: "ለተማሪዎቹ የሚሰጣቸው ግብረ መልሶች ግልጽና አስተማሪዎች ነበሩ፡፡",
      textEn: "Feedback was clear and educational",
      maxScore: 5,
    },
    {
      id: "s7",
      text: "ጠቃሚየሆኑ ተከታታይ ምዘናዎችን አሳይመንቶች፣ፕሮጀክቶች፣ቴርም ፔፐሮች፣ፈተናዎች ወዘተ በወቅቱ ለተማሪዎች ሰጥቷል",
      textEn: "Provided continuous assessments on time",
      maxScore: 5,
    },
    {
      id: "s8",
      text: "ልተሰጡ የተከታታይ ምዘናዎችም አርሞ ውጤታቸውን በጊዜው ለተማሪዎች አሳውቃል",
      textEn: "Announced assessment results on time",
      maxScore: 5,
    },
    {
      id: "s9",
      text: "የሚሰጡ ፈተናዎችም ሆኑ ሌሎች ተከታታይ ምዘናዎች ተማሪዎች በክፍል ውስጥ የተማሯቸውን ሁሉንም ይዘቶች እንዲሸፍኑ አድርጎ አውጥቷቸዋል፡፡",
      textEn: "Assessments covered all taught content",
      maxScore: 5,
    },
    {
      id: "s10",
      text: "የምዘና ጥያቄዎቹ ግልፅና ከኮርሱ የዘት ጋር ተዛማጅ እንዲሆኑ አድርጓል",
      textEn: "Assessment questions were clear and relevant",
      maxScore: 5,
    },
    {
      id: "s11",
      text: "በኮርሱ ውስጥ ተገቢ የሆኑ በቤተ ሙከራ ሊሠሩ የሚገባቸውን ሥራዎች ተማሪዎች እንዲሰሩ አድርጓል፡፡",
      textEn: "Facilitated required laboratory work",
      maxScore: 5,
    },
    { id: "s12", text: "የተለያዩ የትምህርት መርጃ መሣሪያዎችን በመጠቀም አስተምሯል፡፡", textEn: "Used various teaching aids", maxScore: 5 },
    {
      id: "s13",
      text: "ለተማሪዎቹ በተሰጠው ኮርስ አውት ላይን ላይ ጠቃሚና ወቅታዊ የሆኑ የማጣቀሻ መጻህፍት ዝርዝር(references) አዘጋጅቶ ሰጥቷል፡፡",
      textEn: "Provided relevant reference materials",
      maxScore: 5,
    },
    { id: "s14", text: "ትምህርቱን በተግባር የተደገፈ ለማድረግ ጥረት አድርጓል፡፡", textEn: "Made teaching practice-oriented", maxScore: 5 },
    { id: "s15", text: "ትምህርቱን በቀላልና ግልጽ ቋንቋ ለማቅረብ ጥረት አድርጓል", textEn: "Used clear and simple language", maxScore: 5 },
    { id: "s16", text: "በተመደበው የትምህርት ክፍለ ጊዜ ሰዓት አክብሮ ክፍል ይገባል፡፡", textEn: "Punctual for class sessions", maxScore: 5 },
    {
      id: "s17",
      text: "በተለያዩ አጋጣሚዎች የባከኑ ክፍለ ጊዜያትን ለማካካስ ጥረት አድርጓል፡፡",
      textEn: "Made up for missed class sessions",
      maxScore: 5,
    },
    {
      id: "s18",
      text: "ተማሪዎች በክፍል የሚያነሷቸውን ጥያቄዎች በቀናነት ተቀብሎ ይመልሳል፡፡",
      textEn: "Responded to student questions properly",
      maxScore: 5,
    },
    {
      id: "s19",
      text: "ተማሪዎችን ከክፍል ውጭም እገዛውን ሲፈልጉና ሲጠይቁት ለማገዝ ፈቃደኛ ነው",
      textEn: "Willing to help students outside class",
      maxScore: 5,
    },
    {
      id: "s20",
      text: "በተመደበው ሰዓት ተማሪዎች ለሚያቀርቡት የአካዳሚክ ችግሮች መፍትሔ ይፈልጋል፡፡",
      textEn: "Available during office hours",
      maxScore: 5,
    },
    { id: "s21", text: "የተማሪዎችን ክብር ጠብቆ አስተምሯል፡፡", textEn: "Respected students while teaching", maxScore: 5 },
    { id: "s22", text: "ከተማሪዎቹ ለመማር ዝግጁ ነበር፡፡", textEn: "Open to learning from students", maxScore: 5 },
    { id: "s23", text: "ኮርሱን በተገቢ መንገድ አስተምሮ ጨርሷል፡፡", textEn: "Completed the course properly", maxScore: 5 },
    {
      id: "s24",
      text: "በክፍል ውስጥ የመማር ማስተማሩ ሂደት በጥሩ ሁኔታ እንዲካሄድ አድርጓል፡፡",
      textEn: "Managed classroom effectively",
      maxScore: 5,
    },
    { id: "s25", text: "ተማሪዎችን ለማማከር ዝግጁ ነበር፡፡", textEn: "Available for student consultation", maxScore: 5 },
    {
      id: "s26",
      text: "አለባበሱና ስብእናው ያስተማሪነት ስነምግባርን የተላበሰ ነበር፡፡",
      textEn: "Professional appearance and demeanor",
      maxScore: 5,
    },
    { id: "s27", text: "በክፍል ውስጥ ሲያስተምር ድምጹ የሚሰማና ግልጽ ነበር፡፡", textEn: "Clear and audible voice in class", maxScore: 5 },
    { id: "s28", text: "ለተማሪዎች ጥሩ አርአያ ሊሆን የሚችል ሰው ነው፡፡", textEn: "Good role model for students", maxScore: 5 },
    {
      id: "s29",
      text: "ትምህርቱን ሲያስተምር የግዴለሽነትና የምንቸገረኝ ዓይነት ሳይሆን በፍቅር ነበር፡፡",
      textEn: "Taught with enthusiasm, not indifference",
      maxScore: 5,
    },
    {
      id: "s30",
      text: "ትምህርቱን የሚያውቀው ቢመስልም ተነሳሽነት አልነበረውም፡፡",
      textEn: "Knowledgeable but lacked motivation (reverse scored)",
      maxScore: 5,
    },
    {
      id: "s31",
      text: "ተማሪን በክፍል ያመናጭቃል፤ ያስፈራራል፡፡",
      textEn: "Humiliates or intimidates students (reverse scored)",
      maxScore: 5,
    },
    { id: "s32", text: "የመምህርነት ስነምግባሩ ባጠቃላይ ጥሩ ነበር፡፡", textEn: "Overall teaching ethics were good", maxScore: 5 },
    {
      id: "s33",
      text: "ተማሪዎቹ ትምህርቱን እንዲረዱት የተለያዩ የማስተማር ስልቶችን ተጠቅሟል፡፡",
      textEn: "Used various teaching methods",
      maxScore: 5,
    },
    {
      id: "s34",
      text: "በክፍል ውስጥ የተማሪዎችን ጥያቄና አስተያየት በመጠየቅ ትምህርቱን መረዳታቸውን አረጋግጧል፡፡",
      textEn: "Verified student understanding through questions",
      maxScore: 5,
    },
  ],
}

// Peer Evaluation Criteria (15% weight) - 7 questions from peer evaluation form
export const peerEvaluationCriteria = {
  weight: 15,
  questions: [
    {
      id: "p1",
      text: "ከቅርብ የስራ ባልደረቦቹ/ቿ ጋር ተስማምቶ/ታ የመስራት ፍላጎት (ተግባብነት፣ አክብሮት፣ መቻቻል)",
      textEn: "Willingness to work with colleagues (harmony, respect, tolerance)",
      maxScore: 3,
    },
    {
      id: "p2",
      text: "የመማር ማስተማር ሂደቱን የሚያሻሽል ሃሳብ የማቅረብና ተግባራዊ የማድረግ ብቃት",
      textEn: "Ability to propose and implement teaching improvements",
      maxScore: 2,
    },
    {
      id: "p3",
      text: "የመምህርነት ሙያዊ ስነ-ምግባር የተላበሰ መሆኑን እና ለሙያ ባልደረቦቹ/ቿ እና ለተማሪዎች አርአያ መሆኑ/መሆኗ",
      textEn: "Professional ethics and being a role model",
      maxScore: 2,
    },
    {
      id: "p4",
      text: "ልምድ የማካፈል ተነሳሽነት (ለአዳዲስ ቅጥር መምህራን፣ ለሲሚናር ማቅረብና መሳተፍ)",
      textEn: "Initiative to share experience (with new teachers, seminars)",
      maxScore: 2,
    },
    {
      id: "p5",
      text: "የዩኒቨርስቲውን ሃብት እና ንብረት እንደራሱ/ሷ አድርጎ/ጋ ማየቱ/ቷ እና ከሌሎች መምህራን ጋር በጋራ በመጠም ያለው ተነሳሽነት",
      textEn: "Care for university resources and collaborative initiative",
      maxScore: 2,
    },
    {
      id: "p6",
      text: "በመማር ማስተማርና በሌሎችም በአከባቢው ህብረተሰብ ዙርያ ያሉ ችግሮችን ለይቶ በግልም ሆነ በቡድን ምርምር የማድረግ ልምድ",
      textEn: "Research practice on teaching and community issues",
      maxScore: 2,
    },
    {
      id: "p7",
      text: "በሰለጠነበት/ችበት እና ተዛማጅ በሆኑ ሙያዎች ችግሮችን ለይቶ ለአከባቢው ህብረተሰብ ያደረገው/ያደረገችው አድተዋፅኦ",
      textEn: "Contribution to local community in trained/related professions",
      maxScore: 2,
    },
  ],
}

// Department Head/Dean Evaluation Criteria (35% weight) - 7 questions from department head form
export const departmentHeadCriteria = {
  weight: 35,
  questions: [
    {
      id: "d1",
      text: "ከቅርብ የስራ ባልደረቦቹ/ቿ ጋር ተስማምቶ/ታ የመስራት ፍላጎት (ተግባብነት፣ አክብሮት፣ መቻቻል)",
      textEn: "Willingness to work with colleagues (harmony, respect, tolerance)",
      maxScore: 5,
    },
    {
      id: "d2",
      text: "የመማር ማስተማር ሂደቱን የሚያሻሽል ሃሳብ የማቅረብና ተግባራዊ የማድረግ ብቃት",
      textEn: "Ability to propose and implement teaching improvements",
      maxScore: 4,
    },
    {
      id: "d3",
      text: "የመምህርነት ሙያዊ ስነ-ምግባር የተላበሰ መሆኑን እና ለሙያ ባልደረቦቹ/ቿ እና ለተማሪዎች አርአያ መሆኑ/መሆኗ",
      textEn: "Professional ethics and being a role model",
      maxScore: 5,
    },
    {
      id: "d4",
      text: "ልምድ የማካፈል ተነሳሽነት (ለአዳዲስ ቅጥር መምህራን፣ ለሲሚናር ማቅረብና መሳተፍ)",
      textEn: "Initiative to share experience (with new teachers, seminars)",
      maxScore: 5,
    },
    {
      id: "d5",
      text: "የዩኒቨርስቲውን ሃብት እና ንብረት እንደራሱ/ሷ አድርጎ/ጋ ማየቱ/ቷ እና ከሌሎች መምህራን ጋር በጋራ በመጠም ያለው ተነሳሽነት",
      textEn: "Care for university resources and collaborative initiative",
      maxScore: 5,
    },
    {
      id: "d6",
      text: "በመማር ማስተማርና በሌሎችም በአከባቢው ህብረተሰብ ዙርያ ያሉ ችግሮችን ለይቶ በግልም ሆነ በቡድን ምርምር የማድረግ ልምድ",
      textEn: "Research practice on teaching and community issues",
      maxScore: 3,
    },
    {
      id: "d7",
      text: "በሰለጠነበት/ችበት እና ተዛማጅ በሆኑ ሙያዎች ችግሮችን ለይቶ ለአከባቢው ህብረተሰብ ያደረገው/ያደረገችው አድተዋፅኦ",
      textEn: "Contribution to local community in trained/related professions",
      maxScore: 3,
    },
  ],
}

// Calculate total possible score for each type
export const maxScores = {
  student: studentEvaluationCriteria.questions.reduce((sum, q) => sum + q.maxScore, 0),
  peer: peerEvaluationCriteria.questions.reduce((sum, q) => sum + q.maxScore, 0),
  departmentHead: departmentHeadCriteria.questions.reduce((sum, q) => sum + q.maxScore, 0),
}

// Calculate score as percentage
export function calculateScore(responses: Record<string, number>, criteria: typeof studentEvaluationCriteria): number {
  const totalScore = criteria.questions.reduce((sum, q) => sum + (responses[q.id] || 0), 0)
  const maxScore = criteria.questions.reduce((sum, q) => sum + q.maxScore, 0)
  return maxScore > 0 ? (totalScore / maxScore) * 100 : 0
}

export function calculateCategoryScore(
  responses: Record<string, number>,
  questions: Array<{ id: string; maxScore: number }>,
): number {
  const totalScore = questions.reduce((sum, q) => sum + (responses[q.id] || 0), 0)
  const maxScore = questions.reduce((sum, q) => sum + q.maxScore, 0)
  return maxScore > 0 ? (totalScore / maxScore) * 100 : 0
}

// Calculate final weighted score: Student 50% + Peer 15% + Dept Head 35%
export function calculateFinalScore(studentScore: number, peerScore: number, deptHeadScore: number): number {
  return studentScore * 0.5 + peerScore * 0.15 + deptHeadScore * 0.35
}

// Convert score to 5-point scale for final report
export function convertToFivePointScale(percentageScore: number): number {
  return (percentageScore / 100) * 5
}

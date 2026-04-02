const questionData = {
    question: "利用 AI 整理题库的核心技术是什么？",
    answer: "多智能体协同 + 知识库 RAG + 视觉识别。"
};

document.getElementById('question-text').innerText = questionData.question;

function showAnswer() {
    document.getElementById('answer-text').innerText = "✅ " + questionData.answer;
    document.getElementById('answer-text').style.display = 'block';
}
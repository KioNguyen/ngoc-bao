'use client';

import { useState, useEffect } from 'react';

interface Question {
  num1: number;
  num2: number;
  correctAnswer: number;
  options: number[];
}

interface QuestionHistory {
  question: string;
  userAnswer: number;
  correctAnswer: number;
  isCorrect: boolean;
  timestamp: number;
}

const API_URL = 'http://localhost:3005';

export default function Home() {
  const [question, setQuestion] = useState<Question | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(0);
  const [history, setHistory] = useState<QuestionHistory[]>([]);
  const [showStats, setShowStats] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Hàm tạo câu hỏi mới
  const generateQuestion = () => {
    // Tạo 2 số ngẫu nhiên từ 1-10 (bảng cửu chương)
    const num1 = Math.floor(Math.random() * 10) + 1;
    const num2 = Math.floor(Math.random() * 10) + 1;
    const correctAnswer = num1 * num2;

    // Tạo 3 đáp án sai
    const wrongAnswers: number[] = [];
    while (wrongAnswers.length < 3) {
      // Tạo đáp án sai gần với đáp án đúng
      const offset = Math.floor(Math.random() * 10) + 1;
      const wrongAnswer = Math.random() > 0.5 ? correctAnswer + offset : correctAnswer - offset;

      // Đảm bảo đáp án sai là số dương và không trùng với đáp án đúng hoặc các đáp án sai khác
      if (wrongAnswer > 0 && wrongAnswer !== correctAnswer && !wrongAnswers.includes(wrongAnswer)) {
        wrongAnswers.push(wrongAnswer);
      }
    }

    // Trộn đáp án đúng với các đáp án sai
    const options = [correctAnswer, ...wrongAnswers].sort(() => Math.random() - 0.5);

    setQuestion({
      num1,
      num2,
      correctAnswer,
      options,
    });
    setSelectedAnswer(null);
  };

  // Load dữ liệu từ JSON Server khi component mount
  useEffect(() => {
    loadHistoryFromServer();
  }, []);

  // Hàm load lịch sử từ server hoặc localStorage
  const loadHistoryFromServer = async () => {
    try {
      // Thử load từ JSON Server nếu đang chạy (development)
      const response = await fetch(`${API_URL}/history`);
      if (response.ok) {
        const data = await response.json();
        setHistory(data);

        // Tính toán score và totalQuestions từ history
        const correctAnswers = data.filter((item: QuestionHistory) => item.isCorrect).length;
        setScore(correctAnswers);
        setTotalQuestions(data.length);
      }
    } catch (error) {
      // Nếu không kết nối được JSON Server, dùng localStorage
      console.log('Sử dụng localStorage');
      const savedHistory = localStorage.getItem('quiz-history');
      if (savedHistory) {
        const data = JSON.parse(savedHistory);
        setHistory(data);

        const correctAnswers = data.filter((item: QuestionHistory) => item.isCorrect).length;
        setScore(correctAnswers);
        setTotalQuestions(data.length);
      }
    } finally {
      setIsLoading(false);
      generateQuestion();
    }
  };

  // Hàm lưu lịch sử vào server và localStorage
  const saveHistoryToServer = async (historyItem: QuestionHistory, allHistory: QuestionHistory[]) => {
    // Lưu vào localStorage (luôn luôn)
    localStorage.setItem('quiz-history', JSON.stringify(allHistory));

    // Thử lưu vào JSON Server (nếu có)
    try {
      await fetch(`${API_URL}/history`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(historyItem),
      });
    } catch (error) {
      console.log('JSON Server không khả dụng, chỉ lưu localStorage');
    }
  };

  // Hàm xử lý khi chọn đáp án
  const handleAnswerSelect = async (answer: number) => {
    if (selectedAnswer !== null || !question) return; // Đã chọn rồi thì không cho chọn nữa

    setSelectedAnswer(answer);
    setTotalQuestions(prev => prev + 1);

    const isCorrect = answer === question.correctAnswer;
    if (isCorrect) {
      setScore(prev => prev + 1);
    }

    // Lưu vào lịch sử
    const historyItem: QuestionHistory = {
      question: `${question.num1} × ${question.num2}`,
      userAnswer: answer,
      correctAnswer: question.correctAnswer,
      isCorrect,
      timestamp: Date.now(),
    };
    const newHistory = [...history, historyItem];
    setHistory(newHistory);

    // Lưu vào JSON Server và localStorage
    await saveHistoryToServer(historyItem, newHistory);
  };

  // Hàm chuyển sang câu hỏi tiếp theo
  const handleNext = () => {
    generateQuestion();
  };

  // Hàm lấy màu cho mỗi đáp án
  const getAnswerColor = (option: number) => {
    if (selectedAnswer === null) {
      return 'bg-white hover:bg-blue-50 border-gray-300';
    }

    // Đáp án đúng luôn có màu xanh khi đã chọn
    if (option === question?.correctAnswer) {
      return 'bg-green-500 text-white border-green-500';
    }

    // Đáp án đã chọn (nếu sai) có màu đỏ
    if (option === selectedAnswer) {
      return 'bg-red-500 text-white border-red-500';
    }

    // Các đáp án khác
    return 'bg-gray-100 border-gray-300';
  };

  if (!question) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Đang tải...</div>
      </div>
    );
  }

  // Tính toán thống kê
  const correctCount = history.filter(h => h.isCorrect).length;
  const incorrectCount = history.filter(h => !h.isCorrect).length;
  const accuracy = totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 max-w-2xl w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-indigo-600 mb-2">
            Ngọc Bảo Ôn Tập Phép Nhân
          </h1>
          <p className="text-gray-600">Dành cho học sinh lớp 4</p>
          <div className="mt-4 flex justify-center gap-4 text-sm flex-wrap">
            <div className="bg-green-100 px-4 py-2 rounded-lg">
              <span className="text-green-800 font-semibold">✓ Đúng: {score}</span>
            </div>
            <div className="bg-red-100 px-4 py-2 rounded-lg">
              <span className="text-red-800 font-semibold">✗ Sai: {totalQuestions - score}</span>
            </div>
            <div className="bg-indigo-100 px-4 py-2 rounded-lg">
              <span className="text-indigo-800 font-semibold">Tổng: {totalQuestions}</span>
            </div>
            {totalQuestions > 0 && (
              <div className="bg-purple-100 px-4 py-2 rounded-lg">
                <span className="text-purple-800 font-semibold">Độ chính xác: {accuracy}%</span>
              </div>
            )}
          </div>
          {totalQuestions > 0 && (
            <button
              onClick={() => setShowStats(!showStats)}
              className="mt-4 text-indigo-600 hover:text-indigo-800 font-semibold underline"
            >
              {showStats ? '✕ Đóng thống kê' : '📊 Xem thống kê chi tiết'}
            </button>
          )}
        </div>

        {/* Question */}
        <div className="mb-8 text-center">
          <div className="inline-block bg-indigo-50 rounded-xl p-6 mb-6">
            <p className="text-5xl md:text-6xl font-bold text-indigo-600">
              {question.num1} × {question.num2} = ?
            </p>
          </div>
        </div>

        {/* Answers */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          {question.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswerSelect(option)}
              disabled={selectedAnswer !== null}
              className={`
                p-6 rounded-xl border-2 text-2xl font-bold
                transition-all duration-200 transform
                ${getAnswerColor(option)}
                ${selectedAnswer === null ? 'hover:scale-105 cursor-pointer' : 'cursor-default'}
                disabled:cursor-default
              `}
            >
              {option}
            </button>
          ))}
        </div>

        {/* Next Button */}
        {selectedAnswer !== null && (
          <div className="text-center">
            <button
              onClick={handleNext}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-8 rounded-xl text-lg transition-all duration-200 transform hover:scale-105"
            >
              Câu tiếp theo →
            </button>
          </div>
        )}

        {/* Feedback */}
        {selectedAnswer !== null && (
          <div className="mt-6 text-center">
            {selectedAnswer === question.correctAnswer ? (
              <p className="text-green-600 text-xl font-semibold">
                🎉 Chính xác! Giỏi lắm!
              </p>
            ) : (
              <p className="text-red-600 text-xl font-semibold">
                Chưa đúng! Đáp án là {question.correctAnswer}
              </p>
            )}
          </div>
        )}

        {/* Statistics Panel */}
        {showStats && totalQuestions > 0 && (
          <div className="mt-8 border-t-2 border-gray-200 pt-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
              📊 Thống Kê Chi Tiết
            </h2>

            {/* Summary Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-xl text-center">
                <div className="text-3xl font-bold text-green-600">{correctCount}</div>
                <div className="text-sm text-green-800 mt-1">Câu đúng</div>
              </div>
              <div className="bg-gradient-to-br from-red-50 to-red-100 p-4 rounded-xl text-center">
                <div className="text-3xl font-bold text-red-600">{incorrectCount}</div>
                <div className="text-sm text-red-800 mt-1">Câu sai</div>
              </div>
              <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 p-4 rounded-xl text-center">
                <div className="text-3xl font-bold text-indigo-600">{totalQuestions}</div>
                <div className="text-sm text-indigo-800 mt-1">Tổng câu hỏi</div>
              </div>
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-4 rounded-xl text-center">
                <div className="text-3xl font-bold text-purple-600">{accuracy}%</div>
                <div className="text-sm text-purple-800 mt-1">Độ chính xác</div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-6">
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">Tiến độ học tập</span>
                <span className="text-sm font-medium text-gray-700">{accuracy}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-green-500 to-green-600 h-full transition-all duration-500 rounded-full"
                  style={{ width: `${accuracy}%` }}
                />
              </div>
            </div>

            {/* Question History */}
            <div className="bg-gray-50 rounded-xl p-4 max-h-96 overflow-y-auto">
              <h3 className="font-bold text-gray-800 mb-4">Lịch sử làm bài ({history.length} câu)</h3>
              <div className="space-y-2">
                {history.map((item, index) => (
                  <div
                    key={index}
                    className={`p-3 rounded-lg flex items-center justify-between ${item.isCorrect
                        ? 'bg-green-100 border-l-4 border-green-500'
                        : 'bg-red-100 border-l-4 border-red-500'
                      }`}
                  >
                    <div className="flex-1">
                      <span className="font-semibold text-gray-700">
                        Câu {index + 1}: {item.question} = ?
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="text-right">
                        <div className="text-sm text-gray-600">
                          Trả lời: <span className={item.isCorrect ? 'text-green-700 font-bold' : 'text-red-700 font-bold'}>
                            {item.userAnswer}
                          </span>
                        </div>
                        {!item.isCorrect && (
                          <div className="text-sm text-gray-600">
                            Đáp án: <span className="text-green-700 font-bold">{item.correctAnswer}</span>
                          </div>
                        )}
                      </div>
                      <div className="text-2xl">
                        {item.isCorrect ? '✅' : '❌'}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Reset Button */}
            <div className="mt-6 text-center">
              <button
                onClick={async () => {
                  if (confirm('Bạn có chắc muốn bắt đầu lại? Thống kê hiện tại sẽ bị xóa.')) {
                    // Xóa localStorage
                    localStorage.removeItem('quiz-history');

                    // Xóa tất cả dữ liệu trên JSON Server (nếu có)
                    try {
                      const response = await fetch(`${API_URL}/history`);
                      if (response.ok) {
                        const allHistory = await response.json();
                        // Xóa từng item
                        for (const item of allHistory) {
                          if (item.id) {
                            await fetch(`${API_URL}/history/${item.id}`, {
                              method: 'DELETE',
                            });
                          }
                        }
                      }
                    } catch (error) {
                      console.log('JSON Server không khả dụng');
                    }

                    // Reset local state
                    setHistory([]);
                    setScore(0);
                    setTotalQuestions(0);
                    setShowStats(false);
                    generateQuestion();
                  }
                }}
                className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-6 rounded-lg transition-colors"
              >
                🔄 Bắt đầu lại
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

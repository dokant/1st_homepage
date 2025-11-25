import React, { useState } from 'react';
import { Calendar as CalendarIcon, Clock, CheckCircle, ChevronLeft, ChevronRight } from 'lucide-react';

const BookingPage: React.FC = () => {
  const [step, setStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState<number | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    job: '',
    message: ''
  });

  const timeSlots = [
    '19:00', '20:00', '21:00', '22:00'
  ];

  // Mock Calendar Data
  const daysInMonth = 30;
  const startDayOffset = 3; // Wednesday start for example

  const handleDateClick = (day: number) => {
    setSelectedDate(day);
    setSelectedTime(null);
  };

  const handleTimeClick = (time: string) => {
    setSelectedTime(time);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(3); // Success Step
  };

  return (
    <div className="bg-bg min-h-screen py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-gray-900">상담 예약</h1>
          <p className="text-gray-600 mt-2">원하시는 일정과 내용을 입력해 주세요.</p>
        </div>

        {/* Progress Bar */}
        <div className="flex justify-center mb-10">
          <div className="flex items-center space-x-4">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${step >= 1 ? 'bg-primary text-white' : 'bg-gray-200 text-gray-500'}`}>1</div>
            <div className={`w-16 h-1 bg-gray-200`}>
              <div className={`h-full bg-primary transition-all duration-500 ${step >= 2 ? 'w-full' : 'w-0'}`}></div>
            </div>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${step >= 2 ? 'bg-primary text-white' : 'bg-gray-200 text-gray-500'}`}>2</div>
            <div className={`w-16 h-1 bg-gray-200`}>
              <div className={`h-full bg-primary transition-all duration-500 ${step >= 3 ? 'w-full' : 'w-0'}`}></div>
            </div>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold ${step >= 3 ? 'bg-primary text-white' : 'bg-gray-200 text-gray-500'}`}>3</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden p-8">
          {step === 1 && (
            <div className="animate-fade-in">
              <h2 className="text-xl font-bold mb-6 flex items-center"><CalendarIcon className="mr-2 text-primary" /> 날짜 및 시간 선택</h2>
              
              <div className="flex flex-col md:flex-row gap-8">
                {/* Calendar */}
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-4">
                    <span className="font-bold text-lg">2024년 6월</span>
                    <div className="flex gap-2">
                      <button className="p-1 hover:bg-gray-100 rounded"><ChevronLeft size={20} /></button>
                      <button className="p-1 hover:bg-gray-100 rounded"><ChevronRight size={20} /></button>
                    </div>
                  </div>
                  <div className="grid grid-cols-7 gap-2 text-center text-sm mb-2 text-gray-500">
                    <div>일</div><div>월</div><div>화</div><div>수</div><div>목</div><div>금</div><div>토</div>
                  </div>
                  <div className="grid grid-cols-7 gap-2">
                    {Array.from({ length: startDayOffset }).map((_, i) => (
                      <div key={`empty-${i}`} className="p-2"></div>
                    ))}
                    {Array.from({ length: daysInMonth }).map((_, i) => {
                      const day = i + 1;
                      const isSelected = selectedDate === day;
                      return (
                        <button
                          key={day}
                          onClick={() => handleDateClick(day)}
                          className={`p-2 rounded-lg transition-colors ${
                            isSelected 
                              ? 'bg-primary text-white font-bold' 
                              : 'hover:bg-blue-50 text-gray-700'
                          }`}
                        >
                          {day}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Time Slots */}
                <div className="w-full md:w-1/3 border-l border-gray-100 pl-0 md:pl-8 pt-6 md:pt-0">
                  <h3 className="font-bold mb-4 text-gray-700">가능한 시간</h3>
                  {selectedDate ? (
                    <div className="space-y-2">
                      {timeSlots.map((time) => (
                        <button
                          key={time}
                          onClick={() => handleTimeClick(time)}
                          className={`w-full py-2 px-4 rounded-lg border transition-all ${
                            selectedTime === time
                              ? 'border-secondary bg-secondary/10 text-primary font-bold shadow-sm'
                              : 'border-gray-200 text-gray-600 hover:border-primary hover:text-primary'
                          }`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-gray-400">날짜를 먼저 선택해주세요.</p>
                  )}
                </div>
              </div>

              <div className="mt-8 flex justify-end">
                <button
                  disabled={!selectedDate || !selectedTime}
                  onClick={() => setStep(2)}
                  className={`px-8 py-3 rounded-xl font-bold transition-all ${
                    selectedDate && selectedTime
                      ? 'bg-primary text-white hover:bg-primary/90'
                      : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  다음 단계
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="animate-fade-in">
              <h2 className="text-xl font-bold mb-6 flex items-center"><CheckCircle className="mr-2 text-primary" /> 예약 정보 입력</h2>
              
              <div className="bg-blue-50 p-4 rounded-lg mb-6 flex justify-between items-center">
                <div>
                  <span className="text-xs text-gray-500 uppercase font-bold">선택한 일정</span>
                  <div className="font-bold text-primary">6월 {selectedDate}일, {selectedTime}</div>
                </div>
                <button onClick={() => setStep(1)} className="text-xs text-gray-500 underline hover:text-primary">변경</button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">이름</label>
                    <input 
                      required 
                      name="name"
                      type="text" 
                      className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                      onChange={handleInputChange}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">연락처</label>
                    <input 
                      required 
                      name="phone"
                      type="tel" 
                      className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                      onChange={handleInputChange}
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">이메일</label>
                  <input 
                    required 
                    name="email"
                    type="email" 
                    className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                    onChange={handleInputChange}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">현재 직무 / 연차</label>
                  <input 
                    required 
                    name="job"
                    type="text" 
                    placeholder="예: 마케터 / 2년차"
                    className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                    onChange={handleInputChange}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">사전 질문 (고민 내용)</label>
                  <textarea 
                    name="message"
                    rows={4} 
                    placeholder="멘토링을 통해 해결하고 싶은 가장 큰 고민은 무엇인가요?"
                    className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-primary focus:border-transparent outline-none resize-none"
                    onChange={handleInputChange}
                  ></textarea>
                </div>

                <div className="pt-4 flex justify-between">
                  <button 
                    type="button"
                    onClick={() => setStep(1)}
                    className="px-6 py-3 rounded-xl font-bold text-gray-600 hover:bg-gray-100 transition-colors"
                  >
                    이전
                  </button>
                  <button 
                    type="submit"
                    className="px-8 py-3 rounded-xl font-bold bg-primary text-white hover:bg-primary/90 transition-all shadow-lg"
                  >
                    예약 확정하기
                  </button>
                </div>
              </form>
            </div>
          )}

          {step === 3 && (
            <div className="text-center py-10 animate-fade-in">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-green-500" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">예약이 완료되었습니다!</h2>
              <p className="text-gray-600 mb-8">
                입력하신 이메일({formData.email})로<br/>
                예약 확정 안내 및 결제 링크를 보내드렸습니다.
              </p>
              
              <div className="bg-gray-50 rounded-xl p-6 max-w-sm mx-auto text-left mb-8">
                <div className="grid grid-cols-3 gap-2 text-sm">
                  <div className="text-gray-500">일시</div>
                  <div className="col-span-2 font-bold text-gray-900">2024년 6월 {selectedDate}일 {selectedTime}</div>
                  
                  <div className="text-gray-500">신청자</div>
                  <div className="col-span-2 font-bold text-gray-900">{formData.name}</div>
                  
                  <div className="text-gray-500">프로그램</div>
                  <div className="col-span-2 font-bold text-gray-900">커리어 멘토링</div>
                </div>
              </div>

              <button 
                onClick={() => window.location.href = '/'}
                className="bg-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-primary/90 transition-colors"
              >
                메인으로 돌아가기
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookingPage;
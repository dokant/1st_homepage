import React from 'react';
import { Link } from 'react-router-dom';
import { Quote } from 'lucide-react';
import { CASE_STUDY_1, CASE_STUDY_2, CASE_STUDY_3 } from '../images/assets';

const reviews = [
  {
    text: "비전공자라 항상 자신감이 없었는데, 멘토님 덕분에 제 경험을 개발자 역량으로 연결하는 법을 배웠습니다. 결국 네카라쿠배 중 한 곳에 합격했어요!",
    author: "김OO 님",
    role: "Backend Dev",
    bg: "bg-blue-50"
  },
  {
    text: "3년 동안 물경력이라고 생각했던 업무들을 '성과' 위주로 재정의해주신 게 신의 한 수 였습니다. 서류 합격률이 10%에서 80%로 올랐습니다.",
    author: "이OO 님",
    role: "Service Planner",
    bg: "bg-white"
  },
  {
    text: "면접만 보면 머리가 하얗게 변했는데, 모의 면접을 통해 구조적으로 답변하는 훈련을 한 덕분에 압박 질문에도 당황하지 않게 되었습니다.",
    author: "박OO 님",
    role: "Product Manager",
    bg: "bg-white"
  },
  {
    text: "이직 준비가 막막할 때 로드맵을 그려주셔서 방향을 잃지 않을 수 있었습니다. 연봉 40% 인상해서 이직했습니다. 감사합니다!",
    author: "최OO 님",
    role: "UX Designer",
    bg: "bg-green-50"
  },
  {
    text: "단순한 취업 상담이 아니라, 5년, 10년 뒤의 커리어까지 함께 고민해주시는 진정성에 감동받았습니다.",
    author: "정OO 님",
    role: "Marketer",
    bg: "bg-white"
  }
];

const CasesPage: React.FC = () => {
  return (
    <div className="bg-bg min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-20">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">수강생 성공 사례</h1>
          <p className="text-gray-600">변화는 용기에서 시작됩니다. 다음 주인공은 바로 당신입니다.</p>
        </div>

        {/* Best Cases */}
        <div className="space-y-12 mb-24">
          <div className="bg-white rounded-3xl p-8 md:p-0 shadow-lg overflow-hidden flex flex-col md:flex-row items-center">
            <div className="w-full md:w-1/2 h-64 md:h-96">
              <img src={CASE_STUDY_1} alt="Success Case 1" className="w-full h-full object-cover" />
            </div>
            <div className="w-full md:w-1/2 p-8 md:p-12">
              <span className="text-secondary font-bold text-sm uppercase tracking-wide">Best Case 01</span>
              <h2 className="text-2xl font-bold text-gray-900 mt-2 mb-4">비전공자 영업직, 6개월 만에<br/>핀테크 개발자로 커리어 전환</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                "처음엔 코딩 부트캠프 수료증 하나뿐이었습니다. 멘토님과 함께 과거 영업 경험을 '문제 해결 능력'과 '커뮤니케이션' 역량으로 녹여내어 자소서를 완전히 뜯어고쳤고, 기술 면접 딥다이브 멘토링을 통해 합격할 수 있었습니다."
              </p>
              <div className="font-bold text-primary">- 카카오뱅크 합격자 김민수 님</div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 md:p-0 shadow-lg overflow-hidden flex flex-col md:flex-row-reverse items-center">
            <div className="w-full md:w-1/2 h-64 md:h-96">
              <img src={CASE_STUDY_3} alt="Success Case 2" className="w-full h-full object-cover" />
            </div>
            <div className="w-full md:w-1/2 p-8 md:p-12">
              <span className="text-secondary font-bold text-sm uppercase tracking-wide">Best Case 02</span>
              <h2 className="text-2xl font-bold text-gray-900 mt-2 mb-4">3년차 물경력 탈출,<br/>스타트업에서 유니콘 기업 PM으로</h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                "작은 에이전시에서 일하며 성과 데이터가 부족해 고민이었습니다. 멘토링을 통해 작은 프로젝트라도 수치화하는 법을 배웠고, 포트폴리오를 '결과 중심'으로 재구성하여 서류 합격률을 획기적으로 높였습니다."
              </p>
              <div className="font-bold text-primary">- 토스 합격자 이영희 님</div>
            </div>
          </div>
        </div>

        {/* Review Grid (Masonry-like using columns) */}
        <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">Real Voices</h3>
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {reviews.map((review, idx) => (
            <div key={idx} className={`break-inside-avoid rounded-2xl p-6 shadow-sm border border-gray-100 ${review.bg}`}>
              <Quote className="w-8 h-8 text-gray-300 mb-4" />
              <p className="text-gray-700 mb-6 leading-relaxed">{review.text}</p>
              <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                <span className="font-bold text-gray-900">{review.author}</span>
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">{review.role}</span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-24 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">다음 성공 사례의 주인공은<br/>바로 당신입니다.</h2>
          <Link 
            to="/booking" 
            className="inline-block bg-primary text-white text-lg font-bold px-10 py-4 rounded-full shadow-xl hover:bg-primary/90 hover:scale-105 transition-all duration-300"
          >
            상담 예약하기
          </Link>
        </div>

      </div>
    </div>
  );
};

export default CasesPage;
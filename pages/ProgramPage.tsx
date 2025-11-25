import React from 'react';
import { Link } from 'react-router-dom';
import { Check, Clock, Calendar } from 'lucide-react';
import { PROGRAM_ONEONONE, PROGRAM_RESUME, PROGRAM_INTERVIEW } from '../images/assets';

interface ProgramType {
  id: string;
  title: string;
  subtitle: string;
  price: string;
  image: string;
  features: string[];
  recommendedFor: string;
  tag: string;
}

const programs: ProgramType[] = [
  {
    id: 'type-a',
    title: '원포인트 레슨',
    subtitle: '이력서/포트폴리오 긴급 점검 (1회)',
    price: '150,000원',
    image: PROGRAM_RESUME,
    tag: 'BEST',
    features: [
      '이력서/경력기술서 정밀 진단',
      '포트폴리오 논리 구조 재배치',
      '지원 동기 및 자기소개서 첨삭',
      '60분 화상 멘토링'
    ],
    recommendedFor: '서류 탈락이 반복되어 원인을 찾고 싶은 분'
  },
  {
    id: 'type-b',
    title: '커리어 패스',
    subtitle: '4주 완성 커리어 로드맵 설계',
    price: '600,000원',
    image: PROGRAM_ONEONONE,
    tag: 'POPULAR',
    features: [
      '주 1회 60분 멘토링 (총 4회)',
      '성향 분석 및 직무 적합도 진단',
      '타겟 기업 분석 및 합격 전략 수립',
      'Notion 커리어 관리 템플릿 제공',
      '무제한 카톡 Q&A'
    ],
    recommendedFor: '이직 준비를 체계적으로 시작하고 싶은 분'
  },
  {
    id: 'type-c',
    title: '실전 모의 면접',
    subtitle: '실제 상황과 동일한 압박 면접',
    price: '200,000원',
    image: PROGRAM_INTERVIEW,
    tag: 'FINAL',
    features: [
      '90분 세션 (60분 모의면접 + 30분 피드백)',
      '직무별 예상 질문 리스트 제공',
      '비언어적 태도 및 발성 교정',
      '답변 스크립트 첨삭'
    ],
    recommendedFor: '면접을 앞두고 있어 실전 연습이 필요한 분'
  }
];

const ProgramPage: React.FC = () => {
  return (
    <div className="bg-bg min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-secondary font-bold tracking-wider uppercase">Mentoring Programs</span>
          <h1 className="text-4xl font-bold text-gray-900 mt-2">나에게 맞는 프로그램 찾기</h1>
          <p className="mt-4 text-gray-600">현재 상황과 목표에 맞춰 가장 효율적인 솔루션을 선택하세요.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {programs.map((program) => (
            <div key={program.id} className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col border border-gray-100 relative group">
              <div className="h-48 overflow-hidden">
                <img 
                  src={program.image} 
                  alt={program.title} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="absolute top-4 right-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                {program.tag}
              </div>

              <div className="p-8 flex-grow flex flex-col">
                <h3 className="text-2xl font-bold text-gray-900 mb-1">{program.title}</h3>
                <p className="text-sm text-gray-500 mb-6 h-10">{program.subtitle}</p>
                
                <div className="text-3xl font-bold text-primary mb-8">
                  {program.price}
                </div>

                <div className="space-y-3 mb-8 flex-grow">
                  {program.features.map((feature, i) => (
                    <div key={i} className="flex items-start text-sm text-gray-600">
                      <Check className="w-5 h-5 text-secondary mr-2 flex-shrink-0" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="bg-blue-50 p-4 rounded-lg mb-6">
                  <span className="block text-xs font-bold text-primary uppercase mb-1">Recommended for</span>
                  <p className="text-sm text-gray-700">{program.recommendedFor}</p>
                </div>

                <Link 
                  to="/booking" 
                  className="w-full block text-center bg-gray-900 text-white py-4 rounded-xl font-bold hover:bg-primary transition-colors"
                >
                  신청하기
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 bg-white rounded-2xl p-8 md:p-12 shadow-sm border border-gray-100 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">어떤 프로그램이 맞을지 고민되시나요?</h3>
          <p className="text-gray-600 mb-8">
            상담 신청 시 '사전 질문' 란에 고민을 남겨주시면, 첫 세션에서 방향성을 함께 잡아드립니다.
          </p>
          <div className="flex justify-center gap-8 text-gray-500 text-sm">
            <div className="flex items-center"><Clock className="w-4 h-4 mr-2" /> 평일 19:00 - 23:00</div>
            <div className="flex items-center"><Calendar className="w-4 h-4 mr-2" /> 주말 10:00 - 22:00</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgramPage;
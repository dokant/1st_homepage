import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, CheckCircle, TrendingUp, FileText, Users, Star } from 'lucide-react';
import { HERO_BG } from '../images/assets';

const HomePage: React.FC = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center bg-gray-900 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={HERO_BG} 
            alt="Office background" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/80 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl">
            <span className="inline-block py-1 px-3 rounded-full bg-secondary/20 text-secondary border border-secondary/30 text-sm font-semibold mb-6">
              누적 수강생 500명 돌파
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              3년 차 주니어의 <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-blue-400">커리어 퀀텀 점프</span>,<br />
              지금 시작하세요.
            </h1>
            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              대기업 전/현직자의 실무 밀착 멘토링으로 <br className="hidden sm:block" />
              당신의 커리어 로드맵을 재설계해 드립니다.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/booking" 
                className="inline-flex justify-center items-center px-8 py-4 bg-secondary text-gray-900 rounded-lg font-bold text-lg hover:bg-secondary/90 transition-all shadow-lg hover:shadow-secondary/50"
              >
                무료 커리어 진단받기
                <ChevronRight className="ml-2 w-5 h-5" />
              </Link>
              <Link 
                to="/profile" 
                className="inline-flex justify-center items-center px-8 py-4 bg-white/10 text-white border border-white/20 rounded-lg font-semibold text-lg hover:bg-white/20 transition-all backdrop-blur-sm"
              >
                멘토 프로필 보기
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">왜 '김멘토'여야 할까요?</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              단순한 위로가 아닌, 확실한 성장을 위한 솔루션을 제공합니다.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                icon: <TrendingUp className="w-10 h-10 text-primary" />,
                title: "구체적인 Action Plan",
                desc: "뜬구름 잡는 조언은 하지 않습니다. 당장 내일부터 실행 가능한 구체적인 전략을 제시합니다."
              },
              {
                icon: <FileText className="w-10 h-10 text-primary" />,
                title: "무제한 첨삭",
                desc: "이력서와 포트폴리오가 완벽해질 때까지 1:1로 밀착 마크하여 첨삭해 드립니다."
              },
              {
                icon: <Users className="w-10 h-10 text-primary" />,
                title: "현직자 네트워크",
                desc: "검증된 수강생들만의 커뮤니티 초대 및 분기별 프라이빗 세미나 참여 기회를 드립니다."
              }
            ].map((feature, idx) => (
              <div key={idx} className="bg-gray-50 p-8 rounded-2xl border border-gray-100 hover:shadow-xl transition-shadow duration-300">
                <div className="bg-white p-4 rounded-xl inline-block shadow-sm mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof / Review Teaser */}
      <section className="py-24 bg-primary text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 p-32 opacity-10">
           <svg width="400" height="400" viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <path fill="#FFFFFF" d="M44.7,-76.4C58.9,-69.2,71.8,-59.1,81.6,-46.6C91.4,-34.1,98.1,-19.2,95.8,-5.3C93.5,8.6,82.2,21.5,71.1,32.6C60,43.7,49.1,53,37.3,61.9C25.5,70.8,12.7,79.4,-1.2,81.5C-15.1,83.6,-30.2,79.2,-43.3,71.4C-56.4,63.6,-67.5,52.4,-75.4,39.3C-83.3,26.2,-88.1,11.2,-86.3,-3.2C-84.5,-17.6,-76.1,-31.4,-66.1,-43.1C-56.1,-54.8,-44.5,-64.4,-31.7,-72.5C-18.9,-80.6,-4.9,-87.2,5.2,-96.2L15.3,-105.2" transform="translate(100 100)" />
          </svg>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                숫자로 증명하는 <br/>압도적인 성과
              </h2>
              <div className="flex space-x-8 mb-8">
                <div>
                  <div className="text-4xl font-bold text-secondary mb-1">500+</div>
                  <div className="text-blue-200">누적 수강생</div>
                </div>
                <div className="w-px bg-blue-700 h-16"></div>
                <div>
                  <div className="text-4xl font-bold text-secondary mb-1">92%</div>
                  <div className="text-blue-200">이직 성공률</div>
                </div>
              </div>
              <Link to="/cases" className="text-white border-b border-secondary hover:text-secondary transition-colors inline-flex items-center">
                성공 사례 더보기 <ChevronRight size={16} />
              </Link>
            </div>

            <div className="lg:w-1/2 w-full">
              <div className="bg-white text-gray-900 p-8 rounded-2xl shadow-2xl">
                <div className="flex gap-1 mb-4">
                  {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />)}
                </div>
                <p className="text-lg font-medium mb-6">
                  "혼자 고민하던 시간이 아까울 정도입니다. 멘토님의 현실적인 조언 덕분에 물경력을 탈출하고 원하던 서비스 기업의 PM으로 합격했습니다."
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center font-bold text-gray-500">
                    JY
                  </div>
                  <div>
                    <div className="font-bold">이지연 님</div>
                    <div className="text-sm text-gray-500">대기업 PM 합격</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
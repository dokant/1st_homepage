import React from 'react';
import { Link } from 'react-router-dom';
import { PROFILE_MAIN, PROFILE_OFFICE } from '../images/assets';

const ProfilePage: React.FC = () => {
  return (
    <div className="bg-bg">
      {/* Header Image */}
      <div className="h-64 md:h-80 w-full overflow-hidden relative">
        <img src={PROFILE_OFFICE} alt="Office" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-primary/60 flex items-center justify-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white">멘토 소개</h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-10 pb-20">
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden p-8 md:p-12">
          
          <div className="flex flex-col md:flex-row gap-12 items-start">
            <div className="w-full md:w-1/3">
              <img 
                src={PROFILE_MAIN} 
                alt="Kim Mentor" 
                className="w-full aspect-[3/4] object-cover rounded-2xl shadow-lg"
              />
            </div>
            
            <div className="w-full md:w-2/3">
              <h2 className="text-2xl font-bold text-secondary mb-2">커리어 액셀러레이터</h2>
              <h3 className="text-4xl font-bold text-gray-900 mb-6">김멘토</h3>
              
              <div className="prose prose-lg text-gray-600 mb-10">
                <p>
                  "안녕하세요, 김멘토입니다. 저는 당신이 가진 잠재력이 조직 내에서 
                  100% 발휘될 수 있도록 돕는 역할을 합니다."
                </p>
                <p>
                  10년 간 IT 업계의 최전선에서 일하며 얻은 인사이트와 채용 경험을 바탕으로, 
                  단순한 취업을 넘어 <span className="font-bold text-primary bg-blue-50 px-1">지속 가능한 커리어</span>를 설계해 드립니다.
                </p>
              </div>

              <div className="space-y-8">
                <div>
                  <h4 className="text-lg font-bold text-gray-900 border-b border-gray-200 pb-2 mb-4">History</h4>
                  <ul className="space-y-4">
                    <li className="flex gap-4">
                      <span className="font-bold text-primary min-w-[80px]">2022 - 現</span>
                      <span>핀테크 스타트업 CPO (Chief Product Officer)</span>
                    </li>
                    <li className="flex gap-4">
                      <span className="font-bold text-gray-400 min-w-[80px]">2018 - 2022</span>
                      <span>네이버 서비스 기획팀 리더</span>
                    </li>
                    <li className="flex gap-4">
                      <span className="font-bold text-gray-400 min-w-[80px]">2014 - 2018</span>
                      <span>삼성전자 무선사업부 UX 디자이너</span>
                    </li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-lg font-bold text-gray-900 border-b border-gray-200 pb-2 mb-4">Mentoring Values</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="bg-gray-50 p-4 rounded-xl text-center">
                      <div className="text-primary font-bold mb-1">Growth</div>
                      <div className="text-sm text-gray-600">성장 중심</div>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-xl text-center">
                      <div className="text-primary font-bold mb-1">Honesty</div>
                      <div className="text-sm text-gray-600">솔직한 피드백</div>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-xl text-center">
                      <div className="text-primary font-bold mb-1">Data</div>
                      <div className="text-sm text-gray-600">데이터 기반</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-12 pt-8 border-t border-gray-100 flex justify-end">
                <Link 
                  to="/program" 
                  className="bg-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-primary/90 transition-colors shadow-lg shadow-primary/30"
                >
                  프로그램 보러 가기
                </Link>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
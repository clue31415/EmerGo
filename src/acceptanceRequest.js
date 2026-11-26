
import React from "react";
import { useNavigate } from "react-router-dom";

function AcceptanceRequest() {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate(-1);
  };

  const handleRequest = () => {
    navigate("/waitingResponse");
  };

  return (
    <div className="acceptance-page">
      {/* 상태 표시줄 */}
      <div className="acceptance-status">
        <span>14:24</span>
        <span>5G ▮▮▮</span>
      </div>

      {/* 상단 헤더 */}
      <header className="acceptance-header">
        <button className="acceptance-back" onClick={handleBack}>
          ‹
        </button>
        <h2>병원 수용 요청</h2>
      </header>

      {/* 병원 정보 */}
      <div className="acceptance-hospital">
        <div className="acceptance-hospital-icon">H</div>

        <div className="acceptance-hospital-info">
          <span className="acceptance-status-badge">
            수용 가능
          </span>
          <h3>A병원</h3>
          <p>⌖ 1.8km · 약 6분 소요</p>
        </div>
      </div>

      {/* 환자 상태 요약 */}
      <h3 className="acceptance-section-title">
        환자 상태 요약
      </h3>

      <div className="acceptance-info-card">
        <div className="acceptance-info-row">
          <span>환자</span>
          <strong>58세 남성</strong>
        </div>

        <div className="acceptance-info-row">
          <span>부상 종류</span>
          <strong>외상</strong>
        </div>

        <div className="acceptance-info-row">
          <span>KTAS 분류</span>
          <strong>KTAS 3 · 응급</strong>
        </div>

        <div className="acceptance-info-row">
          <span>의식 / 호흡</span>
          <strong>의식 있음 / 호흡 정상</strong>
        </div>
      </div>

      {/* 필요 진료 정보 */}
      <h3 className="acceptance-section-title">
        필요 진료 정보
      </h3>

      <div className="acceptance-info-card acceptance-medical-card">
        <div className="acceptance-info-row">
          <span>전문 진료과</span>
          <strong>외상외과</strong>
        </div>

        <div className="acceptance-info-row">
          <span>의료 시설</span>
          <strong>CT</strong>
        </div>
      </div>

      {/* 예상 도착 시간 */}
      <div className="acceptance-arrival">
        <span>예상 도착 시간</span>
        <strong>오늘 오후 2:38</strong>

        <div className="acceptance-arrival-badge">
          약 6분 후
        </div>
      </div>

      {/* 하단 요청 버튼 */}
      <div className="acceptance-bottom">
        <button
          className="acceptance-request-button"
          onClick={handleRequest}
        >
          수용 요청 보내기
        </button>
      </div>
    </div>
  );
}

export default AcceptanceRequest;


import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { usePatient } from "./patientContext";

function AcceptanceRequest() {
  const navigate = useNavigate();
  const { id } = useParams();

  // 저장된 환자 정보 가져오기
  const { patientData } = usePatient();

  const handleBack = () => {
    navigate(-1);
  };

  const handleRequest = () => {
    navigate("/waitingResponse");
  };

  // 환자 정보가 없는 경우
  if (!patientData) {
    return (
      <div className="acceptance-page">
        <p>등록된 환자 정보가 없습니다.</p>
        <button onClick={() => navigate("/patientRegistration")}>
          환자 정보 등록하기
        </button>
      </div>
    );
  }

  return (
    <div className="acceptance-page">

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
          <strong>{patientData.age} {patientData.gender}</strong>
        </div>

        <div className="acceptance-info-row">
          <span>부상 종류</span>
          <strong>{patientData.injuries.join(", ")}</strong>
        </div>

        <div className="acceptance-info-row">
          <span>KTAS 분류</span>
          <strong>{patientData.ktas}</strong>
        </div>

        <div className="acceptance-info-row">
          <span>의식 / 호흡</span>
          <strong>{patientData.consciousness} / {patientData.breathing}</strong>
        </div>
      </div>

      {/* 필요 진료 정보 */}
      <h3 className="acceptance-section-title">
        필요 진료 정보
      </h3>

      <div className="acceptance-info-card acceptance-medical-card">
        <div className="acceptance-info-row">
          <span>전문 진료과</span>
          <strong>{patientData.departments.join(", ")}</strong>
        </div>

        <div className="acceptance-info-row">
          <span>의료 시설</span>
          <strong>???</strong>
        </div>
      </div>

      {/* 예상 도착 시간 */}
      <div className="acceptance-arrival">
        <span>예상 도착 시간</span>
        <strong>오늘 오후 ?:??</strong>

        <div className="acceptance-arrival-badge">
          약 ??분 후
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

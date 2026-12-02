
import React from "react";
import { useNavigate } from "react-router-dom";

function TransferConfirmed() {
  const navigate = useNavigate();

  const handleConfirm = () => {
    //navigate("/requestHistory")
    navigate("/")
    
    //alert("환자 이송이 확정되었습니다.");
    // 실제 이송 확정 API 연동 위치
  };

  const handleCall = () => {
    window.location.href = "tel:0000000000";
  };

  return (
    <div className="transfer-confirmed-container">

      {/* 승인 아이콘 */}
      <div className="transfer-success-icon">
        ✓
      </div>

      {/* 승인 상태 */}
      <div className="transfer-success-badge">
        수용 승인
      </div>

      {/* 안내 문구 */}
      <div className="transfer-title">
        병원에서 환자 수용을
        <br />
        승인했습니다
      </div>

      <div className="transfer-subtitle">
        안전하게 이송을 시작해주세요.
      </div>

      {/* 병원 정보 */}
      <div className="transfer-hospital-card">
        <div className="transfer-hospital-icon">
          H
        </div>

        <div className="transfer-hospital-name">
          A병원
        </div>

        <div className="transfer-hospital-address">
          서울 중구 을지로 245
        </div>

        <button
          className="transfer-call-button"
          onClick={handleCall}
        >
          전화
        </button>
      </div>

      {/* 이동 경로 */}
      <div className="transfer-route-card">

        <div className="transfer-current-location">
          현재 위치
        </div>

        <div className="transfer-route-line">
          - - - - - - - - - - - -
        </div>

        <div className="transfer-hospital-marker">
          H
        </div>

        <div className="transfer-route-info">
          <span className="transfer-route-distance">
            추천 경로&nbsp; 1.8km · 약 6분
          </span>

          <span className="transfer-arrival-time">
            2:38 도착
          </span>
        </div>
      </div>

      {/* 안내 */}
      <div className="transfer-notice">
        응급실 전용 출입구로 이동하세요
      </div>

      {/* 하단 버튼 */}
      <div className="transfer-bottom">
        <button
          className="transfer-confirm-button"
          onClick={handleConfirm}
        >
          확인
        </button>
      </div>

    </div>
  );
}

export default TransferConfirmed;

import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

// Cloudtype 백엔드 주소
const API_BASE_URL =
  "https://port-0-node-express-m2ppprfddd83a9c3.sel4.cloudtype.app";

function TransferConfirmed() {
  const navigate = useNavigate();
  const { id } = useParams();

    const [hospital, setHospital] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchHospital = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await fetch(
            `${API_BASE_URL}/api/hospitals/${id}`
            );

            const data = await response.json();

            if (!response.ok || !data.success) {
            throw new Error(
                data.message || "병원 정보를 불러오지 못했습니다."
            );
            }

            setHospital(data.hospital);

        } catch (err) {
            console.error("병원 정보 조회 실패:", err);
            setError(err.message);

        } finally {
            setLoading(false);
        }
        };

        if (id) {
        fetchHospital();
        } else {
        setError("병원 ID가 없습니다.");
        setLoading(false);
        }
    }, [id]);

  const handleConfirm = () => {
    //navigate("/requestHistory")
    navigate("/")
    
    //alert("환자 이송이 확정되었습니다.");
    // 실제 이송 확정 API 연동 위치
  };

  const handleCall = () => {
    window.location.href = "tel:0000000000";
  };

  const getArrivalTime = () => {
    if (!hospital?.time) return "--:--";

    const now = new Date();

    const time = hospital.time;

    let totalMinutes = 0;

    const hourMatch = time.match(/(\d+)\s*시간/);
    const minuteMatch = time.match(/(\d+)\s*분/);

    if (hourMatch) {
        totalMinutes += Number(hourMatch[1]) * 60;
    }

    if (minuteMatch) {
        totalMinutes += Number(minuteMatch[1]);
    }

    now.setMinutes(now.getMinutes() + totalMinutes);

    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");

    return `${hours}:${minutes}`;
  };

  if (loading) {
    return (
      <div className="detail-container">
        <p>병원 정보를 불러오는 중입니다...</p>
      </div>
    );
  }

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
          {hospital?.name}
        </div>

        <div className="transfer-hospital-address">
          {hospital?.location}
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
            추천 경로&nbsp; {hospital?.distance} · 약 {hospital?.time}
          </span>

          <span className="transfer-arrival-time">
            {getArrivalTime()} 도착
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

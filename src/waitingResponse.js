
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

// Cloudtype 백엔드 주소
const API_BASE_URL =
  "https://port-0-node-express-m2ppprfddd83a9c3.sel4.cloudtype.app";

function WaitingResponse() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [elapsed, setElapsed] = useState(0);

  const [hospital, setHospital] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [requesting, setRequesting] = useState(false);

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
  
  useEffect(() => {
    const timer = setInterval(() => {
      setElapsed((prev) => prev + 1);
    }, 1000);

    const navigateTimer = setTimeout(() => {
      navigate(`/transferConfirmed/${id}`);
    }, 2500);

    return () => {
      clearInterval(timer);
      clearTimeout(navigateTimer);
    };
  }, [navigate]);

  const formatTime = (seconds) => {
    const min = String(Math.floor(seconds / 60)).padStart(2, "0");
    const sec = String(seconds % 60).padStart(2, "0");
    return `${min}:${sec}`;
  };

  const handleCancel = () => {
    if (window.confirm("병원 수용 요청을 취소하시겠습니까?")) {
      alert("수용 요청이 취소되었습니다.");
    }
  };

  return (
    <div className="waiting-container">
      <div className="waiting-circle circle-outer"></div>
      <div className="waiting-circle circle-middle"></div>
      <div className="hospital-icon">
        H
      </div>

      <div className="waiting-status">
        병원 응답 대기 중
      </div>

      <div className="waiting-title">
        {hospital?.name}에
        <br />
        수용 요청을 보냈습니다
      </div>

      <div className="waiting-description">
        병원에서 환자 정보를 확인하고 있습니다.
        <br />
        응답까지 평균 1~2분이 소요됩니다.
      </div>

      <div className="waiting-divider"></div>

      <div className="waiting-time-label">
        요청 후 경과 시간
      </div>

      <div className="waiting-time">
        {formatTime(elapsed)}
      </div>

      <button
        className="waiting-history-button"
        onClick={() => navigate("/requestHistory")}
      >
        요청 내역 보기
      </button>
{/*
      <button
        className="waiting-cancel-button"
        onClick={handleCancel}
      >
        요청 취소
      </button>
*/}
    </div>
  );
}

export default WaitingResponse;

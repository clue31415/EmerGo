
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./App.css";

// Cloudtype 백엔드 주소
const API_BASE_URL =
  "https://port-0-node-express-m2ppprfddd83a9c3.sel4.cloudtype.app";

function HospitalDetail() {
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

  const handleMap = () => {
    navigate(`/hospitalMap/${id}`);
  };

  const handleRequest = () => {
    navigate(`/acceptanceRequest/${id}`);
    //navigate(`/patientRegistrationWithHospital/${selectedHospital?.id}`);
  };

  if (loading) {
    return (
      <div className="detail-container">
        <p>병원 정보를 불러오는 중입니다...</p>
      </div>
    );
  }

  if (error || !hospital) {
    return (
      <div className="detail-container">
        <button onClick={() => navigate(-1)}>
          ‹ 뒤로가기
        </button>
        <p>{error || "병원 정보를 찾을 수 없습니다."}</p>
      </div>
    );
  }

  return (
    <div className="hospital-detail-page">
    <div className="detail-container">

      {/* 헤더 */}
      <header className="detail-header">
        <button
          className="back-button"
          onClick={() => navigate(-1)}
        >
          ‹
        </button>

        <h1>병원 상세정보</h1>
      </header>

      {/* 병원 기본정보 */}
      <section className="hospital-basic">

        <span
          className={`hospital-status-${
            hospital?.available ? "available" : "unavailable"
          }`}
        >
          {hospital?.available ? "수용 가능" : "수용 불가"}
        </span>

        <h2>{hospital?.name}</h2>

        <p className="hospital-address">
          ⌖ {hospital?.location}
        </p>

      </section>

      {/* 거리 및 이동시간 */}
      <section className="travel-info">

        <div className="travel-item">
          <span className="travel-label">
            현재 위치에서
          </span>
          <strong>{hospital?.distance}</strong>
        </div>

        <div className="travel-item">
          <span className="travel-label">
            예상 이동 시간
          </span>
          <strong>약 {hospital?.time}</strong>
        </div>

      </section>

      {/* 실시간 응급실 현황 */}
      <section className="detail-section">

        <h3>실시간 응급실 현황</h3>

        <div className="bed-info">

          <span className="bed-label">
            ▰ 사용 가능한 병상
          </span>

          <strong className="bed-count">
            {hospital?.beds} / {hospital?.totalBeds}병상
          </strong>

          <div className="bed-progress">
            <div
              className="bed-progress-fill"
              style={{
                width: `${
                  hospital?.totalBeds > 0
                    ? Math.min(
                        (hospital?.beds / hospital?.totalBeds) * 100,
                        100
                      )
                    : 0
                }%`,
              }}
            />
          </div>

        </div>

      </section>

      {/* 근무 의료진 */}
      <section className="detail-section staff-section">

        <h3>
          현재 근무 의료진&nbsp;
          {hospital?.doctors}명
        </h3>

        <div className="department-list">

          {hospital?.departments.map((department, index) => (
            <span
              className="department-tag"
              key={index}
            >
              {department}
            </span>
          ))}

        </div>

      </section>

      {/* 하단 버튼 */}
      <footer className="detail-bottom">

        <button
          className="detail-map-button"
          onClick={handleMap}
        >
          지도 보기
        </button>

        <button
          className="request-button"
          onClick={handleRequest}
          disabled={!hospital?.available}
        >
          수용 요청
        </button>

      </footer>

    </div>
    </div>
  );
}

export default HospitalDetail;

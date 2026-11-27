
import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./App.css";

function HospitalDetail() {
  const navigate = useNavigate();
  const { id } = useParams();

  // 임시 병원 상세정보
  const hospital = {
    id: id || 1,
    name: "A병원",
    address: "서울 중구 을지로 245",
    phone: "02-2260-7114",
    distance: "1.8km",
    travelTime: "약 6분",
    beds: 35,
    totalBeds: 50,
    doctors: 12,
    departments: [
      "응급의학과",
      "외상외과",
      "심장내과",
    ],
    facilities: [
      "CT",
      "MRI",
      "수술실",
      "중환자실",
    ],
  };

  const handleMap = () => {
    navigate("/hospitalMap");
  };

  const handleRequest = () => {
    navigate("/acceptanceRequest");
  };

  return (
    <div className="detail-container">

      {/* 상단 상태바 */}
      <div className="status-bar">
        <span>14:24</span>
        <span>5G ▮▮▮</span>
      </div>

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

        <span className={`hospital-status-${hospital.beds < hospital.totalBeds ? "available" : "unavailable"}`}>
          {hospital.beds < hospital.totalBeds ? "수용 가능" : "수용 불가"}
        </span>

        <h2>{hospital.name}</h2>

        <p className="hospital-address">
          ⌖ {hospital.address}
        </p>

        <p className="hospital-phone">
          ☎ {hospital.phone}
        </p>

      </section>

      {/* 거리 및 이동시간 */}
      <section className="travel-info">

        <div className="travel-item">
          <span className="travel-label">
            현재 위치에서
          </span>

          <strong>{hospital.distance}</strong>
        </div>

        <div className="travel-item">
          <span className="travel-label">
            예상 이동 시간
          </span>

          <strong>{hospital.travelTime}</strong>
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
            {hospital.beds} / {hospital.totalBeds}병상
          </strong>

          <div className="bed-progress">
            <div
              className="bed-progress-fill"
              style={{
                width: `${(hospital.beds / hospital.totalBeds) * 100}%`,
              }}
            />
          </div>

        </div>

      </section>

      {/* 근무 의료진 */}
      <section className="detail-section staff-section">

        <h3>
          현재 근무 의료진&nbsp;
          {hospital.doctors}명
        </h3>

        <div className="department-list">
          {hospital.departments.map((department, index) => (
            <span
              className="department-tag"
              key={index}
            >
              {department}
            </span>
          ))}
        </div>

      </section>

      {/* 보유 의료 시설 */}
      <section className="detail-section facility-section">

        <h3>보유 의료 시설</h3>

        <div className="facility-grid">
          {hospital.facilities.map((facility, index) => (
            <div
              className="facility-item"
              key={index}
            >
              <span>✓</span>
              {facility}
            </div>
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
        >
            수용 요청
        </button>

      </footer>

    </div>
  );
}

export default HospitalDetail;

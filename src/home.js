
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

const hospitals = [
  {
    id: 1,
    name: "A병원",
    distance: 1.8,
    beds: 35,
    totalBeds: 50,
    doctors: 12,
  },
  {
    id: 2,
    name: "B병원",
    distance: 2.4,
    beds: 0,
    totalBeds: 42,
    doctors: 9,
  },
  {
    id: 3,
    name: "C병원",
    distance: 3.1,
    beds: 22,
    totalBeds: 30,
    doctors: 7,
  },
];

function HospitalCard({ hospital }) {
  const navigate = useNavigate();
  
  const isAvailable = hospital.beds > 0;

  return (
    <div
      className="hospital-card"
      onClick={() => navigate(`/hospital/${hospital.id}`)}
    >
      <div className="hospital-header">
        <span className="hospital-name">
          {hospital.name}
        </span>
        <span className="hospital-arrow">›</span>
      </div>

      <div className="hospital-distance">
        ⌖ {hospital.distance.toFixed(1)}km · 차량 이동
      </div>

      <div className="hospital-info">
        <div className="info-item">
          <span className="info-label">
            응급실 병상
          </span>
          <span className="info-value">
            {hospital.beds} / {hospital.totalBeds}
          </span>
        </div>

        <div className="info-item">
          <span className="info-label">
            근무 의료진
          </span>
          <span className="doctor-count">
            {hospital.doctors}명
          </span>
        </div>

        <div
          className={`status ${
            isAvailable ? "available" : "unavailable"
          }`}
        >
          {isAvailable
            ? "수용 가능"
            : "병상 부족 · 수용 불가"}
        </div>
      </div>
    </div>
  );
}

function Home() {
  const navigate = useNavigate();
  
  const [search, setSearch] = useState("");
  const [sortType, setSortType] = useState("distance");

  const filteredHospitals = hospitals
    .filter((hospital) =>
      hospital.name
        .toLowerCase()
        .includes(search.toLowerCase())
    )
    .sort((a, b) => {
      if (sortType === "distance") {
        return a.distance - b.distance;
      }

      return b.beds - a.beds;
    });

  return (
    <div className="app-container">

      {/* 헤더 */}
      <header className="header">
        <div className="logo">119</div>
        <h1>응급의료 통합 시스템</h1>
        <span className="request">요청내역</span>
      </header>

      {/* 현재 위치 */}
      <div className="location">
        ● 현재 위치: 서울특별시 중구
      </div>

      {/* 검색 */}
      <div className="search-box">
        <span>⌕</span>
        <input
          type="text"
          placeholder="병원 이름 검색"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* 정렬 및 지도 */}
      <div className="filter-row">
        <div className="sort-box">
          <button
            className={
              sortType === "distance" ? "active" : ""
            }
            onClick={() => setSortType("distance")}
          >
            거리순
          </button>

          <button
            className={
              sortType === "beds" ? "active" : ""
            }
            onClick={() => setSortType("beds")}
          >
            잔여 병상순
          </button>
        </div>

        <button
          className="map-button"
          onClick={() => alert("지도 보기")}
        >
          ⌖ 지도 보기
        </button>
      </div>

      {/* 병원 목록 */}
      <section className="hospital-section">
        <div className="section-title">
          <h2>주변 응급의료기관</h2>
          <span className="count">
            {filteredHospitals.length}곳
          </span>
        </div>

        <div className="hospital-list">
          {filteredHospitals.map((hospital) => (
            <HospitalCard
              key={hospital.id}
              hospital={hospital}
            />
          ))}

          {filteredHospitals.length === 0 && (
            <div className="empty-message">
              검색 결과가 없습니다.
            </div>
          )}
        </div>
      </section>

      {/* 하단 버튼 */}
      <footer className="bottom-bar">
        <button
          className="register-button"
          onClick={() => alert("응급환자 정보 등록")}
        >
          응급환자 정보 등록
        </button>
      </footer>

    </div>
  );
}

export default Home;

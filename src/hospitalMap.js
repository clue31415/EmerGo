
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

function HospitalMap() {
  const navigate = useNavigate();
  const [selectedHospital, setSelectedHospital] = useState({
    name: "A병원",
    status: "수용 가능",
    distance: "1.8km",
    time: "약 6분",
    color: "#159A69",
  });

  const hospitals = [
    { id: 1, name: "A병원", x: 108, y: 216, color: "#159A69", status: "수용 가능" },
    { id: 2, name: "B병원", x: 288, y: 195, color: "#D98220", status: "제한적" },
    { id: 3, name: "C병원", x: 221, y: 340, color: "#159A69", status: "수용 가능" },
    { id: 4, name: "D병원", x: 92, y: 443, color: "#D43D43", status: "수용 불가" },
    { id: 5, name: "E병원", x: 314, y: 484, color: "#159A69", status: "수용 가능" },
  ];

  const handleHospitalClick = (hospital) => {
    setSelectedHospital({
      ...hospital,
      distance: hospital.id === 1 ? "1.8km" : "2.4km",
      time: hospital.id === 1 ? "약 6분" : "약 8분",
    });
  };

  return (
    <div className="hospital-map">

      {/* 상태바 */}
      <div className="map-status-bar">
        <span>14:24</span>
        <span>5G ▮▮▮</span>
      </div>

      {/* 상단 헤더 */}
      <header className="map-header">
        <button
          className="map-back"
          onClick={() => navigate(-1)}
        >
          ‹
        </button>
        <span>주변 병원 지도</span>
      </header>

      {/* 지도 영역 */}
      <div className="map-area">

        {/* 지도 도로 */}
        <div className="map-road road-1" />
        <div className="map-road road-2" />
        <div className="map-road road-3" />
        <div className="map-road road-4" />
        <div className="map-road road-5" />

        {/* 범례 */}
        <div className="map-legend">
          <span className="legend-green">● 수용 가능</span>
          <span className="legend-orange">● 제한적</span>
          <span className="legend-red">● 수용 불가</span>
        </div>

        {/* 병원 마커 */}
        {hospitals.map((hospital) => (
          <button
            key={hospital.id}
            className="hospital-marker"
            style={{
              top: hospital.y,
              left: hospital.x,
              backgroundColor: hospital.color,
            }}
            onClick={() => handleHospitalClick(hospital)}
            aria-label={hospital.name}
          >
            H
          </button>
        ))}

        {/* 현재 위치 */}
        <div className="current-location" />

      </div>

      {/* 선택 병원 정보 */}
      <div className="hospital-info">

        <div className="info-handle" />

        <div
          className="hospital-status"
          style={{
            backgroundColor:
              selectedHospital.color === "#159A69"
                ? "#E5F7EF"
                : selectedHospital.color === "#D98220"
                ? "#FFF2DF"
                : "#FEE9E9",
            color: selectedHospital.color,
          }}
        >
          {selectedHospital.status}
        </div>

        <h2>{selectedHospital.name}</h2>

        <p className="hospital-distance">
          ⌖ {selectedHospital.distance} · ◷ {selectedHospital.time}
        </p>

        <p className="hospital-route">
          현재 위치　- - - - - - -　{selectedHospital.name}
        </p>

        {/* 버튼 */}
        <div className="hospital-actions">
          <button
            className="detail-button"
            onClick={() =>
              navigate(`/hospital/${selectedHospital.id}`)
            }
          >
            상세정보
          </button>

          <button
            className="request-button"
            onClick={() => navigate("/acceptanceRequest")}
            disabled={selectedHospital.status === "수용 불가"}
          >
            수용 요청
          </button>
        </div>

      </div>

    </div>
  );
}

export default HospitalMap;

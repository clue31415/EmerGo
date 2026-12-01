import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
//import "./App.css";

const hospitals = [
  {
    id: 1, name: "A병원", x: 219, y: 163, available: false,
    distance: "1.8km", time: "6분",
    location: "중구", beds: 35, totalBeds: 50, doctors: 12,
    departments: [
      "응급의학과",
      "외상외과",
      "심장내과",
    ]
  },
  {
    id: 2, name: "B병원", x: 232, y: 62, available: false,
    distance: "2.4km", time: "9분",
    location: "종로구", beds: 0, totalBeds: 42, doctors: 9,
    departments: [
      "응급의학과",
      "신경외과",
      "호흡기내과",
    ]
  },
  {
    id: 3, name: "C병원", x: 313, y: 199, available: true,
    distance: "3.1km", time: "11분",
    location: "성동구", beds: 22, totalBeds: 30, doctors: 7,
    departments: [
      "응급의학과",
      "외상외과",
      "정형외과",
    ]
  },
  {
    id: 4, name: "D병원", x: 174, y: 281, available: true,
    distance: "3.8km", time: "13분",
    location: "용산구", beds: 17, totalBeds: 36, doctors: 11,
    departments: [
      "응급의학과",
      "심장내과",
      "신경외과",
    ]
  },
  {
    id: 5, name: "E병원", x: 335, y: 110, available: true,
    distance: "4.5km", time: "16분",
    location: "동대문구", beds: 12, totalBeds: 28, doctors: 6,
    departments: [
      "응급의학과",
      "호흡기내과",
      "소아청소년과",
    ]
  },
  {
    id: 6, name: "F병원", x: 281, y: 356, available: true,
    distance: "5.2km", time: "18분",
    location: "강남구", beds: 8, totalBeds: 45, doctors: 10,
    departments: [
      "응급의학과",
      "산부인과",
      "일반외과",
    ]
  },
  {
    id: 7, name: "G병원", x: 347, y: 274, available: true,
    distance: "6km", time: "21분",
    location: "광진구", beds: 14, totalBeds: 32, doctors: 8,
    departments: [
      "응급의학과",
      "신경과",
      "신경외과",
    ]
  },
  {
    id: 8, name: "H병원", x: 87, y: 141, available: true,
    distance: "6.8km", time: "24분",
    location: "마포구", beds: 19, totalBeds: 40, doctors: 13,
    departments: [
      "응급의학과",
      "흉부외과",
      "심장내과",
    ]
  },
  {
    id: 9, name: "I병원", x: 57, y: 320, available: true,
    distance: "7.6km", time: "27분",
    location: "영등포구", beds: 6, totalBeds: 24, doctors: 5,
    departments: [
      "응급의학과",
      "정형외과",
      "성형외과",
    ]
  },
  {
    id: 10, name: "J병원", x: 351, y: 397, available: true,
    distance: "8.4km", time: "31분",
    location: "송파구", beds: 26, totalBeds: 48, doctors: 14,
    departments: [
      "응급의학과",
      "소아외과",
      "소아청소년과",
    ]
  }
];

// 현재 위치
const currentLocation = { x: 185, y: 211 };

// 병원별 가상 경로
const routes = {
  1: "185,211 185,190 219,163",
  2: "185,211 185,150 220,110 232,62",
  3: "185,211 230,211 270,199 313,199",
  4: "185,211 185,240 174,281",
  5: "185,211 230,180 280,145 335,110",
  6: "185,211 185,270 230,310 281,356",
  7: "185,211 240,220 300,250 347,274",
  8: "185,211 145,190 110,160 87,141",
  9: "185,211 140,240 100,280 57,320",
  10: "185,211 230,270 300,330 351,397",
};

export default function HospitalMap() {
  const navigate = useNavigate();
  const { id } = useParams();

  const hospitalId = Number(id);

  const selectedHospital =
    hospitals.find((hospital) => hospital.id === hospitalId) ||
    hospitals[0];

  const route = routes[selectedHospital.id];

  const isAvailable = selectedHospital.available;

  return (
    <div className="hospital-map-page">

      {/* 헤더 */}
      <header className="map-header">
        <button
          className="back-button"
          onClick={() => navigate(-1)}
        >
          ‹
        </button>

        <h1>{selectedHospital.name} 이동 경로</h1>
      </header>

      {/* 지도 */}
      <section className="map-container">

        {/* 지도 배경 */}
        <div className="map-background">

          {/* 도로 */}
          <div className="road horizontal road-1" />
          <div className="road horizontal road-2" />
          <div className="road horizontal road-3" />

          <div className="road vertical road-4" />
          <div className="road vertical road-5" />
          <div className="road vertical road-6" />

          <div className="river" />

          {/* 지역명 */}
          <span className="map-label han-river">한강</span>
          <span className="map-label jongno">종로</span>
          <span className="map-label euljiro">을지로</span>
          <span className="map-label hangang-road">한강대로</span>

          {/* 경로 SVG */}
          <svg
            className="route-svg"
            viewBox="0 0 402 480"
            preserveAspectRatio="none"
          >
            <polyline
              points={route}
              fill="none"
              stroke="#1765C1"
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="10 7"
            />
          </svg>

          {/* 병원 마커 */}
          {hospitals.map((hospital) => {
            const selected = hospital.id === selectedHospital.id;

            return (
              <div
                key={hospital.id}
                className="hospital-marker"
                style={{
                  left: `${hospital.x}px`,
                  top: `${hospital.y}px`,
                  zIndex: selected ? 5 : 2,
                }}
              >
                <div
                  className={`marker-circle ${
                    selected
                      ? "selected"
                      : hospital.available
                      ? "available"
                      : "unavailable"
                  }`}
                >
                  {String.fromCharCode(64 + hospital.id)}
                </div>

                {selected && (
                  <div className="hospital-marker-label">
                    {hospital.name}
                  </div>
                )}
              </div>
            );
          })}

          {/* 현재 위치 */}
          <div
            className="current-marker"
            style={{
              left: `${currentLocation.x}px`,
              top: `${currentLocation.y}px`,
            }}
          >
            <div className="current-dot" />
            <span>현재 위치</span>
          </div>

          {/* 범례 */}
          <div className="map-legend">
            <span className="legend-available">
              ● 수용 가능
            </span>
            <span className="legend-unavailable">
              ● 수용 불가
            </span>
          </div>

          <span className="map-notice">
            가상 위치 · 경로 예시 (실제 길안내 아님)
          </span>

        </div>
      </section>

      {/* 하단 병원 정보 */}
      <section className="hospital-info">

        <div className="drag-handle" />

        <div
          className={`availability ${
            isAvailable ? "yes" : "no"
          }`}
        >
          ● {isAvailable ? "수용 가능" : "수용 불가"}
        </div>

        <h2>{selectedHospital.name}</h2>

        <p className="hospital-distance">
          중구 ·{" "}
          {selectedHospital.distance || "거리 정보 없음"}
          {" · "}
          예상 {selectedHospital.time || "시간 정보 없음"}
        </p>

        <div className="route-info">
          <strong>
            현재 위치 → {selectedHospital.name}
          </strong>

          <p>
            선택한 병원까지의 가상 이동 경로입니다.
          </p>
        </div>

        <div className="info-buttons">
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
            disabled={!isAvailable}
            onClick={() =>
              navigate(`/hospital/${selectedHospital.id}/register`)
            }
          >
            환자 등록 후 수용 요청
          </button>
        </div>

      </section>

      <style>{`
        * {
          box-sizing: border-box;
        }

        .hospital-map-page {
          width: 100%;
          max-width: 402px;
          min-height: 874px;
          margin: 0 auto;
          background: #f5f8fb;
          font-family: 'Noto Sans KR', sans-serif;
          color: #182230;
          overflow: hidden;
          position: relative;
        }

        .status-bar {
          height: 24px;
          background: white;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 20px;
          font-size: 12px;
          font-weight: bold;
        }

        .map-header {
          height: 58px;
          background: white;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
        }

        .map-header h1 {
          font-size: 17px;
          margin: 0;
          font-weight: bold;
        }

        .back-button {
          position: absolute;
          left: 12px;
          top: 0;
          height: 58px;
          width: 40px;
          border: none;
          background: transparent;
          font-size: 32px;
          cursor: pointer;
          color: #182230;
        }

        .map-container {
          width: 100%;
          height: 480px;
          position: relative;
        }

        .map-background {
          width: 100%;
          height: 480px;
          position: relative;
          overflow: hidden;
          background-color: #f1f4ef;
          background-image:
            linear-gradient(
              90deg,
              transparent 96%,
              rgba(220,225,215,.4) 96%
            );
          background-size: 55px 55px;
        }

        .road {
          position: absolute;
          background: white;
          z-index: 1;
        }

        .road.horizontal {
          width: 100%;
          height: 18px;
          border-top: 5px solid #d4dbd3;
          border-bottom: 5px solid #d4dbd3;
        }

        .road.vertical {
          height: 100%;
          width: 18px;
          border-left: 5px solid #d4dbd3;
          border-right: 5px solid #d4dbd3;
        }

        .road-1 { top: 9%; }
        .road-2 { top: 24%; }
        .road-3 { top: 55%; height: 27px !important; }
        .road-4 { left: 12%; }
        .road-5 { left: 42%; width: 16px !important; }
        .road-6 { left: 79%; width: 18px !important; }

        .river {
          position: absolute;
          top: 270px;
          left: -30px;
          width: 460px;
          height: 59px;
          background: #bbddeb;
          border-radius: 50%;
          z-index: 0;
        }

        .map-label {
          position: absolute;
          z-index: 1;
          font-size: 12px;
          color: #657364;
        }

        .han-river {
          top: 285px;
          left: 116px;
          color: #416f83;
          font-weight: bold;
        }

        .jongno {
          top: 74px;
          left: 145px;
        }

        .euljiro {
          top: 179px;
          left: 245px;
        }

        .hangang-road {
          top: 241px;
          left: 105px;
        }

        .route-svg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          z-index: 2;
          pointer-events: none;
        }

        .hospital-marker {
          position: absolute;
          transform: translate(-50%, -50%);
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: white;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .marker-circle {
          width: 34px;
          height: 34px;
          border-radius: 50%;
          color: white;
          display: flex;
          justify-content: center;
          align-items: center;
          font-size: 14px;
          font-weight: bold;
        }

        .marker-circle.selected {
          background: #1765c1;
          box-shadow: 0 0 0 3px #d5e6fa;
        }

        .marker-circle.available {
          background: #087b52;
        }

        .marker-circle.unavailable {
          background: #c73339;
        }

        .hospital-marker-label {
          position: absolute;
          top: 42px;
          left: 50%;
          transform: translateX(-50%);
          white-space: nowrap;
          background: white;
          color: #1765c1;
          border-radius: 7px;
          padding: 4px 12px;
          font-size: 12px;
          font-weight: bold;
          box-shadow: 0 2px 5px rgba(0,0,0,.08);
        }

        .current-marker {
          position: absolute;
          z-index: 6;
          transform: translate(-50%, -50%);
          width: 20px;
          height: 20px;
          background: white;
          border-radius: 50%;
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .current-dot {
          width: 12px;
          height: 12px;
          background: #1765c1;
          border-radius: 50%;
        }

        .current-marker span {
          position: absolute;
          top: 26px;
          white-space: nowrap;
          padding: 4px 9px;
          background: #1765c1;
          border-radius: 6px;
          color: white;
          font-size: 12px;
          font-weight: bold;
        }

        .map-legend {
          position: absolute;
          top: 12px;
          left: 14px;
          z-index: 8;
          height: 31px;
          padding: 0 10px;
          display: flex;
          align-items: center;
          gap: 14px;
          background: white;
          border-radius: 8px;
          font-size: 12px;
          font-weight: bold;
        }

        .legend-available {
          color: #087b52;
        }

        .legend-unavailable {
          color: #c73339;
        }

        .map-notice {
          position: absolute;
          bottom: 10px;
          left: 14px;
          font-size: 12px;
          color: #526477;
          z-index: 8;
        }

        .hospital-info {
          position: relative;
          width: calc(100% - 20px);
          min-height: 300px;
          margin: 0 10px;
          background: white;
          border-radius: 18px;
          padding: 24px 16px 16px;
          z-index: 10;
        }

        .drag-handle {
          position: absolute;
          top: 8px;
          left: 50%;
          transform: translateX(-50%);
          width: 36px;
          height: 4px;
          background: #d7dee5;
          border-radius: 2px;
        }

        .availability {
          font-size: 14px;
          font-weight: bold;
        }

        .availability.yes {
          color: #087b52;
        }

        .availability.no {
          color: #c73339;
        }

        .hospital-info h2 {
          font-size: 23px;
          margin: 10px 0 4px;
        }

        .hospital-distance {
          color: #526477;
          font-size: 14px;
          margin: 0;
        }

        .route-info {
          margin-top: 18px;
          height: 59px;
          padding: 8px 12px;
          border-radius: 10px;
          background: #eaf3fe;
        }

        .route-info strong {
          display: block;
          font-size: 14px;
          color: #1765c1;
        }

        .route-info p {
          margin: 2px 0 0;
          font-size: 12px;
          color: #526477;
        }

        .info-buttons {
          display: flex;
          gap: 10px;
          margin-top: 23px;
        }

        .info-buttons button {
          height: 50px;
          border-radius: 10px;
          font-family: inherit;
          font-weight: bold;
          font-size: 14px;
          cursor: pointer;
        }

        .detail-button {
          width: 43%;
          color: #1765c1;
          border: 1px solid #e1e8ef;
          background: white;
        }

        .request-button {
          flex: 1;
          background: #1765c1;
          color: white;
          border: none;
        }

        .request-button:disabled {
          background: #aab7c5;
          cursor: not-allowed;
        }

        @media (max-width: 402px) {
          .hospital-map-page {
            max-width: 100%;
          }

          .map-background {
            transform-origin: top left;
          }

          .hospital-marker {
            transform: translate(-50%, -50%) scale(.9);
          }
        }
      `}</style>

    </div>
  );
}

/*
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

      <header className="map-header">
        <button
          className="map-back"
          onClick={() => navigate(-1)}
        >
          ‹
        </button>
        <span>주변 병원 지도</span>
      </header>

      <div className="map-area">

        <div className="map-road road-1" />
        <div className="map-road road-2" />
        <div className="map-road road-3" />
        <div className="map-road road-4" />
        <div className="map-road road-5" />

        <div className="map-legend">
          <span className="legend-green">● 수용 가능</span>
          <span className="legend-orange">● 제한적</span>
          <span className="legend-red">● 수용 불가</span>
        </div>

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

        <div className="current-location" />

      </div>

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
*/
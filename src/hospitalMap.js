import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
//import "./App.css";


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


  const API_URL = "https://port-0-node-express-m2ppprfddd83a9c3.sel4.cloudtype.app/api/hospitals";
  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const selectedHospital =
  hospitals?.find((hospital) => hospital.id === hospitalId) ||
  hospitals[0];

  useEffect(() => {
    const fetchHospitals = async () => {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("병원 데이터를 불러오지 못했습니다.");
        }

        const data = await response.json();

        setHospitals(data.hospitals);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchHospitals();
  }, []);

  const route = routes[selectedHospital?.id];

  const isAvailable = selectedHospital?.available;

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

        <h1>{selectedHospital?.name} 이동 경로</h1>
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

          {hospitals?.map((hospital) => {
            const selected = String(hospital.id) === String(hospitalId);

            return (
              <div
                key={hospital.id}
                className="hospital-marker"
                style={{
                  left: `${hospital.x}px`,
                  top: `${hospital.y}px`,
                  zIndex: selected ? 5 : 2,
                  cursor: "pointer",
                }}
                onClick={() => navigate(`/hospitalMap/${hospital.id}`)}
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
      <footer className="x-map-detail-bottom">
      <section className="map-hospital-info">

        {/*<div className="map-drag-handle" />*/}

        <div
          className={`availability ${
            isAvailable ? "yes" : "no"
          }`}
        >
          ● {isAvailable ? "수용 가능" : "수용 불가"}
        </div>

        <h2>{selectedHospital?.name}</h2>

        <p className="hospital-distance">
          중구 ·{" "}
          {selectedHospital?.distance || "거리 정보 없음"}
          {" · "}
          예상 {selectedHospital?.time || "시간 정보 없음"}
        </p>

        {/*
        <div className="route-info">
          <strong>
            현재 위치 → {selectedHospital?.name}
          </strong>

          <p>
            선택한 병원까지의 가상 이동 경로입니다.
          </p>
        </div>
        */}
        
        <div className="info-buttons">
          <button
            className="detail-button"
            onClick={() =>
              navigate(`/hospital/${selectedHospital?.id}`)
            }
          >
            상세정보
          </button>

          <button
            className="request-button"
            disabled={!isAvailable}
            onClick={() =>
              navigate(`/patientRegistrationWithHospital/${selectedHospital?.id}`)
            }
          >
            환자 등록 후 수용 요청
          </button>
        </div>
      </section>
      </footer>

      <style>{`
        * {
          box-sizing: border-box;
        }

        .hospital-map-page {
          width: 100%;
          max-width: 402px;
          //min-height: 874px;
          margin: 0 auto;
          background: #f5f8fb;
          font-family: 'Noto Sans KR', sans-serif;
          color: #182230;
          overflow: hidden;
          //position: relative;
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

        .map-hospital-info 
          position: fixed;
          width: calc(100% - 30px);          
          min-height: 300px;
          margin: 0 0px;
          border-radius: 18px;
          padding: 24px 16px 16px;
          z-index: 10;
          margin-top: 9px;
          padding: 4px 11px;
          gap: 1px;
          background: #f6f8fb;
        }

        .map-drag-handle {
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
          display: flex;
          margin: 10px;
          font-size: 14px;
          font-weight: bold;
        }

        .availability.yes {
          color: #087b52;
        }

        .availability.no {
          color: #c73339;
        }

        .map-hospital-info h2 {
          display: flex;
          font-size: 30px;
          margin: 10px 10px 4px;
        }

        .hospital-distance {
          color: #526477;
          font-size: 14px;
          margin: 5px 10px;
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

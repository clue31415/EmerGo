
import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./App.css";

// 백엔드 주소
const API_BASE_URL =
  "https://port-0-node-express-m2ppprfddd83a9c3.sel4.cloudtype.app";


function HospitalCard({ hospital }) {
  const navigate = useNavigate();

  // 수용 가능 여부
  const isAvailable = hospital.available;

  return (
    <div
      className="hospital-card"
      onClick={() =>
        navigate(`/patientRegistrationWithHospital/${hospital.id}`)
      }
    >
      {/* 병원 이름 */}
      <div className="hospital-header">
        <span className="hospital-name">
          {hospital.name}
        </span>

        <span className="hospital-arrow">›</span>
      </div>

      {/* 거리 정보 */}
      <div className="hospital-distance">
        ⌖ {parseFloat(hospital.distance).toFixed(1)}km · 차량 이동
      </div>

      {/* 병원 상세 정보 */}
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

  const [hospitals, setHospitals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [sortType, setSortType] = useState("distance");


  // 서버에서 전체 병원 정보 가져오기
  useEffect(() => {
    const fetchHospitals = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${API_BASE_URL}/api/hospitals`
        );

        const data = await response.json();

        if (!response.ok || !data.success) {
          throw new Error(
            data.message || "병원 정보를 불러오지 못했습니다."
          );
        }

        setHospitals(data.hospitals);

      } catch (err) {
        console.error("병원 정보 조회 실패:", err);
        setError(err.message);

      } finally {
        setLoading(false);
      }
    };

    fetchHospitals();
  }, []);


  // 검색 및 정렬
  const filteredHospitals = useMemo(() => {
    return hospitals
      .filter((hospital) =>
        hospital.name
          .toLowerCase()
          .includes(search.trim().toLowerCase())
      )
      .sort((a, b) => {
        if (sortType === "distance") {
          return parseFloat(a.distance) - parseFloat(b.distance);
        }

        // 잔여 병상 수 내림차순
        const remainingA = a.totalBeds - a.beds;
        const remainingB = b.totalBeds - b.beds;

        return remainingB - remainingA;
      });
  }, [hospitals, search, sortType]);


  return (
    <div className="app-container">

      {/* 헤더 */}
      <header className="header">
        <div className="logo">119</div>

        <h1>응급의료 통합 시스템</h1>

        <button
          className="request"
          onClick={() => navigate("/requestHistory")}
        >
          요청내역
        </button>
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

        {search && (
          <button
            type="button"
            onClick={() => setSearch("")}
            aria-label="검색어 지우기"
          >
            ×
          </button>
        )}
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
          onClick={() => navigate("/hospitalMap/1")}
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

          {/* 로딩 */}
          {loading && (
            <div className="empty-message">
              병원 정보를 불러오는 중입니다...
            </div>
          )}

          {/* 에러 */}
          {!loading && error && (
            <div className="empty-message">
              {error}
            </div>
          )}

          {/* 병원 목록 */}
          {!loading && !error && (
            <>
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
            </>
          )}

        </div>

      </section>


      {/* 하단 버튼 */}
      <footer className="bottom-bar">
        <button
          className="register-button"
          onClick={() =>
            navigate("/patientRegistration")
          }
        >
          응급환자 정보 등록
        </button>
      </footer>

    </div>
  );
}

export default Home;

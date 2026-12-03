
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { usePatient } from "./patientContext";

// Cloudtype 백엔드 주소
const API_BASE_URL =
  "https://port-0-node-express-m2ppprfddd83a9c3.sel4.cloudtype.app";

const COOKIE_NAME = "hospitalRequests";

// 쿠키에서 기존 요청 내역 가져오기
const getRequestsFromCookie = () => {
  const cookie = document.cookie
    .split("; ")
    .find((item) => item.startsWith(`${COOKIE_NAME}=`));

  if (!cookie) return [];

  try {
    return JSON.parse(
      decodeURIComponent(cookie.substring(COOKIE_NAME.length + 1))
    );
  } catch {
    return [];
  }
};

// 요청 내역 쿠키 저장
const saveRequestToCookie = (request) => {
  const requests = getRequestsFromCookie();

  requests.unshift(request);

  const secure =
    window.location.protocol === "https:" ? "; Secure" : "";

  document.cookie =
    `${COOKIE_NAME}=${encodeURIComponent(JSON.stringify(requests))}; ` +
    `path=/; max-age=604800; SameSite=Lax${secure}`;
};

// 현재 시간
const getCurrentTime = () => {
  return new Date().toLocaleTimeString("ko-KR", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
};

// 예상 도착 시간 계산
const getEstimatedArrivalTime = (travelTime) => {
  const now = new Date();

  // 소요 시간에서 숫자 추출 (예: "1시간 30분", "30분")
  const hours = travelTime.match(/(\d+)\s*시간/);
  const minutes = travelTime.match(/(\d+)\s*분/);

  const totalMinutes =
    (hours ? Number(hours[1]) * 60 : 0) +
    (minutes ? Number(minutes[1]) : 0);

  // 예상 소요 시간 더하기
  now.setMinutes(now.getMinutes() + totalMinutes);

  return now.toLocaleTimeString("ko-KR", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
};

function AcceptanceRequest() {
  const navigate = useNavigate();
  const { id } = useParams();

  const { patientData } = usePatient();

  const [hospital, setHospital] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [requesting, setRequesting] = useState(false);

    // 환자 정보가 없는 경우
  if (!patientData) {
    navigate(`/patientRegistrationWithHospital/${id}`);
    /*
    return (
      <div className="acceptance-page">
        <p>등록된 환자 정보가 없습니다.</p>

        <button onClick={() => navigate("/patientRegistration")}>
          환자 정보 등록하기
        </button>
      </div>
    );
    */
  }

  // 병원 정보 조회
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

  const handleBack = () => {
    navigate(-1);
  };

  // 요청 내역 생성
  const createRequestHistory = (status, type) => {
    const injuries = patientData.injuries?.join(", ") || "정보 없음";

    const request = {
      id: Date.now(),
      date: "오늘",
      hospital: hospital?.name || "병원",
      detail: `${patientData.age}세 ${patientData.gender} · ${injuries} · ${getCurrentTime()}`,
      status,
      type,
    };

    saveRequestToCookie(request);

    return request;
  };

  // 수용 요청
  const handleRequest = async () => {
    if (requesting || !hospital) return;

    try {
      setRequesting(true);

      const response = await fetch(
        `${API_BASE_URL}/api/hospitals/${id}/reserve`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.message || "수용 요청에 실패했습니다."
        );
      }

      // 수용 실패
      if (!data.available) {
        createRequestHistory("수용 거절", "rejected");

        alert("현재 해당 병원은 수용 가능한 병상이 없습니다.");

        // 확인 버튼을 누르면 홈으로 이동
        navigate("/");

        return;
      }

      // 수용 성공
      createRequestHistory("이송 중", "progress");

      navigate(`/waitingResponse/${id}`);

    } catch (err) {
      console.error("수용 요청 실패:", err);

      // 서버 오류 등 요청 실패도 거절 내역으로 저장
      createRequestHistory("수용 거절", "rejected");

      alert(
        err.message || "서버 연결에 실패했습니다."
      );

      // 확인 버튼을 누르면 홈으로 이동
      navigate("/");

    } finally {
      setRequesting(false);
    }
  };

  // 병원 정보 로딩
  if (loading) {
    return (
      <div className="acceptance-page">
        병원 정보를 불러오는 중입니다...
      </div>
    );
  }

  if (error || !hospital) {
    return (
      <div className="acceptance-page">
        <p>{error || "병원 정보를 찾을 수 없습니다."}</p>
        <button onClick={handleBack}>뒤로 가기</button>
      </div>
    );
  }

  return (
    <div className="acceptance-page">

      {/* 상단 헤더 */}
      <header className="acceptance-header">
        <button className="acceptance-back" onClick={handleBack}>
          ‹
        </button>

        <h2>병원 수용 요청</h2>
      </header>

      {/* 병원 정보 */}
      <div className="acceptance-hospital">
        <div className="acceptance-hospital-icon">H</div>

        <div className="acceptance-hospital-info">
          <h3>{hospital.name}</h3>
          <p>⌖ {hospital.distance} · 약 {hospital.time} 소요</p>
        </div>
      </div>

      {/* 환자 상태 요약 */}
      <h3 className="acceptance-section-title">
        환자 상태 요약
      </h3>

      <div className="acceptance-info-card">
        <div className="acceptance-info-row">
          <span>환자</span>
          <strong>{patientData.age} {patientData.gender}</strong>
        </div>

        <div className="acceptance-info-row">
          <span>부상 종류</span>
          <strong>{patientData.injuries.join(", ")}</strong>
        </div>

        <div className="acceptance-info-row">
          <span>KTAS 분류</span>
          <strong>{patientData.ktas}</strong>
        </div>

        <div className="acceptance-info-row">
          <span>의식 / 호흡</span>
          <strong>
            {patientData.consciousness} / {patientData.breathing}
          </strong>
        </div>
      </div>

      {/* 필요 진료 정보 */}
      <h3 className="acceptance-section-title">
        필요 진료 정보
      </h3>

      <div className="acceptance-info-card acceptance-medical-card">
        <div className="acceptance-info-row">
          <span>전문 진료과</span>
          <strong>{patientData.departments.join(", ")}</strong>
        </div>

        {/*
        <div className="acceptance-info-row">
          <span>의료 시설</span>
          <strong>???</strong>
        </div>
        */}
      </div>

      {/* 예상 도착 시간 */}
      <div className="acceptance-arrival">
        <span>예상 도착 시간</span>
        {/*<strong>오늘 오후 ?:??</strong>*/}
        <strong>
          오늘 {getEstimatedArrivalTime(hospital.time)}
        </strong>

        <div className="acceptance-arrival-badge">
          약 {hospital.time} 후
        </div>
      </div>

      {/* 하단 요청 버튼 */}
      <div className="acceptance-bottom">
        <button
          className="acceptance-request-button"
          onClick={handleRequest}
          disabled={requesting}
        >
          {requesting ? "요청 중..." : "수용 요청 보내기"}
        </button>
      </div>

    </div>
  );
}

export default AcceptanceRequest;

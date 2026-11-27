
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function RequestHistory() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("전체");

  const requests = [
    {
      id: 1,
      date: "오늘",
      hospital: "A병원",
      detail: "58세 남성 · 외상 · 오후 2:31",
      status: "이송 중",
      type: "progress",
    },
    {
      id: 2,
      date: "오늘",
      hospital: "B병원",
      detail: "58세 남성 · 외상 · 오전 11:18",
      status: "수용 거절",
      type: "rejected",
    },
    {
      id: 3,
      date: "어제",
      hospital: "C병원",
      detail: "58세 남성 · 외상 · 오후 7:42",
      status: "이송 완료",
      type: "completed",
    },
    {
      id: 4,
      date: "어제",
      hospital: "D병원",
      detail: "58세 남성 · 외상 · 오전 9:06",
      status: "이송 완료",
      type: "completed",
    },
  ];

  const filteredRequests = requests.filter((request) => {
    if (activeTab === "전체") return true;
    if (activeTab === "진행 중") {
      return request.type === "progress";
    }
    if (activeTab === "완료") {
      return (
        request.type === "completed" ||
        request.type === "rejected"
      );
    }
    return true;
  });

  const todayRequests = filteredRequests.filter(
    (request) => request.date === "오늘"
  );

  const yesterdayRequests = filteredRequests.filter(
    (request) => request.date === "어제"
  );

  const renderRequest = (request) => (
    <div className="history-card" key={request.id}>
      <div
        className={`history-icon ${
          request.type === "rejected" ? "rejected" : "success"
        }`}
      >
        {request.type === "rejected" ? "!" : "✓"}
      </div>

      <div className="history-info">
        <span className="history-hospital">
          {request.hospital}
        </span>

        <span className="history-detail">
          {request.detail}
        </span>
      </div>

      <div
        className={`history-status ${
          request.type === "progress"
            ? "status-progress"
            : request.type === "rejected"
            ? "status-rejected"
            : "status-completed"
        }`}
      >
        {request.status}
      </div>
    </div>
  );

  return (
    <div className="history-page">
      {/* 상태바 */}
      <div className="history-status-bar">
        <span>14:24</span>
        <span>5G ▮▮▮</span>
      </div>

      {/* 헤더 */}
      <div className="history-header">
        <span
          className="history-back"
          onClick={() => navigate("/")}
        >
          ‹
        </span>

        <span className="history-title">
          요청 내역
        </span>
      </div>

      <div className="history-divider" />

      {/* 탭 메뉴 */}
      <div className="history-tabs">
        {["전체", "진행 중", "완료"].map((tab) => (
          <div
            key={tab}
            className={`history-tab ${
              activeTab === tab ? "active" : ""
            }`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
            {tab === "전체" && " 4"}
          </div>
        ))}

        <div
          className={`history-tab-indicator ${
            activeTab === "진행 중"
              ? "indicator-middle"
              : activeTab === "완료"
              ? "indicator-last"
              : ""
          }`}
        />
      </div>

      {/* 오늘 */}
      {todayRequests.length > 0 && (
        <div className="history-section">
          <span className="history-date">오늘</span>

          {todayRequests.map(renderRequest)}
        </div>
      )}

      {/* 어제 */}
      {yesterdayRequests.length > 0 && (
        <div className="history-section yesterday">
          <span className="history-date">어제</span>

          {yesterdayRequests.map(renderRequest)}
        </div>
      )}

      {/* 내역 없음 */}
      {filteredRequests.length === 0 && (
        <div className="history-empty">
          요청 내역이 없습니다.
        </div>
      )}
    </div>
  );
}

export default RequestHistory;

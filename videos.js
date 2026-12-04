// ============================================================
//  影片連結（由 site_writeback.py 自動回寫，也可以手動改）
//  youtube ：影片 ID 或網址      short  ：直式重點版（Shorts）ID
//  duration：片長 "6:35"          sections：各小節開始秒數（數量＝小節數），null 用 content.js 預估
//  noVoice ：無旁白版 ID          mp4    ：自架 MP4（沒有 YouTube 時才用）
// ============================================================

window.SERIES_PLAYLIST = "https://www.youtube.com/playlist?list=PLe6mAnJTwuNc"; // 系列播放清單網址（公開或不公開後才填）
window.SERIES_TRAILER = "";  // 系列前導片 ID（延續型系列）

window.VIDEO_LINKS = {
  u01: { youtube: "XqcHtghnEuw", mp4: "", duration: "12:39", sections: [0, 13, 52, 126, 275.8, 387.3, 514.3, 636.1], noVoice: "", short: "" },
  u02: { youtube: "1usGuQ7yV5w", mp4: "", duration: "13:50", sections: [0, 13, 55.7, 147.6, 272.8, 398.9, 503.9, 622.4], noVoice: "", short: "" },
  u03: { youtube: "IKvSUgoPnuU", mp4: "", duration: "14:16", sections: [0, 13, 62.9, 167.2, 317.1, 444.6, 561.3, 720.7], noVoice: "", short: "" },
  u04: { youtube: "LW5yZSFCpGM", mp4: "", duration: "13:37", sections: [0, 13, 61.7, 173.6, 317.9, 446.9, 565.1, 689.9], noVoice: "", short: "" },
  u05: { youtube: "cezfuuHQEHc", mp4: "", duration: "13:33", sections: [0, 13, 54.8, 191.3, 316, 444.3, 550.5, 666.2], noVoice: "", short: "" },
  u06: { youtube: "eZGCtY2WPGQ", mp4: "", duration: "13:47", sections: [0, 13, 60.4, 169.3, 308.2, 420.6, 545.5, 690.2], noVoice: "", short: "" },
  u07: { youtube: "rUfkA6BYB-c", mp4: "", duration: "13:52", sections: [0, 13, 57.4, 202, 336.8, 446.6, 555.8, 674.2], noVoice: "", short: "" },
  u08: { youtube: "FcguGyxjsy4", mp4: "", duration: "14:06", sections: [0, 13, 61.9, 172.9, 278.8, 387.8, 532.9, 686.3], noVoice: "", short: "" },
  u09: { youtube: "KADTFQagXXk", mp4: "", duration: "14:49", sections: [0, 13, 61.5, 171.3, 299.2, 493.9, 617.7, 732.5], noVoice: "", short: "" },
  u10: { youtube: "qp7h_fow838", mp4: "", duration: "14:34", sections: [0, 13, 62.2, 187.9, 302.2, 414.1, 545.2, 695.6], noVoice: "", short: "" },
  u11: { youtube: "7HlWf5KSl64", mp4: "", duration: "14:40", sections: [0, 13, 68.8, 170.5, 294.9, 409.9, 521.8, 667.8], noVoice: "", short: "" },
  u12: { youtube: "1pUsU7ExVjo", mp4: "", duration: "14:39", sections: [0, 13, 73.3, 193.6, 299.7, 409.3, 499.3, 689.3], noVoice: "", short: "" },
  u13: { youtube: "zm6HPWkc-i0", mp4: "", duration: "14:12", sections: [0, 13, 67.1, 174.8, 312.6, 435.9, 588.5, 715.6], noVoice: "", short: "" }
};
